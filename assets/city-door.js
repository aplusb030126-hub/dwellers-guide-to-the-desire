/* ───────── THE DESIRE CITY behind a door in the cloud ─────────
   The cloud stays as it was. A CITY button on the cloud opens the city (city/index.html)
   full screen above it; ← CLOUD closes it again. */
(function () {
  var H = document.documentElement;
  var css =
    '.city-door{position:absolute;right:var(--gutter,24px);top:calc(var(--gutter,24px) + 42px);z-index:6;display:flex;align-items:center;gap:8px;' +
      'padding:7px 12px 6px 9px;border:1px solid var(--ink,#111312);background:rgba(200,214,210,.7);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);' +
      'font:800 11px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.02em;text-transform:uppercase;color:var(--ink,#111312);cursor:pointer;pointer-events:auto}' +
    '.city-door:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    '.city-door svg{width:22px;height:18px;display:block}' +
    '.city-ov{position:fixed;inset:0;z-index:45;background:#c8d6d2;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s linear .5s}' +
    '.city-ov.is-on{opacity:1;visibility:visible;transition:opacity .5s ease}' +
    '.city-ov iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#c8d6d2}' +
    '.city-ov .city-back{position:absolute;left:14px;top:12px;z-index:2;padding:7px 12px 6px;border:1px solid rgba(17,19,18,.35);background:rgba(205,218,214,.62);' +
      '-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:800 11px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.02em;text-transform:uppercase;color:#111312;cursor:pointer}' +
    '.city-ov .city-back:hover{background:#111312;color:#c8d6d2}' +
    '.city-ov .city-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 11px/1 "Inter Tight",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#46524f}' +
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
    frame.src = './city/index.html';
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
    b.innerHTML = '<svg viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
      '<path d="M1 17h20M3 17V8h4v9M7 17V3h5v14M12 17V6h4v11M16 17v-7h3v7"/><path d="M9 6h1M9 9h1M9 12h1M14 9h0.8M14 12h0.8"/></svg><span>City ↗</span>';
    b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    stage.appendChild(b);
  })();

  /* ───────── 3D ↗ on a plan sheet: the drawing becomes its storey and lands where it sits in the city ───────── */
  var css3 = '.to3d{position:absolute;right:14px;top:14px;z-index:5;display:flex;align-items:center;gap:7px;padding:7px 11px 6px 8px;' +
    'border:1px solid var(--ink,#111312);background:rgba(214,224,221,.78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);' +
    'font:800 11px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.03em;text-transform:uppercase;color:var(--ink,#111312);cursor:pointer}' +
    '.to3d:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}.to3d svg{width:18px;height:18px;display:block}';
  var st3 = document.createElement('style'); st3.textContent = css3; document.head.appendChild(st3);
  function planOfDetail(d) {
    var lab = d.getAttribute('aria-label') || '', no = (lab.match(/^(\d+)/) || [])[1], ttl = lab.replace(/^\d+\s*—\s*/, '').trim();
    var P = window.__extraPlans || [];
    for (var i = 0; i < P.length; i++) if ((P[i].title || '').trim() === ttl && (!no || String(P[i].no) === no)) return P[i];
    for (var j = 0; j < P.length; j++) if ((P[j].title || '').trim() === ttl) return P[j];
    return null;
  }
  function go3d(plan, img) {
    var r = img.getBoundingClientRect(), s = Math.min(r.width, r.height) * 0.94;
    var rect = { x: r.left + (r.width - s) / 2, y: r.top + (r.height - s) / 2, s: s };
    var back = document.querySelector('.detail .detail-back');
    if (back) back.click();                                            // the sheet steps away (the city sits under plan sheets)
    open();
    var t0 = Date.now();
    (function wait() {
      var w = null; try { w = frame && frame.contentWindow; } catch (e) {}
      if (!w || !w.__cityReady || typeof w.__cityArrive !== 'function') { if (Date.now() - t0 < 20000) return setTimeout(wait, 120); return; }
      w.__cityPaused = false;
      w.__cityArrive({ id: plan.id, src: img.currentSrc || img.src, rect: rect });
    })();
  }
  function mount3d() {
    var d = document.querySelector('.detail'); if (!d) return;
    var box = d.querySelector('.detail-plan'); if (!box || box.querySelector('.to3d')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'to3d'; b.setAttribute('data-cursor', 'CITY');
    b.setAttribute('aria-label', 'See this plan in 3D, in the Desire City');
    b.innerHTML = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M9 1.5 16 5.2v7.6L9 16.5 2 12.8V5.2Z"/><path d="M2 5.2 9 9l7-3.8M9 9v7.5"/></svg><span>3D ↗</span>';
    b.addEventListener('click', function (e) {
      e.stopPropagation(); e.preventDefault();
      var plan = planOfDetail(d), img = box.querySelector('img');
      if (plan && img) go3d(plan, img);
    });
    ['pointerdown', 'mousedown'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    box.appendChild(b);
  }
  var busy3 = false;
  new MutationObserver(function () { if (!busy3) { busy3 = true; requestAnimationFrame(function () { busy3 = false; mount3d(); }); } }).observe(document.body, { childList: true, subtree: true });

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
