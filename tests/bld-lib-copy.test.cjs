// BL-097 — Builds → Biblioteca: copiar la lista de builds que está viendo al portapapeles.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
globalThis.GNBldCode = require('../js/bld-code.js');
globalThis.GNBldShow = require('../js/bld-show.js');
const L = require('../js/bld-lib.js');
const P = L._pure;
const SRC = fs.readFileSync(path.join(ROOT, 'js', 'bld-lib.js'), 'utf8');
const CAT = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/builds/catalog.json'), 'utf8'));

test('BL-097: codigo trae el boton y el helper', () => {
  assert.match(SRC, /data-lib-copy-visible/);
  assert.match(SRC, /function visibleBuildsText/);
  assert.match(SRC, /function copiarTextoPortapapeles/);
  assert.match(SRC, /function copiarBuildsVisibles/);
  assert.match(SRC, /Copiar la lista que estoy viendo/);
});

test('BL-097: visibleBuildsText esta en _pure y arma texto con "- Nombre · Profesión · dificultad X/5"', () => {
  assert.equal(typeof P.visibleBuildsText, 'function');
  const builds = CAT.builds.slice(0, 5);
  const txt = P.visibleBuildsText(builds);
  assert.ok(txt.length > 0, 'hay texto');
  builds.forEach((b) => {
    assert.ok(txt.includes('- ' + b.name), b.name + ' presente');
  });
  assert.match(txt, /dificultad \d\/5/);
});

test('BL-097: aliases del helper', () => {
  for (const a of ['buildsVisibleText', 'visibleBuildsCopyText', 'copyVisibleBuildsText', 'buildsVisiblesText', 'libVisibleBuildsText']) {
    assert.equal(typeof P[a], 'function', a);
  }
});

test('BL-097: aliases de copiar', () => {
  for (const a of ['copiarBuildsVisibles', 'copiarBuildsVisiblesLista', 'copiarListaBuildsVisibles', 'copiarBuildsFiltrados', 'copiarBuildsQueVeo']) {
    assert.equal(typeof P[a], 'function', a);
  }
});

test('BL-097: lista vacia da texto vacio', () => {
  assert.equal(P.visibleBuildsText([]), '');
  assert.equal(P.visibleBuildsText(null), '');
});
