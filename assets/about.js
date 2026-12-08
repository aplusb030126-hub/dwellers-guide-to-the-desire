/* ───────── About the project: full-screen page — project plans flicker behind as halftone,
   the title and the abstract in front, "Read more" opens the longer notes below ───────── */
(function () {
  var ab = document.getElementById('about'); if (!ab) return;
  var win = ab.querySelector('.ab-win'), body = ab.querySelector('.ab-body'); if (!win || !body) return;

  var ABS = [
    '우리의 프로젝트 ‘욕망을 여행하는 거주자들을 위한 안내서’는 다음과 같은 질문에서 출발한다. 우리가 익숙하게 살아가는 공간들은 과연 당연한 것일까? 당연하지 않다면, 그 공간들을 변화시키는 것은 무엇일까?',
    '우리는 그 답 중 하나를 욕망에서 찾는다. 우리의 삶은 우리가 모르는 순간들에도 욕망처럼 눈에 보이지 않는 힘과 관계로 조직되어 있으며, 그 흔적이 가장 잘 드러나는 매체 중 하나가 집의 평면이다. 본 프로젝트는 순간순간의 미시적 욕망들이 공간이 되기까지의 과정을 과장해 보여줌으로써, 이 보이지 않는 힘들을 가시화하고자 한다.',
    '이를 위해 30분마다 구글 트렌드의 상위 10개 검색어를 수집하고, 각 검색어를 찾아본 사람들의 욕망을 해석한다. 이어서 그 욕망이 극단화된 가상의 주거 시나리오를 만들고, 욕망에 내재된 관계와 구조를 주거 유형과 공간 구조로 옮겨 평면을 생성한다. 이 과정은 네 개의 AI 에이전트가 차례로 수행하며, 검색어가 바뀔 때마다 새로운 평면이 만들어지고 아카이빙된다.',
    'MVRDV의 Pig City와 던과 레이비의 사변적 디자인이 그러했듯, 이 평면들은 문제를 해결하는 답이 아니라 질문을 던지는 장치다. 과장된 평면들은 우리 사회에 숨어 있는 동시대의 욕망들을 드러내고, 관람자가 익숙한 공간을 낯설게 바라보며 한 시대의 욕망이 어떤 공간을 만들어 낼 수 있을지 묻게 한다.'
  ];

  var css =
    /* the window becomes the whole screen; the paper is the site's own */
    'html body .ab{z-index:2147483000!important;padding:0;background:var(--paper,#c8d6d2)!important;-webkit-backdrop-filter:none;backdrop-filter:none}' +
    'html body .ab .ab-win{width:100%;height:100%;max-width:none;border:0;box-shadow:none;background:none;transform:none!important;position:relative;z-index:1}' +
    'html body .ab .ab-bar{border:0;background:none;position:relative;z-index:2}' +
    'html body .ab .ab-body{position:relative;z-index:2;padding:0 clamp(18px,4vw,56px) 80px}' +
    '.ab-ht{position:absolute;inset:0;z-index:0;pointer-events:none;width:100%;height:100%}' +
    /* front page */
    '.ab2{min-height:calc(100vh - 60px);display:flex;flex-direction:column;justify-content:flex-end;padding:40px 0 clamp(28px,6vh,64px)}' +
    '.ab2-k{font:600 11px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 18px;color:var(--ink,#111312)}' +
    '.ab2-t{font:800 clamp(34px,5.4vw,76px)/.98 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:-.035em;margin:0;color:var(--ink,#111312)}' +
    '.ab2-ko{font:500 clamp(15px,1.5vw,20px)/1.4 "Noto Sans KR",sans-serif;letter-spacing:-.01em;margin:14px 0 clamp(26px,5vh,48px);color:var(--ink,#111312)}' +
    '.ab2-abs{max-width:660px}' +
    '.ab2-l{font:700 11px/1 "Inter Tight",sans-serif;letter-spacing:.16em;text-transform:uppercase;margin:0 0 14px}' +
    '.ab2-abs p:not(.ab2-l){font:400 14.5px/1.85 "Noto Sans KR",sans-serif;letter-spacing:-.005em;word-break:keep-all;margin:0 0 1.05em;color:var(--ink,#111312)}' +
    '.ab2-more{margin-top:18px;align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:9px 14px 8px;border:1px solid var(--ink,#111312);background:rgba(200,214,210,.55);' +
      'font:700 12px/1 "Inter Tight",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink,#111312);cursor:pointer;border-radius:0}' +
    '.ab2-more:hover{background:var(--ink,#111312);color:var(--paper,#c8d6d2)}' +
    /* the older notes wait under "Read more" */
    'html body .ab .ab-hero{display:none}' +
    '.ab-more{display:none;background:rgba(200,214,210,.78);padding:8px clamp(14px,2vw,28px) 20px}' +
    '.ab-more.is-on{display:block}' +
    '@media (max-width:760px){.ab2-abs p:not(.ab2-l){font-size:13.5px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // the front page
  var front = document.createElement('section'); front.className = 'ab2';
  front.innerHTML =
    '<p class="ab2-k">SA—ARCHIVE 001 · ABOUT THE PROJECT</p>' +
    '<h1 class="ab2-t">The Dweller’s Guide<br>to the Desire</h1>' +
    '<p class="ab2-ko" lang="ko">욕망을 여행하는 거주자들을 위한 안내서</p>' +
    '<div class="ab2-abs" lang="ko"><p class="ab2-l">Abstract</p>' + ABS.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
    '<button type="button" class="ab2-more" data-cursor="READ">Read more <span aria-hidden="true">↓</span></button>';
  // everything that was there goes under "Read more"
  var more = document.createElement('div'); more.className = 'ab-more';
  Array.prototype.slice.call(body.children).forEach(function (el) { if (!el.classList.contains('ab-hero')) more.appendChild(el); });
  body.insertBefore(front, body.firstChild); body.appendChild(more);
  front.querySelector('.ab2-more').addEventListener('click', function () {
    more.classList.add('is-on'); this.style.display = 'none';
    try { more.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { body.scrollTop = more.offsetTop; }
  });

  // halftone backdrop: 15 plans from the archive, swapped about three times every two seconds
  var cv = document.createElement('canvas'); cv.className = 'ab-ht'; cv.setAttribute('aria-hidden', 'true');
  ab.insertBefore(cv, ab.firstChild);
  var ctx = cv.getContext('2d'), frames = [], idx = 0, timer = 0, W = 0, H = 0, DPR = 1, ready = false, PITCH = 8;
  function pick() {
    var P = (window.__extraPlans || []).filter(function (p) { return p && p.image; }); if (!P.length) return [];
    var out = []; for (var i = 0; i < 15; i++) out.push(P[Math.floor((i + 0.5) * P.length / 15)].image);
    return out;
  }
  function sample(img) {
    var cols = Math.ceil(W / PITCH), rows = Math.ceil(H / PITCH);
    var c = document.createElement('canvas'); c.width = cols; c.height = rows;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cols, rows);
    var s = Math.min(rows * 0.96 / img.naturalHeight, cols * 0.9 / img.naturalWidth), dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    g.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
    var px; try { px = g.getImageData(0, 0, cols, rows).data; } catch (e) { return null; }
    var dots = [];
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var k = (y * cols + x) * 4, d = 1 - (px[k] + px[k + 1] + px[k + 2]) / 765;
      if (d > 0.1) dots.push(x, y, Math.sqrt(d));
    }
    return dots;
  }
  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    var f = frames[idx]; if (!f) return;
    ctx.fillStyle = 'rgba(17,19,18,.2)';
    for (var i = 0; i < f.length; i += 3) {
      var r = f[i + 2] * PITCH * 0.5; if (r < 0.5) continue;
      ctx.beginPath(); ctx.arc((f[i] + 0.5) * PITCH, (f[i + 1] + 0.5) * PITCH, r, 0, 6.2832); ctx.fill();
    }
  }
  function size() {
    DPR = Math.min(2, window.devicePixelRatio || 1); W = ab.clientWidth; H = ab.clientHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  var imgs = [];
  function build() {
    size(); frames = [];
    imgs.forEach(function (im, i) { if (im.complete && im.naturalWidth) frames[i] = sample(im); });
    draw();
  }
  function load() {
    if (ready) return; ready = true;
    pick().forEach(function (src, i) {
      var im = new Image(); im.onload = function () { if (W) { frames[i] = sample(im); if (!frames[idx]) draw(); } }; im.src = src; imgs[i] = im;
    });
  }
  function start() {
    load(); build(); clearInterval(timer);
    timer = setInterval(function () {
      var n = imgs.length; if (!n) return;
      for (var t = 0; t < n; t++) { idx = (idx + 1) % n; if (frames[idx]) break; }
      draw();
    }, 667);
  }
  function stop() { clearInterval(timer); timer = 0; }
  new MutationObserver(function () {
    if (document.documentElement.classList.contains('ab-on')) { if (!timer) start(); } else if (timer) stop();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', function () { if (timer) build(); });
})();
