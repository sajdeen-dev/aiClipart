#!/usr/bin/env node
/**
 * Local/VM proxy: keeps REPLICATE_API_TOKEN server-side.
 *
 * Usage:
 *   export REPLICATE_API_TOKEN=r8_...
 *   export PORT=8787
 *   node proxy/replicate-proxy.mjs
 *
 * Optional:
 *   REPLICATE_IMG2IMG_MODEL=lucataco/realistic-vision-v5-img2img
 *   REPLICATE_MODEL_VERSION=<64-char id>   (skip model lookup)
 *
 */

import http from 'node:http';
import { parseMultipart } from './multipart-parse.mjs';
import { STYLE_PROMPTS, DEFAULT_NEGATIVE } from './style-prompts.mjs';

const TOKEN = process.env.REPLICATE_API_TOKEN || '';
const PORT = Number(process.env.PORT || 8787);
/** Set `CLIPART_PROXY_DEBUG=0` to silence stderr diagnostics. */
const PROXY_DEBUG = process.env.CLIPART_PROXY_DEBUG !== '0';

function logProxy(...args) {
  if (PROXY_DEBUG) {
    console.error('[clipart-proxy:debug]', ...args);
  }
}
const MODEL_PATH =
  process.env.REPLICATE_IMG2IMG_MODEL ||
  'lucataco/realistic-vision-v5-img2img';

let cachedVersionId = process.env.REPLICATE_MODEL_VERSION || '';

function authHeader() {
  return { Authorization: `Bearer ${TOKEN}` };
}

async function ensureModelVersion() {
  if (cachedVersionId) {
    return cachedVersionId;
  }
  const r = await fetch(
    `https://api.replicate.com/v1/models/${encodeURIComponent(MODEL_PATH)}`,
    { headers: authHeader() },
  );
  if (!r.ok) {
    throw new Error(`Replicate model lookup failed: ${r.status} ${await r.text()}`);
  }
  const j = await r.json();
  const id = j.latest_version?.id;
  if (!id) {
    throw new Error('Model has no latest_version.id');
  }
  cachedVersionId = id;
  return id;
}

async function uploadImageToReplicate(buffer, mime) {
  const filename = mime.includes('png') ? 'upload.png' : 'upload.jpg';
  const form = new FormData();
  form.append(
    'content',
    new Blob([buffer], { type: mime || 'image/jpeg' }),
    filename,
  );

  const r = await fetch('https://api.replicate.com/v1/files', {
    method: 'POST',
    headers: authHeader(),
    body: form,
  });
  if (!r.ok) {
    throw new Error(`Replicate file upload failed: ${r.status} ${await r.text()}`);
  }
  const data = await r.json();
  const url =
    (typeof data.urls?.get === 'string' && data.urls.get) ||
    (typeof data.url === 'string' && data.url) ||
    null;
  if (!url) {
    throw new Error(
      `Replicate file upload: unexpected response ${JSON.stringify(data).slice(0, 200)}`,
    );
  }
  return url;
}

function normalizeOutput(output) {
  if (typeof output === 'string') {
    return output;
  }
  if (Array.isArray(output) && output.length > 0) {
    return typeof output[0] === 'string' ? output[0] : String(output[0]);
  }
  if (output && typeof output === 'object' && typeof output.url === 'string') {
    return output.url;
  }
  return null;
}

function replicateErrorMessage(pred, fallbackStatus) {
  const d = pred.detail;
  if (d != null) {
    if (typeof d === 'string') {
      return d;
    }
    if (Array.isArray(d)) {
      return d
        .map((x) =>
          typeof x === 'string' ? x : x?.msg || x?.title || JSON.stringify(x),
        )
        .join('; ');
    }
  }
  return pred.error || `Prediction error ${fallbackStatus}`;
}

function predictionSucceeded(pred) {
  return pred.status === 'succeeded' || pred.status === 'successful';
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Async create + poll — avoids `Prefer: wait` entirely (header limits / deploy mismatches). */
async function runImg2img({ imageUrl, prompt, negativePrompt, strength, steps }) {
  const version = await ensureModelVersion();
  const body = {
    version,
    input: {
      image: imageUrl,
      prompt,
      negative_prompt: negativePrompt,
      strength,
      steps,
      seed: Math.floor(Math.random() * 2147483647),
    },
  };

  const r = await fetch('https://api.replicate.com/v1/predictions', {
    method: 'POST',
    headers: {
      ...authHeader(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let pred = await r.json();
  if (!r.ok) {
    throw new Error(replicateErrorMessage(pred, r.status));
  }

  const getUrl =
    typeof pred.urls?.get === 'string' && pred.urls.get
      ? pred.urls.get
      : `https://api.replicate.com/v1/predictions/${pred.id}`;

  const deadline = Date.now() + 12 * 60 * 1000;
  const intervalMs = 1500;

  while (Date.now() < deadline) {
    if (pred.status === 'failed' || pred.status === 'canceled') {
      throw new Error(pred.error || 'Prediction failed');
    }

    const out = normalizeOutput(pred.output);
    if (out) {
      return out;
    }

    if (predictionSucceeded(pred)) {
      throw new Error('No image output from model');
    }

    await sleep(intervalMs);
    const pr = await fetch(getUrl, { headers: authHeader() });
    pred = await pr.json();
    if (!pr.ok) {
      throw new Error(replicateErrorMessage(pred, pr.status));
    }
  }

  throw new Error(
    `Prediction still ${pred.status || 'unknown'} after ${12}m; poll ${getUrl}`,
  );
}

function clamp(n, lo, hi) {
  return Math.min(hi, Math.max(lo, n));
}

function parseIntensity(raw) {
  if (raw == null || raw === '') {
    return 0.72;
  }
  const n = Number(raw);
  if (Number.isNaN(n)) {
    return 0.72;
  }
  return clamp(n, 0.35, 0.92);
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');

  logProxy(req.method, req.url || '');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST' || !req.url?.startsWith('/v1/generate')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  if (!TOKEN) {
    logProxy('reject: missing REPLICATE_API_TOKEN');
    res.writeHead(503, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({ error: 'Set REPLICATE_API_TOKEN in the proxy environment' }),
    );
    return;
  }

  const chunks = [];
  for await (const ch of req) {
    chunks.push(ch);
  }
  const body = Buffer.concat(chunks);
  const contentType = req.headers['content-type'] || '';

  let parsed;
  try {
    parsed = parseMultipart(body, contentType);
  } catch (e) {
    logProxy('multipart parse error', String(e.message || e));
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: String(e.message || e) }));
    return;
  }

  let styleIds;
  try {
    styleIds = JSON.parse(parsed.fields.styles || '[]');
  } catch {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Invalid styles JSON' }));
    return;
  }

  if (!Array.isArray(styleIds) || styleIds.length === 0) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'styles must be a non-empty array' }));
    return;
  }

  if (styleIds.length > 6) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Too many styles' }));
    return;
  }

  const promptExtra = (parsed.fields.promptExtra || '').trim();
  const strength = parseIntensity(parsed.fields.intensity);
  const steps = clamp(Number(parsed.fields.steps || 28) || 28, 12, 40);

  logProxy('generate start', {
    styleCount: styleIds.length,
    styles: styleIds,
    imageBytes: parsed.image?.length ?? 0,
    strength,
    steps,
    promptExtraLen: promptExtra.length,
  });

  let imageUrl;
  try {
    imageUrl = await uploadImageToReplicate(parsed.image, parsed.imageMime);
  } catch (e) {
    logProxy('uploadImageToReplicate failed', String(e.message || e));
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: String(e.message || e) }));
    return;
  }

  const tasks = styleIds.map(async (styleId) => {
    const base = STYLE_PROMPTS[styleId];
    if (!base) {
      return { styleId, error: `Unknown style: ${styleId}` };
    }
    const prompt =
      promptExtra.length > 0 ? `${base}. ${promptExtra}` : base;
    try {
      const imageUri = await runImg2img({
        imageUrl,
        prompt,
        negativePrompt: DEFAULT_NEGATIVE,
        strength,
        steps,
      });
      return { styleId, imageUri };
    } catch (e) {
      return { styleId, error: String(e.message || e) };
    }
  });

  try {
    const settled = await Promise.all(tasks);
    const failed = settled.filter((x) => x.error);
    const ok = settled.filter((x) => x.imageUri);

    if (ok.length === 0) {
      const errMsg = failed.map((f) => `${f.styleId}: ${f.error}`).join('; ');
      logProxy('all styles failed', errMsg);
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error: errMsg,
        }),
      );
      return;
    }

    logProxy('generate done', {
      httpStatus: failed.length ? 207 : 200,
      ok: ok.length,
      failed: failed.length,
    });

    res.writeHead(failed.length ? 207 : 200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        results: ok.map((x) => ({ styleId: x.styleId, imageUri: x.imageUri })),
        partialErrors:
          failed.length > 0
            ? failed.map((f) => ({ styleId: f.styleId, message: f.error }))
            : undefined,
      }),
    );
  } catch (e) {
    logProxy('handler exception', String(e.message || e));
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: String(e.message || e) }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.error(
    `[clipart-proxy] http://0.0.0.0:${PORT}/v1/generate  model=${MODEL_PATH}`,
  );
});
