(function () {
  var lista = document.getElementById('galeria-lista'), lb = document.getElementById('lb');
  if (!lista || !lb) return;
  // Para sumar una foto: copiarla a img/ y agregar una fila acá [archivo, categoría (deco|otros), ancho, alto, descripción]
  var FOTOS = [
    ['maceta-acanalada', 'deco', 1204, 1599, 'Maceta blanca acanalada con una suculenta'],
    ['juguete-gato-patitas', 'otros', 1204, 1600, 'Juguete rosa con huellitas para gatos, con pelotita adentro'],
    ['joyero-cactus', 'deco', 1200, 1600, 'Joyero con forma de cactus verde sobre base de madera'],
    ['botella-nos-deco', 'deco', 963, 1280, 'Botella decorativa azul y dorada impresa en 3D'],
    ['soporte-celu-llavero', 'otros', 720, 1280, 'Soporte para celular violeta con llavero'],
    ['cactus-verde', 'deco', 1204, 1600, 'Cactus verde decorativo con base marrón'],
    ['cascanueces-y-casitas', 'deco', 1204, 1600, 'Figura y casitas blancas decorativas impresas en 3D'],
    ['set-blanco', 'deco', 1204, 1600, 'Set decorativo blanco con arbolito, figura y casita']
  ];
  lista.innerHTML = FOTOS.map(function (f) {
    return '<figure data-c="' + f[1] + '"><button type="button"><img loading="lazy" src="img/' + f[0] + '.jpg" width="' + f[2] + '" height="' + f[3] + '" alt="' + f[4] + '"></button></figure>';
  }).join('');
  var figs = [].slice.call(lista.querySelectorAll('figure')), vis = [], idx = 0;
  var img = document.getElementById('lb-img'), cap = document.getElementById('lb-cap'), wa = document.getElementById('lb-wa');

  // Filtro por categoría
  document.querySelectorAll('[data-f]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.f;
      document.querySelectorAll('[data-f]').forEach(function (o) {
        var on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on);
      });
      figs.forEach(function (fg) { fg.hidden = f !== 'todo' && fg.dataset.c !== f; });
    });
  });

  // Lightbox
  function mostrar(i) {
    vis = figs.filter(function (f) { return !f.hidden; });
    idx = (i + vis.length) % vis.length;
    var el = vis[idx].querySelector('img');
    img.src = el.currentSrc || el.src; img.alt = el.alt; cap.textContent = el.alt;
    wa.href = 'https://wa.me/543853123737?text=' + encodeURIComponent('Hola! Me interesa algo así: ' + el.alt + '. ¿Me pasás info?');
  }
  lista.addEventListener('click', function (e) {
    var f = e.target.closest('figure'); if (!f) return;
    vis = figs.filter(function (x) { return !x.hidden; });
    mostrar(vis.indexOf(f)); lb.showModal();
  });
  document.getElementById('lb-x').onclick = function () { lb.close(); };
  document.getElementById('lb-p').onclick = function () { mostrar(idx - 1); };
  document.getElementById('lb-s').onclick = function () { mostrar(idx + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(idx - 1);
    if (e.key === 'ArrowRight') mostrar(idx + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var d = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(d) > 50) mostrar(idx + (d < 0 ? 1 : -1));
  });
})();
