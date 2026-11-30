(function () {
  var root = document.getElementById('tdgtd-intro');
  if (!root) return;
  var logo = root.querySelector('.tdgtd-logo');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 6x8 pixel glyphs
  var G = {
    T: ['111111', '111111', '001100', '001100', '001100', '001100', '001100', '001100'],
    D: ['111110', '111111', '110011', '110011', '110011', '110011', '111111', '111110'],
    G: ['011111', '111111', '110000', '110000', '110111', '110011', '111111', '011111']
  };
  var WORD = 'TDGTD';

  // seeded random so the layout is stable between loads
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function rr(a, b) { return a + (b - a) * rnd(); }

  // each tile = one room floor plan
  function texture(dark) {
    var S = 128, c = document.createElement('canvas'); c.width = c.height = S;
    var x = c.getContext('2d');
    var sh = Math.round(rr(214, 230)), paper = 'rgb(' + sh + ',' + sh + ',' + (sh - 2) + ')';
    var ink = 'rgba(26,26,26,.92)', thin = 'rgba(26,26,26,.7)', wall = ink, lab = 'rgba(26,26,26,.75)';
    if (dark) { paper = '#151515'; wall = '#222221'; ink = 'rgba(205,205,202,.9)'; thin = 'rgba(205,205,202,.8)'; lab = 'rgba(205,205,202,.7)'; }
    x.fillStyle = paper; x.fillRect(0, 0, S, S);

    // room box
    var w = rr(6, 9);
    var L = 0, T = 0, R = S, B = S;
    var notch = false; // square rooms only, walls run to the tile edge
    var nx = rr(0.45, 0.65), ny = rr(0.45, 0.65), corner = Math.floor(rnd() * 4);
    var ncx = L + (R - L) * nx, ncy = T + (B - T) * ny;
    function outline(off, keep) {
      var l = L + off, t = T + off, r = R - off, b = B - off;
      if (!keep) x.beginPath();
      if (!notch) { x.rect(l, t, r - l, b - t); return; }
      var q;
      if (corner === 0) { var cx = ncx + off, cy = ncy + off; q = [[cx, t], [r, t], [r, b], [l, b], [l, cy], [cx, cy]]; }
      if (corner === 1) { var cx = ncx - off, cy = ncy + off; q = [[l, t], [cx, t], [cx, cy], [r, cy], [r, b], [l, b]]; }
      if (corner === 2) { var cx = ncx - off, cy = ncy - off; q = [[l, t], [r, t], [r, cy], [cx, cy], [cx, b], [l, b]]; }
      if (corner === 3) { var cx = ncx + off, cy = ncy - off; q = [[l, t], [r, t], [r, b], [cx, b], [cx, cy], [l, cy]]; }
      x.moveTo(q[0][0], q[0][1]); for (var k = 1; k < q.length; k++) x.lineTo(q[k][0], q[k][1]); x.closePath();
    }
    x.fillStyle = wall; outline(0); x.fill();
    x.fillStyle = paper; outline(w); x.fill();
    var il = L + w, it = T + w, ir = R - w, ib = B - w;
    var walls = [0, 1, 2, 3]; // 0 top 1 right 2 bottom 3 left
    function startNotched(side) { return notch && ((corner === 0 && (side === 0 || side === 3)) || (corner === 1 && side === 1) || (corner === 3 && side === 2)); }
    function wallSpan(side, at, len) {
      if (startNotched(side)) at = ((side % 2 === 0 ? R - L : B - T) - 4) - at - len;
      if (side === 0) return [L + 2 + at, T - 1, len, w + 2];
      if (side === 2) return [L + 2 + at, B - w - 1, len, w + 2];
      if (side === 1) return [R - w - 1, T + 2 + at, w + 2, len];
      return [L - 1, T + 2 + at, w + 2, len];
    }
    // door
    var ds = walls.splice(Math.floor(rnd() * 4), 1)[0];
    var span = (ds % 2 === 0 ? R - L : B - T) - 4;
    if (notch) span *= 0.4;
    var dl = rr(20, 28), da = rr(w + 2, Math.max(w + 3, span - dl - w - 2));
    var dr = wallSpan(ds, da, dl);
    x.fillStyle = paper; x.fillRect(dr[0], dr[1], dr[2], dr[3]);
    x.strokeStyle = thin; x.lineWidth = 1;
    var hx, hy, a0;
    var flip = rnd() < 0.5;
    if (ds === 0) { hx = flip ? dr[0] : dr[0] + dl; hy = it; a0 = Math.PI / 2; }
    if (ds === 2) { hx = flip ? dr[0] : dr[0] + dl; hy = ib; a0 = -Math.PI / 2; }
    if (ds === 1) { hx = ir; hy = flip ? dr[1] : dr[1] + dl; a0 = Math.PI; }
    if (ds === 3) { hx = il; hy = flip ? dr[1] : dr[1] + dl; a0 = 0; }
    var dir = (ds === 0 || ds === 2) ? (flip ? 0 : Math.PI) : (flip ? Math.PI / 2 : -Math.PI / 2);
    x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + Math.cos(a0) * dl, hy + Math.sin(a0) * dl); x.stroke();
    x.beginPath(); x.arc(hx, hy, dl, Math.min(a0, dir), Math.max(a0, dir)); 
    if (Math.abs(a0 - dir) > Math.PI) { x.beginPath(); x.arc(hx, hy, dl, Math.max(a0, dir), Math.min(a0, dir) + 2 * Math.PI); }
    x.lineWidth = 0.6; x.stroke();
    // window(s)
    var nw = rnd() < 0.7 ? 1 : 2;
    for (var wi = 0; wi < nw && walls.length; wi++) {
      var ws = walls.splice(Math.floor(rnd() * walls.length), 1)[0];
      var wsp = (ws % 2 === 0 ? R - L : B - T) - 4; if (notch) wsp *= 0.4;
      var wl = rr(18, Math.min(40, wsp - 12)), wa = rr(6, Math.max(7, wsp - wl - 6));
      var r2 = wallSpan(ws, wa, wl);
      x.fillStyle = paper; x.fillRect(r2[0], r2[1] + (ws % 2 ? 0 : 1), r2[2], r2[3] - (ws % 2 ? 0 : 2));
      x.strokeStyle = thin; x.lineWidth = 0.7;
      for (var f = 0; f < 3; f++) {
        x.beginPath();
        if (ws % 2 === 0) { var yy = r2[1] + 1 + f * (r2[3] - 2) / 2; x.moveTo(r2[0], yy); x.lineTo(r2[0] + r2[2], yy); }
        else { var xx = r2[0] + 1 + f * (r2[2] - 2) / 2; x.moveTo(xx, r2[1]); x.lineTo(xx, r2[1] + r2[3]); }
        x.stroke();
      }
    }

    // furniture
    x.strokeStyle = ink; x.lineWidth = 1;
    var fw = ir - il, fh = ib - it, pad = 6;
    var types = ['bed', 'dining', 'sofa', 'bath', 'kitchen', 'desk', 'stair', 'closet', 'twin', 'empty'];
    var type = types[Math.floor(rnd() * types.length)];
    function R_(a, b, c2, d) { x.strokeRect(Math.round(a) + .5, Math.round(b) + .5, Math.round(c2), Math.round(d)); }
    var ax = rnd() < 0.5 ? il + pad : ir - pad, ay = rnd() < 0.5 ? it + pad : ib - pad;
    if (notch) {
      ax = (corner === 0 || corner === 3) ? ir - pad : il + pad;
      ay = (corner === 0 || corner === 1) ? ib - pad : it + pad;
      if (type !== 'bed' && type !== 'twin' && type !== 'empty') type = ['bed', 'twin', 'empty'][Math.floor(rnd() * 3)];
    }
    function anchor(wd, ht) { return [ax < il + fw / 2 ? ax : ax - wd, ay < it + fh / 2 ? ay : ay - ht]; }
    var label = '';
    if (type === 'bed' || type === 'twin') {
      var n = type === 'twin' ? 2 : 1, bw = n === 2 ? rr(16, 20) : rr(30, 38), bh = rr(40, 50);
      for (var bi = 0; bi < n; bi++) {
        var p0 = anchor(bw, bh); var bx = p0[0] + (ax < il + fw / 2 ? 1 : -1) * bi * (bw + 6);
        R_(bx, p0[1], bw, bh);
        var top = ay < it + fh / 2;
        R_(bx + 3, top ? p0[1] + 3 : p0[1] + bh - 11, bw - 6, 8);
        x.beginPath(); x.moveTo(bx, top ? p0[1] + bh * 0.45 : p0[1] + bh * 0.55); x.lineTo(bx + bw, top ? p0[1] + bh * 0.62 : p0[1] + bh * 0.38); x.stroke();
      }
      label = 'BED';
    } else if (type === 'dining') {
      var cx2 = il + fw / 2 + rr(-6, 6), cy2 = it + fh / 2 + rr(-6, 6);
      if (rnd() < 0.5) { var rad = rr(12, 16); x.beginPath(); x.arc(cx2, cy2, rad, 0, 7); x.stroke();
        for (var ci = 0; ci < 4; ci++) { var ang = ci * Math.PI / 2 + Math.PI / 4; R_(cx2 + Math.cos(ang) * (rad + 7) - 4, cy2 + Math.sin(ang) * (rad + 7) - 4, 8, 8); } }
      else { var tw = rr(30, 40), th = rr(18, 22); R_(cx2 - tw / 2, cy2 - th / 2, tw, th);
        for (var cj = 0; cj < 3; cj++) { R_(cx2 - tw / 2 + 2 + cj * (tw - 4) / 3 + 1, cy2 - th / 2 - 9, 8, 7); R_(cx2 - tw / 2 + 2 + cj * (tw - 4) / 3 + 1, cy2 + th / 2 + 2, 8, 7); } }
      label = 'DINING';
    } else if (type === 'sofa') {
      var sw = rr(40, 54), sd = 14, p1 = anchor(sw, sd);
      R_(p1[0], p1[1], sw, sd); R_(p1[0] + 4, p1[1] + 4, sw - 8, sd - 4);
      R_(il + fw / 2 - 11, it + fh / 2 - 6, 22, 12);
      label = 'LIVING';
    } else if (type === 'bath') {
      var tw2 = rr(20, 24), th2 = rr(40, 48), p2 = anchor(tw2, th2);
      x.beginPath(); x.roundRect ? x.roundRect(p2[0], p2[1], tw2, th2, 4) : x.rect(p2[0], p2[1], tw2, th2); x.stroke();
      x.beginPath(); x.roundRect ? x.roundRect(p2[0] + 3, p2[1] + 3, tw2 - 6, th2 - 6, 8) : x.rect(p2[0] + 3, p2[1] + 3, tw2 - 6, th2 - 6); x.stroke();
      var ox = ax < il + fw / 2 ? ir - pad - 14 : il + pad;
      R_(ox, it + fh / 2 - 5, 14, 6); x.beginPath(); x.ellipse(ox + 7, it + fh / 2 + 7, 6, 8, 0, 0, 7); x.stroke();
      label = 'BATH';
    } else if (type === 'kitchen') {
      var d = 12; x.beginPath();
      R_(il, it, fw, d); R_(il, it + d, d, fh * 0.6);
      x.beginPath(); x.arc(il + fw * 0.6, it + d / 2, 3.5, 0, 7); x.stroke();
      for (var k2 = 0; k2 < 4; k2++) { x.beginPath(); x.arc(il + fw * 0.25 + (k2 % 2) * 7, it + 3 + Math.floor(k2 / 2) * 6, 2, 0, 7); x.stroke(); }
      R_(il + fw / 2 - 8, it + fh / 2, 26, 14);
      label = 'KITCHEN';
    } else if (type === 'desk') {
      var dw = rr(34, 44), p3 = anchor(dw, 14); R_(p3[0], p3[1], dw, 14);
      x.beginPath(); x.arc(p3[0] + dw / 2, ay < it + fh / 2 ? p3[1] + 22 : p3[1] - 8, 6, 0, 7); x.stroke();
      R_(ax < il + fw / 2 ? ir - pad - 10 : il + pad, it + pad, 10, fh - 2 * pad);
      label = 'STUDY';
    } else if (type === 'stair') {
      var sx0 = il + fw * 0.2, swd = fw * 0.42, n2 = 9, step = (fh - 12) / n2;
      for (var st = 0; st <= n2; st++) { x.beginPath(); x.moveTo(sx0, it + 6 + st * step); x.lineTo(sx0 + swd, it + 6 + st * step); x.stroke(); }
      R_(sx0, it + 6, swd, fh - 12);
      x.beginPath(); x.moveTo(sx0 + swd / 2, ib - 8); x.lineTo(sx0 + swd / 2, it + 10); x.lineTo(sx0 + swd / 2 - 3, it + 15); x.stroke();
      label = 'STAIR';
    } else if (type === 'closet') {
      var cw2 = 12; var leftSide = rnd() < 0.5; var cx3 = leftSide ? il : ir - cw2;
      R_(cx3, it, cw2, fh); x.beginPath(); x.moveTo(cx3, it); x.lineTo(cx3 + cw2, ib); x.moveTo(cx3 + cw2, it); x.lineTo(cx3, ib); x.stroke();
      label = 'DRESS';
    } else label = 'ROOM';
    // label
    x.fillStyle = lab; x.font = '7px monospace';
    var area = (rr(6, 22)).toFixed(1);
    var lx = il + fw / 2 - 14 + rr(-6, 6), ly = it + fh / 2 + rr(14, 22);
    if (ly > ib - 4) ly = it + 12;
    if (notch) { lx = (corner === 0 || corner === 3) ? ncx + 4 : il + 4; ly = (corner === 0 || corner === 1) ? ncy + 14 : it + 12; }
    x.fillText(label, lx, ly); x.fillText(area + 'm²', lx, ly + 8);
    return c.toDataURL('image/png');
  }

  // frames
  var cells = [];
  var svgNS = 'http://www.w3.org/2000/svg';
  WORD.split('').forEach(function (ch, li) {
    var cell = document.createElement('div'); cell.className = 'tdgtd-cell';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'tdgtd-frame'); svg.setAttribute('viewBox', '0 0 120 160');
    svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    var h = '';
    for (var i = 1; i < 6; i++) h += '<line class="g" x1="' + i * 20 + '" y1="0" x2="' + i * 20 + '" y2="160"/>';
    for (var j = 1; j < 8; j++) h += '<line class="g" x1="0" y1="' + j * 20 + '" x2="120" y2="' + j * 20 + '"/>';
    h += '<rect class="b" x="0" y="0" width="120" height="160"/>';
    // dimension line under each letter
    h += '<line class="d" x1="0" y1="168" x2="120" y2="168"/><line class="d" x1="0" y1="164" x2="0" y2="172"/><line class="d" x1="120" y1="164" x2="120" y2="172"/>';
    if (li === 0) h += '<line class="d" x1="-8" y1="0" x2="-8" y2="160"/><line class="d" x1="-12" y1="0" x2="-4" y2="0"/><line class="d" x1="-12" y1="160" x2="-4" y2="160"/>';
    svg.innerHTML = h;
    cell.appendChild(svg);
    logo.appendChild(cell);
    cells.push({ el: cell, ch: ch });
  });
  var layer = document.createElement('div'); layer.className = 'tdgtd-tiles'; logo.appendChild(layer);

  // tiles
  var tiles = [];
  cells.forEach(function (c, li) {
    G[c.ch].forEach(function (row, ry) {
      row.split('').forEach(function (b, cx) {
        if (b !== '1') return;
        tiles.push({ li: li, cx: cx, ry: ry, real: true });
      });
    });
  });
  var decoys = Math.round(tiles.length * 0.6);
  for (var d = 0; d < decoys; d++) tiles.push({ real: false });

  tiles.forEach(function (tl) {
    var el = document.createElement('div'); el.className = 'tdgtd-tile';
    var sd = seed; var light = texture(false); var after = seed; seed = sd;
    var darkImg = texture(true); seed = after; // same room, inverted palette
    el.style.backgroundImage = 'url(' + light + ')';
    var inv = document.createElement('i'); inv.className = 'tdgtd-inv'; inv.style.backgroundImage = 'url(' + darkImg + ')'; el.appendChild(inv); tl.inv = inv;
    tl.el = el; layer.appendChild(el);
    var gx = (rnd() + rnd() + rnd()) / 3 - 0.5, gy = (rnd() + rnd() + rnd()) / 3 - 0.5;
    tl.sx = 0.5 + gx * 2.5;          // wide horizontal band, a little denser in the middle
    tl.sy = 0.5 + gy * 2.2;          // much shallower vertically
    tl.sr = rr(-35, 35); tl.ss = rr(0.55, 1.05);
    tl.fr = rr(-4, 4); tl.fdx = rr(-0.05, 0.05); tl.fdy = rr(-0.05, 0.05);
    tl.delay = rr(250, 1700); tl.dur = rr(1500, 2500);
    tl.dx = rr(-0.12, 0.12); tl.dy = rr(-0.3, 0.3); // decoy drift
  });

  function geom() {
    var lb = logo.getBoundingClientRect();
    var cb = cells[0].el.getBoundingClientRect();
    var gap = cells.length > 1 ? cells[1].el.getBoundingClientRect().left - cb.right : 0;
    return { W: lb.width, H: cb.height, cw: cb.width, gap: gap, px: cb.width / 6 };
  }

  function place(tl, g) {
    var size = g.px * 0.97;
    tl.el.style.width = tl.el.style.height = size + 'px';
    if (tl.real) {
      tl.fx = tl.li * (g.cw + g.gap) + tl.cx * g.px + (g.px - size) / 2 + tl.fdx * size;
      tl.fy = tl.ry * g.px + (g.px - size) / 2 + tl.fdy * size;
      tl.gx = tl.li * (g.cw + g.gap) + tl.cx * g.px + (g.px - size) / 2; // perfectly aligned slot
      tl.gy = tl.ry * g.px + (g.px - size) / 2;
      tl.gs = g.px / size;
    }
    tl.x0 = tl.sx * g.W; tl.y0 = tl.sy * g.H;
  }

  function finalState(g) {
    tiles.forEach(function (tl) {
      place(tl, g);
      if (tl.real) { tl.el.style.transform = 'translate(' + tl.fx + 'px,' + tl.fy + 'px) rotate(' + tl.fr + 'deg)'; tl.el.style.opacity = '1'; }
      else tl.el.style.opacity = '0';
    });
  }

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var g = null;
  tiles.forEach(function (tl) {
    tl.op = rr(0.22, 0.42);   // faint at first, full strength once assembled
    tl.d = rr(0, 0.3);          // when this tile starts moving (0..1 of scroll progress)
    tl.span = rr(0.35, 0.45);    // how long it takes
    tl.cxo = rr(-0.25, 0.25); tl.cyo = rr(-0.25, 0.25); // curve bend
  });

  function layout() {
    g = geom();
    tiles.forEach(function (tl) {
      place(tl, g);
      if (!tl.real) { tl.fx = tl.x0 + tl.dx * g.W; tl.fy = tl.y0 + tl.dy * g.H; }
      tl.mx = (tl.x0 + tl.fx) / 2 + tl.cxo * g.W * 0.3;
      tl.my = (tl.y0 + tl.fy) / 2 + tl.cyo * g.H;
    });
  }

  var lastP = -1;
  function render(p) {
    if (Math.abs(p - lastP) < 0.0005) return; lastP = p;
    var snap = ease(clamp((p - 0.78) / 0.14)); // final straighten-up after the loose assembly
    tiles.forEach(function (tl) {
      var t = ease(clamp((p - tl.d) / tl.span));
      var u = 1 - t;
      var x = u * u * tl.x0 + 2 * u * t * tl.mx + t * t * tl.fx;
      var y = u * u * tl.y0 + 2 * u * t * tl.my + t * t * tl.fy;
      var r, sc, o;
      if (tl.real) {
        r = tl.sr + (tl.fr - tl.sr) * t; sc = tl.ss + (1 - tl.ss) * t; o = tl.op + (1 - tl.op) * t;
        if (snap > 0) { x += (tl.gx - x) * snap; y += (tl.gy - y) * snap; r *= 1 - snap; sc += (tl.gs - sc) * snap; }
      }
      else { r = tl.sr + 40 * t; sc = tl.ss * (1 - 0.3 * t); o = tl.op * 0.8 * (1 - clamp(t * 1.4)); }
      tl.el.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + sc + ')';
      tl.el.style.opacity = o;
    });
    var lead = clamp(1 - p / 0.4);
    root.style.setProperty('--lead', lead.toFixed(3));
    root.style.setProperty('--lift', ((1 - lead) * 40).toFixed(1) + 'px');
    logo.style.setProperty('--frame', clamp((p - 0.58) / 0.2).toFixed(3));
  }


  /* ───────── click, not scroll ─────────
     note → (click) → the drawings fly into TDGTD → each letter turns into one floor plan
     → (click) → down to the real-time search sheet */
  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#111312', THIN = 'rgba(17,19,18,.62)', FILL = 'rgba(241,243,240,.94)', PAPER = '#eef0ec';
  function el(tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; }
  // furniture vocabulary (thin lines), in the 120 × 160 cell space
  var F = {
    table: function (gp, x, y, w, h, n) {
      el('rect', { x: x, y: y, width: w, height: h }, gp);
      for (var i = 0; i < n; i++) { var cx = x + (i + .5) * w / n - 3; el('rect', { x: cx, y: y - 8, width: 6, height: 5 }, gp); el('rect', { x: cx, y: y + h + 3, width: 6, height: 5 }, gp); }
    },
    bed: function (gp, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h }, gp); el('rect', { x: x + 3, y: y + 3, width: w / 2 - 4, height: 7 }, gp); el('rect', { x: x + w / 2 + 1, y: y + 3, width: w / 2 - 4, height: 7 }, gp); el('line', { x1: x, y1: y + h * .45, x2: x + w, y2: y + h * .62 }, gp); },
    sofa: function (gp, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h }, gp); el('rect', { x: x + 3, y: y + 3, width: w - 6, height: h - 6 }, gp); },
    bath: function (gp, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h, rx: 3 }, gp); el('rect', { x: x + 2.5, y: y + 2.5, width: w - 5, height: h - 5, rx: 6 }, gp); },
    wc: function (gp, x, y) { el('rect', { x: x - 4, y: y - 3, width: 8, height: 4 }, gp); el('ellipse', { cx: x, cy: y + 6, rx: 4, ry: 5 }, gp); },
    sink: function (gp, x, y) { el('rect', { x: x, y: y, width: 10, height: 8 }, gp); el('circle', { cx: x + 5, cy: y + 4, r: 2.4 }, gp); },
    round: function (gp, x, y, r, n) { el('circle', { cx: x, cy: y, r: r }, gp); for (var i = 0; i < n; i++) { var a = i * Math.PI * 2 / n + .4; el('rect', { x: x + Math.cos(a) * (r + 6) - 3, y: y + Math.sin(a) * (r + 6) - 3, width: 6, height: 6 }, gp); } },
    plant: function (gp, x, y) { el('circle', { cx: x, cy: y, r: 4 }, gp); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; el('line', { x1: x, y1: y, x2: x + Math.cos(a) * 4, y2: y + Math.sin(a) * 4 }, gp); } },
    desk: function (gp, x, y, w) { el('rect', { x: x, y: y, width: w, height: 8 }, gp); el('rect', { x: x + w / 2 - 3, y: y + 11, width: 6, height: 5 }, gp); },
    spiral: function (gp, x, y, r) { el('circle', { cx: x, cy: y, r: r }, gp); el('circle', { cx: x, cy: y, r: 2 }, gp); for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; el('line', { x1: x + Math.cos(a) * 2, y1: y + Math.sin(a) * 2, x2: x + Math.cos(a) * r, y2: y + Math.sin(a) * r }, gp); } },
    rug: function (gp, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h, 'stroke-dasharray': '1.5 2' }, gp); },
    counter: function (gp, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h }, gp); for (var i = 1; i < 4; i++) el('line', { x1: x, y1: y + i * h / 4, x2: x + w, y2: y + i * h / 4 }, gp); }
  };
  /* ONE big floor plan in the shape of the assembled letters (same 6×8 glyphs, same size).
     Walls run only where the plan meets the outside; between letters the wall opens up.
     Cursor X widens the letter under it; cursor Y slides the inner walls (G's bar most).
     Furniture is packed into each zone: more room → more pieces, less room → pieces drop out. */
  var strip = el('svg', { class: 'tdgtd-strip', 'aria-hidden': 'true' });
  logo.appendChild(strip);
  function B(g, x, y, w, h, a) { var o = { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h) }; for (var q in a) o[q] = a[q]; return el('rect', o, g); }
  // box-drawn furniture: each draws itself inside (x, y, w, h); v = the long side is vertical
  var FB = {
    sofa: function (g, x, y, w, h) { B(g, x, y, w, h); var t = Math.min(w, h) * .3; B(g, x + t, y + t, w - 2 * t, h - 2 * t); },
    table: function (g, x, y, w, h, v, k) {
      var c = 3.4 * k, s = 1.2 * k;
      if (!v) { B(g, x, y + c + s, w, h - 2 * (c + s)); var n = Math.max(1, Math.floor((w - k) / (4.6 * k))); for (var i = 0; i < n; i++) { var cx = x + (i + .5) * w / n - c / 2; B(g, cx, y, c, c); B(g, cx, y + h - c, c, c); } }
      else { B(g, x + c + s, y, w - 2 * (c + s), h); var m = Math.max(1, Math.floor((h - k) / (4.6 * k))); for (var j = 0; j < m; j++) { var cy = y + (j + .5) * h / m - c / 2; B(g, x, cy, c, c); B(g, x + w - c, cy, c, c); } }
    },
    bed: function (g, x, y, w, h, v) { B(g, x, y, w, h); if (!v) { B(g, x + 1, y + 1, w * .18, h / 2 - 1.5); B(g, x + 1, y + h / 2 + .5, w * .18, h / 2 - 1.5); el('line', { x1: x + w * .45, y1: y, x2: x + w * .62, y2: y + h }, g); }
      else { B(g, x + 1, y + 1, w / 2 - 1.5, h * .18); B(g, x + w / 2 + .5, y + 1, w / 2 - 1.5, h * .18); el('line', { x1: x, y1: y + h * .45, x2: x + w, y2: y + h * .62 }, g); } },
    bath: function (g, x, y, w, h) { B(g, x, y, w, h, { rx: 2 }); B(g, x + 2, y + 2, w - 4, h - 4, { rx: Math.min(w, h) / 3 }); },
    wc: function (g, x, y, w, h) { B(g, x + w * .2, y, w * .6, h * .3); el('ellipse', { cx: x + w / 2, cy: y + h * .64, rx: w * .34, ry: h * .34 }, g); },
    sink: function (g, x, y, w, h) { B(g, x, y, w, h); el('circle', { cx: x + w / 2, cy: y + h / 2, r: Math.min(w, h) * .26 }, g); },
    plant: function (g, x, y, w, h) { var cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) / 2; el('circle', { cx: cx, cy: cy, r: r }, g); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; el('line', { x1: cx, y1: cy, x2: cx + Math.cos(a) * r, y2: cy + Math.sin(a) * r }, g); } },
    desk: function (g, x, y, w, h, v) { if (!v) { B(g, x, y, w, h * .5); B(g, x + w / 2 - h * .2, y + h * .62, h * .4, h * .34); } else { B(g, x, y, w * .5, h); B(g, x + w * .62, y + h / 2 - w * .2, w * .34, w * .4); } },
    round: function (g, x, y, w, h) { var cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) * .27; el('circle', { cx: cx, cy: cy, r: r }, g); for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2 + .6, c = r * .55; B(g, cx + Math.cos(a) * (r * 1.55) - c / 2, cy + Math.sin(a) * (r * 1.55) - c / 2, c, c); } },
    spiral: function (g, x, y, w, h) { var cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) / 2; el('circle', { cx: cx, cy: cy, r: r }, g); el('circle', { cx: cx, cy: cy, r: r * .15 }, g); for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; el('line', { x1: cx + Math.cos(a) * r * .15, y1: cy + Math.sin(a) * r * .15, x2: cx + Math.cos(a) * r, y2: cy + Math.sin(a) * r }, g); } },
    shelf: function (g, x, y, w, h, v) { B(g, x, y, w, h); var n = Math.max(2, Math.round((v ? h : w) / (3 * Math.min(w, h)))); for (var i = 1; i < n; i++) { if (v) el('line', { x1: x, y1: y + i * h / n, x2: x + w, y2: y + i * h / n }, g); else el('line', { x1: x + i * w / n, y1: y, x2: x + i * w / n, y2: y + h }, g); } },
    rug: function (g, x, y, w, h) { B(g, x, y, w, h, { 'stroke-dasharray': '1.5 2' }); }
  };
  // footprint of each piece: [length along the zone, depth across it] in k units; flex = grows with spare room
  var SZ = { sofa: [13, 5.5], table: [14, 14, 1], bed: [10, 12], bath: [12, 5.5], wc: [4.5, 5.5], sink: [4.5, 4], plant: [4, 4], desk: [9, 7], round: [11, 11], spiral: [11, 11], shelf: [12, 2.8, 1], rug: [16, 11] };
  // zones per letter, in glyph cells (x0, y0, x1, y1); a y may be a row index into the letter's moving row lines
  var ZONES = {
    T: [{ z: [0, 0, 6, 2], it: ['sofa', 'table', 'plant', 'round', 'shelf', 'desk'] },
        { z: [2, 2, 4, 8], it: ['bed', 'table', 'desk', 'plant'] }],
    D: [{ z: [0, 0, 2, 8], it: ['bed', 'desk', 'round', 'shelf'] },
        { z: [4, 1, 6, 7], it: ['bath', 'wc', 'sink', 'bed', 'plant'] },
        { z: [2, 0, 4, 2], it: ['round', 'plant'] },
        { z: [2, 6, 4, 8], it: ['sofa', 'table'] }],
    G: [{ z: [1, 0, 6, 2], it: ['table', 'plant', 'shelf', 'desk', 'round'] },
        { z: [0, 2, 2, 6], it: ['spiral', 'shelf', 'desk'] },
        { z: [0, 6, 6, 8], it: ['sofa', 'round', 'bed', 'plant', 'shelf'] },
        { z: [3, 4, 6, 5], it: ['bath', 'sink', 'wc', 'sink'] }]
  };
  var LAY = null, wTgt = [1, 1, 1, 1, 1], myTgt = 0;
  var wt = [1, 1, 1, 1, 1], my = 0, mouseX = null, mouseY = null, planT0 = 0, lastKey = '';
  window.addEventListener('mousemove', function (e) { mouseX = e.clientX; mouseY = e.clientY; });
  document.addEventListener('mouseleave', function () { mouseX = mouseY = null; });
  function stripSize() { var r = logo.getBoundingClientRect(), c = cells[0].el.getBoundingClientRect(); return { W: r.width, H: c.height, L: r.left, T: c.top }; }
  function rows(ch, li) { // the 9 row lines of a letter; cursor Y slides the inner ones
    var r = [0, 1, 2, 3, 4, 5, 6, 7, 8], m = my;
    if (ch === 'G') { var off = m < 0 ? m * 1.5 : m * 1.0; r[4] = 4 + off; r[5] = 5 + off * .85; r[6] = 6 + off * .5; r[3] = Math.min(3, r[4] - .3); }
    else if (ch === 'T') { var o = m * (li ? -.7 : .7); r[2] = 2 + (o > 0 ? o * .9 : o * .6); }
    else if (ch === 'D') { var d = m * (li > 2 ? -.8 : .8); for (var q = 2; q <= 6; q++) r[q] = q + d; }
    return r;
  }
  function filled(ch, cx, ry) { return cx >= 0 && cx < 6 && ry >= 0 && ry < 8 && G[ch][ry][cx] === '1'; }
  function hsh(n) { var x = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
  // furniture is placed like a plan: smaller pieces, pushed against a wall, with a walking path left free
  // and uneven gaps; only about half of the zone's length is furnished
  function pack(g, zx, zy, zw, zh, list, k, sd) {
    var ks = k * .8, v = zh > zw, m = 1.4 * k, L = (v ? zh : zw) - 2 * m, C = (v ? zw : zh) - 2 * m;
    var path = 8 * k, budget = L * .52, maxN = Math.max(1, Math.floor(L / (17 * k))), pick = [], used = 0;
    list.forEach(function (n, j) {
      if (pick.length >= maxN) return;
      var s = SZ[n], dep = s[1] * ks, len = s[0] * ks, small = dep < 4 * k;
      if (dep + (small ? path * .5 : path) > C) return;
      if (used + len > budget) return;
      used += len; pick.push({ n: n, len: len, dep: dep, side: hsh(sd + j * 7.3) > .5 ? 1 : 0 });
    });
    if (!pick.length) return;
    var free = L - used, flex = pick.filter(function (p) { return SZ[p.n][2]; });
    if (flex.length) { var gr = Math.min(free * .2 / flex.length, 7 * k); flex.forEach(function (p) { p.len += gr; free -= gr; }); }
    var wsum = 0, gw = []; for (var q = 0; q <= pick.length; q++) { gw.push(.35 + hsh(sd + q * 3.1 + 11) * 1.3); wsum += gw[q]; }
    var pos = m + free * gw[0] / wsum;
    pick.forEach(function (p, j) {
      var off = p.side ? (v ? zw : zh) - m - p.dep : m, x, y, w, h;
      if (v) { x = zx + off; y = zy + pos; w = p.dep; h = p.len; } else { x = zx + pos; y = zy + off; w = p.len; h = p.dep; }
      FB[p.n](g, x, y, w, h, v, ks);
      pos += p.len + free * gw[j + 1] / wsum;
    });
  }
  function drawStrip(aw, af) {
    var s = stripSize(), W = s.W, H = s.H, rh = H / 8, k = rh / 10, sum = 0, i;
    for (i = 0; i < 5; i++) sum += wt[i];
    strip.setAttribute('viewBox', '0 0 ' + W + ' ' + H); strip.style.height = H + 'px';
    while (strip.firstChild) strip.removeChild(strip.firstChild);
    var wall = Math.max(2.6, rh * .16);
    var fills = el('g', { fill: FILL, opacity: Math.min(1, aw * 1.6) }, strip);
    var furn = el('g', { fill: 'none', stroke: THIN, 'stroke-width': .7, opacity: af }, strip);
    var walls = el('g', { fill: 'none', stroke: INK, 'stroke-width': wall, 'stroke-linecap': 'square' }, strip);
    var ops = el('g', { opacity: af }, strip), dims = el('g', { stroke: INK, 'stroke-opacity': .45, 'stroke-width': .7, opacity: af }, strip);
    var L = [], x0 = 0;
    for (i = 0; i < 5; i++) { var w = W * wt[i] / sum; L.push({ ch: WORD[i], x0: x0, w: w, cw: w / 6, r: rows(WORD[i], i) }); x0 += w; }
    function seg(x1, y1, x2, y2) { if (Math.abs(x2 - x1) + Math.abs(y2 - y1) < .5) return; el('line', { x1: x1, y1: y1, x2: x2, y2: y2, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 - aw }, walls); }
    function win(x1, y1, x2, y2) { var vx = Math.abs(x1 - x2) < .5, d = wall * .3;
      el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: PAPER, 'stroke-width': wall * 1.1 }, ops);
      el('line', { x1: x1 - (vx ? d : 0), y1: y1 - (vx ? 0 : d), x2: x2 - (vx ? d : 0), y2: y2 - (vx ? 0 : d), stroke: INK, 'stroke-width': .7 }, ops);
      el('line', { x1: x1 + (vx ? d : 0), y1: y1 + (vx ? 0 : d), x2: x2 + (vx ? d : 0), y2: y2 + (vx ? 0 : d), stroke: INK, 'stroke-width': .7 }, ops); }
    function door(x, y, len, up) { // a door in a horizontal wall, swinging into the room
      el('line', { x1: x, y1: y, x2: x + len, y2: y, stroke: PAPER, 'stroke-width': wall * 1.3 }, ops);
      var s = up ? -1 : 1;
      el('line', { x1: x, y1: y, x2: x, y2: y + s * len, stroke: INK, 'stroke-width': .8 }, ops);
      el('path', { d: 'M' + x + ',' + (y + s * len) + ' A' + len + ',' + len + ' 0 0 ' + (up ? 1 : 0) + ' ' + (x + len) + ',' + y, fill: 'none', stroke: THIN, 'stroke-width': .7 }, ops); }
    L.forEach(function (l, li) {
      var ch = l.ch, r = l.r, X = function (c) { return l.x0 + c * l.cw; }, Y = function (q) { return r[q] * rh; };
      for (var ry = 0; ry < 8; ry++) for (var cx = 0; cx < 6; cx++) if (filled(ch, cx, ry)) {
        B(fills, X(cx) - .4, Y(ry) - .4, l.cw + .8, Y(ry + 1) - Y(ry) + .8);
        if (!filled(ch, cx, ry - 1)) seg(X(cx), Y(ry), X(cx + 1), Y(ry));
        if (!filled(ch, cx, ry + 1)) seg(X(cx), Y(ry + 1), X(cx + 1), Y(ry + 1));
        if (cx > 0 && !filled(ch, cx - 1, ry)) seg(X(cx), Y(ry), X(cx), Y(ry + 1));
        if (cx < 5 && !filled(ch, cx + 1, ry)) seg(X(cx + 1), Y(ry), X(cx + 1), Y(ry + 1));
      }
      // windows: along each run of the top wall, and the bottom wall of every other letter
      [[0, -1, 0], [7, 1, 8]].forEach(function (e, ei) {
        if (ei === 1 && li % 2 === 0) return;
        var run = -1;
        for (var c = 0; c <= 6; c++) {
          var on = c < 6 && filled(ch, c, e[0]);
          if (on && run < 0) run = c;
          if (!on && run >= 0) { var a = X(run), b = X(c), yy = Y(e[2]); if (b - a > l.cw * 1.5) win(a + (b - a) * .22, yy, b - (b - a) * .22, yy); run = -1; }
        }
      });
      // furniture
      (ZONES[ch] || []).forEach(function (Z, zi) { var z = Z.z; pack(furn, X(z[0]), Y(z[1]), X(z[2]) - X(z[0]), Y(z[3]) - Y(z[1]), Z.it, k, li * 31 + zi * 5); });
      // dimension line under the letter
      var dy = H + 14; el('line', { x1: l.x0, y1: dy, x2: l.x0 + l.w, y2: dy }, dims);
      el('line', { x1: l.x0, y1: dy - 4, x2: l.x0, y2: dy + 4 }, dims); if (li === 4) el('line', { x1: l.x0 + l.w, y1: dy - 4, x2: l.x0 + l.w, y2: dy + 4 }, dims);
      var t = el('text', { x: l.x0 + l.w / 2, y: dy + 13, 'text-anchor': 'middle', fill: INK, 'fill-opacity': .55, stroke: 'none', 'font-size': 8, 'font-family': 'ui-monospace,monospace' }, dims);
      t.textContent = Math.round(l.w / H * 9600);
    });
    LAY = { L: L, rh: rh };
    // outer side walls of the whole plan
    [[L[0], 0, -1], [L[4], 5, 1]].forEach(function (e) { var l = e[0], c = e[1], x = e[2] < 0 ? l.x0 : l.x0 + l.w;
      for (var ry = 0; ry < 8; ry++) if (filled(l.ch, c, ry)) seg(x, l.r[ry] * rh, x, l.r[ry + 1] * rh); });
    // between letters: wall only where one side is open; where both are rooms, the wall opens (short stubs at the ends)
    function iv(l, c) { var out = []; for (var ry = 0; ry < 8; ry++) if (filled(l.ch, c, ry)) { var a = l.r[ry] * rh, b = l.r[ry + 1] * rh; if (out.length && Math.abs(out[out.length - 1][1] - a) < .1) out[out.length - 1][1] = b; else out.push([a, b]); } return out; }
    function inter(A, Bv) { var o = []; A.forEach(function (a) { Bv.forEach(function (b) { var lo = Math.max(a[0], b[0]), hi = Math.min(a[1], b[1]); if (hi - lo > .5) o.push([lo, hi]); }); }); return o; }
    function minus(A, Bv) { var o = []; A.forEach(function (a) { var cur = [a.slice()]; Bv.forEach(function (b) { var nx = []; cur.forEach(function (c) { if (b[1] <= c[0] || b[0] >= c[1]) nx.push(c); else { if (b[0] > c[0]) nx.push([c[0], b[0]]); if (b[1] < c[1]) nx.push([b[1], c[1]]); } }); cur = nx; }); o = o.concat(cur); }); return o; }
    var STUB = { 0: 't', 2: 'b', 3: 't' }; // short wall ends where two letters meet along the top
    for (i = 0; i < 4; i++) {
      var x = L[i].x0 + L[i].w, A = iv(L[i], 5), Bv = iv(L[i + 1], 0);
      minus(A, Bv).concat(minus(Bv, A)).forEach(function (q) { seg(x, q[0], x, q[1]); });
      inter(A, Bv).forEach(function (q) { var len = q[1] - q[0]; if (len > rh * 3.2) { var st = len * .2; seg(x, q[0], x, q[0] + st); seg(x, q[1] - st, x, q[1]); }
        else { var sb = rh * .62, e = STUB[i]; if (e === 't') seg(x, q[0], x, q[0] + sb); else if (e === 'b') seg(x, q[1] - sb, x, q[1]); } });
    }
    // entrances: bottom of the first T's stem and the last D
    door(L[0].x0 + L[0].cw * 2.3, H, Math.min(L[0].cw * 1.3, rh * 1.2), true);
    door(L[4].x0 + L[4].cw * 1.0, H, Math.min(L[4].cw * 1.3, rh * 1.2), true);
  }
  function overPlan(x, y) {
    var L = LAY.L, rh = LAY.rh;
    for (var i = 0; i < L.length; i++) { var l = L[i]; if (x < l.x0 || x >= l.x0 + l.w) continue;
      var cx = Math.floor((x - l.x0) / l.cw); for (var ry = 0; ry < 8; ry++) if (y >= l.r[ry] * rh && y < l.r[ry + 1] * rh) return filled(l.ch, cx, ry);
      return false; }
    return false;
  }
  function tick(now) {
    if (state === 'gone' && root.getBoundingClientRect().bottom < 0) { requestAnimationFrame(tick); return; }
    var s = stripSize(), i;
    // the plan reacts only while the cursor is on the drawing itself; elsewhere it eases back
    if (mouseX != null && LAY && overPlan(mouseX - s.L, mouseY - s.T)) {
      for (i = 0; i < 5; i++) { var c = s.L + s.W * (i + .5) / 5; wTgt[i] = 1 + 1.35 * Math.exp(-Math.pow((mouseX - c) / (s.W * .15), 2)); }
      myTgt = Math.max(-1, Math.min(1, (mouseY - (s.T + s.H / 2)) / (s.H * .45)));
    } else { for (i = 0; i < 5; i++) wTgt[i] = 1; myTgt = 0; } // off the letters: back to the first shape
    for (i = 0; i < 5; i++) wt[i] += (wTgt[i] - wt[i]) * .09;
    my += (myTgt - my) * .08;
    var t = (now - planT0) / 1000, aw = Math.min(1, t / 1.5), af = Math.max(0, Math.min(1, (t - .9) / .9));
    aw = aw < .5 ? 2 * aw * aw : 1 - Math.pow(-2 * aw + 2, 2) / 2;
    var key = wt.map(function (v) { return v.toFixed(3); }).join() + my.toFixed(3) + aw.toFixed(3) + af.toFixed(2) + s.W + s.H;
    if (key !== lastKey) { lastKey = key; drawStrip(aw, af); }
    requestAnimationFrame(tick);
  }
  var pcss = document.createElement('style');
  pcss.textContent =
    '.tdgtd-strip{position:absolute;left:0;top:0;width:100%;overflow:visible;z-index:3;pointer-events:none;opacity:0;transition:opacity .6s ease}' +
    '.tdgtd-logo.is-plan .tdgtd-strip{opacity:1}' +
    '.tdgtd-cell{transition:height 1.1s cubic-bezier(.45,0,.2,1)}' +
    '.tdgtd-tiles{transition:opacity .8s ease}.tdgtd-logo.is-plan .tdgtd-tiles{opacity:0}' +
    '.tdgtd-logo.is-plan .tdgtd-frame{opacity:0!important;transition:opacity .5s}' +
    '.tdgtd-hint{margin-top:22px;font-family:"Inter Tight","Noto Sans KR",sans-serif;font-weight:800;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#46524f);opacity:0;transition:opacity .8s ease}' +
    '.tdgtd-hint.is-on{opacity:1;animation:tdgtd-blink 2.4s ease-in-out 1s infinite}' +
    '@keyframes tdgtd-blink{0%,100%{opacity:1}50%{opacity:.35}}' +
    '.tdgtd-lead .tdgtd-hint{margin-top:26px}' +
    '.tdgtd-logo.is-plan + .tdgtd-sub,.tdgtd-logo.is-plan ~ .tdgtd-sub{margin-top:34px}' +
    'html.tdgtd-hold,html.tdgtd-hold body{overflow:hidden}' +
    '.tdgtd-sub .tdgtd-hint{font-size:11.5px;color:var(--ink,#111312)}.tdgtd-sub .tdgtd-hint span{color:var(--muted,#46524f);font-weight:700}' +
    '.tdgtd-intro.is-ask{cursor:default}.tdgtd-intro.is-ask .tdgtd-logo,.tdgtd-intro.is-ask .tdgtd-kicker{cursor:pointer}' +
    '.tdgtd-intro.is-ask .tdgtd-logo{transition:transform .5s cubic-bezier(.2,.7,.2,1)}.tdgtd-intro.is-ask.is-over .tdgtd-logo{transform:translateY(-4px)}html.tdgtd-ptr,html.tdgtd-ptr *{cursor:pointer!important}' +
    '.tdgtd-intro.is-over .tdgtd-sub .tdgtd-hint,.tdgtd-hint.is-nudge{color:var(--accent,#b8402e);animation:none;opacity:1}' +
    '.tdgtd-hint.is-nudge{animation:tdgtd-shake .45s ease}.tdgtd-logo.is-nudge{animation:tdgtd-bump .5s ease}' +
    '@keyframes tdgtd-shake{0%,100%{transform:none}25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}' +
    '@keyframes tdgtd-bump{0%,100%{transform:none}40%{transform:translateY(-7px)}}' +
    '.tdgtd-intro{cursor:pointer}';
  document.head.appendChild(pcss);

  var plans = [], state = 'note', H = document.documentElement;
  var foot = root.querySelector('.tdgtd-foot .s');
  var leadHint = document.createElement('p'); leadHint.className = 'tdgtd-hint'; leadHint.textContent = 'Click to begin';
  var lead = root.querySelector('.tdgtd-lead'); if (lead) lead.appendChild(leadHint);
  var subHint = document.createElement('p'); subHint.className = 'tdgtd-hint'; subHint.innerHTML = '↑ 제목을 클릭해 들어가기 <span>· Click the title to enter</span>';
  var sub = root.querySelector('.tdgtd-sub'); if (sub) sub.appendChild(subHint);
  if (foot) foot.textContent = 'CLICK';

  // the page does not scroll while the intro is up
  function hold(on) { H.classList.toggle('tdgtd-hold', on); }
  function blockScroll(e) { if (state !== 'gone') { e.preventDefault(); } }
  window.addEventListener('wheel', blockScroll, { passive: false });
  window.addEventListener('touchmove', blockScroll, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (state === 'gone') return;
    if ([' ', 'Spacebar', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) >= 0) e.preventDefault();
    if ((e.key === 'Enter' || e.key === ' ') && !(document.documentElement.classList.contains('ab-on'))) advance();
  });
  window.addEventListener('scroll', function () { if (state !== 'gone' && window.scrollY > 0) window.scrollTo(0, 0); }, { passive: true });

  function play() {          // the drawings fly into the letters on their own
    state = 'moving'; leadHint.classList.remove('is-on');
    var t0 = performance.now(), dur = reduce ? 1 : 3600, P1 = 0.93;
    (function f(now) {
      var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      render(e * P1);
      if (k < 1) requestAnimationFrame(f); else toPlans();
    })(t0);
  }
  function toPlans() {        // each letter becomes one floor plan
    logo.classList.add('is-plan'); planT0 = performance.now(); requestAnimationFrame(tick);
    setTimeout(function () {
      root.classList.add('is-done'); state = 'plan';
      setTimeout(function () { subHint.classList.add('is-on'); if (foot) foot.textContent = 'CLICK THE TITLE ↑'; logo.setAttribute('data-cursor', 'ENTER ↓'); root.classList.add('is-ask'); }, 900);
    }, 1500);
  }
  function leave() {          // down to the real-time search sheet
    state = 'gone'; hold(false); subHint.classList.remove('is-on');
    var sec = document.getElementById('essay');
    var to = sec ? sec.getBoundingClientRect().top + window.scrollY + window.innerHeight * 0.9 : window.innerHeight * 5;
    var from = window.scrollY, t0 = performance.now(), dur = 2400;
    (function f(now) {
      var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      window.scrollTo(0, from + (to - from) * e); gate();
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  function onTitle(x, y) {     // the intro layer lets clicks through, so test the point against the title itself
    var els = [logo, root.querySelector('.tdgtd-kicker')];
    for (var i = 0; i < els.length; i++) { if (!els[i]) continue; var b = els[i].getBoundingClientRect(), m = 8;
      if (x >= b.left - m && x <= b.right + m && y >= b.top - m && y <= b.bottom + m + (i ? 0 : 30)) return true; }
    return false;
  }
  function nudge() {          // clicked beside the title: the hint and the title answer
    subHint.classList.remove('is-nudge'); logo.classList.remove('is-nudge'); void subHint.offsetWidth;
    subHint.classList.add('is-nudge'); logo.classList.add('is-nudge');
  }
  function advance() {
    if (state === 'note') play();
    else if (state === 'plan') leave();
  }
  window.addEventListener('mousemove', function (e) {
    var on = state === 'plan' && onTitle(e.clientX, e.clientY);
    root.classList.toggle('is-over', on); document.documentElement.classList.toggle('tdgtd-ptr', on);
  });
  window.addEventListener('click', function (e) {
    if (state === 'gone' || state === 'moving') return;
    if (e.target.closest && e.target.closest('.ab-open, .ab, a, button, input')) return;
    var r = root.getBoundingClientRect(); if (r.bottom < window.innerHeight * 0.5) return;
    // once the title is a plan, only the title itself lets you in
    if (state === 'plan' && !onTitle(e.clientX, e.clientY)) { nudge(); return; }
    advance();
  });

  function gate() { window.__tdgtdIntro = state !== 'gone' || root.getBoundingClientRect().bottom > window.innerHeight * 0.35; }
  function start() {
    layout();
    root.classList.add('is-on');
    render(0); hold(true); window.scrollTo(0, 0); gate();
    setTimeout(function () { if (state === 'note') leadHint.classList.add('is-on'); }, 2600);
    window.addEventListener('scroll', function () { gate(); }, { passive: true });
  }

  window.addEventListener('resize', function () { gate(); if (logo.classList.contains('is-plan')) return; if (!g) return; layout(); var lp = lastP; lastP = -1; render(lp < 0 ? 0 : lp); });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(start); });
  else requestAnimationFrame(start);
})();
