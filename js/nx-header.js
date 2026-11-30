/* Newman Exclusive — header behaviour: shrink on scroll, full-menu drawer, active page highlight */
(function () {
  function init() {
    var header = document.getElementById('nxHeader');
    var burger = document.getElementById('nxBurger');
    var drawer = document.getElementById('nxDrawer');
    var overlay = document.getElementById('nxOverlay');
    var closeBtn = document.getElementById('nxClose');
    if (!header || !burger || !drawer) return;

    function onScroll() { header.classList.toggle('nx-scrolled', window.scrollY > 40); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setOpen(open) {
      document.body.classList.toggle('nx-menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) { closeBtn && closeBtn.focus(); } else { burger.focus(); }
    }
    burger.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    if (overlay) overlay.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nx-menu-open')) setOpen(false);
    });

    var page = window.location.pathname.split('/').pop() || 'index.html';
    var isPost = !document.querySelector('.nx-links a[href="' + page + '"]') &&
                 !document.querySelector('.nx-drawer-links a[href="' + page + '"]') && page !== 'index.html' && page !== 'thank-you.html';
    document.querySelectorAll('.nx-links a, .nx-drawer-links a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === page || (isPost && href === 'blogs.html')) a.classList.add('nx-active');
    });
    document.querySelectorAll('.nx-group').forEach(function (g) {
      var t = g.querySelector('.nx-group-toggle');
      function set(open) { g.classList.toggle('nx-open', open); t.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      t.addEventListener('click', function () { set(!g.classList.contains('nx-open')); });
      if (g.querySelector('a.nx-active')) { g.classList.add('nx-active-group'); set(true); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
