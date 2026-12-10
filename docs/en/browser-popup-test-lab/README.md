# Browser Pop-up Behavior Test Lab

A small, developer-focused collection of manual tests for understanding how browsers handle pop-up windows. It is intended for learning and QA documentation—not for certifying ad-blocking performance or detecting every pop-up.

## Try the user-facing tool

For a quick browser-side check and troubleshooting guidance, visit the [PopUpCheck Pro Japanese homepage](https://popupcheckpro.github.io/) or the [English (US) Pop-up Blocker Tester](https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/).

## Contents

- [Manual test cases and methodology](./test-cases.md) — repeatable steps, environment notes, and result interpretation.
- [HTML test example](./examples/popup-behavior-test.html) — compares a user-clicked pop-up attempt with a delayed attempt.

## What is tested

- A `window.open()` call made directly inside a user click handler.
- A `window.open()` call made later from a `setTimeout()` callback.
- How results may change when browser site permissions are changed.

## How to run

1. Download or clone this repository.
2. Open the HTML example locally or serve it from a test environment you control.
3. Run both test buttons in the same browser session.
4. Record the browser version, operating system, pop-up permission, extensions, and observed result.
5. Repeat under one changed condition at a time.

## Important limitations

Browser behavior varies by browser, version, operating system, user activation state, site permissions, iframe sandboxing, privacy settings, and extensions. A `null` return from `window.open()` can indicate that a new browsing context was not created, but it does not identify every possible cause.

This project does not inspect extension filter lists, test third-party ad networks, bypass browser protections, or guarantee that ads, redirects, or overlays are blocked. Treat results as observations from a limited manual test, not as a security certification.

## Related resources

- [PopUpCheck Pro — Japanese homepage](https://popupcheckpro.github.io/)
- [PopUpCheck Pro — English (US)](https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/)
- [Japanese test lab](../../ja/browser-popup-test-lab/README.md)
- [Japanese manual test cases](../../ja/browser-popup-test-lab/test-cases.md)

## License

Check the repository's license before reusing or redistributing this material. If no license is provided, copyright remains with the respective rights holder and reuse permission should not be assumed.
