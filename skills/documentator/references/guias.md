# Dos recorridos por el mismo producto

Mantén estas dos ramas bajo `docs/` en la raíz del repo. Usa Markdown para guías y fichas, HTML para la bitácora, enlaces relativos, nombres estables en minúscula y guiones. Enlaza ambas entradas y el tablero desde el README del proyecto. Separa el estado actual de la historia de las fichas. Si ya existen otras carpetas, respétalas.

## docs/ia/

Escribe para alguien que empieza sin el chat. Deja una ruta de lectura corta hacia el detalle técnico completo.

- `README.md` resume objetivo, alcance real, qué funciona, límites, riesgos, mapa de módulos con rutas y responsabilidades, orden de lectura, tablero y cómo retomar trabajo abierto.
- `arquitectura.md` explica componentes, dependencias, entradas, recorrido de datos y control hasta la salida, persistencia, límites de confianza, invariantes, errores y decisiones con motivo y consecuencias. Enlaza archivos y símbolos concretos.
- `desarrollo.md` permite reproducir desde un clon. Incluye versiones probadas, preparación, variables por nombre, servicios, comandos con directorio de ejecución, resultados esperados, pruebas por área, diagnóstico, entrega y reversión aplicables. Distingue instrucciones propuestas de ejecuciones verificadas.
- `modulos/<tema>.md` cuando la complejidad lo pida. Por capacidad traza un caso real de extremo a extremo, puntos de extensión, contratos con ejemplos válidos y fallidos, esquemas, compatibilidad, migraciones, concurrencia, permisos y casos límite pertinentes. Indica dónde cambiar, qué puede romperse y cómo detectarlo.

Para una API que cambia, sigue productores, consumidores, pruebas y compatibilidad. Para un fallo registra reproducción, causa, solución y prueba de regresión. Para decisiones conserva alternativas relevantes y vínculo a la ficha. Omite apartados inaplicables. Señala incógnitas con un paso de verificación. Evita copiar el código entero.

## docs/humano/

- `README.md` es la portada. En una pantalla ofrece el valor, para quién sirve, estado y límites actuales, una imagen útil y un recorrido de tres a cinco acciones que termine con un resultado observable. Enlaza el tablero y las guías por objetivo.
- `guias/<objetivo>.md` incluye al menos un recorrido concreto. Empieza por lo que se logra, usa pasos con nombres reales, un ejemplo y cómo reconocer el éxito. Añade una dificultad frecuente si ayuda. Divide por objetivo cuando se pierda claridad. Apunta a menos de 150 palabras por página.
- `imagenes/` guarda capturas propias vigentes con datos seguros, texto alternativo y pie útil. En apps muestra la pantalla principal y el resultado del flujo. Para CLI o sistemas sin interfaz usa salida real anonimizada o un diagrama SVG local del flujo. Incluye un diagrama legible de pocas etapas en la portada o la guía. Si no puedes capturar una interfaz, etiqueta el esquema como tal y registra la captura pendiente. Nunca presentes un diseño como funcionalidad existente.
- `bitacora/index.html` reúne tablero y diario a partir de las fichas en `bitacora/tareas/`. Enlaza desde el recorrido a la ficha solo si aclara una limitación.

Comprueba que un humano pueda anticipar el resultado antes de probarlo y que otro agente sepa reproducirlo y localizar el cambio sin preguntar. Actualiza capturas obsoletas y elimina de la descripción actual las promesas aún en Ideas.
