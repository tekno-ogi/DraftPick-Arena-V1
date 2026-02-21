(function () {
  var toggle = document.getElementById('nav-toggle');
  var closeBtn = document.getElementById('mobile-nav-close');
  var mobileNav = document.getElementById('mobile-nav');
  var backdrop = mobileNav && mobileNav.querySelector('.mobile-nav__backdrop');
  var links = mobileNav && mobileNav.querySelectorAll('.mobile-nav__item');

  function openMenu() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    document.body.classList.add('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle) toggle.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  if (links) links.forEach(function (el) { el.addEventListener('click', closeMenu); });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 992) closeMenu();
  });
})();
