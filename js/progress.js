/* ============================================================
   PROGRESS BAR — 2px brass reading indicator
   ============================================================ */

(function () {
  'use strict';

  var bar = document.getElementById('reading-progress');
  if (!bar) return;

  function updateProgress() {
    var scrollTop  = window.scrollY;
    var docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    var progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();
