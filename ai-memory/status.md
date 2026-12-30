# Estado de Shiruna

Estado: EN ESPERA
Tarea actual: v16e (completada en gw2-avisos: commit y push hechos, origin/main en v16h ea2a12e; solo falta que Pablo dispare workflow_dispatch y valide el póster)
Motivo: v16e ya está hecho (cli.js, avisos.yml, cli-poster.test.js de shiruvana-identidad; test/aviso.test.js assert.rejects; npm test 56/56). En La Bóveda no hay paso visible: READY vacío, BL-126 BLOCKED por presupuesto de app.js, v12/v13 suspenden ciclos vacíos.
Última actualización: 2026-12-30 13:37Z
Etapa actual: ciclo continuo ejecutado por orden del usuario en chat (2026-12-30 09:31Z); git pull up to date; candado tomado 2026-12-30 09:31Z; suite completa 1436/1442 (0 fail, 6 skipped viejas) verde; READY vacío y sin IN_PROGRESS; exploración sin paso visible de producto — no hay bug real reportado y ninguna tarea nueva pasa los filtros v11/v12 (moldes cerrados, sin «Antes/Ahora» que cambien un flujo, alternancia [B]/[N] suspendida por v12); no hubo commit BL-NNN ni push (v12: sin paso visible, no se commitea status). BL-126 sigue BLOCKED por presupuesto de app.js (techo == base == 70.551 B; espera decisión de Pablo: sacar app.js de congelados o aceptar achicar código visible).
Exploración [B]: cabeceras con 5 indicadores OK en ≤480px (BL-122, 1 columna), meta.js 49.477 B ≤ 65.046 OK, alias fuera cerrados en 8 módulos, backlog sin huecos (test v11 verde).
Propuestas sin paso visible aún: (1) deuda — backlog sin huecos: reponer líneas «Próximo» huérfanas (BL-108/BL-110 → BL-109 inexistente; BL-126 sigue BLOCKED); (2) deuda — alias fuera, siguiente módulo de js/, un módulo por paso. Ambas esperan decisión de Pablo o próximo ciclo con paso visible.
Próxima acción: BL-126 sigue BLOCKED esperando decisión de Pablo sobre js/app.js (sacar de congelados o aceptar achicar código visible) para continuar paso 2/3; cuando haya paso visible, retomar deuda (backlog sin huecos BL-109 inexistente referenciado por BL-108/BL-110; alias fuera siguiente módulo de js/).
Archivos:
- ai-memory/status.md (resumen del ciclo continuo: exploración READY vacío, suite completa 1436/1442 verde)

## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true (v16e). Requiere token de GitHub que no tengo; YO NO LO DISPARO.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Info: Circe — push a PabloSnchz/* requiere autorización de Pablo.

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub.
- Orden v16c (2026-12-29): código en 786b099 (origin/main), tests 47/47. poster.js con bugs corregidos en v16d.
- Orden v16d (2026-12-29): poster.js y poster.test.js de Shiruvana copiados TAL CUAL, npm test 52/52, commit 1769025 y push. No publicar.
- Orden v16e (2026-12-29): cli.js + workflow + cli-poster.test.js de Shiruvana, test/aviso.test.js assert.rejects, npm test 56/56, commit y push. No publicar. gw2-avisos avanzó hasta v16h (origin/main ea2a12e) en sesiones [S] de Pablo.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-30 13:00Z (orden de usuario en chat): git pull up to date; candado tomado 2026-12-30 13:00Z; suite completa 1436/1442 (0 fail, 6 skipped viejas) verde (no se reejecutó; se reusa la verificación del ciclo 09:31Z). READY vacío y sin IN_PROGRESS; BL-126 BLOCKED por presupuesto de js/app.js (decisión de Pablo). Sin paso visible de producto — no hay bug real reportado y ninguna tarea nueva pasa los filtros v11/v12 (moldes cerrados, sin «Antes/Ahora» que cambien un flujo, alternancia [B]/[N] suspendida por v12); no hubo commit BL-NNN ni push (v12: sin paso visible, no se commitea status). Valor: 0 tareas cambiaron un flujo · 0 deuda cerrada · 0 prototipo · 0 moldes cerrados.
