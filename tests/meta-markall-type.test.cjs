// BL-098 — Metas: marcar en bloque todas las metas de un tipo como hechas.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'meta.js'), 'utf8');
const SRC_EXTRA = fs.readFileSync(path.join(ROOT, 'js', 'meta-extra.js'), 'utf8');
const metas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));

function utcDay(d) {
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}

function load(Storage) {
  const noop = () => {};
  const document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: () => ({ style: {} }), body: {} };
  const window = { addEventListener: noop };
  const ctx = { window, document, Storage: Storage || { STORAGE_KEYS: {} }, console, setTimeout, clearTimeout, setInterval, clearInterval };
  vm.runInNewContext(SRC, ctx);
  vm.runInNewContext(SRC_EXTRA, ctx);
  const M = window.Meta;
  M._w = window;
  return M;
}

test('BL-098: codigo trae el boton y el helper', () => {
  assert.match(SRC, /data-mt-markall-type/);
  assert.match(SRC, /function markAllManualType/);
  assert.match(SRC, /function markAllManualByType/);
});

test('BL-098: markAllManualType marca en bloque todas las metas de un tipo', () => {
  const today = utcDay(new Date());
  const store = new Map();
  const Storage = {
    STORAGE_KEYS: {},
    get(k) { return store.has(k) ? store.get(k) : null; },
    set(k, v) { store.set(k, v); },
    remove(k) { store.delete(k); },
  };
  const Meta = load(Storage);
  Meta._w.__META_SEED__ = metas;
  const type = metas[0].type;
  const typeMetas = metas.filter((m) => m.type === type);
  assert.ok(typeMetas.length > 0);
  Meta.markAllManualType(type);
  for (const m of typeMetas) {
    assert.equal(store.get('gn:meta:done:' + m.id), today, m.id);
  }
  // Segunda llamada: desmarca todas.
  Meta.markAllManualType(type);
  for (const m of typeMetas) {
    assert.equal(store.has('gn:meta:done:' + m.id), false, m.id);
  }
});

test('BL-098: markAllManualByType es alias', () => {
  const store = new Map();
  const Storage = {
    STORAGE_KEYS: {},
    get(k) { return store.has(k) ? store.get(k) : null; },
    set(k, v) { store.set(k, v); },
    remove(k) { store.delete(k); },
  };
  const Meta = load(Storage);
  assert.equal(typeof Meta.markAllManualByType, 'function');
  assert.equal(typeof Meta._view.markAllManualByType, 'function');
  assert.equal(typeof Meta._pure.markAllManualByType, 'function');
});

test('BL-098: typeMarkAllHTML esta en _pure y pinta data-mt-markall-type por tipo', () => {
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  assert.equal(typeof P.typeMarkAllHTML, 'function');
  Meta._w.__META_SEED__ = metas;
  const h = P.typeMarkAllHTML(metas);
  const types = [...new Set(metas.map((m) => m.type))];
  for (const t of types) {
    assert.match(h, new RegExp('data-mt-markall-type="' + t + '"'), t);
  }
});

test('BL-098: typeMarkAllHTML etiqueta dinamica Deshacer todas si todos marcados', () => {
  const store = new Map();
  const today = utcDay(new Date());
  const Storage = {
    STORAGE_KEYS: {},
    get(k) { return store.has(k) ? store.get(k) : null; },
    set(k, v) { store.set(k, v); },
    remove(k) { store.delete(k); },
  };
  const Meta = load(Storage);
  Meta._w.__META_SEED__ = metas;
  const type = metas[0].type;
  const typeMetas = metas.filter((m) => m.type === type);
  for (const m of typeMetas) store.set('gn:meta:done:' + m.id, today);
  const P = Meta._pure;
  const h = P.typeMarkAllHTML(metas.filter((m) => m.type === type));
  assert.match(h, /data-mt-markall-type/);
  assert.match(h, /Deshacer todas/);
});