/*!
 * js/meta.js — Metas y Eventos · Bóveda del Gato Negro
 * Versión: 4.0.7 (2026-12-01) — BL-110 paso 5/5
 * 4.0.1 (MET-1c, DEC-031): vistas previas desde assets/previews/; si falta o no carga, «Sin vista previa»
 *   limpio (nunca la imagen rota ni el texto alternativo suelto).
 * 4.0.0 (MET-1): Ahora, Próximas 3 horas, Fijadas (6) y Todas las metas por expansión; filtros desde los
 *   datos; «Hecho hoy» solo donde la API lo sabe; tick de 30 s; BL-041; sin «Vista compacta»;
 *   Meta.snapshot() y gn:meta-rendered para la cabecera (MET-2). Historia: CHANGELOG.md y git.
 */
(function () {
  'use strict';

  var VERSION = '4.0.7';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  console.info('%cMetaEventos meta.js v' + VERSION, 'color:#7dd3fc; font-weight:700');

  var el = {
    panel: $('#metaPanel'),
    status: $('#metaStatus'),
    miniNext: $('#metaMiniNext'),
    refreshFlagsBtn: $('#metaRefreshFlags')
  };

  var LS_FAVS = ((typeof Storage !== 'undefined' && Storage.STORAGE_KEYS) ? Storage.STORAGE_KEYS.META_FAVS : null) || 'gn:meta:favs';
  var SOON_MIN = 20;
  var TICK_MS = 30000;
  var AGENDA_H = 3;
  var MAX_PINS = 6;
  var DAY = 86400000;
  var ICON = 'assets/icons/';

  // --------- Normalización de expansiones/temporadas ----------
  const EXP_MAP = {
    'core':'core', 'core tyria':'core',
    'hot':'hot', 'heart of thorns':'hot',
    'pof':'pof', 'path of fire':'pof',
    'eod':'eod', 'end of dragons':'eod',
    'soto':'soto', 'secrets of the obscure':'soto',
    'janthir':'janthir',
    'voe':'visionseternity', 'visions of eternity':'visionseternity',
    'lw2':'livingworlds2', 'living world s2':'livingworlds2',
    'living world season 2':'livingworlds2', 'livingworlds2':'livingworlds2',
    'lw3':'livingworlds3', 'living world s3':'livingworlds3',
    'living world season 3':'livingworlds3', 'livingworlds3':'livingworlds3',
    'ls4':'livingworlds4', 'living world s4':'livingworlds4',
    'living world season 4':'livingworlds4', 'livingworlds4':'livingworlds4',
    'ibs':'icebroodsaga', 'icebrood saga':'icebroodsaga',
    'the icebrood saga':'icebroodsaga', 'living world season 5':'icebroodsaga',
    'lw5':'icebroodsaga',
    'visions of the past':'icebroodsaga',
    'steel and fire':'icebroodsaga'
  };
  var EXP_TINT = {
    core: '#DC241F', hot: '#1E8D39', pof: '#f5a14c', eod: '#15C3B7', soto: '#A6A75A',
    janthir: '#3A6EEB', visionseternity: '#C28E0E', livingworlds2: '#f6654f',
    livingworlds3: '#1E8D39', livingworlds4: '#e545ca', icebroodsaga: '#7EC3FF'
  };
  var EXP_ICON = {
    core: 'core.png', hot: 'HoT.png', pof: 'PoF.png', eod: 'EoD.webp', soto: 'SoTO.webp',
    janthir: 'JW.webp', visionseternity: 'VoE.webp', livingworlds2: 'ls2.png',
    livingworlds3: 'ls2.png', livingworlds4: 'ls4.png', icebroodsaga: 'is ls5.png'
  };
  // Orden de salida y nombres para el jugador.
  var EXP_ORDER = ['Core', 'Living World S2', 'HoT', 'PoF', 'Living World S4', 'Icebrood Saga',
                   'EoD', 'SotO', 'Janthir', 'Visions of Eternity'];
  var EXP_NAME = {
    'Core': 'Tyria Central', 'Living World S2': 'Mundo Viviente T2', 'HoT': 'Heart of Thorns',
    'PoF': 'Path of Fire', 'Living World S4': 'Mundo Viviente T4', 'Icebrood Saga': 'Icebrood Saga',
    'EoD': 'End of Dragons', 'SotO': 'Secrets of the Obscure', 'Janthir': 'Janthir Wilds',
    'Visions of Eternity': 'Visions of Eternity'
  };
  var TYPE_ONE = { worldboss: 'Jefe del mundo', meta: 'Meta de mapa', event: 'Evento', temple: 'Templo',
                   convergence: 'Convergencia', global: 'Global', instance: 'Instancia', fractal: 'Incursión fractal' };
  var TYPE_MANY = { worldboss: 'Jefes del mundo', meta: 'Metas de mapa', event: 'Eventos', temple: 'Templos',
                    convergence: 'Convergencias', global: 'Globales', instance: 'Instancias', fractal: 'Incursiones fractales' };

  function expKeyOf(meta) {
    var raw = String((meta && meta.expansion) || '').toLowerCase().trim();
    return EXP_MAP[raw] || raw.replace(/\s+/g, '');
  }
  function expName(v) { return EXP_NAME[v] || v || '—'; }
  function typeOne(t) { return TYPE_ONE[t] || (t ? t.charAt(0).toUpperCase() + t.slice(1) : '—'); }
  function typeMany(t) { return TYPE_MANY[t] || typeOne(t); }

  // Opciones de expansión que faltan en index.html (v3.5.0).
  var EXP_LABEL = { 'Janthir': 'Janthir Wilds' };
  function expansionOptions(existing, metas) {
    var have = new Set(existing || []);
    var out = [];
    (metas || []).forEach(function (m) {
      var v = m && m.expansion;
      if (!v || have.has(v)) return;
      have.add(v);
      out.push({ value: v, label: EXP_LABEL[v] || v });
    });
    var rank = function (v) { var i = EXP_ORDER.indexOf(v); return i < 0 ? EXP_ORDER.length : i; };
    return out.sort(function (a, b) { return rank(a.value) - rank(b.value); });
  }

  // ── REGLAS PURAS (tiempo, filtros, agenda) — probadas en tests/meta-view.test.cjs ──
  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  function hhmm(d) { return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  // Inicios (ms) de ayer a pasado mañana en UTC; con los de ayer, BL-041.
  function startsAround(meta, now) {
    var t = new Date(+now);
    var base = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
    var out = [];
    [-1, 0, 1, 2].forEach(function (d) {
      (meta.windowsUTC || []).forEach(function (w) {
        var p = String(w).split(':');
        out.push(base + d * DAY + (parseInt(p[0], 10) * 60 + parseInt(p[1], 10)) * 60000);
      });
    });
    return out.sort(function (a, b) { return a - b; });
  }

  // Estado: 'active' | 'soon' (≤ 20 min) | 'later' | 'none'; mins redondeado hacia arriba.
  function instanceAt(meta, now) {
    var t = +now, dur = (meta.durationMin || 15) * 60000, starts = startsAround(meta, now);
    if (!starts.length) return { state: 'none', start: null, end: null, nextAt: null, mins: null, upcoming: [] };
    for (var i = 0; i < starts.length; i++) {
      var s = starts[i];
      if (t >= s && t < s + dur) {
        return { state: 'active', start: new Date(s), end: new Date(s + dur), nextAt: new Date(s + dur),
          mins: Math.max(1, Math.ceil((s + dur - t) / 60000)),
          upcoming: starts.filter(function (x) { return x > s; }).slice(0, 3).map(function (x) { return new Date(x); }) };
      }
    }
    var fut = starts.filter(function (x) { return x > t; });
    var n = fut[0], mins = Math.max(1, Math.ceil((n - t) / 60000));
    return { state: mins <= SOON_MIN ? 'soon' : 'later', start: new Date(n), end: new Date(n + dur), nextAt: new Date(n),
      mins: mins, upcoming: fut.slice(0, 3).map(function (x) { return new Date(x); }) };
  }

  // Inicios en las próximas `hours` horas (sin el que está en curso).
  function startsWithin(meta, now, hours) {
    var t = +now, lim = t + hours * 3600000;
    return startsAround(meta, now).filter(function (x) { return x > t && x <= lim; }).map(function (x) { return new Date(x); });
  }

  // Agenda por hora local: [{key, label, count, slots:[{at, ids}]}].
  function agendaOf(metas, now, hours) {
    var items = [];
    metas.forEach(function (m) { startsWithin(m, now, hours).forEach(function (at) { items.push({ at: at, m: m }); }); });
    items.sort(function (a, b) { return a.at - b.at || String(a.m.name).localeCompare(String(b.m.name), 'es'); });
    var groups = [], byKey = {};
    items.forEach(function (it) {
      var hourStart = new Date(+it.at); hourStart.setMinutes(0, 0, 0);
      var key = String(+hourStart);
      var g = byKey[key];
      if (!g) { g = byKey[key] = { key: key, label: pad2(it.at.getHours()) + ':00', count: 0, slots: [] }; groups.push(g); }
      var last = g.slots[g.slots.length - 1];
      if (!last || +last.at !== +it.at) { last = { at: it.at, ids: [], mins: Math.max(1, Math.ceil((+it.at - +now) / 60000)) }; g.slots.push(last); }
      last.ids.push(it.m.id);
      g.count++;
    });
    return groups;
  }

  function isTracked(meta) { var a = meta && meta.api; return !!(a && (a.worldBossId || a.mapChestId)); }
  // true / false si la API lo sabe; null si no hay forma de saberlo.
  function doneOf(meta, flags) {
    if (!isTracked(meta) || !flags || flags.state !== 'ok') return null;
    return !!((meta.api.worldBossId && flags.worldbosses.has(meta.api.worldBossId)) ||
              (meta.api.mapChestId && flags.mapchests.has(meta.api.mapChestId)));
  }
  function hasDrop(meta) {
    if (meta.highlightItemId) return true;
    var ext = Array.isArray(meta._extItems) ? meta._extItems[0] : null;
    return !!(ext && ext.itemName && ext.itemName !== '—');
  }
  function hasPreview(meta) {
    var ext = Array.isArray(meta && meta._extItems) ? meta._extItems[0] : null;
    return previewOf(ext).state === 'ok';
  }

  // Filtros de «Todas las metas». row = { meta, inst, done }.
  function matches(row, f) {
    var m = row.meta, i = row.inst;
    if (f.q) {
      var q = fold(f.q).trim();
      if (q && fold(m.name + ' ' + (m.map || '') + ' ' + typeOne(m.type)).indexOf(q) < 0) return false;
    }
    if (f.type && m.type !== f.type) return false;
    if (f.exp && m.expansion !== f.exp) return false;
    if (f.when === 'hour' && !(i.state === 'active' || (i.mins != null && i.mins <= 60))) return false;
    if (f.when === 'pending' && row.done !== false) return false;
    if (f.hideDone && (row.done === true || row.manualDone === true || row.markedDone === true || row.doneManual === true)) return false;
    if (f.onlyDrop && !hasDrop(m)) return false;
    if (f.onlyPreview) {
      var extPv = Array.isArray(m._extItems) ? m._extItems[0] : null;
      if (previewOf(extPv).state !== 'ok') return false;
    }
    if (f.onlyPinned && !row.pin) return false;
    return true;
  }

  function countBy(metas, key) {
    var c = {};
    metas.forEach(function (m) { var v = m[key]; if (v) c[v] = (c[v] || 0) + 1; });
    return c;
  }
  function typeCounts(metas) {
    var c = countBy(metas, 'type');
    return Object.keys(c).map(function (k) { return { value: k, label: typeMany(k), n: c[k] }; })
      .sort(function (a, b) { return b.n - a.n || a.label.localeCompare(b.label, 'es'); });
  }
  function expCounts(metas) {
    var c = countBy(metas, 'expansion');
    var rank = function (v) { var i = EXP_ORDER.indexOf(v); return i < 0 ? EXP_ORDER.length : i; };
    return Object.keys(c).sort(function (a, b) { return rank(a) - rank(b) || a.localeCompare(b); })
      .map(function (k) { return { value: k, label: expName(k), n: c[k] }; });
  }

  var RANK = { active: 0, soon: 1, later: 2, none: 3 };
  function byTime(a, b) {
    var r = RANK[a.inst.state] - RANK[b.inst.state];
    if (r) return r;
    var an = a.inst.nextAt ? +a.inst.nextAt : Infinity, bn = b.inst.nextAt ? +b.inst.nextAt : Infinity;
    return an - bn || String(a.meta.name).localeCompare(String(b.meta.name), 'es');
  }
  // BL-103: ordenar las filas visibles por criterio (default = identidad; el catálogo agrupa por expansión).
  function sortMetas(rows, sort) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.sortMetas === 'function') ? ME.sortMetas(rows, sort) : (Array.isArray(rows) ? rows.slice() : []);
  }
  var sortRows = sortMetas, sortBy = sortMetas, orderMetas = sortMetas, metaSort = sortMetas,
      sortList = sortMetas, sortAll = sortMetas, sortCatalog = sortMetas, sortMetasList = sortMetas,
      metasSort = sortMetas, sortItems = sortMetas, sortMeta = sortMetas;
  // Grupos por expansión en orden de salida; lo que no tiene horario, al final y aparte.
  function groupByExp(rows) {
    var timed = rows.filter(function (r) { return r.inst.state !== 'none'; });
    var none = rows.filter(function (r) { return r.inst.state === 'none'; });
    var out = expCounts(timed.map(function (r) { return r.meta; })).map(function (e) {
      return { exp: e.value, label: e.label, rows: timed.filter(function (r) { return r.meta.expansion === e.value; }).sort(byTime) };
    });
    if (none.length) out.push({ exp: null, label: 'Sin horario fijo', rows: none.sort(byTime) });
    return out;
  }

  // BL-090: arma el texto a copiar con las metas pendientes (no completadas), agrupadas por expansión.
  function missingMetasText(seed, filters) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.missingMetasText === 'function') ? ME.missingMetasText(seed, filters) : '';
  }

  function nextResetUTC(now) {
    var d = new Date(now ? +now : Date.now());
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1));
  }

  // ── BL-072: marca manual «Hecho» por meta, por día UTC, clave gn:meta:done:<id> ──
  // No toca lo que la API informa: doneOf() sigue siendo solo API.
  function utcDayKey(now) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.utcDayKey === 'function') ? ME.utcDayKey(now) : '';
  }
  function manualDoneKey(id) { var ME = window.MetaExtra; return (ME && typeof ME.manualDoneKey === 'function') ? ME.manualDoneKey(id) : ('gn:meta:done:' + String(id == null ? '' : id)); }
  function readManualDone(id, now) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.readManualDone === 'function') ? ME.readManualDone(id, now) : false;
  }
  function toggleManualDone(id) {
    var ME = window.MetaExtra;
    if (ME && typeof ME.toggleManualDone === 'function') ME.toggleManualDone(id);
    else renderAll();
  }

  // BL-085: marcar/desmarcar en bloque las metas de una expansión (marcas manuales).
  function currentSeed() {
    try { if (typeof window !== 'undefined' && Array.isArray(window.__META_SEED__)) return window.__META_SEED__; } catch (_) {}
    return seed;
  }
  function markAllManual(exp) {
    var ME = window.MetaExtra;
    if (ME && typeof ME.markAllManual === 'function') ME.markAllManual(exp);
  }

  // BL-098: marcar/desmarcar en bloque las metas de un tipo (marcas manuales).
  function markAllManualType(type) {
    var ME = window.MetaExtra;
    if (ME && typeof ME.markAllManualType === 'function') ME.markAllManualType(type);
  }
  function markAllManualByType(type) { var ME = window.MetaExtra; return (ME && typeof ME.markAllManualByType === 'function') ? ME.markAllManualByType(type) : markAllManualType(type); }

  // ── ESTADO ──
  var seed = [];
  var favs = [];
  var rows = [];
  var openIds = new Set();
  var wpOverride = {};
  var filters = { q: '', type: '', exp: '', when: 'all', hideDone: false, onlyDrop: false, onlyPreview: false, onlyPinned: false };
  var LS_SORT = 'gn:meta:sort';
  var sort = 'default';
  function loadSort() {
    try {
      var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
      var v = (S && typeof S.get === 'function') ? S.get(LS_SORT) : null;
      if (typeof v === 'string' && v) sort = v;
    } catch (_) {}
  }
  function persistSort() {
    try {
      var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
      if (S && typeof S.set === 'function') S.set(LS_SORT, sort);
    } catch (_) {}
  }
  var flags = { state: 'none', worldbosses: new Set(), mapchests: new Set(), lastTs: 0, lastHuman: '—' };
  var _flagsSeq = 0, _flagsAbort = null;
  var root = null, tickT = null, midnightT = null, qT = null, inited = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function setStatus(msg, kind) {
    if (!el.status) return;
    el.status.textContent = msg;
    el.status.style.color = kind === 'error' ? 'var(--color-red)' : (kind === 'ok' ? 'var(--color-green)' : 'var(--muted)');
  }
  function notify(kind, msg, ttl) {
    if (typeof toast !== 'function') return;
    if (toast.legacy) toast.legacy(msg, kind === 'success' ? 'ok' : kind, ttl);
    else toast(kind, msg, { ttl: ttl });
  }
  function token() { return (window.__GN__ && typeof window.__GN__.getSelectedToken === 'function') ? window.__GN__.getSelectedToken() : null; }

  // --------- Datos ----------
  var externalDrops = new Map();
  async function loadExternalDrops() {
    try {
      var r = await fetch('assets/meta-drops.json?v=2.6.0', { headers: { 'Accept': 'application/json' } });
      if (!r.ok) return;
      var arr = await r.json();
      externalDrops = new Map(arr.map(function (x) { return [String(x.metaId || '').trim(), x]; }));
    } catch (e) { console.warn('[meta] meta-drops.json no disponible', e); }
  }
  async function loadSeed() {
    var r = await fetch('assets/meta-events.json?v=2.6.0', { headers: { 'Accept': 'application/json' } });
    if (!r.ok) throw new Error('No se pudo cargar meta-events.json');
    seed = await r.json();
    await loadExternalDrops();
    seed = seed.map(function (m) {
      var ext = externalDrops.get(m.id);
      if (!ext) return m;
      var merged = Object.assign({}, m);
      if (Object.prototype.hasOwnProperty.call(ext, 'highlightItemId')) merged.highlightItemId = ext.highlightItemId;
      if (Array.isArray(ext.items)) merged._extItems = ext.items;
      return merged;
    });
  }
  function loadFavs() {
    try { var v = Storage.get(LS_FAVS); favs = Array.isArray(v) ? v.filter(function (x, i, a) { return a.indexOf(x) === i; }) : []; }
    catch (_) { favs = []; }
  }
  function saveFavs() { try { Storage.set(LS_FAVS, favs.slice()); } catch (_) {} }

  // --------- API: lo hecho hoy (jefes del mundo y cofres de mapa) ----------
  // null = la Key no tiene permiso (401/403); un fallo de red lanza (no es «no hiciste nada»).
  async function fetchAccountSet(kind, tok, signal) {
    var r = await fetch('https://api.guildwars2.com/v2/account/' + kind + '?access_token=' + encodeURIComponent(tok),
      { headers: { 'Accept': 'application/json' }, signal: signal });
    if (r.status === 401 || r.status === 403) return null;
    if (!r.ok) throw new Error('HTTP ' + r.status + ' /v2/account/' + kind);
    var arr = await r.json();
    return new Set(Array.isArray(arr) ? arr : []);
  }
  async function refreshAccountFlags(opts) {
    var tok = (opts && opts.token != null) ? opts.token : token();
    if (!tok) {
      flags.state = 'none'; flags.worldbosses = new Set(); flags.mapchests = new Set(); flags.lastTs = 0; flags.lastHuman = '—';
      return;
    }
    var seq = ++_flagsSeq;
    try {
      if (_flagsAbort) _flagsAbort.abort();
      _flagsAbort = typeof AbortController === 'function' ? new AbortController() : null;
      var signal = _flagsAbort ? _flagsAbort.signal : undefined;
      flags.state = 'loading'; renderFlags();
      var res = await Promise.all([fetchAccountSet('worldbosses', tok, signal), fetchAccountSet('mapchests', tok, signal)]);
      if (seq !== _flagsSeq) return;
      if (res[0] === null && res[1] === null) { flags.state = 'noperm'; flags.worldbosses = new Set(); flags.mapchests = new Set(); return; }
      flags.worldbosses = res[0] || new Set();
      flags.mapchests = res[1] || new Set();
      flags.lastTs = Date.now();
      flags.lastHuman = hhmm(new Date(flags.lastTs));
      flags.state = 'ok';
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      if (seq !== _flagsSeq) return;
      console.warn('[meta] hecho hoy', e);
      flags.state = 'error';
    }
  }

  // --------- Anomalía de Línea Ley (waypoint según el mapa activo) ----------
  // /v2/events retirado (503, 2026-09-29): waypoint fijo de meta.chat.
  var LEY_LINE_ENDPOINT_RETIRED = true;
  var _leyLineCache = { mapId: null, ts: 0 };
  async function fetchLeyLineActiveMap(eventIds) {
    if (!eventIds || !eventIds.length || LEY_LINE_ENDPOINT_RETIRED) return _leyLineCache.mapId;
    if (_leyLineCache.mapId && Date.now() - _leyLineCache.ts < 120000) return _leyLineCache.mapId;
    try {
      var r = await fetch('https://api.guildwars2.com/v2/events?ids=' + eventIds.join(','), { headers: { 'Accept': 'application/json' } });
      if (!r.ok) return _leyLineCache.mapId;
      var evs = await r.json();
      for (var i = 0; i < evs.length; i++) {
        if (evs[i] && (evs[i].state === 'Active' || evs[i].state === 'Warmup')) { _leyLineCache = { mapId: evs[i].map_id, ts: Date.now() }; break; }
      }
    } catch (_) {}
    return _leyLineCache.mapId;
  }
  function getWaypointForMapId(mapId, waypoints) {
    var names = { 25: 'Gendarran Fields', 28: 'Iron Marches', 34: 'Timberline Falls' };
    return (waypoints && names[mapId]) ? waypoints[names[mapId]] : null;
  }
  async function refreshLeyLines() {
    for (var i = 0; i < seed.length; i++) {
      var m = seed[i];
      if (m.api && Array.isArray(m.api.eventIds) && m.api.eventIds.length) {
        var mapId = await fetchLeyLineActiveMap(m.api.eventIds);
        var wp = mapId ? getWaypointForMapId(mapId, m.api.waypoints) : null;
        if (wp) wpOverride[m.id] = wp; else delete wpOverride[m.id];
      }
    }
  }

  // --------- Ítems de los drops (ícono y nombre en español) ----------
  var itemCache = new Map();
  async function batchItems(ids) {
    for (var i = 0; i < ids.length; i += 100) {
      try {
        var r = await fetch('https://api.guildwars2.com/v2/items?ids=' + ids.slice(i, i + 100).join(',') + '&lang=es', { headers: { 'Accept': 'application/json' } });
        if (!r.ok) continue;
        var arr = await r.json();
        (arr || []).forEach(function (it) { if (it && it.id != null) itemCache.set(it.id, it); });
      } catch (_) {}
    }
  }
  var INFUSION_WHITELIST = new Set([
    'echo of the dragonvoid', 'winter\'s heart infusion', 'frost legion infusion', 'queen bee infusion',
    'liquid aurillium infusion', 'chak infusion', 'festive confetti infusion', 'crystal infusion',
    'infusión de corazón del invierno', 'infusión de la legión de escarcha', 'infusión de la reina abeja',
    'infusión de aurilio líquido', 'infusión chak', 'infusión festiva de confeti', 'infusión de cristal'
  ]);
  function isInfusionMeta(meta) {
    var it = meta.highlightItemId ? itemCache.get(meta.highlightItemId) : null;
    if (it) {
      if (it.details && Array.isArray(it.details.infusion_upgrade_flags) && it.details.infusion_upgrade_flags.indexOf('Infusion') >= 0) return true;
      if (it.type === 'UpgradeComponent') return true;
    }
    var n = Array.isArray(meta._extItems) && meta._extItems.length ? String(meta._extItems[0].itemName || '').toLowerCase() : '';
    return n.indexOf('infusión') >= 0 || n.indexOf('infusion') >= 0 || INFUSION_WHITELIST.has(n);
  }

  // ── DIBUJO ──
  function iconTag(url, size, cls) {
    var u = String(url || '').trim();
    if (!/^https?:\/\//i.test(u)) return '';
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(u) + '" width="' + size + '" height="' + size + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
  }
  function expIcon(meta, size) {
    var k = expKeyOf(meta), f = EXP_ICON[k];
    if (f) return '<img class="mt-exi" src="' + ICON + 'expansions/' + esc(f) + '" width="' + size + '" height="' + size + '" alt="" loading="lazy">';
    return '<span class="mt-exi mt-exi--txt" aria-hidden="true">' + esc(String(meta.expansion || '?').charAt(0)) + '</span>';
  }
  function tint(meta) { return EXP_TINT[expKeyOf(meta)] || 'var(--tx-3)'; }
  function inText(mins) {
    if (mins == null) return '';
    var h = Math.floor(mins / 60), m = mins % 60;
    return h ? h + ' h' + (m ? ' ' + pad2(m) + ' min' : '') : m + ' min';
  }

  function stateChip(inst) {
    if (inst.state === 'active') return '<span class="mt-st mt-st--on"><i aria-hidden="true">●</i>En curso · termina en ' + inText(inst.mins) + '</span>';
    if (inst.state === 'soon') return '<span class="mt-st mt-st--soon"><i aria-hidden="true">◐</i>Empieza ' + hhmm(inst.start) + ' · en ' + inText(inst.mins) + '</span>';
    if (inst.state === 'later') return '<span class="mt-st"><i aria-hidden="true">○</i>Próxima ' + hhmm(inst.start) + ' · en ' + inText(inst.mins) + '</span>';
    return '<span class="mt-st"><i aria-hidden="true">○</i>Sin horario fijo</span>';
  }
  function doneChip(done, manual) {
    if (done === true) return '<span class="mt-dn mt-dn--ok" title="La API dice que hoy ya la hiciste">✓ Hecho hoy</span>';
    if (manual) return '<span class="mt-dn mt-dn--ok" title="Lo marcaste vos como hecho hoy">✓ Hecho (vos)</span>';
    if (done === false) return '<span class="mt-dn" title="La API dice que hoy todavía no la hiciste">Pendiente hoy</span>';
    return '';
  }

  // Drop destacado: delegado a js/meta-extra.js (BL-110 paso 2/5).
  function dropHTML(meta) { var ME = window.MetaExtra; return (ME && typeof ME.dropHTML === 'function') ? ME.dropHTML(meta) : ''; }
  function hintHTML(state) { var ME = window.MetaExtra; return (ME && typeof ME.hintHTML === 'function') ? ME.hintHTML(state) : ''; }

  // Vista previa: delegada a js/meta-extra.js (BL-110 paso 2/5).
  function previewOf(ext) { var ME = window.MetaExtra; return (ME && typeof ME.previewOf === 'function') ? ME.previewOf(ext) : { state: 'none', url: '' }; }

  function actionsHTML(meta, labeled) {
    var wp = wpOverride[meta.id] || meta.chat || '';
    var wiki = meta.wiki ? String(meta.wiki).replace('wiki.guildwars2.com', 'wiki-es.guildwars2.com') : '';
    var map = meta.map ? 'https://maps.gw2.io/#/?q=' + encodeURIComponent(meta.map) : '';
    function lbl(t) { return labeled ? '<span>' + t + '</span>' : '<span class="mt-sr">' + t + '</span>'; }
    var cls = 'mt-act' + (labeled ? '' : ' mt-act--ic');
    return '<div class="mt-acts">' +
      (wp ? '<button type="button" class="' + cls + '" data-mt-act="copy" data-copy="' + esc(wp) + '" title="Copiar waypoint ' + esc(wp) + '"><img src="' + ICON + '733330.png" alt="">' + lbl('Copiar waypoint') + '</button>' : '') +
      (map ? '<a class="' + cls + '" href="' + map + '" target="_blank" rel="noopener" title="Mapa: ' + esc(meta.map) + '"><img src="' + ICON + '1770688.png" alt="">' + lbl('Mapa') + '</a>' : '') +
      (wiki ? '<a class="' + cls + '" href="' + esc(wiki) + '" target="_blank" rel="noopener" title="Wiki"><img src="' + ICON + '1602819.png" alt="">' + lbl('Wiki') + '</a>' : '') +
      '<button type="button" class="' + cls + '" data-mt-act="share" title="Copiar para compartir"><img src="' + ICON + '3380750.png" alt="">' + lbl('Compartir') + '</button>' +
      '</div>';
  }

  function detailsHTML(r) {
    var m = r.meta, now = new Date();
    var all = startsWithin(m, now, 24);
    return '<div class="mt-more">' +
      (all.length ? '<div class="mt-lbl">Horarios de las próximas 24 h <small>(tu hora)</small></div><div class="mt-ws">' +
        all.map(function (d, i) { return '<span class="mt-w' + (i === 0 && r.inst.state !== 'active' ? ' mt-w--next' : '') + '">' + hhmm(d) + '</span>'; }).join('') + '</div>'
        : '<div class="mt-lbl">Sin horario fijo</div><div>Depende de los jugadores del mapa.</div>') +
      '<div class="mt-lbl">Dura</div><div>' + (m.durationMin || 15) + ' min · waypoint <code>' + esc(wpOverride[m.id] || m.chat || '—') + '</code></div>' +
      (isTracked(m) ? '' : '<div class="mt-lbl">Hecho hoy</div><div>La API de GW2 no informa esta meta: no la marco ni como hecha ni como pendiente.</div>') +
      '</div>';
  }

  // BL-110 paso 3/5: cardHTML + computeRows + renderNow/renderAgenda/renderPins/renderFilters
  // movidos a js/meta-extra.js; delegacion delgada (patron paso 2/5).
  function cardHTML(r, where) { var ME = window.MetaExtra; return (ME && typeof ME.cardHTML === 'function') ? ME.cardHTML(r, where) : ''; }
  function computeRows(now) { var ME = window.MetaExtra; return (ME && typeof ME.computeRows === 'function') ? ME.computeRows(now) : []; }
  function renderNow(now) { var ME = window.MetaExtra; if (ME && typeof ME.renderNow === 'function') ME.renderNow(now); }
  function renderAgenda(now) { var ME = window.MetaExtra; if (ME && typeof ME.renderAgenda === 'function') ME.renderAgenda(now); }
  function renderPins() { var ME = window.MetaExtra; if (ME && typeof ME.renderPins === 'function') ME.renderPins(); }
  function renderFilters() { var ME = window.MetaExtra; if (ME && typeof ME.renderFilters === 'function') ME.renderFilters(); }

  // BL-085: renderizado puro de un grupo por expansión (extraído de renderCatalog).
  function groupHTML(g) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.groupHTML === 'function') ? ME.groupHTML(g) : '';
  }

  // BL-098: fila de botones para marcar/desmarcar en bloque por tipo.
  function typeMarkAllHTML(input) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.typeMarkAllHTML === 'function') ? ME.typeMarkAllHTML(input) : '';
  }
  function markAllTypeHTML(input) { var ME = window.MetaExtra; return (ME && typeof ME.markAllTypeHTML === 'function') ? ME.markAllTypeHTML(input) : typeMarkAllHTML(input); }
  function typesMarkAllHTML(input) { var ME = window.MetaExtra; return (ME && typeof ME.typesMarkAllHTML === 'function') ? ME.typesMarkAllHTML(input) : typeMarkAllHTML(input); }
  function markAllByTypeHTML(input) { var ME = window.MetaExtra; return (ME && typeof ME.markAllByTypeHTML === 'function') ? ME.markAllByTypeHTML(input) : typeMarkAllHTML(input); }
  function renderTypeMarkAll() {
    var ME = window.MetaExtra;
    if (ME && typeof ME.renderTypeMarkAll === 'function') ME.renderTypeMarkAll();
  }

  function renderCatalog() { var ME = window.MetaExtra; if (ME && typeof ME.renderCatalog === 'function') ME.renderCatalog(); }
  function renderFlags() { var ME = window.MetaExtra; if (ME && typeof ME.renderFlags === 'function') ME.renderFlags(); }
  function renderMiniNext() { var ME = window.MetaExtra; if (ME && typeof ME.renderMiniNext === 'function') ME.renderMiniNext(); }

  // Redibuja todo sin perder el foco del teclado (el tick corre cada 30 s).
  function renderAll() {
    if (!root || !seed.length) return;
    var now = new Date();
    var a = document.activeElement, keep = null;
    if (a && a.closest && root.contains && root.contains(a)) {
      var card = a.closest('.mt-card');
      keep = { id: card ? card.getAttribute('data-id') : null, where: card ? card.getAttribute('data-where') : null,
        act: a.getAttribute('data-mt-act') || a.getAttribute('data-mt-go') || (a.hasAttribute('data-preview') ? 'preview' : null) };
    }
    var _me = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {};
    var pc = _me.popFor && _me.popFor.closest ? _me.popFor.closest('.mt-card') : null;
    var popAt = pc ? '.mt-card[data-id="' + pc.getAttribute('data-id') + '"][data-where="' + pc.getAttribute('data-where') + '"] [data-preview]' : null;
    rows = computeRows(now);
    renderFlags(); renderNow(now); renderAgenda(now); renderPins(); renderFilters(); renderCatalog(); renderMiniNext();
    // La vista previa abierta sigue a su tarjeta nueva (o se cierra).
    if (_me.pop) { var np = popAt ? $(popAt, root) : null; if (np) _me.popFor = np; else hidePreview(true); }
    if (keep && keep.id && keep.act) {
      var sel = '.mt-card[data-id="' + keep.id + '"][data-where="' + keep.where + '"] ' +
        (keep.act === 'preview' ? '[data-preview]' : '[data-mt-act="' + keep.act + '"]');
      try { var back = $(sel, root); if (back && back.focus) back.focus(); } catch (_) {}
    }
    try { document.dispatchEvent(new CustomEvent('gn:meta-rendered', { detail: { version: VERSION } })); } catch (_) {}
  }

  function renderSkeleton() {
    var box = $('#mtAll', root); if (!box) return;
    box.innerHTML = '<div class="skel-grid">' + Array.from({ length: 6 }).map(function () {
      return '<article class="skel-card skel-anim"><div class="skel-row w70"></div><div class="skel-row w30"></div><div class="skel-row"></div></article>';
    }).join('') + '</div>';
  }

  // ── INTERACCIÓN (un solo oyente por tipo, sobre la raíz) ──
  function copy(text, okMsg) {
    var done = function () { setStatus(okMsg, 'ok'); notify('success', okMsg, 1500); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { setStatus('No se pudo copiar: ' + text, 'error'); });
      else setStatus('Copiá a mano: ' + text, 'info');
    } catch (_) { setStatus('Copiá a mano: ' + text, 'info'); }
  }
  function rowOf(id) { for (var i = 0; i < rows.length; i++) if (rows[i].meta.id === id) return rows[i]; return null; }

  function togglePin(id) {
    var i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1);
    else {
      if (favs.length >= MAX_PINS) {
        var msg = 'Ya tenés ' + MAX_PINS + ' fijadas: quitá una para sumar otra.';
        setStatus(msg, 'error'); notify('warning', msg, 2400);
        return;
      }
      favs.push(id);
    }
    saveFavs(); renderAll();
  }

  function goTo(id) {
    var card = $('#mt-card-' + id, root);
    if (!card) {
      filters = { q: '', type: '', exp: '', when: 'all', hideDone: false, onlyDrop: false, onlyPreview: false, onlyPinned: false };
      var q = $('#mtQ', root); if (q) q.value = '';
      renderAll(); card = $('#mt-card-' + id, root);
    }
    if (!card) return;
    if (card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('mt-flash');
    card.setAttribute('tabindex', '-1');
    if (card.focus) card.focus();
    setTimeout(function () { card.classList.remove('mt-flash'); }, 1600);
  }

  // Vista previa de la infusión: delegada a js/meta-extra.js (BL-110 paso 2/5).
  function nameIn(target) { var ME = window.MetaExtra; return (ME && typeof ME.nameIn === 'function') ? ME.nameIn(target) : ''; }
  function noPreviewHTML(name) { var ME = window.MetaExtra; return (ME && typeof ME.noPreviewHTML === 'function') ? ME.noPreviewHTML(name) : ''; }
  function markMissing(target, url) { var ME = window.MetaExtra; if (ME && typeof ME.markMissing === 'function') ME.markMissing(target, url); }
  function showPreview(target, ev) { var ME = window.MetaExtra; if (ME && typeof ME.showPreview === 'function') ME.showPreview(target, ev); }
  function place(target, ev) { var ME = window.MetaExtra; if (ME && typeof ME.place === 'function') ME.place(target, ev); }
  function hidePreview(now) { var ME = window.MetaExtra; if (ME && typeof ME.hidePreview === 'function') ME.hidePreview(now); }

  function onClick(e) {
    var t = e.target, b;
    if (!t || !t.closest) return;
    if ((b = t.closest('[data-preview]'))) { var _me2 = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {}; if (_me2.popFor === b) hidePreview(true); else showPreview(b, null); return; }
    if ((b = t.closest('[data-mt-go]'))) { goTo(b.getAttribute('data-mt-go')); return; }
    if ((b = t.closest('[data-mt-type]'))) { filters.type = b.getAttribute('data-mt-type'); renderFilters(); renderCatalog(); return; }
    if ((b = t.closest('[data-mt-exp]'))) { filters.exp = b.getAttribute('data-mt-exp'); renderFilters(); renderCatalog(); return; }
    if ((b = t.closest('[data-mt-when]'))) { if (!b.disabled) { filters.when = b.getAttribute('data-mt-when'); renderFilters(); renderCatalog(); } return; }
    if ((b = t.closest('[data-mt-sw]'))) { var k = b.getAttribute('data-mt-sw'); filters[k] = !filters[k]; renderFilters(); renderCatalog(); return; }
    if ((b = t.closest('[data-mt-markall]'))) { markAllManual(b.getAttribute('data-mt-markall')); return; }
    if ((b = t.closest('[data-mt-markall-type]'))) { markAllManualType(b.getAttribute('data-mt-markall-type')); return; }
    if ((b = t.closest('[data-mt-copy-missing]'))) { copiarMetasFaltantes(); return; }
    if ((b = t.closest('[data-mt-act]'))) {
      var act = b.getAttribute('data-mt-act'), card = b.closest('.mt-card'), id = card && card.getAttribute('data-id');
      if (act === 'pin' && id) togglePin(id);
      else if (act === 'done' && id) toggleManualDone(id);
      else if (act === 'more' && id) { if (openIds.has(id)) openIds.delete(id); else openIds.add(id); renderAll(); }
      else if (act === 'copy') copy(b.getAttribute('data-copy') || '', 'Waypoint copiado: ' + (b.getAttribute('data-copy') || ''));
      else if (act === 'share' && id) {
        var r = rowOf(id); if (!r) return;
        var st = r.inst.state === 'active' ? 'en curso, termina en ' + inText(r.inst.mins)
          : (r.inst.start ? 'empieza a las ' + hhmm(r.inst.start) + ' (en ' + inText(r.inst.mins) + ')' : 'sin horario fijo');
        copy(r.meta.name + ' — ' + st + ' ' + (wpOverride[id] || r.meta.chat || ''), 'Copiado para compartir.');
      }
      else if (act === 'flags') window.Meta.refresh({ token: token(), nocache: true });
      else if (act === 'reset') {
        filters = { q: '', type: '', exp: '', when: 'all', hideDone: false, onlyDrop: false, onlyPreview: false, onlyPinned: false };
        var q = $('#mtQ', root); if (q) q.value = '';
        renderFilters(); renderCatalog();
      }
      return;
    }
    // Tocar la tarjeta (fuera de botones y enlaces) abre o cierra el detalle.
    var c = t.closest('.mt-card');
    if (c && c.getAttribute('data-where') !== 'now' && !t.closest('a') && !t.closest('button')) {
      var cid = c.getAttribute('data-id');
      if (openIds.has(cid)) openIds.delete(cid); else openIds.add(cid);
      renderAll();
    }
  }
  function onKey(e) {
    var t = e.target;
    var _me3 = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {};
    if (e.key === 'Escape' && _me3.pop) { hidePreview(true); return; }
    if ((e.key === 'Enter' || e.key === ' ') && t && t.hasAttribute && t.hasAttribute('data-preview')) {
      e.preventDefault(); if (_me3.popFor === t) hidePreview(true); else showPreview(t, null);
    }
  }
  function onOver(e) { var b = e.target && e.target.closest && e.target.closest('[data-preview]'); if (b) showPreview(b, e); }
  function onMove(e) { var _me = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {}; if (_me.pop && _me.popFor && e.target && e.target.closest && e.target.closest('[data-preview]') === _me.popFor) place(_me.popFor, e); }
  function onOut(e) {
    var _me = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {};
    var b = e.target && e.target.closest && e.target.closest('[data-preview]');
    if (b && b === _me.popFor && !(e.relatedTarget && b.contains && b.contains(e.relatedTarget))) hidePreview(false);
  }
  function onFocusOut(e) { var _me = (typeof window !== 'undefined' && window.MetaExtra) ? window.MetaExtra : {}; if (_me.popFor && e.target === _me.popFor) hidePreview(false); }
  function onInput(e) {
    if (!e.target || e.target.id !== 'mtQ') return;
    filters.q = e.target.value || '';
    clearTimeout(qT); qT = setTimeout(renderCatalog, 120);
  }
  function onChange(e) {
    var t = e && e.target;
    if (!t) return;
    if (t.id === 'mtSort') { sort = t.value || 'default'; persistSort(); renderCatalog(); return; }
  }

  // ── ESTRUCTURA Y ESTILOS ──
  function injectCSS() { var ME = window.MetaExtra; if (ME && typeof ME.injectCSS === 'function') ME.injectCSS(); }

  function legacyCopyText(text) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.legacyCopyText === 'function') ? ME.legacyCopyText(text) : false;
  }
  function copiarTextoPortapapeles(text) {
    var ME = window.MetaExtra;
    return (ME && typeof ME.copiarTextoPortapapeles === 'function') ? ME.copiarTextoPortapapeles(text) : Promise.resolve(false);
  }
  function copiarMetasFaltantes() {
    var texto = missingMetasText(seed, filters);
    copiarTextoPortapapeles(texto).then(function (ok) {
      var t = (typeof window !== 'undefined' && typeof window.toast === 'function') ? window.toast : null;
      if (t) t(ok ? 'success' : 'warn', ok ? 'Lista de metas que te faltan copiada.' : 'No pude copiar: seleccioná las metas a mano.', { ttl: 1800 });
    });
  }

  function shellHTML() {
    var ME = window.MetaExtra;
    return (ME && typeof ME.shellHTML === 'function') ? ME.shellHTML() : '';
  }

  function ensureShell() {
    if (root) return root;
    if (!el.panel) return null;
    var body = $('.panel__body', el.panel) || el.panel;
    injectCSS();
    el.panel.classList.add('mt-on');
    root = document.createElement('div');
    root.id = 'mtRoot';
    root.className = 'mt';
    root.innerHTML = shellHTML();
    body.appendChild(root);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange);
    root.addEventListener('mouseover', onOver);
    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseout', onOut);
    root.addEventListener('focusout', onFocusOut);
    if (document.body && document.body.removeAttribute) document.body.removeAttribute('data-meta-compact');
    return root;
  }

  // ── CICLO DE VIDA ──
  function visible() { return !!(el.panel && !el.panel.hasAttribute('hidden') && !document.hidden); }
  function tick() { if (visible()) renderAll(); }
  function scheduleMidnight() {
    clearTimeout(midnightT);
    var delta = +nextResetUTC() - Date.now();
    if (delta > 0 && delta < 36 * 3600000) {
      midnightT = setTimeout(async function () {
        await window.Meta.refresh({ token: token(), nocache: true });
        scheduleMidnight();
      }, delta + 1200);
    }
  }

  async function loadItems() {
    var ids = seed.map(function (m) { return m.highlightItemId; }).filter(function (id, i, a) { return id && a.indexOf(id) === i && !itemCache.has(id); });
    if (ids.length) { await batchItems(ids); renderAll(); }
  }

  async function initOnce() {
    loadSort();
    if (!ensureShell()) return;
    try {
      setStatus('Cargando Metas y Eventos…');
      renderSkeleton();
      loadFavs();
      await loadSeed();
      window._metaSeed = seed;
      renderAll();
      await refreshAccountFlags({ token: token() });
      await refreshLeyLines();
      renderAll();
      setStatus('Listo.', 'ok');
      loadItems();
      clearInterval(tickT); tickT = setInterval(tick, TICK_MS);
      scheduleMidnight();
    } catch (e) {
      console.error(e);
      var isFileProtocol = false;
      try { isFileProtocol = (typeof location !== 'undefined' && !!location && location.protocol === 'file:'); } catch (_) {}
      if (!isFileProtocol) {
        try { isFileProtocol = !!(window && window.location && window.location.protocol === 'file:'); } catch (_) {}
      }
      var msg = isFileProtocol
        ? 'Metas no carga abriendo el archivo directo (file://). Abrilo desde el sitio o con un servidor local (http://).'
        : 'No se pudo cargar Metas y Eventos.';
      setStatus(msg, 'error');
      notify('error', msg, 2400);
    }
  }

  // ── API PÚBLICA ──
  window.Meta = window.Meta || {};
  window.Meta.version = VERSION;
  window.Meta._expansionOptions = expansionOptions;
  window.Meta.refresh = async function metaRefresh(opts) {
    opts = opts || {};
    try {
      await refreshAccountFlags({ token: opts.token != null ? opts.token : token() });
      renderAll();
      if (flags.state === 'ok') setStatus('Listo.', 'ok');
      else if (flags.state === 'error') setStatus('No se pudo leer qué hiciste hoy.', 'error');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      console.warn('[Meta.refresh] error', e);
    }
  };
  window.Meta.toggleManualDone = toggleManualDone;
  window.Meta.markDone = toggleManualDone;
  window.Meta.markAllManual = markAllManual;
  window.Meta.markAllManualType = markAllManualType;
  window.Meta.markAllManualByType = markAllManualByType;
  // Estado para la cabecera y mis mensajes (MET-2): datos, sin HTML.
  window.Meta.snapshot = function () {
    var now = new Date();
    return {
      now: now,
      resetAt: nextResetUTC(now),
      flags: { state: flags.state, lastHuman: flags.lastHuman },
      pins: favs.slice(),
      rows: rows.map(function (r) {
        return { id: r.meta.id, name: r.meta.name, type: r.meta.type, expansion: r.meta.expansion, chat: wpOverride[r.meta.id] || r.meta.chat,
          state: r.inst.state, mins: r.inst.mins, start: r.inst.start, end: r.inst.end, tracked: isTracked(r.meta), done: r.done, pinned: r.pin };
      })
    };
  };
  window.Meta._ctx = {
    get seed() { return seed; },
    get rows() { return rows; },
    get filters() { return filters; },
    get root() { return root; },
    get flags() { return flags; },
    renderAll: renderAll,
    currentSeed: currentSeed,
    EXP_ORDER: EXP_ORDER,
    EXP_NAME: EXP_NAME,
    EXP_ICON: EXP_ICON,
    EXP_TINT: EXP_TINT,
    TYPE_ONE: TYPE_ONE,
    TYPE_MANY: TYPE_MANY,
    expName: expName,
    typeOne: typeOne,
    typeMany: typeMany,
    fold: fold,
    esc: esc,
    tint: tint,
    stateChip: stateChip,
    doneChip: doneChip,
    expIcon: expIcon,
    actionsHTML: actionsHTML,
    detailsHTML: detailsHTML,
    hhmm: hhmm,
    inText: inText,
    cardHTML: cardHTML,
    ICON: ICON,
    expKeyOf: expKeyOf,
    pad2: pad2,
    hasPreview: hasPreview,
    hasDrop: hasDrop,
    itemCache: itemCache,
    iconTag: iconTag,
    isInfusionMeta: isInfusionMeta,
    isTracked: isTracked,
    instanceAt: instanceAt,
    agendaOf: agendaOf,
    doneOf: doneOf,
    matches: matches,
    groupByExp: groupByExp,
    expCounts: expCounts,
    typeCounts: typeCounts,
    byTime: byTime,
    $: $,
    $$: $$,
    notify: notify,
    setStatus: setStatus,
    el: el,
    LS_FAVS: LS_FAVS,
    Storage: (typeof Storage !== 'undefined' ? Storage : null),
    get sort() { return sort; },
    get favs() { return favs; },
    get openIds() { return openIds; },
    SOON_MIN: SOON_MIN,
    AGENDA_H: AGENDA_H,
    MAX_PINS: MAX_PINS
  };
  window.Meta._pure = {
    instanceAt: instanceAt, startsWithin: startsWithin, agendaOf: agendaOf, matches: matches, typeCounts: typeCounts,
    expCounts: expCounts, groupByExp: groupByExp, groupHTML: groupHTML, isTracked: isTracked, doneOf: doneOf, hasDrop: hasDrop, hasPreview: hasPreview, fold: fold,
    nextResetUTC: nextResetUTC, typeOne: typeOne, expName: expName,
    utcDayKey: utcDayKey, dayKey: utcDayKey, manualDoneKey: manualDoneKey, manualDoneOf: readManualDone, isManualDone: readManualDone, manualDone: readManualDone, readManualDone: readManualDone,
    missingMetasText: missingMetasText,
    sortMetas: sortMetas, sortRows: sortRows, sortBy: sortBy, orderMetas: orderMetas, metaSort: metaSort,
    sortList: sortList, sortAll: sortAll, sortCatalog: sortCatalog, sortMetasList: sortMetasList,
    metasSort: metasSort, sortItems: sortItems, sortMeta: sortMeta,
    markAllManualType: markAllManualType, markAllManualByType: markAllManualByType,
    typeMarkAllHTML: typeMarkAllHTML, markAllTypeHTML: markAllTypeHTML, typesMarkAllHTML: typesMarkAllHTML, markAllByTypeHTML: markAllByTypeHTML
  };
  window.Meta._view = { dropHTML: dropHTML, previewOf: previewOf, showPreview: showPreview, hidePreview: hidePreview, badPreviews: (window.MetaExtra && window.MetaExtra.badPreviews) ? window.MetaExtra.badPreviews : new Set(), toggleManualDone: toggleManualDone, markAllManual: markAllManual, markAllManualType: markAllManualType, markAllManualByType: markAllManualByType };
  window.Meta._debug = function () { return { inited: inited, flags: flags.state, rows: rows.length, open: Array.from(openIds), filters: Object.assign({}, filters) }; };
  window._metaFlags = flags;

  // ---------- Eventos del shell ----------
  document.addEventListener('gn:tabchange', function (ev) {
    if (!ev || !ev.detail || ev.detail.view !== 'meta') return;
    if (!inited) { inited = true; initOnce(); } else renderAll();
  });
  document.addEventListener('visibilitychange', function () { if (inited) tick(); });

  if (el.refreshFlagsBtn) el.refreshFlagsBtn.addEventListener('click', function () { window.Meta.refresh({ token: token(), nocache: true }); });

  // Auto-refresh al cambiar de API Key (app.js emite gn:meta-refresh).
  (function () {
    var FLAG = '__gn_meta_autorefresh_wired__';
    if (window[FLAG]) return;
    window[FLAG] = true;
    document.addEventListener('gn:meta-refresh', function (ev) {
      try {
        var tok = (ev && ev.detail && ev.detail.token) || token();
        window.Meta.refresh({ token: tok, nocache: true });
      } catch (e) { console.warn('[Meta] auto-refresh error:', e); }
    });
  })();
})();
