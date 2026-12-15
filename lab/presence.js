/* LAB — live visitors on the cloud (Figma-like cursors).
   Each visitor shares only: a random visitor number, where its cursor points in the cloud's 3D space,
   the plan it hovers / has open, and which screen it is on. Relayed through a free public MQTT broker.
   If the broker is unreachable the site works as usual — other visitors just don't show. */
(function () {
  var TOPIC = 'tdgtd/lab/v1/';
  var BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  var COLORS = ['#e4572e', '#2f6bff', '#e0a100', '#8a3ffc', '#12a26b', '#d6336c', '#0f8ea3', '#6b5b3e'];
  var me = (function () {
    var id = Math.random().toString(36).slice(2, 10);
    var n = Math.floor(Math.random() * 90) + 10;
    return { id: id, n: n, j: Date.now(), color: '#111', name: 'DWELLER ' + n };
  })();
  var labels = {};          // plan id -> label element ('… · N VIEWING')
  var peers = {};           // id -> {n,color,name,p:[x,y,z]|null,plan,open,screen,t, el,tag,ring}
  var client = null, layer = null, badge = null, S = null, V3 = null;
  var last = { p: null, plan: null, open: null, screen: '' }, dirty = true, lastSent = 0;

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.lv-layer{position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden}' +
    '.lv-cur{position:absolute;left:0;top:0;will-change:transform;transition:opacity .4s}' +
    '.lv-cur svg{display:block;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}' +
    '.lv-tag{position:absolute;left:14px;top:14px;white-space:nowrap;font:500 10px/1 "S-Core Dream","Inter Tight",sans-serif;' +
    'letter-spacing:.06em;color:#fff;padding:3px 6px 2px;border-radius:2px;border:1px solid #fff}' +
    '.lv-tag i{font-style:normal;opacity:.75;margin-left:6px}' +
    '.lv-fr{position:absolute;left:0;top:0;pointer-events:none;border:1.5px solid var(--accent,#b8402e);box-sizing:border-box;will-change:transform}' +
    '.lv-fr span{position:absolute;left:100%;top:-1.5px;margin-left:-1.5px;background:var(--accent,#b8402e);color:#fff;font:700 9px/1 "Inter Tight",sans-serif;padding:3px 4px 2px;min-width:7px;text-align:center}' +
    '.lv-pl{position:absolute;left:0;top:0;pointer-events:none;white-space:nowrap;background:#111;color:#fff;padding:4px 7px 3px;border-radius:2px;' +
    'font:500 10px/1 "S-Core Dream","Inter Tight",sans-serif;letter-spacing:.06em;will-change:transform}' +
    '.lv-pl b{font-weight:700;margin-left:7px;color:#ffd84d}' +
    '.lv-cur:not(.lv-pin) .lv-tag{font-size:8.5px;padding:2px 5px 2px}' +
    '.lv-cur.lv-pin .lv-tag{left:12px;top:12px;font-size:9px;padding:3px 5px 2px}' +
    '.lv-ring{position:absolute;left:0;top:0;width:44px;height:44px;border:1.5px solid;box-sizing:border-box;' +
    'border-radius:2px;animation:lv-blink 1s steps(1) infinite;will-change:transform;transition:opacity .3s}' +
    '@keyframes lv-blink{50%{opacity:.25}}' +
    '.lv-ring.lv-open{border-width:3px;animation:none;box-shadow:0 0 0 2px rgba(255,255,255,.7)}' +
    '.lv-badge{position:fixed;left:16px;top:176px;z-index:60;pointer-events:none;' +
    'font:500 10px/1.5 "S-Core Dream","Inter Tight",sans-serif;letter-spacing:.08em;color:#111;text-align:left}' +
    '.lv-more{display:inline-block;margin-left:13px;letter-spacing:.1em}' +
    '.lv-badge b{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;vertical-align:1px;background:#111!important}' +
    '.lv-badge .lv-n{font-size:11px;font-weight:700}' +
    '.lv-lab{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:80;pointer-events:none;' +
    'font:700 10px/1 "Inter Tight",sans-serif;letter-spacing:.14em;background:#111;color:#c4d4d0;padding:5px 8px 4px}';
  document.head.appendChild(css);
  var lab = document.createElement('div'); lab.className = 'lv-lab'; lab.style.display = 'none'; // the 'LAB · LIVE VISITORS' tag is no longer shown

  /* ---------- where am I ---------- */
  function screenName() {
    var H = document.documentElement.classList;
    if (H.contains('city-on')) return (lastScreen = 'CITY');
    var C = window.__cloud;
    if (C && C.active) return (lastScreen = 'CLOUD');
    if (document.querySelector('.detail') && lastScreen === 'CLOUD') return 'CLOUD';
    if (document.querySelector('.tr-search')) { var t = document.querySelector('.tr-search').getBoundingClientRect(); if (t.top < innerHeight && t.bottom > 0) { lastScreen = 'SEARCH'; return 'SEARCH'; } }
    lastScreen = 'INTRO'; return 'INTRO';
  }
  var lastScreen = 'INTRO';
  function openId() {
    var d = document.querySelector('.detail[aria-label]'); if (!d) return null;
    var no = (d.getAttribute('aria-label') || '').split(' — ')[0].trim(), C = window.__cloud;
    if (!C || !C.entries) return null;
    for (var i = 0; i < C.entries.length; i++) if (C.entries[i].no === no) return C.entries[i].id || String(i);
    return null;
  }
  function cloudReady() {
    S = window.__cloud;
    if (S && S.positions && S.positions[0] && !V3) V3 = S.positions[0].constructor;
    return !!(S && S.camera && V3 && document.querySelector('.cloud-stage canvas'));
  }
  function planId(i) { return (i >= 0 && S && S.entries && S.entries[i]) ? (S.entries[i].id || String(i)) : null; }
  function planIndex(id) {
    if (!id || !S || !S.entries) return -1;
    for (var i = 0; i < S.entries.length; i++) if ((S.entries[i].id || String(i)) === id) return i;
    return -1;
  }

  /* my cursor → a point in the cloud's 3D space (so everyone sees it at the same place in the cloud) */
  var mouse = { x: 0, y: 0, in: false };
  document.addEventListener('pointermove', function (e) {
    var c = document.querySelector('.cloud-stage canvas'); if (!c) return;
    var r = c.getBoundingClientRect();
    mouse.in = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    mouse.x = (e.clientX - r.left) / r.width * 2 - 1; mouse.y = -((e.clientY - r.top) / r.height * 2 - 1);
    dirty = true;
  }, { passive: true });
  function myPoint() {
    if (!mouse.in || !cloudReady() || document.querySelector('.detail')) return null;
    var cam = S.camera, h = S.hover;
    var dist = 22;
    if (h >= 0 && S.positions[h]) dist = cam.position.distanceTo(S.positions[h]);
    var v = new V3(mouse.x, mouse.y, .5).unproject(cam).sub(cam.position).normalize().multiplyScalar(dist).add(cam.position);
    if (S.group) { S.group.updateMatrixWorld(); v.applyMatrix4(S.group.matrixWorld.clone().invert()); }
    return [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)];
  }

  /* ---------- network ---------- */
  function send(force) {
    if (!client || !client.connected) return;
    var now = performance.now();
    var st = {
      n: me.n, c: me.color, j: me.j, p: myPoint(), plan: cloudReady() ? planId(S.hover) : null,
      open: openId(), s: screenName()
    };
    var same = JSON.stringify([st.p, st.plan, st.open, st.s]) === JSON.stringify([last.p, last.plan, last.open, last.screen]);
    if (!force && same && now - lastSent < 4000) return;
    if (!force && now - lastSent < 80) return;
    last = { p: st.p, plan: st.plan, open: st.open, screen: st.s }; lastSent = now;
    client.publish(TOPIC + 'p/' + me.id, JSON.stringify(st), { qos: 0 });
  }
  function connect(k) {
    if (!window.mqtt) return setTimeout(function () { connect(k); }, 400);
    var url = BROKERS[k % BROKERS.length];
    try {
      client = window.mqtt.connect(url, {
        clientId: 'tdgtd_' + me.id, keepalive: 30, reconnectPeriod: 4000, connectTimeout: 6000, clean: true,
        will: { topic: TOPIC + 'p/' + me.id, payload: JSON.stringify({ bye: 1 }), qos: 0 }
      });
    } catch (e) { return; }
    var ok = false;
    client.on('connect', function () { ok = true; client.subscribe(TOPIC + 'p/+'); send(true); });
    client.on('message', function (t, msg) {
      var id = t.split('/').pop(); if (id === me.id) return;
      var d; try { d = JSON.parse(msg.toString()); } catch (e) { return; }
      if (d.bye) return drop(id);
      var p = peers[id] || (peers[id] = { id: id });
      p.n = d.n; p.j = d.j || 0; p.color = '#111'; /* everyone is black */ p.name = 'DWELLER ' + d.n; p.p = d.p; p.plan = d.plan; p.open = d.open; p.screen = d.s; p.t = Date.now();
      if (!p.el) build(p); else paint(p);
      unique();
    });
    setTimeout(function () { if (!ok) { try { client.end(true); } catch (e) {} connect(k + 1); } }, 8000);
  }
  window.addEventListener('pagehide', function () { try { client && client.publish(TOPIC + 'p/' + me.id, '{"bye":1}'); } catch (e) {} });

  /* ---------- drawing ---------- */
  function ensureLayer() {
    var st = document.querySelector('.cloud-stage'); if (!st) return null;
    if (layer && layer.parentNode === st) return layer;
    if (getComputedStyle(st).position === 'static') st.style.position = 'relative';
    layer = document.createElement('div'); layer.className = 'lv-layer'; st.appendChild(layer);
    for (var id in peers) if (peers[id].el) { layer.appendChild(peers[id].el); layer.appendChild(peers[id].ring); }
    return layer;
  }
  /* every visitor gets its own color (and number): whoever joined later gives way */
  function older(p) { return p.j < me.j || (p.j === me.j && p.id < me.id); }
  function unique() {
    var ids = Object.keys(peers), clash = false, clashN = false, usedC = {}, usedN = {};
    ids.forEach(function (id) {
      var p = peers[id]; usedC[p.color] = 1; usedN[p.n] = 1;
      if (older(p) && p.color === me.color) clash = true;
      if (older(p) && p.n === me.n) clashN = true;
    });
    if (false && clash) {   // colors are no longer per-visitor (all white)
      var free = COLORS.filter(function (c) { return !usedC[c]; });
      if (free.length) me.color = free[Math.floor(Math.random() * free.length)];
      else { var h = Math.floor(Math.random() * 360); me.color = 'hsl(' + h + ',70%,45%)'; }
      dirty = true; send(true);
    }
    if (clashN) {
      var n; do { n = Math.floor(Math.random() * 90) + 10; } while (usedN[n] && Object.keys(usedN).length < 90);
      me.n = n; me.name = 'DWELLER ' + n; dirty = true; send(true);
    }
  }
  function paint(p) {
    if (p.painted === p.color) return; p.painted = p.color;
    var path = p.el.querySelector('path'); if (path) path.setAttribute('fill', p.color);
    p.tag.style.background = p.color; p.ring.style.borderColor = p.color;
  }
  function build(p) {
    p.el = document.createElement('div'); p.el.className = 'lv-cur';
    p.el.innerHTML = '<svg width="16" height="18" viewBox="0 0 16 18"><path d="M1 1 L1 15 L5 11.5 L8 17 L10.5 15.8 L7.6 10.4 L13 10.4 Z" fill="' + p.color +
      '" stroke="#fff" stroke-width="1.2"/></svg><div class="lv-tag" style="background:' + p.color + '"></div>';
    p.tag = p.el.querySelector('.lv-tag');
    p.ring = document.createElement('div'); p.ring.className = 'lv-ring'; p.ring.style.borderColor = p.color;
    p.painted = p.color;
    var L = ensureLayer(); if (L) { L.appendChild(p.el); L.appendChild(p.ring); }
  }
  function drop(id) {
    var p = peers[id]; if (!p) return;
    if (p.el) p.el.remove(); if (p.ring) p.ring.remove(); delete peers[id];
  }
  function project(arr, cv, st) {
    var v = new V3(arr[0], arr[1], arr[2]);
    if (S.group) v.applyMatrix4(S.group.matrixWorld);
    v.project(S.camera);
    if (v.z > 1 || v.z < -1) return null;
    var cr = cv.getBoundingClientRect(), sr = st.getBoundingClientRect();
    return [(v.x + 1) / 2 * cr.width + cr.left - sr.left, (1 - v.y) / 2 * cr.height + cr.top - sr.top];
  }
  function frame() {
    requestAnimationFrame(frame);
    var now = Date.now();
    for (var id in peers) if (now - peers[id].t > 15000) drop(id);
    if (dirty) { dirty = false; send(false); }
    var st = document.querySelector('.cloud-stage'), cv = st && st.querySelector('canvas'), ready = cloudReady() && ensureLayer();
    /* who has which plan open (only visitors who opened it from the cloud) */
    var groups = {};
    for (var k in peers) {
      var q = peers[k]; q.ring.style.display = 'none';
      if (q.el && q.open && q.screen === 'CLOUD') (groups[q.open] = groups[q.open] || []).push(q);
    }
    var tn = S && S.camera ? Math.tan(S.camera.fov * Math.PI / 360) : 1, ch = cv ? cv.getBoundingClientRect().height : 1;
    function planXY(pi) {   // screen center + half height of plan pi, or null
      if (!ready || pi < 0 || !S.positions[pi]) return null;
      var c = project([S.positions[pi].x, S.positions[pi].y, S.positions[pi].z], cv, st); if (!c) return null;
      var wp = new V3(S.positions[pi].x, S.positions[pi].y, S.positions[pi].z).applyMatrix4(S.group.matrixWorld);
      var dz = -wp.applyMatrix4(S.camera.matrixWorldInverse).z;
      return [c[0], c[1], dz > 0.1 ? .5 * (S.scales ? S.scales[pi] : 1) / (dz * tn) * (ch / 2) : 20];
    }
    var usedLabels = {};
    for (var oid in groups) {
      var g = groups[oid].sort(function (a, b) { return a.n - b.n; }), pi = planIndex(oid), c = planXY(pi), e = pi >= 0 ? S.entries[pi] : null;
      var r = g.length > 1 ? Math.max(10, Math.min(c ? c[2] * .8 : 20, 34)) : 0;
      g.forEach(function (q, i) {
        q.pinned = c ? [c[0] + r * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / g.length), c[1] + r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / g.length)] : null;
      });
      if (c && e) {   // red frame on the plan + how many have it open
        usedLabels[oid] = 1;
        var L = labels[oid];
        if (!L) { L = labels[oid] = document.createElement('div'); L.className = 'lv-fr'; L.innerHTML = '<span></span>'; }
        if (L.parentNode !== layer) layer.insertBefore(L, layer.firstChild);
        var cnt = String(g.length); if (L.firstChild.textContent !== cnt) L.firstChild.textContent = cnt;
        var FW = Math.max(14, 2 * c[2] * 1.25 + 6), FH = Math.max(12, 2 * c[2] + 6);
        L.style.width = FW.toFixed(1) + 'px'; L.style.height = FH.toFixed(1) + 'px';
        L.style.transform = 'translate3d(' + (c[0] - FW / 2).toFixed(1) + 'px,' + (c[1] - FH / 2).toFixed(1) + 'px,0)';
      }
    }
    for (var lid in labels) if (!usedLabels[lid]) { labels[lid].remove(); delete labels[lid]; }
    for (var k2 in peers) {
      var p = peers[k2]; if (!p.el) continue;
      var isOpen = p.open && p.screen === 'CLOUD', pi2 = isOpen ? planIndex(p.open) : -1, e2 = pi2 >= 0 ? S.entries[pi2] : null;
      var tagTxt = isOpen ? String(p.n) + (e2 ? '<i>' + (e2.query || e2.title) + '</i>' : '') : p.name;   // plan open: number + search word; roaming: DWELLER n
      if (p.tag.innerHTML !== tagTxt) p.tag.innerHTML = tagTxt;
      var xy = isOpen ? p.pinned : (ready && p.p && p.screen === 'CLOUD' ? project(p.p, cv, st) : null);
      p.el.classList.toggle('lv-pin', !!isOpen);
      if (xy) { p.el.style.opacity = '1'; p.el.style.transform = 'translate3d(' + xy[0].toFixed(1) + 'px,' + xy[1].toFixed(1) + 'px,0)'; }
      else p.el.style.opacity = '0';
      p.pinned = null;
    }
    drawBadge();
  }
  function drawBadge() {
    if (!badge) { badge = document.createElement('div'); badge.className = 'lv-badge'; document.body.appendChild(badge); }
    var ids = Object.keys(peers).filter(function (id) { return peers[id].screen === 'CLOUD'; }), html = '<span class="lv-n">' + (ids.length + 1) + ' DWELLERS ONLINE</span><br>' +
      '<b style="background:' + me.color + '"></b>' + me.name + ' (YOU)';
    // 5 names in full (YOU + 4); the 6th and 7th fade out, and anything past that trails off as …
    var FADE = [0.45, 0.2];
    ids.sort(function (a, b) { return peers[a].n - peers[b].n; }).slice(0, 4 + FADE.length).forEach(function (id, k) {
      var p = peers[id], op = k < 4 ? '' : ' style="opacity:' + FADE[k - 4] + '"';
      html += '<br><span' + op + '><b style="background:' + p.color + '"></b>' + p.name + '</span>';
    });
    if (ids.length > 4 + FADE.length) html += '<br><span class="lv-more" style="opacity:.2">…</span>';
    if (!client || !client.connected) html = '<span style="opacity:.45">LIVE · CONNECTING…</span>';
    if (badge.innerHTML !== html) badge.innerHTML = html;
    var on = screenName() === 'CLOUD' && document.documentElement.getAttribute('data-trmode') !== 'archive';   // not on the LIBRARY page
    var lb = null;   // the lowest VISIBLE nav button (SEARCH / LIBRARY; a hidden ↑ ARCHIVE button also has this class)
    document.querySelectorAll('.tr-nav-b').forEach(function (b) {
      var r = b.getBoundingClientRect(); if (r.height > 0 && r.width > 0 && (!lb || r.bottom > lb.bottom)) lb = r;
    });
    if (lb && lb.height) { badge.style.top = (lb.bottom + 16) + 'px'; badge.style.left = lb.left + 'px'; }
    badge.style.display = on ? '' : 'none'; lab.style.display = 'none';
    if (layer) layer.style.display = on ? '' : 'none';
  }

  setInterval(function () { dirty = true; send(false); }, 1000);  /* also keeps background tabs alive */

  connect(0);
  requestAnimationFrame(frame);
})();
