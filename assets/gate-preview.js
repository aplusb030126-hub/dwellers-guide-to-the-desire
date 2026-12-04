/* ───────── real-time sheet: search → desire → the plan, glimpsed behind ─────────
   Behind the searches stands a quiet diagram: three layers — 01 실시간 검색어 · 02 욕망 · 03 도면 —
   threaded by dotted lines. When a dropped search has decoded into its desire, the plan that came
   from it surfaces behind everything as a field of dots, like a preview; the diagram steps back.
   No result screen: "TO THE DETAILS ↓" (or the search button) takes you to this plan in the cloud. */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var sticky = sec.querySelector('.statement-sticky'), field = sec.querySelector('.tr-field'); if (!sticky || !field) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css =
    '.tr-dia{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.5;transition:opacity 1.2s ease}' +
    '.tr-dia svg{position:absolute;left:50%;top:50%;width:min(760px,62vw);height:auto;transform:translate(-50%,-50%);overflow:visible}' +
    '.tr-dia .e{fill:none;stroke:rgba(17,19,18,.32);stroke-width:1}' +
    '.tr-dia .k{fill:none;stroke:rgba(17,19,18,.28);stroke-width:.8;stroke-dasharray:2 4}' +
    '.tr-dia .n{fill:var(--paper,#c8d6d2);stroke:rgba(17,19,18,.45);stroke-width:.8}' +
    '.tr-dia .lb{font:800 10.5px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.08em;fill:rgba(17,19,18,.42)}' +
    '.tr-dia .ld{stroke:rgba(17,19,18,.3);stroke-width:.8}' +
    '.tr-dia .k{animation:tr-dash 14s linear infinite}@keyframes tr-dash{to{stroke-dashoffset:-120}}' +
    /* while the plan shows: the drifting, blurred layers behind go quiet — only the paper texture stays */
    '.paper-canvas,.tr-ghost,.tr-noise,.tr-glow,.tr-hands,.tr-term,.tr-nums,.tr-grid{transition:opacity 1.2s ease}' +
    'html.tr-pv .paper-canvas,html.tr-pv .tr-ghost,html.tr-pv .tr-noise,html.tr-pv .tr-glow,html.tr-pv .tr-hands,html.tr-pv .tr-term,html.tr-pv .tr-nums,html.tr-pv .tr-grid{opacity:0!important}' +
    '.tr-pv-c{position:absolute;left:0;top:0;z-index:0;pointer-events:none;opacity:0;transition:opacity 1.4s ease}' +
    'html.tr-pv .tr-pv-c{opacity:1}' +
    '.tr-pv-go{position:absolute;left:50%;top:0;transform:translate(-50%,8px);z-index:6;opacity:0;pointer-events:none;' +
      'padding:7px 14px 6px;border:0;background:none;font:800 13px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.12em;color:var(--ink,#111312);cursor:pointer;' +
      'transition:opacity .8s ease .6s,transform .8s ease .6s,color .3s ease}' +
    '.tr-pv-go:hover{color:var(--accent,#b8402e)}' +
    'html.tr-pv .tr-pv-go{opacity:1;transform:translate(-50%,0);pointer-events:auto;animation:tr-pv-b 2.4s ease-in-out 1.6s infinite}' +
    '@keyframes tr-pv-b{0%,100%{opacity:1}50%{opacity:.55}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* the diagram: three stacked layers, joined by dotted threads */
  function diagram() {
    var W = 760, H = 640, cx = 380, layers = [[150, '03', '도면 · FLOOR PLAN'], [330, '02', '욕망 · DESIRE'], [510, '01', '실시간 검색어 · REALTIME SEARCH']];
    var s = 7, rnd = function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    var h = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">', nodes = [];
    layers.forEach(function (L, j) {
      h += '<ellipse class="e" cx="' + cx + '" cy="' + L[0] + '" rx="300" ry="82"/>';
      var pts = []; for (var i = 0; i < 9; i++) { var a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.86; pts.push([cx + Math.cos(a) * 300 * r, L[0] + Math.sin(a) * 82 * r]); }
      nodes.push(pts);
      h += '<line class="ld" x1="' + (cx + 300) + '" y1="' + L[0] + '" x2="' + (cx + 400) + '" y2="' + L[0] + '"/><text class="lb" x="' + (cx + 408) + '" y="' + (L[0] + 4) + '">' + L[1] + '  ' + L[2] + '</text>';
    });
    for (var j = 0; j < 2; j++) nodes[j].forEach(function (p, i) {
      var q = nodes[j + 1][(i * 4 + 3) % 9], q2 = nodes[j + 1][(i * 7 + 1) % 9];
      h += '<line class="k" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '"/>';
      if (i % 3 === 0) h += '<line class="k" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q2[0] + '" y2="' + q2[1] + '"/>';
    });
    nodes.forEach(function (pts) { pts.forEach(function (p) { h += '<circle class="n" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; }); });
    return h + '</svg>';
  }
  var dia = document.createElement('div'); dia.className = 'tr-dia'; dia.setAttribute('aria-hidden', 'true'); dia.innerHTML = diagram();
  var cv = document.createElement('canvas'); cv.className = 'tr-pv-c'; cv.setAttribute('aria-hidden', 'true');
  sticky.insertBefore(cv, field);   // (the three-layer diagram is not shown)
  var goBtn = document.createElement('button'); goBtn.type = 'button'; goBtn.className = 'tr-pv-go'; goBtn.setAttribute('data-cursor', 'ENTER');
  goBtn.innerHTML = 'TO THE DETAILS ↓';
  sticky.appendChild(goBtn);

  /* the plan as dots */
  var cur = -1, dots = [], t0 = 0, raf = 0, ctx = cv.getContext('2d'), DPR = Math.min(2, window.devicePixelRatio || 1);
  function size() { var r = sticky.getBoundingClientRect(); cv.width = Math.round(r.width * DPR); cv.height = Math.round(r.height * DPR); cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px'; return r; }
  function sample(img) {
    var r = size(), W = r.width, H = r.height;
    var s = Math.min(H * 0.88 / img.naturalHeight, W * 0.6 / img.naturalWidth), dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    var ox = (W - dw) / 2, oy = (H - dh) / 2 - H * 0.01, pitch = Math.max(4, Math.round(Math.min(W, H) / 170));
    var nx = Math.floor(dw / pitch), ny = Math.floor(dh / pitch);
    var Q = 3, c = document.createElement('canvas'); c.width = nx * Q; c.height = ny * Q;   // sample finer, keep the darkest: thin lines survive
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    var px; try { px = g.getImageData(0, 0, c.width, c.height).data; } catch (e) { return []; }
    var out = [];
    for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) {
      var v = 1;
      for (var yy = 0; yy < Q; yy++) for (var xx = 0; xx < Q; xx++) { var k = ((y * Q + yy) * c.width + x * Q + xx) * 4, w = (px[k] + px[k + 1] + px[k + 2]) / 765; if (w < v) v = w; }
      if (v < 0.62) out.push({ x: ox + (x + .5) * pitch, y: oy + (y + .5) * pitch, r: pitch * (v < 0.3 ? 0.36 : 0.26), d: (y / ny) * 0.55 + Math.random() * 0.45 });
    }
    return out;
  }
  function draw(now) {
    var k = reduce ? 1 : Math.min(1, (now - t0) / 1600);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(17,19,18,.42)';
    for (var i = 0; i < dots.length; i++) { var o = dots[i]; if (o.d > k) continue; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.2832); ctx.fill(); }
    if (k < 1) raf = requestAnimationFrame(draw);
  }

  /* while a plan shows: searches sitting over the middle of the plan step a little toward the edges */
  var spreadCss = document.createElement('style');
  spreadCss.textContent = 'html .trend .tr-field > .tr-e{transition:opacity .5s steps(3) var(--d,0ms),translate .75s cubic-bezier(.2,.8,.2,1) 0s}' +
    'html .trend.is-in .tr-field > .tr-e.is-gone{transition:opacity .5s steps(3) 0s,translate .75s cubic-bezier(.2,.8,.2,1) 0s}html .tr-field > .tr-e.is-drag{transition:none!important}';
  document.head.appendChild(spreadCss);
  function spread() {
    if (!dots.length) return;
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (var i = 0; i < dots.length; i++) { var o = dots[i]; if (o.x < x0) x0 = o.x; if (o.x > x1) x1 = o.x; if (o.y < y0) y0 = o.y; if (o.y > y1) y1 = o.y; }
    var srr = sticky.getBoundingClientRect(), cx = (x0 + x1) / 2, PAD = 18, MAXP = Math.min(320, srr.width * 0.2);
    var els = [].slice.call(field.querySelectorAll(':scope > .tr-e')).filter(function (el) { return !el.classList.contains('is-drag'); });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (!r.width) return;
      var cur0 = parseFloat(el.style.translate) || 0;                     // measure from its own place, not where it was pushed
      var l = r.left - srr.left - cur0, t = r.top - srr.top, w = r.width, h = r.height;
      if (l + w < x0 || l > x1 || t + h < y0 || t > y1) { el.style.translate = ''; return; }   // not over the plan
      var right = l + w / 2 >= cx;
      var dx = right ? (x1 + PAD - l) : (x0 - PAD - (l + w));             // clear the plan, all at once
      dx = Math.max(-MAXP, Math.min(MAXP, dx));
      el.style.translate = Math.round(dx) + 'px 0px';
    });
  }
  function unspread() { field.querySelectorAll(':scope > .tr-e').forEach(function (el) { el.style.translate = ''; }); }
  field.addEventListener('pointerdown', function (e) { var el = e.target.closest && e.target.closest('.tr-e'); if (el) { el.style.transition = 'none'; el.style.translate = ''; requestAnimationFrame(function () { el.style.transition = ''; }); } }, true);
  function show(i) {
    var p = (window.__extraPlans || [])[i]; if (!p || !p.image) return;
    if (cur === i && document.documentElement.classList.contains('tr-pv')) return;   // already showing
    cur = i;
    var img = new Image(); img.onload = function () {
      if (cur !== i) return;
      dots = sample(img); cancelAnimationFrame(raf); t0 = performance.now(); raf = requestAnimationFrame(draw);
      var sb = sec.querySelector('.tr-search'), srr = sticky.getBoundingClientRect();
      if (sb) { var b = sb.getBoundingClientRect(); goBtn.style.top = (b.bottom - srr.top + 18) + 'px'; }   // right under the bar, where the hint was
      document.documentElement.classList.add('tr-pv');
      spread();
    };
    img.src = p.image;
  }
  function hide() { cur = -1; document.documentElement.classList.remove('tr-pv'); unspread(); setTimeout(function () { if (cur < 0) { cancelAnimationFrame(raf); ctx.clearRect(0, 0, cv.width, cv.height); } }, 1500); }
  // into the cloud, framing this plan
  function toCloud(i) {
    if (i == null || i < 0) i = cur; if (i < 0) return;
    hide();
    var b = document.querySelector('.tr-nav-b[data-go="cloud"]'); if (b) b.click();
    var tA = Date.now();
    (function wait() {
      if (window.__trMode !== 'cloud') { if (Date.now() - tA < 6000) return setTimeout(wait, 80); return; }
      var cam = window.__cam, S = window.__cloud;
      if (cam) { cam.focus = i; cam.aim = i; cam.tD = 3.6; cam.keepHover = true; }
      if (S && S.setHover) S.setHover(i);
      setTimeout(function () { if (cam) cam.keepHover = false; }, 3500);
    })();
  }
  goBtn.addEventListener('click', function (e) { e.stopPropagation(); toCloud(cur); });
  window.addEventListener('resize', function () { if (cur >= 0) { var i = cur; show(i); } });
  window.__trPreview = show; window.__trPreviewHide = hide; window.__trPreviewGo = toCloud;
})();
