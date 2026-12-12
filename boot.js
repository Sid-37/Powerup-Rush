/* Powerup Rush boot: Playgama Bridge first, then saved progress, then the game. Sound effects stream in afterwards. */
(function () {
  'use strict';
  var SFX = ['jump', 'coin', 'powerup', 'die', 'go', 'blip', 'jump2', 'win', 'shield', 'coins', 'reward', 'done', 'hurt', 'smash', 'boom', 'bigboom', 'zap', 'dash', 'deny', 'tick', 'select', 'high', 'pause', 'boss'];
  function progress(p) { try { bridge.setGameLoadingProgress(Math.round(p)); } catch (e) {} }
  function loadSfx() {
    var raw = window.__PR_SFX = window.__PR_SFX || {};
    SFX.forEach(function (k) {
      fetch('audio/sfx/' + k + '.mp3').then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (b) {
        if (!b) return; raw[k] = b; if (window.__PR_SFX_CB) window.__PR_SFX_CB(k, b);
      }, function () {});
    });
  }
  function start() {
    var lang = 'en';
    try { lang = String(bridge.platform.language || 'en').slice(0, 2).toLowerCase(); } catch (e) {}
    window.PR_LANG = lang; /* the game is localised in English only, which is also the fallback */
    progress(20);
    var got = false;
    function go(s) {
      if (got) return; got = true;
      window.__PR_SAVE = s;
      progress(60);
      document.body.classList.remove('boot');
      var g = document.createElement('script');
      g.src = 'game.js';
      g.onload = function () { progress(90); loadSfx(); };
      document.body.appendChild(g);
    }
    try { bridge.storage.get(['save']).then(function (d) { go(d && d[0] != null ? d[0] : null); }, function () { go(null); }); } catch (e) { go(null); }
  }
  try { bridge.initialize().then(start, start); } catch (e) { start(); }
})();
