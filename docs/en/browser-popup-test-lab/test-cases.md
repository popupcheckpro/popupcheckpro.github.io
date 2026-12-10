# How to Manually Test Browser Pop-up Blocking

This guide explains how to observe browser pop-up behavior using repeatable manual tests. The goal is to understand browser behavior—not to certify an ad blocker or detect every pop-up.

## Quick check

For a user-facing browser diagnostic and troubleshooting guidance, visit [PopUpCheck Pro in Japanese](https://popupcheckpro.github.io/) or the [English (US) version](https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/).

Developers can also use the repository's [manual HTML test example](./examples/popup-behavior-test.html). Open it locally or serve it from a test environment you control.

## Before testing

1. Record the browser name and exact version.
2. Record the operating system and device type.
3. Check the browser's pop-up permission for the test page.
4. Record relevant extensions and whether they are enabled.
5. If practical, repeat with extensions disabled to compare the results.

Restore any settings you changed after testing.

## Test cases

### Case A: Pop-up opened directly from a user click

- Action: Click the direct-test button.
- Implementation: Call `window.open()` inside the click event handler.
- Record: Whether a new tab or window appears, whether a Window reference is returned, and whether the browser displays a blocking notice.

### Case B: Pop-up attempted after a timer

- Action: Click the delayed-test button and wait one second.
- Implementation: Call `window.open()` from a `setTimeout()` callback.
- Record: The same observations as Case A.
- Note: The delayed call may no longer be treated as directly associated with the user's activation, so the result can differ.

### Case C: Repeat after changing the browser permission

- Action: Change the pop-up permission for the test page, then repeat Cases A and B.
- Record: The setting before and after the change and the observed results.
- Safety: Only change permissions for a test page you trust. Do not grant unnecessary permissions to unrelated sites.

## Results worksheet

| Field | What to record |
|---|---|
| Test date | YYYY-MM-DD |
| Browser / version | Exact installed version |
| OS / device | Actual environment |
| Pop-up permission | Allow / Block / Default |
| Extensions | Names and enabled state, or None |
| Test case | A / B / C |
| Observation | Opened / Did not open / Browser notice |
| Repeatability | Reproduced / Not reproduced |
| Notes | Error messages and relevant conditions |

Keep conditions as consistent as possible when comparing browsers or operating systems. Do not draw broad security or ad-blocking conclusions from one test.

## Interpreting results

- If `window.open()` returns `null`, the browser may not have created a new browsing context. This alone does not establish the exact reason.
- If a window opens, that does not mean all pop-ups or redirects are allowed.
- Browser version, user activation, site permissions, iframe sandbox attributes, extensions, and privacy settings can affect results.
- This test does not read extension filter lists or inspect third-party advertising networks.

## Frequently asked questions

### Does a pop-up that fails to open always mean it was blocked?

No. Browser settings, user activation, the execution context, iframe restrictions, and other conditions may affect the result.

### Can this test detect every advertising pop-up?

No. It checks a limited set of browser API behaviors and does not measure the completeness of ad blocking.

### Will every browser produce the same result?

Not necessarily. Record each browser, operating system, settings, and extension combination separately.

## Related resources

- [PopUpCheck Pro — Japanese homepage](https://popupcheckpro.github.io/)
- [PopUpCheck Pro — English (US)](https://popupcheckpro.github.io/pop-up-blocker-tester-live-browser-fixer/)
- [Browser Pop-up Behavior Test Lab overview](./README.md)
- [Manual HTML test example](./examples/popup-behavior-test.html)

Browser settings and security behavior can change. Re-check results in the actual environment you use.
