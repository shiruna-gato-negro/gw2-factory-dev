'use strict';
// BL-123: test de contrato sobre js/app.js (el modal de Keys y KeyManager viven en el IIFE de app.js;
// no se pueden instanciar en un sandbox vm sin un DOM/fetch completos, así que se verifica el fuente).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const APP = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');

const SCOPES = ['account', 'wallet', 'progression', 'unlocks', 'inventories', 'tradingpost', 'characters'];

test('BL-123: app.js declara los 7 permisos que exige la puerta (KeyManager.REQUIRED_PERMISSIONS)', () => {
  for (const s of SCOPES) assert.ok(APP.includes("scope: '" + s + "'"), 'falta scope ' + s);
  assert.ok(APP.includes('KeyManager.REQUIRED_PERMISSIONS'), 'falta REQUIRED_PERMISSIONS');
});

test('BL-123: KeyManager.replace(oldVal, newVal) existe para reemplazar una Key previa', () => {
  assert.ok(APP.includes('replace(oldVal, newVal)'), 'falta KeyManager.replace');
});

test('BL-123: el modal de Keys ofrece crear una Key con todos los permisos en account.arena.net', () => {
  assert.ok(APP.includes('data-act="create-full-key"'), 'falta botón create-full-key');
  assert.ok(APP.includes('account.arena.net/applications?permissions='), 'falta URL de creación con permisos');
});

test('BL-123: renderKeysList muestra ✓/✗ por permiso y nombra los módulos sin datos', () => {
  assert.ok(APP.includes('function permHTML'), 'falta función permHTML');
  assert.ok(APP.includes('✓') && APP.includes('✗'), 'falta ✓/✗');
  assert.ok(APP.includes('Módulos sin datos'), 'falta mención de módulos sin datos');
});

test('BL-123: al guardar una Key nueva se ofrece reemplazar una previa con permisos faltantes', () => {
  assert.ok(APP.includes('prevMissing'), 'falta detección de Key previa con permisos faltantes');
  assert.ok(APP.includes('¿Reemplazar la Key anterior?'), 'falta confirm de reemplazo');
  assert.ok(APP.includes('KeyManager.replace(prevMissing.value, value)'), 'falta llamada a KeyManager.replace');
});
