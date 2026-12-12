# Let's Cook

Mi entorno de IA reproducible. **Documentator** conserva el contexto y la bitácora de cada proyecto. **[Committer](skills/committer/SKILL.md)** organiza y verifica commits breves con mi identidad de Git.

[Recorrido visual](docs/humano/README.md) · [Tablero](docs/humano/bitacora/README.md) · [Diario](docs/humano/bitacora/diario.md) · [Guía técnica](docs/ia/README.md)

## Instalar en Codex

Con Node.js 22 o superior, desde la raíz de esta copia ejecuta

```sh
node install.mjs
node install.mjs --check
```

El instalador copia ambas skills y agrega las reglas de [Documentator](instructions/documentator.md) y [Committer](instructions/committer.md) a AGENTS.md en CODEX_HOME o, por defecto, ~/.codex. Conserva las demás instrucciones. Al repetirlo reemplaza los archivos homónimos de ambas skills y el bloque administrado. Haz tus cambios en este repositorio y vuelve a instalar.

[Probar en un proyecto](docs/humano/guias/primer-cambio.md) · [Mantenimiento y pruebas](docs/ia/desarrollo.md)
