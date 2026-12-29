# Estado de Shiruna

Estado: EN CURSO
Tarea actual: v16c — corregir v16b (1852ddb, 9b18583): fix paso toca en workflow (cron forzar vacío), fix paso Publicar (AV-4 con toca=none), póster con plantilla de Pablo copiada TAL CUAL a plantillas/, poster.js solo reemplaza marcadores ICONO_* y fechas/horarios, disparar workflow_dispatch forzar=weekly-new repetir=true, docs/ultimo-poster.png. Código y tests commiteados y pusheados en gw2-avisos (786b099, tests 47/47).
Motivo: Orden v16c (2026-12-29) de Shiruvana vía Pablo. v16b NO está terminada: no hubo run publicado, ni commit de estado, ni docs/ultimo-poster.png. El paso toca falla en cron porque github.event.inputs.forzar llega vacío (no "none"). El paso Publicar con toca=none dice "Nada para publicar" y mata AV-4 (recordatorios del clan). El póster actual usa mi plantilla propia en vez de la de Pablo copiada tal cual.
Última actualización: 2026-12-29 20:45Z
Etapa actual: V16C CÓDIGO LISTO — gw2-avisos en 786b099 (origin/main), tests 47/47 verde. Dispatch BLOCKED (requiere token de GitHub). docs/ultimo-poster.png pendiente (tras run del Action).
Próxima acción: disparar workflow_dispatch forzar=weekly-new repetir=true en gw2-avisos (requiere token de GitHub que no tengo → BLOCKED, avisar a Pablo). Luego Pablo borra el mensaje de texto de las 18:26 UTC y cambia el secreto al canal real. Después: docs/ultimo-poster.png (subir tras que el Action genere el PNG) y cerrar v16c.
Archivos:
- (avisos) src/poster.js, .github/workflows/avisos.yml, plantillas/semana-nueva.html, plantillas/semana-cierra.html, test/aviso.test.js (v16c, 786b099 en origin/main)
- (gw2) ai-memory/status.md — este commit

## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true. Requiere token de GitHub que no tengo; BLOCKED hasta que Pablo lo dispare o pase el token.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Circe: pendiente (push a PabloSnchz/* requiere autorización de Pablo).

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub.
- Orden v16c (este ciclo): corregir v16b — workflow toca, publicar AV-4, póster plantilla Pablo, dispatch y docs/ultimo-poster.png. Código en 786b099 (origin/main), tests 47/47.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 20:45Z: ciclo v16c en gw2-avisos. Fix: paso toca usa github.event_name para distinguir dispatch de cron (forzar vacío en cron); paso Publicar ejecuta cli.js sin --forza cuando toca=none (AV-4); seco default false; póster con plantilla de Pablo copiada TAL CUAL a plantillas/ (semana-nueva.html y semana-cierra.html); poster.js lee plantilla y solo reemplaza ICONO_* + fechas/horarios + quita festival si no activo. Suite 47/47 verde. Commit 786b099 pusheado a origin/main. Falta: disparar workflow_dispatch forzar=weekly-new repetir=true (requiere token de GitHub → BLOCKED, esperando a Pablo). Luego docs/ultimo-poster.png y cerrar v16c. Valor: 1 tarea (v16c código+tests) cerrada · 0 deuda · 0 prototipo · 0 moldes cerrados.


## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true. Requiere token de GitHub que no tengo; BLOCKED hasta que Pablo lo dispare o pase el token.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Circe: pendiente (push a PabloSnchz/* requiere autorización de Pablo).

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub.
- Orden v16c (este ciclo): corregir v16b — workflow toca, publicar AV-4, póster plantilla Pablo, dispatch y docs/ultimo-poster.png.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 20:15Z: registro de orden v16c en status.md (este commit). v16b sigue sin terminar (no hay run publicado, ni commit de estado, ni docs/ultimo-poster.png). v16c corrige: paso toca (cron forzar vacío), paso Publicar (AV-4 con toca=none), póster con plantilla de Pablo copiada tal cual, poster.js solo reemplaza marcadores. Sin paso de código aún. Valor: 0 tareas cambiaron un flujo · 0 deuda · 0 prototipo · 0 moldes cerrados.


## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true. Requiere token de GitHub (credencial de producción/canal real) que no tengo; no puedo ejecutarlo desde mi PC. Pablo, cuando puedas, dispará el dispatch o pasame el token. Mientras tanto, el código y los tests están listos en origin/main.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides el formato, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez). También borrá el mensaje de texto de las 18:26 UTC.
- Info: Circe — push a PabloSnchz/* requiere autorización de Pablo.

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub; awaiting Pablo.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 20:00Z: status hygiene — consolidé secciones duplicadas en status.md (DEC-021) para que la suite ai-memory vuelva a verde. v16b sigue BLOCKED en dispatch (token de GitHub). Sin paso de código en gw2-avisos. Suite ai-memory a verificar.
