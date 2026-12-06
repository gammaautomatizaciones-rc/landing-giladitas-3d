# TREE — GILADITAS-WEB

```
index.html            página única (secciones: inicio, que-hacemos, galeria, como-pedir, a-pedido, navidad, preguntas, contacto)
404.html              página de error (autónoma, usa img/logo.jpg y favicon.svg)
favicon.svg
css/base.css          variables, tipografía, header/menú, botones, hero
css/secciones.css     tarjetas, pasos, dos columnas, FAQ, contacto, footer, botón WhatsApp, animaciones de entrada
css/galeria.css       filtros, grilla de fotos, lightbox
js/menu.js            menú hamburguesa
js/galeria.js         filtro por categoría + lightbox (flechas, swipe, "Consultar por este")
js/animaciones.js     entradas con IntersectionObserver (clase .in sobre [data-r]) + sombra del header
img/                  fotos (13) + logo.jpg + iconos.svg (sprite, se usa con <use href="img/iconos.svg#id">)
```

## RELACIONES
- `index.html` carga los 3 CSS y los 3 JS (`defer`). Un script inline en `<head>` pone `class="js"` en `<html>`: sin esa clase los `[data-r]` se ven normales.
- `galeria.js` lee los `<figure data-c>` de `#galeria-lista` y los controles `[data-f]`; el lightbox es el `<dialog id="lb">` de `index.html`.
- `menu.js` cambia el icono del botón (`#burger`) en `img/iconos.svg`.
- `og:image` apunta a la URL absoluta de `img/mesa-navidena.jpg`; si cambia la URL del sitio, cambiarla.
