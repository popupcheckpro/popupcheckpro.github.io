import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeWebsiteUrl, detectBrowserFamily, describePopupSetting, canRequestContentSettings } from '../src/core.js';

test('normalizes a full URL to its origin', () => {
  assert.equal(normalizeWebsiteUrl('https://Example.com/path?q=1#top'), 'https://example.com');
  assert.equal(normalizeWebsiteUrl('http://localhost:8080/test'), 'http://localhost:8080');
});

test('rejects non-web schemes and embedded credentials', () => {
  assert.throws(() => normalizeWebsiteUrl('javascript:alert(1)'), /Only http/);
  assert.throws(() => normalizeWebsiteUrl('https://user:pass@example.com'), /without login details/);
  assert.throws(() => normalizeWebsiteUrl('not a url'), /valid URL/);
  assert.throws(() => normalizeWebsiteUrl(''), /Enter a website URL/);
});

test('detects major browser families in UA order', () => {
  assert.equal(detectBrowserFamily('Mozilla/5.0 Chrome/120.0.0.0 Safari/537.36'), 'chrome');
  assert.equal(detectBrowserFamily('Mozilla/5.0 Edg/120.0.0.0'), 'edge');
  assert.equal(detectBrowserFamily('Mozilla/5.0 OPR/105.0.0.0'), 'opera');
  assert.equal(detectBrowserFamily('Mozilla/5.0 Firefox/121.0'), 'firefox');
  assert.equal(detectBrowserFamily('UnknownBrowser/1.0'), 'other');
});

test('maps known popup setting values to transparent explanations', () => {
  assert.match(describePopupSetting('allow'), /Allowed/);
  assert.match(describePopupSetting('block'), /Blocked/);
  assert.match(describePopupSetting('ask'), /ask/);
  assert.match(describePopupSetting('unexpected'), /unrecognized/);
  assert.match(describePopupSetting('block', 'ja'), /ブロック/);
});

test('only offers optional site-setting checks when permission is declared and requestable', () => {
  assert.equal(canRequestContentSettings({ optional_permissions: ['contentSettings'] }, { request() {} }), true);
  assert.equal(canRequestContentSettings({ permissions: ['contentSettings'] }, { request() {} }), false);
  assert.equal(canRequestContentSettings({ optional_permissions: [] }, { request() {} }), false);
  assert.equal(canRequestContentSettings({ optional_permissions: ['contentSettings'] }, {}), false);
});
