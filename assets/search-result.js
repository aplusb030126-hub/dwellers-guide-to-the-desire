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

  var proc = null, loading = null, busy = false;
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
  function sync() {
    busy = false;
    document.querySelectorAll('.detail-text').forEach(function (box) {
      var p = planOf(box); if (!p) return;
      var fl = box.querySelector(':scope > .fl');
      if (fl && fl.dataset.k === p.id && fl.dataset.ok === (proc ? '1' : '0')) return;
      if (!fl) { fl = document.createElement('div'); fl.className = 'fl'; box.insertBefore(fl, box.firstChild); }
      fl.dataset.k = p.id; fl.dataset.ok = proc ? '1' : '0';
      fl.innerHTML = build(p, procOf(p));
      box.classList.add('is-flow'); box.scrollTop = 0;
      if (!proc) load().then(function () { fl.dataset.ok = '0'; sync(); });
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.fl-more'); if (!b) return;
    e.stopPropagation();
    var r = b.nextElementSibling; if (!r) return;
    var on = !r.classList.contains('is-on'); r.classList.toggle('is-on', on); b.classList.toggle('is-on', on);
  }, true);
  load();
  new MutationObserver(function () { if (!busy) { busy = true; requestAnimationFrame(sync); } }).observe(document.body, { childList: true, subtree: true });
})();
