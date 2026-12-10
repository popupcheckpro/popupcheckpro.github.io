# PopUpCheck Pro browser extension

A small, cross-browser extension for inspecting a browser's pop-up content setting and running local extension-API diagnostics.

## What it does

- Runs local checks against the extension runtime, browser platform API, extension-local resource URL, and pop-up settings API.
- On supported Chromium browsers, lets the user enter one `http://` or `https://` origin and read the browser's stored pop-up setting for that origin.
- Requests the Chromium `contentSettings` API permission only after the user submits the website check. The extension calls the read-only `popups.get()` method; it never calls `set()` or `clear()`.
- Provides a browser settings shortcut and a bilingual English/Japanese interface.
- Performs no analytics, tracking, background network calls, remote code loading, telemetry, browsing-history access, or website-content injection. Help/privacy links navigate externally only when clicked.

## Browser builds

| Target | Manifest | Site-specific setting check |
|---|---|---|
| Chrome | Manifest V3 | Yes, after optional permission |
| Microsoft Edge | Manifest V3 | Yes, after optional permission |
| Opera | Manifest V3 | Yes, after optional permission; verify the current Opera release during QA |
| Firefox | Manifest V3 | Not exposed by this build; the UI directs users to Firefox settings |

The Firefox build declares `data_collection_permissions.required: ["none"]`. Chromium builds declare `contentSettings` as an optional API permission. There are no required permissions, host permissions, content scripts, or background workers.

## Build locally

Requires Node.js 20 or later. No third-party npm packages are used.

```sh
cd extension
npm test
npm run build
npm run validate
```

The generated folders are under `dist/`. To make store ZIPs on macOS/Linux (the manifest must be at the archive root):

```sh
cd dist
for browser in chrome edge opera firefox; do
  (cd "$browser" && zip -qr "../popupcheckpro-${browser}-1.0.0.zip" .)
done
```

On Windows, select the contents inside each target folder (so `manifest.json` is at the ZIP root) and choose **Compress to ZIP file**, or use `Compress-Archive -Path .\\chrome\\* -DestinationPath .\\popupcheckpro-chrome-1.0.0.zip` in PowerShell, adjusting the target folder for each browser.

## Load an unpacked build

- Chrome: open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select `dist/chrome/`.
- Edge: open `edge://extensions`, enable Developer mode, choose **Load unpacked**, and select `dist/edge/`.
- Opera: open `opera://extensions`, enable Developer mode, choose **Load unpacked**, and select `dist/opera/`.
- Firefox: open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/firefox/manifest.json`.

## Important limitation

The site-specific check reports the browser's stored pop-up content setting for an origin. It does not test every JavaScript pop-up, redirect, ad, overlay, iframe, or extension filter. Browser gesture rules, site code, enterprise policy, and browser versions can affect actual behavior. The result is not a security certification or a guarantee that a pop-up will appear.

## Privacy

See the public [extension privacy policy](https://popupcheckpro.github.io/extension/privacy-policy.html). The extension is designed to keep diagnostics local to the browser.

## Release checklist

See [TEST_PLAN.md](TEST_PLAN.md), [STORE_LISTINGS.md](STORE_LISTINGS.md), and [PUBLISHING.md](PUBLISHING.md) before submitting to a store. Automated checks do not replace real-browser testing or each store's certification review.
