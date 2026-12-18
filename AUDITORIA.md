# Auditoría de Elec-LoM (v1.17.0)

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

## No verificado o pendiente

- **Service worker:** el navegador de pruebas muestra "unknown error when fetching the script" al registrarlo. `sw.js` se sirve bien (200), así que parece una limitación de ese navegador. No se ha comprobado en Chrome ni en el APK.
- **Encabezados:** corregido el salto de h1 a h3 en las fichas del temario y en Motores. Queda uno en la página "Acceso a instalador y examen" (una tarjeta con h3 antes del primer h2).
- **Contenido normativo:** no se ha vuelto a revisar en esta auditoría. La revisión contra el texto del BOE se hizo antes (versión consolidada con última modificación 3-9-2025).
- **APK y escritorio:** no se han probado en esta auditoría.

## Añadido en v1.17.0

- Los 30 scripts se cargan con `defer` (comprobadas 33 rutas × 8 estilos, sin errores).
- Icono maskable propio (`icon-maskable-512.png`) con margen de seguridad.
- Encabezados corregidos en fichas y Motores; la portada Obra tiene h1 oculto.
- Estilo nuevo Plano y temario con estructura propia en los ocho estilos.
