/*!
 * js/meta-extra.js — Metas y Eventos · código extraído de meta.js (BL-108 paso 2/5)
 * Versión: 1.1.0 (2026-12-01)
 * Funciones movidas desde meta.js para volver al presupuesto de 65.046 B.
 * Lee los internos de meta.js vía window.Meta._ctx.
 */
(function () {
  'use strict';

  // BL-110 paso 2/5: vista previa de la infusión (mouse, foco o toque) movida desde meta.js.
  var pop = null, popFor = null, hideT = null;
  var badPreviews = new Set();

  function C() { return (window.Meta && window.Meta._ctx) ? window.Meta._ctx : {}; }

  var pad2 = function (n) { var c = C(); return (c.pad2 ? c.pad2(n) : String(n).padStart(2, '0')); };

  // ── BL-072: marca manual «Hecho» por meta, por día UTC ──
  function utcDayKey(now) {
    var c = C();
    var p2 = c.pad2 || function (n) { return String(n).padStart(2, '0'); };
    var d = new Date(now == null ? Date.now() : now);
    return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate());
  }
  function manualDoneKey(id) { return 'gn:meta:done:' + String(id == null ? '' : id); }
  function readManualDone(id, now) {
    try {
      var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
      var c = C();
      if (c.Storage) S = c.Storage;
      var key = manualDoneKey(id);
      var v = (S && typeof S.get === 'function') ? S.get(key) : null;
      if (v == null) return false;
      var today = utcDayKey(now == null ? Date.now() : now);
      if (typeof v === 'boolean') return v;
      if (typeof v === 'number') return v === 1;
      if (typeof v === 'string') {
        if (v === 'true' || v === '1') return true;
        return v === today;
      }
      if (typeof v === 'object') {
        if (v.day != null) return String(v.day) === today;
        if (v.date != null) return String(v.date) === today;
        if (v.done != null) return !!v.done;
      }
      return false;
    } catch (_) { return false; }
  }
  function toggleManualDone(id) {
    var key = manualDoneKey(id);
    var now = new Date();
    var c = C();
    var renderAll = c.renderAll;
    try {
      var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
      if (c.Storage) S = c.Storage;
      if (readManualDone(id, now)) {
        if (S && typeof S.remove === 'function') S.remove(key);
        else if (S && typeof S.set === 'function') S.set(key, null);
      } else {
        if (S && typeof S.set === 'function') S.set(key, utcDayKey(now));
      }
    } catch (_) {}
    if (typeof renderAll === 'function') renderAll();
  }

  // BL-085: marcar/desmarcar en bloque las metas de una expansión (marcas manuales).
  function currentSeed() {
    var c = C();
    if (typeof c.currentSeed === 'function') return c.currentSeed();
    try { if (typeof window !== 'undefined' && Array.isArray(window.__META_SEED__)) return window.__META_SEED__; } catch (_) {}
    return (c.seed || []);
  }
  function markAllManual(exp) {
    var c = C();
    var renderAll = c.renderAll;
    var metas = currentSeed().filter(function (m) { return m && m.expansion === exp; });
    if (!metas.length) return;
    var now = new Date();
    var pending = metas.filter(function (m) { return !readManualDone(m.id, now); });
    var marked = metas.filter(function (m) { return readManualDone(m.id, now); });
    var add;
    if (pending.length > 0) add = true;
    else if (marked.length > 0) add = false;
    else return;
    var target = add ? pending : marked;
    var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
    if (c.Storage) S = c.Storage;
    if (!S) return;
    target.forEach(function (m) {
      var key = manualDoneKey(m.id);
      try {
        if (add) {
          if (typeof S.set === 'function') S.set(key, utcDayKey(now));
        } else {
          if (typeof S.remove === 'function') S.remove(key);
          else if (typeof S.set === 'function') S.set(key, null);
        }
      } catch (_) {}
    });
    if (typeof renderAll === 'function') renderAll();
  }

  // BL-098: marcar/desmarcar en bloque las metas de un tipo (marcas manuales).
  function markAllManualType(type) {
    var c = C();
    var renderAll = c.renderAll;
    var metas = currentSeed().filter(function (m) { return m && m.type === type; });
    if (!metas.length) return;
    var now = new Date();
    var pending = metas.filter(function (m) { return !readManualDone(m.id, now); });
    var marked = metas.filter(function (m) { return readManualDone(m.id, now); });
    var add;
    if (pending.length > 0) add = true;
    else if (marked.length > 0) add = false;
    else return;
    var target = add ? pending : marked;
    var S = (typeof Storage !== 'undefined' && Storage) ? Storage : null;
    if (c.Storage) S = c.Storage;
    if (!S) return;
    target.forEach(function (m) {
      var key = manualDoneKey(m.id);
      try {
        if (add) {
          if (typeof S.set === 'function') S.set(key, utcDayKey(now));
        } else {
          if (typeof S.remove === 'function') S.remove(key);
          else if (typeof S.set === 'function') S.set(key, null);
        }
      } catch (_) {}
    });
    if (typeof renderAll === 'function') renderAll();
  }
  function markAllManualByType(type) { return markAllManualType(type); }

  // BL-103: ordenar las filas visibles por criterio
  function sortMetas(rows, sort) {
    var c = C();
    var EXP_ORDER = c.EXP_ORDER || [];
    var typeOne = c.typeOne || function (t) { return t || ''; };
    var list = Array.isArray(rows) ? rows.slice() : [];
    var s = (sort == null || sort === '') ? 'default' : String(sort);
    function metaOf(x) { return (x && x.meta) ? x.meta : x; }
    function nameOf(x) {
      var m = metaOf(x);
      return m && m.name != null ? m.name : (x && x.name != null ? x.name : '');
    }
    function cmpName(a, b) {
      return String(nameOf(a)).localeCompare(String(nameOf(b)), 'es');
    }
    if (s === 'default') return list;
    if (s === 'name' || s === 'nombre') {
      list.sort(cmpName);
      return list;
    }
    if (s === 'exp' || s === 'expansion' || s === 'expansión' || s === 'expansion') {
      list.sort(function (a, b) {
        var am = metaOf(a), bm = metaOf(b);
        var ra = EXP_ORDER.indexOf(am && am.expansion); if (ra < 0) ra = EXP_ORDER.length;
        var rb = EXP_ORDER.indexOf(bm && bm.expansion); if (rb < 0) rb = EXP_ORDER.length;
        if (ra !== rb) return ra - rb;
        return cmpName(a, b);
      });
      return list;
    }
    if (s === 'type' || s === 'tipo') {
      list.sort(function (a, b) {
        var am = metaOf(a), bm = metaOf(b);
        var la = typeOne(am && am.type);
        var lb = typeOne(bm && bm.type);
        var cc = String(la).localeCompare(String(lb), 'es');
        if (cc) return cc;
        return cmpName(a, b);
      });
      return list;
    }
    return list;
  }
  var sortRows = sortMetas, sortBy = sortMetas, orderMetas = sortMetas, metaSort = sortMetas,
      sortList = sortMetas, sortAll = sortMetas, sortCatalog = sortMetas, sortMetasList = sortMetas,
      metasSort = sortMetas, sortItems = sortMetas, sortMeta = sortMetas;

  // BL-090: arma el texto a copiar con las metas pendientes
  function missingMetasText(seed, filters) {
    var c = C();
    var fold = c.fold || function (s) { return String(s || '').toLowerCase(); };
    var typeOne = c.typeOne || function (t) { return t || ''; };
    var EXP_ORDER = c.EXP_ORDER || [];
    var expName = c.expName || function (v) { return v || ''; };
    seed = Array.isArray(seed) ? seed : [];
    filters = filters || {};
    var q = filters.q ? fold(String(filters.q)).trim() : '';
    function isRow(x) { return !!(x && x.meta); }
    function metaOf(x) { return isRow(x) ? x.meta : x; }
    function manualDoneOf(x, m) {
      if (isRow(x)) {
        if (x.manualDone === true || x.markedDone === true || x.doneManual === true) return true;
        if (x.manualDone === false) return false;
      }
      try { return !!readManualDone(m.id, new Date()); } catch (_) { return false; }
    }
    function apiDoneOf(x) {
      return isRow(x) ? (x.done === true) : false;
    }
    function completed(x, m) {
      if (manualDoneOf(x, m)) return true;
      if (apiDoneOf(x)) return true;
      return false;
    }
    var pending = seed.filter(function (x) {
      var m = metaOf(x);
      if (!m || !m.name) return false;
      if (filters.exp && m.expansion !== filters.exp) return false;
      if (filters.type && m.type !== filters.type) return false;
      if (q && fold(String(m.name || '') + ' ' + String(m.map || '') + ' ' + typeOne(m.type)).indexOf(q) < 0) return false;
      if (completed(x, m)) return false;
      if (filters.when === 'pending' && apiDoneOf(x)) return false;
      if (filters.hideDone && completed(x, m)) return false;
      return true;
    });
    var groups = {};
    pending.forEach(function (x) {
      var m = metaOf(x);
      var key = (m.expansion == null ? '' : String(m.expansion));
      if (!groups[key]) groups[key] = [];
      groups[key].push(m);
    });
    var exps = Object.keys(groups).sort(function (a, b) {
      var ra = EXP_ORDER.indexOf(a); if (ra < 0) ra = EXP_ORDER.length;
      var rb = EXP_ORDER.indexOf(b); if (rb < 0) rb = EXP_ORDER.length;
      return ra - rb || String(a).localeCompare(String(b));
    });
    var out = [];
    exps.forEach(function (exp) {
      var metasG = groups[exp];
      if (!metasG || !metasG.length) return;
      out.push(expName(exp));
      metasG.forEach(function (m) { out.push('- ' + m.name); });
      out.push('');
    });
    while (out.length && out[out.length - 1] === '') out.pop();
    return out.join('\n');
  }

  // BL-085: renderizado puro de un grupo por expansión
  function groupHTML(g) {
    var c = C();
    var esc = c.esc || function (s) { return String(s == null ? '' : s); };
    var ICON = c.ICON || 'assets/icons/';
    var EXP_ICON = c.EXP_ICON || {};
    var expKeyOf = c.expKeyOf || function () { return ''; };
    var tint = c.tint || function () { return ''; };
    var cardHTML = c.cardHTML || function () { return ''; };
    g = g || {};
    var rowsG = Array.isArray(g.rows) ? g.rows : [];
    var head = g.exp
      ? '<img src="' + ICON + 'expansions/' + esc(EXP_ICON[expKeyOf({ expansion: g.exp })] || 'core.png') + '" alt="" width="22" height="22">'
      : '';
    var pending = rowsG.filter(function (r) { return !(r && r.manualDone); });
    var marked = rowsG.filter(function (r) { return !!(r && r.manualDone); });
    var showMarkAll = !!g.exp && (pending.length > 0 || marked.length > 0);
    var markLabel = pending.length > 0 ? 'Marcar todas' : 'Deshacer todas';
    var btn = showMarkAll ? '<button type="button" class="mt-act mt-act--ic" data-mt-markall="' + esc(g.exp) + '">' + esc(markLabel) + '</button>' : '';
    return '<section class="mt-grp"><div class="mt-grph" style="--mt-x:' + (g.exp ? tint({ expansion: g.exp }) : 'var(--bd-2)') + '">' + head +
      '<h4>' + esc(g.label) + '</h4><span class="mt-cnt">' + rowsG.length + '</span><span class="mt-line"></span>' + btn + '</div>' +
      (g.exp ? '' : '<p class="mt-hint">Los templos de Orr dependen de los jugadores del mapa: no tienen hora.</p>') +
      '<div class="mt-grid">' + rowsG.map(function (r) { return cardHTML(r, 'grid'); }).join('') + '</div></section>';
  }

  // BL-098: fila de botones para marcar/desmarcar en bloque por tipo.
  function typeMarkAllHTML(input) {
    var c = C();
    var currentSeed = (typeof c.currentSeed === 'function') ? c.currentSeed : function () { return c.seed || []; };
    var typeMany = c.typeMany || function (t) { return t || ''; };
    var readMD = readManualDone;
    var items = Array.isArray(input) ? input : (input == null ? currentSeed() : [input]);
    var seen = {};
    var types = [];
    items.forEach(function (it) {
      var m = (it && it.meta) ? it.meta : it;
      var t = m && m.type;
      if (t && !seen[t]) { seen[t] = true; types.push(t); }
    });
    if (!types.length) {
      currentSeed().forEach(function (m) {
        var t = m && m.type;
        if (t && !seen[t]) { seen[t] = true; types.push(t); }
      });
    }
    var counts = {};
    currentSeed().forEach(function (m) { if (m && m.type) counts[m.type] = (counts[m.type] || 0) + 1; });
    types.sort(function (a, b) { return (counts[b] || 0) - (counts[a] || 0) || String(typeMany(a)).localeCompare(String(typeMany(b)), 'es'); });
    return types.map(function (t) {
      var ms = currentSeed().filter(function (m) { return m && m.type === t; });
      if (!ms.length) {
        ms = items.map(function (it) { return (it && it.meta) ? it.meta : it; }).filter(function (m) { return m && m.type === t; });
      }
      if (!ms.length) return '';
      var now = new Date();
      var pending = ms.filter(function (m) { return !readMD(m.id, now); });
      var marked = ms.filter(function (m) { return readMD(m.id, now); });
      if (pending.length === 0 && marked.length === 0) return '';
      var markLabel = pending.length > 0 ? 'Marcar todas' : 'Deshacer todas';
      return '<button type="button" class="mt-act mt-act--ic" data-mt-markall-type="' + (c.esc || function (s){return String(s==null?'':s);})(t) + '">' + (c.esc || function (s){return String(s==null?'':s);})(markLabel) + ' ' + (c.esc || function (s){return String(s==null?'':s);})(typeMany(t)) + '</button>';
    }).filter(Boolean).join('');
  }
  function markAllTypeHTML(input) { return typeMarkAllHTML(input); }
  function typesMarkAllHTML(input) { return typeMarkAllHTML(input); }
  function markAllByTypeHTML(input) { return typeMarkAllHTML(input); }
  function renderTypeMarkAll() {
    var c = C();
    var $ = c.$ || function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var typeMarkAllHTMLFn = typeMarkAllHTML;
    var currentSeedFn = (typeof c.currentSeed === 'function') ? c.currentSeed : function () { return c.seed || []; };
    var box = $( (root ? '#mtTypeMarkAll' : '#mtTypeMarkAll'), root || undefined);
    // fallback selector
    if (!box) { try { box = document.querySelector('#mtTypeMarkAll'); } catch (_) {} }
    if (!box) return;
    box.innerHTML = typeMarkAllHTMLFn(currentSeedFn());
  }

  // BL-108 paso 3: contadores extraídos de renderCatalog/renderFlags.
  function manualDoneCount(rows) {
    rows = Array.isArray(rows) ? rows : [];
    return rows.filter(function (r) { return !!(r && r.manualDone); }).length;
  }
  function manualTotal(seed) {
    seed = Array.isArray(seed) ? seed : [];
    var now = new Date();
    return seed.filter(function (m) { return readManualDone(m.id, now); }).length;
  }


  function legacyCopyText(text) {
    var d = (typeof document !== 'undefined') ? document : null;
    if (!d || !d.createElement) return false;
    var t = d.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-9999px;top:0';
    if (d.body && d.body.appendChild) d.body.appendChild(t); else return false;
    t.select();
    var ok = false;
    try { ok = d.execCommand('copy'); } catch (_) {}
    if (d.body && d.body.removeChild) try { d.body.removeChild(t); } catch (_) {}
    return ok;
  }
  function copiarTextoPortapapeles(text) {
    var Show = (typeof window !== 'undefined') ? window.GNBldShow : null;
    if (Show && typeof Show.copy === 'function') return Show.copy(text);
    var nav = (typeof window !== 'undefined') ? window.navigator : null;
    if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
      return nav.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopyText(text); });
    }
    return Promise.resolve(legacyCopyText(text));
  }

  // BL-108 paso 3: shellHTML movido desde meta.js.
  function shellHTML() {
    var c = C();
    var sort = (c.sort != null) ? c.sort : '';
    var SOON_MIN = (c.SOON_MIN != null) ? c.SOON_MIN : 20;
    var AGENDA_H = (c.AGENDA_H != null) ? c.AGENDA_H : 3;
    var escFn = c.esc || function (s) { return String(s == null ? '' : s); };
    function when(v, label) { return '<button type="button" data-mt-when="' + v + '" aria-pressed="false">' + label + '</button>'; }
    function sw(k, label) { return '<button type="button" class="mt-sw" role="switch" data-mt-sw="' + k + '" aria-checked="false"><i aria-hidden="true"></i>' + label + '</button>'; }
    return '<div id="mtFlags" class="mt-flags" aria-live="polite"></div>' +
      '<div id="mtVoice" class="mt-voice"></div>' +
      '<section class="mt-sec" aria-labelledby="mtNowT"><div class="mt-h"><h3 id="mtNowT">Ahora</h3><span class="mt-hint">En curso y lo que empieza en los próximos ' + SOON_MIN + ' minutos</span></div><div id="mtNow" class="mt-now"></div></section>' +
      '<section class="mt-sec" aria-labelledby="mtAgT"><div class="mt-h"><h3 id="mtAgT">Próximas ' + AGENDA_H + ' horas</h3><span class="mt-hint">Tu hora local · ✓ hecho hoy · ★ fijada · tocá una para ir a su tarjeta</span></div><div id="mtAgenda" class="mt-agenda"></div></section>' +
      '<section class="mt-sec" aria-labelledby="mtPinT"><div class="mt-h"><h3 id="mtPinT">Fijadas</h3><span id="mtPinsN" class="mt-hint"></span></div><div id="mtPins" class="mt-grid"></div></section>' +
      '<section class="mt-sec mt-sec--all" aria-labelledby="mtAllT"><div class="mt-h"><h3 id="mtAllT">Todas las metas</h3><span class="mt-hint">Por expansión, en orden de salida; dentro de cada una, lo más cercano primero</span></div>' +
        '<div class="mt-tools"><label class="mt-search"><span aria-hidden="true">🔍</span><input id="mtQ" type="search" placeholder="Buscar meta, jefe o mapa…" aria-label="Buscar meta, jefe o mapa" autocomplete="off"></label>' +
        '<div class="mt-seg" role="group" aria-label="Mostrar">' + when('all', 'Todas') + when('hour', 'Próxima hora') + when('pending', 'Pendientes hoy') + '</div>' +
        '<label class="mt-sort"><span class="mt-sr">Ordenar por</span><select id="mtSort">' +
        [['default', 'Por defecto'], ['name', 'Nombre'], ['exp', 'Expansión'], ['type', 'Tipo']].map(function (o) {
          return '<option value="' + o[0] + '"' + (sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select></label></div>' +
        '<div id="mtTypes" class="mt-chips" role="group" aria-label="Tipo"></div>' +
        '<div id="mtExps" class="mt-chips" role="group" aria-label="Expansión"></div>' +
        '<div class="mt-tools">' + sw('hideDone', 'Ocultar las hechas hoy') + sw('onlyDrop', 'Solo con infusión o drop') + sw('onlyPreview', 'Solo con vista previa') + sw('onlyPinned', 'Solo fijadas') + '</div>' +
        '<div class="mt-tools"><button type="button" class="mt-act" data-mt-copy-missing="1">Copiar las que me faltan</button></div>' +
        '<div id="mtTypeMarkAll" class="mt-tools" aria-label="Marcar por tipo"></div>' +
        '<div id="mtCount" class="mt-count" aria-live="polite"></div><div id="mtAll"></div>' +
      '</section>';
  }

  // ── BL-110 paso 2/5: helpers puros de render de la vista previa ──
  function escV(v) { var c = C(); return (c.esc ? c.esc(v) : (v == null ? '' : String(v))); }

  function nameIn(target) { var n = target && target.querySelector && target.querySelector('.mt-dname'); return n ? n.textContent : ''; }
  function hintHTML(state) {
    if (state === 'ok') return '<span class="mt-dhint">Vista previa</span>';
    if (state === 'missing') return '<span class="mt-dhint mt-dhint--none">Sin vista previa</span>';
    return '';
  }
  function previewOf(ext) {
    var url = ext && ext.preview ? String(ext.preview) : '';
    if (ext && ext.previewMissing) return { state: 'missing', url: '' };
    if (!url) return { state: 'none', url: '' };
    return badPreviews.has(url) ? { state: 'missing', url: '' } : { state: 'ok', url: url };
  }
  function noPreviewHTML(name) {
    return '<div class="mt-pvx"><i class="mt-pvx-ic" aria-hidden="true">◇</i><div>' +
      '<b>Sin vista previa</b>' + (name ? '<span>' + escV(name) + '</span>' : '') +
      '<small>Todavía no tengo su animación.</small></div></div>';
  }
  function dropHTML(meta) {
    var c = C();
    var hasDrop = c.hasDrop || function () { return false; };
    var isInfusionMeta = c.isInfusionMeta || function () { return false; };
    var itemCache = c.itemCache || new Map();
    var ICON = c.ICON || 'assets/icons/';
    var iconTag = c.iconTag || function () { return ''; };
    var escFn = c.esc || function (v) { return (v == null ? '' : String(v)); };
    if (!hasDrop(meta)) return '';
    var ext = Array.isArray(meta._extItems) ? meta._extItems[0] : null;
    var item = meta.highlightItemId ? itemCache.get(meta.highlightItemId) : null;
    var extName = ext && ext.itemName && ext.itemName !== '—' ? ext.itemName : '';
    var name = (item && item.name) || extName || (meta.highlightItemId ? 'cargando…' : '—');
    var inf = isInfusionMeta(meta);
    var pv = previewOf(ext);
    var tip = (meta._extItems || []).filter(function (x) { return x && x.itemName && x.itemName !== '—'; })
      .map(function (x) { return x.itemName + (x.wiki ? ' — ' + x.wiki : ''); }).join('\n') || name;
    var attrs = pv.state === 'none' ? '' : ' data-preview="' + escFn(pv.url) + '" data-pv="' + pv.state + '" tabindex="0" role="button" aria-label="' +
      (pv.state === 'ok' ? 'Ver vista previa de ' : 'Sin vista previa de ') + escFn(name) + '"';
    return '<div class="mt-drop' + (pv.state === 'ok' ? ' mt-drop--prev' : pv.state === 'missing' ? ' mt-drop--nopv' : '') + '"' + attrs + ' title="' + escFn(tip) + '">' +
      '<span class="mt-dtag mt-dtag--' + (inf ? 'inf' : 'drop') + '">' + (inf ? 'Infusión' : 'Drop') + '</span>' +
      (item && item.icon ? iconTag(item.icon, 24, 'mt-dico') : '') +
      (pv.state === 'ok' ? '<img class="mt-dthumb" src="' + escFn(pv.url) + '" alt="" loading="lazy">' : '') +
      '<span class="mt-dname">' + escFn(name) + '</span>' + hintHTML(pv.state) + '</div>';
  }
  function markMissing(target, url) {
    var c = C();
    var root = c.root;
    var scope = root || (typeof document !== 'undefined' ? document : null);
    if (url) badPreviews.add(url);
    var list = [];
    try {
      if (scope && typeof scope.querySelectorAll === 'function') list = Array.prototype.slice.call(scope.querySelectorAll('[data-preview]'));
    } catch (_) { list = []; }
    list.forEach(function (b) {
      if (b !== target && b.getAttribute('data-preview') !== url) return;
      b.setAttribute('data-pv', 'missing');
      b.setAttribute('aria-label', 'Sin vista previa de ' + nameIn(b));
      if (b.classList) { b.classList.remove('mt-drop--prev'); b.classList.add('mt-drop--nopv'); }
      var h = (typeof b.querySelector === 'function') ? b.querySelector('.mt-dhint') : null;
      if (h) { h.textContent = 'Sin vista previa'; if (h.classList) h.classList.add('mt-dhint--none'); }
    });
  }
  function showPreview(target, ev) {
    var c = C();
    var clearTimeoutFn = (typeof clearTimeout === 'function') ? clearTimeout : function () {};
    clearTimeoutFn(hideT);
    var url = (target && typeof target.getAttribute === 'function') ? target.getAttribute('data-preview') : null;
    if (url == null) return;
    if (pop && popFor === target) { place(target, ev); return; }
    hidePreview(true);
    var name = nameIn(target);
    var doc = (typeof document !== 'undefined') ? document : null;
    pop = doc ? doc.createElement('div') : null;
    if (!pop) return;
    pop.className = 'inf-prev on mt-pv';
    pop.setAttribute('role', 'tooltip');
    if (!url || (target.getAttribute('data-pv') === 'missing') || badPreviews.has(url)) {
      pop.innerHTML = noPreviewHTML(name);
    } else {
      var box = pop, img = doc.createElement('img');
      box.classList.add('is-loading');
      box.innerHTML = '<span class="mt-pv-load">Cargando vista previa…</span>';
      img.alt = '';
      img.onload = function () {
        box.classList.remove('is-loading');
        var l = box.querySelector('.mt-pv-load'); if (l && l.parentNode) l.parentNode.removeChild(l);
        img.alt = 'Vista previa: ' + name;
        if (pop === box) place(target, null);
      };
      img.onerror = function () {
        console.warn('[meta] vista previa no disponible:', url);
        markMissing(target, url);
        if (pop !== box) return;
        box.classList.remove('is-loading');
        box.innerHTML = noPreviewHTML(name);
        place(target, null);
      };
      img.src = url;
      box.appendChild(img);
    }
    var body = doc && doc.body;
    if (body && typeof body.appendChild === 'function') body.appendChild(pop);
    popFor = target;
    place(target, ev);
  }
  function place(target, ev) {
    if (!pop) return;
    var x, y, h = pop.offsetHeight || 280;
    var w = (typeof window !== 'undefined') ? window : {};
    if (ev && ev.pageX != null && ev.type && String(ev.type).indexOf('mouse') === 0) { x = ev.pageX + 14; y = ev.pageY - h - 16; }
    else if (target && typeof target.getBoundingClientRect === 'function') {
      var rc = target.getBoundingClientRect();
      x = rc.left + (w.scrollX || 0); y = rc.top + (w.scrollY || 0) - h - 10;
    } else { x = 0; y = 0; }
    if (pop.style) { pop.style.left = Math.max(8, x) + 'px'; pop.style.top = Math.max(8, y) + 'px'; }
  }
  function hidePreview(now) {
    var clearTimeoutFn = (typeof clearTimeout === 'function') ? clearTimeout : function () {};
    clearTimeoutFn(hideT);
    var go = function () { if (pop && pop.parentNode) pop.parentNode.removeChild(pop); pop = null; popFor = null; };
    if (now) go(); else hideT = setTimeout(go, 90);
  }

  // Sincronizar badPreviews con window.Meta._view (tests lo leen).
  try {
    if (typeof window !== 'undefined' && window.Meta && window.Meta._view) {
      window.Meta._view.badPreviews = badPreviews;
    }
  } catch (_) {}

  // ── BL-110 paso 3/5: cardHTML + computeRows + renderNow/renderAgenda/renderPins/renderFilters
  // movidos desde js/meta.js; leen internos via C() (window.Meta._ctx).
  function cardHTML(r, where) {
    var c = C();
    var openIds = (c.openIds && typeof c.openIds.has === 'function') ? c.openIds : new Set();
    var esc = c.esc || function (v) { return (v == null ? '' : String(v)); };
    var hhmm = c.hhmm || function () { return ''; };
    var inText = c.inText || function () { return ''; };
    var tint = c.tint || function () { return ''; };
    var expIcon = c.expIcon || function () { return ''; };
    var stateChip = c.stateChip || function () { return ''; };
    var doneChip = c.doneChip || function () { return ''; };
    var isTracked = c.isTracked || function () { return false; };
    var typeOne = c.typeOne || function (t) { return t || ''; };
    var expName = c.expName || function (v) { return v || ''; };
    var actionsHTML = c.actionsHTML || function () { return ''; };
    var detailsHTML = c.detailsHTML || function () { return ''; };
    var dropHTMLFn = dropHTML;
    var m = r.meta, i = r.inst, big = where === 'now', open = !big && openIds.has(m.id);
    var bar = '';
    if (big && i.state === 'active') {
      var dur = (m.durationMin || 15), pct = Math.max(0, Math.min(100, Math.round(100 * (dur - i.mins) / dur)));
      bar = '<div class="mt-bar" role="progressbar" aria-label="Avance de la meta" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>';
    }
    var head = big
      ? '<div class="mt-big"><b>' + i.mins + '</b><small>min</small><span>' + (i.state === 'active' ? 'para que termine' : 'empieza a las ' + hhmm(i.start)) + '</span></div>'
      : '';
    return '<article class="mt-card mt-card--' + i.state + (r.done === true || r.manualDone ? ' mt-card--done' : '') + (big ? ' mt-card--big' : '') + (open ? ' mt-card--open' : '') + '"' +
      (where === 'grid' ? ' id="mt-card-' + esc(m.id) + '"' : '') + ' data-id="' + esc(m.id) + '" data-where="' + where + '" style="--mt-x:' + tint(m) + '">' +
      '<div class="mt-top">' + expIcon(m, big ? 48 : 40) +
        '<div class="mt-id"><h4>' + esc(m.name) + '</h4><div class="mt-sub">' + esc(m.map || '') + ' · ' + esc(typeOne(m.type)) + (big ? ' · ' + esc(expName(m.expansion)) : '') + '</div></div>' +
        head +
        '<button type="button" class="mt-pin' + (r.pin ? ' is-on' : '') + '" data-mt-act="pin" aria-pressed="' + r.pin + '" title="' + (r.pin ? 'Quitar de Fijadas' : 'Fijar') + '" aria-label="' + (r.pin ? 'Quitar de Fijadas: ' : 'Fijar: ') + esc(m.name) + '">★</button>' +
      '</div>' + bar +
      '<div class="mt-sts">' + stateChip(i) + doneChip(r.done, r.manualDone) +
        ((!isTracked(m) || r.manualDone) ? ' <button type="button" class="mt-act mt-act--ic" data-mt-act="done" aria-pressed="' + (r.manualDone ? 'true' : 'false') + '" title="Marcar como hecha hoy (vos)">' + (r.manualDone ? 'Deshacer' : 'Marcar hecha') + '</button>' : '') +
      '</div>' +
      dropHTMLFn(m) +
      (!big && i.upcoming.length ? '<div class="mt-next"><span>Próximas:</span> ' + i.upcoming.map(hhmm).join(' · ') + '</div>' : '') +
      (open ? detailsHTML(r) : '') +
      '<div class="mt-foot">' + actionsHTML(m, big) +
        (big ? '' : '<button type="button" class="mt-tog" data-mt-act="more" aria-expanded="' + open + '">' + (open ? 'Menos ▴' : 'Horarios y detalle ▾') + '</button>') +
      '</div></article>';
  }

  function computeRows(now) {
    var c = C();
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var instanceAt = (typeof c.instanceAt === 'function') ? c.instanceAt : function () { return { state: 'none', mins: 0, start: now, end: now, upcoming: [] }; };
    var doneOf = (typeof c.doneOf === 'function') ? c.doneOf : function () { return null; };
    var favs = Array.isArray(c.favs) ? c.favs : [];
    var flags = (c.flags && typeof c.flags === 'object') ? c.flags : {};
    return seed.map(function (m) {
      return { meta: m, inst: instanceAt(m, now), pin: favs.indexOf(m.id) >= 0, done: doneOf(m, flags), manualDone: readManualDone(m.id, now) };
    });
  }

  function renderNow(now) {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var byTime = (typeof c.byTime === 'function') ? c.byTime : function () { return 0; };
    var cardHTMLFn = cardHTML;
    var hhmm = (typeof c.hhmm === 'function') ? c.hhmm : function () { return ''; };
    var inText = (typeof c.inText === 'function') ? c.inText : function () { return ''; };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var box = $( (root ? '#mtNow' : '#mtNow'), root);
    if (!box) { try { box = document.querySelector('#mtNow'); } catch (_) {} }
    if (!box) return;
    var list = rows.filter(function (r) { return r.inst.state === 'active' || r.inst.state === 'soon'; }).sort(byTime);
    if (list.length) { box.innerHTML = list.map(function (r) { return cardHTMLFn(r, 'now'); }).join(''); return; }
    var next = rows.filter(function (r) { return r.inst.state === 'later'; }).sort(byTime)[0];
    box.innerHTML = '<p class="mt-empty">Nada en curso ahora.' + (next ? ' Lo próximo: <button type="button" class="mt-link" data-mt-go="' + esc(next.meta.id) + '">' +
      esc(next.meta.name) + '</button> a las ' + hhmm(next.inst.start) + ' (en ' + inText(next.inst.mins) + ').' : '') + '</p>';
  }

  function renderAgenda(now) {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var agendaOf = (typeof c.agendaOf === 'function') ? c.agendaOf : function () { return []; };
    var AGENDA_H = (c.AGENDA_H != null) ? c.AGENDA_H : 3;
    var hhmm = (typeof c.hhmm === 'function') ? c.hhmm : function () { return ''; };
    var inText = (typeof c.inText === 'function') ? c.inText : function () { return ''; };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var tint = (typeof c.tint === 'function') ? c.tint : function () { return ''; };
    var box = $( (root ? '#mtAgenda' : '#mtAgenda'), root);
    if (!box) { try { box = document.querySelector('#mtAgenda'); } catch (_) {} }
    if (!box) return;
    var byId = {}; rows.forEach(function (r) { byId[r.meta.id] = r; });
    var groups = agendaOf(seed, now, AGENDA_H);
    if (!groups.length) { box.innerHTML = '<p class="mt-empty">No hay metas con horario en las próximas ' + AGENDA_H + ' horas.</p>'; return; }
    box.innerHTML = groups.map(function (g) {
      return '<div class="mt-ag meta-agenda__hour"><h4>' + g.label + '<span>' + g.count + (g.count === 1 ? ' meta' : ' metas') + '</span></h4><ol>' +
        g.slots.map(function (s) {
          return '<li><time>' + hhmm(s.at) + ' · en ' + inText(s.mins) + '</time><span class="mt-agns">' + s.ids.map(function (id) {
            var r = byId[id];
            return '<button type="button" class="mt-agn" data-mt-go="' + esc(id) + '" style="--mt-x:' + tint(r.meta) + '" title="Ir a ' + esc(r.meta.name) + '">' + esc(r.meta.name) +
              (r.done === true ? '<b class="mt-ag-ok" aria-label="hecho hoy"> ✓</b>' : '') + (r.pin ? '<b class="mt-ag-pin" aria-label="fijada"> ★</b>' : '') + '</button>';
          }).join('') + '</span></li>';
        }).join('') + '</ol></div>';
    }).join('');
  }

  function renderPins() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var favs = Array.isArray(c.favs) ? c.favs : [];
    var MAX_PINS = (c.MAX_PINS != null) ? c.MAX_PINS : 6;
    var cardHTMLFn = cardHTML;
    var box = $( (root ? '#mtPins' : '#mtPins'), root);
    if (!box) { try { box = document.querySelector('#mtPins'); } catch (_) {} }
    if (!box) return;
    var byId = {}; rows.forEach(function (r) { byId[r.meta.id] = r; });
    var list = favs.map(function (id) { return byId[id]; }).filter(Boolean).slice(0, MAX_PINS);
    var cnt = $( (root ? '#mtPinsN' : '#mtPinsN'), root);
    if (cnt) cnt.textContent = list.length + ' de ' + MAX_PINS;
    box.innerHTML = list.length ? list.map(function (r) { return cardHTMLFn(r, 'pin'); }).join('')
      : '<p class="mt-empty">Tocá ★ en una meta para tenerla siempre a mano.</p>';
  }

  function renderFilters() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var $$ = (typeof c.$$ === 'function') ? c.$$ : function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var root = c.root;
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var filters = (c.filters && typeof c.filters === 'object') ? c.filters : {};
    var typeCounts = (typeof c.typeCounts === 'function') ? c.typeCounts : function () { return []; };
    var expCounts = (typeof c.expCounts === 'function') ? c.expCounts : function () { return []; };
    var flags = (c.flags && typeof c.flags === 'object') ? c.flags : { state: 'none' };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var EXP_TINT = (c.EXP_TINT && typeof c.EXP_TINT === 'object') ? c.EXP_TINT : {};
    var expKeyOf = (typeof c.expKeyOf === 'function') ? c.expKeyOf : function () { return ''; };
    var t = $('#mtTypes', root), x = $('#mtExps', root);
    function chip(attr, v, label, n, on, color) {
      return '<button type="button" class="mt-ch' + (on ? ' is-on' : '') + (color ? ' mt-ch--x' : '') + '" ' + attr + '="' + esc(v) + '" aria-pressed="' + on + '"' +
        (color ? ' style="--mt-x:' + color + '"' : '') + '>' + esc(label) + '<span>' + n + '</span></button>';
    }
    if (t) t.innerHTML = chip('data-mt-type', '', 'Todos los tipos', seed.length, !filters.type) +
      typeCounts(seed).map(function (o) { return chip('data-mt-type', o.value, o.label, o.n, filters.type === o.value); }).join('');
    if (x) x.innerHTML = chip('data-mt-exp', '', 'Todas las expansiones', seed.length, !filters.exp) +
      expCounts(seed).map(function (o) { return chip('data-mt-exp', o.value, o.label, o.n, filters.exp === o.value, EXP_TINT[expKeyOf({ expansion: o.value })]); }).join('');
    $$( (root ? '[data-mt-when]' : '[data-mt-when]'), root).forEach(function (b) {
      var on = b.getAttribute('data-mt-when') === filters.when;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
      if (b.getAttribute('data-mt-when') === 'pending') {
        var ok = flags.state === 'ok';
        b.disabled = !ok;
        b.title = ok ? 'Las que la API sigue y todavía no hiciste hoy' : 'Necesita una cuenta con permiso progression';
      }
    });
    $$( (root ? '[data-mt-sw]' : '[data-mt-sw]'), root).forEach(function (b) {
      var on = !!filters[b.getAttribute('data-mt-sw')];
      b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on));
    });
  }
  // ── BL-110 paso 3/5: cardHTML + computeRows + renderNow/renderAgenda/renderPins/renderFilters
  // movidos desde js/meta.js; leen internos via C() (window.Meta._ctx).
  function cardHTML(r, where) {
    var c = C();
    var openIds = (c.openIds && typeof c.openIds.has === 'function') ? c.openIds : new Set();
    var esc = c.esc || function (v) { return (v == null ? '' : String(v)); };
    var hhmm = c.hhmm || function () { return ''; };
    var inText = c.inText || function () { return ''; };
    var tint = c.tint || function () { return ''; };
    var expIcon = c.expIcon || function () { return ''; };
    var stateChip = c.stateChip || function () { return ''; };
    var doneChip = c.doneChip || function () { return ''; };
    var isTracked = c.isTracked || function () { return false; };
    var typeOne = c.typeOne || function (t) { return t || ''; };
    var expName = c.expName || function (v) { return v || ''; };
    var actionsHTML = c.actionsHTML || function () { return ''; };
    var detailsHTML = c.detailsHTML || function () { return ''; };
    var dropHTMLFn = dropHTML;
    var m = r.meta, i = r.inst, big = where === 'now', open = !big && openIds.has(m.id);
    var bar = '';
    if (big && i.state === 'active') {
      var dur = (m.durationMin || 15), pct = Math.max(0, Math.min(100, Math.round(100 * (dur - i.mins) / dur)));
      bar = '<div class="mt-bar" role="progressbar" aria-label="Avance de la meta" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>';
    }
    var head = big
      ? '<div class="mt-big"><b>' + i.mins + '</b><small>min</small><span>' + (i.state === 'active' ? 'para que termine' : 'empieza a las ' + hhmm(i.start)) + '</span></div>'
      : '';
    return '<article class="mt-card mt-card--' + i.state + (r.done === true || r.manualDone ? ' mt-card--done' : '') + (big ? ' mt-card--big' : '') + (open ? ' mt-card--open' : '') + '"' +
      (where === 'grid' ? ' id="mt-card-' + esc(m.id) + '"' : '') + ' data-id="' + esc(m.id) + '" data-where="' + where + '" style="--mt-x:' + tint(m) + '">' +
      '<div class="mt-top">' + expIcon(m, big ? 48 : 40) +
        '<div class="mt-id"><h4>' + esc(m.name) + '</h4><div class="mt-sub">' + esc(m.map || '') + ' · ' + esc(typeOne(m.type)) + (big ? ' · ' + esc(expName(m.expansion)) : '') + '</div></div>' +
        head +
        '<button type="button" class="mt-pin' + (r.pin ? ' is-on' : '') + '" data-mt-act="pin" aria-pressed="' + r.pin + '" title="' + (r.pin ? 'Quitar de Fijadas' : 'Fijar') + '" aria-label="' + (r.pin ? 'Quitar de Fijadas: ' : 'Fijar: ') + esc(m.name) + '">★</button>' +
      '</div>' + bar +
      '<div class="mt-sts">' + stateChip(i) + doneChip(r.done, r.manualDone) +
        ((!isTracked(m) || r.manualDone) ? ' <button type="button" class="mt-act mt-act--ic" data-mt-act="done" aria-pressed="' + (r.manualDone ? 'true' : 'false') + '" title="Marcar como hecha hoy (vos)">' + (r.manualDone ? 'Deshacer' : 'Marcar hecha') + '</button>' : '') +
      '</div>' +
      dropHTMLFn(m) +
      (!big && i.upcoming.length ? '<div class="mt-next"><span>Próximas:</span> ' + i.upcoming.map(hhmm).join(' · ') + '</div>' : '') +
      (open ? detailsHTML(r) : '') +
      '<div class="mt-foot">' + actionsHTML(m, big) +
        (big ? '' : '<button type="button" class="mt-tog" data-mt-act="more" aria-expanded="' + open + '">' + (open ? 'Menos ▴' : 'Horarios y detalle ▾') + '</button>') +
      '</div></article>';
  }

  function computeRows(now) {
    var c = C();
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var instanceAt = (typeof c.instanceAt === 'function') ? c.instanceAt : function () { return { state: 'none', mins: 0, start: now, end: now, upcoming: [] }; };
    var doneOf = (typeof c.doneOf === 'function') ? c.doneOf : function () { return null; };
    var favs = Array.isArray(c.favs) ? c.favs : [];
    var flags = (c.flags && typeof c.flags === 'object') ? c.flags : {};
    return seed.map(function (m) {
      return { meta: m, inst: instanceAt(m, now), pin: favs.indexOf(m.id) >= 0, done: doneOf(m, flags), manualDone: readManualDone(m.id, now) };
    });
  }

  function renderNow(now) {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var byTime = (typeof c.byTime === 'function') ? c.byTime : function () { return 0; };
    var cardHTMLFn = cardHTML;
    var hhmm = (typeof c.hhmm === 'function') ? c.hhmm : function () { return ''; };
    var inText = (typeof c.inText === 'function') ? c.inText : function () { return ''; };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var box = $( (root ? '#mtNow' : '#mtNow'), root);
    if (!box) { try { box = document.querySelector('#mtNow'); } catch (_) {} }
    if (!box) return;
    var list = rows.filter(function (r) { return r.inst.state === 'active' || r.inst.state === 'soon'; }).sort(byTime);
    if (list.length) { box.innerHTML = list.map(function (r) { return cardHTMLFn(r, 'now'); }).join(''); return; }
    var next = rows.filter(function (r) { return r.inst.state === 'later'; }).sort(byTime)[0];
    box.innerHTML = '<p class="mt-empty">Nada en curso ahora.' + (next ? ' Lo próximo: <button type="button" class="mt-link" data-mt-go="' + esc(next.meta.id) + '">' +
      esc(next.meta.name) + '</button> a las ' + hhmm(next.inst.start) + ' (en ' + inText(next.inst.mins) + ').' : '') + '</p>';
  }

  function renderAgenda(now) {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var agendaOf = (typeof c.agendaOf === 'function') ? c.agendaOf : function () { return []; };
    var AGENDA_H = (c.AGENDA_H != null) ? c.AGENDA_H : 3;
    var hhmm = (typeof c.hhmm === 'function') ? c.hhmm : function () { return ''; };
    var inText = (typeof c.inText === 'function') ? c.inText : function () { return ''; };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var tint = (typeof c.tint === 'function') ? c.tint : function () { return ''; };
    var box = $( (root ? '#mtAgenda' : '#mtAgenda'), root);
    if (!box) { try { box = document.querySelector('#mtAgenda'); } catch (_) {} }
    if (!box) return;
    var byId = {}; rows.forEach(function (r) { byId[r.meta.id] = r; });
    var groups = agendaOf(seed, now, AGENDA_H);
    if (!groups.length) { box.innerHTML = '<p class="mt-empty">No hay metas con horario en las próximas ' + AGENDA_H + ' horas.</p>'; return; }
    box.innerHTML = groups.map(function (g) {
      return '<div class="mt-ag meta-agenda__hour"><h4>' + g.label + '<span>' + g.count + (g.count === 1 ? ' meta' : ' metas') + '</span></h4><ol>' +
        g.slots.map(function (s) {
          return '<li><time>' + hhmm(s.at) + ' · en ' + inText(s.mins) + '</time><span class="mt-agns">' + s.ids.map(function (id) {
            var r = byId[id];
            return '<button type="button" class="mt-agn" data-mt-go="' + esc(id) + '" style="--mt-x:' + tint(r.meta) + '" title="Ir a ' + esc(r.meta.name) + '">' + esc(r.meta.name) +
              (r.done === true ? '<b class="mt-ag-ok" aria-label="hecho hoy"> ✓</b>' : '') + (r.pin ? '<b class="mt-ag-pin" aria-label="fijada"> ★</b>' : '') + '</button>';
          }).join('') + '</span></li>';
        }).join('') + '</ol></div>';
    }).join('');
  }

  function renderPins() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var favs = Array.isArray(c.favs) ? c.favs : [];
    var MAX_PINS = (c.MAX_PINS != null) ? c.MAX_PINS : 6;
    var cardHTMLFn = cardHTML;
    var box = $( (root ? '#mtPins' : '#mtPins'), root);
    if (!box) { try { box = document.querySelector('#mtPins'); } catch (_) {} }
    if (!box) return;
    var byId = {}; rows.forEach(function (r) { byId[r.meta.id] = r; });
    var list = favs.map(function (id) { return byId[id]; }).filter(Boolean).slice(0, MAX_PINS);
    var cnt = $( (root ? '#mtPinsN' : '#mtPinsN'), root);
    if (cnt) cnt.textContent = list.length + ' de ' + MAX_PINS;
    box.innerHTML = list.length ? list.map(function (r) { return cardHTMLFn(r, 'pin'); }).join('')
      : '<p class="mt-empty">Tocá ★ en una meta para tenerla siempre a mano.</p>';
  }

  function renderFilters() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var $$ = (typeof c.$$ === 'function') ? c.$$ : function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var root = c.root;
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var filters = (c.filters && typeof c.filters === 'object') ? c.filters : {};
    var typeCounts = (typeof c.typeCounts === 'function') ? c.typeCounts : function () { return []; };
    var expCounts = (typeof c.expCounts === 'function') ? c.expCounts : function () { return []; };
    var flags = (c.flags && typeof c.flags === 'object') ? c.flags : { state: 'none' };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var EXP_TINT = (c.EXP_TINT && typeof c.EXP_TINT === 'object') ? c.EXP_TINT : {};
    var expKeyOf = (typeof c.expKeyOf === 'function') ? c.expKeyOf : function () { return ''; };
    var t = $('#mtTypes', root), x = $('#mtExps', root);
    function chip(attr, v, label, n, on, color) {
      return '<button type="button" class="mt-ch' + (on ? ' is-on' : '') + (color ? ' mt-ch--x' : '') + '" ' + attr + '="' + esc(v) + '" aria-pressed="' + on + '"' +
        (color ? ' style="--mt-x:' + color + '"' : '') + '>' + esc(label) + '<span>' + n + '</span></button>';
    }
    if (t) t.innerHTML = chip('data-mt-type', '', 'Todos los tipos', seed.length, !filters.type) +
      typeCounts(seed).map(function (o) { return chip('data-mt-type', o.value, o.label, o.n, filters.type === o.value); }).join('');
    if (x) x.innerHTML = chip('data-mt-exp', '', 'Todas las expansiones', seed.length, !filters.exp) +
      expCounts(seed).map(function (o) { return chip('data-mt-exp', o.value, o.label, o.n, filters.exp === o.value, EXP_TINT[expKeyOf({ expansion: o.value })]); }).join('');
    $$( (root ? '[data-mt-when]' : '[data-mt-when]'), root).forEach(function (b) {
      var on = b.getAttribute('data-mt-when') === filters.when;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
      if (b.getAttribute('data-mt-when') === 'pending') {
        var ok = flags.state === 'ok';
        b.disabled = !ok;
        b.title = ok ? 'Las que la API sigue y todavía no hiciste hoy' : 'Necesita una cuenta con permiso progression';
      }
    });
    $$( (root ? '[data-mt-sw]' : '[data-mt-sw]'), root).forEach(function (b) {
      var on = !!filters[b.getAttribute('data-mt-sw')];
      b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on));
    });
  }

  // BL-110 paso 4/5: CSS + injectCSS + renderCatalog/renderFlags/renderMiniNext
  var CSS = [
'#metaPanel.mt-on .meta-filters,#metaPanel.mt-on .panel__body .hr-hairline,#metaPanel.mt-on #metaFavBlock,#metaPanel.mt-on #metaList{display:none}',
'.mt{display:grid;gap:4px;color:var(--tx-1)}',
'.mt-flags{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;background:var(--bg-1);border:1px solid var(--bd-1);border-radius:12px;padding:8px 12px;font-size:.85rem}',
'.mt-flags span{color:var(--tx-3)}.mt-flags .mt-act{margin-left:auto}',
'.mt-voice:empty{display:none}',
'.mt-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px;margin:18px 0 10px}',
'.mt-h h3{margin:0;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:var(--tx-3)}',
'.mt-hint{font-size:.78rem;color:var(--tx-3);margin:0 0 8px}.mt-h .mt-hint{margin:0}',
'.mt-sec--all{margin-top:14px;padding-top:6px;border-top:1px solid var(--bd-1)}.mt-sec--all .mt-h h3{color:var(--tx-1);font-size:.88rem}',
'.mt-now{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}',
'.mt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px}',
'.mt-empty{color:var(--tx-3);font-size:.88rem;margin:4px 0;padding:10px 12px;border:1px dashed var(--bd-1);border-radius:12px}',
'.mt-link{background:none;border:0;padding:0;color:var(--acc-1);font:inherit;text-decoration:underline;cursor:pointer}',
'.mt-card{position:relative;background:var(--bg-0);border:1px solid var(--bd-1);border-radius:14px;padding:12px 12px 10px 15px;display:flex;flex-direction:column;gap:8px;min-width:0;transition:border-color .15s,transform .15s}',
'.mt-card::before{content:"";position:absolute;left:0;top:12px;bottom:12px;width:3px;border-radius:3px;background:var(--mt-x)}',
'.mt-card:hover{border-color:var(--bd-2)}.mt-card[data-where="grid"],.mt-card[data-where="pin"]{cursor:pointer}',
'.mt-card--active{border-color:var(--color-green)}.mt-card--soon{border-color:var(--color-amber)}',
'.mt-card--done{opacity:.75}.mt-card--big{padding:14px 16px 12px 18px;border-radius:16px}',
'.mt-flash{box-shadow:0 0 0 2px var(--acc-1)}',
'.mt-top{display:flex;align-items:center;gap:10px;min-width:0}',
'.mt-exi{width:40px;height:40px;border-radius:10px;object-fit:contain;flex-shrink:0;background:var(--bg-2);box-shadow:0 0 0 1px var(--mt-x)}',
'.mt-card--big .mt-exi{width:48px;height:48px}',
'.mt-exi--txt{display:grid;place-items:center;font-weight:800;color:var(--mt-x)}',
'.mt-id{flex:1;min-width:0}.mt-id h4{margin:0;font-size:.92rem;line-height:1.25;overflow-wrap:anywhere}.mt-card--big .mt-id h4{font-size:1.02rem}',
'.mt-sub{font-size:.75rem;color:var(--tx-3)}',
'.mt-big{text-align:right;flex-shrink:0}.mt-big b{font-size:1.6rem;line-height:1;font-variant-numeric:tabular-nums}.mt-big small{font-size:.75rem;color:var(--tx-3);margin-left:3px}.mt-big span{display:block;font-size:.72rem;color:var(--tx-3)}',
'.mt-pin{background:none;border:0;color:var(--tx-3);font-size:1.1rem;line-height:1;cursor:pointer;padding:6px;border-radius:8px;align-self:flex-start}.mt-pin:hover{color:var(--tx-1);background:var(--bg-2)}.mt-pin.is-on{color:var(--gn-gold)}',
'.mt-bar{height:6px;border-radius:999px;background:var(--bg-2);overflow:hidden}.mt-bar i{display:block;height:100%;background:var(--color-green);border-radius:inherit}',
'.mt-sts{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
'.mt-st{display:inline-flex;align-items:center;gap:6px;font-size:.78rem;color:var(--tx-2);background:var(--bg-1);border:1px solid var(--bd-1);border-radius:999px;padding:3px 10px;font-variant-numeric:tabular-nums}',
'.mt-st i{font-style:normal;font-size:.7rem;color:var(--tx-3)}',
'.mt-st--on{border-color:var(--color-green);background:var(--color-green-bg)}.mt-st--on i{color:var(--color-green)}',
'.mt-st--soon{border-color:var(--color-amber);background:var(--color-amber-bg)}.mt-st--soon i{color:var(--color-amber)}',
'.mt-dn{font-size:.74rem;border:1px dashed var(--bd-2);border-radius:999px;padding:3px 9px;color:var(--tx-2)}',
'.mt-dn--ok{border-style:solid;border-color:var(--color-green);color:var(--color-green)}',
'.mt-drop{display:flex;align-items:center;gap:8px;min-width:0;background:var(--bg-1);border:1px solid var(--bd-1);border-radius:10px;padding:5px 8px}',
'.mt-drop--prev{cursor:zoom-in}.mt-drop--prev:hover,.mt-drop--prev:focus-visible{border-color:var(--gn-gold)}',
'.mt-dtag{font-size:.68rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;border-radius:999px;padding:2px 7px;flex-shrink:0;border:1px solid var(--bd-2);color:var(--tx-2)}',
'.mt-dtag--inf{border-color:var(--gn-gold);color:var(--gn-gold)}',
'.mt-dico{width:24px;height:24px;border-radius:5px;flex-shrink:0}',
'.mt-dthumb{width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid var(--bd-1);flex-shrink:0}',
'.mt-dname{flex:1;min-width:0;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.mt-dhint{font-size:.7rem;color:var(--tx-3);flex-shrink:0}',
'.mt-drop--nopv{cursor:help}.mt-dhint--none{border:1px dashed var(--bd-2);border-radius:999px;padding:1px 7px}',
'.mt-pv.is-loading img{position:absolute;opacity:0;width:1px;height:1px}',
'.mt-pv-load{display:block;padding:18px 22px;font-size:.8rem;color:var(--tx-3)}',
'.mt-pvx{display:flex;align-items:center;gap:12px;max-width:300px;padding:8px 10px 8px 6px}',
'.mt-pvx-ic{width:44px;height:44px;flex-shrink:0;display:grid;place-items:center;border-radius:10px;border:1px dashed var(--bd-2);background:var(--bg-2);color:var(--gn-gold);font-size:1.2rem;font-style:normal}',
'.mt-pvx b{display:block;font-size:.85rem;color:var(--tx-1)}.mt-pvx span{display:block;font-size:.8rem;color:var(--tx-2);overflow-wrap:anywhere}',
'.mt-pvx small{display:block;margin-top:4px;font-size:.74rem;color:var(--tx-3)}',
'.mt-next{font-size:.78rem;color:var(--tx-2);font-variant-numeric:tabular-nums}.mt-next span{color:var(--tx-3)}',
'.mt-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
'.mt-acts{display:flex;flex-wrap:wrap;gap:6px}',
'.mt-act{display:inline-flex;align-items:center;gap:6px;background:var(--bg-1);border:1px solid var(--bd-1);color:var(--tx-2);border-radius:10px;padding:5px 10px;font:inherit;font-size:.78rem;cursor:pointer;text-decoration:none}',
'.mt-act img{width:20px;height:20px}.mt-act:hover{border-color:var(--acc-1);color:var(--tx-1)}',
'.mt-act--ic{padding:4px}.mt-act--ic img{width:24px;height:24px}',
'.mt-tog{margin-left:auto;background:none;border:0;color:var(--tx-3);font:inherit;font-size:.76rem;cursor:pointer;padding:4px 6px;border-radius:8px}.mt-tog:hover{color:var(--tx-1)}',
'.mt-more{display:grid;gap:4px;font-size:.8rem;color:var(--tx-2);border-top:1px solid var(--bd-1);padding-top:8px}',
'.mt-lbl{font-size:.7rem;color:var(--tx-3);text-transform:uppercase;letter-spacing:.05em;margin-top:4px}',
'.mt-ws{display:flex;flex-wrap:wrap;gap:4px}.mt-w{font-size:.75rem;border:1px solid var(--bd-1);border-radius:8px;padding:1px 6px;font-variant-numeric:tabular-nums}.mt-w--next{border-color:var(--color-amber);color:var(--color-amber)}',
'.mt-agenda{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}',
'.mt-ag{background:var(--bg-0);border:1px solid var(--bd-1);border-radius:14px;padding:10px 12px}',
'.mt-ag h4{margin:0 0 6px;font-size:.88rem;display:flex;justify-content:space-between;align-items:baseline}.mt-ag h4 span{font-size:.72rem;color:var(--tx-3);font-weight:500}',
'.mt-ag ol{list-style:none;margin:0;padding:0}',
'.mt-ag li{display:flex;align-items:flex-start;gap:8px;padding:5px 0;border-top:1px solid var(--bd-1)}.mt-ag li:first-child{border-top:0}',
'.mt-ag time{width:42px;flex-shrink:0;font-weight:700;font-size:.8rem;font-variant-numeric:tabular-nums;padding-top:3px}',
'.mt-agns{display:flex;flex-wrap:wrap;gap:4px;min-width:0}',
'.mt-agn{display:inline-flex;align-items:center;gap:5px;max-width:100%;background:var(--bg-1);border:1px solid var(--bd-1);color:var(--tx-2);border-radius:999px;padding:2px 9px 2px 7px;font:inherit;font-size:.76rem;cursor:pointer;text-align:left}',
'.mt-agn::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--mt-x);flex-shrink:0}.mt-agn:hover{border-color:var(--acc-1);color:var(--tx-1)}',
'.mt-ag-ok{color:var(--color-green);font-weight:700}.mt-ag-pin{color:var(--gn-gold)}',
'.mt-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px}',
'.mt-sort{display:inline-flex;align-items:center;gap:6px;background:var(--bg-0);border:1px solid var(--bd-1);border-radius:10px;padding:4px 8px}',
'.mt-sort select{background:none;border:0;color:var(--tx-1);font:inherit;outline:none;cursor:pointer}',
'.mt-search:focus-within{border-color:var(--acc-1)}.mt-search input{background:none;border:0;outline:none;color:var(--tx-1);font:inherit;width:100%;padding:0}',
'.mt-seg{display:inline-flex;border:1px solid var(--bd-1);border-radius:10px;overflow:hidden}',
'.mt-seg button{background:var(--bg-0);border:0;color:var(--tx-3);padding:7px 11px;font:inherit;font-size:.8rem;cursor:pointer}',
'.mt-seg button.is-on{background:var(--bg-2);color:var(--tx-1);box-shadow:inset 0 -2px 0 var(--acc-1)}.mt-seg button:disabled{opacity:.5;cursor:not-allowed}',
'.mt-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}',
'.mt-ch{background:var(--bg-0);border:1px solid var(--bd-1);color:var(--tx-2);border-radius:999px;padding:5px 11px;font:inherit;font-size:.8rem;cursor:pointer;white-space:nowrap}',
'.mt-ch span{color:var(--tx-3);margin-left:6px;font-size:.72rem}.mt-ch.is-on{background:var(--color-blue-bg);border-color:var(--acc-1);color:var(--tx-1)}',
'.mt-ch--x{box-shadow:inset 3px 0 0 var(--mt-x)}',
'.mt-sw{display:inline-flex;align-items:center;gap:8px;background:none;border:0;color:var(--tx-2);font:inherit;font-size:.82rem;cursor:pointer;padding:4px}',
'.mt-sw i{width:34px;height:20px;border-radius:999px;background:var(--bd-2);position:relative;display:inline-block}',
'.mt-sw i::after{content:"";position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s}',
'.mt-sw.is-on i{background:var(--acc-1)}.mt-sw.is-on i::after{left:17px}',
'.mt-count{font-size:.78rem;color:var(--tx-3);margin:4px 0}',
'.mt-grp{margin-top:14px}.mt-grph{display:flex;align-items:center;gap:10px;margin-bottom:8px}',
'.mt-grph img{border-radius:6px;box-shadow:0 0 0 1px var(--mt-x)}.mt-grph h4{margin:0;font-size:.95rem}',
'.mt-cnt{font-size:.75rem;color:var(--tx-3)}.mt-line{flex:1;height:1px;background:var(--bd-1)}',
'.mt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
'.mt button:focus-visible,.mt a:focus-visible,.mt input:focus-visible,.mt [data-preview]:focus-visible,.mt-card:focus-visible{outline:2px solid var(--acc-1);outline-offset:2px}',
'@media (max-width:720px){.mt-now,.mt-grid,.mt-agenda{grid-template-columns:1fr}.mt-chips{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.mt-act,.mt-pin,.mt-agn,.mt-ch,.mt-seg button{min-height:40px}.mt-flags .mt-act{margin-left:0}}',
'@media (prefers-reduced-motion:reduce){.mt-card,.mt-sw i::after{transition:none}}',
  '@media (max-width:480px){.mt-agenda{grid-template-columns:1fr}.meta-agenda__hour{border:1px solid var(--bd-2);border-radius:12px;padding:8px 10px;box-shadow:0 1px 2px var(--bg-2)}}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('mt-style')) return;
    var s = document.createElement('style'); s.id = 'mt-style'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }



  function renderCatalog() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var filters = (c.filters && typeof c.filters === 'object') ? c.filters : {};
    var matches = (typeof c.matches === 'function') ? c.matches : function () { return true; };
    var hasPreview = (typeof c.hasPreview === 'function') ? c.hasPreview : function () { return false; };
    var hasDrop = (typeof c.hasDrop === 'function') ? c.hasDrop : function () { return false; };
    var sortMetasFn = (typeof c.sortMetas === 'function') ? c.sortMetas : function (l) { return l; };
    var sort = (c.sort != null) ? c.sort : 'default';
    var groupByExp = (typeof c.groupByExp === 'function') ? c.groupByExp : function (l) { return []; };
    var box = $( (root ? '#mtAll' : '#mtAll'), root);
    if (!box) { try { box = document.querySelector('#mtAll'); } catch (_) {} }
    if (!box) return;
    var list = rows.filter(function (r) { return matches(r, filters); });
    var cnt = $( (root ? '#mtCount' : '#mtCount'), root);
    var withPreview = seed.filter(hasPreview).length;
    var withDrop = seed.filter(hasDrop).length;
    var manualDoneCount = manualDoneCount(rows);
    if (cnt) {
      if (filters.onlyPinned) cnt.textContent = list.length + ' fijadas';
      else cnt.textContent = list.length === rows.length ? rows.length + ' metas · ' + withPreview + ' con vista previa · ' + withDrop + ' con drop o infusión' + (manualDoneCount ? ' · ' + manualDoneCount + ' marcadas por vos' : '') : 'Mostrando ' + list.length + ' de ' + rows.length;
    }
    if (!list.length) {
      box.innerHTML = '<div class="mt-empty">Ninguna meta coincide con lo que elegiste. <button type="button" class="mt-link" data-mt-act="reset">Ver todas</button></div>';
      return;
    }
    var ordered = sortMetasFn(list, sort);
    if (sort && sort !== 'default') {
      box.innerHTML = '<div class="mt-grid">' + ordered.map(function (r) { return cardHTML(r, 'grid'); }).join('') + '</div>';
    } else {
      box.innerHTML = groupByExp(ordered).map(function (g) { return groupHTML(g); }).join('');
    }
    renderTypeMarkAll();
  }

  function renderFlags() {
    var c = C();
    var $ = (typeof c.$ === 'function') ? c.$ : function (s, r) { return (r || document).querySelector(s); };
    var root = c.root;
    var seed = Array.isArray(c.seed) ? c.seed : [];
    var isTracked = (typeof c.isTracked === 'function') ? c.isTracked : function () { return false; };
    var doneOf = (typeof c.doneOf === 'function') ? c.doneOf : function () { return null; };
    var flags = (c.flags && typeof c.flags === 'object') ? c.flags : { state: 'none' };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var box = $( (root ? '#mtFlags' : '#mtFlags'), root);
    if (!box) { try { box = document.querySelector('#mtFlags'); } catch (_) {} }
    if (!box) return;
    var tracked = seed.filter(isTracked), n = tracked.length;
    var mt = manualTotal(seed);
    var html;
    if (flags.state === 'ok') {
      var done = tracked.filter(function (m) { return doneOf(m, flags) === true; }).length;
      html = '<b>Hoy en tu cuenta: ' + done + ' de ' + n + '</b> <span>que la API puede seguir · leído ' + esc(flags.lastHuman) + '</span>' +
        (mt ? ' <span>· ' + mt + ' marcadas por vos</span>' : '');
    } else if (flags.state === 'loading') html = '<span>Leyendo lo que hiciste hoy…</span>';
    else if (flags.state === 'noperm') html = '<span>Tu API Key no tiene el permiso <code>progression</code>: no puedo saber qué hiciste hoy. Los horarios funcionan igual.</span>';
    else if (flags.state === 'error') html = '<span>No se pudo leer qué hiciste hoy.</span>';
    else html = '<span>Elegí una cuenta para ver qué hiciste hoy. Los horarios funcionan igual.</span>';
    box.innerHTML = html + (flags.state === 'none' || flags.state === 'loading' ? '' :
      '<button type="button" class="mt-act" data-mt-act="flags">↻ ' + (flags.state === 'error' ? 'Reintentar' : 'Actualizar') + '</button>');
  }

  function renderMiniNext() {
    var c = C();
    var el = (c.el && typeof c.el === 'object') ? c.el : {};
    var rows = Array.isArray(c.rows) ? c.rows : [];
    var byTime = (typeof c.byTime === 'function') ? c.byTime : function () { return 0; };
    var esc = (typeof c.esc === 'function') ? c.esc : function (v) { return (v == null ? '' : String(v)); };
    var hhmm = (typeof c.hhmm === 'function') ? c.hhmm : function () { return ''; };
    if (!el.miniNext) return;
    var next = rows.filter(function (r) { return r.inst.state === 'active' || r.inst.state === 'soon'; }).sort(byTime).slice(0, 3);
    el.miniNext.innerHTML = next.length
      ? next.map(function (r) { return '<div class="mini-next-item">• <strong>' + esc(r.meta.name) + '</strong> ' + (r.inst.state === 'active' ? '— En curso' : '— Empieza ' + hhmm(r.inst.start)) + '</div>'; }).join('')
      : '<div class="mini-next-item muted">Sin eventos próximos</div>';
  }
  window.MetaExtra = {
    utcDayKey: utcDayKey, dayKey: utcDayKey,
    manualDoneKey: manualDoneKey,
    readManualDone: readManualDone, manualDoneOf: readManualDone, isManualDone: readManualDone, manualDone: readManualDone,
    toggleManualDone: toggleManualDone,
    markAllManual: markAllManual,
    markAllManualType: markAllManualType,
    markAllManualByType: markAllManualByType,
    sortMetas: sortMetas, sortRows: sortRows, sortBy: sortBy, orderMetas: orderMetas, metaSort: sortMetas,
    sortList: sortMetas, sortAll: sortMetas, sortCatalog: sortMetas, sortMetasList: sortMetas,
    metasSort: sortMetas, sortItems: sortMetas, sortMeta: sortMetas,
    missingMetasText: missingMetasText,
    groupHTML: groupHTML,
    typeMarkAllHTML: typeMarkAllHTML, markAllTypeHTML: markAllTypeHTML, typesMarkAllHTML: typesMarkAllHTML, markAllByTypeHTML: markAllByTypeHTML,
    renderTypeMarkAll: renderTypeMarkAll,
    manualDoneCount: manualDoneCount,
    manualTotal: manualTotal,
    legacyCopyText: legacyCopyText,
    copiarTextoPortapapeles: copiarTextoPortapapeles,
    shellHTML: shellHTML,
    cardHTML: cardHTML,
    computeRows: computeRows,
    renderNow: renderNow,
    renderAgenda: renderAgenda,
    renderPins: renderPins,
    renderFilters: renderFilters,
    cardHTML: cardHTML,
    computeRows: computeRows,
    renderNow: renderNow,
    renderAgenda: renderAgenda,
    renderPins: renderPins,
    renderFilters: renderFilters,
    cardHTML: cardHTML,
    computeRows: computeRows,
    renderNow: renderNow,
    renderAgenda: renderAgenda,
    renderPins: renderPins,
    renderFilters: renderFilters,
    renderCatalog: renderCatalog,
    renderFlags: renderFlags,
    renderMiniNext: renderMiniNext,
    injectCSS: injectCSS,
    // BL-110 paso 2/5: vista previa
    nameIn: nameIn,
    hintHTML: hintHTML,
    previewOf: previewOf,
    noPreviewHTML: noPreviewHTML,
    dropHTML: dropHTML,
    markMissing: markMissing,
    showPreview: showPreview,
    place: place,
    hidePreview: hidePreview,
    badPreviews: badPreviews,
    get pop() { return pop; },
    set pop(v) { pop = v; },
    get popFor() { return popFor; },
    set popFor(v) { popFor = v; },
    get hideT() { return hideT; },
    set hideT(v) { hideT = v; }
  };

  // Sincronizar _view.badPreviews (por si meta-extra cargó después).
  try {
    if (typeof window !== 'undefined' && window.Meta && window.Meta._view) {
      window.Meta._view.badPreviews = badPreviews;
    }
  } catch (_) {}
})();
