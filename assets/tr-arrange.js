/* ───────── real-time sheet: where the search chips sit ─────────
   · chips never overlap
   · resting: scattered over the sheet, clear of the bars and the search box
   · a plan shown behind (gate-preview.js): every chip leaves the middle and piles up in loose rows on both sides
   · each change (a chip dropped into the bar, the slider moved) deals the chips out again
   · the slider under the sheet: far left = the latest day only; to the right, older days pile on —
     never more than fit without overlapping */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var stage = sec.querySelector('.statement-sticky'), field = sec.querySelector('.tr-field');
  if (!stage || !field) return;

  var mode = 'scatter', box = null, level = 0, dates = [], ready = false, seed = (Date.now() % 2147483646) + 1;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  var css = document.createElement('style');
  css.textContent =
    'html .trend .tr-field.tr-arr > .tr-e{transition:opacity .5s steps(3) var(--d,0ms),left .8s cubic-bezier(.2,.8,.2,1),top .8s cubic-bezier(.2,.8,.2,1)}' +
    'html .trend .tr-field.tr-arr > .tr-e.is-drag{transition:none!important}' +
    'html .trend .tr-field > .tr-e.is-off{opacity:0!important;pointer-events:none;transition:opacity .35s ease!important}' +
    '.tr-time{position:absolute;left:50%;top:0;transform:translateX(-50%);z-index:25;display:grid;grid-template-columns:auto auto auto;align-items:center;column-gap:12px;row-gap:7px;' +
      'font:800 10.5px/1 var(--f-g,"Inter Tight",sans-serif);letter-spacing:.08em;color:var(--ink,#111312);opacity:0;transition:opacity .6s ease;pointer-events:none}' +
    '.trend.is-in .tr-time{opacity:1;pointer-events:auto}' +
    '.tr-time .tt-d{grid-column:1 / -1;justify-self:center;font-size:11px;letter-spacing:.06em;font-variant-numeric:tabular-nums}' +
    '.tr-time .tt-d small{font-size:9.5px;color:var(--muted,#46524f);margin-left:8px;letter-spacing:.08em}' +
    '.tr-time .tt-l{color:var(--muted,#46524f)}' +
    '.tr-time input{-webkit-appearance:none;appearance:none;width:min(340px,28vw);height:14px;margin:0;background:none;cursor:pointer}' +
    '.tr-time input::-webkit-slider-runnable-track{height:1px;background:rgba(17,19,18,.45)}' +
    '.tr-time input::-moz-range-track{height:1px;background:rgba(17,19,18,.45)}' +
    '.tr-time input::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;margin-top:-5px;background:var(--ink,#111312);border:0;border-radius:0}' +
    '.tr-time input::-moz-range-thumb{width:11px;height:11px;background:var(--ink,#111312);border:0;border-radius:0}' +
    '.tr-time input:focus-visible{outline:1px dashed var(--accent,#b8402e);outline-offset:4px}';
  document.head.appendChild(css);

  // the slider
  var ui = document.createElement('div'); ui.className = 'tr-time';
  ui.innerHTML = '<span class="tt-d"></span><span class="tt-l">LATEST</span><input type="range" min="0" max="0" step="1" value="0" aria-label="검색어 기간 · 오른쪽으로 갈수록 이전 검색어까지"><span class="tt-l">ALL</span>';
  stage.appendChild(ui);
  var range = ui.querySelector('input'), dateEl = ui.querySelector('.tt-d');
  ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(function (t) { ui.addEventListener(t, function (e) { e.stopPropagation(); }); });
  range.addEventListener('input', function () { level = +range.value; seed += 977; arrange(true); });

  function chips() { return [].slice.call(field.querySelectorAll(':scope > .tr-e')).filter(function (el) { return !el.classList.contains('is-past'); }); }
  function keyOf(el) { var s = el.querySelector('.sub'), m = s && s.textContent.match(/(\d{1,2})\.(\d{1,2})/); return m ? (+m[1]) * 100 + (+m[2]) : 0; }
  function rankOf(el) { var r = el.querySelector('.rk'); return r ? parseInt(r.textContent, 10) || 99 : 99; }
  function label(k) { return String(Math.floor(k / 100)).padStart(2, '0') + '.' + String(k % 100).padStart(2, '0'); }

  function rel(el) {
    var s = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
  }
  function grow(r, m) { return { x: r.x - m, y: r.y - m, w: r.w + m * 2, h: r.h + m * 2 }; }
  function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function size(el) {
    var k = el.querySelector('.kw'), cur = null;
    if (k && el.classList.contains('is-typing') && k.dataset.full) { cur = k.textContent; k.textContent = k.dataset.full; }
    var w = el.offsetWidth, h = el.offsetHeight;
    if (cur !== null) k.textContent = cur;
    return { w: w, h: h };
  }

  // fixed things the chips keep clear of
  function obstacles(W, H) {
    var o = [];
    var hud = sec.querySelector('.tr-hud'), bar = sec.querySelector('.tr-search');
    if (hud) { o.push(grow(rel(hud), 16)); hud.querySelectorAll('.hd').forEach(function (h) { var r = rel(h); if (r.w) o.push(grow(r, 10)); }); }
    if (bar) { var b = rel(bar); o.push({ x: b.x - 24, y: b.y - 44, w: b.w + 48, h: b.h + 120 }); }   // the bar, its title above and the line / button below
    var go = sec.querySelector('.tr-pv-go'); if (go && document.documentElement.classList.contains('tr-pv')) o.push(grow(rel(go), 12));
    var t = rel(ui); if (t.w) o.push(grow(t, 14));
    var ab = document.querySelector('.ab-open'); if (ab) { var a = rel(ab); if (a.w) o.push(grow(a, 12)); }
    return o;
  }

  function place(el, x, y, show) {
    var jump = !el._placed || el.classList.contains('is-off') || el._jump || !ready;
    el._jump = false;
    if (jump) { el.style.transition = 'none'; }
    el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px';
    if (jump) { void el.offsetWidth; el.style.transition = ''; }
    el._placed = true;
    if (show) el.classList.remove('is-off');
  }

  function arrange(anim) {
    var els = chips(); if (!els.length) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    var head = sec.querySelector('.tr-head'), foot = sec.querySelector('.tr-foot');
    var gx = Math.max(16, Math.min(28, W * 0.016));
    var top = head ? rel(head).y + rel(head).h + 26 : 70;
    var footY = foot ? rel(foot).y : H - 50;
    // the slider sits just above the footer — or above the About button, when narrow screens put it down there
    var sy = footY - 46, ab = document.querySelector('.ab-open'), abr = ab ? rel(ab) : null;
    if (abr && abr.w && abr.y > H * 0.6 && abr.y < sy + 30) sy = abr.y - 48;
    ui.style.top = Math.round(sy) + 'px';
    var bot = sy - 12;

    // dates → slider
    var keys = {}; els.forEach(function (el) { keys[keyOf(el)] = 1; });
    var nd = Object.keys(keys).map(Number).sort(function (a, b) { return b - a; });
    if (nd.join() !== dates.join()) { dates = nd; level = Math.min(level, dates.length - 1); range.max = String(Math.max(0, dates.length - 1)); range.value = String(level); }
    ui.style.display = dates.length > 1 ? '' : 'none';
    var cut = dates[level] || 0;

    // who is in: the chosen days, newest first, today's ranking leading
    var want = els.filter(function (el) { return keyOf(el) >= cut && !el.classList.contains('is-drag'); });
    want.sort(function (a, b) { return (keyOf(b) - keyOf(a)) || (rankOf(a) - rankOf(b)); });
    // the same search on the same day shows once (the ranked one wins)
    var seen = {};
    want = want.filter(function (el) { var k = el.querySelector('.kw'), t = ((k && (k.dataset.full || k.textContent)) || '').trim() + '|' + keyOf(el); if (seen[t]) return false; seen[t] = 1; return true; });

    var obs = obstacles(W, H), placed = [], M = 9, shown = [];
    var sz = want.map(size);
    var free = function (r) {
      if (r.x < gx || r.x + r.w > W - gx || r.y < top || r.y + r.h > bot) return false;
      for (var i = 0; i < obs.length; i++) if (hit(r, obs[i])) return false;
      var g = grow(r, M / 2);
      for (var j = 0; j < placed.length; j++) if (hit(g, grow(placed[j], M / 2))) return false;
      return true;
    };

    if (mode === 'stack') {
      // both sides of the plan: loose rows, left side flush left, right side flush right, order dealt at random
      var cx = W / 2, x0 = box ? box.x0 - 28 : W * 0.3, x1 = box ? box.x1 + 28 : W * 0.7;
      var sides = [{ a: gx, b: Math.max(gx, x0), y: top, row: [], right: false }, { a: Math.min(W - gx, x1), b: W - gx, y: top, row: [], right: true }];
      var order = want.map(function (_, i) { return i; });
      for (var i = order.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)); var t = order[i]; order[i] = order[k]; order[k] = t; }
      var rowGap = 6, colGap = 7;
      function flush(s) {
        if (!s.row.length) return;
        var rowW = s.row.reduce(function (n, it) { return n + it.w; }, 0) + colGap * (s.row.length - 1);
        var x = s.right ? s.b - rowW : s.a, h = 0;
        s.row.forEach(function (it) { it.x = x; it.y = s.y; x += it.w + colGap; h = Math.max(h, it.h); placed.push({ x: it.x, y: it.y, w: it.w, h: it.h }); shown.push(it); });
        s.y += h + rowGap; s.row = [];
      }
      function rowW(s) { return s.row.reduce(function (n, it) { return n + it.w + colGap; }, 0); }
      order.forEach(function (i) {
        var it = { el: want[i], w: sz[i].w, h: sz[i].h };
        // the side with less piled up takes it (a little randomness so the piles differ)
        var pick = sides.slice().sort(function (p, q) { return (p.y + rowW(p) * 0.04 + rnd() * 30) - (q.y + rowW(q) * 0.04 + rnd() * 30); });
        for (var n = 0; n < 2; n++) {
          var s = pick[n], span = s.b - s.a;
          if (it.w > span) continue;
          if (rowW(s) + it.w > span) flush(s);
          var rh = Math.max(it.h, s.row.reduce(function (m, r) { return Math.max(m, r.h); }, 0));
          if (s.y + rh > bot) continue;
          s.row.push(it); return;
        }
      });
      sides.forEach(flush);
      shown.forEach(function (it) { place(it.el, it.x, it.y, true); });
    } else {
      // scattered: each chip takes the free spot farthest from the others (a few tries each), so the sheet fills evenly
      want.forEach(function (el, i) {
        var w = sz[i].w, h = sz[i].h, best = null, bestD = -1;
        for (var n = 0; n < 160 && (best === null || n < 24); n++) {
          var r = { x: gx + rnd() * Math.max(1, W - gx * 2 - w), y: top + rnd() * Math.max(1, bot - top - h), w: w, h: h };
          if (!free(r)) continue;
          var d = 1e9, cxr = r.x + w / 2, cyr = r.y + h / 2;
          for (var j = 0; j < placed.length; j++) { var p = placed[j], dx = cxr - (p.x + p.w / 2), dy = (cyr - (p.y + p.h / 2)) * 1.6; d = Math.min(d, dx * dx + dy * dy); }
          if (d > bestD) { bestD = d; best = r; }
        }
        if (best) { placed.push(best); shown.push({ el: el, x: best.x, y: best.y }); }
      });
      shown.forEach(function (it) { place(it.el, it.x, it.y, true); });
    }

    // the rest wait off-sheet
    var on = new Set(shown.map(function (it) { return it.el; }));
    els.forEach(function (el) { if (!on.has(el) && !el.classList.contains('is-drag')) el.classList.add('is-off'); });

    var oldest = dates.length ? label(cut) : '', newest = dates.length ? label(dates[0]) : '';
    dateEl.innerHTML = (oldest === newest ? newest : oldest + ' — ' + newest) + '<small>' + String(shown.length).padStart(2, '0') + ' QUERIES</small>';

    if (!ready) { ready = true; requestAnimationFrame(function () { field.classList.add('tr-arr'); }); }
  }

  // trend.js rebuilds the chips on load / resize: arrange again whenever they are replaced
  var rt = 0;
  new MutationObserver(function (ms) {
    if (!ms.some(function (m) { return m.type === 'childList'; })) return;
    clearTimeout(rt); rt = setTimeout(function () { ready = false; field.classList.remove('tr-arr'); arrange(false); }, 40);
  }).observe(field, { childList: true });
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { arrange(false); }, 220); });
  if (field.querySelector('.tr-e')) arrange(false);

  window.__trArrange = {
    shuffle: function () { seed += 7919; arrange(true); },
    stack: function (b) { mode = 'stack'; box = b; seed += 104729; arrange(true); },
    scatter: function () { mode = 'scatter'; box = null; seed += 15485863; arrange(true); },
    refresh: function () { arrange(true); }
  };
})();
