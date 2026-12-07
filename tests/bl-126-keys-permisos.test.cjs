'use strict';
// BL-126: helper puro validarKeyPermisos(perms) contra los 7 permisos de la API Key (js/keys-permisos.js).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'keys-permisos.js'), 'utf8');

function load() {
  const win = { console: { info() {}, warn() {}, log() {} }, addEventListener: () => {} };
  vm.runInNewContext(SRC, { window: win, Date, JSON, Promise });
  return win.validarKeyPermisos;
}

const validarKeyPermisos = load();
const ALL = ['account', 'wallet', 'progression', 'unlocks', 'inventories', 'tradingpost', 'characters'];

test('BL-126: validarKeyPermisos existe y es una función pura', () => {
  assert.equal(typeof validarKeyPermisos, 'function');
});

test('BL-126: Key con los 7 permisos → completa, "7 de 7"', () => {
  const r = validarKeyPermisos(ALL);
  assert.equal(r.total, 7);
  assert.equal(r.have, 7);
  assert.equal(r.complete, true);
  assert.deepEqual(JSON.parse(JSON.stringify(r.missing)), []);
  assert.equal(r.text, '7 de 7');
});

test('BL-126: Key con permisos parciales → lista cuáles faltan', () => {
  const r = validarKeyPermisos(['account', 'wallet']);
  assert.equal(r.complete, false);
  assert.equal(r.have, 2);
  assert.equal(r.text, '2 de 7');
  assert.deepEqual(JSON.parse(JSON.stringify(r.missing)), ['progreso', 'desbloqueos', 'inventarios', 'bazar', 'personajes']);
});

test('BL-126: sin perms anotados → no completa, 0 de 7, nunca trata como mala', () => {
  const r = validarKeyPermisos(undefined);
  assert.equal(r.complete, false);
  assert.equal(r.have, 0);
  assert.equal(r.text, '0 de 7');
  assert.deepEqual(JSON.parse(JSON.stringify(r.missing)), ['cuenta', 'cartera', 'progreso', 'desbloqueos', 'inventarios', 'bazar', 'personajes']);
});

test('BL-126: no modifica el array de perms recibido', () => {
  const perms = ['account', 'wallet'];
  const antes = perms.slice();
  validarKeyPermisos(perms);
  assert.deepEqual(perms, antes);
});
