# Bitácora del proyecto

Una ficha por resultado verificable en `docs/humano/bitacora/tareas/CLAVE-001.md`. Reutiliza el prefijo del proyecto o elige 2–10 letras ASCII mayúsculas. Usa el siguiente número libre con mínimo tres dígitos, comprueba colisiones antes de integrar y nunca recicles identificadores. Agrupa ajustes de una misma entrega. Divide entregas independientes y enlaza dependencias por ID. La ficha es la fuente del tablero y del diario.

## Carriles en orden

| Carril | Cuándo usarlo | Salida |
|---|---|---|
| Ideas futuras | Posibilidad sin compromiso | Al priorizar, pasa a Por hacer |
| Por hacer | Acordada, ejecutor por asignar | Asigna el siguiente paso |
| Pendientes IA | Lista para que la IA empiece o retome | Al comenzar pasa a En progreso IA |
| Pendientes de mí | El dueño debe decidir, revisar o actuar | Especifica la pregunta o acción y retoma al recibir respuesta |
| Pendientes externos | Falta un tercero, servicio o evento fuera del equipo | Identifica dependencia y condición para reanudar |
| En progreso | La persona está trabajando activamente | Registra entrega, bloqueo o traspaso |
| En progreso IA | El agente está ejecutando o verificando | Al detenerse deja el siguiente turno claro |
| Hecho | Aceptación cumplida con evidencia | Reabre si falla, conservando historia |

El carril refleja quién puede avanzar ahora. Usa un solo carril. Si hay varios bloqueos, registra todos y muestra el primero que desbloquea trabajo. Nunca supongas actividad humana. Si queda trabajo autorizado y viable, continúa. Una cola de IA no inicia procesos automáticos. Para descartar una idea conserva la ficha con la decisión explícita como resultado y cierre «Descartada» en el título, sin indicar que se implementó.

## Plantilla exacta

```md
# APP-001 Mostrar el total del carrito

Prioridad: P1
Responsable: IA
Siguiente: Probar el carrito vacío y verificar el redondeo.

## Objetivo
Ver el precio final antes de pagar.

## Aceptación
- [ ] El total coincide con la suma y vale cero al vaciar.

## Evidencia
Falta ejecutar la prueba del carrito.

## Diario
- 2026-12-12 | IA | Pendientes IA | Se acordó incluir descuentos.
- 2026-12-12 | IA | En progreso IA | Se conectó la vista al cálculo de precios.
```

Sustituye el ejemplo. Prioridades P0 urgente, P1 alta, P2 normal por defecto, P3 baja. Responsable identifica a quien tiene el siguiente turno o quien cerró. Siguiente es una acción concreta, «Ninguna» al cerrar. Usa texto simple en título y campos. Enlaza pruebas, archivos o decisiones en Evidencia. Marca criterios solo tras comprobarlos. Una prueba pendiente que condiciona la aceptación impide cerrar.

El diario es cronológico y acumulativo. Añade una línea por transición y por cambio significativo aunque siga en el mismo carril. Fecha local ISO, actor real, carril resultante y cambio con motivo o resultado. No uses barras verticales internas. La última línea determina el estado. Si corriges un registro, añade una aclaración. Registra alcance, archivos clave y comprobaciones sin transcribir cada edición.

## Publicar localmente

Desde la raíz ejecuta `node <ruta-de-la-skill>/scripts/tablero.mjs` y repite con `--check`. Sustituye la ruta por el directorio que contiene SKILL.md. El script usa la plantilla vecina `bitacora.html` y genera `docs/humano/bitacora/index.html` con los ocho carriles, filtros, fichas completas y el diario en `index.html#diario`. Enlaza estas dos vistas. Usa como nombre del proyecto el primer título de nivel uno del README raíz.

Abre el HTML localmente en un navegador con JavaScript. Verifica tarjetas, filtros, evidencia y diario. Mantén la bitácora consultable sin servidor ni recursos externos. Edita las fichas y regenera. Al migrar un tablero previo conserva su historial, actualiza enlaces y retira únicamente vistas generadas sustituidas. Si falta Node, conserva las fichas al día y señala la regeneración HTML pendiente. No crees un segundo tablero en Markdown.
