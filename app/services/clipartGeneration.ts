import { CLIPART_API_BASE_URL, CLIPART_API_DEBUG } from '../config';
import {
  CLIPART_STYLE_LABEL,
  isClipartStyleId,
  MOCK_RESULT_BY_STYLE,
  type ClipartStyleId,
} from '../constants/clipartStyles';

export type StyleResult = {
  styleId: ClipartStyleId;
  label: string;
  imageUri: string;
};

/** Passed to the proxy as multipart fields `promptExtra` + `intensity` (0.35–0.92). */
export type GenerationOptions = {
  promptExtra?: string;
  /** img2img strength on Replicate (higher → more transformation). */
  intensity?: number;
};

export type GenerationOutcome = {
  results: StyleResult[];
  partialErrors?: { styleId: string; message: string }[];
};

type ProxyResponse = {
  results?: { styleId: string; imageUri: string }[];
  partialErrors?: { styleId: string; message: string }[];
  error?: string;
};

function sanitizeStyles(styleIds: string[]): ClipartStyleId[] {
  const unique = [...new Set(styleIds)].filter(isClipartStyleId);
  if (unique.length === 0) {
    throw new Error('Select at least one valid style.');
  }
  if (unique.length > 6) {
    throw new Error('Too many styles selected.');
  }
  return unique;
}

async function mockGenerateParallel(
  styleIds: ClipartStyleId[],
): Promise<GenerationOutcome> {
  const tasks = styleIds.map(
    (styleId, index) =>
      new Promise<StyleResult>((resolve) => {
        const delayMs = 650 + index * 420;
        setTimeout(() => {
          resolve({
            styleId,
            label: CLIPART_STYLE_LABEL[styleId],
            imageUri: MOCK_RESULT_BY_STYLE[styleId],
          });
        }, delayMs);
      }),
  );
  const results = await Promise.all(tasks);
  return { results };
}

function mapProxyResults(json: ProxyResponse): GenerationOutcome {
  if (!json.results || !Array.isArray(json.results)) {
    throw new Error('Invalid response from server.');
  }
  const results: StyleResult[] = [];
  for (const row of json.results) {
    if (!isClipartStyleId(row.styleId) || typeof row.imageUri !== 'string') {
      throw new Error('Invalid result row from server.');
    }
    results.push({
      styleId: row.styleId,
      label: CLIPART_STYLE_LABEL[row.styleId],
      imageUri: row.imageUri,
    });
  }
  const partialErrors = json.partialErrors?.filter(
    (e) => typeof e.styleId === 'string' && typeof e.message === 'string',
  );
  return {
    results,
    partialErrors:
      partialErrors && partialErrors.length > 0 ? partialErrors : undefined,
  };
}

function apiDebug(...args: unknown[]) {
  if (CLIPART_API_DEBUG) {
    console.log('[clipart-api]', ...args);
  }
}

async function generateViaProxy(
  sourceUri: string,
  styleIds: ClipartStyleId[],
  options?: GenerationOptions,
): Promise<GenerationOutcome> {
  const form = new FormData();
  form.append('styles', JSON.stringify(styleIds));
  form.append(
    'image',
    {
      uri: sourceUri,
      name: 'upload.jpg',
      type: 'image/jpeg',
    } as unknown as Blob,
  );

  const extra = options?.promptExtra?.trim();
  if (extra) {
    form.append('promptExtra', extra);
  }
  if (options?.intensity != null && !Number.isNaN(options.intensity)) {
    form.append('intensity', String(options.intensity));
  }

  const url = `${CLIPART_API_BASE_URL.replace(/\/$/, '')}/v1/generate`;
  const sourcePreview =
    sourceUri.length > 72 ? `${sourceUri.slice(0, 72)}…` : sourceUri;
  apiDebug('POST', url, { styles: styleIds, sourceUri: sourcePreview, options });

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      body: form,
      headers: {
        Accept: 'application/json',
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    apiDebug('fetch error (network / TLS / ATS)', msg);
    throw e;
  }

  apiDebug('response', { status: response.status, ok: response.ok });

  const text = await response.text().catch(() => '');
  let json: ProxyResponse = {};
  try {
    json = text ? (JSON.parse(text) as ProxyResponse) : {};
  } catch {
    apiDebug('non-JSON body', text.slice(0, 400));
    throw new Error(text || `Generation failed (${response.status})`);
  }

  if (!response.ok && response.status !== 207) {
    apiDebug('HTTP error', { status: response.status, jsonError: json.error, body: text.slice(0, 400) });
    throw new Error(json.error || text || `Generation failed (${response.status})`);
  }

  if (!json.results?.length) {
    apiDebug('no results in JSON', json);
    throw new Error(json.error || 'No images returned from server.');
  }

  apiDebug('ok', { count: json.results.length, partialErrors: json.partialErrors?.length ?? 0 });

  return mapProxyResults(json);
}


export async function generateClipartParallel(
  sourceUri: string,
  styleIds: string[],
  options?: GenerationOptions,
): Promise<GenerationOutcome> {
  const styles = sanitizeStyles(styleIds);

  if (CLIPART_API_BASE_URL) {
    return generateViaProxy(sourceUri, styles, options);
  }

  return mockGenerateParallel(styles);
}
