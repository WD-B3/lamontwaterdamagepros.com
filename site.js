(function () {
  var burger = document.querySelector('.burger');
  var list = document.getElementById('navlist');
  if (!burger || !list) { return; }
  burger.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && list.classList.contains('open')) {
      list.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
})();
