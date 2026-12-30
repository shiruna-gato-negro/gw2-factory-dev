# Estado de Shiruna

Estado: EN ESPERA
Tarea actual: exploración [B] — READY vacío y sin IN_PROGRESS; BL-126 BLOCKED por decisión de Pablo sobre js/app.js (congelado, techo == base == 70.551 B). Sin paso visible de producto: no hay bug real reportado y ninguna tarea nueva pasa los filtros v11/v12 (moldes cerrados, sin «Antes/Ahora» que cambien un flujo, alternancia [B]/[N] suspendida por v12).
Motivo: v12 ordena terminar los ciclos vacíos sin tocar producto; solo un bug real de La Bóveda entra. Uso el ciclo para deuda documentada de carril B: (a) backlog sin huecos — BL-109 huérfana referenciada por BL-108/BL-110, más test en tests/ai-memory.test.cjs que valide que todo BL-NNN de commit `BL-NNN paso` esté en el backlog; (b) alias fuera — próximo módulo de js/, un módulo por paso; (c) meta.js dentro del presupuesto ya cerrado (BL-110). Ninguna entra en READY hoy: son propuestas para el próximo ciclo [B].
Última actualización: 2026-12-30 21:00Z
Etapa actual: ciclo continuo (orden de usuario en chat); git pull up to date; candado tomado 2026-12-30 15:31Z; exploración [B] hecha — READY vacío, sin IN_PROGRESS, BL-126 BLOCKED (espera a Pablo); propuestas de deuda documentadas (BL-109 huérfana, alias fuera, meta.js cerrado). Suite completa ai-memory corrida: 16/16 verde (2026-12-30 17:00Z).
Próxima acción: correr suite ai-memory (objetivo 16/16 verde), commitear status.md con tests N/N, push solo en verde, soltar candado. Cuando Pablo responda sobre js/app.js, retomar BL-126 paso 2/3; de lo contrario, próximo ciclo [B] cierra deuda (BL-109 + test ai-memory, alias fuera módulo siguiente de js/).
Archivos:
- ai-memory/status.md (resumen del ciclo continuo: exploración [B] READY vacío, propuestas de deuda documentadas)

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

- Ciclo continuo 2026-12-30 15:31Z (orden de usuario en chat): git pull up to date; candado tomado 15:31Z; exploración [B] — READY vacío, sin IN_PROGRESS, BL-126 BLOCKED (decisión de Pablo sobre js/app.js). Sin paso visible de producto — v12: ciclos vacíos sin tocar producto; solo bug real de La Bóveda entra. Deuda documentada propuesta (backlog sin huecos BL-109 huérfana referenciada por BL-108/BL-110; alias fuera, próximo módulo de js/; meta.js cerrado en BL-110). Suite completa ai-memory pendiente. Valor: 0 tareas cambiaron un flujo · 0 deuda cerrada · 0 prototipo · 0 moldes cerrados.
