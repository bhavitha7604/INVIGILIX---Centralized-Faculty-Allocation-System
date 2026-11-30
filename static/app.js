/* Adds the blue college header + mobile menu to every inner page */
(function () {
  var sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;
  var bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML =
    '<button class="menu-btn" type="button" aria-label="Open menu">&#9776;</button>' +
    '<span class="topbar-logo">BITM</span>' +
    '<span class="topbar-title">Ballari Institute of Technology &amp; Management</span>' +
    '<span class="topbar-sub">Examination Management</span>';
  document.body.insertBefore(bar, document.body.firstChild);
  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);
  function toggle(open) { document.body.classList.toggle('nav-open', open); }
  bar.querySelector('.menu-btn').addEventListener('click', function () {
    toggle(!document.body.classList.contains('nav-open'));
  });
  overlay.addEventListener('click', function () { toggle(false); });
  sidebar.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
})();