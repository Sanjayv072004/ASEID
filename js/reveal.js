/* ============================================================
   REVEAL — Scroll reveal effect (12px rise + fade-in)
   ============================================================ */

(function () {
  'use strict';

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var el = entry.target;

      // Stagger children if group
      if (el.classList.contains('reveal-group')) {
        for (var i = 0; i < el.children.length; i++) {
          var child = el.children[i];
          var delay = Math.min(i, 3) * 80;
          child.style.transitionDelay = delay + 'ms';
          child.classList.add('in');
        }
        el.classList.add('in');
      } else {
        el.classList.add('in');
      }

      io.unobserve(el);
    });
  }, { threshold: 0.08 });

  function init() {
    document.querySelectorAll('.reveal, .reveal-group').forEach(function (el) {
      io.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
