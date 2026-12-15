/* ───────── search → desire → plan: the result screen ─────────
   The plan rises out of the search bar and settles on the left with its name under it;
   a translucent panel on the right tells its story (search · desire · world · plan).
   Two buttons at the bottom:  ← another search  ·  on to the cloud →  */
(function () {
  var sec = document.getElementById('essay');
  if (!sec) return;
  var css =
    /* panel */
    '.sr-panel{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;position:fixed;z-index:61;right:clamp(16px,2vw,28px);top:clamp(80px,10vh,104px);bottom:clamp(110px,13vh,130px);width:min(560px,36vw);' +
      'display:flex;flex-direction:column;background:rgba(214,224,221,.72);-webkit-backdrop-filter:blur(14px) saturate(110%);backdrop-filter:blur(14px) saturate(110%);' +
      'border:1px solid rgba(17,19,18,.28);box-shadow:0 30px 70px -34px rgba(20,30,28,.45);color:var(--ink,#111312);font-family:"Inter Tight","Noto Sans KR",sans-serif;' +
      'opacity:0;transform:translateX(24px);transition:opacity .6s ease,transform .7s cubic-bezier(.2,.7,.2,1)}' +
    '.sr-panel.is-on{opacity:1;transform:none}' +
    '.sr-scroll{flex:1;overflow-y:auto;padding:clamp(22px,3vh,34px) clamp(20px,2vw,28px) 28px!important;scrollbar-width:thin;scrollbar-color:rgba(17,19,18,.45) transparent}' +
    '.sr-scroll::-webkit-scrollbar{width:8px}.sr-scroll::-webkit-scrollbar-thumb{background:rgba(17,19,18,.4)}' +
    '.sr-kick{font-weight:900;font-size:15px;letter-spacing:.01em;text-transform:uppercase;margin:0 0 18px}' +
    '.sr-blk{border-left:2px solid var(--accent,#b8402e);background:rgba(17,19,18,.06);padding:12px 18px 13px;margin:0 0 14px}' +
    '.sr-l{display:flex;gap:8px;align-items:baseline;font-weight:800;font-size:12.5px;letter-spacing:.01em;color:var(--muted,#46524f);margin-bottom:6px}' +
    '.sr-l b{color:var(--accent,#b8402e);font-weight:900}' +
    '.sr-big{font-weight:900;font-size:clamp(20px,1.7vw,27px);line-height:1.18;letter-spacing:-.02em;word-break:keep-all}' +
    '.sr-p{font-weight:600;font-size:14px;line-height:1.75;color:#2b3331;margin:0 18px 14px;word-break:keep-all}' +
    '.sr-src{display:flex;flex-wrap:wrap;gap:8px;margin:-2px 18px 22px}' +
    '.sr-src a{display:inline-flex;align-items:center;gap:5px;padding:6px 11px 5px;border:1px solid rgba(17,19,18,.4);border-radius:999px;background:rgba(255,255,255,.35);' +
      'font-weight:800;font-size:12.5px;color:var(--ink,#111312);text-decoration:none;white-space:nowrap}' +
    '.sr-src a:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    '.sr-sub{margin:6px 18px 0}' +
    '.sr-sub .sr-l{margin-bottom:8px}' +
    '.sr-wt{font-weight:900;font-size:16px;margin:0 0 6px}' +
    '.sr-rows{margin:0 0 22px 18px}' +
    '.sr-rows div{display:grid;grid-template-columns:62px 1fr;gap:6px;padding:11px 0 10px;border-top:1px solid rgba(17,19,18,.16);font-weight:700;font-size:14px;line-height:1.6;word-break:keep-all}' +
    '.sr-rows dt{font-weight:900}.sr-rows dd{margin:0}' +
    '.sr-meta{margin:4px 18px 4px;display:grid;gap:0}' +
    '.sr-meta div{display:grid;grid-template-columns:72px 1fr;gap:8px;padding:8px 0 7px;border-top:1px solid rgba(17,19,18,.16);font-size:12.5px;font-weight:700}' +
    '.sr-meta dt{font-weight:900;text-transform:uppercase;font-size:11px;letter-spacing:.02em;color:var(--muted,#46524f)}.sr-meta dd{margin:0}' +
    /* the drawing settles on the left, its name under it */
    '.tr-fly.sr-settle{transition:left .8s cubic-bezier(.2,.7,.2,1),top .8s cubic-bezier(.2,.7,.2,1),width .8s cubic-bezier(.2,.7,.2,1),height .8s cubic-bezier(.2,.7,.2,1)!important;transform:none!important}' +
    '.tr-fly.sr-settle .tr-fly-cap em{display:none}' +
    '.tr-fly.sr-out{transition:opacity .45s ease!important;opacity:0!important}' +
    '.sr-panel.sr-out{transition:opacity .45s ease,transform .45s ease;opacity:0;transform:translateX(24px)}' +
    /* buttons */
    '.sr-nav{position:fixed;left:50%;bottom:clamp(22px,3.5vh,34px);transform:translateX(-50%) translateY(12px);z-index:70;display:flex;gap:16px;opacity:0;' +
      'transition:opacity .5s ease,transform .5s cubic-bezier(.2,.7,.2,1);pointer-events:none}' +
    '.sr-nav.is-on{opacity:1;transform:translateX(-50%);pointer-events:auto}' +
    '.sr-nav button{display:flex;align-items:center;gap:14px;height:52px;padding:0 24px;border:1px solid var(--ink,#111312);background:rgba(214,224,221,.72);' +
      '-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink,#111312);font:800 15px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:-.01em;cursor:pointer;white-space:nowrap}' +
    '.sr-nav button svg{width:20px;height:14px;flex:none}' +
    '.sr-nav button.nx{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    '.sr-nav button:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    '.sr-nav button.nx:hover{background:var(--accent,#b8402e);border-color:var(--accent,#b8402e);color:#fff}' +
    'html.sr-on .tr-nav{visibility:hidden}' +
    /* the desire stands out in red — in this panel and in the cloud's plan sheet alike */
    'html .detail-text.is-seq .dt-desire .sq-h{color:var(--accent,#b8402e)}' +
    '@media (max-width:860px){.sr-panel{left:12px;right:12px;width:auto;top:46vh;bottom:92px}.sr-nav button{height:44px;padding:0 16px;font-size:13px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var arrow = function (d) { return '<svg viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (d < 0 ? '<path d="M19 7H2M7 2L2 7l5 5"/>' : '<path d="M1 7h17M13 2l5 5-5 5"/>') + '</svg>'; };
  var nav = document.createElement('div'); nav.className = 'sr-nav';
  nav.innerHTML = '<button type="button" class="pv" data-cursor="SEARCH">' + arrow(-1) + '<span>다른 검색어</span></button>' +
    '<button type="button" class="nx" data-cursor="CLOUD"><span>욕망들 속으로</span>' + arrow(1) + '</button>';
  document.body.appendChild(nav);

  var H = document.documentElement, cur = null;   // { i, fly, veil, panel, shown, closing }
  function setRect(el, r) { el.style.left = r.x + 'px'; el.style.top = r.y + 'px'; el.style.width = el.style.height = r.s + 'px'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function metaOf(p, l) { return ((p.meta || []).filter(function (m) { return m.label === l; })[0] || {}).value || ''; }

  // the same panel as the cloud's plan sheet: this is the sheet's own markup; trend.js then turns it into
  // 01 검색어 → 02 욕망 → 03 세계관(+) → 04 집 with the article and DETAILS toggles, exactly as in the cloud
  function panelHTML(p, i) {
    var n = p.news || {}, q = p.query || metaOf(p, 'Search');
    var h = '<p class="label">Speculative World ' + esc(p.no || String(i + 1).padStart(3, '0')) + '</p>';
    h += '<div class="dt-search"><span class="dt-l">검색어 · SEARCH</span><span class="dt-q">' + esc(q) + '</span></div>';
    h += '<h2>' + esc(p.title || '') + '</h2>';
    h += '<dl class="detail-desire"><div><dt class="label">Desire</dt><dd>' + esc(p.desire || n.desire || '') + '</dd></div>' +
      (p.condition ? '<div><dt class="label">Social condition</dt><dd>' + esc(p.condition) + '</dd></div>' : '') + '</dl>';
    if ((p.scenario || []).length) h += '<div class="detail-scenario">' + p.scenario.map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('') + '</div>';
    h += '<dl class="detail-meta">' + (p.meta || []).map(function (m) { return '<div><dt class="label">' + esc(m.label) + '</dt><dd>' + esc(m.value) + '</dd></div>'; }).join('') + '</dl>';
    return h;
  }

  // where the drawing sits: centred in the space left of the panel
  function planRect(panel) {
    var W = window.innerWidth, Hh = window.innerHeight;
    if (W <= 860) { var s0 = Math.min(W * 0.62, Hh * 0.3); return { x: (W - s0) / 2, y: Hh * 0.08, s: s0 }; }
    var pr = panel.getBoundingClientRect(), left = pr.left, top = 90, bot = Hh - 150;
    var s = Math.min(left * 0.72, (bot - top) * 0.86);
    return { x: (left - s) / 2, y: top + (bot - top - s) / 2 - 18, s: s };
  }

  // replaces the old "plan rises, click anywhere to dive into the cloud"
  window.__trFly = function (i, bar) {
    if (cur) return;
    var p = (window.__extraPlans || [])[i]; if (!p) return;
    var br = bar.getBoundingClientRect();
    var fly = document.createElement('div'); fly.className = 'tr-fly';
    fly.innerHTML = '<img alt="" src="' + esc(p.image) + '"><span class="tr-fly-cap">' + esc(p.title || '') + '</span>';
    var S0 = Math.min(window.innerWidth * 0.62, window.innerHeight * 0.52);
    setRect(fly, { x: (window.innerWidth - S0) / 2, y: (window.innerHeight - S0) / 2, s: S0 });
    var sx = (br.left + br.width / 2) - window.innerWidth / 2, sy = (br.top + br.height / 2) - window.innerHeight / 2;
    fly.style.transform = 'translate(' + sx + 'px,' + sy + 'px) scale(.08)'; fly.style.opacity = '0';
    document.body.appendChild(fly);
    sec.classList.add('is-flying');
    void fly.offsetWidth;
    fly.classList.add('is-up'); fly.style.transform = 'none'; fly.style.opacity = '1';      // the plan rises out of the search bar
    var veil = document.createElement('div'); veil.className = 'tr-veil'; document.body.insertBefore(veil, fly); void veil.offsetWidth; veil.classList.add('is-on');
    var panel = document.createElement('aside'); panel.className = 'sr-panel'; panel.setAttribute('aria-label', 'About this plan');
    panel.innerHTML = '<div class="sr-scroll detail-text">' + panelHTML(p, i) + '</div>';
    document.body.appendChild(panel);
    H.classList.add('sr-on');
    cur = { i: i, fly: fly, veil: veil, panel: panel, shown: false, closing: false };
    setTimeout(settle, 1000);
  };
  function settle() {
    if (!cur) return;
    cur.fly.classList.remove('is-up'); cur.fly.classList.add('sr-settle');
    setRect(cur.fly, planRect(cur.panel));
    cur.panel.classList.add('is-on');
    nav.classList.add('is-on');
    cur.shown = true;
  }
  window.addEventListener('resize', function () { if (cur && cur.shown) setRect(cur.fly, planRect(cur.panel)); });

  function cleanup(c) {
    nav.classList.remove('is-on');
    H.classList.remove('sr-on');
    c.fly.classList.add('sr-out'); c.panel.classList.add('sr-out'); c.panel.classList.remove('is-on');
    c.veil.classList.remove('is-on');
    setTimeout(function () { c.fly.remove(); c.panel.remove(); c.veil.remove(); }, 700);
    sec.classList.remove('is-flying');
  }
  // ← another search: the screen closes, the search bar is free for another keyword
  function prev() {
    if (!cur || cur.closing) return;
    var c = cur; c.closing = true; cur = null; cleanup(c);
  }
  // → on to the cloud: the page dives down and the cloud frames this plan
  function next() {
    if (!cur || cur.closing) return;
    var c = cur, i = c.i; c.closing = true; cur = null; cleanup(c);
    setTimeout(function () {
      var b = document.querySelector('.tr-nav-b[data-go="cloud"]'); if (b) b.click();
      var t0 = Date.now();
      (function waitCloud() {
        if (window.__trMode !== 'cloud') { if (Date.now() - t0 < 6000) return setTimeout(waitCloud, 80); return; }
        var cam = window.__cam, S = window.__cloud;
        if (cam) { cam.focus = i; cam.aim = i; cam.tD = 3.6; cam.keepHover = true; }
        if (S && S.setHover) S.setHover(i);
        setTimeout(function () { if (cam) cam.keepHover = false; }, 3500);
      })();
    }, 150);
  }
  nav.querySelector('.pv').addEventListener('click', function (e) { e.stopPropagation(); prev(); });
  nav.querySelector('.nx').addEventListener('click', function (e) { e.stopPropagation(); next(); });
  window.addEventListener('keydown', function (e) {
    if (!cur || !cur.shown) return;
    if (e.key === 'ArrowLeft' || e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); prev(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); next(); }
  }, true);
})();

/* ───────── plan sheet as one reading line ─────────
   검색어 → STEP 1 욕망 추출 → 욕망 → STEP 2 세계관 생성 → 세계관 → STEP 3 공간언어로 치환 → 도면 '…집'
   Used by the cloud's plan sheet and the search-result panel alike (both are a .detail-text). */
(function () {
  var css =
    '.detail-text.is-flow > :not(.fl){display:none!important}' +
    '.detail-text.is-flow{gap:0!important}' +
    '.fl{position:relative;font-family:"Inter Tight","Noto Sans KR",sans-serif;color:var(--ink,#111312);padding:2px 0 26px}' +
    '.fl-kick{margin:0 0 22px;font-weight:900;font-size:13px;letter-spacing:.02em;text-transform:uppercase}' +
    '.fl-kick small{font-weight:700;color:var(--muted,#46524f);margin-left:8px;letter-spacing:0;text-transform:none}' +
    '.fl-line{position:relative;padding-left:26px}' +
    '.fl-line:before{content:"";position:absolute;left:5px;top:10px;bottom:16px;width:1px;background:rgba(17,19,18,.28)}' +
    '.fl-node{position:relative;margin:0 0 4px}' +
    '.fl-node:before{content:"";position:absolute;left:-26px;top:5px;width:11px;height:11px;border-radius:50%;background:var(--paper,#c8d6d2);border:1.5px solid var(--ink,#111312);box-sizing:border-box}' +
    '.fl-node.is-desire:before{background:var(--accent,#b8402e);border-color:var(--accent,#b8402e)}' +
    '.fl-node.is-plan:before{background:var(--ink,#111312);border-radius:0}' +
    '.fl-l{display:block;font-weight:800;font-size:11.5px;letter-spacing:.04em;color:var(--muted,#46524f);margin-bottom:5px}' +
    '.fl-h{margin:0;font-weight:900;font-size:clamp(20px,1.65vw,25px);line-height:1.25;letter-spacing:-.025em;word-break:keep-all}' +
    '.fl-node.is-desire .fl-h{color:var(--accent,#b8402e)}' +
    '.fl-q{display:inline-flex;align-items:center;gap:.32em}.fl-mag{width:.78em;height:.78em;flex:none;color:var(--accent,#b8402e);transform:translateY(.04em)}' +
    '.fl-s{margin:7px 0 0;font-weight:600;font-size:13.5px;line-height:1.65;color:#2f3836;word-break:keep-all}' +
    '.fl-src{display:flex;flex-wrap:wrap;gap:6px;margin:9px 0 0}' +
    '.fl-src a{padding:4px 9px 3px;border:1px solid rgba(17,19,18,.35);border-radius:999px;font-weight:800;font-size:11.5px;color:var(--ink,#111312);text-decoration:none;background:rgba(255,255,255,.3)}' +
    '.fl-src a:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    '.fl-step{position:relative;margin:16px 0 18px;padding:11px 14px 12px;background:rgba(17,19,18,.05);border-left:2px solid rgba(17,19,18,.25)}' +
    '.fl-step:before{content:"↓";position:absolute;left:-26px;top:9px;width:11px;text-align:center;font-weight:900;font-size:12px;color:var(--muted,#46524f);background:transparent}' +
    '.fl-st{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}' +
    '.fl-st i{font-style:normal;font-weight:900;font-size:10.5px;letter-spacing:.08em;color:var(--accent,#b8402e)}' +
    '.fl-st b{font-weight:900;font-size:13px}' +
    '.fl-step p{margin:0;font-weight:600;font-size:13px;line-height:1.62;color:#3a4442;word-break:keep-all}' +
    '.fl-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}' +
    '.fl-chips span{padding:3px 8px 2px;background:var(--ink,#111312);color:var(--paper,#c8d6d2);font-weight:800;font-size:11px}' +
    '.fl-more{display:inline-flex;align-items:center;gap:6px;margin-top:9px;padding:0;border:0;background:none;font:800 12px/1 "Inter Tight","Noto Sans KR",sans-serif;color:var(--ink,#111312);cursor:pointer}' +
    '.fl-more i{font-style:normal;color:var(--accent,#b8402e);font-weight:900;transition:transform .2s}.fl-more.is-on i{transform:rotate(45deg)}' +
    '.fl-rows{margin:8px 0 0;display:none}.fl-rows.is-on{display:block}' +
    '.fl-rows div{display:grid;grid-template-columns:76px 1fr;gap:8px;padding:7px 0 6px;border-top:1px solid rgba(17,19,18,.14);font-size:12.5px;line-height:1.55;font-weight:600;word-break:keep-all}' +
    '.fl-rows dt{font-weight:900}.fl-rows dd{margin:0;color:#2f3836}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* TDGTD plan sheet. Big screens: a 1.155 : 1 sheet, every size a share of the sheet's width (cqw),
     so the proportions match the layout file. Phones: one scrolling column. */
  // fine paper grain for the sheet
  var NOISE = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .2  0 0 0 0 .2  0 0 0 .09 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>') + '")';
  // brighter, a little coarser grain for the dark sheet
  var GRAIN = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="g" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .92  0 0 0 0 .94  0 0 0 0 .93  .2 0 0 0 -.09"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>') + '")';
  var css2 =
    /* all numbers from the layout PDF: sheet 656.68 × 568.54 pt, 1 pt = .15228 cqw */
    '.detail-text.is-dg > :not(.dg){display:none!important}' +
    'html body .detail.detail{z-index:91}' +
    'html body .detail .detail-sheet{border:0}' +
    'html body .detail .detail-plan{background:none;border:0}' +
    'html body .detail .detail-plan > img{display:none!important}' +
    'html body .detail .dg-fig{position:absolute;overflow:hidden;aspect-ratio:var(--ar);background:none}' +
    'html body .detail .dg-fig img{position:absolute;left:0;top:0;right:auto;bottom:auto;width:calc(100% / var(--bw));max-width:none;height:auto;padding:0;transform:translate(calc(var(--bx) * -100%),calc(var(--by) * -100%));mix-blend-mode:multiply;transition:none;object-fit:fill}' +
    'html body .detail .detail-text{background:none;-webkit-backdrop-filter:none;backdrop-filter:none}' +
    '.detail .detail-zoomhint{display:none!important}' +
    '.dg{color:#231f20}' +
    '.dg-row{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:3cqw;align-items:start}' +
    '.dg-row + .dg-row:after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:#231f20;opacity:var(--hair,.4)}' +
    '.dg-row:before{content:"";position:absolute;background:#231f20}' +
    '.dg-en{display:block;font-family:"IBM Plex Sans KR",sans-serif;font-weight:400;text-transform:uppercase;white-space:nowrap;letter-spacing:0;line-height:1}' +
    '.dg-ko{display:flex;flex-wrap:wrap;align-items:center;font-family:"Noto Sans KR",sans-serif;font-weight:100;line-height:1;color:#777878}' +
    '.dg-kt{margin-left:1em;font-family:"Noto Sans KR",sans-serif;font-weight:300;font-size:.75em;letter-spacing:0;text-transform:none;color:#555655}' +
    '.dg-row.has-x{cursor:pointer}' +
    '.dg-row.has-x .dg-en:after{content:"+";display:inline-block;margin-left:.6em;font-weight:300;color:#777878;transition:transform .2s}' +
    '.dg-row.is-open .dg-en:after{transform:rotate(45deg)}' +
    '.dg-x{grid-column:1 / -1;display:none}.dg-row.is-open .dg-x{display:block}' +
    '.dg-x p{margin:calc(1.4 * var(--u,1cqw)) 0 0;max-width:46em;font-family:"Noto Sans KR",sans-serif;font-weight:400;font-size:max(13px,calc(1.3 * var(--u,1cqw)));line-height:1.65;color:#262727;word-break:keep-all}' +
    'html body .detail .detail-text.is-x{position:relative;z-index:2;mix-blend-mode:difference}' +
    'html body .detail .detail-text.is-x > .dg{position:absolute;left:0;right:0;bottom:0}' +
    '.dg-src{display:inline-flex;flex-wrap:wrap}' +
    '.dg-src a{display:inline-flex;align-items:center;border:1px solid #555;border-radius:999px;font-family:"Noto Sans","Noto Sans KR",sans-serif;font-weight:500;line-height:1;color:#2a2a2a;text-decoration:none;white-space:nowrap}' +
    '.dg-src a:hover{background:#231f20;border-color:#231f20;color:#fff}' +
    '.dg-v{text-align:right;min-width:0;justify-self:end}' +
    '.dg-v b{display:block;font-family:"IBM Plex Sans KR",sans-serif;font-weight:600;line-height:1;letter-spacing:0;color:#231f20;word-break:keep-all}' +
    '.dg-v .dg-br{position:relative;display:inline-block;font-style:normal;width:0;height:0;vertical-align:baseline}' +
    '.dg-v .dg-br:before{content:"";position:absolute;width:.19em;height:.329em;border:0 solid #231f20}' +
    '.dg-v .dg-br.o:before{top:-.851em;right:-.037em;border-left-width:max(.5px,.0357em);border-top-width:max(.5px,.0357em)}' +
    '.dg-v .dg-br.c:before{top:-.084em;left:.05em;border-right-width:max(.5px,.0357em);border-bottom-width:max(.5px,.0357em)}' +
    '.dg-v small{display:block;font-family:"Noto Sans KR",sans-serif;font-weight:300;line-height:1;color:#3c3c3d}' +
    '.dg-tags{grid-column:1 / -1;display:none;flex-wrap:wrap}.dg-row.is-open .dg-tags{display:flex}' +   // the scenario opens with its row, like the other notes
    '.dg-world{flex:1 1 100%;margin:0;font-family:"Noto Sans KR",sans-serif;font-weight:400;line-height:1.6;color:inherit;word-break:keep-all}' +
    '.dg-world em{font-style:normal;font-weight:300;opacity:.6;margin-right:.7em}' +
    '.dg-tags span{display:inline-flex;align-items:center;border-radius:999px;background:#1d1e1e;color:#e8e9e9;font-family:"Noto Sans KR",sans-serif;font-weight:350;line-height:1;white-space:nowrap}' +
    '.dg-side{color:#494a4a}' +
    '.dg-logo{display:block;color:#0e0f0f}' +
    '.dg-meta{font-family:"Noto Sans",sans-serif;font-stretch:75%;font-weight:400}' +
    '.dg-meta div{display:flex;justify-content:space-between;gap:8px;color:#262727}.dg-meta div + div{color:#2e2f2f}' +
    '.dg-lay{position:absolute;display:flex;gap:.6em;padding:0;border:0;background:none;font-family:"Noto Sans",sans-serif;font-stretch:75%;font-weight:400;letter-spacing:.04em;color:#8e8f8f;cursor:pointer}' +
    '.dg-lay span{padding-bottom:.15em;border-bottom:1px solid transparent}.dg-lay span.on{color:#231f20;border-bottom-color:#231f20}.dg-lay:hover span{color:#231f20}' +
    '@media (max-width:760px),(max-aspect-ratio:5/4){.dg-lay{display:none}}' +
    /* big screens */
    '@media (min-width:761px){' +
      'html body .detail{display:grid;place-items:center;padding:0;background:rgba(30,34,32,.1);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
      'html body .detail .detail-sheet{display:grid;position:relative;height:min(96vh,calc((100vw - 24px) / 1.155));width:auto;aspect-ratio:656.68 / 568.54;container-type:inline-size;--u:1cqw;' +
        'grid-template-columns:19.95% minmax(0,1fr) 6.865%;grid-template-rows:5.9% minmax(0,1fr) 5.3% auto 3.88%;' +
        'background:' + NOISE + ',rgba(251,252,252,.84);-webkit-backdrop-filter:blur(10px) saturate(115%);backdrop-filter:blur(10px) saturate(115%);box-shadow:0 26px 70px -30px rgba(20,20,15,.45);overflow:hidden}' +
      'html body .detail .detail-bar{position:absolute;top:calc(2.75 * var(--u));right:calc(2.85 * var(--u));z-index:3;display:block;padding:0;border:0;background:none}' +
      'html body .detail .detail-bar > :not(.detail-nav){display:none!important}' +
      'html body .detail .detail-nav{display:flex;gap:calc(1.75 * var(--u));padding:0;background:none}' +
      'html body .detail .detail-nav button{font:800 max(9px,calc(1.25 * var(--u)))/1 "Inter","Inter Tight",sans-serif;letter-spacing:0;color:#7a7b7e}' +
      'html body .detail .detail-nav button:hover{color:#000;text-decoration:none}' +
      'html body .detail .detail-plan{grid-column:2;grid-row:2;position:relative;width:auto;height:auto;left:auto;top:auto;container-type:size;overflow:visible}' +
      'html body .detail .detail-text{grid-column:2;grid-row:4;position:static;padding:0 0 0 calc(.18 * var(--u));display:block;overflow:visible}' +
      'html body .detail .dg-fig{left:0;top:50%;transform:translateY(-50%);width:calc(var(--bw) / var(--bm,1) * min(100cqw,100cqh))}' +
      '.dg-side{position:absolute;left:0;top:0;bottom:0;width:calc(14.91 * var(--u))}' +
      '.dg-lay{left:calc(1.313 * var(--u));bottom:calc(2 * var(--u));font-size:max(8px,calc(.95 * var(--u)))}' +
      '.dg-side:after{content:"";position:absolute;right:0;top:calc(2.319 * var(--u));bottom:calc(1.084 * var(--u));width:max(1px,calc(.2 * var(--u)));background:#6c6d6d}' +
      '.dg-logo{position:absolute;left:calc(1.183 * var(--u));top:calc(2.978 * var(--u));width:calc(11.569 * var(--u));height:calc(2.703 * var(--u))}' +
      '.dg-meta{position:absolute;left:calc(1.313 * var(--u));top:var(--meta-top,calc(7.95 * var(--u)));width:calc(11.467 * var(--u));font-size:calc(.9247 * var(--u));line-height:calc(1.2 * var(--u))}' +
      '.dg-row{padding:var(--row-pt,calc(1.82 * var(--u))) 0 var(--row-pb,calc(1.5 * var(--u))) calc(2.06 * var(--u))}.dg-row:first-child{padding-top:0}' +
      '.dg-row:before{left:calc(.56 * var(--u));top:calc(1.824 * var(--u));width:calc(.522 * var(--u));height:calc(.522 * var(--u))}.dg-row:first-child:before{top:0}' +
      '.dg-row:last-child{padding-bottom:0}' +
      '.dg-en{font-size:calc(2.132 * var(--u));margin-top:var(--en-dy,calc(.4 * var(--u)))}' +
      '.dg-ko{gap:calc(.5 * var(--u)) calc(1.1 * var(--u));margin-top:var(--ko-dy,calc(.7 * var(--u)));font-size:calc(1.066 * var(--u))}' +
      '.dg-src{gap:calc(.6 * var(--u))}.dg-src a{position:relative;top:calc(.6 * var(--u));height:max(17px,calc(1.95 * var(--u)));margin:calc(-.45 * var(--u)) 0;padding:0 calc(1.02 * var(--u));font-size:max(10px,calc(1.1 * var(--u)))}' +
      '.dg-v{max-width:100%;padding-right:calc(1.07 * var(--u))}.dg-v b{font-size:calc(2.132 * var(--u));margin-top:var(--en-dy,calc(.4 * var(--u)))}' +
      '.dg-row:first-child .dg-v{padding-right:calc(1.55 * var(--u))}' +
      '.dg-v small{margin-top:var(--ko-dy,calc(.7 * var(--u)));font-size:calc(1.066 * var(--u))}' +
      '.dg-tags{gap:calc(.8 * var(--u)) calc(2.55 * var(--u));margin:var(--tag-dy,calc(2.0 * var(--u))) 0 0 calc(-.1 * var(--u))}' +
      '.dg-tags span{height:calc(2.528 * var(--u));padding:0 calc(1.15 * var(--u));font-size:calc(1.066 * var(--u))}.dg-world{font-size:calc(1.24 * var(--u))}' +
    '}' +
    /* wide sheet (#wide): plan large on the left, the three rows stacked on the right.
       --u keeps every size equal to the regular sheet of the same height */
    '@media (min-width:761px) and (min-aspect-ratio:5/4){' +
      'html.dg-wide body .detail .detail-sheet{height:min(96vh,calc((100vw - 24px) / 1.6));aspect-ratio:1.6 / 1;container-type:size;--u:1.155cqh;' +
        'grid-template-columns:14.44% minmax(0,1fr) 3.4% 25.2% 5%;grid-template-rows:5.9% minmax(0,1fr) 3.88%}' +
      'html.dg-wide body .detail .detail-plan{grid-column:2;grid-row:2}' +
      'html.dg-wide body .detail .detail-text{grid-column:4;grid-row:2;align-self:end;padding:0}' +
      'html.dg-wide .dg-row{grid-template-columns:minmax(0,1fr);row-gap:0}' +
      'html.dg-wide .dg-v{justify-self:start;text-align:left;padding-right:0!important;margin-top:calc(1.3 * var(--u))}' +
      'html.dg-wide .dg-v b{line-height:1.3;margin-top:0}' +
      'html.dg-wide .dg-v .dg-br.c:before{left:.05em}' +
      'html.dg-wide .dg-tags{margin-top:calc(1.6 * var(--u))}' +
    '}' +
    /* type scale tidy: label 1.3 / value 2.5 / small .98, spacing on a .55u step, label and value share a baseline */
    '@media (min-width:761px){' +
      '.dg-row{align-items:baseline;padding:calc(1.65 * var(--u)) 0 calc(1.65 * var(--u)) calc(2.06 * var(--u))}' +
      '.dg-row:before{display:none}' +
      '.dg-en{position:relative;font-size:calc(1.3 * var(--u));letter-spacing:.07em;margin-top:0}' +
      '.dg-en:before{content:"";position:absolute;left:calc(-1.5 * var(--u));top:.27em;width:calc(.45 * var(--u));height:calc(.45 * var(--u));background:#231f20}' +
      '.dg-ko{margin-top:calc(.55 * var(--u));font-size:calc(.98 * var(--u))}' +
      '.dg-k > .dg-ko{margin-top:calc(1.65 * var(--u))}.dg-k > .dg-ko .dg-src a{top:0;margin:0}' +
      '.dg-v b{font-size:calc(2.5 * var(--u));line-height:1.18;margin-top:0}' +
      '.dg-v small{margin-top:calc(.55 * var(--u));font-size:calc(.98 * var(--u))}' +
      '.dg-tags{gap:calc(.8 * var(--u)) calc(1 * var(--u));margin-top:calc(1.65 * var(--u))}' +
      '.dg-tags span{height:calc(2.7 * var(--u));padding:0 calc(1.3 * var(--u));font-size:calc(1.2 * var(--u));font-weight:400}.dg-world{font-size:calc(1.3 * var(--u))}' +
    '}' +
    'html body .detail,html body .detail *{scrollbar-width:thin;scrollbar-color:rgba(17,19,18,.22) transparent}' +
    'html body .detail::-webkit-scrollbar,html body .detail *::-webkit-scrollbar{width:6px;height:6px;background:transparent}' +
    'html body .detail::-webkit-scrollbar-track,html body .detail *::-webkit-scrollbar-track{background:transparent}' +
    'html body .detail::-webkit-scrollbar-thumb,html body .detail *::-webkit-scrollbar-thumb{background:rgba(17,19,18,.22);border-radius:3px}' +
    'html body .detail::-webkit-scrollbar-button,html body .detail *::-webkit-scrollbar-button{display:none;height:0}' +
    /* inverted sheet: dark paper, everything on it flipped to light */
    'html body .detail .detail-sheet.detail-sheet{background:' + GRAIN + ',' + NOISE + ',rgba(18,21,20,.9);background-blend-mode:normal}' +
    'html body .detail .detail-sheet > .dg-side,html body .detail .detail-sheet > .detail-plan,html body .detail .detail-sheet > .detail-text,html body .detail .detail-sheet > .detail-bar{filter:invert(1)}' +
    /* phones: one scrolling column */
    '@media (max-width:760px){' +
      'html body .detail{padding:8px;background:rgba(30,34,32,.1);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
      'html body .detail .detail-sheet{display:flex;flex-direction:column;height:100%;overflow-y:auto;background:' + NOISE + ',rgba(251,252,252,.86);-webkit-backdrop-filter:blur(10px) saturate(115%);backdrop-filter:blur(10px) saturate(115%);grid-template-rows:none}' +
      '.dg-side{order:0;position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding:16px 16px 12px;border-bottom:1px solid #565757}' +
      '.dg-logo{width:112px;height:26px}.dg-meta{width:120px;font-size:9.5px;line-height:1.3}' +
      'html body .detail .detail-bar{order:1;display:flex;justify-content:flex-end;padding:10px 16px 0;border:0;background:none}' +
      'html body .detail .detail-bar > :not(.detail-nav){display:none!important}' +
      'html body .detail .detail-nav button{font:800 11px/1 "Inter","Inter Tight",sans-serif;color:#7a7b7e}' +
      'html body .detail .detail-plan{order:2;position:relative;flex:none;width:100%;aspect-ratio:1 / 1;height:auto;background:none;border:0;container-type:size}' +
      'html body .detail .dg-fig{left:50%;top:50%;transform:translate(-50%,-50%);width:calc(var(--bw) / var(--bm,1) * min(90cqw,90cqh))}' +
      'html body .detail .detail-text{order:3;flex:none;display:block;overflow:visible;padding:0 16px 28px}' +
      '.dg-row{column-gap:14px;padding:18px 0 14px 18px}.dg-row:first-child{padding-top:10px}' +
      '.dg-row:before{left:4px;top:20px;width:5px;height:5px}.dg-row:first-child:before{top:12px}' +
      '.dg-en{font-size:16px}.dg-ko{gap:6px 8px;margin-top:7px;font-size:11.5px;font-weight:300}' +
      '.dg-src{gap:6px}.dg-src a{height:22px;padding:0 9px;font-size:11.5px}' +
      '.dg-v{max-width:58vw}.dg-v b{font-size:16px}.dg-v small{margin-top:7px;font-size:10.5px;font-weight:300}' +
      '.dg-tags{gap:8px 10px;margin:16px 0 0}.dg-tags span{height:26px;padding:0 13px;font-size:11.5px}.dg-world{font-size:12.5px}' +
    '}';
  var st2 = document.createElement('style'); st2.textContent = css2; document.head.appendChild(st2);
  var ink = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  ink.setAttribute('width', '0'); ink.setAttribute('height', '0'); ink.setAttribute('aria-hidden', 'true');
  ink.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  // paper (light) → transparent, lines → #282527, anti-aliased edges in between
  ink.innerHTML = '<filter id="dg-ink" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .157  0 0 0 0 .145  0 0 0 0 .153  -.433 -.433 -.433 0 1.2"/></filter>';
  document.body.appendChild(ink);

  var proc = null, loading = null, busy = false, BB = null;
  fetch('./assets/plan-bbox.json').then(function (r) { return r.json(); }).then(function (j) { BB = j || {}; sync(); }).catch(function () { BB = {}; });
  function load() {
    if (!loading) loading = fetch('./assets/process.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { proc = j || {}; }).catch(function () { proc = {}; });
    return loading;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function meta(p, l) { return ((p.meta || []).filter(function (m) { return m.label === l; })[0] || {}).value || ''; }
  function planOf(box) {
    var q = '', batch = '';
    box.querySelectorAll('.detail-meta > div').forEach(function (row) {
      var dt = row.querySelector('dt'), dd = row.querySelector('dd'); if (!dt || !dd) return;
      var l = dt.textContent.trim().toUpperCase();
      if (l === 'SEARCH') q = dd.textContent.trim(); if (l === 'BATCH') batch = dd.textContent.trim();
    });
    var h2 = box.querySelector('h2'), title = h2 ? h2.textContent.trim() : '';
    return (window.__extraPlans || []).filter(function (p) { return p.query === q && (p.title || '').trim() === title && (!batch || meta(p, 'Batch') === batch); })[0] || null;
  }
  function procOf(p) {
    if (!proc) return null;
    var b = meta(p, 'Batch'), hit = null;
    Object.keys(proc).forEach(function (k) { var e = proc[k]; if (!hit && k.indexOf(b + '_') === 0 && e.s1 && e.s1.keyword === p.query && (!e.s3 || e.s3.title === p.title)) hit = e; });
    if (!hit) Object.keys(proc).forEach(function (k) { var e = proc[k]; if (!hit && k.indexOf(b + '_') === 0 && e.s1 && e.s1.keyword === p.query) hit = e; });
    return hit;
  }
  function build(p, e) {
    var n = p.news || {}, s1 = (e && e.s1) || {}, s2 = (e && e.s2) || null, s3 = (e && e.s3) || null;
    var world = (s2 && s2.title) || meta(p, 'World');
    var rows = (p.scenario || []).map(function (s) { var k = String(s).indexOf(' · '); return k > 0 ? [s.slice(0, k), s.slice(k + 3)] : ['', s]; });
    var src = (n.sources || []).map(function (s) { return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" data-cursor="READ">' + esc(s.press || host(s.url) || '기사') + ' ↗</a>'; }).join('');
    var h = '<p class="fl-kick">Speculative World ' + esc(p.no || '') + '</p><div class="fl-line">';
    // 검색어
    h += '<div class="fl-node"><span class="fl-l">검색어</span><p class="fl-h fl-q">' + esc(p.query) + '<svg class="fl-mag" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg></p>' +
      ((n.reason || s1.reason) ? '<p class="fl-s">' + esc(n.reason || s1.reason) + '</p>' : '') + (src ? '<div class="fl-src">' + src + '</div>' : '') + '</div>';
    // STEP 1
    var why1 = n.note || s1.note;
    h += '<div class="fl-step"><div class="fl-st"><i>STEP 1</i><b>검색어에서 욕망 추출</b></div>' + (why1 ? '<p>' + esc(why1) + '</p>' : '') + '</div>';
    // 욕망
    h += '<div class="fl-node is-desire"><span class="fl-l">욕망</span><p class="fl-h">' + esc(p.desire || n.desire || s1.desire || '') + '</p></div>';
    // STEP 2
    h += '<div class="fl-step"><div class="fl-st"><i>STEP 2</i><b>욕망을 극대화한 세계관 생성</b></div>' + (s2 && s2.core ? '<p>' + esc(s2.core) + '</p>' : '<p>이 욕망이 끝까지 밀어붙여져 일상의 규칙이 된 세계를 상상합니다.</p>') + '</div>';
    // 세계관
    h += '<div class="fl-node"><span class="fl-l">세계관' + (s2 && s2.year ? ' · ' + esc(s2.year) : '') + '</span><p class="fl-h">「' + esc(world) + '」</p>' +
      (s2 && s2.resident ? '<p class="fl-s">이 세계에 사는 사람 — ' + esc(s2.resident) + '</p>' : '') +
      (rows.length ? '<button type="button" class="fl-more" data-cursor="OPEN">이 세계의 생활 <i>+</i></button><dl class="fl-rows">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>';
    // STEP 3
    var lex = s3 && s3.lexicon ? s3.lexicon.map(function (x) { return '<span title="' + esc(x[2] || '') + '">' + esc(x[0]) + '</span>'; }).join('') : '';
    var rules = [];
    if (s3 && s3.near) s3.near.forEach(function (x) { rules.push(['붙인다', x[0] + ' ↔ ' + x[1] + (x[2] ? ' — ' + x[2] : '')]); });
    if (s3 && s3.far) s3.far.forEach(function (x) { rules.push(['떨어뜨린다', x[0] + ' ↔ ' + x[1] + (x[2] ? ' — ' + x[2] : '')]); });
    h += '<div class="fl-step"><div class="fl-st"><i>STEP 3</i><b>세계관을 공간언어로 치환</b></div>' +
      (s3 && s3.concept ? '<p>' + esc(s3.concept) + '</p>' : '<p>세계의 규칙을 벽, 문, 방의 배치라는 공간의 규칙으로 옮깁니다.</p>') +
      (lex ? '<div class="fl-chips">' + lex + '</div>' : '') +
      (rules.length ? '<button type="button" class="fl-more" data-cursor="OPEN">공간 규칙 <i>+</i></button><dl class="fl-rows">' + rules.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>';
    // 도면
    h += '<div class="fl-node is-plan"><span class="fl-l">도면</span><p class="fl-h">‘' + esc(p.title || (s3 && s3.title) || '') + '’</p>' +
      (s3 && s3.household ? '<p class="fl-s">' + esc(s3.household) + '를 위한 집. ' + esc(s3.glance || '') + '</p>' : (s3 && s3.glance ? '<p class="fl-s">' + esc(s3.glance) + '</p>' : '')) + '</div>';
    h += '</div>';
    return h;
  }
  /* ── cloud plan sheet: TDGTD layout ──
     left rail (logo · query · archive no. · rule) │ plan, then SEARCH TERM / DESIRE / SPATIAL GRAMMAR rows */
  var LOGO = (function () {
    var G = {
      T: ['111111', '111111', '001100', '001100', '001100', '001100', '001100', '001100'],
      D: ['111110', '111111', '110011', '110011', '110011', '110011', '111111', '111110'],
      G: ['011111', '111111', '110000', '110000', '110111', '110011', '111111', '011111']
    };
    var d = '';
    'TDGTD'.split('').forEach(function (ch, li) {
      var g = G[ch], ox = li * 7, on = function (x, y) { return y >= 0 && y < 8 && x >= 0 && x < 6 && g[y][x] === '1'; };
      for (var y = 0; y < 8; y++) for (var x = 0; x < 6; x++) {
        if (!on(x, y)) continue;
        var X = ox + x;
        if (!on(x, y - 1)) d += 'M' + X + ' ' + y + 'h1';
        if (!on(x, y + 1)) d += 'M' + X + ' ' + (y + 1) + 'h1';
        if (!on(x - 1, y)) d += 'M' + X + ' ' + y + 'v1';
        if (!on(x + 1, y)) d += 'M' + (X + 1) + ' ' + y + 'v1';
      }
    });
    return '<svg class="dg-logo" viewBox="0 0 34 8" preserveAspectRatio="none" overflow="visible" fill="none" stroke="currentColor" stroke-width=".156" stroke-linecap="square" vector-effect="none" aria-label="TDGTD"><path d="' + d + '"/></svg>';
  })();
  window.__tdgtdLogo = LOGO;   // shared with the Read more window
  // article summaries (optional file): plan id or image id -> 2-3 sentence summary
  var SUM = {};
  fetch('./assets/summaries.json').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) {
    SUM = j || {}; document.querySelectorAll('.detail-text > .dg').forEach(function (d) { d.dataset.k = ''; }); sync();
  }).catch(function () {});
  // article links in the plan sheet open in a window of their own, so the sheet stays where it is
  // (phones, Ctrl / Shift / Cmd-click and blocked pop-ups keep the plain new-tab link)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.detail a[data-cursor="READ"]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
    if (!matchMedia('(min-width:761px) and (hover:hover)').matches) return;
    var w = Math.min(1100, screen.availWidth - 80), h = Math.min(860, screen.availHeight - 80);
    var x = Math.round((screen.availLeft || 0) + (screen.availWidth - w) / 2), y = Math.round((screen.availTop || 0) + (screen.availHeight - h) / 2);
    var win = window.open(a.href, '_blank', 'popup=yes,width=' + w + ',height=' + h + ',left=' + x + ',top=' + y);
    if (!win) return;
    e.preventDefault(); try { win.opener = null; win.focus(); } catch (err) {}
  });
  // click a row (not a link) to open its note underneath
  document.addEventListener('click', function (e) {
    var r = e.target.closest && e.target.closest('.dg-row.has-x'); if (!r || e.target.closest('a')) return;
    var box = r.closest('.detail-text'), big = matchMedia('(min-width:761px)').matches;
    // on big screens the text block keeps its closed height and grows upward over the drawing
    if (big && box && !box.classList.contains('is-x')) { box.style.height = box.offsetHeight + 'px'; box.classList.add('is-x'); }
    r.classList.toggle('is-open');
    if (box && !box.querySelector('.dg-row.is-open')) { box.classList.remove('is-x'); box.style.height = ''; }
    fitPlan(box && box.closest('.detail-sheet'));
  });
  // the opened text grows upward: the drawing shrinks up out of its way, so text and drawing never overlap
  var fitCss = document.createElement('style');
  fitCss.textContent = 'html body .detail .detail-sheet > .detail-plan{transform-origin:0 0;transition:transform .45s cubic-bezier(.2,.7,.2,1)}' +
    'html body .detail .detail-text.is-x{mix-blend-mode:normal}';
  document.head.appendChild(fitCss);
  function fitPlan(sheet) {
    if (!sheet) return;
    var plan = sheet.querySelector(':scope > .detail-plan'), dg = sheet.querySelector('.detail-text > .dg'); if (!plan) return;
    var open = dg && sheet.querySelector('.detail-text.is-x .dg-row.is-open');
    if (dg) { dg.style.maxHeight = ''; dg.style.overflowY = ''; }
    if (!open) { plan.style.transform = ''; return; }
    var pr = plan.getBoundingClientRect(), s = 1;
    // long text (scenario paragraph + opened notes): the text block never climbs past the smallest drawing — it scrolls inside instead
    var floor = pr.top + plan.offsetHeight * 0.35 + 16, dr = dg.getBoundingClientRect();
    if (dr.top < floor && dr.bottom - floor > 80) { dg.style.maxHeight = Math.floor(dr.bottom - floor) + 'px'; dg.style.overflowY = 'auto'; }
    // measure without the current scale: plan top stays put, its natural bottom is top + offsetHeight
    var top = pr.top, natBottom = top + plan.offsetHeight, room = dg.getBoundingClientRect().top - 16 - top;
    if (natBottom > top + room) s = Math.max(0.35, room / plan.offsetHeight);
    if (!(s < 0.999)) { plan.style.transform = ''; return; }
    // shrink, then slide so the drawing's left edge lines up with the text's left edge
    // (measured with the transition off, otherwise we'd read a half-animated position)
    var fig = plan.querySelector('.dg-fig') || plan, old = plan.style.transform;
    plan.style.transition = 'none'; plan.style.transform = 'scale(' + s.toFixed(3) + ')';
    var dx = dg.getBoundingClientRect().left - fig.getBoundingClientRect().left;
    plan.style.transform = old; void plan.offsetWidth; plan.style.transition = '';
    plan.style.transform = 'translateX(' + dx.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
  }
  window.addEventListener('resize', function () { document.querySelectorAll('.detail .detail-sheet').forEach(fitPlan); });
  // a different plan (prev / next) resets the rows: let the drawing come back to full size
  new MutationObserver(function () { document.querySelectorAll('.detail .detail-sheet > .detail-plan[style*="scale"]').forEach(function (pl) { fitPlan(pl.closest('.detail-sheet')); }); })
    .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  function dgRows(p, e) {
    var n = p.news || {}, s1 = (e && e.s1) || {}, s3 = (e && e.s3) || null, batch = meta(p, 'Batch');
    var src = (n.sources || []).map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" data-cursor="READ">' + esc(host(s.url) || s.press || '기사') + ' ↗</a>';
    }).join('');
    // the world line under 공간 언어 = the first paragraph of the world's scenario (02_world); the one-line premise only if a world has no scenario.
    // s2.lead: the same paragraph rewritten in the 「이 욕망의 구조는 … 이것이 생활의 앞자리에 오면 …」 form for worlds whose first paragraph was a news summary
    // wording for every plan: 「이 욕망의 구조는」 → 「이 가상의 시나리오에서는」, and the 「이것이 생활의 앞자리에 오면,」 lead-in is dropped
    function scenFix(t) {
      return String(t || '').replace(/이 욕망의 구조는/g, '이 가상의 시나리오에서는')
        .replace(/(?:집 안에서\s*)?(?:이것|이\s?[가-힣]+)이\s*(?:생활의\s*)?(?:앞|첫)\s?자리에\s*오면\s*,?\s*/g, '')
        // 「…것이다」 endings read as plain verbs: ~려는 것이다 → ~려 한다, 바라는 → 바란다, 하는 → 한다, 묻는 → 묻는다, 싶었던 → 싶었다
        .replace(/([가-힣]+)려는\s+것이다/g, '$1려 한다')
        .replace(/싶었던\s+것이다/g, '싶었다')
        // ~는 것이다 → plain present: a stem ending in a vowel takes ㄴ다 (보는 → 본다), one ending in a consonant takes 는다 (찾는 → 찾는다)
        .replace(/([가-힣]+)는\s+것이다/g, function (_, w) {
          var c = w.charCodeAt(w.length - 1) - 0xAC00;
          if (c >= 0 && c % 28 === 0) return w.slice(0, -1) + String.fromCharCode(0xAC00 + c + 4) + '다';
          return w + '는다';
        });
    }
    window.__scenFix = scenFix;
    var s2 = (e && e.s2) || null, sc0 = s2 && s2.lead ? String(s2.lead).trim() : s2 && Array.isArray(s2.scenario) && s2.scenario.length ? String(s2.scenario[0] || '').trim() : '';
    // two sentences at most: the desire's structure (「이 욕망의 구조는 … 것이다.」) + the one where it comes to the front of life (「이것이 생활의 앞자리에 오면 …」)
    if (sc0) {
      var ss = (sc0.match(/[\s\S]*?다\.(?=\s|$)/g) || []).map(function (x) { return x.trim(); });
      if (ss.length > 2) { var life = ss.slice(1).filter(function (x) { return x.indexOf('자리에 오면') >= 0; })[0] || ss[1]; sc0 = ss[0] + ' ' + life; }
    }
    sc0 = scenFix(sc0);
    var premise = sc0 || (s2 && (s2.premise || s2.core) ? String(s2.premise || s2.core).trim() : '');
    var tags = premise ? '<p class="dg-world"><em>시나리오</em>' + esc(premise) + '</p>' : '';
    function row(en, ko, extra, val, sub, more, cls, x) {
      return '<div class="dg-row' + (x || more ? ' has-x' : '') + '"><div class="dg-k"><span class="dg-en">' + en + '<span class="dg-kt">' + ko + '</span></span>' + (extra ? '<span class="dg-ko">' + extra + '</span>' : '') + '</div>' +
        '<div class="dg-v"><b' + (cls ? ' class="' + cls + '"' : '') + '>' + val + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>' + (more || '') + (x ? '<div class="dg-x"><p>' + x + '</p></div>' : '') + '</div>';
    }
    var sum = n.summary || SUM[batch + '|' + (p.query || s1.keyword || '')] || SUM[p.id] || '';
    // in the opened notes the words 세계/사회 read as 시나리오 (compounds like 세계관·사회적 stay)
    function scen(t) { return String(t).replace(/(^|[\s'"「『(])(세계|사회)(?![관적성인화부상])/g, '$1가상 시나리오'); }
    var why = [n.reason || s1.reason, n.note || s1.note].filter(Boolean).map(scen).map(esc).join(' ');
    return row('Search term', '검색어', src ? '<span class="dg-src">' + src + '</span>' : '', esc(p.query || s1.keyword || ''), esc(batch), '', '', esc(sum)) +
      row('Desire', '욕망', '', esc(p.desire || n.desire || s1.desire || ''), '', '', '', why) +
      row('Spatial grammar', '공간 언어', '', '<i class="dg-br o" aria-hidden="true"></i>' + esc(p.title || (s3 && s3.title) || '') + '<i class="dg-br c" aria-hidden="true"></i>', '', tags ? '<div class="dg-tags">' + tags + '</div>' : '', '', s3 ? [s3.concept, s3.glance, String(s3.why || '').replace(/^\s*규칙\s*:\s*/, '')].filter(Boolean).map(scen).map(esc).join(' ') : '');
  }
  // multiply-like: paper becomes transparent, linework keeps its ink, done once per image on a canvas
  var INK = {};
  function inkify(src, cb) {
    var i = new Image();
    i.onload = function () {
      try {
        var k = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), w = Math.round(i.naturalWidth * k), h = Math.round(i.naturalHeight * k);
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        var x = c.getContext('2d'); x.drawImage(i, 0, 0, w, h);
        var d = x.getImageData(0, 0, w, h), a = d.data;
        for (var j = 0; j < a.length; j += 4) {
          var l = (a[j] * .299 + a[j + 1] * .587 + a[j + 2] * .114) / 255, al = Math.max(0, Math.min(1, (1 - l) * 1.3 - .1));
          a[j] = 40; a[j + 1] = 37; a[j + 2] = 39; a[j + 3] = Math.round(al * 255);
        }
        x.putImageData(d, 0, 0);
        c.toBlob(function (bl) { var u = bl ? URL.createObjectURL(bl) : src; INK[src] = u; cb(u); });
      } catch (e) { INK[src] = src; cb(src); }
    };
    i.onerror = function () { cb(src); };
    i.src = src;
  }
  function dg(box, p) {
    var sheet = box.closest('.detail-sheet');
    var side = sheet.querySelector(':scope > .dg-side');
    if (!side) { side = document.createElement('div'); side.className = 'dg-side'; sheet.appendChild(side); }
    var batch = meta(p, 'Batch');
    var sk = p.id + '|' + batch;
    if (side.dataset.k !== sk) {
      side.dataset.k = sk;
      side.innerHTML = LOGO + '<div class="dg-meta"><div><span>query</span><span>' + esc(batch) + '</span></div><div><span>archive</span><span>no.' + esc(String(p.no || '').replace(/^0+(?=\d)/, '')) + '</span></div></div>';
      lay(H2.classList.contains('dg-wide'));
    }
    // the drawing, fitted by its measured bounds so every plan gets the same margin
    var plan = sheet.querySelector('.detail-plan');
    if (plan) {
      var fig = plan.querySelector(':scope > .dg-fig');
      if (!fig) { fig = document.createElement('div'); fig.className = 'dg-fig'; fig.innerHTML = '<img alt="">'; plan.appendChild(fig); }
      var fk = p.id + '|' + (BB ? '1' : '0');
      if (fig.dataset.k !== fk) {
        fig.dataset.k = fk;
        var f = String(p.image || '').split('/').pop(), b = (BB && BB[f]) || [0, 0, 1, 1, 1];
        fig.style.setProperty('--bx', b[0]); fig.style.setProperty('--by', b[1]);
        fig.style.setProperty('--bw', b[2]); fig.style.setProperty('--bm', Math.max(b[2], b[3])); fig.style.setProperty('--ar', b[4]);
        var im = fig.querySelector('img'); im.dataset.src = p.image;
        if (INK[p.image]) im.setAttribute('src', INK[p.image]);
        else { im.removeAttribute('src'); inkify(p.image, function (u) { if (im.dataset.src === p.image) im.setAttribute('src', u); }); }
        im.alt = p.title || '';
      }
    }
    var fl = box.querySelector(':scope > .fl'); if (fl) fl.remove();
    var rows = box.querySelector(':scope > .dg');
    if (rows && rows.dataset.k === p.id && rows.dataset.ok === (proc ? '1' : '0')) return;
    if (!rows) { rows = document.createElement('div'); rows.className = 'dg'; box.insertBefore(rows, box.firstChild); }
    rows.dataset.k = p.id; rows.dataset.ok = proc ? '1' : '0';
    rows.innerHTML = dgRows(p, procOf(p)); box.classList.remove('is-x'); box.style.height = '';
    box.classList.remove('is-flow'); box.classList.add('is-dg'); box.scrollTop = 0;
    if (!proc) load().then(function () { rows.dataset.ok = '0'; sync(); });
  }
  // layout switch: regular sheet ↔ wide (#wide, remembered in this browser)
  function lay(w) {
    H2.classList.toggle('dg-wide', !!w);
    document.querySelectorAll('.dg-lay span').forEach(function (x) { x.classList.toggle('on', (x.dataset.l === 'wide') === !!w); });
  }
  var H2 = document.documentElement;
  lay(false); // the sheet is the only layout now (toggle removed)
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.dg-lay'); if (!b) return;
    e.stopPropagation();
    var w = !H2.classList.contains('dg-wide'); lay(w);
    try { localStorage.setItem('dg-layout', w ? 'wide' : 'sheet'); } catch (er) {}
    if (!w && location.hash === '#wide') history.replaceState(null, '', location.pathname + location.search);
  }, true);
  // clicking outside the sheet goes back to the cloud
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('detail')) return;
    var b = t.querySelector('.detail-back'); if (b) b.click();
  });

  function sync() {
    busy = false;
    document.querySelectorAll('.detail-text').forEach(function (box) {
      var p = planOf(box); if (!p) return;
      if (box.closest('.detail-sheet')) { dg(box, p); return; }
      var fl = box.querySelector(':scope > .fl');
      if (fl && fl.dataset.k === p.id && fl.dataset.ok === (proc ? '1' : '0')) return;
      if (!fl) { fl = document.createElement('div'); fl.className = 'fl'; box.insertBefore(fl, box.firstChild); }
      fl.dataset.k = p.id; fl.dataset.ok = proc ? '1' : '0';
      fl.innerHTML = build(p, procOf(p));
      box.classList.add('is-flow'); box.scrollTop = 0;
      if (!proc) load().then(function () { fl.dataset.ok = '0'; sync(); });
    });
  }
  /* click the drawing: the sheet turns to pale paper and shows this plan's raw stage 1 · 2 · 3 JSON; click again to come back */
  (function () {
    var st = document.createElement('style');
    st.textContent =
      'html body .detail .detail-sheet > .dg-json{position:absolute;top:0;right:0;bottom:0;left:var(--jl,0px);z-index:30;overflow:auto;margin:0;padding:28px 34px 40px;' +
        'opacity:0;visibility:hidden;pointer-events:none;transition:opacity .7s cubic-bezier(.4,0,.2,1),visibility 0s linear .7s;' +
        'background:none;color:#1d1d1b;font-size:12px;line-height:1.55;font-family:monospace!important;font-weight:400!important;letter-spacing:normal!important;text-transform:none;-webkit-font-smoothing:auto;text-shadow:none;white-space:pre-wrap;word-break:break-all;cursor:pointer;filter:none!important;mix-blend-mode:normal}' +
      'html body .detail .detail-sheet > .dg-json.is-on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .7s cubic-bezier(.4,0,.2,1),visibility 0s}' +
      'html body .detail .detail-sheet .detail-plan{cursor:pointer}' +
      /* hovering the drawing: the cursor's coordinate readout becomes "JSON 데이터 보기" (thin type) */
      'html.dg-jhover .cursor .cursor-coord{font-size:0!important;letter-spacing:0!important}' +
      'html.dg-jhover .cursor .cursor-coord:after{content:"JSON 데이터 보기";font:300 11.5px/1 "Noto Sans KR","Inter Tight",sans-serif;letter-spacing:-.01em;text-transform:none;white-space:nowrap}' +
      /* the whole window turns: its own colour goes from dark to a light, see-through paper (the page shows through),
         the drawing and text fade away, and the side strip's ink flips with it — all at once */
      'html body .detail .detail-sheet{transition:background-color .7s cubic-bezier(.4,0,.2,1)}' +
      'html body .detail .detail-sheet.dg-jx{background-color:rgba(238,239,238,.86)!important}' +
      'html body .detail .detail-sheet > .detail-plan,html body .detail .detail-sheet > .detail-text,html body .detail .detail-sheet > .detail-bar{transition:opacity .7s cubic-bezier(.4,0,.2,1)}' +
      'html body .detail .detail-sheet.dg-jx > .detail-plan,html body .detail .detail-sheet.dg-jx > .detail-text,html body .detail .detail-sheet.dg-jx > .detail-bar{opacity:0}' +
      'html body .detail .detail-sheet > .dg-side{transition:filter .7s cubic-bezier(.4,0,.2,1)}' +
      'html body .detail .detail-sheet.dg-jx > .dg-side{filter:invert(0)!important}';
    document.head.appendChild(st);
    if (!document.querySelector('link[data-nk300]')) { var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.setAttribute('data-nk300', ''); fl.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300&display=swap'; document.head.appendChild(fl); }
    document.addEventListener('pointermove', function (e) {
      var pl = e.target && e.target.closest && e.target.closest('.detail .detail-sheet > .detail-plan');
      var on = !!pl && e.pointerType !== 'touch' && !pl.parentNode.classList.contains('dg-jx');
      document.documentElement.classList.toggle('dg-jhover', on);
    }, { passive: true });
    document.addEventListener('pointerdown', function () { document.documentElement.classList.remove('dg-jhover'); }, true);
    function keyOf(p) {
      if (!proc || !p) return '';
      var b = meta(p, 'Batch'), hit = '';
      Object.keys(proc).forEach(function (k) { var e = proc[k]; if (!hit && k.indexOf(b + '_') === 0 && e.s1 && e.s1.keyword === p.query && (!e.s3 || e.s3.title === p.title)) hit = k; });
      if (!hit) Object.keys(proc).forEach(function (k) { var e = proc[k]; if (!hit && k.indexOf(b + '_') === 0 && e.s1 && e.s1.keyword === p.query) hit = k; });
      return hit;
    }
    function open(sheet) {
      var box = sheet.querySelector('.detail-text'), p = box && planOf(box); if (!p) return;
      load().then(function () {
        var k = keyOf(p), e = k ? proc[k] : null;
        var out = e ? { id: k, '1_search': e.s1 || null, '2_world': e.s2 || null, '3_plan': e.s3 || null } : { id: p.id, note: '이 도면의 1·2·3단계 기록을 찾지 못했어요' };
        var jv = sheet.querySelector(':scope > .dg-json');
        if (!jv) { jv = document.createElement('pre'); jv.className = 'dg-json'; jv.setAttribute('data-cursor', 'BACK'); sheet.appendChild(jv); }
        jv.textContent = JSON.stringify(out, null, 2);
        // only the part right of the dark side strip (the strip stays as it is)
        var side = sheet.querySelector(':scope > .dg-side'), sr = sheet.getBoundingClientRect();
        var jl = side && side.offsetWidth ? Math.round(side.getBoundingClientRect().right - sr.left) : 0;
        jv.style.setProperty('--jl', jl + 'px');
        jv.dataset.k = p.id; jv.scrollTop = 0; void jv.offsetWidth; jv.classList.add('is-on'); sheet.classList.add('dg-jx');
      });
    }
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var jv = t.closest('.dg-json');
      if (jv) { e.stopPropagation(); e.preventDefault(); jv.classList.remove('is-on'); jv.parentNode.classList.remove('dg-jx'); return; }
      var pl = t.closest('.detail .detail-sheet .detail-plan');
      if (pl) { e.stopPropagation(); open(pl.closest('.detail-sheet')); }
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var jv = document.querySelector('.detail .dg-json.is-on'); if (jv) { e.stopPropagation(); jv.classList.remove('is-on'); jv.parentNode.classList.remove('dg-jx'); }
    }, true);
    // a different plan (prev / next / back): close the JSON view
    new MutationObserver(function () { document.querySelectorAll('.detail .dg-json.is-on').forEach(function (jv) {
      var box = jv.parentNode.querySelector('.detail-text'), p = box && planOf(box);
      if (!p || jv.dataset.k && jv.dataset.k !== p.id) { jv.classList.remove('is-on'); jv.parentNode.classList.remove('dg-jx'); }
    }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  })();
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.fl-more'); if (!b) return;
    e.stopPropagation();
    var r = b.nextElementSibling; if (!r) return;
    var on = !r.classList.contains('is-on'); r.classList.toggle('is-on', on); b.classList.toggle('is-on', on);
  }, true);
  load();
  new MutationObserver(function () { if (!busy) { busy = true; requestAnimationFrame(sync); } }).observe(document.body, { childList: true, subtree: true });
})();
