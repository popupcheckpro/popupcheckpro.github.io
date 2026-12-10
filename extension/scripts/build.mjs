import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iconPngs } from './icon-data.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const source = path.join(root, 'src');
const output = path.join(root, 'dist');

const common = {
  manifest_version: 3,
  name: 'PopUpCheck Pro',
  short_name: 'PopUpCheck Pro',
  version: '1.0.0',
  description: 'Check browser pop-up settings and run local diagnostics. No tracking or website access by default.',
  homepage_url: 'https://popupcheckpro.github.io/',
  icons: {
    16: 'icons/icon-16.png',
    32: 'icons/icon-32.png',
    48: 'icons/icon-48.png',
    128: 'icons/icon-128.png'
  },
  action: {
    default_title: 'PopUpCheck Pro',
    default_popup: 'popup.html',
    default_icon: {
      16: 'icons/icon-16.png',
      32: 'icons/icon-32.png'
    }
  },
  content_security_policy: {
    extension_pages: "script-src 'self'; object-src 'self'"
  }
};

const targets = {
  chrome: {
    manifest: {
      ...common,
      minimum_chrome_version: '109',
      optional_permissions: ['contentSettings']
    }
  },
  edge: {
    manifest: {
      ...common,
      optional_permissions: ['contentSettings']
    }
  },
  opera: {
    manifest: {
      ...common,
      optional_permissions: ['contentSettings']
    }
  },
  firefox: {
    manifest: {
      ...common,
      browser_specific_settings: {
        gecko: {
          id: 'popupcheckpro@popupcheckpro.github.io',
          strict_min_version: '140.0',
          data_collection_permissions: { required: ['none'] }
        }
      }
    }
  }
};

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const [target, config] of Object.entries(targets)) {
  const targetDir = path.join(output, target);
  await mkdir(targetDir, { recursive: true });
  await cp(source, targetDir, { recursive: true });
  const iconDir = path.join(targetDir, 'icons');
  await mkdir(iconDir, { recursive: true });
  for (const [fileName, encoded] of Object.entries(iconPngs)) {
    await writeFile(path.join(iconDir, fileName), Buffer.from(encoded, 'base64'));
  }
  await writeFile(path.join(targetDir, 'manifest.json'), `${JSON.stringify(config.manifest, null, 2)}\n`, 'utf8');
  const parsed = JSON.parse(await readFile(path.join(targetDir, 'manifest.json'), 'utf8'));
  if (parsed.manifest_version !== 3 || parsed.version !== common.version) {
    throw new Error(`Invalid generated manifest for ${target}`);
  }
  console.log(`Built ${target}: ${targetDir}`);
}

console.log(`\nBuild complete: ${Object.keys(targets).length} browser directories created in dist/.`);
