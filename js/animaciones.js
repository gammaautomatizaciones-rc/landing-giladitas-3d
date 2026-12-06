(function () {
  var els = [].slice.call(document.querySelectorAll('[data-r]'));
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  // Escalonado: tope de 6 pasos por grupo para que no se arrastre
  els.forEach(function (e) {
    var i = [].indexOf.call(e.parentNode.children, e);
    e.style.setProperty('--d', Math.min(i, 6));
  });
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  els.forEach(function (e) { io.observe(e); });
  // Header con sombra al scrollear
  var top = document.getElementById('top');
  addEventListener('scroll', function () {
    top.style.boxShadow = scrollY > 8 ? '0 6px 24px #00000066' : 'none';
  }, { passive: true });
})();
