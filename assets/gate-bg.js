/* ───────── real-time sheet: behind the searches, someone typing ─────────
   Two hands over a keyboard, drawn as soft shapes and blurred almost away; the fingers tap now and then.
   Also: a small magnifier in front of every search chip. */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var sticky = sec.querySelector('.statement-sticky'); if (!sticky) return;
  var css =
    '.tr-hands{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;opacity:.2;filter:blur(11px);mix-blend-mode:multiply}' +
    '.tr-hands svg{position:absolute;left:50%;bottom:-6%;width:min(1500px,118vw);transform:translateX(-50%)}' +
    '.tr-hands .f{transform-box:fill-box;transform-origin:50% 100%;transition:transform .16s cubic-bezier(.3,0,.3,1)}' +
    '.tr-hands .f.up{transform:translateY(-26px) scaleY(1.06)}' +            /* finger lifts… */
    '.tr-hands .f.down{transform:translateY(16px) scaleY(.9);transition-duration:.07s}' + /* …and strikes a key */
    '.tr-hands .hand{animation:tr-drift 9s ease-in-out infinite alternate}' +
    '.tr-hands .hand.r{animation-delay:-4s}' +
    '@keyframes tr-drift{0%{transform:translate(0,0)}100%{transform:translate(14px,-6px)}}' +
    '@media (prefers-reduced-motion:reduce){.tr-hands *{animation:none!important}}' +
    /* magnifier before each search chip's word */
    'html .tr-field > .tr-e.tr-e.tr-e .kw:before{content:""!important;display:inline-block;position:static;width:.82em;height:.82em;margin:0 .38em 0 0;vertical-align:-.1em;' +
      'background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3E%3Ccircle cx=%278.5%27 cy=%278.5%27 r=%275.8%27 fill=%27none%27 stroke=%27%23111312%27 stroke-width=%272.3%27/%3E%3Cpath d=%27M13 13l5 5%27 stroke=%27%23111312%27 stroke-width=%272.4%27 stroke-linecap=%27round%27/%3E%3C/svg%3E") no-repeat center/contain;' +
      'border:0;box-shadow:none;filter:none;-webkit-backdrop-filter:none;backdrop-filter:none;opacity:.8}' +
    'html .tr-field > .tr-e.tr-e.tr-e.is-past .kw:before{opacity:.35}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // keyboard: four rows of keys in light perspective
  var keys = '', rows = [[14, 0], [13, 22], [12, 36], [11, 50]];
  rows.forEach(function (r, j) {
    var n = r[0], y = 420 + j * 62, kw = 78, gap = 10, w = n * kw + (n - 1) * gap, x0 = 800 - w / 2 + r[1] * 0.3;
    for (var i = 0; i < n; i++) keys += '<rect x="' + (x0 + i * (kw + gap)) + '" y="' + y + '" width="' + kw + '" height="52" rx="9"/>';
  });
  keys += '<rect x="560" y="668" width="480" height="52" rx="9"/>';   // space bar
  // a hand: palm and forearm from the bottom edge, four fingers (tapping), a thumb
  function hand(cx, flip, cls, delays) {
    var s = flip ? -1 : 1, h = '<g class="hand ' + cls + '">';
    var X = function (o) { return cx + o * s; };
    h += '<path d="M' + X(-85) + ',1000 C' + X(-95) + ',880 ' + X(-140) + ',760 ' + X(-125) + ',640 L' + X(100) + ',628 C' + X(140) + ',720 ' + X(112) + ',880 ' + X(95) + ',1000 Z"/>';
    var fx = [-100, -40, 18, 76], fl = [100, 138, 152, 128]; // pinky → index, the thumb on the inside
    fx.forEach(function (o, i) {
      var x = cx + o * s, top = 630 - fl[i];
      h += '<rect class="f" x="' + (x - (i ? 23 : 20)) + '" y="' + top + '" width="' + (i ? 46 : 40) + '" height="' + (fl[i] + 40) + '" rx="' + (i ? 23 : 20) + '"/>';
    });
    var tx = cx + 150 * s; h += '<rect x="' + (tx - 28) + '" y="600" width="56" height="150" rx="28" transform="rotate(' + (-34 * s) + ' ' + tx + ' 720)"/>';
    return h + '</g>';
  }
  var svg = '<svg viewBox="0 0 1600 1000" fill="#111312" aria-hidden="true"><g fill="#33403d">' + keys + '</g>' +
    hand(560, false, 'l', [0, -1.3, -2.1, -0.6]) + hand(1040, true, 'r', [-0.9, -2.4, -0.3, -1.7]) + '</svg>';
  var d = document.createElement('div'); d.className = 'tr-hands'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = svg;
  sticky.insertBefore(d, sticky.firstChild);

  // typing: one finger at a time lifts and strikes, at a typist's uneven rhythm; a short pause now and then
  var fingers = [].slice.call(d.querySelectorAll('.f')), reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function visible() { var r = sec.getBoundingClientRect(); return !document.hidden && r.top < innerHeight && r.bottom > 0; }
  function strike() {
    var wait = 70 + Math.random() * 150;
    if (Math.random() < 0.06) wait += 500 + Math.random() * 700;       // a pause, like thinking of the next word
    if (visible() && fingers.length) {
      var f = fingers[(Math.random() * fingers.length) | 0];
      f.classList.add('up');
      setTimeout(function () { f.classList.remove('up'); f.classList.add('down'); setTimeout(function () { f.classList.remove('down'); }, 110); }, 120);
    }
    setTimeout(strike, wait);
  }
  if (!reduce) strike();
})();
