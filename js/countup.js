/* ============================================================
   COUNT-UP — Metric number animation
   ============================================================ */

(function () {
  'use strict';

  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      co.unobserve(entry.target);

      var el    = entry.target;
      var raw   = el.dataset.count;
      var fmt   = el.dataset.fmt || 'plain';   // 'pct' | 'plus' | 'usd-plus' | 'plain'
      var dur   = 800; // ms

      if (!raw) return;

      var target = parseFloat(raw);
      var start  = performance.now();

      function easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function step(now) {
        var progress = Math.min((now - start) / dur, 1);
        var eased    = easeOut(progress);
        var value    = target * eased;

        switch (fmt) {
          case 'pct':
            el.textContent = Math.round(value) + '%';
            break;
          case 'plus':
            el.textContent = Math.round(value) + '+';
            break;
          case 'usd-plus':
            el.textContent = '$' + Math.round(value).toLocaleString() + '+';
            break;
          default:
            el.textContent = Math.round(value);
        }

        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }, { threshold: 0.2 });

  function init() {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      co.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
