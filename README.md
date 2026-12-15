# ROSĒ app móvil

Prototipo web móvil (HTML, CSS y JS sin dependencias de build).

## Estructura
- `index.html` pantallas (Inicio, menú desplegable, Nosotros, Menú, Alimentos, Bebidas, Postres, Rewards, código QR)
- `css/styles.css` estilos y colores (variables en `:root`)
- `js/app.js` navegación por hash, carta (objeto `CARTA`), saludo por hora y lógica de Rewards
- `assets/` ilustraciones vectoriales de Menú y Nosotros

## Personalizar
- Usuario: `USUARIO` al inicio de `js/app.js` (nombre y puntos).
- Puntos: `ROSE.sumarCompra(monto)` suma 1 punto por cada $20 MXN.
- Tipografía: agrega tu `@font-face` de **Niveau Grotesk** (300, 400, 500, 700) en `css/styles.css`; mientras tanto se usa Hanken Grotesk desde Google Fonts.

## Publicar con GitHub Pages
Sube la carpeta al repositorio, ve a Settings > Pages y elige la rama y la carpeta raíz. Para verlo local: `python3 -m http.server`.
