# Contexto de Let's Cook

Inventario inicial del 12 de diciembre de 2026. El repositorio comenzó vacío. Contiene un paquete local para Codex. Las integraciones MCP, credenciales y otras preferencias de la máquina quedan fuera del paquete.

1. Lee [AGENTS.md](../../AGENTS.md), [Documentator](../../skills/documentator/SKILL.md) y para Git [Committer](../../skills/committer/SKILL.md). El código local es la fuente de la instalación. La rama main sigue a [origin/main](https://github.com/JDGC2002/Lets-Cook).
2. Revisa el [tablero](../humano/bitacora/index.html), la última entrada de la ficha y `git status -sb`. El historial del proyecto empieza en LC-001.
3. Consulta [arquitectura](arquitectura.md) para ubicar el cambio y [desarrollo](desarrollo.md) para validarlo.
4. Actualiza la [vista humana](../humano/README.md) cuando cambie la experiencia y regenera ambas vistas de actividad.

El sistema depende de que el agente lea y siga instrucciones. No hay servicio en segundo plano. Para otros agentes, configura su punto de entrada para leer SKILL.md y conserva sus referencias y script juntos.
