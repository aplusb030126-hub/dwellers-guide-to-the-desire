/* ───────── About the project: full-screen page — project plans flicker behind as halftone,
   the title and the abstract in front, "Read more" opens the longer notes below ───────── */
(function () {
  var ab = document.getElementById('about'); if (!ab) return;
  var win = ab.querySelector('.ab-win'), body = ab.querySelector('.ab-body'); if (!win || !body) return;

  var ABS = [
    '우리의 프로젝트는 다음과 같은 질문에서 출발한다. 우리가 익숙하게 살아가는 공간들은 과연 당연한 것일까? 당연하지 않다면, 그 공간들을 변화시키는 것은 무엇일까?',
    '우리는 그 답 중 하나를 욕망에서 찾는다. 우리의 삶은 우리가 모르는 순간들에도 욕망처럼 눈에 보이지 않는 힘과 관계로 조직되어 있으며, 그 흔적이 가장 잘 드러나는 매체 중 하나가 집의 평면이다. 본 프로젝트는 순간순간의 미시적 욕망들이 공간이 되기까지의 과정을 과장해 보여줌으로써, 이 보이지 않는 힘들을 가시화하고자 한다.',
    '이를 위해 30분마다 구글 트렌드의 상위 10개 검색어를 수집하고, 각 검색어를 찾아본 사람들의 욕망을 해석한다. 이어서 그 욕망이 극단화된 가상의 주거 시나리오를 만들고, 욕망에 내재된 관계와 구조를 주거 유형과 공간 구조로 옮겨 평면을 생성한다. 이 과정은 네 개의 AI 에이전트가 차례로 수행하며, 검색어가 바뀔 때마다 새로운 평면이 만들어지고 아카이빙된다.',
    'MVRDV의 Pig City와 던과 레이비의 사변적 디자인이 그러했듯, 이 평면들은 문제를 해결하는 답이 아니라 질문을 던지는 장치다. 과장된 평면들은 우리 사회에 숨어 있는 동시대의 욕망들을 드러내고, 관람자가 익숙한 공간을 낯설게 바라보며 한 시대의 욕망이 어떤 공간을 만들어 낼 수 있을지 묻게 한다.'
  ];

  var css =
    /* a black window (not the whole screen); the page behind stays dimly visible — click it to close */
    'html body .ab{z-index:2147483000!important;padding:clamp(14px,4vw,56px);background:rgba(10,12,11,.45)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);cursor:pointer}' +
    'html body .ab .ab-win{width:min(1060px,100%);height:min(90vh,980px);max-height:none;border:1px solid #2a2d2c;box-shadow:0 30px 80px -30px rgba(0,0,0,.6);background:rgba(15,17,16,.9);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);color:#e9ebea;cursor:auto}' +
    'html body .ab .ab-bar{border-bottom:1px solid rgba(233,235,234,.18);background:none;color:#e9ebea}' +
    'html body .ab .ab-bar *{color:#e9ebea}' +
    'html body .ab .ab-dots i{background:#e9ebea!important;border-color:#e9ebea!important}' +
    'html body .ab .ab-body{flex:1 1 auto;display:flex;flex-direction:column;justify-content:flex-start;padding:0 clamp(18px,3.4vw,44px) 8px;color:#e9ebea}' +
    /* front page */
    '.ab2{flex:1 0 auto;display:flex;flex-direction:column;padding:clamp(40px,8vh,80px) 0 clamp(16px,3vh,28px)}' +
    '.ab2-k{font:600 11px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 12px;color:rgba(233,235,234,.6)}' +
    '.ab2-t{font:800 clamp(30px,3.9vw,56px)/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:-.035em;margin:0 0 clamp(36px,6vh,64px);color:#f3f4f3}' +
    '.ab2-ko{font:500 clamp(14px,1.25vw,17px)/1.4 "Noto Sans KR",sans-serif;letter-spacing:-.01em;margin:8px 0 clamp(16px,3vh,26px);color:#e9ebea}' +
    '.ab2-front{display:flex;flex-direction:column;box-sizing:border-box}' +
    '.ab2-abs{max-width:none;margin-top:auto}' +
    '.ab2-l{font:700 11px/1 "Inter Tight",sans-serif;letter-spacing:.16em;text-transform:uppercase;margin:0 0 10px;color:rgba(233,235,234,.6)}' +
    '.ab2-abs p:not(.ab2-l){font:400 15px/1.75 "Noto Sans KR",sans-serif;letter-spacing:-.005em;word-break:keep-all;margin:0 0 .8em;color:#dfe2e0}' +
    /* read more: a plain word with one thin line under it, in the middle */
    '.ab2-more{margin:clamp(28px,5vh,48px) auto 4px;align-self:center;display:inline-flex;align-items:center;gap:7px;padding:2px 2px 6px;border:0;border-bottom:1px solid rgba(233,235,234,.75);background:none;' +
      'font:800 14px/1 "Inter Tight",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#e9ebea;cursor:pointer;border-radius:0}' +
    '.ab2-more:hover{color:#fff;border-bottom-color:#fff}' +
    /* the older notes wait under "Read more", in the same white-on-black */
    'html body .ab .ab-hero{display:none}' +
    '.ab-more{display:none;border-top:1px solid rgba(233,235,234,.18);padding:8px 0 20px}' +
    '.ab-more.is-on{display:block}' +
    'html body .ab .ab-more,html body .ab .ab-more *{color:#dfe2e0!important;border-color:rgba(233,235,234,.22)!important}' +
    /* credits: how the plans were made + model licence, small and quiet at the foot of the front page */
    '.ab2-cr{margin-top:clamp(36px,6vh,56px);padding-top:18px;border-top:1px solid rgba(233,235,234,.18)}' +
    '.ab2-cr p:not(.ab2-l){font:400 12.5px/1.75 "Noto Sans KR",sans-serif;letter-spacing:-.005em;word-break:keep-all;margin:0 0 .7em;color:rgba(233,235,234,.72)}' +
    '.ab2-cr ol{font:400 12.5px/1.75 "Noto Sans KR",sans-serif;word-break:keep-all;margin:0 0 1.1em;padding-left:1.3em;color:rgba(233,235,234,.72)}' +
    '.ab2-cr li{margin:0 0 .35em}' +
    '.ab2-cr b{font-weight:600;color:#e9ebea}' +
    '.ab2-cr .ab2-l + p,.ab2-cr .ab2-cr-h{margin-top:0}' +
    '.ab2-cr .ab2-cr-h{font:700 11px/1 "Inter Tight",sans-serif;letter-spacing:.16em;text-transform:uppercase;margin:1.4em 0 10px!important;color:rgba(233,235,234,.6)!important}' +
    '.ab2-cr .ab2-cr-n{font-family:"Inter Tight","IBM Plex Mono",monospace!important;font-size:11px!important;color:rgba(233,235,234,.5)!important}' +
    '.ab2-cr a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
    '@media (max-width:760px){.ab2-abs p:not(.ab2-l){font-size:13.5px}}' +
    /* the site draws its own cursor: keep it above this window */
    'html.ab-on .cursor{z-index:2147483647!important;--ink:#e9ebea;--muted:#c9ccca}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // the front page
  var front = document.createElement('section'); front.className = 'ab2';
  front.innerHTML =
    '<p class="ab2-k">SA—ARCHIVE 001 · ABOUT THE PROJECT</p>' +
    '<h1 class="ab2-t">ABSTRACT</h1>' +
    '<div class="ab2-abs" lang="ko">' + ABS.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
    '<button type="button" class="ab2-more" data-cursor="READ">Read more <span aria-hidden="true">↓</span></button>' +
    '<div class="ab2-cr" lang="ko"><p class="ab2-l">도면 제작 과정 · Credits</p>' +
      '<ol>' +
        '<li><b>생성</b> — 이 사이트의 도면은 Alibaba Qwen 팀의 이미지 생성 모델 Qwen-Image-2.1을 바탕으로 생성되었습니다. 사방팔방 팀이 직접 제작한 도면 데이터와 캡션으로 모델을 추가 학습(LoRA)하여, 검색어에서 추출한 사회적 욕망과 세계관을 도면으로 옮겼습니다.</li>' +
        '<li><b>보정</b> — 생성된 도면은 OpenAI의 ChatGPT를 활용해 사방팔방 팀이 선을 정리했습니다.</li>' +
        '<li><b>최종 검토</b> — 도면의 구성, 선택, 최종 편집은 사방팔방 팀이 직접 결정했습니다.</li>' +
      '</ol>' +
      '<p class="ab2-cr-h">Built with Qwen</p>' +
      '<p>Qwen-Image-2.1은 Qwen Research License Agreement에 따라 비상업적 연구·평가 목적으로 사용되었습니다.</p>' +
      '<p class="ab2-cr-n" lang="en">Qwen is licensed under the Qwen RESEARCH LICENSE AGREEMENT, Copyright (c) Hangzhou Tongyi Laboratory Technology Co., Ltd. All Rights Reserved.</p>' +
      '<p class="ab2-cr-n"><a href="https://huggingface.co/Qwen/Qwen-Image-2.1" target="_blank" rel="noopener">https://huggingface.co/Qwen/Qwen-Image-2.1</a></p>' +
      '<p>이 프로젝트는 비상업 학술 프로젝트이며, 사이트의 도면은 판매되거나 상업적으로 이용되지 않습니다.</p>' +
    '</div>';
  // everything that was there goes under "Read more"
  var more = document.createElement('div'); more.className = 'ab-more';
  Array.prototype.slice.call(body.children).forEach(function (el) { if (!el.classList.contains('ab-hero')) more.appendChild(el); });
  body.insertBefore(front, body.firstChild); body.appendChild(more);
  // the first screen (label, ABSTRACT, text, READ MORE) fills the window like before — text sitting at the bottom —
  // and the credits that follow start below it, reached by scrolling
  (function () {
    var fr = document.createElement('div'); fr.className = 'ab2-front';
    ['.ab2-k', '.ab2-t', '.ab2-abs', '.ab2-more'].forEach(function (q) { var n = front.querySelector(':scope > ' + q); if (n) fr.appendChild(n); });
    front.insertBefore(fr, front.firstChild);
    function fit() {
      if (!body.clientHeight) return;
      var cs = getComputedStyle(front), bs = getComputedStyle(body);
      fr.style.minHeight = Math.max(0, body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(bs.paddingBottom) - 6 - body.clientHeight * 0.09) + 'px';   // stops a little above the bottom edge
    }
    fit(); addEventListener('resize', fit);
    new MutationObserver(fit).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  })();
  // "Read more" opens the essay as its own window (readmore.js)
  front.querySelector('.ab2-more').addEventListener('click', function (e) { e.stopPropagation(); if (window.__readMore) { document.documentElement.classList.remove('ab-on'); ab.setAttribute('aria-hidden', 'true'); window.__readMore(); } });

  // (no backdrop images: the page is plain paper)
})();
