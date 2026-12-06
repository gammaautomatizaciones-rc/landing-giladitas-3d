(function () {
  var lista = document.getElementById('galeria-lista'), lb = document.getElementById('lb');
  if (!lista || !lb) return;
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
