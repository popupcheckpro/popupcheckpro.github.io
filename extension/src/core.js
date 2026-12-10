export function normalizeWebsiteUrl(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new TypeError("Enter a website URL.");
  }
  let url;
  try { url = new URL(input.trim()); }
  catch { throw new TypeError("Enter a valid URL, including https:// or http://."); }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new TypeError("Only http:// and https:// websites can be checked.");
  }
  if (!url.hostname || url.username || url.password) {
    throw new TypeError("Enter a website address without login details.");
  }
  return url.origin;
}

export function detectBrowserFamily(userAgent = "") {
  if (/Edg\//i.test(userAgent)) return "edge";
  if (/OPR\//i.test(userAgent) || /Opera/i.test(userAgent)) return "opera";
  if (/Firefox\//i.test(userAgent)) return "firefox";
  if (/Chrome\//i.test(userAgent) || /Chromium\//i.test(userAgent)) return "chrome";
  return "other";
}

export function describePopupSetting(setting, language = "en") {
  const labels = {
    en: {
      allow: "Allowed by the browser setting",
      block: "Blocked by the browser setting",
      ask: "The browser will ask when needed",
      unknown: "The browser returned an unrecognized setting"
    },
    ja: {
      allow: "ブラウザー設定では許可されています",
      block: "ブラウザー設定でブロックされています",
      ask: "必要に応じてブラウザーが確認します",
      unknown: "認識できない設定値が返されました"
    }
  };
  return (labels[language] || labels.en)[setting] || (labels[language] || labels.en).unknown;
}

export function canRequestContentSettings(manifest, permissionsApi) {
  return Boolean(
    manifest?.optional_permissions?.includes("contentSettings") &&
    typeof permissionsApi?.request === "function"
  );
}
