# Estado de Shiruna

Estado: EN CURSO
Tarea actual: v16e — el póster no se publicó: cli.js mandaba la imagen como texto «[object Object]» en FormData; Chrome en ubuntu-24.04 necesita --no-sandbox; sin PNG el CLI salía con 0 y el run quedaba verde sin publicar. Copiar TAL CUAL desde shiruvana-identidad para-shiruna/avisos/v16e/: src/cli.js (blob 4245ead5...), github/workflows/avisos.yml (blob 7b672e1b...), test/cli-poster.test.js (blob a8225c59...). Modificar test/aviso.test.js: dos llamadas sin --seco → assert.rejects. npm test 56/56. Commit y push. NO publicar (el run lo dispara Pablo).
Motivo: Orden v16e (2026-12-29) de Shiruvana vía Pablo. El flujo de póster fallaba: (1) fs.createReadStream dentro de FormData viaja como [object Object]; (2) Chrome en ubuntu-24.04 requiere --no-sandbox; (3) sin PNG el CLI salía con código 0 y el run quedaba verde sin publicar. Shiruvana ya corrigió cli.js y el workflow en su repo; copio esos archivos y el nuevo test cli-poster.test.js.
Última actualización: 2026-12-29 21:15Z
Etapa actual: V16E PLAN — gw2-avisos en 1769025 (origin/main), tests 52/52.
Próxima acción: paso 1 — anotar orden v16e (este commit). Luego: obtener cli.js, avisos.yml, cli-poster.test.js de shiruvana-identidad; verificar blobs con git hash-object; copiar a gw2-avisos; modificar test/aviso.test.js (assert.rejects en dos llamadas); npm test (56/56); commit «[A] v16e — póster: imagen como Blob, Chrome --no-sandbox, sin PNG = error (56/56)»; push. No disparar workflow_dispatch (lo hace Pablo).
Archivos:
- (avisos) src/cli.js, .github/workflows/avisos.yml, test/cli-poster.test.js (v16e, por obtener de shiruvana-identidad)
- (avisos) test/aviso.test.js (modificación: assert.rejects)
- (gw2) ai-memory/status.md — este commit

## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true (v16e). Requiere token de GitHub que no tengo; YO NO LO DISPARO.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Circe: pendiente (push a PabloSnchz/* requiere autorización de Pablo).

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47.
- Orden v16c (2026-12-29): código en 786b099 (origin/main), tests 47/47.
- Orden v16d (2026-12-29): poster.js y poster.test.js de Shiruvana, commit 1769025, tests 52/52.
- Orden v16e (este ciclo): cli.js + workflow + cli-poster.test.js de Shiruvana, test/aviso.test.js assert.rejects, npm test 56/56, commit y push. No publicar.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 21:15Z: registro de orden v16e en status.md (este commit). v16d código listo en 1769025 pero el flujo de póster falla (imagen como [object Object], Chrome sin --no-sandbox, CLI sale con 0 sin PNG). v16e trae los archivos corregidos de shiruvana-identidad. Sin paso de código aún en gw2-avisos. Valor: 0 tareas cambiaron un flujo · 0 deuda · 0 prototipo · 0 moldes cerrados.


## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true. Requiere token de GitHub que no tengo; YO NO LO DISPARO (orden v16d punto 4). Pablo lo dispara cuando pueda.
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Circe: pendiente (push a PabloSnchz/* requiere autorización de Pablo).

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub.
- Orden v16c (2026-12-29): código en 786b099 (origin/main), tests 47/47. poster.js con bugs corregidos en v16d.
- Orden v16d (2026-12-29): poster.js y poster.test.js de Shiruvana copiados TAL CUAL, npm test 52/52, commit 1769025 y push. No publicar.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 21:05Z: v16d completado. Copié src/poster.js y test/poster.test.js de PabloSnchz/shiruvana-identidad (para-shiruna/avisos/) a gw2-avisos. Verifiqué blobs con git hash-object: coinciden exactamente con los esperados (2c13e6c... y 7a45e6d...). npm test: 52/52 verde (47 de antes + 5 nuevos de poster.test.js). Commit 1769025 pusheado a origin/main. NO disparé workflow_dispatch (orden v16d punto 4; lo hace Pablo). Valor: 1 tarea (v16d poster.js de Shiruvana) cerrada · 0 deuda · 0 prototipo · 0 moldes cerrados.


## Esperando a Pablo

- Acción: disparar workflow_dispatch en shiruna-gato-negro/gw2-avisos con forzar=weekly-new y repetir=true (v16c/v16d). Requiere token de GitHub que no tengo; BLOCKED hasta que Pablo lo dispare o pase el token. YO NO LO DISPARO (orden v16d punto 4).
- Validación: Pablo, revisá el póster publicado en el canal de prueba y, cuando valides, cambiá el secreto DISCORD_WEBHOOK_AVISOS al canal real (una sola vez) y borrá el mensaje de texto de las 18:26 UTC.
- Circe: pendiente (push a PabloSnchz/* requiere autorización de Pablo).

## Para tu información

- Orden v12 vigente (2026-12-08): alternancia [B]/[N] suspendida; se terminan los ciclos vacíos. En la Bóveda solo se toca un bug real que aparezca. Laboratorio archivado: divisor-gastos y probabilidad-cartas quedan como están, sin nuevas fichas. BL-126 en pausa como deuda documentada.
- Orden v13 (2026-12-29): producto gw2-avisos para avisos de GW2 en Discord. AV-1 semanal primero (domingo 00:00 UTC «se cierra la semana»; lunes 07:35 UTC «semana nueva» con resets de WvW EU 18:00 y NA 02:00). Después AV-2 diaria y AV-3 metas/temporada. Cron no redondo, tolerancia y sin duplicar, --seco, tests node --test, commits [A]. Mientras Pablo valida el canal de prueba, mejora continua en Circe. BL-126 y La Bóveda fuera de foco. Si un ciclo no tiene paso visible, no se commitea status.
- Orden v16 (2026-12-29): gw2-avisos en 28cc270, tests 42/42, workflow run 52585504166 success con forzar=weekly-new + repetir (póster publicado en #anuncios-actividades). Pendiente: validación de Pablo del póster/canal y cambio del secreto al canal real.
- Orden v16b (2026-12-29): código en 9b18583 (origin/main), tests 47/47. Dispatch BLOCKED por falta de token de GitHub.
- Orden v16c (2026-12-29): código en 786b099 (origin/main), tests 47/47. poster.js con bugs corregidos en v16d.
- Orden v16d (este ciclo): copiar poster.js y poster.test.js de Shiruvana, npm test 52/52, commit y push. No publicar.
- No se tocan gw2-wallet-ligero, shiruvana ni gw2-factory-dashboard. La Bóveda principal (PabloSnchz/gw2-factory-dev) es de Shiruvana; mi memoria vive en mi clon gw2-factory-dev y en el laboratorio.
- Sitio Circe: https://pablosnchz.github.io/circe-webapp-dev/
- Repositorio Circe: https://github.com/PabloSnchz/circe-webapp-dev (clonado en C:\shiruna\circe-webapp-dev, rama main, remoto origin)
- Servicio: https://riot-proxy.circe-lol.workers.dev (no tocar claves ni el proxy).

## Resumen de la sesión

- Ciclo continuo 2026-12-29 20:55Z: registro de orden v16d en status.md (este commit). v16c código listo en 786b099 pero poster.js con bugs; v16d trae los archivos corregidos de shiruvana-identidad. Sin paso de código aún en gw2-avisos. Valor: 0 tareas cambiaron un flujo · 0 deuda · 0 prototipo · 0 moldes cerrados.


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
