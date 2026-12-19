# Auditoría de Elec-LoM (v1.17.1)

Fecha: 18-12-2026. Se revisó la app en el navegador de pruebas (escritorio 1280 px y móvil 375 px), con los siete estilos y los dos modos.

## Qué se comprobó y resultado

| Área | Cómo | Resultado |
|---|---|---|
| Sintaxis JS | `new Function` sobre los 30 ficheros de `js/` y `sw.js` | Sin errores |
| Carga | Scripts de `index.html` frente a ficheros de `js/` | Coinciden |
| Precarga offline | Ficheros del `sw.js` frente a disco | Sin ficheros inexistentes ni sin precargar (≈ 2 MB) |
| Rutas | 43 rutas recorridas, con errores de consola y contenido vacío | Todas cargan, sin excepciones de la app |
| Desbordes | Scroll horizontal en móvil, 27 rutas × 5 estilos, y 21 rutas × 4 combinaciones de los estilos nuevos | Ninguno |
| Contraste (WCAG AA) | Cálculo automático de texto frente a fondo, 7 estilos × 2 modos, 9 rutas | 8 fallos encontrados y corregidos (ver abajo) |
| Accesibilidad | Alt de imágenes, nombres de botones y enlaces, etiquetas de campos, encabezados, objetivos táctiles, `lang`, `main` | 8 campos sin etiqueta, sin enlace de salto, botón de favorito de 32 px: corregidos |
| Seguridad | Datos del usuario insertados con `innerHTML` | Los textos se escapan con `esc()`. La firma se insertaba sin validar: ahora solo admite un PNG en base64 |

## Corregido en esta versión

1. Campos de formulario sin nombre accesible (guía, utilidades, esquemas): ahora se etiquetan automáticamente.
2. Enlace "Saltar al contenido" para teclado y lector de pantalla.
3. Botón de favorito: de 32 a 40 px.
4. Contraste: botón principal de Sobrio y de Futurista, etiqueta de unidad en modo claro, color de las notas verdes, texto secundario del menú en todos los estilos, acento del modo claro.
5. Firma del cliente: se valida el formato antes de mostrarla.

## Pendientes cerrados en v1.17.1

- **Encabezados:** ya no hay saltos de nivel en ninguna ruta (los que quedaban se anuncian con `aria-level` sin cambiar el aspecto).
- **Contenido normativo:** las 52 ITC citadas existen en el texto del BOE y las cifras de los esquemas nuevos (locales de contadores, alumbrado exterior, piscinas, derivación individual, previsión de cargas, motores, tensiones de impulso, tierra, volúmenes del baño) coinciden con `rebt.txt`. Los datos del temario no han cambiado desde la revisión de v1.12.5.
- **APK:** recompilado (v1.17.1, firmado, 65 archivos, todas las referencias de `index.html` presentes). No se pudo ejecutar: el emulador no arranca en este PC por falta de aceleración de hardware.
- **App de escritorio:** reconstruida; el ejecutable arranca y carga la app.
- **Service worker:** el navegador del panel rechaza hasta un service worker de una línea, así que no es un fallo de `sw.js`. Se comprobó con una simulación en Node: instala 64 archivos, ninguno falta en disco, y registra install, activate y fetch.

## Sigue sin verificar

- La APK no se ha ejecutado en un móvil ni emulador.
- El service worker no se ha ejecutado en un Chrome real (solo la simulación).
- Las cifras con origen en normas UNE (no en el REBT) siguen señaladas como tales en la app, pero no se pueden contrastar con el BOE.

## Añadido en v1.17.0

- Los 30 scripts se cargan con `defer` (comprobadas 33 rutas × 8 estilos, sin errores).
- Icono maskable propio (`icon-maskable-512.png`) con margen de seguridad.
- Encabezados corregidos en fichas y Motores; la portada Obra tiene h1 oculto.
- Estilo nuevo Plano y temario con estructura propia en los ocho estilos.

## v1.18.0

- Tres estilos nuevos: Aurora (cristal y degradados), Editorial (periódico con serifa) y Fósforo (terminal verde). Cada uno con portada y temario propios. Comprobados en escritorio y móvil, modo oscuro y claro, sin errores ni desbordes.
