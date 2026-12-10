import { normalizeWebsiteUrl, detectBrowserFamily, describePopupSetting, canRequestContentSettings } from "./core.js";

const api = globalThis.browser || globalThis.chrome;
const promiseNamespace = Boolean(globalThis.browser && api === globalThis.browser);
const $ = (selector) => document.querySelector(selector);

const messages = {
  en: {
    languageLabel: "Language", localOnly: "PRIVATE BY DESIGN", headline: "Check your browser's pop-up controls.",
    introText: "Run local diagnostics, then inspect the browser pop-up setting for one website when you choose.",
    diagnosticsTitle: "Local browser check", diagnosticsSubtitle: "Checks extension APIs only. No website is opened.",
    scanButton: "Run local check", scanReady: "Ready to check this browser.", scanRunning: "Checking available browser APIs…",
    scanComplete: "Local check finished. Results below.", scanFailed: "The local check could not finish completely.",
    scanEmpty: "Results will appear here after the check.", scanLimit: "The scan reports API capability, not whether every website pop-up will appear.",
    websiteTitle: "Check one website", websiteSubtitle: "Read the browser's pop-up content setting for the site you enter.",
    optional: "OPTIONAL", websiteLabel: "Website URL", permissionNote: "On supported browsers, the next step asks for the optional permission to read pop-up settings. This extension never changes them.",
    websiteCheckButton: "Check pop-up setting", checking: "Checking the selected website…", settingsButton: "Open browser pop-up settings",
    privacyLine: "No analytics, tracking, or background data uploads.", guideLink: "Browser help guide", privacyLink: "Privacy",
    runtime: "Extension runtime", runtimeDetail: "Manifest and extension context are available.", platform: "Browser platform", platformDetail: "Platform information returned by the browser.",
    localAsset: "Local extension page", localAssetDetail: "Extension-local resource URL is available.", popupApi: "Pop-up settings API", popupApiDetail: "The browser exposes a readable pop-up settings API.",
    permissionState: "Optional permission", permissionGranted: "Granted", permissionNotGranted: "Not granted — no website setting was read.",
    supported: "Supported", unavailable: "Not available", passed: "Passed", failed: "Failed", limited: "Limited",
    scanTimeout: "Timed out; try again.", permissionDenied: "Permission was not granted. No website setting was read.",
    apiUnavailable: "This browser does not expose the pop-up settings API to extensions. Use the browser settings page instead.",
    settingTitle: "Pop-up setting for", allow: "Allowed by the browser setting", block: "Blocked by the browser setting", ask: "The browser will ask when needed", unknown: "The browser returned an unrecognized setting",
    settingDisclaimer: "This is the browser's stored site setting. It does not guarantee that every kind of pop-up will open or be blocked.",
    invalidUrl: "Enter a valid http:// or https:// website address.", settingsFailed: "Could not open browser settings from this extension window.",
    browserName: "Browser", operatingSystem: "Operating system", architecture: "Architecture", locale: "Interface language",
    permissionRequest: "Approve the optional browser setting permission to continue.", scanSummary: "Core checks completed", localPermission: "No site access was requested."
  },
  ja: {
    languageLabel: "言語", localOnly: "プライバシーを重視", headline: "ブラウザーのポップアップ設定を確認。",
    introText: "ローカル診断を実行し、必要な場合に選択したウェブサイトのポップアップ設定を確認できます。",
    diagnosticsTitle: "ブラウザーのローカル診断", diagnosticsSubtitle: "拡張機能 API のみを確認します。ウェブサイトは開きません。",
    scanButton: "ローカル診断を実行", scanReady: "診断を開始できます。", scanRunning: "利用可能なブラウザー API を確認中…",
    scanComplete: "ローカル診断が完了しました。", scanFailed: "一部の診断を完了できませんでした。",
    scanEmpty: "診断後に結果がここに表示されます。", scanLimit: "API の利用可否を確認するもので、すべてのポップアップの表示を保証するものではありません。",
    websiteTitle: "ウェブサイトを確認", websiteSubtitle: "入力したサイトに対するブラウザーのポップアップ設定を読み取ります。",
    optional: "任意", websiteLabel: "ウェブサイト URL", permissionNote: "対応ブラウザーでは、ポップアップ設定を読み取るための任意の権限を確認します。設定を変更することはありません。",
    websiteCheckButton: "ポップアップ設定を確認", checking: "選択したウェブサイトを確認中…", settingsButton: "ブラウザーのポップアップ設定を開く",
    privacyLine: "分析、追跡、閲覧履歴の取得、外部サーバーへの通信は行いません。", guideLink: "ブラウザーのヘルプ", privacyLink: "プライバシー",
    runtime: "拡張機能の実行環境", runtimeDetail: "マニフェストと拡張機能のコンテキストを確認しました。", platform: "ブラウザー環境", platformDetail: "ブラウザーから環境情報を取得しました。",
    localAsset: "ローカル拡張ページ", localAssetDetail: "拡張機能内のリソース URL を確認しました。", popupApi: "ポップアップ設定 API", popupApiDetail: "ブラウザーがポップアップ設定の読み取り API を提供しています。",
    permissionState: "任意の権限", permissionGranted: "許可済み", permissionNotGranted: "未許可 — サイト設定は読み取っていません。",
    supported: "対応", unavailable: "利用不可", passed: "正常", failed: "失敗", limited: "制限あり",
    scanTimeout: "タイムアウトしました。もう一度お試しください。", permissionDenied: "権限が許可されませんでした。サイト設定は読み取っていません。",
    apiUnavailable: "このブラウザーの拡張機能 API ではポップアップ設定を取得できません。ブラウザー設定ページをご利用ください。",
    settingTitle: "ポップアップ設定:", allow: "ブラウザー設定で許可されています", block: "ブラウザー設定でブロックされています", ask: "必要に応じてブラウザーが確認します", unknown: "認識できない設定値が返されました",
    settingDisclaimer: "これはブラウザーに保存されたサイト設定です。すべてのポップアップの表示またはブロックを保証するものではありません。",
    invalidUrl: "有効な http:// または https:// の URL を入力してください。", settingsFailed: "この拡張機能ウィンドウから設定を開けませんでした。",
    browserName: "ブラウザー", operatingSystem: "OS", architecture: "アーキテクチャ", locale: "表示言語",
    permissionRequest: "続行するには、ブラウザー設定を読み取る任意の権限を許可してください。", scanSummary: "基本診断が完了しました", localPermission: "サイトへのアクセス権限は要求していません。"
  }
};

let language = (navigator.language || "en").toLowerCase().startsWith("ja") ? "ja" : "en";
let browserFamily = detectBrowserFamily(navigator.userAgent);

function t(key) { return messages[language][key] || messages.en[key] || key; }
function setText(selector, value) { const element = $(selector); if (element) element.textContent = value; }

function applyLanguage() {
  document.documentElement.lang = language;
  $("#languageSelect").value = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (messages[language][key]) element.textContent = messages[language][key];
  });
  $("#scanMessage").textContent = t("scanReady");
  $("#diagnosticResults").innerHTML = `<div class="empty-state">${escapeHtml(t("scanEmpty"))}</div>`;
  $("#siteResult").hidden = true;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function callbackApiCall(fn, context, args = []) {
  if (typeof fn !== "function") return Promise.reject(new Error("API unavailable"));
  if (promiseNamespace) {
    try { return Promise.resolve(fn.apply(context, args)); }
    catch (error) { return Promise.reject(error); }
  }
  return new Promise((resolve, reject) => {
    try {
      fn.apply(context, [...args, (value) => {
        const lastError = api?.runtime?.lastError;
        if (lastError) reject(new Error(lastError.message));
        else resolve(value);
      }]);
    } catch (error) { reject(error); }
  });
}

function withTimeout(promise, milliseconds = 9000) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("timeout")), milliseconds);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

async function runDiagnostics() {
  const button = $("#scanButton");
  const dot = $("#scanDot");
  const results = $("#diagnosticResults");
  button.disabled = true;
  dot.className = "status-dot running";
  setText("#scanMessage", t("scanRunning"));
  results.replaceChildren();

  const checks = [
    {
      key: "runtime",
      run: async () => {
        const manifest = api?.runtime?.getManifest?.();
        if (!manifest || manifest.manifest_version !== 3 || !manifest.version) throw new Error("Manifest unavailable or unsupported.");
        return { status: "passed", detail: `${t("runtimeDetail")} v${manifest.version}` };
      }
    },
    {
      key: "platform",
      run: async () => {
        const info = await callbackApiCall(api?.runtime?.getPlatformInfo, api?.runtime);
        if (!info || !info.os || !info.arch) throw new Error("Platform information was incomplete.");
        const detail = `${t("operatingSystem")}: ${info.os} · ${t("architecture")}: ${info.arch}`;
        return { status: "passed", detail };
      }
    },
    {
      key: "localAsset",
      run: async () => {
        const resourceUrl = api?.runtime?.getURL?.("popup.html");
        if (!resourceUrl || !/^(chrome|moz)-extension:\/\//.test(resourceUrl)) throw new Error("Extension-local resource URL unavailable.");
        return { status: "passed", detail: t("localAssetDetail") };
      }
    },
    {
      key: "popupApi",
      run: async () => {
        const manifest = api?.runtime?.getManifest?.();
        if (!canRequestContentSettings(manifest, api?.permissions)) {
          return { status: "limited", detail: t("apiUnavailable") };
        }
        let granted = false;
        if (api?.permissions?.contains) {
          granted = await callbackApiCall(api.permissions.contains, api.permissions, [{ permissions: ["contentSettings"] }]);
        }
        const apiReady = Boolean(api?.contentSettings?.popups?.get);
        return {
          status: granted && apiReady ? "passed" : "limited",
          detail: granted && apiReady ? t("permissionGranted") : (granted ? t("apiUnavailable") : t("permissionNotGranted"))
        };
      }
    }
  ];

  const outcomes = await Promise.all(checks.map(async (check) => {
    try { return { key: check.key, ...(await withTimeout(check.run())) }; }
    catch (error) {
      return { key: check.key, status: "error", detail: error?.message === "timeout" ? t("scanTimeout") : (error?.message || t("failed")) };
    }
  }));

  const statusText = { passed: t("passed"), limited: t("limited"), error: t("failed") };
  outcomes.forEach((outcome) => {
    const row = document.createElement("div");
    row.className = "result-row";
    const name = document.createElement("div");
    name.className = "result-name";
    name.textContent = t(outcome.key);
    const detail = document.createElement("span");
    detail.className = "result-detail";
    detail.textContent = outcome.detail;
    name.append(detail);
    const status = document.createElement("span");
    status.className = `result-status${outcome.status === "limited" ? " warning" : outcome.status === "error" ? " error" : ""}`;
    status.textContent = statusText[outcome.status] || t("failed");
    row.append(name, status);
    results.append(row);
  });

  const hasErrors = outcomes.some((item) => item.status === "error");
  dot.className = `status-dot ${hasErrors ? "" : "complete"}`;
  setText("#scanMessage", hasErrors ? t("scanFailed") : t("scanComplete"));
  button.disabled = false;
}

async function requestContentSettingsPermission() {
  if (!api?.permissions?.request) throw new Error("Permissions API unavailable");
  return callbackApiCall(api.permissions.request, api.permissions, [{ permissions: ["contentSettings"] }]);
}

async function getPopupContentSetting(origin) {
  const popupSettings = api?.contentSettings?.popups;
  if (!popupSettings?.get) throw new Error("unsupported");
  const result = await callbackApiCall(popupSettings.get, popupSettings, [{ primaryUrl: origin }]);
  if (!result || typeof result.setting !== "string") throw new Error("The browser did not return a pop-up setting.");
  return result.setting;
}

function showSiteResult(title, body, value = "", type = "normal") {
  const panel = $("#siteResult");
  panel.replaceChildren();
  panel.hidden = false;
  const heading = document.createElement("strong");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = body;
  panel.append(heading, paragraph);
  if (value) {
    const valueLine = document.createElement("p");
    valueLine.className = "setting-value";
    valueLine.textContent = value;
    panel.append(valueLine);
  }
  if (type === "error") panel.style.borderColor = "var(--red)";
  else panel.style.borderColor = "var(--line)";
}

async function checkWebsite(event) {
  event.preventDefault();
  const button = $("#websiteCheckButton");
  const originalLabel = t("websiteCheckButton");
  let origin;
  try { origin = normalizeWebsiteUrl($("#websiteInput").value); }
  catch { showSiteResult(t("failed"), t("invalidUrl"), "", "error"); return; }

  const manifest = api?.runtime?.getManifest?.();
  if (!canRequestContentSettings(manifest, api?.permissions)) {
    showSiteResult(t("unavailable"), t("apiUnavailable"), "", "error");
    return;
  }

  button.disabled = true;
  button.textContent = t("checking");
  try {
    // This permission prompt is triggered only by the user's explicit form submission.
    let granted = false;
    if (api?.permissions?.contains) {
      granted = await callbackApiCall(api.permissions.contains, api.permissions, [{ permissions: ["contentSettings"] }]);
    }
    if (!granted) granted = await requestContentSettingsPermission();
    if (!granted) {
      showSiteResult(t("limited"), t("permissionDenied"), "", "error");
      return;
    }
    if (!api?.contentSettings?.popups?.get) {
      showSiteResult(t("unavailable"), t("apiUnavailable"), "", "error");
      return;
    }

    const setting = await getPopupContentSetting(origin);
    const message = describePopupSetting(setting, language);
    showSiteResult(`${t("settingTitle")} ${origin}`, t("settingDisclaimer"), message);
  } catch (error) {
    showSiteResult(t("failed"), error?.message || t("failed"), "", "error");
  } finally {
    button.disabled = false;
    button.textContent = originalLabel;
  }
}

function settingsUrl() {
  switch (browserFamily) {
    case "edge": return "edge://settings/content/popups";
    case "opera": return "opera://settings/content/popups";
    case "firefox": return "about:preferences#privacy";
    default: return "chrome://settings/content/popups";
  }
}

async function openSettings() {
  try {
    if (!api?.tabs?.create) throw new Error("tabs.create unavailable");
    await callbackApiCall(api.tabs.create, api.tabs, [{ url: settingsUrl() }]);
  } catch {
    showSiteResult(t("failed"), t("settingsFailed"), "", "error");
  }
}

function initialize() {
  applyLanguage();
  const manifest = api?.runtime?.getManifest?.();
  if (manifest?.version) setText("#versionLabel", `Version ${manifest.version}`);
  $("#languageSelect").addEventListener("change", (event) => {
    language = event.target.value === "ja" ? "ja" : "en";
    applyLanguage();
  });
  $("#scanButton").addEventListener("click", runDiagnostics);
  $("#websiteForm").addEventListener("submit", checkWebsite);
  $("#settingsButton").addEventListener("click", openSettings);
}

initialize();
