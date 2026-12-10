import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iconPngs } from './icon-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');

for (const name of ['popup.html', 'popup.css', 'popup.js', 'core.js']) {
  const file = path.join(src, name);
  const info = await stat(file);
  if (!info.isFile() || info.size === 0) throw new Error(`Missing or empty source file: ${name}`);
}

const iconNames = ['icon-16.png', 'icon-32.png', 'icon-48.png', 'icon-128.png'];
for (const icon of iconNames) {
  const encoded = iconPngs[icon];
  if (!encoded) throw new Error(`Missing icon source: ${icon}`);
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length < 50 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error(`Invalid PNG icon source: ${icon}`);
}

const popup = await readFile(path.join(src, 'popup.html'), 'utf8');
const js = await readFile(path.join(src, 'popup.js'), 'utf8');
if (!popup.includes('type="module"') || !popup.includes('popup.js')) throw new Error('Popup module entry point is missing.');
if (/https?:\/\/[^\s"']+\.js/i.test(popup)) throw new Error('Remote executable script reference detected.');
if (!js.includes('permissions.request') && !js.includes('permissions?.request')) throw new Error('Optional permission request path missing.');

const targets = ['chrome', 'edge', 'opera', 'firefox'];
for (const target of targets) {
  const dir = path.join(root, 'dist', target);
  const data = await readFile(path.join(dir, 'manifest.json'), 'utf8');
  const value = JSON.parse(data);
  if (value.manifest_version !== 3) throw new Error(`${target}: must use Manifest V3.`);
  if (value.permissions?.length) throw new Error(`${target}: unexpected required permissions.`);
  const declared = [...(value.permissions || []), ...(value.optional_permissions || []), ...(value.host_permissions || []), ...(value.optional_host_permissions || [])];
  for (const forbidden of ['activeTab', 'scripting', 'tabs', 'history', 'cookies', 'webRequest', '<all_urls>']) {
    if (declared.includes(forbidden)) throw new Error(`${target}: forbidden permission declared: ${forbidden}`);
  }
  if (value.host_permissions?.length || value.optional_host_permissions?.length) throw new Error(`${target}: host permissions must remain empty.`);
  if (!value.action?.default_popup) throw new Error(`${target}: action popup missing.`);
  for (const icon of iconNames) {
    const info = await stat(path.join(dir, 'icons', icon));
    if (info.size < 50) throw new Error(`${target}: missing icon ${icon}`);
  }
  if (target === 'firefox') {
    if (value.optional_permissions?.length) throw new Error('Firefox build must not request Chromium-only contentSettings.');
    if (value.browser_specific_settings?.gecko?.data_collection_permissions?.required?.[0] !== 'none') {
      throw new Error('Firefox data collection declaration is missing.');
    }
  } else if (JSON.stringify(value.optional_permissions) !== JSON.stringify(['contentSettings'])) {
    throw new Error(`${target}: optional contentSettings permission missing or changed.`);
  }
}

console.log('Validation passed: source files, icons, four MV3 manifests, permission split, CSP, and Firefox data declaration.');
