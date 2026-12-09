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

  var mode = 'stack', box = null, level = 0, dates = [], ready = false, seed = (Date.now() % 2147483646) + 1;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  var css = document.createElement('style');
  css.textContent =
    'html .trend .tr-field.tr-arr > .tr-e{transition:opacity .5s steps(3) var(--d,0ms),left .8s cubic-bezier(.2,.8,.2,1),top .8s cubic-bezier(.2,.8,.2,1)}' +
    'html .trend .tr-field.tr-arr > .tr-e.is-drag{transition:none!important}' +
    'html .trend .tr-field > .tr-e.is-off{opacity:0!important;pointer-events:none;transition:opacity .35s ease!important}' +
    /* one pill per search: [rank or magnifier] keyword  date  NEW  × */
    '@font-face{font-family:"S-Core Dream";src:url("./assets/fonts/S-CoreDream-4Regular.woff") format("woff");font-weight:100 900;font-style:normal;font-display:swap}' +
    /* everything inside a pill — Korean, Latin and numbers — in S-Core Dream 400 */
    'html body .trend .tr-field > .tr-e.tr-e.tr-e,html body .trend .tr-field > .tr-e.tr-e.tr-e .kw,html body .trend .tr-field > .tr-e.tr-e.tr-e .sub,html body .trend .tr-field > .tr-e.tr-e.tr-e .no,html body .trend .tr-field > .tr-e.tr-e.tr-e.is-new .sub:after{font-family:"S-Core Dream",sans-serif!important;font-weight:400!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e{font-size:calc(var(--fs,14px) * .9);display:inline-flex;align-items:center;column-gap:.42em;padding:.3em 1.75em .32em .62em;border:1px solid rgba(17,19,18,.3);border-radius:1.1em;white-space:nowrap;line-height:1.1;' +
      'background:rgba(255,255,255,.5) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 10%27%3E%3Cpath d=%27M2 2l6 6M8 2l-6 6%27 stroke=%27%236b6f6d%27 stroke-width=%271.4%27 stroke-linecap=%27round%27/%3E%3C/svg%3E") no-repeat right .62em center/.56em .56em}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .kw{border:0!important;background:none!important;padding:0!important;box-shadow:none!important;margin:0;line-height:1.1;display:inline-flex;align-items:center}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .kw:after{content:none!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-top .kw:before{display:none!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .no{order:-1;font-weight:900;font-size:.86em;letter-spacing:0;align-self:center;margin:0}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .no:before{content:none!important;display:none!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e:not(.is-top) .no{display:none!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .no{color:var(--ink,#111312)!important}' +
    /* the day the slider points at is sharp; every other day steps back */
    'html body .trend .tr-field > .tr-e.tr-e.tr-e[data-plan] > span{opacity:1!important;filter:none!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-dim{opacity:.34!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-dim.is-off{opacity:0!important}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e .sub{margin:0!important;padding:0!important;font-size:.78em;font-weight:700;color:var(--muted,#46524f)!important;opacity:.85;letter-spacing:.02em;font-variant-numeric:tabular-nums}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-new .sub:after{content:"NEW";margin-left:.55em;font-family:var(--f-g);font-size:.8em;font-weight:800;letter-spacing:.06em;color:var(--accent,#b8402e)}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e[data-plan]:hover{border-color:var(--ink,#111312)}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-drag{box-shadow:0 8px 22px -8px rgba(17,19,18,.45);border-color:var(--ink,#111312);background-color:rgba(255,255,255,.85)}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-drag .sub,html body .trend .tr-field > .tr-e.tr-e.tr-e.is-drag .no{opacity:1}' +
    'html body .trend .tr-field > .tr-e.tr-e.tr-e.is-desire{border-color:var(--accent,#b8402e)}' +
    '.tr-time{position:absolute;left:50%;top:0;transform:translateX(-50%);z-index:25;display:grid;grid-template-columns:auto auto auto;align-items:center;column-gap:12px;row-gap:7px;' +
      'font:800 10.5px/1 var(--f-g,"Inter Tight",sans-serif);letter-spacing:.08em;color:var(--ink,#111312);opacity:0;transition:opacity .6s ease;pointer-events:none}' +
    '.trend.is-in .tr-time{opacity:1;pointer-events:auto}' +
    '.tr-time .tt-d{grid-column:1 / -1;justify-self:center;font-size:11px;letter-spacing:.06em;font-variant-numeric:tabular-nums}' +
    '.tr-time .tt-d small{font-size:9.5px;color:var(--muted,#46524f);margin-left:8px;letter-spacing:.08em}' +
    '.tr-time .tt-l{color:var(--muted,#46524f)}' +
    '.tr-time .tt-tr{position:relative;display:block;padding-bottom:20px;margin-bottom:-20px}' +
    '.tr-time .tt-ticks{position:absolute;left:0;right:0;top:0;height:100%;pointer-events:none;z-index:0}' +
    '.tr-time .tt-tr input{position:relative;z-index:1}' +
    '.tr-time .tt-tk{position:absolute;top:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;margin:0;border:0;background:none;cursor:pointer;pointer-events:none;font:inherit;color:inherit}' +
    '.tr-time .tt-tk i{display:block;width:1px;height:9px;margin-top:2.5px;background:rgba(17,19,18,.55)}' +
    '.tr-time .tt-tk b{font:700 9.5px/1 var(--f-g,"Inter Tight",sans-serif);letter-spacing:.04em;color:var(--muted,#46524f);opacity:.75;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:auto;padding:2px 3px}' +
    '.tr-time .tt-tk.in b{opacity:1}' +
    '.tr-time .tt-tk.on b{color:var(--ink,#111312);opacity:1;font-weight:800}' +
    '.tr-time .tt-tk:hover b{color:var(--ink,#111312);opacity:1}' +
    '.tr-time input{-webkit-appearance:none;appearance:none;width:min(340px,28vw);height:14px;margin:0;background:none;cursor:pointer}' +
    '.tr-time input::-webkit-slider-runnable-track{height:1px;background:rgba(17,19,18,.45)}' +
    '.tr-time input::-moz-range-track{height:1px;background:rgba(17,19,18,.45)}' +
    '.tr-time input::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;margin-top:-5px;background:var(--ink,#111312);border:0;border-radius:0}' +
    '.tr-time input::-moz-range-thumb{width:11px;height:11px;background:var(--ink,#111312);border:0;border-radius:0}' +
    '.tr-time input:focus-visible{outline:1px dashed var(--accent,#b8402e);outline-offset:4px}' +
    /* until the slider is first moved, its handle blinks to show it can be dragged */
    '.tr-time.tt-hint input::-webkit-slider-thumb{animation:tt-blink 1.1s steps(1) infinite}' +
    '.tr-time.tt-hint input::-moz-range-thumb{animation:tt-blink 1.1s steps(1) infinite}' +
    '@keyframes tt-blink{0%{opacity:1}50%{opacity:.15}}' +
    /* …and a small arrow over the handle says: slide it to the right */
    '.tr-time .tt-arrow{position:absolute;left:-4px;top:-13px;z-index:2;width:20px;height:10px;color:var(--ink,#111312);opacity:0;pointer-events:none;transition:opacity .4s ease}' +
    '.tr-time .tt-arrow svg{display:block;width:100%;height:100%}' +
    '.tr-time.tt-hint .tt-arrow{opacity:1;animation:tt-slide 1.6s ease-in-out infinite}' +
    '@keyframes tt-slide{0%{transform:translateX(0);opacity:0}25%{opacity:1}75%{opacity:1}100%{transform:translateX(14px);opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.tr-time.tt-hint input::-webkit-slider-thumb,.tr-time.tt-hint input::-moz-range-thumb,.tr-time.tt-hint .tt-arrow{animation:none}}';
  document.head.appendChild(css);

  // the slider
  var ui = document.createElement('div'); ui.className = 'tr-time';
  ui.innerHTML = '<span class="tt-d"></span><span class="tt-l">LATEST</span><span class="tt-tr"><input type="range" min="0" max="0" step="1" value="0" aria-label="검색어 기간 · 오른쪽으로 갈수록 이전 검색어까지"><span class="tt-ticks"></span><i class="tt-arrow" aria-hidden="true"><svg viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h19M16 1l4 4-4 4"/></svg></i></span><span class="tt-l">ALL</span>';
  stage.appendChild(ui);
  var range = ui.querySelector('input'), dateEl = ui.querySelector('.tt-d');
  var ticksEl = ui.querySelector('.tt-ticks');
  // one tick and one date per day, so it reads as steps you can move between
  function drawTicks() {
    var n = dates.length; ticksEl.innerHTML = '';
    dates.forEach(function (k, i) {
      var f = n > 1 ? i / (n - 1) : 0, t = document.createElement('button');
      t.type = 'button'; t.className = 'tt-tk'; t.style.left = 'calc(5.5px + (100% - 11px) * ' + f + ')';
      t.innerHTML = '<i></i><b>' + label(k) + '</b>'; t.setAttribute('aria-label', label(k) + '까지 보기');
      t.addEventListener('click', function (e) { e.stopPropagation(); range.value = String(i); range.dispatchEvent(new Event('input')); });
      ticksEl.appendChild(t);
    });
    markTick();
  }
  function markTick() { [].forEach.call(ticksEl.children, function (t, i) { t.classList.toggle('on', i === level); t.classList.toggle('in', i < level); }); }
  ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(function (t) { ui.addEventListener(t, function (e) { e.stopPropagation(); }); });
  ui.classList.add('tt-hint');
  range.addEventListener('input', function () { ui.classList.remove('tt-hint'); level = +range.value; seed += 977; arrange(true); });

  function chips() { return [].slice.call(field.querySelectorAll(':scope > .tr-e')).filter(function (el) { return !el.classList.contains('is-past'); }); }
  function keyOf(el) { var s = el.querySelector('.sub'), m = s && s.textContent.match(/(\d{1,2})\.(\d{1,2})/); return m ? (+m[1]) * 100 + (+m[2]) : 0; }
  function rankOf(el) { return +el.dataset.drank || 99; }
  // the 1–10 marks belong to the day the slider points at; every other chip shows the magnifier
  function setRank(el, cut) {
    var r = keyOf(el) === cut ? (+el.dataset.drank || 0) : 0, no = el.querySelector('.no');
    if (r) { if (!no) { no = document.createElement('span'); no.className = 'no rk'; el.insertBefore(no, el.firstChild); } no.textContent = r + '위'; }
    el.classList.toggle('is-top', !!r);
    el.classList.toggle('is-dim', keyOf(el) !== cut);
  }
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
    if (nd.join() !== dates.join()) { dates = nd; level = Math.min(level, dates.length - 1); range.max = String(Math.max(0, dates.length - 1)); range.value = String(level); drawTicks(); }
    markTick();
    ui.style.display = dates.length > 1 ? '' : 'none';
    var cut = dates[level] || 0;

    // who is in: the chosen days, newest first, today's ranking leading
    els.forEach(function (el) { setRank(el, cut); });
    var want = els.filter(function (el) { return keyOf(el) >= cut && !el.classList.contains('is-drag'); });
    // the chosen day comes first (its 1–10 leading), then the other days, newest first
    want.sort(function (a, b) { var da = keyOf(a) === cut ? 0 : 1, db = keyOf(b) === cut ? 0 : 1, ra = da ? 99 : rankOf(a), rb = db ? 99 : rankOf(b); return (da - db) || (ra - rb) || (keyOf(b) - keyOf(a)); });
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
      // bricks: tight rows piled on both sides of the middle (the search box, or the plan when one shows);
      // left pile flush left, right pile flush right, the order dealt at random
      var bar = sec.querySelector('.tr-search'), br = bar ? rel(bar) : { x: W * 0.35, y: H * 0.45, w: W * 0.3, h: 50 };
      var x0 = box ? Math.min(box.x0, br.x) - 22 : br.x - 22, x1 = box ? Math.max(box.x1, br.x + br.w) + 22 : br.x + br.w + 22;
      var regions;
      if (x0 - gx >= 170 && W - gx - x1 >= 170) {
        regions = [{ a: gx, b: x0, y0: top, y1: bot, right: false }, { a: x1, b: W - gx, y0: top, y1: bot, right: true }];
      } else {   // narrow: above and below the search box instead
        regions = [{ a: gx, b: W - gx, y0: top, y1: br.y - 52, right: false }, { a: gx, b: W - gx, y0: br.y + br.h + 112, y1: bot, right: false }];
      }
      var rowGap = 4, colGap = 5;
      function rowW(g) { return g.row.reduce(function (n, it) { return n + it.w + colGap; }, 0); }
      // pack chips in the given order; returns what fit, with positions
      function pack(order) {
        var out = [];
        regions.forEach(function (g) { g.y = g.y0; g.row = []; });
        function flush(g) {
          if (!g.row.length) return;
          var w = rowW(g) - colGap, x = g.right ? g.b - w : g.a, h = 0;
          g.row.forEach(function (it) { it.x = x; it.y = g.y; x += it.w + colGap; h = Math.max(h, it.h); out.push(it); });
          g.y += h + rowGap; g.row = [];
        }
        order.forEach(function (i) {
          var it = { i: i, el: want[i], w: sz[i].w, h: sz[i].h };
          // the pile that is lower takes it (with a little chance, so the two differ)
          var pick = regions.slice().sort(function (p, q) { return ((p.y - p.y0) / (p.y1 - p.y0 || 1) + rnd() * 0.08) - ((q.y - q.y0) / (q.y1 - q.y0 || 1) + rnd() * 0.08); });
          for (var n = 0; n < pick.length; n++) {
            var g = pick[n];
            if (it.w > g.b - g.a) continue;
            if (rowW(g) + it.w > g.b - g.a) flush(g);
            var rh = Math.max(it.h, g.row.reduce(function (m, r) { return Math.max(m, r.h); }, 0));
            if (g.y + rh > g.y1) continue;
            g.row.push(it); return;
          }
        });
        regions.forEach(flush);
        return out;
      }
      function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
      // who fits is decided in priority order (the day's 1–10 first, then newest); then those are dealt out at random
      var prio = want.map(function (_, i) { return i; });
      var fit = pack(prio), keep = fit.map(function (it) { return it.i; }), res = fit;
      for (var tr = 0; tr < 8; tr++) { var r2 = pack(shuffled(keep)); if (r2.length === keep.length) { res = r2; break; } }
      res.forEach(function (it) { placed.push({ x: it.x, y: it.y, w: it.w, h: it.h }); shown.push(it); });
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
  // the pixel font arrives late and makes chips wider: lay them out again once fonts are in
  if (document.fonts) {
    var refit = function () { clearTimeout(rt); rt = setTimeout(function () { arrange(true); }, 60); };
    if (document.fonts.ready) document.fonts.ready.then(refit);
    document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', refit);
  }
  if (field.querySelector('.tr-e')) arrange(false);

  window.__trArrange = {
    shuffle: function () { seed += 7919; arrange(true); },
    stack: function (b) { mode = 'stack'; box = b; seed += 104729; arrange(true); },
    scatter: function () { mode = 'stack'; box = null; seed += 15485863; arrange(true); },
    refresh: function () { arrange(true); }
  };
})();
