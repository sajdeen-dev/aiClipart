# AI Clipart (Android)

React Native app for uploading a portrait, running **parallel style generations** (cartoon, flat illustration, anime, pixel art, sketch), then **sharing PNGs** via the system sheet. Default build runs in **demo mode** without any API keys; point `app/config.ts` at your own HTTPS proxy when you are ready for real inference.

## Submission links (fill before sending)

- **APK (Google Drive):** _add your public link_
- **Screen recording (Google Drive):** _add your public link_

## Setup

Requirements: Node ≥ 22 (see `package.json` engines), Android SDK, JDK for Gradle.

```sh
npm install
npm start
# separate terminal
npm run android
```

Release APK (adjust signing as needed for Play-testing):

```sh
cd android && ./gradlew assembleRelease
# output: android/app/build/outputs/apk/release/app-release.apk
```

### Replicate (recommended)

Your **`REPLICATE_API_TOKEN` never goes in the app.** Run the included Node proxy on your machine or a tiny host (Railway, Fly, VPS), then point the app at that HTTPS (or HTTP) origin.

```sh
export REPLICATE_API_TOKEN=r8_xxxxxxxx
export PORT=8787
cd proxy && node replicate-proxy.mjs
```

- Default model: `lucataco/realistic-vision-v5-img2img` (img2img + prompt per style). Override with `REPLICATE_IMG2IMG_MODEL` and optionally pin `REPLICATE_MODEL_VERSION` (64-char id) to avoid a lookup call.
- **Android emulator** talking to your laptop: set `CLIPART_API_BASE_URL` in `app/config.ts` to `http://:8787`. Debug builds allow cleartext HTTP (`android/app/build.gradle`).
- **Physical device**: use your computer’s LAN IP, e.g. `http://:8787`, or deploy the proxy with HTTPS.

Multipart fields the app sends (see `app/services/clipartGeneration.ts`):

| Field | Purpose |
|--------|---------|
| `image` | JPEG from the picker |
| `styles` | JSON array, e.g. `["cartoon","anime"]` |
| `promptExtra` | Optional — appended to each style prompt |
| `intensity` | Optional — img2img **strength** (proxy clamps ~0.35–0.92) |

Response: `{ "results": [ { "styleId", "imageUri" } ] }`. If some styles fail, the proxy may return **207** with the same shape plus `partialErrors`.

### Other backends

Any service that implements the same `POST /v1/generate` contract will work. See `proxy/worker.example.js` for a stub Worker outline.

## Tech decisions

- **React Native 0.84** — single codebase, fast iteration; assignment target is Android APK.
- **React Navigation (native stack)** — simple flow: Home → Upload → StylePicker (parallel grid) → Result (before/after + share).
- **react-native-image-picker** — camera + library, with `maxWidth` / `maxHeight` / `quality` for client-side downscaling.
- **react-native-share + react-native-fs** — download remote output to cache and open the native share sheet (meets PNG share requirement without exposing storage paths in JS logs).

## Tradeoffs

- **Demo mode vs. live AI:** Shipping a trustworthy APK in 72h without leaking keys means a **mock stagger** when `CLIPART_API_BASE_URL` is empty. Evaluators still see skeleton → processing → done, grid, and share. Real models are intentionally behind your proxy.
- **SVG:** True vector export is not implemented in-app; the UI explains that SVG needs server-side vectorization.
- **Rate limiting:** Light client throttle (`MIN_GENERATE_INTERVAL_MS`); stronger limits belong on the proxy (see worker example comments).

## App map (code)

| Area        | Location |
|------------|----------|
| Nav types  | `app/navigation/types.ts` |
| Generation | `app/services/clipartGeneration.ts` |
| Picker     | `app/utils/pickImage.ts` |
| Share      | `app/utils/shareDownload.ts` |
| Screens    | `app/screens/*.tsx` |

## Stitch / UI note

Component layout originated from a Stitch-style spec and was **tightened for navigation, loading states, and export** rather than pasted wholesale.

---

MIT license follows the default RN template where applicable.
