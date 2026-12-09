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
    '.city-ov .city-back{position:absolute;left:14px;bottom:12px;z-index:2;padding:7px 12px 6px;border:1px solid rgba(17,19,18,.35);background:rgba(205,218,214,.62);' +
      '-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:800 11px/1 "Inter Tight","Galmuri9 KR","Noto Sans KR",sans-serif;letter-spacing:.02em;text-transform:uppercase;color:#111312;cursor:pointer}' +
    '.city-ov .city-back:hover{background:#111312;color:#c8d6d2}' +
    '.city-ov .city-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 11px/1 "Inter Tight",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#a8a8a8}' +
    'html.city-on .cursor{opacity:0!important}html.city-on .tr-nav,html.city-on .ab-open{visibility:hidden}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = null, frame = null;
  function build() {
    ov = document.createElement('div'); ov.className = 'city-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'The Desire City');
    ov.innerHTML = '<div class="city-load">building the city…</div><button type="button" class="city-back" data-cursor="CLOUD">← Cloud</button>';
    frame = document.createElement('iframe'); frame.title = 'The Desire City';
    frame.addEventListener('load', function () {
      var l = ov.querySelector('.city-load'); if (l) l.remove();
      try { frame.contentWindow.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }); } catch (e) {}
      try { frame.focus(); } catch (e) {}
    });
    ov.appendChild(frame);
    ov.querySelector('.city-back').addEventListener('click', close);
    document.body.appendChild(ov);
    frame.src = './city/index.html?v=20261209195425';
  }
  function open() {
    if (!ov) build();
    try { frame.contentWindow.__cityPaused = false; } catch (e) {}
    ov.classList.add('is-on'); H.classList.add('city-on');
    setTimeout(function () { try { frame.focus(); } catch (e) {} }, 300);
  }
  function close() {
    if (!ov) return;
    ov.classList.remove('is-on'); H.classList.remove('city-on');
    try { frame.contentWindow.__cityPaused = true; } catch (e) {}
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
    b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    stage.appendChild(b);
  })();

  // a storey in the city opens the same plan sheet as the cloud does.
  // Revised (priority) drawings open the archive plan they replaced.
  var REVISED = window.__cityRevised || {};
  function planIndex(id) {
    var P = window.__extraPlans || [], key = 'drive-' + (REVISED[id] || id);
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
