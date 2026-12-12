# Cómo se propaga un cambio

## Historial de Git

El instalador sincroniza también [Committer](../../skills/committer/SKILL.md) y añade [su regla](../../instructions/committer.md) al final del archivo global. El [verificador](../../skills/committer/scripts/verificar.mjs) lee la rama actual y los objetos Git sin modificar referencias. Comprueba la identidad personal, la ausencia de firma y la estructura del mensaje. Sale con error ante una discrepancia. El agente revisa el contenido y el destino por separado. El instalador no crea hooks.

## Instalación

[install.mjs](../../install.mjs) resuelve la fuente desde su propia URL y el destino desde CODEX_HOME o el hogar del usuario. `sync` recorre los archivos de texto de [la skill](../../skills/documentator/SKILL.md), incluida la [metadata](../../skills/documentator/agents/openai.yaml). Compara el contenido y encola diferencias. Reemplaza todo el AGENTS.md global con las reglas de Documentator y Committer en ese orden. Si falta una regla o está vacía, se detiene antes de escribir.

La copia permite que Codex funcione aunque muevas el clon. Cambiar la fuente requiere reinstalar. No se purgan archivos antiguos. Usa destinos de confianza y UTF-8. Las escrituras son secuenciales, sin bloqueo ni reversión automática. Tras una interrupción vuelve a instalar y verifica.

## De petición a diario

El agente interpreta la regla, contrasta el proyecto y edita guías y fichas. El [contrato de guías](../../skills/documentator/references/guias.md) define el contenido. El [contrato de fichas](../../skills/documentator/references/bitacora.md) define el formato y las transiciones.

[tablero.mjs](../../skills/documentator/scripts/tablero.mjs) usa el directorio de trabajo del proyecto. Lee todas las fichas Markdown, valida secciones, criterios y fechas, obtiene el carril del último evento y ordena tarjetas por prioridad e ID. El diario agrupa por día descendente. Dentro del día el orden entre fichas es determinista por ID descendente, sin precisión horaria. [La plantilla](../../skills/documentator/scripts/bitacora.html) recibe JSON con el carácter < escapado y genera un único HTML autónomo. La página escapa el texto de las fichas y resuelve la evidencia relativa desde tareas/. Los filtros actúan sobre las tareas actuales. El diario muestra todas las transiciones de las tareas seleccionadas.

Un carril desconocido o un criterio abierto en Hecho impide generar ambas vistas. El marcador tras el doctype distingue archivos generados de archivos manuales. El agente comprueba el significado de la evidencia y la validez del traspaso. Si cambias los carriles, adapta contrato, script, guía humana y pruebas a la vez. Conserva compatibilidad con los eventos históricos. Ante ediciones paralelas integra fichas primero y regenera al final.
