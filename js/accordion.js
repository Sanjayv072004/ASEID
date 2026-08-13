/* ============================================================
   ACCORDION — Expandable Interview QA Toggle
   ============================================================ */

(function () {
  'use strict';

  function init() {
    document.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var accordion = trigger.closest('.accordion');
        if (!accordion) return;

        var isOpen   = accordion.classList.contains('open');
        var content  = accordion.querySelector('.accordion__content');
        var body     = accordion.querySelector('.accordion__body');

        if (isOpen) {
          // Close
          content.style.maxHeight = content.scrollHeight + 'px';
          requestAnimationFrame(function () {
            content.style.transition = 'max-height 300ms cubic-bezier(0.22,1,0.36,1)';
            content.style.maxHeight  = '0';
          });
          accordion.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          // Open
          content.style.maxHeight = '0';
          accordion.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(function () {
            content.style.transition = 'max-height 300ms cubic-bezier(0.22,1,0.36,1)';
            content.style.maxHeight  = body.scrollHeight + 'px';
          });
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
