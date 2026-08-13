/* ============================================================
   MOTION ENGINE — Interactive connected node graphics in Hero canvas
   ============================================================ */

(function () {
  'use strict';

  function initHeroCanvas() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var nodes = [];
    var maxNodes = 60;
    var mouse = { x: null, y: null, radius: 140 };

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    // Create nodes
    for (var i = 0; i < maxNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
        // Alternate colors between Gold and Cyan
        color: Math.random() > 0.5 ? '#C5A059' : '#00A3C4'
      });
    }

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle technical grid/circuit lines in the background
      ctx.strokeStyle = 'rgba(250, 248, 245, 0.015)';
      ctx.lineWidth = 1;
      var gridSize = 48;
      for (var x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (var y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Update and draw nodes
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];

        // Move nodes
        n.x += n.vx;
        n.y += n.vy;

        // Boundaries bounce
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        // Mouse interaction (gentle attraction / alignment)
        if (mouse.x !== null && mouse.y !== null) {
          var dx = n.x - mouse.x;
          var dy = n.y - mouse.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            var force = (mouse.radius - dist) / mouse.radius;
            n.x += (dx / dist) * force * 1.2;
            n.y += (dy / dist) * force * 1.2;
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        // Draw connections between close nodes
        for (var j = i + 1; j < nodes.length; j++) {
          var n2 = nodes[j];
          var dx = n.x - n2.x;
          var dy = n.y - n2.y;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            var alpha = ((110 - dist) / 110) * 0.14;
            // Draw connection with matching color style
            ctx.strokeStyle = n.color === '#C5A059' ? 'rgba(197, 160, 89, ' + alpha + ')' : 'rgba(0, 163, 196, ' + alpha + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  // Initial loading bind
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroCanvas);
  } else {
    initHeroCanvas();
  }

})();
