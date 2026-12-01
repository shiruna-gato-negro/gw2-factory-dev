/* raids-multicuenta.js */
/* Versión: 1.0.0 */
/*!
 * js/raids-multicuenta.js — Raids: Encuentros de todas las cuentas (BL-105, paso 2/5)
 * Proyecto: Bóveda del Gato Negro
 * Versión: 1.0.0 (2026-12-01)
 *
 * Esqueleto (paso 2/5): carga las marcas y raids de todas las cuentas con Key,
 * por lotes de 3, y expone la API que usará router.js en el paso 4
 * (activate, deactivate, refresh). El render de la matriz va en el paso 3.
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';
  var LOG = '[RaidsMulticuenta]';
  var MAX_PARALLEL = 3;
  var PANEL = 'raidsMulticuentaPanel';
  var MARKS_KEY = 'gn:raids:marks';

  // ------------------------------------------------------------------ puro
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function fmtInt(n) {
    n = Math.round(Number(n) || 0);
    var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (n < 0 ? '−' : '') + s;
  }

  // Huella de la cuenta para las marcas a mano (igual que raids-view.js).
  function fingerprint(token) {
    var h = 5381, s = String(token || '');
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return 'k' + h.toString(36);
  }

  function weekStart(now) {
    var d = new Date(now), back = (d.getUTCDay() + 6) % 7;
    var t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back, 7, 30, 0, 0);
    if (t > d.getTime()) t -= 7 * 864e5;
    return t;
  }

  function marksFor(store, fp, now) {
    var w = new Date(weekStart(now)).toISOString();
    if (!store || store.week !== w || !store.acc || !Array.isArray(store.acc[fp])) return [];
    return store.acc[fp].slice();
  }

  function readKeys() {
    try { return JSON.parse((root.localStorage && root.localStorage.getItem('gw2_keys')) || '[]') || []; }
    catch (_) { return []; }
  }

  // ------------------------------------------------------------------ estado y DOM
  var doc = root.document;
  var state = { accounts: [], loading: false, error: null, syncedAt: '', view: {} };
  var _inflight = null;

  function host() { return doc ? doc.getElementById(PANEL) : null; }

  function storage() {
    var S = root.Storage;
    return (S && typeof S.get === 'function' && typeof S.set === 'function') ? S : null;
  }

  function ensureCss() {
    if (!doc || !doc.head || doc.getElementById('raids-multicuenta-css')) return;
    var s = doc.createElement('style');
    s.id = 'raids-multicuenta-css';
    s.textContent = CSS;
    doc.head.appendChild(s);
  }

  function hhmm(d) {
    return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
  }

  function viewHTML(st) {
    if (st.loading && !st.accounts.length) {
      return '<div class="rm"><p class="rm-empty" role="status">Leyendo los raids de tus cuentas…</p></div>';
    }
    if (st.error && !st.accounts.length) {
      return '<div class="rm"><p class="rm-empty" role="alert">' + esc(st.error) + '</p>' +
        '<button type="button" class="rm-chip" data-rm-retry>Reintentar</button></div>';
    }
    var h = ['<div class="rm">'];
    h.push('<p class="rm-note">Cuentas leídas: ' + st.accounts.length + '</p>');
    (st.accounts || []).forEach(function (a) {
      h.push('<p class="rm-acc">' + esc(a.name) + ' · ' +
        (a.error ? 'no se pudo leer' : (Array.isArray(a.raids) ? (a.raids.length + ' raids') : '—')) + '</p>');
    });
    h.push('</div>');
    return h.join('');
  }

  var CSS = [
    '.rm{padding:0 0 12px}',
    '.rm-empty{color:var(--tx-2);font-size:.9rem;margin:14px 0}',
    '.rm-note{color:var(--tx-2);font-size:.84rem;margin:0 0 8px}',
    '.rm-acc{font-size:.84rem;color:var(--tx-1);margin:4px 0}',
    '.rm-chip{font:inherit;font-size:.8rem;border:1px solid var(--bd-1);border-radius:999px;padding:6px 12px;background:transparent;color:var(--tx-2);cursor:pointer;min-height:34px}'
  ].join('\n');

  function render() {
    var h = host();
    if (!h) return;
    ensureCss();
    wire(h);
    h.innerHTML = viewHTML(state);
  }

  function wire(h) {
    if (h.__rmWired || !h.addEventListener) return;
    h.__rmWired = true;
    h.addEventListener('click', function (e) {
      for (var n = e.target, i = 0; n && i < 4; n = n.parentNode, i++) {
        if (n && n.hasAttribute && n.hasAttribute('data-rm-retry')) { loadData(true); return; }
      }
    });
  }

  function one(k, forceNoCache) {
    var token = k.value;
    var base = { token: token, tag: String(k.tag || '').toLowerCase(),
      name: k.name || k.label || (String(token).slice(0, 4) + '…' + String(token).slice(-4)),
      fp: fingerprint(token), raids: null, marks: [], error: null };
    return Promise.resolve().then(function () {
      return root.GW2Api.getAccountRaids(token, { nocache: !!forceNoCache });
    }).then(function (data) {
      base.raids = Array.isArray(data) ? data : data;
      var S = storage();
      base.marks = marksFor(S ? S.get(MARKS_KEY) : null, base.fp, Date.now());
      return base;
    }, function (e) {
      if (root.console) root.console.warn(LOG, 'no se pudo leer', base.name, e);
      base.raids = null;
      base.error = (e && e.message) || 'Error';
      var S = storage();
      base.marks = marksFor(S ? S.get(MARKS_KEY) : null, base.fp, Date.now());
      return base;
    });
  }

  function loadData(forceNoCache) {
    if (_inflight) return _inflight;
    var keys = readKeys().filter(function (k) { return k && k.value; });
    if (!keys.length) {
      state.accounts = [];
      state.loading = false;
      state.error = 'Todavía no agregaste cuentas: sumalas en Cuentas para ver sus raids.';
      render();
      return Promise.resolve();
    }
    state.loading = true;
    state.error = null;
    render();

    var accounts = [];
    var chain = Promise.resolve();
    for (var i = 0; i < keys.length; i += MAX_PARALLEL) {
      (function (batch) {
        chain = chain.then(function () {
          return Promise.all(batch.map(function (k) { return one(k, !!forceNoCache); }))
            .then(function (r) { accounts = accounts.concat(r); });
        });
      })(keys.slice(i, i + MAX_PARALLEL));
    }
    _inflight = chain.then(function () {
      state.accounts = accounts;
      state.syncedAt = hhmm(new Date());
      state.loading = false;
      render();
    }, function (e) {
      state.loading = false;
      state.error = 'No se pudieron leer los raids: ' + ((e && e.message) || 'error desconocido');
      render();
    }).then(function () { _inflight = null; });
    return _inflight;
  }

  function activate() {
    var h = host();
    if (h) h.removeAttribute('hidden');
    if (root.Analytics && root.Analytics.viewModule) { try { root.Analytics.viewModule('raids_multicuenta'); } catch (_) {} }
    if (!state.accounts.length && !state.loading) loadData(false);
    else render();
  }

  function deactivate() {
    var h = host();
    if (h) h.setAttribute('hidden', 'hidden');
  }

  function refresh(forceNoCache) { return loadData(!!forceNoCache); }

  root.RaidsMulticuenta = {
    version: VERSION,
    activate: activate,
    deactivate: deactivate,
    refresh: refresh,
    _debug: function () { return state; },
    _pure: { esc: esc, fmtInt: fmtInt, fingerprint: fingerprint, weekStart: weekStart,
      marksFor: marksFor, readKeys: readKeys, viewHTML: viewHTML, CSS: CSS }
  };
  if (root.console && root.console.info) root.console.info(LOG, 'ready v' + VERSION);
})(typeof window !== 'undefined' ? window : this);
