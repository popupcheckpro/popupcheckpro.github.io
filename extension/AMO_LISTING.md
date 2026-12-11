# Firefox Add-ons (AMO) listing and SEO package — PopUpCheck Pro 1.0.0

Prepared: 2026-12-11

This is the proposed listing copy for the Firefox package. It is deliberately limited to functionality present in the Firefox build. Do not claim site-specific popup-setting inspection, ad blocking, malware protection, redirect blocking, or universal popup detection.

## Listing identity

- Product name: PopUpCheck Pro
- Suggested slug: popupcheck-pro
- Version: 1.0.0
- Firefox extension ID: popupcheckpro@popupcheckpro.github.io
- Minimum Firefox: 140.0 (confirm the actual current AMO compatibility selector before submission)
- Package: popupcheckpro-firefox-1.0.0.zip
- Homepage / support website: https://popupcheckpro.github.io/
- Privacy policy: https://popupcheckpro.github.io/extension/privacy-policy.html
- Publisher: PopUpCheck Pro (independent project)

## English listing

### Name
PopUpCheck Pro

### Summary (short, search-relevant)
Run local browser diagnostics and check pop-up controls in Firefox.

### Description
PopUpCheck Pro is a lightweight browser diagnostics extension that helps you inspect Firefox's extension environment and find the browser's pop-up controls.

**What you can do**
- Run local checks of the extension runtime and browser platform.
- Verify that the extension's local resources are available.
- Check which browser diagnostic APIs are available.
- Open Firefox's privacy settings to review the pop-up blocking control.
- Switch between English and Japanese.
- Use a clean interface with light and dark appearance support.

**Privacy**
- No analytics or advertising trackers.
- No browsing history or website content collection.
- No website access or host permissions are requested.
- No background network requests or remote executable code.
- Diagnostic results are processed locally and are not uploaded.

**Firefox limitation**
Firefox does not expose the same site-specific pop-up content-settings API used by this extension's Chromium builds. Therefore, the Firefox version does not claim to read the saved pop-up permission for an individual website. It provides local diagnostics and a shortcut to Firefox settings instead.

PopUpCheck Pro is an independent project and is not affiliated with Mozilla.

### Category suggestions
Choose the closest available AMO categories based on the actual form. Preferred: Privacy & Security, then Web Development or the closest utility category if offered. Do not select unrelated categories.

## 日本語リスティング

### 名前
PopUpCheck Pro

### 概要
Firefox のローカル診断を実行し、ポップアップ設定を確認できます。

### 説明
PopUpCheck Pro は、Firefox の拡張機能環境をローカルで診断し、ポップアップブロック設定を確認するための軽量ツールです。

**主な機能**
- 拡張機能の実行環境とブラウザー情報をローカルで確認
- 拡張機能内のリソースが利用可能かを確認
- 利用可能なブラウザー診断 API を確認
- Firefox のプライバシー設定を開き、ポップアップブロック設定を確認
- 英語と日本語の表示に対応
- ライト / ダーク表示に対応

**プライバシー**
- アクセス解析や広告トラッカーを使用しません。
- 閲覧履歴やウェブサイトの内容を収集しません。
- ウェブサイトへのアクセス権限を要求しません。
- バックグラウンド通信や外部コードの読み込みを行いません。
- 診断結果はブラウザー内で処理され、外部へ送信されません。

**Firefox 版の制限**
Firefox では、Chromium 系ブラウザーと同じサイト別ポップアップ設定 API を利用できません。そのため、Firefox 版は個別サイトの保存済みポップアップ許可設定を読み取るとは説明していません。ローカル診断と Firefox 設定へのショートカットを提供します。

PopUpCheck Pro は独立したプロジェクトであり、Mozilla とは提携していません。

## Search relevance and metadata guidance

AMO listing search relevance should come from accurate product naming, a clear summary, a readable feature description, and the closest accurate categories. Do not add keyword stuffing or repeat search phrases unnaturally.

Natural concepts covered in the copy:
- Firefox pop-up settings
- browser diagnostics
- pop-up blocker settings
- local browser check
- privacy-focused extension
- Firefox settings shortcut

Use the English listing as the default locale if the publisher wants Tier-1 English discovery. Add Japanese as a localization after checking the Japanese copy in AMO's locale editor. Do not place a long list of keywords into the description.

## Reviewer notes (paste into AMO reviewer notes)

PopUpCheck Pro uses Manifest V3 and has no required permissions, host permissions, content scripts, background scripts, analytics, tracking, remote code, or data transmission. The Firefox manifest declares `browser_specific_settings.gecko.data_collection_permissions.required: ["none"]`. The extension's diagnostics read extension runtime and platform APIs locally. The settings button opens Firefox's built-in privacy preferences. The Firefox build does not use the Chromium `contentSettings` API and does not read or modify per-site pop-up settings.

Source code is available in the public repository:
https://github.com/popupcheckpro/popupcheckpro.github.io/tree/main/extension

## Publisher decisions that must not be guessed

- Select the software license that the publisher actually intends to grant. No license is assumed by this document.
- Enter a support email only if the publisher controls that address. Do not invent one.
- Select only categories actually available in the AMO form and relevant to the extension.
- Mark whether the add-on is experimental based on release readiness and the actual QA status.
- Answer every data collection and privacy question consistently with the shipped package.
- Do not claim full production QA until the Firefox install and functional tests have been run on a real Firefox installation.

## SEO / quality release gate

Before public submission:
1. Install the exact Firefox ZIP in a current stable Firefox desktop build.
2. Test English and Japanese UI, local diagnostics, settings shortcut, and repeated use.
3. Capture real screenshots from the installed extension; do not fabricate result screenshots.
4. Check the AMO validator and fix all errors and security/privacy warnings.
5. Confirm the privacy policy URL opens publicly.
6. Confirm the publisher-controlled support contact and license.
7. Submit for AMO listing and wait for Mozilla's review/signing decision.
