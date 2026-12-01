// BL-090 — Metas: copiar la lista de metas pendientes al portapapeles.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'meta.js'), 'utf8');
const SRC_EXTRA = fs.readFileSync(path.join(ROOT, 'js', 'meta-extra.js'), 'utf8');
const metas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'meta-events.json'), 'utf8').replace(/^\uFEFF/, ''));

function load(Storage) {
  const noop = () => {};
  const document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: () => ({ style: {} }), body: {} };
  const window = { addEventListener: noop };
  const ctx = { window, document, Storage: Storage || { STORAGE_KEYS: {} }, console, setTimeout, clearTimeout, setInterval, clearInterval };
  vm.runInNewContext(SRC, ctx);
  vm.runInNewContext(SRC_EXTRA, ctx);
  return window.Meta;
}

test('BL-090: codigo trae el boton y el helper', () => {
  assert.match(SRC_EXTRA, /data-mt-copy-missing/);
  assert.match(SRC, /function missingMetasText/);
  assert.match(SRC, /function copiarTextoPortapapeles/);
  assert.match(SRC, /function copiarMetasFaltantes/);
  assert.match(SRC_EXTRA, /Copiar las que me faltan/);
});

test('BL-090: missingMetasText esta en _pure y arma texto agrupado', () => {
  const Meta = load({ STORAGE_KEYS: {}, get: () => null, set() {}, remove() {} });
  const P = Meta._pure;
  assert.equal(typeof P.missingMetasText, 'function');
  const txt = P.missingMetasText(metas.slice(0, 6), {});
  assert.ok(txt.length > 0, 'hay texto');
  assert.match(txt, /^.+$/m);
  // cada meta pendiente aparece con "- Nombre"
  const names = metas.slice(0, 6).map((m) => m.name);
  for (const n of names) assert.ok(txt.includes('- ' + n), n + ' presente');
});

test('BL-090: meta marcada como hecha no aparece', () => {
  const store = new Map();
  const Storage = { STORAGE_KEYS: {}, get(k) { return store.has(k) ? store.get(k) : null; }, set(k, v) { store.set(k, v); }, remove(k) { store.delete(k); } };
  const Meta = load(Storage);
  const P = Meta._pure;
  Meta.toggleManualDone(metas[0].id);
  const txt = P.missingMetasText(metas.slice(0, 6), {});
  assert.ok(!txt.includes('- ' + metas[0].name), 'meta marcada excluida');
});
