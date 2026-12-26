// Runs before the game: the loading bar, plain words when the game cannot start, and no browser gestures on top of it.
// The game calls window.PROGRESS(0..1); 1 means the first picture is on screen.
(function () {
  var d = document, root = d.documentElement, bar = d.getElementById('bar'), fail = d.getElementById('fail'), live = false, at = 0, gl = null;
  function done() { if (live || window.NOGL) return; live = true; fail.hidden = true; root.classList.add('live'); }
  function show(text) { if (live || !fail.hidden) return; d.getElementById('why').textContent = text; fail.hidden = false; }
  window.PROGRESS = function (p) {
    at = Math.max(at, Math.min(1, +p || 0)); bar.style.transform = 'scaleX(' + at + ')'; bar.className = at < .6 ? 'busy' : '';
    if (at >= 1) requestAnimationFrame(done);
  };
  d.getElementById('retry').onclick = function () { location.reload(); };
  try { gl = d.createElement('canvas').getContext('webgl2'); } catch (e) { /* none */ }
  if (!gl) { window.NOGL = 1; show('This browser cannot draw the game. Open the page in Safari, Chrome or Firefox, or update your browser.'); }
  else { var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); }
  var stuck = 'The game could not start here. Try again, or open the page in Safari, Chrome or Firefox.';
  addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') return;
    show(e.target && e.target.src ? 'The connection dropped while loading. Try again.' : stuck);
  }, true);
  addEventListener('unhandledrejection', function () { show(stuck); });
  ['contextmenu', 'gesturestart', 'selectstart', 'dragstart', 'dblclick'].forEach(function (type) {
    d.addEventListener(type, function (e) { e.preventDefault(); }, { passive: false });
  });
})();
