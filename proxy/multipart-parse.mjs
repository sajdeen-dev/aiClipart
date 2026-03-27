/**
 * Minimal multipart/form-data parser for our mobile client fields only.
 * Extracts utf-8 text fields and raw binary for `image`.
 */

export function parseMultipart(body, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;\s]+))/i.exec(contentType || '');
  if (!m) {
    throw new Error('Expected multipart boundary');
  }
  const rawBoundary = (m[1] || m[2] || '').trim();
  const boundaryBuf = Buffer.from(`--${rawBoundary}`);

  const out = { fields: {}, image: null, imageMime: 'image/jpeg' };

  let pos = body.indexOf(boundaryBuf);
  if (pos === -1) {
    throw new Error('Invalid multipart body');
  }

  while (pos !== -1) {
    pos += boundaryBuf.length;
    if (pos + 1 < body.length && body[pos] === 0x2d && body[pos + 1] === 0x2d) {
      break;
    }
    if (pos + 1 < body.length && body[pos] === 0x0d && body[pos + 1] === 0x0a) {
      pos += 2;
    }

    const headerEnd = body.indexOf(Buffer.from('\r\n\r\n'), pos);
    if (headerEnd === -1) {
      break;
    }
    const header = body.subarray(pos, headerEnd).toString('utf8');
    const dataStart = headerEnd + 4;

    const nextBoundary = body.indexOf(Buffer.from(`\r\n--${rawBoundary}`), dataStart);
    if (nextBoundary === -1) {
      break;
    }

    const nameMatch = /name="([^"]+)"/.exec(header);
    const filenameMatch = /filename="([^"]+)"/.exec(header);
    const typeMatch = /Content-Type:\s*([^\r\n]+)/i.exec(header);

    if (nameMatch) {
      const name = nameMatch[1];
      const chunk = body.subarray(dataStart, nextBoundary);
      if (filenameMatch || name === 'image') {
        out.image = chunk;
        if (typeMatch) {
          out.imageMime = typeMatch[1].trim();
        }
      } else {
        out.fields[name] = chunk.toString('utf8').trim();
      }
    }

    pos = nextBoundary + 2;
  }

  if (!out.image || !out.image.length) {
    throw new Error('Missing image file');
  }

  return out;
}
