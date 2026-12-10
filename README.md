# PopUpCheck Pro

**A free, browser-based pop-up behavior tester and troubleshooting guide.**

Primary website (Japanese): https://popupcheckpro.github.io/  
Secondary website (English, US): https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/

PopUpCheck Pro helps visitors understand browser pop-up behavior and find relevant settings for Chrome, Microsoft Edge, Firefox, Safari, iPhone/iPad, Android, and macOS.

## Website editions

- **Japanese — primary:** [ポップアップブロックの動作を確認する](https://popupcheckpro.github.io/)
- **English (US) — secondary:** [Pop-up Blocker Tester](https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/)

## What the website provides

- Browser-side pop-up behavior diagnostics.
- Browser- and device-specific instructions for allowing or blocking pop-ups.
- Guidance for common pop-up and redirect problems.
- Japanese and US English editions.

## Browser testing documentation

This repository includes developer-focused documentation and small manual test examples. These tests demonstrate limited browser API behavior; they are not a security certification or a complete ad-blocking test.

### Japanese (primary documentation)

- [ブラウザのポップアップ動作テストラボ](docs/ja/browser-popup-test-lab/README.md)
- [ポップアップブロックのテストケースと実施手順](docs/ja/browser-popup-test-lab/test-cases.md)
- [手動テスト用 HTML サンプル](docs/ja/browser-popup-test-lab/examples/popup-behavior-test.html)

### English (US)

- [Browser Pop-up Behavior Test Lab](docs/en/browser-popup-test-lab/README.md)
- [How to Manually Test Browser Pop-up Blocking](docs/en/browser-popup-test-lab/test-cases.md)
- [Manual HTML test example](docs/en/browser-popup-test-lab/examples/popup-behavior-test.html)

## Browser extension

The repository includes a cross-browser PopUpCheck Pro extension project with Manifest V3 builds for Chrome, Microsoft Edge, Opera, and Firefox. The extension performs local browser diagnostics and offers a user-initiated read-only pop-up setting check on supported Chromium browsers.

- [Extension source and build instructions](extension/README.md)
- [Store listing copy (English and Japanese)](extension/STORE_LISTINGS.md)
- [Manual QA test plan](extension/TEST_PLAN.md)
- [Store publishing checklist](extension/PUBLISHING.md)
- [Extension privacy policy](https://popupcheckpro.github.io/extension/privacy-policy.html)

The browser packages are prepared as release candidates. Real stable-browser QA, truthful store screenshots, and marketplace submissions still need to be completed before public release.

## Privacy

The diagnostic is designed to run in the visitor's browser. Review the site's [Privacy Policy](https://popupcheckpro.github.io/privacy-policy/) for current privacy details.

## Important limitations

Browser security rules differ across browsers and devices. A website cannot reliably inspect every extension's filter lists or guarantee that all ads, redirects, or overlays are blocked. Diagnostic results should be treated as observations of the tests available in the current browser, not as a security certification.

## Site information

- [About PopUpCheck Pro](https://popupcheckpro.github.io/about-us/)
- [Contact](https://popupcheckpro.github.io/contact-us/)
- [Editorial and testing policy](https://popupcheckpro.github.io/editorial-policy/)
- [Terms of Service](https://popupcheckpro.github.io/terms-of-service/)

Browser names and trademarks belong to their respective owners. PopUpCheck Pro is an independent project and is not affiliated with or endorsed by Google, Apple, Microsoft, or Mozilla.
