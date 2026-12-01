// BL-072 — Metas: marcar manualmente como «Hecho» (gn:meta:done:<id>, por día UTC).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'meta.js'), 'utf8');
const SRC_EXTRA = fs.readFileSync(path.join(ROOT, 'js', 'meta-extra.js'), 'utf8');

function utcDay(d) {
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}

function load(Storage) {
  const noop = () => {};
  const document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: () => ({ style: {} }), body: {} };
  const window = { addEventListener: noop };
  const ctx = { window, document, Storage, console, setTimeout, clearTimeout, setInterval, clearInterval };
  vm.runInNewContext(SRC, ctx);
  vm.runInNewContext(SRC_EXTRA, ctx);
  const M = window.Meta;
  M._w = window;
  return M;
}

test('BL-072: la persistencia y el toggle están en el código', () => {
  assert.match(SRC, /gn:meta:done:/);
  assert.match(SRC_EXTRA, /data-mt-act="done"/);
  assert.match(SRC, /function readManualDone/);
  assert.match(SRC, /function toggleManualDone/);
  assert.match(SRC, /utcDayKey/);
});

test('BL-072: readManualDone lee el día UTC guardado', () => {
  const today = utcDay(new Date());
  const Storage = {
    STORAGE_KEYS: {},
    get(k) { return k === 'gn:meta:done:x' ? today : null; },
    set() {}, remove() {},
  };
  const Meta = load(Storage);
  const P = Meta._pure;
  assert.equal(P.manualDoneOf('x', new Date()), true);
  assert.equal(P.manualDoneOf('y', new Date()), false);
  assert.equal(P.manualDoneKey('abc'), 'gn:meta:done:abc');
});

test('BL-072: hideDone oculta las marcadas a mano', () => {
  const now = new Date();
  const inst = { state: 'none' };
  const rows = [
    { meta: { name: 'A' }, inst, done: null, manualDone: true },
    { meta: { name: 'B' }, inst, done: null, manualDone: false },
  ];
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  const base = { q: '', type: '', exp: '', when: 'all', hideDone: true, onlyDrop: false, onlyPreview: false, onlyPinned: false };
  assert.equal(rows.filter((r) => P.matches(r, base)).length, 1);
});

// BL-085: groupHTML puro + markAllManual en bloque.
test('BL-085: groupHTML está en _pure y pinta el botón data-mt-markall por expansión', () => {
  const metas = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  assert.equal(typeof P.groupHTML, 'function');
  const rows = metas.filter((m) => m.expansion === 'Core').slice(0, 2).map((m) => ({ meta: m, inst: { state: 'none', upcoming: [] }, done: null, manualDone: false, pin: false }));
  const g = { exp: 'Core', label: 'Tyria Central', rows: rows };
  const h = P.groupHTML(g);
  assert.match(h, /data-mt-markall="Core"/);
  assert.match(h, /Marcar todas/);
});

// BL-085 paso 3/3: regresión — etiqueta dinámica y ausencia del botón.
test('BL-085: groupHTML pinta "Deshacer todas" si todas las metas están marcadas', () => {
  const metas = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  const rows = metas.filter((m) => m.expansion === 'Core').slice(0, 2).map((m) => ({ meta: m, inst: { state: 'none', upcoming: [] }, done: null, manualDone: true, pin: false }));
  const g = { exp: 'Core', label: 'Tyria Central', rows: rows };
  const h = P.groupHTML(g);
  assert.match(h, /data-mt-markall="Core"/);
  assert.match(h, /Deshacer todas/);
  assert.doesNotMatch(h, /Marcar todas/);
});

test('BL-085: groupHTML no pinta botón si no hay expansión', () => {
  const metas = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  const rows = metas.filter((m) => m.expansion === 'Core').slice(0, 2).map((m) => ({ meta: m, inst: { state: 'none', upcoming: [] }, done: null, manualDone: false, pin: false }));
  const g = { exp: '', label: 'Sin expansión', rows: rows };
  const h = P.groupHTML(g);
  assert.doesNotMatch(h, /data-mt-markall/);
});

test('BL-085: groupHTML no pinta botón si no hay metas', () => {
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  const g = { exp: 'Core', label: 'Tyria Central', rows: [] };
  const h = P.groupHTML(g);
  assert.doesNotMatch(h, /data-mt-markall/);
});

// BL-085: markAllManual marca en bloque todas las metas de una expansión.
test('BL-085: markAllManual marca en bloque todas las metas de una expansión', () => {
  const today = utcDay(new Date());
  const store = new Map();
  const Storage = {
    STORAGE_KEYS: {},
    get(k) { return store.has(k) ? store.get(k) : null; },
    set(k, v) { store.set(k, v); },
    remove(k) { store.delete(k); },
  };
  const Meta = load(Storage);
  const metas = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));
  Meta._w.__META_SEED__ = metas;
  const exp = 'Core';
  const coreMetas = metas.filter((m) => m.expansion === exp);
  assert.ok(coreMetas.length > 0);
  Meta.markAllManual(exp);
  for (const m of coreMetas) {
    assert.equal(store.get('gn:meta:done:' + m.id), today, m.id);
  }
  // Segunda llamada: desmarca todas.
  Meta.markAllManual(exp);
  for (const m of coreMetas) {
    assert.equal(store.has('gn:meta:done:' + m.id), false, m.id);
  }
});