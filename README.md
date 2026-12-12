# Let's Cook

Mi entorno de IA reproducible. La primera pieza es **Documentator**, una skill para que cada proyecto conserve su contexto, su guía visual y su historial en Git.

[Recorrido visual](docs/humano/README.md) · [Tablero](docs/humano/bitacora/README.md) · [Diario](docs/humano/bitacora/diario.md) · [Guía técnica](docs/ia/README.md)

## Instalar en Codex

Con Node.js 22 o superior, desde la raíz de esta copia ejecuta

```sh
node install.mjs
node install.mjs --check
```

El instalador copia [Documentator](skills/documentator/SKILL.md) y agrega [estas instrucciones](instructions/documentator.md) a AGENTS.md en CODEX_HOME o, por defecto, ~/.codex. Conserva las demás instrucciones. Al repetirlo reemplaza los archivos homónimos de la skill y el bloque administrado. Haz tus cambios en este repositorio y vuelve a instalar.

[Probar en un proyecto](docs/humano/guias/primer-cambio.md) · [Mantenimiento y pruebas](docs/ia/desarrollo.md)
