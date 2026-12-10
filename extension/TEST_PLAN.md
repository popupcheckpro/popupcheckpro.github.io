# Release test plan — PopUpCheck Pro 1.0.0

## Automated checks

Run `npm test`, `npm run validate`, and `npm run build`. The checks cover URL normalization, accepted schemes, browser-family parsing, known setting labels, generated MV3 manifests, required-permission minimization, icon presence, CSP, and Firefox's `none` data-collection declaration.

## Required real-browser checks before store submission

Run on current stable desktop releases; record the exact browser version, OS, date, result, and any console error. Do not mark a check passed unless it was actually run.

| Test | Chrome | Edge | Opera | Firefox |
|---|---:|---:|---:|---:|
| Installs and opens without required-permission warning | Pending | Pending | Pending | Pending |
| English interface renders and controls work | Pending | Pending | Pending | Pending |
| Japanese interface renders and controls work | Pending | Pending | Pending | Pending |
| Local diagnostics return real results | Pending | Pending | Pending | Pending |
| Local scan has a hard timeout and no fake progress | Pending | Pending | Pending | Pending |
| Empty, malformed, `javascript:`, and credential URL inputs are rejected | Pending | Pending | Pending | Pending |
| Website check is unavailable gracefully where API is absent | N/A | N/A | N/A | Pending |
| Optional permission prompt appears only after explicit site-check click | Pending | Pending | Pending | N/A |
| Denying permission does not read a site setting | Pending | Pending | Pending | N/A |
| Allowing permission returns the browser's setting for a test origin | Pending | Pending | Pending | N/A |
| Extension never changes the setting | Pending | Pending | Pending | Pending |
| Browser settings shortcut opens the intended settings page | Pending | Pending | Pending | Pending |
| Popup remains usable after repeated checks | Pending | Pending | Pending | Pending |
| Dark and light OS appearance are legible | Pending | Pending | Pending | Pending |

## Suggested permission tests

Use a test domain for which the browser setting is known. In browser settings, set the pop-up rule to Block, run the site check, and confirm the result states Block. Then change it to Allow and confirm Allow. Repeat with another origin so the checker is not accidentally displaying a constant. This is a manual test only; do not ship hard-coded expected settings.

## Security / policy checks

- Inspect each generated ZIP and confirm it contains only the manifest, local HTML/CSS/JS, and local PNG icons.
- Confirm no remote scripts, `eval`, obfuscated bundles, analytics SDKs, hidden redirects, content scripts, or unsolicited tabs are present.
- Confirm no `host_permissions`, `<all_urls>`, `activeTab`, `scripting`, `tabs` permission, `history`, or `cookies` permission is declared.
- Verify that no call to `contentSettings.set()` or `.clear()` exists in the shipped code.
- Test the exact store ZIP rather than only the source directory.
- Capture truthful screenshots from the final built extension after QA; never use mock result screenshots as proof of functionality.

## Release gate

Do not submit until all applicable real-browser test rows are completed, store assets are captured from the real build, the privacy URL is publicly reachable, and each store's disclosure form accurately matches the extension's actual permission behavior.
