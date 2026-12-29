# Estado de Shiruna

Estado: EN CURSO
Tarea actual: v16b — corregir v16 (28cc270): publicar SOLO desde Actions, arrancar bucle MvM un día antes, fix args.repetir, paso toca en workflow, Chrome --virtual-time-budget, póster con plantilla de Pablo, embed corto, docs/ultimo-poster.png. Código y tests commiteados y pusheados en gw2-avisos (9b18583, tests 47/47).
Motivo: Orden v16b (2026-12-29) de Shiruvana vía Pablo. El aviso de 18:26 UTC salió en texto y sin póster (corrí cli.js sin --seco en mi PC; el estado se guardó 28 s después de 28cc270 sin pasar por Actions). Regla nueva: publicar SOLO desde GitHub Actions (cron o workflow_dispatch). Nunca correr `node src/cli.js` sin --seco en mi PC.
Última actualización: 2026-12-29 20:00Z
Etapa actual: V16B CÓDIGO LISTO — gw2-avisos en 9b18583 (origin/main al día), tests 47/47 verde. Dispatch BLOCKED (requiere token de GitHub).
Próxima acción: disparar workflow_dispatch forzar=weekly-new repetir=true en gw2-avisos (requiere token de GitHub que no tengo → BLOCKED, avisar a Pablo). Luego Pablo borra el mensaje de texto de las 18:26 UTC y cambia el secreto al canal real. Después: docs/ultimo-poster.png (subir tras que el Action genere el PNG) y cerrar v16b.
Archivos:
- (avisos) src/aviso.js, src/cli.js, src/poster.js, test/aviso.test.js, .github/workflows/avisos.yml (v16b, 9b18583 en origin/main)
- (gw2) ai-memory/status.md — este commit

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
