// Cambio de divisas (BL-056, CAR-2A): js/converter-modal.js 2.0.0 es una vista montable.
// Corre con: node --test tests/*.test.cjs
// Prueba mi recomendación, el formato de monedas, los filtros del Trading Post y de
// Populares, y los arreglos de la 2.0.0 (Escape, ícono inexistente, función sin definir).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const SRC = read('js/converter-modal.js');
const APP = read('js/app.js');

function load() {
  const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null };
  const win = {};
  new Function('window', 'document', SRC.replace(/typeof window !== 'undefined' \? window : this/, 'window'))(win, doc);
  return win.ConverterModal;
}
const CM = load();
const P = CM._pure;

test('versión 2.2.0, el header la declara y la API pública está completa', () => {
  assert.equal(CM.version, '2.2.0');
  assert.match(SRC, /Versión: 2\.2\.0/);
  for (const k of ['initOnce', 'mount', 'open', 'close']) assert.equal(typeof CM[k], 'function', k);
});

test('mi recomendación sigue la referencia de 120–130 g por 400 gemas', () => {
  assert.equal(P.adviceFor(0), null);
  assert.equal(P.adviceFor(NaN), null);
  const cases = [[110, 'recomienda', /por debajo/], [125, 'recomienda', /dentro/], [142, 'recomienda', /Si no te urge, esperá/],
    [150, 'recomienda', /bastante por encima/], [175, 'advierte', /No es momento/]];
  for (const [g, kind, re] of cases) {
    const a = P.adviceFor(g);
    assert.equal(a.kind, kind, String(g));
    assert.match(a.text, re, String(g));
    assert.match(a.text, new RegExp('cuestan ' + Math.round(g) + ' g'), 'dice el precio real');
    assert.match(a.text, /120–130 g/);
  }
  // los dos tipos existen en mi voz (shiruvana.js)
  assert.match(read('js/shiruvana.js'), /recomienda:/);
  assert.match(read('js/shiruvana.js'), /advierte:/);
});

test('conveniencia: el puntaje y el rótulo no cambiaron con la 2.0.0', () => {
  assert.equal(P.scoreFromPrice400(100).score, 1);
  assert.equal(P.scoreFromPrice400(125).score, 0.85);
  assert.equal(P.labelForScore(P.scoreFromPrice400(125).score), 'Muy conveniente');
  assert.equal(P.labelForScore(P.scoreFromPrice400(200).score), 'Muy bajo');
  assert.equal(P.classForScore(0.85), 'is-good');
  assert.equal(P.classForScore(0.5), 'is-mid');
  assert.equal(P.classForScore(0.05), 'is-bad');
});

test('monedas: oro y plata como en la Cartera, cobre solo debajo de 1 g', () => {
  const txt = (h) => h.replace(/<[^>]+>/g, '');
  assert.equal(P.coinHTML(0), '—');
  assert.equal(P.coinHTML(-5), '—');
  assert.equal(txt(P.coinHTML(1423700)), '142g37s');
  assert.equal(txt(P.coinHTML(1400700)), '140g07s');
  assert.equal(txt(P.coinHTML(12345678)), (1234).toLocaleString('es-AR') + 'g56s');
  assert.equal(txt(P.coinHTML(8405)), '84s5c');
  assert.equal(txt(P.coinHTML(31)), '31c');
  assert.match(P.coinHTML(1400000), /class="cx-g"/);
});

test('tiempo relativo de las órdenes', () => {
  const now = Date.parse('2026-10-22T12:00:00Z');
  const at = (min) => new Date(now - min * 60000).toISOString();
  assert.equal(P.relTime(at(0), now), 'recién');
  assert.equal(P.relTime(at(5), now), 'hace 5 min');
  assert.equal(P.relTime(at(120), now), 'hace 2 h');
  assert.equal(P.relTime(at(60 * 26), now), 'hace 1 día');
  assert.equal(P.relTime(at(60 * 24 * 3), now), 'hace 3 días');
  assert.equal(P.relTime('no es fecha', now), '');
});

test('órdenes del Trading Post: filtro, orden por fecha y cantidades', () => {
  const st = {
    buys: [{ id: 1, item_id: 10, price: 100, quantity: 2, created: '2026-10-20T00:00:00Z' }],
    sells: [{ id: 2, item_id: 11, price: 50, quantity: 4, created: '2026-10-21T00:00:00Z' }, { id: 3, item_id: 12, price: 7, quantity: 1, created: '2026-10-19T00:00:00Z' }],
    itemsById: { 10: { name: 'A' } }, filters: { type: 'all' }
  };
  assert.deepEqual(P.countOrders(st), { all: 3, buys: 1, sells: 2 });
  assert.deepEqual(P.getFilteredTransacciones(st).map((t) => t.id), [2, 1, 3]);
  assert.equal(P.getFilteredTransacciones(st)[1].total, 200);
  assert.equal(P.getFilteredTransacciones(st)[1].item.name, 'A');
  st.filters.type = 'buys';
  assert.deepEqual(P.getFilteredTransacciones(st).map((t) => t.type), ['buy']);
  st.filters.type = 'sells';
  assert.deepEqual(P.getFilteredTransacciones(st).map((t) => t.id), [2, 3]);
});

test('Populares: sin volumen no aparece, legendarias por vendedores, tope de 15', () => {
  const prices = [{ id: 1, buys: { quantity: 0 }, sells: { quantity: 0 } }, { id: 2, buys: { quantity: 10 }, sells: { quantity: 5 } },
    { id: 3, buys: { quantity: 1 }, sells: { quantity: 90 } }, { id: 4, buys: { quantity: 100 }, sells: { quantity: 1 } }];
  const itemsById = { 2: { rarity: 'Fine' }, 3: { rarity: 'Legendary' }, 4: { rarity: 'Legendary' } };
  const st = (f) => ({ prices, itemsById, filters: Object.assign({ rarity: '', minVolume: 0 }, f) });
  assert.deepEqual(P.getFilteredOfertas(st()).map((p) => p.id), [4, 3, 2]);
  assert.deepEqual(P.getFilteredOfertas(st({ rarity: 'Legendary' })).map((p) => p.id), [3, 4]);
  assert.deepEqual(P.getFilteredOfertas(st({ rarity: 'non_legendary' })).map((p) => p.id), [2]);
  assert.deepEqual(P.getFilteredOfertas(st({ minVolume: 50 })).map((p) => p.id), [4, 3]);
  const many = Array.from({ length: 30 }, (_, i) => ({ id: i, buys: { quantity: i + 1 }, sells: { quantity: 1 } }));
  assert.equal(P.getFilteredOfertas({ prices: many, itemsById: {}, filters: { rarity: '', minVolume: 0 } }).length, 15);
});

test('arreglos de la 2.0.0: sin Historial, íconos que existen, toda función llamada está definida', () => {
  // el código, sin los comentarios (el changelog del header nombra lo que se sacó)
  const CODE = SRC.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(CODE, /Próximamente|Historial|data-tab="historial"/);
  const icons = [...new Set([...SRC.matchAll(/ICON \+ '([^']+\.png)'/g)].map((m) => m[1]))];
  assert.ok(icons.length >= 3, 'leí los íconos');
  for (const f of icons) assert.ok(fs.existsSync(path.join(ROOT, 'assets/icons', f)), 'falta assets/icons/' + f);
  assert.doesNotMatch(CODE, /155048/);
  const called = new Set([...CODE.matchAll(/\b(render\w+|load\w+|ensure\w+|refresh\w+)\(/g)].map((m) => m[1]));
  for (const fn of called) assert.match(SRC, new RegExp('function ' + fn + '\\('), fn + ' se llama pero no está definida');
});

test('Escape: un solo oyente que nunca se borra', () => {
  const CODE = SRC.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(CODE, /removeEventListener\('keydown'/);
  assert.equal((CODE.match(/addEventListener\('keydown'/g) || []).length, 1);
});

test('contrato con la Cartera: el botón de app.js llama a open() y open() pide la pestaña', () => {
  assert.match(APP, /getElementById\('walletConverterBtn'\)/);
  assert.match(APP, /ConverterModal\.open\(\)/);
  const open = SRC.slice(SRC.indexOf('function openModal('), SRC.indexOf('// ESTILOS'));
  assert.match(open, /showTab\('cambio'\)/);
  assert.ok(open.indexOf("showTab('cambio')") < open.indexOf('ensureModal()'), 'primero la pestaña, después el modal');
  assert.match(SRC, /function mount\(host\)/);
});

// BL-074 BLS-3: el caché de precios (convGet/convPut/convVal) corre aparte, con un localStorage falso.
function convBox(G) {
  const a = SRC.indexOf('  function convIdb()'), b = SRC.indexOf('  function apiExchange(');
  const m = new Map(), ls = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); } };
  const f = new Function('root', 'localStorage', "var LS_CONV = 'gw2_conv_cache_v3', CONV_TTL = 1800000;\n" + SRC.slice(a, b) +
    '\nreturn { convGet: convGet, convPut: convPut, convVal: convVal };');
  return { c: f({ GNIdb: G }, ls), m };
}

test('BL-074: el caché de precios va a GNIdb si la toma; si no, a localStorage; y al guardar tira lo vencido', () => {
  assert.ok(SRC.indexOf('  function convIdb()') > 0 && SRC.indexOf('  function apiExchange(') > SRC.indexOf('  function convIdb()'));
  const L = convBox(null);
  L.m.set('gw2_conv_cache_v3', JSON.stringify({ viejo: { v: 1, ts: Date.now() - 3600000 }, roto: null, nuevo: { v: 2, ts: Date.now() - 1000 } }));
  L.c.convPut('coins:100', 42);
  assert.deepEqual(Object.keys(JSON.parse(L.m.get('gw2_conv_cache_v3'))).sort(), ['coins:100', 'nuevo'], 'lo vencido se va');
  assert.equal(L.c.convVal('coins:100'), 42);
  assert.equal(L.c.convVal('viejo'), null);
  const mem = {};
  const G = { handles: (k) => k === 'gw2_conv_cache_v3', get: (k) => (k in mem ? JSON.parse(mem[k]) : null), set: (k, v) => { mem[k] = JSON.stringify(v); return true; } };
  const I = convBox(G);
  I.c.convPut('gems:400', 7);
  assert.equal(I.m.size, 0, 'con GNIdb no toca localStorage');
  assert.equal(JSON.parse(mem.gw2_conv_cache_v3)['gems:400'].v, 7);
  assert.equal(I.c.convVal('gems:400'), 7);
  const N = convBox({ handles: () => false, get() { throw new Error('no'); }, set() { throw new Error('no'); } });
  N.c.convPut('x', 1);
  assert.equal(N.c.convVal('x'), 1, 'si GNIdb no la toma, sigue en localStorage');
});

test('la vista usa las variables del theme y respeta el foco y el movimiento reducido', () => {
  const css = SRC.slice(SRC.indexOf('var CSS = ['), SRC.indexOf("].join('\\n');"));
  assert.match(css, /var\(--bg-1\)/);
  assert.match(css, /var\(--acc-1\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /!important/);
});

// BL-119: el botón «Todo mi oro» muestra la cuenta activa
function loadCM(doc) {
  const win = {};
  new Function('window', 'document', SRC.replace(/typeof window !== 'undefined' \? window : this/, 'window'))(win, doc);
  return win.ConverterModal;
}

function mkDoc(selValue, selText) {
  const sel = {
    value: selValue || '',
    selectedIndex: 0,
    options: [{ textContent: selText || '(elegí una en la Cartera)', value: selValue || '' }],
    dispatchEvent() {}
  };
  if (selValue) sel.options[0].value = selValue;
  return {
    readyState: 'loading',
    addEventListener() {},
    getElementById: (id) => id === 'keySelectGlobal' ? sel : null,
    querySelector: () => null,
    createElement: () => ({ setAttribute() {}, appendChild() {}, style: {} }),
    head: { appendChild() {} },
    documentElement: { appendChild() {} },
    body: { appendChild() {} }
  };
}

test('BL-119: getSelectedAccountLabel devuelve la etiqueta de la cuenta o el texto por defecto', () => {
  // sin selector -> texto por defecto
  const CM1 = loadCM({ readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null, createElement: () => ({ setAttribute() {}, appendChild() {}, style: {} }), head: { appendChild() {} }, documentElement: { appendChild() {} }, body: { appendChild() {} } });
  assert.equal(CM1._pure.getSelectedAccountLabel(), '(elegí una en la Cartera)');
  // selector sin valor -> texto por defecto
  const CM2 = loadCM(mkDoc('', 'Pablin.1234'));
  assert.equal(CM2._pure.getSelectedAccountLabel(), '(elegí una en la Cartera)');
  // selector con valor -> usa el textContent de la opción
  const CM3 = loadCM(mkDoc('KEY-ABC', 'Pablin.1234'));
  assert.equal(CM3._pure.getSelectedAccountLabel(), 'Pablin.1234');
  // selector con valor pero sin textContent -> texto por defecto
  const CM4 = loadCM(mkDoc('KEY-ABC', ''));
  assert.equal(CM4._pure.getSelectedAccountLabel(), '(elegí una en la Cartera)');
});

test('BL-119: updateAllGoldButton actualiza el texto del botón data-gold="all"', () => {
  let btnText = '';
  const btn = { set textContent(v) { btnText = v; }, get textContent() { return btnText; } };
  const doc = mkDoc('KEY-1', 'Pablin.1234');
  doc.querySelector = (s) => s === '[data-gold="all"]' ? btn : null;
  const CM = loadCM(doc);
  CM._pure.updateAllGoldButton();
  assert.equal(btnText, 'Todo mi oro · Pablin.1234');
});

test('BL-119: el botón «Todo mi oro» en viewHTML usa q con data-gold y "all"', () => {
  const viewStart = SRC.indexOf('function viewHTML(');
  const viewEnd = SRC.indexOf('// Un temporizador por campo');
  const view = SRC.slice(viewStart, viewEnd);
  assert.match(view, /q\('data-gold'/);
  assert.match(view, /\['all',\s*'Todo mi oro'\]/);
});

test('BL-119: mount llama a updateAllGoldButton (código presente)', () => {
  const mountFn = SRC.slice(SRC.indexOf('function mount('), SRC.indexOf('function ensureModal('));
  assert.match(mountFn, /updateAllGoldButton\(\)/);
});

test('BL-119: initOnce escucha gn:tokenchange y change en keySelectGlobal y actualiza el botón', () => {
  const initFn = SRC.slice(SRC.indexOf('function initOnce('), SRC.indexOf('root.ConverterModal'));
  assert.match(initFn, /gn:tokenchange/);
  assert.match(initFn, /updateAllGoldButton\(\)/);
  assert.match(initFn, /keySelectGlobal/);
  assert.match(initFn, /addEventListener\('change'/);
});

// BL-124: conversión inversa como referencia (caché de precios, sin red extra)
function convBoxBL124() {
  var a = SRC.indexOf('  function convIdb()'), b = SRC.indexOf('  function apiExchange(');
  var m = new Map(), ls = { getItem: function (k) { return m.has(k) ? m.get(k) : null; }, setItem: function (k, v) { m.set(k, String(v)); } };
  var f = new Function('root', 'localStorage', "var LS_CONV = 'gw2_conv_cache_v3', CONV_TTL = 1800000;\n" + SRC.slice(a, b) + '\nreturn { convGet: convGet, convPut: convPut, convVal: convVal, tasaCobrePorGema: tasaCobrePorGema, spreadInversa: spreadInversa };');
  return { c: f({}, ls), m: m };
}
function loadCMDoc(doc) {
  var win = {};
  new Function('window', 'document', SRC.replace(/typeof window !== 'undefined' \? window : this/, 'window'))(win, doc);
  return win.ConverterModal;
}
function nodo() {
  var hijos = [];
  return {
    id: '', className: '', innerHTML: '', parentNode: null, style: {},
    setAttribute: function () {},
    appendChild: function (h) { hijos.push(h); h.parentNode = this; },
    insertBefore: function (h, ref) { var i = ref ? hijos.indexOf(ref) : hijos.length; if (i < 0) i = hijos.length; hijos.splice(i, 0, h); h.parentNode = this; },
    removeChild: function (h) { var i = hijos.indexOf(h); if (i >= 0) { hijos.splice(i, 1); h.parentNode = null; } },
    querySelector: function () { return null; }
  };
}

test('BL-124: spreadInversa devuelve el oro recuperado y el spread con la cotización cacheada (sin red)', () => {
  var conv = convBoxBL124().c;
  conv.convPut('ref_400_v3', 52000); // 520 g por 400 gemas → 130 cobre/gema
  assert.deepEqual(conv.spreadInversa(1000000, 5000), { recuperado: 650000, spread: 35 });
  assert.equal(conv.spreadInversa(1000000, 7692).recuperado, 999960);
  assert.equal(Number(conv.spreadInversa(1000000, 7692).spread.toFixed(3)), 0.004);
  assert.equal(conv.tasaCobrePorGema(), 130);
});

test('BL-124: sin cotización cacheada, o sin oro/gemas, spreadInversa devuelve null', () => {
  var conv = convBoxBL124().c;
  assert.equal(CM._pure.spreadInversa(1000000, 5000), null);
  conv.convPut('ref_400_v3', 52000);
  assert.equal(CM._pure.spreadInversa(0, 5000), null);
  assert.equal(CM._pure.spreadInversa(1000000, 0), null);
  conv.convPut('ref_400_v3', 0);
  assert.equal(CM._pure.tasaCobrePorGema(), null);
});

test('BL-124: renderInvLine crea el nodo id cvInvLine tras el output, lo mueve si ya existe y lo remueve sin html', () => {
  var doc = {
    getElementById: function (id) { return id === 'cvInvLine' ? doc.prev : null; },
    addEventListener: function () {},
    createElement: function () { var n = nodo(); doc.creado = n; return n; },
    head: { appendChild: function () {} }
  };
  doc.prev = null;
  doc.creado = null;
  var CM2 = loadCMDoc(doc);
  var insertados = [], removidos = [];
  function outCon(siguiente) {
    return {
      parentNode: {
        insertBefore: function (el, ref) {
          el.parentNode = this;
          insertados.push({ id: el.id, ref: ref && ref.id });
        },
        removeChild: function (el) { removidos.push(el.id); }
      },
      nextSibling: siguiente
    };
  }
  var out = outCon({ id: 'siguiente' });
  CM2._pure.renderInvLine(out, '<span>Venta inversa: 5000 gemas → 650 g (spread 35.0%)</span>');
  assert.equal(insertados.length, 1);
  assert.equal(insertados[0].id, 'cvInvLine');
  assert.equal(insertados[0].ref, 'siguiente');
  doc.prev = doc.creado;
  var out2 = outCon(null);
  CM2._pure.renderInvLine(out2, '<span>Compra inversa: 650 g → 5000 gemas (spread 0.0%)</span>');
  assert.equal(removidos.length, 1);
  assert.equal(removidos[0], 'cvInvLine');
  assert.equal(insertados[1].id, 'cvInvLine');
  CM2._pure.renderInvLine(out2, null);
  assert.equal(removidos.length, 2);
  assert.equal(insertados.length, 2);
});

test('BL-124: el código inyecta «Venta inversa» bajo cvGoldOut, «Compra inversa» bajo cvGemsOut, con id cvInvLine', () => {
  assert.match(SRC, /Venta inversa/);
  assert.match(SRC, /Compra inversa/);
  assert.match(SRC, /cvInvLine/);
  assert.match(SRC, /renderInvLine\(out/);
  assert.match(SRC, /function spreadInversa/);
  assert.match(SRC, /tasaCobrePorGema: tasaCobrePorGema,/);
  assert.match(SRC, /spreadInversa: spreadInversa,/);
});
