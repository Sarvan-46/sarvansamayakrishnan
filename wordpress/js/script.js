// script.js
// Handles dot cursor (desktop) and a few small page behaviors.

(function(){
  // Set footer years
  var years = new Date().getFullYear();
  try {
    var els = [document.getElementById('year'), document.getElementById('year2'), document.getElementById('year3'), document.getElementById('year4'), document.getElementById('year5')];
    els.forEach(function(e){
      if(e) e.textContent = years;
    });
  } catch(e){/* ignore */ }

  // Dot cursor: only on fine-pointer non-touch devices
  if (window.matchMedia && window.matchMedia('(pointer: coarse), (hover: none)').matches) {
    // Touch device -> do nothing
    return;
  }

  // Ensure DOM ready
  function ready(fn){
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function(){
    // Create cursor element if not present
    var cursor = document.getElementById('dot-cursor');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.id = 'dot-cursor';
      cursor.className = 'dot-cursor';
      document.body.appendChild(cursor);
    }

    // Position smoothing variables
    var mouseX = window.innerWidth / 2;
    var mouseY = window.innerHeight / 2;
    var cursorX = mouseX;
    var cursorY = mouseY;
    var ease = 0.18;

    window.addEventListener('mousemove', function(e){
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.opacity = '0.98';
    }, { passive: true });

    window.addEventListener('mouseout', function(e){
      if (!e.relatedTarget) cursor.style.opacity = '0';
    });

    function animate(){
      var dx = mouseX - cursorX;
      var dy = mouseY - cursorY;
      if (Math.abs(dx) + Math.abs(dy) > 0.1) {
        cursorX += dx * ease;
        cursorY += dy * ease;
        cursor.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) translate(-50%, -50%)';
      }
      requestAnimationFrame(animate);
    }
    animate();

    // Enlarge cursor when hovering interactive items
    var selector = 'a, button, input, textarea, select, [role="button"], .btn';
    function bindHover() {
      var nodes = document.querySelectorAll(selector);
      nodes.forEach(function(n){
        if (n.__dotBound) return;
        n.__dotBound = true;
        n.addEventListener('mouseenter', function(){ cursor.classList.add('cursor-hover'); });
        n.addEventListener('mouseleave', function(){ cursor.classList.remove('cursor-hover'); });
      });
    }
    bindHover();

    // Observe for dynamic additions
    var mo = new MutationObserver(bindHover);
    mo.observe(document.body, { childList:true, subtree:true });
  });
})();
