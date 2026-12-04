/* ───────── real-time sheet: a quiet backdrop ─────────
   Soft colour fields drifting behind the searches — drawn the way an old screen would:
   coarse pixels and an ordered (Bayer) dither in a handful of the site's mint / teal tones.
   From afar a gradient, up close a grid of pixels. Replaces the typing hands, streaks and ghost charts. */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var stage = sec.querySelector('.statement-sticky'); if (!stage) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css =
    '.trend .tr-hands,.trend .tr-noise,.trend .tr-ghost,.trend .tr-glow,.trend .tr-nums,.trend .tr-grid,.trend .tr-term,.trend .tr-tint{display:none!important}' +
    '.tr-mesh{position:absolute;inset:0;z-index:0;pointer-events:none;background:#c4d4d0;overflow:hidden}' +
    '.tr-mesh canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;transition:opacity 1.2s ease}' +
    /* a plan behind: the pixels step away, only the plain paper (and the site grain) stays */
    'html.tr-pv .tr-mesh canvas{opacity:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var mesh = document.createElement('div'); mesh.className = 'tr-mesh'; mesh.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); mesh.appendChild(cv);
  stage.insertBefore(mesh, stage.firstChild);
  var ctx = cv.getContext('2d');

  // light → dark, all from the site's paper / ink family
  var PAL = ['#e4ece9', '#d3e0dc', '#c4d4d0', '#acc4bf', '#8fb0aa', '#6f948e'].map(function (h) {
    var n = parseInt(h.slice(1), 16); return (255 << 24) | ((n & 255) << 16) | (((n >> 8) & 255) << 8) | (n >> 16);   // ABGR for Uint32 ImageData
  });
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return (v + 0.5) / 16; });
  // blobs: weight (+ dark / − light), size, and a slow figure-of-eight path
  var B = [
    { w: 0.95, r: 0.34, ax: 0.32, ay: 0.26, fx: 1 / 17, fy: 1 / 23, px: 0.0, py: 1.1 },
    { w: -0.85, r: 0.30, ax: 0.30, ay: 0.30, fx: 1 / 21, fy: 1 / 15, px: 2.1, py: 0.3 },
    { w: 0.70, r: 0.26, ax: 0.36, ay: 0.22, fx: 1 / 13, fy: 1 / 19, px: 4.0, py: 2.6 },
    { w: -0.60, r: 0.24, ax: 0.26, ay: 0.32, fx: 1 / 25, fy: 1 / 18, px: 1.3, py: 4.4 },
    { w: 0.55, r: 0.22, ax: 0.38, ay: 0.28, fx: 1 / 16, fy: 1 / 27, px: 5.2, py: 0.8 }
  ];
  var PX = 2, G = 4, W = 0, H = 0, img = null, buf = null, gw = 0, gh = 0, fld = null;
  function size() {
    var r = stage.getBoundingClientRect();
    var w = Math.max(40, Math.ceil(r.width / PX)), h = Math.max(30, Math.ceil(r.height / PX));
    if (w === W && h === H) return;
    W = w; H = h; cv.width = W; cv.height = H;
    img = ctx.createImageData(W, H); buf = new Uint32Array(img.data.buffer);
    gw = Math.ceil(W / G) + 2; gh = Math.ceil(H / G) + 2; fld = new Float32Array(gw * gh);
  }
  function draw(t) {
    size();
    var asp = W / H, n = PAL.length - 1;
    var cx = [], cy = [], k = [], w = [];
    for (var b = 0; b < B.length; b++) {
      var o = B[b];
      cx.push((0.5 + o.ax * Math.sin(t * o.fx * 6.283 + o.px)) * asp);
      cy.push(0.5 + o.ay * Math.sin(t * o.fy * 6.283 + o.py));
      k.push(1 / (o.r * o.r)); w.push(o.w);
    }
    // the field on a coarse grid (every G pixels), then read back smoothly per pixel
    for (var gy = 0; gy < gh; gy++) for (var gx = 0; gx < gw; gx++) {
      var fx = gx * G / H, fy = gy * G / H, v = 0.46;
      for (var j = 0; j < 5; j++) { var dx = fx - cx[j], dy = fy - cy[j]; v += w[j] * 0.5 * Math.exp(-(dx * dx + dy * dy) * k[j]); }
      fld[gy * gw + gx] = v;
    }
    var i = 0;
    for (var y = 0; y < H; y++) {
      var by = (y & 3) << 2, yy = y / G, y0 = yy | 0, ty = yy - y0, r0 = y0 * gw, r1 = r0 + gw;
      for (var x = 0; x < W; x++, i++) {
        var xx = x / G, x0 = xx | 0, tx = xx - x0;
        var a0 = fld[r0 + x0], a1 = fld[r0 + x0 + 1], b0 = fld[r1 + x0], b1 = fld[r1 + x0 + 1];
        var v2 = (a0 + (a1 - a0) * tx) * (1 - ty) + (b0 + (b1 - b0) * tx) * ty;
        var tt = (v2 < 0 ? 0 : v2 > 1 ? 1 : v2) * n, lv = tt | 0;
        if (tt - lv > BAYER[by | (x & 3)]) lv++;
        buf[i] = PAL[lv > n ? n : lv];
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  // ~12 frames a second: enough to see it drift, and it keeps the old-screen step
  var last = 0, t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || now - last < 83 || document.documentElement.classList.contains('tr-pv')) return;
    var r = stage.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    last = now; draw((now - t0) / 1000);
  }
  if (reduce) { draw(4); window.addEventListener('resize', function () { draw(4); }); }
  else requestAnimationFrame(frame);
})();
