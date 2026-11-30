// BL-102: Armería Legendaria → Mi cola: copiar lista de materiales faltantes.
// Corre con: node --test tests/*.test.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const JS = path.join(__dirname, '..', 'js');

function el(id) {
  const n = { id, _h: '', listeners: {}, textContent: '', attrs: {}, focused: false };
  Object.defineProperty(n, 'innerHTML', { get: () => n._h, set: (v) => { n._h = String(v); } });
  n.addEventListener = (t, f, cap) => { (n.listeners[t] = n.listeners[t] || []).push({ f, cap: !!cap }); };
  n.setAttribute = (k, v) => { n.attrs[k] = String(v); };
  n.focus = () => { n.focused = true; };
  return n;
}

function cargar(opts = {}) {
  const registro = {};
  const calls = [];
  const nodes = {};
  const body = { children: [], appendChild(c) { this.children.push(c); nodes[c.id] = c; } };
  const state = { queue: (opts.queue || []).slice() };
  const missMap = opts.missing || {};
  const win = {
    console: { info() {}, log() {}, warn() {} },
    LegendaryTracker: {
      QUEUE_MAX: 5,
      registerRender(map) { registro.r = map; return true; },
      registerItemModal() { return true; },
      getOwnershipCounts() { return { tengo: 0, faltan: 206 }; },
      getQueue() { return state.queue.slice(); },
      getState() {
        return { mode: opts.mode || 'progress', token: opts.token === undefined ? 'KEY' : opts.token,
          loading: !!opts.loading, error: opts.error || null, owned: opts.owned || {} };
      },
      openItemModal(id) { calls.push(['open', String(id)]); },
      toggleQueue(id) { calls.push(['toggle', String(id)]); return { ok: true }; },
      setMode(m) { calls.push(['setMode', m]); },
      copiarMaterialesFaltantesDeLaCola() { calls.push(['copyMissing']); },
      computeMaterials(id) {
        const m = (missMap[id] !== undefined) ? missMap[id] : 0;
        return { status: 'recipe', rows: [
          { itemId: 100, name: 'Mithril', need: 10, have: 10 - m, missing: m },
          { itemId: 200, name: 'Ecto', need: 5, have: 5, missing: 0 }
        ], totals: { need: 15, have: 15 - m, missing: m } };
      }
    }
  };
  win.window = win;
  win.document = { getElementById: (id) => nodes[id] || null, createElement: () => el(''), head: { appendChild() {} }, body };
  win.setTimeout = setTimeout;
  const ctx = vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(JS, 'legendary-data.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(JS, 'render-catologo.js'), 'utf8'), ctx);
  nodes.legendaryModeContent = el('legendaryModeContent');
  return { r: registro.r, items: win.LegendaryCatalog.items, calls, nodes, state, A: win.LegendaryCatalogUI._arm };
}

test('BL-102 helper: agrupa por itemId sumando faltantes, excluye cero y ordena por nombre', () => {
  const x = cargar({});
  const txt = x.A.missingQueueMaterialsText([
    { itemId: 1, name: 'Zeta', missing: 2 },
    { itemId: 2, name: 'Alfa', missing: 3 },
    { itemId: 1, name: 'Zeta', missing: 1 },
    { itemId: 3, name: 'Beta', missing: 0 }
  ]);
  assert.equal(txt, 'Alfa x 3\nZeta x 3');
});

test('BL-102 helper: aliases disponibles', () => {
  const x = cargar({});
  assert.equal(typeof x.A.queueMissingMaterialsText, 'function');
  assert.equal(typeof x.A.missingQueueText, 'function');
});

test('BL-102: boton presente cuando hay materiales faltantes', () => {
  const q = [30703];
  const x = cargar({ queue: q, missing: { 30703: 5 } });
  const h = x.r.filterBar({}, x.items);
  assert.match(h, /data-arm-qcopy-missing="1"/);
  assert.match(h, /Copiar lo que falta/);
});

test('BL-102: boton ausente cuando no hay faltantes', () => {
  const q = [30703];
  const x = cargar({ queue: q, missing: { 30703: 0 } });
  const h = x.r.filterBar({}, x.items);
  assert.doesNotMatch(h, /data-arm-qcopy-missing/);
});

test('BL-102: wiring click llama copiarMaterialesFaltantesDeLaCola', () => {
  const q = [30703];
  const x = cargar({ queue: q, missing: { 30703: 5 } });
  x.r.filterBar({}, x.items);
  const c = x.nodes.legendaryModeContent;
  const btn = (k, v) => ({ getAttribute: (a) => (a === k ? v : null), parentNode: c });
  const click = c.listeners.click[0].f;
  click({ target: btn('data-arm-qcopy-missing', '1') });
  assert.deepEqual(x.calls.filter(c => c[0] === 'copyMissing').length, 1);
});
