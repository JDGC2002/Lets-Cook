---
name: committer
description: Organiza y crea Conventional Commits breves para JDGC2002. Aplica al preparar commits, nombrar ramas, integrar cambios o publicar por Git. Verifica identidad, mensaje, firma, atribución y destino antes de subir.
---

# Committer

## Preparar

- Inspecciona `git status -sb`, diferencias normales y preparadas, remoto, rama y seguimiento. Separa resultados independientes. Incluye sus pruebas y documentación. Selecciona rutas o fragmentos explícitos. Conserva cambios ajenos, incluso en el índice. Revisa `git diff --cached --check` y el contenido preparado. Ejecuta las pruebas pertinentes.
- Trabaja en la rama prevista. Cuando necesites crear una, usa nombres funcionales como `feat/exportar-pdf` o `fix/total-carrito`. Nunca uses nombres de asistentes, prefijos automáticos como `codex/` ni referencias a sesiones en ramas, etiquetas o títulos de PR. Si la herramienta creó una rama así para tu trabajo, renómbrala localmente antes del commit, sin pisar ramas existentes. No publiques ni borres una rama ajena.
- En repos personales de JDGC2002 usa exactamente la identidad indicada abajo como autor y committer. No cambies la configuración global. Si el proyecto tiene otra identidad explícita, respétala y verifica manualmente los mismos controles con esa identidad.

## Escribir

Una línea en el idioma del proyecto, preferentemente español. Usa `tipo(ámbito): verbo + objeto`. Omite el ámbito si sobra. Apunta a 50 caracteres o menos, máximo 72. Sin punto final, relleno, emojis, autoría, cuerpo ni trailers. Usa `!` antes de los dos puntos si hay incompatibilidad.

Elige feat para capacidad nueva, fix para corrección, docs para documentación, test para pruebas, refactor para cambios internos sin efecto funcional, perf para rendimiento, style para formato, build para compilación, ci para integración, chore para mantenimiento y revert para reversión. Ejemplos: `fix: evita cobros duplicados` y `feat(cli): exporta informes`.

En PowerShell, establece las cuatro variables solo en el proceso de trabajo para evitar identidades heredadas. En otras shells usa el equivalente. Omite firmas, sign-off, coautores y atribuciones de asistentes. No desactives hooks. Crea solo commits solicitados o previstos por el flujo del proyecto.

```powershell
$env:GIT_AUTHOR_NAME = $env:GIT_COMMITTER_NAME = 'JDGC2002'
$env:GIT_AUTHOR_EMAIL = $env:GIT_COMMITTER_EMAIL = '78421197+JDGC2002@users.noreply.github.com'
git commit --no-gpg-sign --no-signoff -m "fix: evita cobros duplicados"
```

## Verificar y publicar

Ejecuta `node <ruta-de-la-skill>/scripts/verificar.mjs` después de cada commit desde la raíz del proyecto. Por defecto revisa HEAD y la rama activa. Para revisar varios commits pasa sus hashes completos separados por espacios. El script es de lectura. Sin Node revisa `git cat-file commit HEAD`, autor, committer, mensaje completo, ausencia de gpgsig y nombre de rama. Revisa también `git show --stat HEAD`.

Si falla, corrige solo commits propios locales que acabas de crear y vuelve a validar. Nunca reescribas historia publicada ni atribuyas trabajo de terceros al usuario. Si un requisito del remoto es incompatible, explica el bloqueo.

Solo con autorización de publicación, confirma URL y rama de destino, actualiza referencias y revisa todos los commits salientes propios con el verificador. Para una rama existente usa los hashes de `git rev-list origin/main..HEAD` adaptando la base. Para una rama nueva usa la base compartida. Empuja únicamente la rama acordada, sin forzar ni enviar otras referencias. Compara `git rev-parse HEAD` con `git ls-remote origin refs/heads/main` adaptando el destino. Informa cualquier diferencia.
