/* ───────── real-time sheet: a quiet backdrop — a screen between signals ─────────
   A toned-down mint field, almost empty: tiny specks blink in and out (sometimes a small cluster),
   now and then a hairline scan line flashes top to bottom, and the whole field breathes faintly.
   While a plan shows behind the searches, all of it steps away and only the plain paper and grain stay. */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var stage = sec.querySelector('.statement-sticky'); if (!stage) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css =
    '.trend .tr-hands,.trend .tr-noise,.trend .tr-ghost,.trend .tr-glow,.trend .tr-nums,.trend .tr-grid,.trend .tr-term,.trend .tr-tint{display:none!important}' +
    '.tr-mesh{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:#a9bab5;transition:background-color 1.2s ease}' +
    '.tr-mesh:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 75% 70% at 50% 46%,rgba(214,226,222,.42) 0%,rgba(214,226,222,0) 62%),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(52,72,67,.22) 100%);transition:opacity 1.2s ease}' +
    '.tr-mesh canvas{position:absolute;inset:0;width:100%;height:100%;transition:opacity 1.2s ease}' +
    'html.tr-pv .tr-mesh{background-color:#c4d4d0}html.tr-pv .tr-mesh canvas,html.tr-pv .tr-mesh:before{opacity:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var mesh = document.createElement('div'); mesh.className = 'tr-mesh'; mesh.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); mesh.appendChild(cv);
  stage.insertBefore(mesh, stage.firstChild);
  var ctx = cv.getContext('2d');

  var W = 0, H = 0, DPR = 1;
  function size() {
    var r = stage.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (Math.round(r.width) === W && Math.round(r.height) === H && d === DPR) return;
    W = Math.round(r.width); H = Math.round(r.height); DPR = d;
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  var specks = [], lines = [], pulse = 0, nextPulse = 3 + Math.random() * 5, last = 0;
  function speck(x, y) {
    var dark = Math.random() < 0.22;
    specks.push({ x: x, y: y, s: Math.random() < 0.8 ? 1.2 : 2, life: 0.25 + Math.random() * 1.6, age: 0,
      c: dark ? '38,56,52' : '240,247,244', a: dark ? 0.45 : 0.55 + Math.random() * 0.45, fl: Math.random() < 0.5 });
  }
  function step(dt) {
    // specks: a few new ones every moment, now and then a small cluster
    var n = dt * 14; while (n > 0) { if (Math.random() < n) speck(Math.random() * W, Math.random() * H); n -= 1; }
    if (Math.random() < dt * 0.35) {
      var cx = Math.random() * W, cy = Math.random() * H, k = 5 + (Math.random() * 9 | 0);
      for (var i = 0; i < k; i++) speck(cx + (Math.random() - .5) * 140, cy + (Math.random() - .5) * 90);
    }
    // a hairline scan line, sometimes two
    if (Math.random() < dt * 0.8) {
      var x = Math.random() * W, m = Math.random() < 0.25 ? 2 : 1;
      for (var j = 0; j < m; j++) lines.push({ x: x + j * (20 + Math.random() * 120), life: 0.08 + Math.random() * 0.5, age: 0,
        a: 0.25 + Math.random() * 0.45, v: (Math.random() - .5) * 30, dark: Math.random() < 0.2 });
    }
    // the field breathes: a faint brightening every few seconds
    nextPulse -= dt; if (nextPulse < 0) { pulse = 1; nextPulse = 4 + Math.random() * 7; }
    pulse = Math.max(0, pulse - dt * 2.2);
    specks.forEach(function (p) { p.age += dt; }); specks = specks.filter(function (p) { return p.age < p.life; });
    lines.forEach(function (l) { l.age += dt; l.x += l.v * dt; }); lines = lines.filter(function (l) { return l.age < l.life; });
    if (specks.length > 260) specks.splice(0, specks.length - 260);
  }
  function draw() {
    size();
    ctx.clearRect(0, 0, W, H);
    if (pulse > 0) { ctx.fillStyle = 'rgba(232,242,238,' + (0.09 * pulse).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
    for (var i = 0; i < specks.length; i++) {
      var p = specks[i], t = p.age / p.life, a = p.a * Math.sin(Math.PI * t);
      if (p.fl && Math.random() < 0.3) a *= 0.2;                       // a flicker
      ctx.fillStyle = 'rgba(' + p.c + ',' + a.toFixed(3) + ')';
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    }
    for (var j = 0; j < lines.length; j++) {
      var l = lines[j], b = l.a * (1 - l.age / l.life) * (Math.random() < 0.15 ? 0.3 : 1);
      ctx.fillStyle = l.dark ? 'rgba(38,56,52,' + (b * 0.6).toFixed(3) + ')' : 'rgba(244,250,247,' + b.toFixed(3) + ')';
      ctx.fillRect(Math.round(l.x), 0, 1, H);
    }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || now - last < 40 || document.documentElement.classList.contains('tr-pv')) return;   // ~25 fps
    var r = stage.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) { last = now; return; }
    var dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    step(dt); draw();
  }
  if (reduce) { size(); for (var i = 0; i < 40; i++) step(0.05); draw(); }
  else requestAnimationFrame(frame);
})();
