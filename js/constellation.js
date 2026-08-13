/* ============================================================
   CONSTELLATION — Interactive Node Map Behavior
   ============================================================ */

(function () {
  'use strict';

  var data = {
    'adapt': {
      title: 'Adaptability in IT',
      desc: 'Technology changes continuously, so professionals need to evolve in their stack to navigate Agile environments. Humility and openness to changes are crucial for long-term technical growth.'
    },
    'build': {
      title: 'Working Projects',
      desc: 'Move beyond theory and "paper models." Projects should be built into complete working prototypes or usable models, which is the ultimate proof of concept for any technology or solution.'
    },
    'learn': {
      title: 'Continuous Learning',
      desc: 'Upskilling continuously is fundamental to development in the IT industry. Studying consistently, giving yourself time to rest, and avoiding burn-out helps maintain passion over decades.'
    },
    'use-ai': {
      title: 'AI as an Assistant',
      desc: 'Treat AI as an assistant and instrument of augmentation rather than an enemy. Engineers who lose their jobs are those who refuse to scale themselves alongside automated capabilities.'
    },
    'network': {
      title: 'Professional Networking',
      desc: 'Cultivating a strong professional network and maintaining an active LinkedIn presence are vital. Referrals, recommendations, and industry connections compound in value over a career.'
    },
    'go-deep': {
      title: 'Depth Over Breadth',
      desc: 'Avoid the trap of chasing every rising trend. Choose a core platform or language framework (like React in Farhan\'s case) and explore its depths intensively instead of studying many tools moderately.'
    }
  };

  function initConstellation() {
    var nodes = document.querySelectorAll('.heard-keyword-node');
    var panelTitle = document.getElementById('heard-panel-title');
    var panelBody = document.getElementById('heard-panel-body');
    var panelLabel = document.getElementById('heard-panel-label');

    if (!nodes.length || !panelTitle || !panelBody) return;

    nodes.forEach(function (node) {
      node.addEventListener('click', function () {
        // Toggle active states
        nodes.forEach(function (n) { n.classList.remove('active'); });
        node.classList.add('active');

        // Fetch data based on key
        var key = node.getAttribute('data-key');
        var theme = data[key];
        if (theme) {
          panelTitle.textContent = theme.title;
          panelBody.textContent = theme.desc;
          if (panelLabel) {
            panelLabel.textContent = 'Insight · ' + key.toUpperCase().replace('-', ' ');
          }
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConstellation);
  } else {
    initConstellation();
  }

})();
