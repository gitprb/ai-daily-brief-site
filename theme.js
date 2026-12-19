/**
 * Theme toggle — dark by default, optional light, persisted in localStorage.
 * Injects a segmented toggle bar (Light | Dark) into every page that links this file.
 */
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('adb-theme'); } catch (e) {}
  var theme = (stored === 'light' || stored === 'dark') ? stored
    : (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.setAttribute('data-theme', theme);

  if (document.querySelector('.theme-toggle')) return;

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';

  function build() {
    var bar = document.createElement('div');
    bar.className = 'theme-toggle';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Color theme');

    function seg(label, icon, value) {
      var b = document.createElement('button');
      b.className = 'seg';
      b.type = 'button';
      b.setAttribute('data-theme-value', value);
      b.innerHTML = icon + '<span>' + label + '</span>';
      b.addEventListener('click', function () {
        root.setAttribute('data-theme', value);
        try { localStorage.setItem('adb-theme', value); } catch (e) {}
        sync();
      });
      return b;
    }

    function sync() {
      var cur = root.getAttribute('data-theme');
      var segs = bar.querySelectorAll('.seg');
      for (var i = 0; i < segs.length; i++) {
        var on = segs[i].getAttribute('data-theme-value') === cur;
        segs[i].classList.toggle('active', on);
        segs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }

    bar.appendChild(seg('Light', SUN, 'light'));
    bar.appendChild(seg('Dark', MOON, 'dark'));
    sync();
    document.body.appendChild(bar);
  }

  if (document.body) {
    build();
  } else {
    document.addEventListener('DOMContentLoaded', build);
  }
})();