# Store listing copy

Use the appropriate localized listing for each marketplace. Do not claim that the extension blocks ads, redirects, every pop-up, or all malicious behavior.

## English (US)

**Name**
PopUpCheck Pro

**Short description**
Check browser pop-up settings and run private, local browser diagnostics.

**Detailed description**
PopUpCheck Pro helps you understand your browser's pop-up controls.

Features:
- Run a quick local check of the extension runtime and supported browser APIs.
- On supported Chromium browsers, enter a website to read its stored pop-up setting.
- Review a clear explanation of whether the browser setting allows or blocks pop-ups for that origin.
- Open the browser's pop-up settings page when you need to review them.
- Use the interface in English or Japanese.

Privacy by design:
- No analytics or tracking.
- No browsing-history collection.
- No website content injection.
- No website access is requested at installation.
- The optional pop-up settings permission is requested only when you choose to check a website. The extension reads the setting and does not change it.

Limitations: The result reports the browser's stored pop-up content setting. It cannot guarantee how every script, redirect, advertisement, iframe, or extension will behave. Firefox does not expose the same site-specific pop-up settings API to this build, so the extension provides a route to browser settings instead.

Independent project. Not affiliated with Google, Microsoft, Mozilla, or Opera.

**Suggested category**
Developer Tools (or the closest available utility category in the target store).

**Suggested search terms**
pop-up test, popup settings, browser diagnostics, pop-up blocker, website settings, popup checker

## 日本語

**名前**
PopUpCheck Pro

**短い説明**
ブラウザーのポップアップ設定を確認し、ローカル診断を実行します。

**詳細説明**
PopUpCheck Pro は、ブラウザーのポップアップ設定を確認するためのシンプルな拡張機能です。

主な機能:
- 拡張機能の実行環境とブラウザー API をローカルで診断
- 対応する Chromium 系ブラウザーで、指定したウェブサイトの保存済みポップアップ設定を読み取り
- 設定がポップアップを許可またはブロックしているかを表示
- ブラウザーのポップアップ設定ページを開く
- 英語と日本語の表示に対応

プライバシー:
- アクセス解析や追跡を行いません。
- 閲覧履歴を収集しません。
- ウェブページへスクリプトを挿入しません。
- インストール時にウェブサイトへのアクセス権限を要求しません。
- サイト設定の確認をユーザーが選択した場合のみ、任意のポップアップ設定読み取り権限を要求します。設定の変更は行いません。

制限事項: 表示するのはブラウザーに保存されたポップアップ設定です。すべてのスクリプト、リダイレクト、広告、iframe、他の拡張機能の動作を保証するものではありません。Firefox 版では同じサイト別ポップアップ設定 API を利用できないため、ブラウザー設定へのリンクを案内します。

本拡張機能は独立したプロジェクトであり、Google、Microsoft、Mozilla、Opera とは提携していません。

**推奨カテゴリ**
開発者ツール（ストアに適切なユーティリティカテゴリがある場合はそちらを選択）。

**検索語の候補**
ポップアップテスト, ポップアップ設定, ブラウザー診断, ポップアップブロック, サイト設定, ポップアップ確認

## Listing notes for reviewers

- The only optional Chromium permission is `contentSettings`, which is requested after a user action to read a selected origin's pop-up setting.
- The extension calls `contentSettings.popups.get()` only. It does not call `set()` or `clear()`.
- There are no remote services, accounts, analytics, tracking, or data transmissions.
- The Firefox package omits the Chromium-only setting API permission and clearly explains the limitation.
- If a marketplace requires a privacy disclosure, use the public extension policy URL in `PUBLISHING.md` and ensure the store form says that no user data is collected or transmitted.
