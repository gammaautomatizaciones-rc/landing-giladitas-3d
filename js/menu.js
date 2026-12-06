(function () {
  var b = document.getElementById('burger'), n = document.getElementById('nav');
  if (!b || !n) return;
  function set(open) {
    n.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    b.querySelector('use').setAttribute('href', 'img/iconos.svg#' + (open ? 'x' : 'menu'));
  }
  b.addEventListener('click', function () { set(!n.classList.contains('open')); });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.addEventListener('resize', function () { if (innerWidth >= 860) set(false); });
})();
