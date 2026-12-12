# Reproducir y verificar

Desde la raíz del clon con Node.js 22+ y Git. Probado en Windows con Node 24.24.0. Solo se usan módulos integrados.

```sh
node --test
node skills/committer/scripts/verificar.mjs
node skills/documentator/scripts/tablero.mjs --check
git diff --check
```

Las pruebas usan una carpeta temporal. Cubren instalación repetida, sustitución de instrucciones, tablero desactualizado y rechazo de cierres incompletos. Para actualizar la bitácora edita [las fichas](../humano/bitacora/tareas/), ejecuta el comando del tablero sin `--check` y repite los controles. Una verificación correcta informa cero archivos actualizados. Si aparece un nombre de ficha, revisa los campos y el orden de eventos. Abre `docs/humano/bitacora/index.html` y comprueba la navegación entre tablero, ficha y diario. Si aparece una vista manual, respáldala e integra su contenido antes de regenerar.

## Entrega local

1. Revisa las diferencias, archivos nuevos y referencias Markdown. Comprueba que la instalación de destino no tenga cambios locales que quieras conservar.
2. Ejecuta `node install.mjs` y `node install.mjs --check`. Para aislar otra instalación define CODEX_HOME con una ruta absoluta temporal. Sin esa variable se sobrescribe por completo ~/.codex/AGENTS.md y se copian ambas skills en ~/.codex/skills.
3. Abre una sesión nueva y sigue la [prueba de uso](../humano/guias/primer-cambio.md). Un resultado correcto del instalador solo certifica coincidencia de archivos.

El verificador requiere un clon Git y revisa HEAD por defecto. Para revertir, reinstala una revisión conocida y revisa archivos retirados. Para desactivar, restaura tus instrucciones globales desde una copia propia y mueve las carpetas instaladas de Documentator y Committer fuera de skills. Conserva las fichas y guías de cada proyecto.
