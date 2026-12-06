# TREE — GILADITAS-WEB
> Estructura auto-generada por generate-tree.py. Las notas entre parentesis
> y la seccion '## RELACIONES' se PRESERVAN entre regeneraciones.

```
GILADITAS-WEB/
├── [css]
│   ├── base.css
│   ├── galeria.css
│   └── secciones.css
├── [img]
│   ├── botella-nos-deco.jpg
│   ├── cactus-verde.jpg
│   ├── cascanueces-y-casitas.jpg
│   ├── iconos.svg
│   ├── joyero-cactus.jpg
│   ├── juguete-gato-patitas.jpg
│   ├── logo.jpg
│   ├── maceta-acanalada.jpg
│   ├── set-blanco.jpg
│   └── soporte-celu-llavero.jpg
├── [js]
│   ├── animaciones.js
│   ├── galeria.js
│   └── menu.js
├── 404.html
├── CLAUDE.md
├── favicon.svg
├── index.html
└── TREE.md
```

## RELACIONES
- `index.html` carga los 3 CSS y los 3 JS (`defer`). Un script inline en `<head>` pone `class="js"` en `<html>`: sin esa clase los `[data-r]` se ven normales.
- `galeria.js` arma los `<figure>` desde el arreglo `FOTOS` (un solo lugar para sumar fotos) dentro de `#galeria-lista` y los controles `[data-f]`; el lightbox es el `<dialog id="lb">` de `index.html`.
- `menu.js` cambia el icono del botón (`#burger`) en `img/iconos.svg`.
- `og:image` apunta a la URL absoluta de `img/maceta-acanalada.jpg`; si cambia la URL del sitio, cambiarla.
