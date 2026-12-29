document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('.site-nav');
  if (!nav) return;
  var btn = nav.querySelector('.menu-btn');
  var groups = Array.from(nav.querySelectorAll('.nav-group'));
  function closeGroups(except) {
    groups.forEach(function (group) { if (group !== except) group.open = false; });
  }
  function setMenu(open) {
    nav.classList.toggle('open', open);
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    }
    if (!open) closeGroups();
  }
  if (btn) {
    btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }
  groups.forEach(function (group) {
    group.addEventListener('toggle', function () { if (group.open) closeGroups(group); });
  });
  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) { closeGroups(); if (nav.classList.contains('open')) setMenu(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var opened = groups.find(function (group) { return group.open; });
    if (opened) {
      opened.open = false;
      opened.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      setMenu(false);
      if (btn) btn.focus();
    }
  });
  // Preserve support for existing pre-launch dialogs if any legacy page still uses them.
  var soon = document.getElementById('soon');
  if (soon && soon.showModal) {
    document.querySelectorAll('[data-soon]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        var form = el.closest('form');
        var typed = form && form.querySelector('input[type=email]');
        var target = soon.querySelector('input[type=email]');
        if (typed && typed.value && target) target.value = typed.value;
        soon.showModal();
      });
    });
    var close = soon.querySelector('.soon-close');
    if (close) close.addEventListener('click', function () { soon.close(); });
    soon.addEventListener('click', function (event) { if (event.target === soon) soon.close(); });
  }
});
