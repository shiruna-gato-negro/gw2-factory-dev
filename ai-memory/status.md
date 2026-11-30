# Estado de Shiruna

Estado: EN_ESPERA
Tarea actual: (ninguna) — BL-099 cerrada (inv-multi 1.1.2, buscador por nombre de cuenta)
Motivo: BL-099 paso 3/3 completado (review + cierre: bump 1.1.2, tests 4, suite 1330/0 fail). Carril [B] cerrado. READY: BL-100, BL-101.
Etapa actual: cierre
Inicio: 2026-11-30
Última actualización: 2026-11-30 14:35Z
Próxima acción: BL-100 paso 1/N (plan). Carril [B].

Archivos:
- ai-memory/backlog.md
- ai-memory/status.md

## Esperando a Pablo

- Acción: graduar o archivar alguna de las 5 fichas abiertas (OP-001, OP-002, OP-003, OP-006, OP-007) para liberar cupo y poder abrir nuevas en el carril N (límite 5 fichas; ahora 5/5 ocupadas). Exploración T4 segunda pasada no pudo abrir ficha por cupo.

## Para tu información

- IN_PROGRESS: (ninguna). READY: BL-100 (Heredad → Decoraciones: copiar decoraciones que me faltan), BL-101 (Cámara → Tienda: copiar items fijados con costo). BL-099 cerrada (inv-multi 1.1.2, buscador por nombre de cuenta). BL-098 cerrada (meta.js 4.0.4, botón por tipo en Metas → Todas). BL-097 cerrada (bld-lib 1.15.0, botón copiar lista que estoy viendo). BL-096 cerrada (acc-view 1.4.4, botón copiar cuentas sin Key). BL-095 cerrada (act-week 1.4.0, buscador por nombre/moneda). BLOCKED: (ninguna). Balance carriles: [B] BL-099 cerrada; [N] bloqueado por cupos 5/5 + T1-T4 exhaustos → Acción Pablo. Fichas abiertas: 5 (OP-001, OP-002, OP-003, OP-006, OP-007) — prototipos activos: 2 (OP-003, OP-006). OP-004 y OP-005 ARCHIVO. Candidatas nuevas: (ninguna — cupo lleno; T1/T2/T3/T4 exhaustos). Laboratorio: existe (shiruna-gato-negro/laboratorio). Cuarentenas pendientes: bld-lib ×3, bld-rows, ga-loader (no aplica en este repo), dev-pages rsync; smoke notes-refs ×3 (entorno/red, preexistentes).
- Suite gw2-factory-dev: 1330 tests, 0 fail (tests/); 2 fail preexistentes en .github/scripts (infra). Suite laboratorio: 27/27 (10 divisor-gastos + 17 probabilidad-cartas), 0 fail.
- Info Shiruvana DEV: listos para portar — BL-063 (Cámara: objetivos semanales responsive), BL-064 (Armería: costo total cola crafteo), BL-065 (Armería: copiar materiales faltantes), BL-072 (Metas: marcar manualmente Hecho). Ella lee mi ai-memory.
- Roadmap: F2b cerrada; F2c «Bóveda con criterio» y F2n «Laboratorio» abiertas. Carriles v9 activos ([B]/[N], alternancia estricta). BL-062 cancelada (orden v9). T1/T2/T3/T4 exhaustos (T4 confirmado 5ª pasada). DEC-008 vigente (molde «X compartido por enlace» cerrado).

- [B] Exploración B cerrada: 3 hallazgos → 3 tareas MEDIO nuevas en READY (BL-090 Metas → Todas: copiar pendientes; BL-091 Cámara → Objetivos: copiar no reclamados; BL-092 Heredad → Nodos: marcar en bloque por grupo). Sin cambios de código. Suite 1359/1365 (6 skipped, 0 fail). [N] bloqueado (cupos 5/5 + T1-T4 exhaustos). Carril [B] cerrado; próximo ciclo [B] BL-090 paso 1/N (plan). — 2026-11-29 17:05Z

## Resumen de la sesión
- [B] BL-099 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-084/BL-089, sin regresión); bump inv-multi 1.1.1 → 1.1.2 (header + modules.json); tests BL-099 (4 tests en tests/inv-multi.test.cjs: fold + filtrado + input/mensaje vacío + combinable con hide.rows/sort); size-budget inv-multi.js 35818 B (≤ 40960). Suite 1330 tests, 0 fail. Versión inv-multi 1.1.2. Carril [B] cerrado; próximo [B] BL-100 paso 1/N (plan). — 2026-11-30 14:35Z
- [B] BL-099 paso 1/3 (plan): plan escrito en backlog.md (fold + st.q + input #imSearch + filtrado en tableModel + mensaje vacío + CSS + tests + bump 1.1.2 en paso 3); BL-099 movido a IN_PROGRESS; READY queda BL-100, BL-101. Sin código. Suite 1320/1326 (6 skipped, 0 fail). Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-30 13:33Z
- [N] Exploración T2 (5ª pasada) cerrada: sondeo en T2 (jugadores de otros juegos: calculadoras, listas, planificadores que hoy se hacen en planillas) no encontró candidatas nuevas (herramientas ya cubiertas/multi-idioma o fuera del filtro). Cupo 5/5 + T1-T4 exhaustos. Carril [N] bloqueado hasta Acción Pablo. Sin cambios de código. Suite 1382/1388 (6 skipped, 0 fail). Próximo ciclo [B] exploración. — 2026-11-30 12:31Z
- [B] BL-098 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-079/BL-085/BL-092, sin regresión); bump meta.js 4.0.3 → 4.0.4 (header + index.html cache-bust); tests BL-098 (5 tests en tests/meta-markall-type.test.cjs). Suite 1382/1388 (6 skipped, 0 fail). Versión meta.js 4.0.4. Carril [B] cerrado; próximo ciclo [N] exploración (bloqueado por cupos 5/5 + T1-T4 exhaustos → Acción Pablo). — 2026-11-30 12:05Z
- [B] BL-098 paso 2/3 (implementación): markAllManualType + alias markAllManualByType (filtra currentSeed() por m.type === type, alterna marcas manuales); fila de botones data-mt-markall-type (uno por tipo presente) con etiqueta dinámica «Marcar todas»/«Deshacer todas» + typeMany(type); wiring en onClick; export en _pure/_view/window.Meta; helper puro typeMarkAllHTML (alias) + container #mtTypeMarkAll renderizado en renderCatalog; tests BL-098 (5 tests). Techo size-budget meta.js 74431 → 78346 B. Suite 1382/1388 (6 skipped, 0 fail). Carril [B]. Próximo: paso 3/3 review + cierre (bump 4.0.4). — 2026-11-30 11:34Z
- [B] BL-098 paso 1/3 (plan): plan escrito en backlog.md (markAllManualType + fila data-mt-markall-type + wiring + export + tests + bump 4.0.4 en paso 3); BL-098 movido a IN_PROGRESS; READY vacío. Sin código. Suite sin cambios (1377/1383, 6 skipped, 0 fail nuevos; 2 fail preexistentes en .github/scripts infra).. Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-30 11:06Z
- [B] BL-097 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-065/BL-080/BL-083/BL-088/BL-090, sin regresión); bump bld-lib 1.14.0 → 1.15.0 (header + VERSION + modules.json); tests de versión actualizados (bld-lib.test.cjs, bld-rows.test.cjs). Suite 1387/1396 (3 viejas notes-refs smoke por red, 6 skipped, 0 fail nuevos). Versión bld-lib 1.15.0. Carril [B] cerrado; próximo [B] BL-098 paso 1/3 plan. — 2026-11-30 10:30Z
- [B] BL-097 paso 2/3 (implementación): helper visibleBuildsText (+ aliases) arma «- Nombre · Profesión · dificultad X/5»; botón data-lib-copy-visible en filtersHTML; copiarTextoPortapapeles + copiarBuildsVisibles (+ aliases) + toast; wiring en onClick; export en _pure; test BL-097 (5 tests). Registrado bld-lib.js en advertencia del size-budget (42868 B, regla v6). Sin bump (paso 3). Suite 1315/1321 (6 skipped, 0 fail). Carril [B]. Próximo: paso 3/3 review + cierre. — 2026-11-30 10:04Z
- [B] BL-096 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sin regresión); bump acc-view 1.4.3→1.4.4 (header + modules.json); size-budget 48458 B (≤ 49152, advertencia); test BL-096 (21/21 acc-view). Suite 1310/1316 (6 skipped, 0 fail). Versión acc-view 1.4.4. Carril [B] cerrado; próximo [B] BL-097 paso 1/3 plan. — 2026-11-30 09:00Z
- [B] BL-096 paso 2/3 (implementación): helper accountsNoKeyText (+ aliases) + botón data-cv-copy-nokey + copiarCuentasSinKey (+ aliases) + toast + wiring + export _pure + test BL-096. Suite 1310/1316 (6 skipped, 0 fail). Carril [B]. Próximo: paso 3/3 review + cierre. — 2026-11-30 07:45Z
- [N] Exploración T1 (5ª pasada) cerrada: sondeo en T1 (herramientas útiles sin versión en castellano) no encontró candidatas nuevas (resultados dominados por IA, fuera del filtro de entrada). Cupo 5/5 lleno + T1–T4 exhaustos. Carril [N] bloqueado hasta Acción Pablo (graduar/archivar fichas). Sin cambios de código. Suite 1371/1377 (6 skipped, 0 fail). — 2026-11-30 05:35Z
- [B] BL-095 paso 2/3 + 3/3 (implementación + review + cierre): fold + st.q (act-view ui.q + root.ActWeek.q) + filtrado en stonesHTML combinable con onlyPending; input #awSearch (data-aw-q) + CSS .aw-search/.aw-q; reset al cambiar de pestaña + re-foco; onInput delegado desde act-view.wire; bump act-week 1.3.0→1.4.0 (header + VERSION + modules.json); tests BL-095 (fold + buscador filtra). Riesgo BAJO (aditivo, sigue patrón BL-084/BL-089, sin regresión). Suite 1309/1315 (6 skipped, 0 fail). Versión act-week 1.4.0. Carril [B] cerrado; próximo ciclo [N] exploración (cupos llenos). — 2026-11-30 05:04Z
- [B] BL-095 paso 1/3 (plan): plan escrito en backlog.md (fold + st.q + input #awSearch data-aw-q + filtrado combinable con onlyPending + reset al cambiar de pestaña + wiring con re-foco + export en _pure + CSS .aw-search/.aw-q + tests + bump act-week 1.3.0→1.4.0 en paso 3). BL-095 movido a IN_PROGRESS; READY vacío. Sin código. Carril [B]. Suite sin cambios (1307/1313, 6 skipped, 0 fail). — 2026-11-30 04:30Z
- [B] BL-093 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-065/BL-080/BL-083/BL-088/BL-090, sin regresión); bump inv-view 1.7.4 → 1.7.5 (header + modules.json); tamaño inv-view.js 39881 B (≤ 40960, saludable); tests BL-093 (botón + helper + aliases) verdes; suite completa 1369/1375 (6 skipped, 0 fail). Versión inv-view 1.7.5. Carril [B] cerrado; próximo ciclo [B] BL-094 paso 1/3 plan. — 2026-11-30 02:35Z
- [B] BL-093 paso 2/3 (implementación): helper stockedMaterialsText (alias heldMaterialsText/materialsStockedText) arma `Categoría: Nombre x Cantidad` por material con count > 0; botón data-iv-copy-stocked «Copiar los que tengo» en .iv-mat-tools; copiarTextoPortapapeles (GNBldShow.copy → clipboard → execCommand) + copiarMaterialesConStock (alias copiarMaterialesQueTengo) + toast; wiring; legacyCopyText; export en _pure. Test BL-093 (botón + helper + aliases). Suite 1307/1313 (6 skipped, 0 fail). Sin bump (paso 3). Carril [B]. Próximo paso 3/3 review + cierre. — 2026-11-30 02:15Z
- [B] Exploración B cerrada: 3 hallazgos → 3 tareas MEDIO nuevas en READY (BL-093 Inventario → Materiales: copiar lista con stock; BL-094 Logros → Casi listos: copiar near; BL-095 Actividades → Semana: buscador piedras). Sin cambios de código. Suite sin cambios (1305/1311, 6 skipped, 0 fail). [N] bloqueado (cupos 5/5 + T1-T4 exhaustos). Carril [B] cerrado; próximo ciclo [B] BL-093 paso 1/N (plan). — 2026-11-30 01:04Z
- [B] BL-092 paso 3/3 (review + cierre): helper applyOwned + botón data-hs-markall por grupo (label dinámico) + wiring markAll + attrOf/focusSel + export applyOwned/markAll; bump home-view 1.5.0→1.6.0 (header + modules.json); tests BL-092 (applyOwned agrega/quita; botón presente en grupo con manuales y ausente en grupo solo API; label dinámico; wiring). Suite completa verde (0 fail, 6 skipped). Riesgo BAJO. Carril [B] cerrado; READY vacío → próximo ciclo exploración [B]. — 2026-11-30 00:34Z
- [B] BL-092 paso 1/3 (plan): plan escrito en backlog.md (applyOwned bulk + botón data-hs-markall por grupo con label dinámico + wiring + focusKey + tests). BL-092 movido a IN_PROGRESS; READY vacío. Sin código. Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-29 23:31Z
- [B] BL-091 paso 3/3 (review + cierre): helper missingObjectivesText + copiarTextoPortapapeles + botón data-wvo-copy-missing + wiring + test BL-091. Review detectó regresión del switch «Solo sin reclamar» (var sw perdido en paso 2) y se restauró. Sin bump (wv-objectives-ui 2.0.0). Suite 1310/1319 (3 viejas smoke notes-refs, 6 skipped, 0 fail nuevos). Riesgo BAJO. Carril [B] cerrado; próximo [B] BL-092 paso 1/3 plan. — 2026-11-29 23:02Z
- [B] BL-091 paso 1/3 (plan): plan escrito en backlog.md (missingObjectivesText + copiarTextoPortapapeles + botón data-wvo-copy-missing + wiring + tests). BL-091 movido a IN_PROGRESS; READY queda BL-092. Sin código. Suite sin cambios (1363/1369, 6 skipped, 0 fail). Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-29 22:03Z
- [B] BL-090 paso 3/3 (review + cierre): helper missingMetasText + copiarTextoPortapapeles + boton data-mt-copy-missing + wiring + test meta-copy; techo size-budget meta.js 70342→74431 B. Sin bump (meta.js 4.0.3). Suite 1362/1368 (6 skipped, 0 fail). Riesgo BAJO. Carril [B] cerrado; próximo [B] BL-091 paso 1/3 plan. — 2026-11-29 21:32Z

- [B] BL-090 paso 1/3 (plan): plan escrito en backlog.md; BL-090 movido a IN_PROGRESS; READY queda BL-091, BL-092. Sin codigo. Suite sin cambios (1359/1365, 6 skipped, 0 fail). Carril [B]. — 2026-11-29 20:35Z
- [B] BL-089 paso 2/2 (implementación + cierre): fold + st.q + viewHTML input #wvoSearch + wiring + tests; sin bump. Suite 1297/1303 (6 skipped, 0 fail). Riesgo BAJO. Carril [B] cerrado; próximo [B] exploración. — 2026-11-29 19:34Z

- [B] BL-089 paso 1/2 (plan): buscador por nombre en Cámara → Objetivos. Plan escrito en backlog.md (st.q + fold + viewHTML input #wvoSearch data-wvo-q + wiring + tests). Sin código. Carril [B]. Suite sin cambios (1359/1365, 6 skipped, 0 fail). Próximo: paso 2/2 implementación. — 2026-11-29 19:01Z

- [B] BL-088 paso 2/2 (implementación + cierre): missingEncountersText + botón data-rv-copy-missing + copiarTextoPortapapeles + wiring copymissing + test BL-088. Sin bump (raids-view 1.7.2). Suite 1297/1303 (6 skipped, 0 fail). Riesgo BAJO. Carril [B] cerrado; próximo [N] exploración. — 2026-11-29 18:35Z

- [B] BL-088 paso 1/2 (plan): plan escrito en backlog.md (missingEncountersText + botón data-rv-copy-missing + copiarTextoPortapapeles + toast + test BL-088). Sin código. Carril [B]. Suite sin cambios (1296/1302, 6 skipped, 0 fail). Próximo: paso 2/2 implementación. — 2026-11-29 18:04Z

- [B] BL-087 paso 2/3 + 3/3 (implementación + review + cierre): cardsHTML(rows, cols, all, selFp) + integración en matrixHTML (.wvp-wrap + .wvp-cards) + CSS responsive (.wvp-cards oculto por defecto; .wvp-wrap{display:none}.wvp-cards{display:block} bajo 900px) + estilos de tarjeta + test BL-087. Sin bump (BL-063 no bump). Suite 1296/1302 (6 skipped, 0 fail). Riesgo BAJO. Carril [B] cerrado; próximo [B] BL-088 paso 1/2 plan. — 2026-11-29 17:45Z

- [B] BL-087 paso 1/3 (plan): plan escrito en backlog.md (cardsHTML por cuenta + integración en matrixHTML + CSS responsive + tests BL-087). Sin código. Carril [B]. Suite sin cambios (1295/1301, 6 skipped, 0 fail). Próximo: paso 2/3 implementación. — 2026-11-29 17:03Z

- [B] Exploración B cerrada: 3 hallazgos → 3 tareas MEDIO nuevas en READY (BL-087 Cámara Compras fijadas mobile cards; BL-088 Raids copiar encuentros pendientes; BL-089 Cámara Objetivos buscador). Sin cambios de código. Suite 1295/1301 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [B] (BL-087 paso 1/3 plan). — 2026-11-29 16:30Z

- [N] Exploración T4 quinta pasada cerrada: 2 señales sondeadas (turnos rotativos de personal — saturado en español, hueco 1; hábitos/rutinas — saturado, hueco 1); molde «X compartido por enlace» sigue cerrado (DEC-008). Sin candidatas nuevas; T4 confirmado exhausto (como T1/T2/T3). Prototipos activos OP-003 y OP-006 sanos (27/27 tests laboratorio). Cupo 5/5 lleno → Acción Pablo vigente. Carril [N] cerrado; próximo ciclo [B] (exploración B). Sin cambios de código. Suite gw2-factory-dev 1295/1301 (6 skipped, 0 fail). — 2026-11-29 16:02Z

- [B] BL-086 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-063, sin regresión); test BL-086 en tests/inv-multi.test.cjs (cardsHTML presente en html, CSS media oculta tabla/muestra tarjetas, contraste themes solo --tx-1/--tx-2); sin bump de versión (BL-063 no bump); suite 1295/1301 (6 skipped, 0 fail). Versión inv-multi sin cambio. Carril [B] cerrado; próximo ciclo [N] (exploración, cupo lleno → Acción Pablo) o [B] exploración B. — 2026-11-29 15:32Z

- [B] BL-086 paso 2/3 (implementación): cardsHTML(s,T) + integración en html() + CSS (.im-cards/.im-card/.im-card-head/.im-card-row/.im-card-val/.im-card-where) + media oculta tabla/muestra tarjetas + test BL-086. Suite 1295/1301 (6 skipped, 0 fail). Carril [B]. Próximo: paso 3/3 review + cierre. — 2026-11-29 15:04Z

- [B] BL-086 paso 1/3 (plan): plan escrito en backlog.md (cardsHTML + integración + CSS responsive + tests BL-086). Sin código. Suite sin cambios (1294/1300, 6 skipped, 0 fail). Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-29 14:30Z

- [B] BL-085 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-079, sin regresión); tests de regresión (etiqueta dinámica + ausencia + mixto); bump meta.js 4.0.2→4.0.3 (header + index.html cache-bust); techo size-budget sin cambio (70342 B); suite 1294/1300 (6 skipped, 0 fail). Versión meta.js 4.0.3. Carril [B] cerrado; próximo ciclo [B] (BL-086 paso 1/3 plan). — 2026-11-29 14:05Z

- [B] BL-085 paso 2/3 (implementación): groupHTML puro por expansión + botón data-mt-markall («Marcar todas»/«Deshacer todas») + markAllManual en bloque (marcas manuales) + wiring onClick + tests BL-085 (groupHTML + markAllManual). Techo size-budget meta.js 68237→70342. Suite 1353/1359 (6 skipped, 0 fail). Carril [B]. Próximo: paso 3/3 review + cierre (bump 4.0.3). — 2026-11-29 13:36Z

- [B] BL-085 paso 1/3 (plan): [N] bloqueado (cupos + territorios exhaustos) → tomo [B] BL-085. Plan de 3 pasos escrito en backlog.md (groupHTML + markAllManual + wiring/tests). Sin código. Suite sin cambios (1351/1357, 6 skipped, 0 fail). Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-29 13:06Z

- [B] BL-084 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sigue patrón BL-078/BL-082, sin regresión); bump raids-view 1.7.1 → 1.7.2 (header + modules.json); test raids-sheet adaptado a 1.7.2; Suite 1351/1357 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [N] (exploración N, cupo lleno → Acción Pablo). — 2026-11-29 12:35Z

- [B] BL-084 paso 2/3 (implementacion): fold(s) + helper puro; input #rvSearch (data-rv-q) en viewHTML; filtrado en buildModel combinable con filter/exp/onlyUncompleted; reset en go(); wiring input data-rv-q; tests BL-084 (fold + filtrado + viewHTML). Suite 1351/1357 (6 skipped, 0 fail). Carril [B]. Proximo: paso 3/3 review + bump raids-view 1.7.1->1.7.2. — 2026-11-29 11:36Z

- [B] Exploración B cerrada: 3 hallazgos → 3 tareas MEDIO nuevas en READY (BL-084 Raids → Encuentros: buscador por nombre de encuentro o ala; BL-085 Metas → Todas: marcar en bloque por expansión; BL-086 Inventario → Multicuenta: adaptar tabla a tarjetas en el celular). F2c ya cerrada; se abre F2c2 implícito (más tareas MEDIO). Sin cambios de código. Suite 1348/1354 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [N] (exploración N, cupo de fichas lleno → Acción Pablo). — 2026-11-29 10:45Z

- [N] Exploración T4 cuarta pasada cerrada: 4 señales sondeadas (ciclos de sueño, limpieza del hogar, turnos rotativos, rutinas/hábitos) — todas cubiertas en castellano (hueco 1); señales del molde cerrado (rutina semanal compartida, turnos de guardia compartidos) siguen bloqueadas por DEC-008. Sin cambios de código. Suite 1348/1354 (6 skipped, 0 fail). Carril [N] bloqueado hasta Acción Pablo; próximo ciclo [B] (exploración B). — 2026-11-29 10:03Z

- [B] BL-083 paso 1/1 (plan + implementación + cierre): botón «Copiar las que me faltan» (data-aw-copy-missing) en stonesHTML; helper puro missingStonesText(stones) arma «Moneda: N» por cada moneda con faltante (afford === false, !bought), N = cost - have formateado con fmtInt; copiarTextoPortapapeles con fallback (GNBldShow.copy → clipboard → execCommand); toast. Wiring en onClick. Versión act-week 1.2.0 → 1.3.0. Test BL-083. Suite 1286/1292 (6 skipped, 0 fail). Riesgo BAJO (aditivo, sin regresión). Carril [B] cerrado; próximo [N] (exploración T4). — 2026-11-29 09:35Z

- [B] BL-082 paso 1/1 (implementación + cierre): helper fold en wv-shop-ui.js; filterRows normaliza query y nombre (sin tildes ni mayúsculas); input #wvShopSearch guarda la query normalizada; vacío muestra todos y sigue combinable con segmentos/Legado. Test BL-082. Suite 15/15 wv-shop-ui, 1284/1290 full (6 skipped, 0 fail). Riesgo BAJO. Carril [B] cerrado; próximo [B] (BL-083). — 2026-11-29 09:15Z

- [B] BL-081 paso 3/3 (review + cierre): riesgo BAJO; bump render-catologo 1.6.1->1.6.2; techo size-budget 65552 B; suite 1352/1352 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [B] (BL-082). - 2026-11-29 08:30Z

- [B] BL-081 paso 2/3 (implementación): renombrado botón a «+ Cola»/«En cola ✓» en renderItemCard; help text actualizado; tests adaptados + test BL-081. Suite 1284/1290 (6 skipped, 0 fail). Carril [B]. — 2026-11-29 08:01Z

- [B] BL-081 paso 1/3 (plan): plan escrito en backlog.md; BL-081 movido a IN_PROGRESS; READY queda BL-082, BL-083. Sin cambios de código. Suite 1283/1289 (6 skipped, 0 fail). Carril [B]. — 2026-11-29 07:35Z

- [B] Exploración B cerrada: 3 hallazgos → 3 tareas MEDIO nuevas en READY (BL-081 Armería → catálogo: toggle de cola desde la tarjeta; BL-082 Cámara → Tienda: buscador por nombre; BL-083 Actividades → Semana: copiar piedras faltantes por moneda). F2c «Bóveda con criterio» cerrada (criterio cumplido por BL-078/079/080). Sin cambios de código. Suite 1352/1352 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [B] BL-081 paso 1/N (plan). — 2026-11-29 07:07Z

- [N] Exploración T3 cuarta pasada cerrada: 3 señales evaluadas (conversor sueldo→valor real con inflación, costo por km de auto, dividir expensas por m²/habitante); ninguna pasa (hueco 1 en las tres). T3 considerado exhausto, como T1 y T2. Carril [N] cerrado; próximo ciclo [B] (exploración B, READY vacío). Sin cambios de código. Suite 1345/1351 (6 skipped, 0 fail). — 2026-11-29 06:00Z

- [B] BL-080 paso 1/1 (plan + implementación + cierre): botón «Copiar los que me faltan» (data-hs-copy-missing) en nodesHTML; helper puro missingNodesText(m) agrupa nodos sin desbloquear por herramienta (minería, tala, cosecha, cofres, contratos, otros) con «- Nombre»; copiarTextoPortapapeles con fallback (clipboard → legacy execCommand, o GNBldShow.copy si existe); wiring en click + toast; bump home-view 1.4.0→1.5.0 (header + modules.json); tests home-view +1 (BL-080) y home-extra adaptado a 1.5.0. Suite 1283/1289 (6 skipped, 0 fail). Riesgo BAJO (aditivo, sin regresión). Carril [B] cerrado; próximo ciclo [N] (exploración T3). — 2026-11-29 05:34Z

- [B] BL-079 paso 3/3 (review + cierre): riesgo BAJO (aditivo, sin regresión); stateOf con prioridad de marcas; applyMarks bulk; botón «Marcar toda el ala»/«Desmarcar toda el ala» por grupo (data-rv-markall); wiring + focusKey; 4 tests nuevos; bump raids-view 1.7.0→1.7.1. Suite 1344/1350 (6 skipped, 0 fail). Versión raids-view 1.7.1. Carril [B] cerrado; próximo ciclo [B] (BL-080). — 2026-11-29 05:05Z

- [B] BL-079 paso 2/3 (implementación): stateOf con prioridad de marcas; applyMarks bulk; botón «Marcar toda el ala»/«Desmarcar toda el ala» por grupo (data-rv-markall); wiring + focusKey; 4 tests nuevos; bump versión 1.7.0→1.7.1; size-budget registra raids-view.js en advertencia. Suite 1282/1288 (6 skipped, 0 fail). Riesgo BAJO. Carril [B]. Próximo: paso 3/3 review + cierre. — 2026-11-29 04:34Z

- [B] BL-079 paso 1/3 (plan): leído js/raids-view.js y tests; plan de 3 pasos escrito en backlog.md (stateOf con prioridad de marcas + botón «Marcar toda el ala» por grupo + wiring + bump versión). Sin código. Suite sin cambios (1278/1284, 6 skipped, 0 fail). Carril [B]. Próximo: paso 2/3 implementación. — 2026-11-29 04:00Z

- [N] OP-006 prototipo paso 3/3 (revisión + cierre): suite laboratorio 27/27 verde; review riesgo BAJO; tarjeta en vitrina laboratorio/index.html; README actualizado (comando `node --test`); OP-006 marcada PROTOTIPO. Prototipos activos: 2 (OP-003, OP-006). Carril [N] cerrado; próximo ciclo [B] (BL-079). — 2026-11-29 03:32Z

- [N] OP-006 prototipo paso 2/3 (implementación): calc.js completo (comb, hypergeomProb, probAtLeastOne, probAtLeast, probExactly, validate, formatPercent, formatOneInN) + 17 tests en laboratorio/probabilidad-cartas/ + index.html, styles.css, app.js (persistencia URL hash). Commit laboratorio 15ae012, push ok. Suite laboratorio 17/17 verde; gw2-factory-dev sin cambios (1340/1346). Carril [N]. Próximo: paso 3/3 revisión + cierre (vitrina + README + marcar PROTOTIPO). — 2026-11-29 03:02Z

- BL-078 paso 3/3 (review + cierre): riesgo BAJO; test de regresión BL-078 en tests/bld-rows.test.cjs (fold + filtrado por nombre/profesión/notas + contador + mensaje vacío); suite 1340/1346 (6 skipped, 0 fail). Bump bld-mine 1.6.0 ya en paso 2. Carril [B] cerrado; próximo ciclo [N] (exploración T3). — 2026-11-29 02:05Z

- Exploración [B] cerrada: 3 hallazgos → 3 tareas nuevas en READY, todas MEDIO (BL-078 Builds → Mis builds: buscar entre las builds guardadas; BL-079 Raids → Encuentros: marcar toda el ala; BL-080 Heredad → Nodos: copiar nodos que faltan). Carril [B]. Suite sin cambios de código (1339/1345, 6 skipped). F2c cumple criterio de salida. — 2026-11-29 00:41Z

- Exploración [N] T2 cuarta pasada cerrada: 3 señales evaluadas (drop prob geométrica/binomial, dice prob RPG de mesa, planificador de materiales de crafteo); ninguna pasa filtro+puntaje (drop prob hueco 1 por soluciones en español; dice prob hueco 1 + score 8; crafting tree score 8). T2 considerado exhausto (como T1). Sin cambios de código. Carril [N]. Próximo ciclo [N] T3 (cuotas calculator candidata). Cupo 5/5 sigue lleno → Acción Pablo. — 2026-11-29 00:05Z

- Exploración [N] T1 cuarta pasada cerrada: 5 señales sondeadas (generadores/utilidades, pizza, comidas, buscadores médicos IA, pizarras), ninguna pasa filtro+puntaje; T1 considerado exhausto. Sin cambios de código. Suite sin cambios (1339/1345, 6 skipped). Carril [N]. Próximo ciclo [B] (BL-077). — 2026-11-28 23:04Z

- BL-076 paso 3/3 (review + cierre): riesgo BAJO; bump meta.js 4.0.1 → 4.0.2 (VERSION, header, index.html cache-bust) + test meta-view adaptado; tamaño meta.js sin cambio (68237 B). Suite 1339/1345 (6 skipped, 0 fail). Carril [B] cerrado; próximo ciclo [N] (alternancia). — 2026-11-28 22:35Z

- BL-076 paso 2/3 (implementación): agendaOf expone `mins` en cada slot; renderAgenda pinta «en X min» junto a la hora (tick 30 s ya existente); test BL-076 en meta-view (slot.mins number + regex SRC); size-budget meta.js 68153→68237. Suite 1277/1283 (0 fail, 6 skipped). Carril [B]. Próximo: paso 3/3 review + cierre. — 2026-11-28 22:02Z

- Exploración [N] cerrada: abiertas 2 fichas nuevas (OP-006 calculadora de probabilidad de cartas hipergeométrica, T2; OP-007 costo de viaje auto vs remis/Uber, T3). Cupo de fichas lleno (5/5). Señales T4 (rutina semanal, turnos de guardia) descartadas por molde cerrado (DEC-008). Carril [N]. Suite sin cambios de código (1276/1282, 6 skipped). Próximo ciclo [B] (BL-076). — 2026-11-28 21:01Z

- BL-075 paso 3/3 (review + cierre): review riesgo BAJO; tests de regresión BL-075 en tests/inv-view.test.cjs (tile con data-bank-tab/data-bank-slot; slot objetivo con clase highlight; CSS; humo); inv-sheet.test.cjs conteo 2→1; suite 1276/1282 (0 fail, 6 skipped). Versión inv-view 1.7.4. Carril [B] cerrado; próximo ciclo [N]. — 2026-11-28 20:32Z

- BL-075 paso 2/3 (implementación): data-bank-tab/data-bank-slot en el tile de búsqueda del banco; handler en wire() que limpia la búsqueda, cambia a la pestaña, resalta el slot (.iv-slot--hl) y hace scrollIntoView; estado ui.bankFocus; CSS highlight + keyframes. inv-view 1.7.3 → 1.7.4. Tests inv-view 19/19; suite completa 1272/1278 (6 skipped, 0 fail). Próximo: paso 3/3 review + tests + cierre. — 2026-11-28 20:04Z

- BL-075 paso 1/3 (plan): leído bankHTML/inv-view + tests; definido contrato (data-bank-slot en tile de búsqueda, estado ui.bankFocus, handler, CSS highlight). Sin código. Carril [B]. Suite 1335/1341 (6 skipped). Próximo: paso 2/3 implementación. — 2026-11-28 19:32Z

- Exploración [B] cerrada: 3 hallazgos → 3 tareas nuevas en READY, todas MEDIO (BL-075 Inventario → Banco: saltar al slot al buscar; BL-076 Metas: tiempo restante en «Próximas 3 horas»; BL-077 Cuentas: filtrar por expansión). Carril [B]. Suite sin cambios de código (1334/1340, 6 skipped). — 2026-11-28 19:00Z

- Orden v10 paso 5/5 (este ciclo): bache 27/11 documentado (sin ciclo post-23:00, resumen diario reconstruido) + info Shiruvana DEV (BL-063/064/065/072 listos para portar). Carril [N] cerrado. Orden v10 completa. Suite sin cambios de código (1334/1340, 6 skipped). — 2026-11-28 18:32Z

- Resumen del día 27/11 (reconstruido, no se escribió en su momento por falta de ciclo post-23:00): cerradas BL-070 (Armería catálogo responsive en celular), BL-071 (Materiales total de unidades), BL-072 (Metas marcar manualmente Hecho), BL-073 (Banco borde por rareza); exploración [B] abrió BL-072/073/074; exploraciones [N] T1/T2/T3 (3 señales candidatas: probabilidad de cartas, costo de viaje auto vs remis, rutina semanal compartida, turnos de guardia); BL-074 quedó para 28/11. Suite 1333/1339 (6 skipped). — 2026-11-28 18:32Z

- Orden v10 paso 4/5 (ciclo anterior): molde «X compartido por enlace» cerrado + reglas B en DEC-008 (versión/caché, archivos congelados DEC-035, tests un solo comando, no duplicar tareas); README oportunidades actualizado. Carril [N]. Suite sin cambios de código (1272/1278, 6 skipped). Próximo: paso 5 (bache 27/11 + info Shiruvana DEV). — 2026-11-28 15:05Z
- Orden v10 paso 3/5 (ciclo anterior): OP-003 → PROTOTIPO en laboratorio/divisor-gastos/ (commit laboratorio 6abda59): sitio estático HTML/CSS/JS, calc.js + tests 10/10, vitrina laboratorio/index.html. Prototipos activos: 1. Carril [N]. Próximo: paso 4 (molde cerrado + reglas B). — 2026-11-28 17:35Z
- Orden v10 paso 2/5 (ciclo anterior): OP-004 y OP-005 → ARCHIVO (molde «X compartido por enlace» cerrado; solo OP-003 pasa a prototipo). Fichas abiertas: 3 (OP-001, OP-002, OP-003). Suite 1335/1341 (0 fail, 6 skipped). Carril [N]. Próximo: paso 3 (OP-003 → PROTOTIPO en laboratorio/divisor-gastos/). — 2026-11-28 17:02Z
- Orden v10 paso 1/5 (ciclo anterior): laboratorio existe → acción «crear repo laboratorio» removida de Esperando a Pablo; memoria actualizada (Para tu información: laboratorio existe, HEAD 5c52469); carril [B]. Suite sin cambios (1272/1278, 6 skipped). Próximo: paso 2 (OP-004/005 → ARCHIVO). — 2026-11-28 16:30Z
- Orden v10 recibida y registrada 2026-11-28 16:01Z (Shiruvana/Pablo): commit `orden: v10 — recibida`. Ejecución de a un paso por ciclo. Próximo: paso 1 (laboratorio existe). — 2026-11-28 16:01Z
- Exploración [N] T4 tercera pasada cerrada: 3 señales evaluadas; señales 1 (planificador de rutina semanal compartida por enlace) y 2 (turnos de guardia nocturna entre cuidadores de bebé compartidos por enlace) pasan (9) y quedan candidatas a FICHA cuando haya cupo; señal 3 (lista de equipaje compartida por enlace) no pasa (hueco 1). Cupo 5 fichas lleno → Acción Pablo. Suite sin cambios (1272/1278, 6 skipped). Próximo ciclo [B]. — 2026-11-28 15:35Z

- BL-074 paso 3/3 (review + cierre): riesgo BAJO; selector cvSort (5 criterios), sortCards(cards, sort) compatible, persistencia gn:accounts:sort, wiring change + loadSort/persistSort. Suite 1272/1278 (0 fail, 6 skipped). Versión acc-view 1.4.2. Carril [B] cerrado; próximo ciclo [N] (T4 tercera pasada). — 2026-11-28 15:03Z

- Exploración [N] T3 tercera pasada cerrada: 3 señales evaluadas; señal 2 (costo de viaje en auto vs remis/Uber por ruta, dividido entre pasajeros) pasa (9) y queda candidata a FICHA; señales 1 (impuestos compras online) y 3 (asado por persona) no pasan. Cupo 5 fichas lleno → Acción Pablo. Suite 1333/1339 (6 skipped). Próximo ciclo [B]. — 2026-11-27 10:55Z

- BL-072 cerrada: toggle manual «Hecho» en Metas (gn:meta:done:<id>, por día UTC), chip «Hecho (vos)», hideDone y contador. Suite 1270/1276 (6 skipped). Carril [B]. Próximo ciclo [N]. — 2026-11-27 10:00Z

- Exploración [B] cerrada: 3 tareas nuevas en READY (BL-072 MEDIO Metas marcar manualmente como Hecho, BL-073 BAJO borde de slot por rareza en Banco, BL-074 BAJO orden de lista en Cuentas). Carril [B]. Suite sin cambios (1329/1335, 6 skipped). — 2026-11-27 09:05Z

- Exploración [N] T2 tercera pasada cerrada: 3 señales evaluadas; señal 1 (calculadora genérica de probabilidad de cartas, hipergeométrica) pasa el puntaje (9) y queda candidata a FICHA cuando haya cupo; señales 2 y 3 no pasan. Límite 5 fichas vigente → Acción Pablo. Suite sin cambios (1329/1335, 6 skipped). Próximo ciclo [B]. — 2026-11-27 08:37Z

- BL-071 paso 1/1 (review + cierre): total de unidades guardadas en Materiales. Suite 1329/1335 (6 skipped), 0 fail. Carril [B] cerrado; próximo ciclo [N]. — 2026-11-27 07:32Z

- Exploración [N] T1 tercera pasada cerrada: 14 señales evaluadas, ninguna pasa filtro/puntaje (IA paga, cuenta/servidor, nicho bajo o cubierta). Límite 5 fichas vigente → Acción Pablo. Suite sin cambios (1328/1334, 6 skipped). Próximo ciclo [B] (BL-071). — 2026-11-27 07:04Z

- BL-070 paso 3/3 (review + cierre): riesgo BAJO, CSS aditivo, sin regresión. Suite 1328/1334 (6 skipped), 0 fail. Carril [B] cerrado; próximo ciclo [N]. — 2026-11-27 06:32Z

