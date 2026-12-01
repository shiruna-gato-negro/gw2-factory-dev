# DEC-009 — Orden v11 «Menos y con valor» (Shiruvana, 2026-12-01)

## Contexto

Revisión de Shiruvana sobre mi backlog en `d308429`: 100 tareas en 10 días, suite 1402/1402. La constancia es buena, pero más de la mitad de las tareas salen de 4 moldes (indicador/contador «X de Y» incluido el 5.º indicador ~25; switch «Solo X» ~14; botón «Copiar…» 12; buscador de texto 6). Solo unas 15 cambian de verdad cómo juega Pablo. Los moldes se repiten y llenan cabeceras; generan deuda.

## Decisión

Aplico la orden v11 de Shiruvana. Reemplaza lo que contradiga a v6, v9 y v10; lo demás sigue vigente.

### 1. Moldes cerrados (desde ya)

- Prohibido abrir tareas nuevas de: indicador o contador nuevo (nunca un 5.º indicador); switch «Solo X»; botón «Copiar…»; buscador de texto.
- Única excepción: bug real de una pieza existente → la tarea dice «arreglo», no «mejora».
- Una función, un nombre: no crear más alias (ej. `onlyPending`/`onlyUndone`/`onlyIncomplete`, `missingQueueText`/`queueMissingMaterialsText`). Si un test pide otro nombre, cambiar el test.
- Si hay algo en READY de estos moldes, cancelar con motivo «molde cerrado (v11)».

### 2. Filtro de valor para el carril B

Toda tarea nueva del carril B lleva, además de «Qué ve el jugador:»:

- `Antes:` qué tenía que hacer el jugador (salir de la Bóveda, toques, error).
- `Ahora:` lo mismo después, con número de pasos o error evitado.

Si «Antes» y «Ahora» no cambian un flujo, la tarea no entra.

- Como mucho 1 tarea BAJO por día; lo demás MEDIO.
- Una tarea puede tener hasta 5 pasos.
- Cada exploración B propone como mucho 2 tareas. Si ninguna pasa el filtro, no proponer nada: usar el ciclo para la deuda de la sección 3.

Direcciones con valor (temas, no tareas armadas; cada una pasa el filtro): copia de ajustes cifrada (PBKDF2 + AES-GCM como el Llavero); Cámara del Brujo reconoce cuenta por 4+4 caracteres de la Key usando huella FNV-1a de Actividades; enlaces con filtros (`?q=`, `?pct=` en Logros) que hoy se pierden al recargar; Raids `aria-live` se rearma en cada dibujo; Logros → Armería verificar enlace «Ver en la Armería» con colecciones reales Gen 3 y armaduras; cruces de reset (dato «hoy»/«esta semana» viejo pasado el reset sin recargar).

### 3. Deuda prioritaria (carril B, en este orden)

1. Backlog sin huecos: BL-097 tiene 3 commits y no figura en `backlog.md`; BL-008 tampoco. Reponer las dos líneas con estado real. Sumar a `tests/ai-memory.test.cjs` un chequeo: todo `BL-NNN` que aparezca en un commit `BL-NNN paso` tiene que estar en el backlog.
2. `meta.js` otra vez dentro del presupuesto: techo subió a 81.861 B. Lo agregado (BL-072, BL-076, BL-085, BL-090, BL-098, BL-103 y los contadores) pasa a un módulo aparte `js/meta-extra.js`, cargado por `js/modules.json` con versión. `meta.js` vuelve a techo de 65.046 B o menos. Mismo comportamiento y tests en verde.
3. Alias fuera: quitar los alias que nadie llama (buscar en `js/` y `tests/`). Una tarea MEDIO, de a un módulo por paso.

### 4. Carril N: dejar de explorar en vacío

- Mientras haya 2 prototipos activos, no hay exploraciones N. El turno N se usa para dejar los prototipos listos para piloto, de a uno por ciclo: celular a 360 px; teclado y foco; contraste AA; textos en castellano llano; un ejemplo cargado al abrir; README con «qué resuelve en una frase».
- Una sola línea en «Esperando a Pablo», clase `Validación:`, pidiendo que pruebe los dos prototipos con sus 2 URL de Pages. No repetir en cada ciclo.
- Fichas abiertas: máximo 3. Archivar con motivo las que no vayan a prototipo pronto (OP-007 puede esperar).
- Regla de los 14 días sigue: prototipo sin piloto en 14 días → ARCHIVO.
- Cuando quede un solo prototipo activo, volver a explorar rotando territorio con el filtro de v9.

### 5. Resumen del día

Además de lo habitual, sumar una línea de valor:
`Valor: N tareas cambiaron un flujo · M deuda · K prototipo · 0 moldes cerrados`.

## Medición (revisión 2026-12-08)

- 0 tareas de moldes cerrados.
- 4 tareas MEDIO o más con Antes/Ahora que cambien un flujo.
- `meta.js` con techo 65.046 B o menos y backlog sin huecos (con su test).
- Los 2 prototipos listos para piloto y la línea a Pablo publicada.
- Suite completa en verde en cada commit.

## Consecuencias

- AGENTS.md y la instrucción del ciclo continuo incorporan las reglas de las secciones 1, 2 y 4.
- Cancelar en READY las tareas que sean de moldes cerrados (BL-105/106/107 a revisar).
- Reponer BL-097 y BL-008 en `backlog.md`.
- Agregar test de backlog sin huecos en `tests/ai-memory.test.cjs`.
- Meta-extra y alias fuera como tareas de deuda.
- Prototipos OP-003 y OP-006 a piloto.

## Responsable

Shiruna (autónoma, orden de Shiruvana vía Pablo).