/*!
 * js/keys-permisos.js — Validación pura de los 7 permisos de la API Key
 * Versión: 1.0.0 (2026-12-07) · BL-126
 *
 * Helper puro: dado un arreglo de permisos de una Key, dice cuántos de los 7
 * permisos que exige la Bóveda tiene, cuáles le faltan y si está completa.
 * No lee el DOM ni llama a la API. Vive en un archivo aparte para no crecer
 * js/app.js ni js/welcome-panel.js, que están congelados por el presupuesto
 * de tamaño (tools/size-budget.cjs, techo == base).
 */

(function (root) {
  'use strict';

  // Los 7 permisos que exige la puerta de la app (mismos que app.js y welcome-panel.js).
  var SCOPES = [
    { scope: 'account', label: 'cuenta' },
    { scope: 'wallet', label: 'cartera' },
    { scope: 'progression', label: 'progreso' },
    { scope: 'unlocks', label: 'desbloqueos' },
    { scope: 'inventories', label: 'inventarios' },
    { scope: 'tradingpost', label: 'bazar' },
    { scope: 'characters', label: 'personajes' }
  ];

  // Pura: no lee el DOM ni llama a la API.
  function validarKeyPermisos(perms) {
    var has = {};
    if (Array.isArray(perms)) for (var i = 0; i < perms.length; i++) has[perms[i]] = true;
    var missing = [];
    SCOPES.forEach(function (s) { if (!has[s.scope]) missing.push(s.label); });
    var have = SCOPES.length - missing.length;
    return {
      total: SCOPES.length,
      have: have,
      complete: missing.length === 0,
      missing: missing,
      text: have + ' de ' + SCOPES.length
    };
  }

  root.validarKeyPermisos = validarKeyPermisos;
  root.KEY_SCOPES = SCOPES;

})(typeof window !== 'undefined' ? window : this);
