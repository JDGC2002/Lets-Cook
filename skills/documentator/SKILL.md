---
name: documentator
description: Mantén en docs/ del repositorio la guía técnica para agentes, la guía visual humana y la bitácora Kanban en HTML. Úsala al iniciar o retomar proyectos, implementar cambios, registrar ideas, decisiones y bloqueos o revisar el estado del trabajo.
---

# Documentator

En cada solicitud identifica el repositorio y si cambia algo duradero. Respeta el alcance, la privacidad y el modo de solo lectura. Para consultas sin cambio consulta lo necesario y responde sin generar actividad ficticia. Nunca registres conversaciones, secretos ni datos personales de prueba.

## Ciclo de trabajo

1. Lee las instrucciones locales, `docs/ia/README.md`, las fichas relevantes de `docs/humano/bitacora/tareas/` y el estado de `docs/humano/bitacora/index.html`. Contrasta con el código, pruebas y cambios locales. Distingue el trabajo ajeno. Si hay varios repos, sigue el ciclo por separado en los afectados.
2. En el primer trabajo con escritura crea la estructura de [guías](references/guias.md). Conserva documentación previa, enlaza lo que ya sirve y evita migraciones destructivas. Declara qué cubre el inventario inicial y los vacíos comprobables. No reconstruyas historia sin evidencia.
3. Sigue [bitácora](references/bitacora.md) para crear o retomar la ficha antes de actuar. Registra cambios de carril y avances significativos a medida que ocurren, incluido un bloqueo antes de interrumpir. Una idea explícita se registra sin ejecutarla. Una pregunta que solo busca entender algo no cambia el tablero.
4. Con cada cambio revisa ambas guías según [guías](references/guias.md). Actualiza las secciones afectadas en la misma entrega. Una refactorización interna puede dejar intacta la guía humana. Un cambio solo documental también deja rastro en la ficha correspondiente, sin abrir otra para documentar la bitácora.
5. Antes de responder, contrasta el resultado con la aceptación, registra evidencia o límites y próxima acción. Regenera y verifica el HTML del tablero y del diario, revisa enlaces, imágenes, ejemplos y diferencias locales. Corrige inconsistencias dentro del alcance. Si faltan permisos o pruebas, informa qué quedó pendiente. En el cierre enlaza la ficha o tablero cuando haya cambios y destaca lo que requiere atención del responsable.

Usa el idioma del proyecto, por defecto español. Conserva rutas, campos y nombres de carril para poder compartir herramientas entre proyectos.
