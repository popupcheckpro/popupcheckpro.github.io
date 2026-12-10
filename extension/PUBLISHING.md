# Store publishing checklist

These steps prepare the packages and listing text. They do not submit the extension or create marketplace publisher accounts.

## 1. Build and inspect

```sh
cd extension
npm test
npm run validate
npm run build
cd dist
(cd chrome && zip -qr ../popupcheckpro-chrome-1.0.0.zip .)
(cd edge && zip -qr ../popupcheckpro-edge-1.0.0.zip .)
(cd opera && zip -qr ../popupcheckpro-opera-1.0.0.zip .)
(cd firefox && zip -qr ../popupcheckpro-firefox-1.0.0.zip .)
```

Each ZIP must contain `manifest.json` at its archive root (not inside an extra browser-named folder). Firefox AMO accepts an installable extension package and signs the submitted package; use the Firefox build, not a Chromium ZIP.

## 2. Public privacy URL

`https://popupcheckpro.github.io/extension/privacy-policy.html`

Verify this URL in a private browser window after the site deployment completes. Do not submit an inaccessible or draft-only policy URL.

## 3. Chrome Web Store

1. Open the Chrome Web Store Developer Dashboard and sign in to the publisher account.
2. Create a new item and upload `popupcheckpro-chrome-1.0.0.zip`.
3. Use the English listing copy in `STORE_LISTINGS.md`; add Japanese localization only after checking every translated field.
4. Add screenshots captured from the tested extension, a 128×128 icon, category, support contact, and the privacy policy URL.
5. In Privacy practices, declare no collection or transmission of user data, no remote code, and justify the optional `contentSettings` permission as a user-initiated read of the selected site's browser pop-up setting. Do not describe it as a website content permission.
6. Submit for review and address any reviewer feedback.

## 4. Microsoft Edge Add-ons

1. Open Microsoft Partner Center and sign in to the extension publisher account.
2. Create a submission and upload `popupcheckpro-edge-1.0.0.zip`.
3. Complete the single-purpose statement, permission justification, remote-code declaration, data-use statement, and privacy policy URL consistently with the package.
4. Add truthful English/Japanese listing details, screenshots, icons, and support information.
5. Submit for certification. The listing and package must be fully testable and production-ready.

## 5. Opera Add-ons

1. Sign in to the Opera add-ons developer site.
2. Upload `popupcheckpro-opera-1.0.0.zip` and complete the listing fields.
3. Provide a clear explanation of the optional permission, privacy policy, screenshots, and support details.
4. Submit for moderation. Check Opera-specific compatibility on the current stable Opera desktop release before submission.

## 6. Firefox Add-ons (AMO)

1. Sign in to addons.mozilla.org/developers/.
2. Submit `popupcheckpro-firefox-1.0.0.zip` for listing and signing.
3. Confirm the Gecko extension ID remains `popupcheckpro@popupcheckpro.github.io` for future updates.
4. Complete the data collection declaration: required data is `none`.
5. Use the Firefox-specific listing description that accurately explains that site-specific `contentSettings` inspection is unavailable in this build.
6. Submit for review and signing; publish only after Mozilla accepts it.

## 7. Before public launch

- Replace any provisional support contact with an email address that the publisher controls, if the marketplace requires one. Never invent a contact address.
- Confirm ownership and accuracy of all submitted logos, screenshots, text, and privacy details.
- Do not ask for fake reviews, installs, or keyword-stuffed descriptions.
- Marketplace approval is not guaranteed. Approval and search placement are controlled by each platform.
- Publishing may bring product discovery and referral traffic, but it does not guarantee Google rankings, backlinks, or domain-authority increases.
