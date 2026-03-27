/**
 * Point this at your proxy (`proxy/replicate-proxy.mjs`). Never put Replicate keys here.
 * Leave empty for mock/demo outputs.
 *
 * Examples:
 * - HTTPS deployment: `https://your-app.fly.dev`
 */
export const CLIPART_API_BASE_URL = 'http://localhost:8787';

/** Max upload size enforced client-side (bytes). */
export const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;

/** Minimum interval between generation requests (simple client throttle). */
export const MIN_GENERATE_INTERVAL_MS = 2500;

/**
 * Log generation HTTP traffic as `[clipart-api]` in Metro / Xcode / Logcat.
 * Mirrors React Native `__DEV__` (false in release builds).
 */
const CLIPART_API_DEBUG_FORCE = false;

export const CLIPART_API_DEBUG =
  CLIPART_API_DEBUG_FORCE ||
  (typeof __DEV__ !== 'undefined' ? __DEV__ : false);
