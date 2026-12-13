/* ───────── THE DESIRE CITY behind a door in the cloud ─────────
   The cloud stays as it was. A CITY button on the cloud opens the city (city/index.html)
   full screen above it; ← CLOUD closes it again. */
(function () {
  var H = document.documentElement;
  var css =
    /* the door is the whole right edge of the cloud: a full-height gradient you can't miss, with a small arrow */
    '.city-door{position:absolute;top:0;right:0;bottom:0;width:clamp(90px,11vw,170px);z-index:4;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:7px;' +
      'padding:0 var(--gutter,22px) 0 0;border:0;margin:0;background:linear-gradient(to right,rgba(17,19,18,0) 0%,rgba(17,19,18,.16) 45%,rgba(17,19,18,.58) 100%);' +
      'font:800 10.5px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#eef2f0;text-shadow:0 0 6px rgba(17,19,18,.6);cursor:pointer;pointer-events:auto;' +
      'transition:background-color .4s ease;animation:city-door-breathe 3.2s ease-in-out infinite}' +
    '.city-door:before{content:"";position:absolute;inset:0;background:linear-gradient(to right,rgba(17,19,18,0) 0%,rgba(17,19,18,.1) 50%,rgba(17,19,18,.25) 100%);opacity:0;transition:opacity .4s ease;pointer-events:none}' +
    '.city-door:hover:before{opacity:1}.city-door:hover{animation:none}' +
    '.city-door > *{position:relative}' +
    '.cloud-stage .cloud-zoom,.cloud-stage .cloud-foot{z-index:5}' +   /* zoom controls and footer stay above the door strip */
    '.city-door svg{width:16px;height:10px;display:block;transition:transform .4s ease}.city-door:hover svg{transform:translateX(4px)}' +
    '@keyframes city-door-breathe{0%,100%{opacity:.75}50%{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){.city-door{animation:none}}' +
    '.city-ov{position:fixed;inset:0;z-index:45;background:#000;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s linear .5s}' +
    '.city-ov.is-on{opacity:1;visibility:visible;transition:opacity .5s ease}' +
    '.city-ov iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}' +
    /* back to the cloud: a plain arrow + words at the bottom centre */
    '.city-ov .city-back{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;gap:9px;padding:6px 4px;border:0;background:none;' +
      'font:800 11px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(233,235,234,.82);cursor:pointer;transition:color .2s ease}' +
    '.city-ov .city-back svg{width:16px;height:10px;transition:transform .25s ease}' +
    '.city-ov .city-back:hover{color:#fff}.city-ov .city-back:hover svg{transform:translateX(-3px)}' +
    '.city-ov .city-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 11px/1 "Inter Tight",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#a8a8a8}' +
    /* hover on the door: the city slides in from the right edge as a wide window (a peek); leaving closes it, a click goes in */
    'html{--cpw:clamp(280px,44vw,760px)}' +
    '.city-door{transition:width .6s cubic-bezier(.2,.7,.2,1),background-color .4s ease}html.city-peek .city-door{width:var(--cpw);animation:none}' +
    '.city-ov{clip-path:inset(0 0 0 100%);transition:opacity .5s ease,visibility 0s linear .6s,clip-path .6s cubic-bezier(.2,.7,.2,1)}' +
    '.city-ov iframe{transition:transform .6s cubic-bezier(.2,.7,.2,1)}' +
    '.city-ov.is-peek{opacity:1;visibility:visible;pointer-events:none;clip-path:inset(0 0 0 calc(100% - var(--cpw)));transition:opacity .35s ease,clip-path .6s cubic-bezier(.2,.7,.2,1)}' +
    '.city-ov.is-peek iframe{transform:translateX(calc(50vw - var(--cpw) / 2))}' +   /* the middle of the city sits in the middle of the peek */
    '.city-ov.is-peek .city-back{display:none}' +
    '.city-ov.is-on{clip-path:inset(0 0 0 0)}' +
    '.city-ov .city-peek-l{position:absolute;right:var(--gutter,22px);bottom:14px;z-index:2;font:800 10.5px/1 "Inter Tight",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#eef2f0;text-shadow:0 0 6px rgba(0,0,0,.7);opacity:0;transition:opacity .3s ease}' +
    '.city-ov.is-peek:not(.is-on) .city-peek-l{opacity:1}' +
    'html.city-on .cursor{opacity:0!important}html.city-on .tr-nav,html.city-on .ab-open{visibility:hidden}' +
    /* the peek is a glimpse, not a black panel: the city is drawn as ink on the cloud's paper (inverted + multiplied),
       fading in from the right edge, so the cloud stays visible behind its buildings */
    '.city-ov.is-peek:not(.is-on){background:transparent;mix-blend-mode:multiply;clip-path:inset(0 0 0 0);opacity:.62;' +
      '-webkit-mask-image:linear-gradient(to left,#000 0,rgba(0,0,0,.7) calc(var(--cpw) * .35),rgba(0,0,0,0) var(--cpw));mask-image:linear-gradient(to left,#000 0,rgba(0,0,0,.7) calc(var(--cpw) * .35),rgba(0,0,0,0) var(--cpw));' +
      'transition:opacity .6s ease}' +
    '.city-ov iframe{transition:transform .6s cubic-bezier(.2,.7,.2,1),filter .5s ease}' +
    '.city-ov.is-peek:not(.is-on) iframe{filter:invert(1) grayscale(1) contrast(.92) brightness(1.04)}' +
    '.city-ov.is-peek:not(.is-on) .city-load{color:#46524f}' +
    '.city-ov .city-peek-l{color:#111312;text-shadow:none}' +
    'html.city-peek .city-door{background:linear-gradient(to right,rgba(17,19,18,0) 0%,rgba(17,19,18,.06) 60%,rgba(17,19,18,.14) 100%)}' +
    'html.city-peek .city-door:before{opacity:0}' +
    'html.cloud-deep:not(.city-on) .city-door{opacity:0!important;pointer-events:none!important;transition:opacity .35s ease}' +
    /* while the city shows, the CITY → label sits above it in clear white */
    /* the door sits inside the cloud's own layer, so while peeking its label can't rise above the glimpse:
       a copy of CITY → is laid on top of everything instead, and the door's own label steps aside */
    'html.city-peek .city-door > *{opacity:0}' +
    '.city-pk-tag{position:fixed;right:var(--gutter,22px);top:50%;transform:translateY(-50%);z-index:2147482000;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:7px;' +
      'font:900 12px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff;opacity:0;transition:opacity .3s ease}' +
    '.city-pk-tag svg{width:20px;height:12px;display:block}' +
    'html.city-peek:not(.city-on) .city-pk-tag{opacity:.82}' +
    'html.city-peek .city-door svg{width:20px;height:12px}' +
    /* the peek is one still capture of the city (no live city built for a hover), drawn the same way: ink on the cloud's paper, fading in from the right */
    '.city-pk{position:fixed;top:0;right:0;bottom:0;width:var(--cpw);z-index:45;pointer-events:none;background:url(./assets/city-peek.jpg?v=3) center/cover no-repeat;' +
      'filter:invert(1) grayscale(1) contrast(.92) brightness(1.04);mix-blend-mode:multiply;opacity:0;transition:opacity .6s ease;' +
      '-webkit-mask-image:linear-gradient(to left,#000 0,rgba(0,0,0,.7) 35%,rgba(0,0,0,0) 100%);mask-image:linear-gradient(to left,#000 0,rgba(0,0,0,.7) 35%,rgba(0,0,0,0) 100%)}' +
    'html.city-peek:not(.city-on) .city-pk{opacity:.62}' +
    '.city-pk span{position:absolute;right:var(--gutter,22px);bottom:14px;font:800 10.5px/1 "Inter Tight",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#eef2f0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = null, frame = null;
  function build() {
    ov = document.createElement('div'); ov.className = 'city-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'The Desire City');
    ov.innerHTML = '<div class="city-load">building the city…</div><button type="button" class="city-back" data-cursor="ARCHIVE"><svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5H2M6 1L2 5l4 4"/></svg>Back to the archive</button><span class="city-peek-l">Click — enter the city</span>';
    frame = document.createElement('iframe'); frame.title = 'The Desire City';
    frame.addEventListener('load', function () {
      var l = ov.querySelector('.city-load'); if (l) l.remove();
      try { var d = frame.contentDocument, ps = d.createElement('style'); ps.textContent = 'html.peek #start,html.peek #hud,html.peek #map,html.peek #plan{opacity:0!important;pointer-events:none!important}'; d.head.appendChild(ps); syncPeek(); } catch (e) {}
      try { frame.contentWindow.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }); } catch (e) {}
      try { frame.focus(); } catch (e) {}
    });
    ov.appendChild(frame);
    ov.querySelector('.city-back').addEventListener('click', close);
    document.body.appendChild(ov);
    frame.src = './city/index.html?v=20261213230533';
  }
  function open() {
    if (!ov) build();
    try { frame.contentWindow.__cityPaused = false; } catch (e) {}
    ov.classList.add('is-on'); ov.classList.remove('is-peek'); H.classList.remove('city-peek'); H.classList.add('city-on'); syncPeek();
    setTimeout(function () { try { frame.focus(); } catch (e) {} }, 300);
  }
  function close() {
    if (!ov) return;
    ov.classList.remove('is-on'); H.classList.remove('city-on');
    try { frame.contentWindow.__cityPaused = true; } catch (e) {}
  }
  function syncPeek() { try { frame.contentDocument.documentElement.classList.toggle('peek', ov.classList.contains('is-peek') && !ov.classList.contains('is-on')); } catch (e) {} }
  var pk = null;
  // only a glimpse while the cloud is seen from afar: once zoomed in on the plans (zoom above the default −4), no peek
  function zoomedIn() { var C = window.__cam; if (C && typeof C.tD === 'number') return C.tD < 36; var S = window.__cloud; return !!(S && typeof S.zoomTarget === 'number' && S.zoomTarget > -4); }   // the cloud's real zoom is __cam.tD (41.8 at rest)
  function peek(on) {
    if (on && H.classList.contains('city-on')) return;
    if (on && zoomedIn()) return;
    if (on && !document.querySelector('.city-pk-tag')) { var tg = document.createElement('div'); tg.className = 'city-pk-tag'; tg.setAttribute('aria-hidden', 'true');
      tg.innerHTML = '<span>City</span><svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h13M10 1l4 4-4 4"/></svg>'; document.body.appendChild(tg); }
    if (on && !pk) { pk = document.createElement('div'); pk.className = 'city-pk'; pk.setAttribute('aria-hidden', 'true'); pk.innerHTML = '<span>Click — enter the city</span>'; document.body.appendChild(pk); void pk.offsetWidth; }
    H.classList.toggle('city-peek', !!on);
  }
  window.__cityShow = open; window.__cityHide = close;
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov && ov.classList.contains('is-on') && !document.querySelector('.detail')) close(); });

  // the door: a small button on the cloud, under the zoom controls
  (function mount() {
    var stage = document.querySelector('.cloud-stage');
    if (!stage) return setTimeout(mount, 300);
    if (stage.querySelector('.city-door')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'city-door'; b.setAttribute('data-cursor', 'CITY');
    b.setAttribute('aria-label', 'Open the Desire City');
    b.innerHTML = '<span>City</span><svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M1 5h13M10 1l4 4-4 4"/></svg>';
    b.addEventListener('click', function (e) { e.stopPropagation(); if (zoomedIn()) return; open(); });   // inside the cloud the door does nothing
    // inside the cloud the door fades away and lets clicks through to the plans
    setInterval(function () { H.classList.toggle('cloud-deep', zoomedIn()); }, 200);
    b.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) peek(true); });
    b.addEventListener('mouseleave', function () { peek(false); });
    window.addEventListener('wheel', function () { setTimeout(function () { if (zoomedIn() && H.classList.contains('city-peek')) peek(false); }, 0); }, { passive: true });   // zooming in while peeking closes it
    stage.appendChild(b);
  })();

  // a storey in the city opens the same plan sheet as the cloud does.
  // Revised (priority) drawings open the archive plan they replaced.
  var REVISED = window.__cityRevised || {};
  function planIndex(id) {
    var AL = window.__planAlias || {}, P = window.__extraPlans || [], base = REVISED[id] || id, key = 'drive-' + (AL[base] || base);   // a folded duplicate opens its kept twin
    for (var i = 0; i < P.length; i++) if (P[i].id === key) return i;
    return -1;
  }
  window.__cityOpen = function (id, check) {
    var i = planIndex(id); if (i < 0) return null;
    if (check) return (window.__extraPlans[i].title || 'PLAN') + '';
    if (typeof window.__openPlan === 'function') window.__openPlan(i);
    return true;
  };
})();
