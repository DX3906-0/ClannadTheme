import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientSource = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const routes = ['nagisa', 'kyou', 'ryou', 'tomoyo', 'fuko', 'sakura'];
const failures = [];

function rgb(hex) {
  const v = hex.replace('#', '');
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}
function luminance(hex) {
  const c = rgb(hex).map((n) => n / 255).map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
function assert(ok, message) { if (!ok) failures.push(message); }

function makeEnv(initialPrefs = null) {
  const store = new Map();
  if (initialPrefs) store.set('dsh.clannad-theme.preferences', JSON.stringify(initialPrefs));
  const listeners = new Map();
  const timers = new Map();
  let nextTimer = 1;
  const document = {
    visibilityState: 'visible',
    head: { children: [], appendChild(el) { this.children.push(el); } },
    createElement() { return { setAttribute() {}, textContent: '', remove() {} }; },
    addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn); },
    removeEventListener(type, fn) { listeners.set(type, (listeners.get(type) || []).filter((f) => f !== fn)); },
  };
  const window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => { store.set(k, String(v)); },
    },
    addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn); },
    removeEventListener(type, fn) { listeners.set(type, (listeners.get(type) || []).filter((f) => f !== fn)); },
    dispatchEvent(ev) { for (const fn of listeners.get(ev.type) || []) fn(ev); return true; },
    setTimeout(fn, ms) { const id = nextTimer++; timers.set(id, { fn, ms }); return id; },
    clearTimeout(id) { timers.delete(id); },
    setInterval() { throw new Error('setInterval must not be used'); },
  };
  const sandbox = {
    window, document, console, Date, Math, JSON, Number, Object, Array, String,
    Event: class Event { constructor(type) { this.type = type; } },
  };
  window.__ModuleLoader__ = { load(reg) { sandbox.__registration = reg; } };
  vm.createContext(sandbox);
  vm.runInContext(clientSource, sandbox);
  const React = { createElement: () => null, useState: (v) => [typeof v === 'function' ? v() : v, () => {}], useEffect: () => {} };
  const require = (name) => (name === 'react' ? React : undefined);
  require.asset = (ref) => ref;
  const exports = sandbox.__registration.factory(require);
  return { exports, sandbox, document, window, store, listeners, timers };
}
function applyPlugin(env, onTokens) {
  let cleanup = null;
  const ctx = {
    effect(fn) { cleanup = fn(); },
    locale: { register: () => () => {}, bind: () => (key) => key },
    slots: { inject: () => () => {}, register: () => () => {} },
    theme: { overrideTokens: (source, tokens) => { onTokens(tokens); return () => {}; } },
  };
  env.exports.apply(ctx);
  return () => { if (cleanup) cleanup(); };
}

// Asset budget and references check
const assetDir = path.join(root, 'lib', 'assets');
const sourceAssetRefs = [...clientSource.matchAll(/asset\('([^']+)'\)/g)].map((m) => m[1]);
assert(sourceAssetRefs.length === 21, `expected 21 asset refs, got ${sourceAssetRefs.length}`);
for (const rel of sourceAssetRefs) {
  const file = path.join(assetDir, rel);
  assert(fs.existsSync(file), `missing asset ${rel}`);
}
const sumDir = (dir, ext) => fs.readdirSync(dir).filter((f) => f.endsWith(ext)).reduce((n, f) => n + fs.statSync(path.join(dir, f)).size, 0);
const budgets = { plates: 70000, thumbs: 14000, backdrops: 30000 };
assert(sumDir(path.join(assetDir, 'thumbs')) <= 72000, 'thumbnail total budget exceeded');
assert(sumDir(path.join(assetDir, 'plates'), '.webp') <= 420000, 'plate total budget exceeded');
assert(sumDir(path.join(assetDir, 'backdrops'), '.webp') <= 30000, 'backdrop total budget exceeded');
const fontDir = path.join(assetDir, 'fonts');
const fontFiles = fs.readdirSync(fontDir);
assert(fontFiles.some((f) => f.endsWith('.woff2')) && fontFiles.some((f) => /OFL/i.test(f)), 'font or OFL license missing');
for (const file of fontFiles.filter((f) => f.endsWith('.woff2'))) {
  const size = fs.statSync(path.join(fontDir, file)).size;
  assert(size <= 45000, `font subset too large: ${file} ${size}`);
}
assert(sumDir(fontDir, '.woff2') <= 65000, 'font total budget exceeded');
const textureDir = path.join(assetDir, 'textures');
const textureFiles = fs.readdirSync(textureDir).filter((f) => f.endsWith('.png'));
assert(textureFiles.length === 1 && textureFiles[0] === 'paper-grain.png', 'expected paper-grain.png texture tile');
assert(fs.statSync(path.join(textureDir, textureFiles[0])).size <= 20000, 'paper texture tile too large');
assert(!fs.existsSync(path.join(assetDir, 'hero')) && !fs.existsSync(path.join(assetDir, 'portraits')), 'obsolete hero/portraits assets should be removed');
for (const key of routes) {
  for (const dir of Object.keys(budgets)) {
    const files = fs.readdirSync(path.join(assetDir, dir)).filter((f) => f.startsWith(key + '-'));
    assert(files.length === 1, `expected one ${dir} file for ${key}, got ${files.length}`);
    if (files.length === 1) {
      const size = fs.statSync(path.join(assetDir, dir, files[0])).size;
      assert(size <= budgets[dir], `${key} ${dir} too large: ${size}`);
    }
  }
}

// Contrast checks against final derived tokens.
const tokenPairs = (t, mode, route) => {
  const bgKeys = ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-layer-3', '--dsw-alias-bg-overlay', '--dsw-specific-sidebar-fill', '--dsw-specific-bubble', '--dsw-specific-input-major'];
  const textBgKeys = ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-overlay', '--dsw-specific-sidebar-fill'];
  const label = (k) => `${route} ${mode} ${k}`;
  for (const bg of bgKeys) {
    for (const fg of ['--dsw-alias-label-primary', '--dsw-alias-label-secondary']) {
      const ratio = contrast(t[fg], t[bg]);
      assert(ratio >= 4.5, `${label(`${fg} on ${bg}`)} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
  for (const bg of textBgKeys) {
    for (const fg of ['--dsw-alias-label-tertiary', '--dsw-alias-brand-primary', '--dsw-alias-link']) {
      const ratio = contrast(t[fg], t[bg]);
      assert(ratio >= 4.5, `${label(`${fg} on ${bg}`)} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
  for (const fg of ['--dsw-alias-button-primary-fill', '--dsw-alias-button-primary-hover']) {
    const white = contrast('#ffffff', t[fg]);
    assert(white >= 4.5, `${label(`white on ${fg}`)} contrast ${white.toFixed(2)} < 4.5`);
    const boundary = contrast(t[fg], t['--dsw-alias-bg-layer-1']);
    assert(boundary >= 3, `${label(`${fg} against layer-1`)} contrast ${boundary.toFixed(2)} < 3`);
  }
  const focus = contrast(t['--dsw-alias-state-business-primary'], t['--dsw-alias-bg-layer-1']);
  assert(focus >= 3, `${label('focus ring')} contrast ${focus.toFixed(2)} < 3`);
};

let checked = 0;
for (const route of routes) {
  const env = makeEnv({ theme: route, art: true, motion: true, rotate: false, interval: 30, rotateNextAt: 0 });
  let last = null;
  applyPlugin(env, (tokens) => { last = tokens; });
  assert(last, `${route}: no theme token layer applied`);
  if (!last) continue;
  for (const mode of ['light', 'dark']) {
    const tokens = Object.fromEntries(Object.keys(last).map((k) => [k, last[k][mode]]));
    tokenPairs(tokens, mode, route);
    checked += Object.keys(tokens).length;
  }
}

// Rotation scheduling: one-shot timeout, no polling interval, cleanup.
const rotationEnv = makeEnv({ theme: 'nagisa', art: true, motion: true, rotate: true, interval: 30, rotateNextAt: Date.now() - 100 });
let rotationTokens = 0;
const cleanup = applyPlugin(rotationEnv, () => { rotationTokens += 1; });
assert(rotationEnv.timers.size === 1, `rotation should schedule exactly one timeout, got ${rotationEnv.timers.size}`);
const timerId = [...rotationEnv.timers.keys()][0];
const timer = rotationEnv.timers.get(timerId);
assert(timer && timer.ms <= 100, 'due rotation timer should be scheduled immediately');
rotationEnv.timers.delete(timerId);
timer.fn();
const prefs = JSON.parse(rotationEnv.store.get('dsh.clannad-theme.preferences'));
assert(prefs.theme !== 'nagisa', 'rotation tick should change theme');
assert(prefs.rotateNextAt > Date.now() + 25 * 60000, 'next rotation should be about 30 minutes ahead');
assert(rotationEnv.timers.size === 1, 'rotation should reschedule one timeout');
cleanup();
assert(rotationEnv.timers.size === 0, 'cleanup should clear rotation timer');

console.log(JSON.stringify({ assets: sourceAssetRefs.length, tokenChecks: checked, failures: failures.length }));
if (failures.length) {
  console.error(failures.slice(0, 40).join('\n'));
  process.exit(1);
}
console.log('Theme checks passed.');
