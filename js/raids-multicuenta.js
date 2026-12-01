/* raids-multicuenta.js */
/* Versión: 1.0.0 */
/*!
 * js/raids-multicuenta.js — Raids: Encuentros de todas las cuentas (BL-105, paso 3/5)
 * Proyecto: Bóveda del Gato Negro
 * Versión: 1.0.0 (2026-12-01)
 *
 * Paso 3/5: render matrix. Carga catalog.json; calcula el estado de cada
 * encuentro por cuenta; pinta la matriz (filas = alas/encuentros, columnas =
 * cuentas) con ✓/pendiente/error y totales por cuenta y por ala.
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';
  var LOG = '[RaidsMulticuenta]';
  var MAX_PARALLEL = 3;
  var PANEL = 'raidsMulticuentaPanel';
  var MARKS_KEY = 'gn:raids:marks';
  var CATALOG = 'assets/data/raids/catalog.json';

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

  // Estado de un encuentro para una cuenta (patrón raids-view stateOf, sin achs).
  function encState(enc, acc) {
    acc = acc || {};
    if (acc.error) return 'error';
    var marks = Array.isArray(acc.marks) ? acc.marks : [];
    if (marks.indexOf(enc.id) >= 0) return 'hand';
    var t = (enc && enc.track) || {};
    if (t.by === 'account_raids') {
      var raids = acc.raids;
      if (!Array.isArray(raids)) return 'unknown';
      return raids.indexOf(t.event) >= 0 ? 'done' : 'todo';
    }
    if (t.by === 'weekly_achievement') return 'unknown';
    return 'na';
  }

  function accountState(a) {
    a = a || {};
    return { name: a.name, token: a.token, fp: a.fp, raids: a.raids, marks: a.marks, error: a.error };
  }

  function matrixHTML(cat, accounts) {
    accounts = Array.isArray(accounts) ? accounts : [];
    if (!cat || !Array.isArray(cat.groups) || !Array.isArray(cat.encounters)) {
      return '<p class="rm-empty" role="status">Cargando el catálogo de raids…</p>';
    }
    if (!accounts.length) {
      return '<p class="rm-empty" role="status">Ninguna cuenta con Key para mostrar.</p>';
    }
    var encsByGroup = {};
    (cat.encounters || []).forEach(function (e) {
      if (!e || !e.group) return;
      (encsByGroup[e.group] = encsByGroup[e.group] || []).push(e);
    });

    // Totales por cuenta.
    var accStats = accounts.map(function (a) {
      var total = 0, done = 0;
      (cat.encounters || []).forEach(function (e) {
        total++;
        var s = encState(e, a);
        if (s === 'done' || s === 'hand') done++;
      });
      return { name: a.name || '', done: done, total: total, error: a.error };
    });

    var h = ['<div class="rm-matrix">'];
    h.push('<div class="rm-accstats">');
    accStats.forEach(function (s) {
      h.push('<span class="rm-accstat">' + esc(s.name) + ': ' +
        (s.error ? 'error' : (s.done + '/' + s.total)) + '</span>');
    });
    h.push('</div>');

    h.push('<div class="rm-wrap"><table class="rm-table"><thead><tr><th>Encuentro</th>');
    accounts.forEach(function (a) { h.push('<th>' + esc(a.name || '') + '</th>'); });
    h.push('</tr></thead><tbody>');

    (cat.groups || []).forEach(function (g) {
      var rows = encsByGroup[g.id] || [];
      if (!rows.length) return;
      h.push('<tr class="rm-group"><td colspan="' + (accounts.length + 1) + '">' + esc(g.name || g.id || '') + '</td></tr>');
      rows.forEach(function (e) {
        h.push('<tr><td class="rm-enc">' + esc(e.name || e.id || '') + '</td>');
        accounts.forEach(function (a) {
          var s = encState(e, a);
          var sym = (s === 'done' || s === 'hand') ? '✓' : (s === 'error' ? '✕' : (s === 'unknown' ? '?' : '○'));
          h.push('<td class="rm-cell rm-' + esc(s) + '" title="' + esc(s) + '">' + sym + '</td>');
        });
        h.push('</tr>');
      });
    });

    h.push('</tbody></table></div>');
    h.push('</div>');
    return h.join('');
  }

  // ------------------------------------------------------------------ estado y DOM
  var doc = root.document;
  var state = { accounts: [], loading: false, error: null, syncedAt: '', view: {},
    catalog: null, catalogLoading: false, catError: null };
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
    st = st || state;
    if (st.loading && !st.accounts.length) {
      return '<div class="rm"><p class="rm-empty" role="status">Leyendo los raids de tus cuentas…</p></div>';
    }
    if (st.error && !st.accounts.length) {
      return '<div class="rm"><p class="rm-empty" role="alert">' + esc(st.error) + '</p>' +
        '<button type="button" class="rm-chip" data-rm-retry>Reintentar</button></div>';
    }
    if (!st.accounts.length) {
      return '<div class="rm"><p class="rm-empty" role="status">Todavía no agregaste cuentas: sumalas en Cuentas para ver sus raids.</p></div>';
    }
    var h = ['<div class="rm">'];
    h.push('<p class="rm-note">Cuentas leídas: ' + st.accounts.length +
      (st.syncedAt ? ' · ' + st.syncedAt : '') + '</p>');
    if (st.catalog) {
      h.push(matrixHTML(st.catalog, st.accounts));
    } else if (st.catalogLoading) {
      h.push('<p class="rm-empty" role="status">Cargando el catálogo de raids…</p>');
    } else if (st.catError) {
      h.push('<p class="rm-empty" role="alert">' + esc(st.catError) + '</p>');
    } else {
      (st.accounts || []).forEach(function (a) {
        h.push('<p class="rm-acc">' + esc(a.name) + ' · ' +
          (a.error ? 'no se pudo leer' : (Array.isArray(a.raids) ? (a.raids.length + ' raids') : '—')) + '</p>');
      });
    }
    h.push('</div>');
    return h.join('');
  }

  var CSS = [
    '.rm{padding:0 0 12px}',
    '.rm-empty{color:var(--tx-2);font-size:.9rem;margin:14px 0}',
    '.rm-note{color:var(--tx-2);font-size:.84rem;margin:0 0 8px}',
    '.rm-acc{font-size:.84rem;color:var(--tx-1);margin:4px 0}',
    '.rm-chip{font:inherit;font-size:.8rem;border:1px solid var(--bd-1);border-radius:999px;padding:6px 12px;background:transparent;color:var(--tx-2);cursor:pointer;min-height:34px}',
    '.rm-matrix{margin-top:8px}',
    '.rm-accstats{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}',
    '.rm-accstat{font-size:.78rem;color:var(--tx-2);border:1px solid var(--bd-1);border-radius:999px;padding:2px 8px}',
    '.rm-wrap{overflow-x:auto}',
    '.rm-table{border-collapse:collapse;width:100%;font-size:.8rem}',
    '.rm-table th,.rm-table td{padding:4px 6px;border:1px solid var(--bd-1);text-align:center;white-space:nowrap}',
    '.rm-table th:first-child,.rm-table td.rm-enc{text-align:left}',
    '.rm-group td{background:var(--bg-2);font-weight:600;color:var(--tx-1)}',
    '.rm-cell{font-weight:600}',
    '.rm-done,.rm-hand{color:var(--ok,#2a7)}',
    '.rm-todo,.rm-na,.rm-unknown{color:var(--tx-2)}',
    '.rm-error{color:var(--err,#c33)}',
    '@media (max-width:900px){.rm-table{font-size:.75rem}.rm-table th,.rm-table td{padding:3px 4px}}'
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

  function loadCatalog(force) {
    if (state.catalog && !force) return Promise.resolve(state.catalog);
    if (typeof root.fetch !== 'function') return Promise.resolve(null);
    state.catalogLoading = true;
    render();
    return root.fetch(CATALOG, { cache: 'no-cache' }).then(function (r) {
      if (!r || !r.ok) throw new Error('No se pudo cargar el catálogo de raids.');
      return r.json();
    }).then(function (c) {
      state.catalog = c;
      state.catalogLoading = false;
      render();
      return c;
    }, function (e) {
      state.catalogLoading = false;
      state.catError = (e && e.message) || 'Error';
      render();
      return null;
    });
  }

  function activate() {
    var h = host();
    if (h) h.removeAttribute('hidden');
    if (root.Analytics && root.Analytics.viewModule) { try { root.Analytics.viewModule('raids_multicuenta'); } catch (_) {} }
    if (!state.accounts.length && !state.loading) loadData(false);
    loadCatalog();
    if (state.accounts.length || state.loading || state.catalog) render();
  }

  function deactivate() {
    var h = host();
    if (h) h.setAttribute('hidden', 'hidden');
  }

  function refresh(forceNoCache) {
    loadCatalog(!!forceNoCache);
    return loadData(!!forceNoCache);
  }

  root.RaidsMulticuenta = {
    version: VERSION,
    activate: activate,
    deactivate: deactivate,
    refresh: refresh,
    loadCatalog: loadCatalog,
    matrixHTML: matrixHTML,
    _debug: function () { return state; },
    _pure: { esc: esc, fmtInt: fmtInt, fingerprint: fingerprint, weekStart: weekStart,
      marksFor: marksFor, readKeys: readKeys, viewHTML: viewHTML, CSS: CSS,
      encState: encState, accountState: accountState, matrixHTML: matrixHTML }
  };
  if (root.console && root.console.info) root.console.info(LOG, 'ready v' + VERSION);
})(typeof window !== 'undefined' ? window : this);
