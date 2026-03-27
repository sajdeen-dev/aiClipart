# AI Clipart App — Technical Documentation

This document describes the **aiClipartApp** React Native client, its **generation proxy**, configuration, and deployment concerns. **Server hostnames and IPs are intentionally not fixed here**; substitute your own proxy URL (for example a domain, load balancer, or private host) wherever you see `YOUR_PROXY_ORIGIN`.

---

## 1. Product overview

**AI Clipart** lets a user:

1. Open the app and browse marketing/home content.
2. **Upload** a portrait from the gallery or camera (with size and format checks).
3. **Pick one or more visual styles** (cartoon, flat illustration, anime, pixel art, sketch) in a masonry-style grid.
4. **Generate** stylized images in parallel (live API or built-in demo mode).
5. **Preview results**, apply optional tweaks, and **share downloaded PNGs** via the system share sheet.

Inference is **not** performed inside the app. A small **Node HTTP proxy** holds the Replicate API token and calls Replicate’s img2img API. The mobile app only talks to `YOUR_PROXY_ORIGIN` over `POST /v1/generate`.

---

## 2. Architecture

```mermaid
flowchart LR
  subgraph mobile [React Native app]
    UI[Screens and components]
    Svc[clipartGeneration.ts]
    UI --> Svc
  end
  subgraph server [Your infrastructure]
    Proxy[replicate-proxy.mjs]
    Rep[Replicate API]
    Proxy --> Rep
  end
  Svc -->|multipart POST /v1/generate| Proxy
```

| Layer | Responsibility |
|--------|----------------|
| **App** | Image picking, UI, throttled `fetch`, share/download to cache. |
| **Proxy** | Parse multipart, map styles → prompts, upload image to Replicate, run predictions, return JSON with image URLs. |
| **Replicate** | Model execution; **API token stays server-side only**. |

---

## 3. Technology stack

| Area | Choice |
|------|--------|
| Framework | React Native **0.84.1** |
| React | **19.2.x** |
| Navigation | `@react-navigation/native` + **native stack** |
| Images | `react-native-image-picker` (camera + library) |
| Layout / grids | `react-native-masonry-list`, custom components |
| Share / files | `react-native-share`, `react-native-fs` |
| Proxy runtime | Node.js **≥ 22.11** (see `package.json` `engines`) |

Hermes is enabled on Android (`android/gradle.properties`). iOS uses the New Architecture flag in `Info.plist` as set by the template.

---

## 4. Repository layout (app-relevant)

| Path | Purpose |
|------|---------|
| `App.tsx` | `NavigationContainer`, stack: Home → Upload → StylePicker → Result. |
| `app/navigation/types.ts` | `RootStackParamList` and screen params. |
| `app/config.ts` | `CLIPART_API_BASE_URL`, upload limits, throttle, API debug logging. |
| `app/constants/clipartStyles.ts` | Style ids, labels, mock result URLs (demo). |
| `app/services/clipartGeneration.ts` | Mock vs proxy generation, multipart contract. |
| `app/utils/pickImage.ts` | Permissions, resizing options, `MAX_UPLOAD_BYTES` enforcement. |
| `app/utils/shareDownload.ts` | Download remote URL to cache, open share sheet. |
| `app/screens/*.tsx` | Feature screens. |
| `app/components/*.tsx` | UI building blocks; `app/components/index.ts` re-exports. |
| `app/theme/index.ts` | Colors, spacing, typography tokens. |
| `proxy/replicate-proxy.mjs` | Main proxy server. |
| `proxy/multipart-parse.mjs` | Multipart body parsing. |
| `proxy/style-prompts.mjs` | Per-style positive/negative prompts. |
| `proxy/worker.example.js` | Sketch for alternate backends (e.g. edge worker). |

---

## 5. Navigation and data flow

**Stack routes** (`RootStackParamList`):

- **Home** — Landing, hero, style teaser grid, entry to upload flow.
- **Upload** — Pick or capture photo; navigate to StylePicker with `sourceUri`.
- **StylePicker** — Select styles (validated list), optional tweaks; calls `generateClipartParallel`, then navigates to **Result** with `sourceUri` and `results[]`.
- **Result** — Before/after presentation, export/share, related UI.

**Generation** (`generateClipartParallel`):

- If `CLIPART_API_BASE_URL` is **empty** → **demo mode**: staggered delays and `MOCK_RESULT_BY_STYLE` URLs (no network).
- If set → **POST** `${CLIPART_API_BASE_URL}/v1/generate` with multipart body (see below).

---

## 6. API contract (proxy)

**Endpoint:** `POST /v1/generate`  
**Content-Type:** `multipart/form-data`

| Field | Required | Description |
|--------|----------|-------------|
| `image` | Yes | JPEG (app sends `upload.jpg`); proxy may accept other types when forwarded to Replicate. |
| `styles` | Yes | JSON array of style ids, e.g. `["cartoon","anime"]`. App allows 1–6 known ids. |
| `promptExtra` | No | Appended to each style’s prompt. |
| `intensity` | No | img2img strength; proxy typically clamps to a safe range (e.g. ~0.35–0.92). |

**Success JSON:**

```json
{
  "results": [
    { "styleId": "cartoon", "imageUri": "https://..." }
  ],
  "partialErrors": []
}
```

`partialErrors` is optional; the app accepts **HTTP 207** as partial success when some styles fail.

Errors should return a JSON body with an `error` string when possible; the client surfaces `response.text` on hard failures.

---

## 7. Configuration (`app/config.ts`)

| Constant | Meaning |
|----------|---------|
| `CLIPART_API_BASE_URL` | Origin of your proxy, **no trailing slash required**. Examples: **`http://:8787`** (Android emulator → host), **`http://<LAN-HOST>:8787`** (device on same Wi‑Fi), **`https://clipart-api.yourdomain.com`**. Use **`YOUR_PROXY_ORIGIN`** in docs and tickets—do not publish real cloud instance IPs in public READMEs. |
| `MAX_UPLOAD_BYTES` | Client-side cap (default 6 MB). |
| `MIN_GENERATE_INTERVAL_MS` | Minimum time between generate calls (simple client throttle). |
| `CLIPART_API_DEBUG` | Logs `[clipart-api]` lines in dev when enabled. |

**Demo mode:** set `CLIPART_API_BASE_URL` to `''` (empty string) so the app never calls a server.

---

## 8. Running the proxy

From the repo root (requires `REPLICATE_API_TOKEN`):

```bash
export REPLICATE_API_TOKEN=r8_xxxxxxxx
export PORT=8787
cd proxy && node replicate-proxy.mjs
```

Optional environment variables (see header comments in `replicate-proxy.mjs`):

- `REPLICATE_IMG2IMG_MODEL` — default `lucataco/realistic-vision-v5-img2img`
- `REPLICATE_MODEL_VERSION` — 64-char version id to skip model lookup
- `CLIPART_PROXY_DEBUG` — set `0` to silence stderr diagnostics

The proxy listens on **`0.0.0.0:PORT`** so it accepts connections from emulators and LAN devices when firewall rules allow.

---

## 9. Platform notes

### Android

- **Permissions** (`AndroidManifest.xml`): `INTERNET`, `CAMERA`, media read (scoped storage / legacy storage as needed).
- **Cleartext HTTP:** `usesCleartextTraffic` is tied to build type placeholders: **debug `true`**, **release `false`** (`android/app/build.gradle`). For **HTTPS-only** production APIs, release behavior is appropriate. For HTTP to a dev server, use debug builds or adjust release placeholders with care.

### iOS

- **App Transport Security:** Non-HTTPS APIs require an exception for the **hostname** you use in `CLIPART_API_BASE_URL` (e.g. `NSExceptionDomains` with `NSExceptionAllowsInsecureHTTPLoads`). Prefer **HTTPS** in production so ATS exceptions are unnecessary.
- Update `Info.plist` whenever the proxy host changes so ATS matches your configured origin.

---

## 10. Security and secrets

- **Never** embed `REPLICATE_API_TOKEN` (or any cloud provider secret) in the React Native bundle.
- Treat **`CLIPART_API_BASE_URL`** as environment-specific: dev, staging, and production can differ; avoid committing production-only URLs if the repo is public (use `.env` + build flavors or CI injection if you adopt them).
- Rate limiting and abuse controls belong **on the proxy** (the client throttle is only a courtesy).

---

## 11. Building and running the app

**Install and start Metro:**

```bash
npm install
npm start
```

**Android** (separate terminal):

```bash
npm run android
```

**iOS** (macOS, CocoaPods installed):

```bash
cd ios && pod install && cd ..
npm run ios
```

**Release APK** (signing as per your release process):

```bash
cd android && ./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```

---

## 12. Testing modes

| Mode | Condition | Behavior |
|------|-----------|----------|
| Demo | `CLIPART_API_BASE_URL === ''` | Local delays + Unsplash mock URLs per style. |
| Live | Non-empty base URL | Real multipart request; handles 200/207 and errors. |

---

## 13. Troubleshooting

| Symptom | Checks |
|---------|--------|
| Network request failed / cleartext blocked | Android: debug vs release cleartext; iOS: ATS domain exception or switch to HTTPS. |
| Connection refused | Proxy running? Firewall/security group allows `PORT` from device network? Correct host (emulator uses `10.0.2.2` for host machine). |
| 401 / Replicate errors | Token and model env on proxy; Replicate account billing/limits. |
| Image too large | User photo over `MAX_UPLOAD_BYTES` or picker limits in `pickImage.ts`. |

Enable **`CLIPART_API_DEBUG`** in dev builds to trace URLs and status (without logging full binary bodies in normal use).

---

## 14. Extensibility

- **Alternate backends:** Implement the same `POST /v1/generate` multipart contract; see `proxy/worker.example.js`.
- **New styles:** Extend `CLIPART_STYLE_ORDER`, labels, mocks, and `proxy/style-prompts.mjs` together so ids stay consistent.

---

## 15. License

Where applicable, the React Native template and your project license terms apply; see repository `README.md` for summary.

---

*This documentation uses placeholders such as `YOUR_PROXY_ORIGIN` / `<LAN-HOST>` instead of specific cloud instance addresses. Configure the real values only in local config, CI secrets, or private runbooks.*
