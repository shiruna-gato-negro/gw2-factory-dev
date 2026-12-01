// Raids → Encuentros: vista multicuenta (BL-105, paso 5/5 cierre).
// js/raids-multicuenta.js 1.0.0 carga los raids y las marcas de todas las cuentas con Key.
// Corre con: node --test tests/*.test.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'raids-multicuenta.js'), 'utf8');
const J = (v) => JSON.parse(JSON.stringify(v));

const WEEK_START_ISO = '2026-12-01T07:30:00.000Z';

const KEYS = [
  { value: 'K1', label: 'Gato.1234', tag: 'main' },
  { value: 'K2', label: 'Alter.5678', tag: 'alter' },
  { value: 'K3', label: 'Farm.9012' },
  { value: 'K4', label: 'Rota.0000' },
  { label: 'sin key' }
];

function fp(token) {
  let h = 5381, s = String(token || '');
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return 'k' + h.toString(36);
}

function makeStorage(store) {
  return {
    get: (k) => (k === 'gn:raids:marks' ? store : null),
    set: (k, v) => { if (k === 'gn:raids:marks') store = v; },
    getRaw: () => null
  };
}

function load(opts = {}) {
  const nodes = {};
  const panel = { id: 'raidsMulticuentaPanel', attrs: { hidden: '' }, listeners: {}, _h: '', focused: 0 };
  panel.addEventListener = (t, f) => { (panel.listeners[t] = panel.listeners[t] || []).push(f); };
  panel.removeAttribute = (k) => { delete panel.attrs[k]; };
  panel.setAttribute = (k, v) => { panel.attrs[k] = v; };
  panel.querySelector = () => null;
  Object.defineProperty(panel, 'innerHTML', { get: () => panel._h, set: (v) => { panel._h = String(v); } });
  nodes[panel.id] = panel;
  const calls = [];
  const head = { appendChild(c) { nodes[c.id] = c; } };
  const keys = opts.keys === undefined ? KEYS : opts.keys;
  const marksStore = opts.marks || { week: WEEK_START_ISO, acc: {} };
  // ensure week matches module's weekStart for "now" approximated by test's Date? Module uses Date.now(); mock Date to fixed.
  const fixedNow = new Date(WEEK_START_ISO).getTime() + 1000;
  const realDate = Date;
  const storageObj = makeStorage(marksStore);
  const win = {
    console: { info() {}, warn() {} }, Promise, Date: function (...a) { return a.length ? new realDate(...a) : new realDate(fixedNow); },
    Math, JSON, Object, Array, String, Number,
    document: { head, getElementById: (id) => nodes[id] || null, createElement: () => ({}) },
    localStorage: { getItem: (k) => (k === 'gw2_keys' ? JSON.stringify(keys) : null) },
    Storage: storageObj,
    GW2Api: {
      getAccountRaids: (tk, op) => {
        calls.push(['getAccountRaids', tk, J(op)]);
        if (tk === 'K4') return Promise.reject(new Error('403'));
        return Promise.resolve(tk === 'K1' ? ['enc_a', 'enc_b'] : (tk === 'K2' ? ['enc_a'] : []));
      }
    },
    Analytics: { viewModule: (m) => calls.push(['view', m]) }
  };
  win.Date.now = () => fixedNow;
  win.Date.UTC = realDate.UTC;
  win.window = win;
  // fix week store to module's weekStart for fixedNow
  marksStore.week = new realDate(weekStartFor(fixedNow)).toISOString();
  vm.runInContext(SRC, vm.createContext(win));
  const M = win.RaidsMulticuenta;
  return { M, panel, calls, nodes, marksStore, fixedNow };
}

function weekStartFor(now) {
  const d = new Date(now), back = (d.getUTCDay() + 6) % 7;
  let t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back, 7, 30, 0, 0);
  if (t > d.getTime()) t -= 7 * 864e5;
  return t;
}

const tick = () => new Promise((r) => setTimeout(r, 5));

test('versión 1.0.0 y tamaño <= 40 KB', () => {
  assert.match(SRC, /Versión: 1\.0\.0/);
  assert.ok(Buffer.byteLength(SRC) <= 40 * 1024);
});

test('readKeys lee gw2_keys', () => {
  const x = load();
  const P = x.M._pure;
  // readKeys uses root.localStorage; in vm context it's already run; call via _pure
  const keys = P.readKeys();
  assert.equal(keys.length, KEYS.length);
});

test('activate carga cuentas de a 3 y guarda raids + marcas', async () => {
  const marksStore = { week: null, acc: {} };
  const fp1 = fp('K1');
  marksStore.week = new Date(weekStartFor(Date.now() + 0)).toISOString();
  // build week from fixed now later; instead set after load? We'll let module compute; store week must match. Use fixed now.
  const x = load({ marks: marksStore });
  // adjust marksStore week to fixedNow's week
  marksStore.week = new Date(weekStartFor(x.fixedNow)).toISOString();
  marksStore.acc[fp1] = ['enc_b'];
  x.M.activate();
  assert.equal('hidden' in x.panel.attrs, false);
  assert.match(x.panel.innerHTML, /Leyendo los raids de tus cuentas…/);
  await tick();
  const apiCalls = x.calls.filter((c) => c[0] === 'getAccountRaids');
  assert.deepEqual(apiCalls.map((c) => c[1]), ['K1', 'K2', 'K3', 'K4'], 'la entrada sin key se ignora');
  const dbg = x.M._debug();
  assert.equal(dbg.accounts.length, 4);
  const a1 = dbg.accounts.find((a) => a.token === 'K1');
  assert.deepEqual(a1.raids, ['enc_a', 'enc_b']);
  assert.deepEqual(a1.marks, ['enc_b']);
  const a4 = dbg.accounts.find((a) => a.token === 'K4');
  assert.ok(a4.error);
});

test('refresh fuerza la API; deactivate oculta', async () => {
  const x = load();
  x.M.activate();
  await tick();
  const n = x.calls.filter((c) => c[0] === 'getAccountRaids').length;
  await x.M.refresh(true);
  const last = x.calls.filter((c) => c[0] === 'getAccountRaids').slice(-1)[0];
  assert.deepEqual(last[2], { nocache: true });
  x.M.deactivate();
  assert.equal(x.panel.attrs.hidden, 'hidden');
});

test('sin cuentas lo dice', async () => {
  const x = load({ keys: [] });
  x.M.activate();
  await tick();
  assert.match(x.panel.innerHTML, /Todavía no agregaste cuentas/);
  assert.equal(x.calls.filter((c) => c[0] === 'getAccountRaids').length, 0);
});

test('BL-105 paso 3: matrixHTML muestra alas/encuentros por cuenta', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const catalog = {
    groups: [{ id: 'g1', kind: 'wing', name: 'Ala Uno' }],
    encounters: [{ id: 'e1', group: 'g1', name: 'Jefe Uno', track: { by: 'account_raids', event: 'e1' } }]
  };
  const accounts = [{ name: 'Gato.1234', token: 'K1', raids: ['e1'], marks: [], error: null }];
  const html = P.matrixHTML(catalog, accounts);
  assert.match(html, /Ala Uno/);
  assert.match(html, /Jefe Uno/);
  assert.match(html, /Gato\.1234/);
  assert.match(html, /✓/);
});

test('BL-105 paso 5: encState clasifica done/hand/todo/error/unknown/na', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const enc = { id: 'e1', track: { by: 'account_raids', event: 'e1' } };
  assert.equal(P.encState(enc, { error: 'boom' }), 'error');
  assert.equal(P.encState(enc, { marks: ['e1'], raids: [] }), 'hand');
  assert.equal(P.encState(enc, { marks: [], raids: ['e1'] }), 'done');
  assert.equal(P.encState(enc, { marks: [], raids: [] }), 'todo');
  assert.equal(P.encState(enc, { marks: [], raids: null }), 'unknown');
  const encAch = { id: 'e2', track: { by: 'weekly_achievement', event: 'e2' } };
  assert.equal(P.encState(encAch, { marks: [], raids: [] }), 'unknown');
  const encNa = { id: 'e3', track: { by: 'other' } };
  assert.equal(P.encState(encNa, { marks: [], raids: [] }), 'na');
});

test('BL-105 paso 5: accountState copia solo los campos relevantes', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const a = { name: 'Gato', token: 'K1', fp: 'kabc', raids: ['e1'], marks: ['e2'], error: null, extra: 9 };
  assert.deepEqual(J(P.accountState(a)), { name: 'Gato', token: 'K1', fp: 'kabc', raids: ['e1'], marks: ['e2'], error: null });
});

test('BL-105 paso 5: matrixHTML muestra totales por cuenta y celda de error', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const catalog = {
    groups: [{ id: 'g1', name: 'Ala Uno' }],
    encounters: [{ id: 'e1', group: 'g1', name: 'Jefe Uno', track: { by: 'account_raids', event: 'e1' } }]
  };
  const accounts = [
    { name: 'Gato', token: 'K1', raids: ['e1'], marks: [], error: null },
    { name: 'Alter', token: 'K2', raids: [], marks: [], error: '403' }
  ];
  const html = P.matrixHTML(catalog, accounts);
  assert.match(html, /Gato: 1\/1/);
  assert.match(html, /Alter: error/);
  assert.match(html, /✕/);
});

test('BL-105 paso 5: viewHTML pinta la matriz cuando hay catálogo', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const catalog = { groups: [{ id: 'g1', name: 'Ala' }], encounters: [{ id: 'e1', group: 'g1', name: 'Jefe', track: { by: 'account_raids', event: 'e1' } }] };
  const st = { loading: false, error: null, accounts: [{ name: 'Gato', token: 'K1', raids: [], marks: [], error: null }], syncedAt: '12:00', catalog: catalog, catalogLoading: false, catError: null };
  const html = P.viewHTML(st);
  assert.match(html, /Ala/);
  assert.match(html, /Jefe/);
});

test('BL-105 paso 5: viewHTML muestra carga del catálogo', () => {
  const { M } = load({ keys: [] });
  const P = M._pure;
  const st = { loading: false, error: null, accounts: [{ name: 'Gato', token: 'K1', raids: [], marks: [], error: null }], syncedAt: '', catalog: null, catalogLoading: true, catError: null };
  const html = P.viewHTML(st);
  assert.match(html, /Cargando el catálogo de raids/);
});
