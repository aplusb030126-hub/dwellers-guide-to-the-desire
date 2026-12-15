/* THE DESIRE CITY — guidance layer.
   Welcome screen, step-by-step tutorial, bottom control bar, detailed controls panel and the
   use / privacy / safety / AI notes, in Korean (default) and English.
   It sits on top of city/index.html without touching how the city is built or drawn: buttons
   send the same key presses the city already listens to, and the city's state is read from
   window.__dbg (mode, player, hovered storey, room cover). */
(function () {
  'use strict';
  var STORE = 'dc-guide-v1';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { saved = {}; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (e) {} }
  var lang = 'ko';   // Korean only: the KR / EN switch is gone

  // ---------------------------------------------------------------- text
  var T = {
    ko: {
      title: 'THE DESIRE CITY',
      headline: '욕망으로 만들어진 도시를 탐험해 보세요.',
      intro: '사람들의 욕망을 바탕으로 생성된 평면도들이 하나의 도시를 이룹니다.<br>도시를 자유롭게 돌아다니며 건물과 공간을 살펴보세요.',
      c_move: '날아서 이동하기', c_move_s: 'W A S D · 바라보는 방향으로',
      c_look: '주변 둘러보기', c_look_s: '마우스를 누른 채 드래그해요',
      c_zoom: '확대 · 축소', c_zoom_s: '마우스 휠 굴리기',
      c_enter: '공간 내부 들어가기', c_enter_s: '건물의 층을 클릭',
      start: '도시 탐험 시작하기', loading: '도시를 불러오는 중…',
      b_controls: '상세 조작법', b_info: '출처 및 저작권',
      building: '도시를 만드는 중…', newcity: '새 도시를 만드는 중…',
      // tutorial
      t_move: '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 키를 눌러 도시를 이동해 보세요.',
      t_look: '마우스를 <b>누른 채 드래그</b>해 주변을 둘러보세요. 우클릭 드래그는 화면을 옆으로 옮겨요.',
      t_floor: '클릭하면 이 층의 내부로 들어갈 수 있어요.',
      t_inside_walk: '<kbd>E</kbd> / <kbd>Q</kbd> 키로 위아래 층을 탐험해 보세요.',
      t_inside_view: '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>로 방 안을 걷고, <kbd>E</kbd> / <kbd>Q</kbd>로 위아래 층을 오가 보세요.',
      t_go: '<kbd>R</kbd> 은 광장으로, <kbd>O</kbd> 는 도시 전체가 보이는 하늘 위로 데려가요.',
      t_fly: '<kbd>W</kbd>를 누르면 바라보는 방향으로 날아가요. <kbd>A</kbd> <kbd>D</kbd>는 옆으로, <kbd>E</kbd> / <kbd>Q</kbd>는 위아래로.',
      t_map: '원하는 위치를 클릭해 이동하세요.',
      t_skip: '튜토리얼 건너뛰기',
      // bar
      m_plaza: '광장', m_plaza_t: '광장으로 돌아가기', m_look: '마우스 시야', m_look_on: '마우스 시야 끄기', m_look_off: '마우스 시야 켜기 (화면 클릭)',
      m_over: '전체 보기', m_over_t: '하늘 위에서 도시 전체 보기',
      m_new: '새 도시', m_new_t: '새로운 도시 생성',
      m_help: '이용 안내', m_help_t: '조작법 · 이용 안내',
      // panel
      p_controls: '상세 조작법', p_info: '출처 및 저작권', close: '닫기',
      restart: '튜토리얼 다시 시작', restarted: '튜토리얼을 처음부터 다시 보여 드릴게요.',
      g_move: '기본 이동', g_mouse: '마우스 조작', g_space: '공간 탐험', g_view: '시각화 모드',
      // top-right panel of the city
      pn_walk: '광장 [R]', pn_over: '전체 보기 [O]', pn_new: '새 도시 [N]', pn_xray: 'X-Ray 투시 [V]', pn_hidden: '은선 보기 [V]',
      pn_par: '평행 투영 [Z]', pn_persp: '원근 투영 [Z]', pn_top: '위에서 보기 [T]', pn_floors: '최대 층수',
      pn_split: '드래그하거나 휠을 굴려 고른 층 위를 들어 올려요'
    },
    en: {
      title: 'THE DESIRE CITY',
      headline: 'Explore a city built from desires.',
      intro: 'Floor plans generated from people’s desires come together as one city.<br>Wander freely and look into its buildings and rooms.',
      c_move: 'Fly around', c_move_s: 'W A S D · where you look',
      c_look: 'Look around', c_look_s: 'Hold the mouse button and drag',
      c_zoom: 'Zoom in · out', c_zoom_s: 'Roll the mouse wheel',
      c_enter: 'Step inside a space', c_enter_s: 'Click a floor of a building',
      start: 'Start exploring', loading: 'Loading the city…',
      b_controls: 'All controls', b_info: 'Credits & copyright',
      building: 'Building the city…', newcity: 'Building a new city…',
      t_move: 'Press <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> to move through the city.',
      t_look: '<b>Hold and drag</b> to look around. Right-drag slides the view sideways.',
      t_floor: 'Click to step inside this floor.',
      t_inside_walk: 'Use <kbd>E</kbd> / <kbd>Q</kbd> to explore the floors above and below.',
      t_inside_view: 'Walk the rooms with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>; <kbd>E</kbd> / <kbd>Q</kbd> take you up and down.',
      t_go: '<kbd>R</kbd> takes you to the plaza, <kbd>O</kbd> high above the whole city.',
      t_fly: 'Hold <kbd>W</kbd> to fly where you look. <kbd>A</kbd> <kbd>D</kbd> slide sideways, <kbd>E</kbd> / <kbd>Q</kbd> go up and down.',
      t_map: 'Click any spot to go there.',
      t_skip: 'Skip tutorial',
      m_plaza: 'Plaza', m_plaza_t: 'Back to the plaza', m_look: 'Mouse look', m_look_on: 'Turn mouse look off', m_look_off: 'Turn mouse look on (click the view)',
      m_over: 'Overview', m_over_t: 'See the whole city from above',
      m_new: 'New city', m_new_t: 'Generate a new city',
      m_help: 'Guide', m_help_t: 'Controls · guide',
      p_controls: 'All controls', p_info: 'Credits & copyright', close: 'Close',
      restart: 'Restart tutorial', restarted: 'The tutorial will start again from the beginning.',
      g_move: 'Moving', g_mouse: 'Mouse', g_space: 'Exploring spaces', g_view: 'View modes',
      pn_walk: 'Plaza [R]', pn_over: 'Overview [O]', pn_new: 'New city [N]', pn_xray: 'X-ray [V]', pn_hidden: 'Hidden line [V]',
      pn_par: 'Parallel [Z]', pn_persp: 'Perspective [Z]', pn_top: 'Top view [T]', pn_floors: 'Max floors',
      pn_split: 'Drag or scroll: lift every floor above the one you pick'
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.ko[k] || k; }
  window.DC = { t: t };   // the city script asks for its own button labels here

  // detailed controls: [keys or mouse part, ko label, ko note, en label, en note]
  var M = function (part) { return { mouse: part }; };
  var CONTROLS = [
    ['g_move', [
      [['W', 'S'], '바라보는 방향으로 앞 · 뒤', '위를 보고 있으면 위로, 아래를 보고 있으면 아래로 날아가요.', 'Forward · back where you look', 'Looking up you rise, looking down you sink.'],
      [['A', 'D'], '왼쪽 · 오른쪽으로 이동', '', 'Slide left · right', ''],
      [['E', 'Q'], '위 · 아래로 곧장 이동', 'Space 는 위로, Ctrl 도 아래로 움직여요.', 'Straight up · down', 'Space also goes up, Ctrl down.'],
      [['Shift'], '빠르게', '누르고 있는 동안 2.5배 빨라져요. 높이 날수록 기본 속도도 빨라져요.', 'Faster', '2.5\u00d7 while held. The higher you fly, the faster you go anyway.'],
      [['[', ']'], '이동 속도 조절', '[ 는 느리게, ] 는 빠르게 (0.2배 ~ 5배).', 'Movement speed', '[ slower, ] faster (0.2\u00d7 to 5\u00d7).'],
      [['\u2190', '\u2192', '\u2191', '\u2193'], '시선 방향 조절', '고개를 좌우로 돌리고 위아래로 들어요.', 'Turn your view', 'Turn left / right, tilt up / down.']
    ]],
    ['g_mouse', [
      [M('left'), '좌클릭 드래그 \u2014 둘러보기', '누른 채 끌어서 시선을 돌려요.', 'Left drag \u2014 look around', 'Hold and drag to turn your view.'],
      [M('wheel'), '휠 클릭 드래그 \u2014 오비트', '보고 있는 지점을 중심으로 빙 돌며 봐요.', 'Wheel-click drag \u2014 orbit', 'Circle around the point you are looking at.'],
      [M('right'), '우클릭 드래그 \u2014 화면 평행 이동', '시선은 그대로 두고 옆이나 위아래로 미끄러지듯 움직여요.', 'Right drag \u2014 pan', 'Slide sideways or up and down without turning.'],
      [M('scroll'), '휠 스크롤 \u2014 확대 및 축소', '바라보는 방향으로 앞뒤로 이동해요.', 'Scroll \u2014 zoom in and out', 'Moves you forward or back along your view.'],
      [M('double'), '더블 클릭 \u2014 대상에 시점 집중', '두 번 누른 곳으로 시선이 부드럽게 옮겨가요.', 'Double-click \u2014 focus', 'The view turns smoothly to the spot you double-clicked.']
    ]],
    ['g_space', [
      [M('left'), '층 클릭 \u2014 해당 층 내부로 진입', '마우스를 올리면 그 층이 밝게 표시돼요. 평행 투영 중에는 들어가지 않아요.', 'Click a floor \u2014 step inside', 'Hovering lights the floor up. Not available in parallel view.'],
      [['Page Up', 'Page Down'], '층 이동', '건물 안에 있을 때 한 층씩 오르내려요.', 'Change floor', 'Up / down one storey inside a building.'],
      [{ icon: 'lift' }, 'Lift 슬라이더 \u2014 층 열기', '오른쪽 위 세로선의 네모를 끌어내리면, 고른 층 위가 들어 올려져 그 층의 평면이 드러나요.', 'Lift slider \u2014 open a floor', 'Pull the square on the vertical line (top right) down: everything above the chosen floor lifts, revealing its plan.'],
      [{ icon: 'map' }, '지도 클릭 \u2014 해당 위치로 이동', '오른쪽 아래 지도에서 누른 곳으로 옮겨가요.', 'Map click \u2014 go there', 'Jump to the spot you click on the map (bottom right).'],
      [['R'], '중앙 광장으로 돌아가기', '광장 위로 옮겨가요. 이동 방식은 그대로예요.', 'Back to the central plaza', 'Takes you above the plaza; you move the same way.'],
      [['O'], '도시 전체 보기', '도시 전체가 보이는 하늘 위로 옮겨가요. 이동 방식은 그대로예요.', 'See the whole city', 'Takes you high above the whole city; you move the same way.'],
      [['N'], '새로운 도시 생성', '다른 평면도 조합으로 도시를 새로 쌓아요.', 'Generate a new city', 'Stacks a new city from a different mix of plans.'],
      [['H'], '상세 조작법 열기 / 닫기', '', 'Open / close the controls', '']
    ]],
    ['g_view', [
      [['V'], 'X-Ray / 은선 모드', 'X-Ray: 벽이 투명해져 모든 선이 보여요. 은선: 가려진 선을 숨겨 실제처럼 보여요.', 'X-ray / hidden line', 'X-ray: walls turn see-through, every line shows. Hidden line: lines behind walls are hidden.'],
      [['B'], '슬래브 표시 전환', '슬래브는 층과 층 사이의 바닥판이에요. 두께를 보이거나 숨겨요.', 'Slabs on / off', 'A slab is the floor plate between storeys. Show or hide its thickness.'],
      [['C'], '코드 보기', '왼쪽에 흐르는 도면 데이터 글자를 보이거나 숨겨요.', 'Code', 'Show or hide the plan data running down the left.'],
      [['Z'], '평행 투영', '원근 없이 도면처럼 평평하게 보여요. 이 보기와 상부 시점에서는 카메라가 바라보는 지점을 중심으로 돌아요. R 이나 O 로 다시 비행으로 돌아와요.', 'Parallel projection', 'No perspective: the city reads flat, like a drawing. In this view and the top view the camera turns about the point it looks at; R or O bring back the flight.'],
      [['T'], '상부 시점', '바로 위에서 내려다봐요.', 'Top view', 'Look straight down from above.']
    ]]
  ];

  var INFO = {
    ko: [
      ['01', '제작 방식 및 AI 활용', [
        '<b>생성</b> — 평면도는 Alibaba Qwen 팀의 Qwen-Image-2.1을 사방팔방 팀이 직접 만든 도면 데이터로 추가 학습(LoRA)한 모델로 만들고, 사방팔방 팀이 직접 작성한 Python 코드로 선을 정리했어요. 도시는 그 평면도를 선 데이터로 바꿔 7 × 7 블록에 규칙대로 쌓은 결과예요.',
        '<b>성격</b> — AI의 해석은 욕망에 대한 하나의 가능한 읽기이며, 평면도는 실제 시공용 도면이 아닌 연구 · 탐구 목적의 결과물이에요.'
      ]],
      ['02', '출처 및 저작권', [
        '<b>Qwen-Image-2.1</b> — Qwen Research License Agreement에 따라 비상업적 연구 목적으로 사용했어요. Qwen is licensed under the Qwen RESEARCH LICENSE AGREEMENT, Copyright (c) Hangzhou Tongyi Laboratory Technology Co., Ltd. All Rights Reserved. <a href="https://huggingface.co/Qwen/Qwen-Image-2.1" target="_blank" rel="noopener">huggingface.co/Qwen/Qwen-Image-2.1</a>',
        '<b>뉴스 기사</b> — 검색어 해석에 참고한 기사의 저작권은 각 언론사에 있으며, 각 도면 설명에 원문 링크를 함께 남겼어요.',
        '<b>글꼴</b> — Noto Sans KR · IBM Plex Sans KR · Inter 등(Google Fonts), Galmuri(이민서), Departure Mono(Helena Zhang), 깍두기 도면체 — SIL Open Font License 1.1 · S-Core Dream — 에스코어 무료 글꼴 라이선스.',
        '<b>라이브러리</b> — three.js(MIT) · React(MIT) · GSAP(GreenSock 무료 라이선스).',
        '<b>도면 · 사이트</b> — © 2026 사방팔방. 비상업 학술 프로젝트예요.'
      ]],
      ['03', '개인정보', [
        '이름 · 이메일 등 개인정보를 받거나 수집하지 않으며, 분석 도구와 광고 쿠키를 쓰지 않아요. 언어 설정과 튜토리얼 진행 상태만 이 브라우저(localStorage)에 저장돼요. 사이트는 GitHub Pages에서, 글꼴은 Google Fonts에서 제공돼요.'
      ]]
    ],
    en: [
      ['01', 'How it is made', [
        '<b>Generation</b> — plans come from Alibaba Qwen’s Qwen-Image-2.1, further trained (LoRA) on drawing data made by Team 사방팔방, with lines cleaned up by Team 사방팔방’s own Python code. The city turns those plans into line data and stacks them on a 7 × 7 grid of blocks by fixed rules.',
        '<b>Nature</b> — the AI’s reading is one possible reading of a desire; the plans are research outcomes, not construction drawings.'
      ]],
      ['02', 'Sources and copyright', [
        '<b>Qwen-Image-2.1</b> — used for non-commercial research under the Qwen Research License Agreement. Qwen is licensed under the Qwen RESEARCH LICENSE AGREEMENT, Copyright (c) Hangzhou Tongyi Laboratory Technology Co., Ltd. All Rights Reserved. <a href="https://huggingface.co/Qwen/Qwen-Image-2.1" target="_blank" rel="noopener">huggingface.co/Qwen/Qwen-Image-2.1</a>',
        '<b>News articles</b> — copyright stays with each publisher; every plan’s page links to the original articles it drew on.',
        '<b>Fonts</b> — Noto Sans KR, IBM Plex Sans KR, Inter and others (Google Fonts), Galmuri (Lee Minseo), Departure Mono (Helena Zhang), Kkakdugi Drafting — SIL Open Font License 1.1 · S-Core Dream — S-Core free font license.',
        '<b>Libraries</b> — three.js (MIT) · React (MIT) · GSAP (GreenSock no-charge license).',
        '<b>Plans and site</b> — © 2026 Team 사방팔방. A non-commercial academic project.'
      ]],
      ['03', 'Privacy', [
        'No personal data such as names or e-mail addresses is asked for or collected, and no analytics or advertising cookies are used. Only your language choice and tutorial progress are kept in this browser (localStorage). The site is served by GitHub Pages and fonts by Google Fonts.'
      ]]
    ]
  };

  // ---------------------------------------------------------------- graphics
  function mouseSVG(part, w) {
    var hl = '#fff', base = '#8c8c8c';
    var L = part === 'left' || part === 'double', R = part === 'right', W = part === 'wheel' || part === 'scroll';
    var s = '<svg class="dc-mouse" viewBox="0 0 40 60" width="' + (w || 30) + '" aria-hidden="true">' +
      '<path d="M20 2C10 2 4 9 4 20v20c0 10 7 18 16 18s16-8 16-18V20C36 9 30 2 20 2z" fill="none" stroke="' + base + '" stroke-width="2"/>' +
      '<path d="M4 22h32M20 2v20" stroke="' + base + '" stroke-width="2" fill="none"/>' +
      (L ? '<path d="M20 3.2C11 3.2 5.2 9.6 5.2 20v1h14.8V3.2z" fill="' + hl + '"/>' : '') +
      (R ? '<path d="M20 3.2C29 3.2 34.8 9.6 34.8 20v1H20V3.2z" fill="' + hl + '"/>' : '') +
      '<rect x="17" y="8" width="6" height="10" rx="3" fill="' + (W ? hl : '#000') + '" stroke="' + (W ? hl : base) + '" stroke-width="1.6"/>' +
      '</svg>';
    return s;
  }
  function arrows(kind) {
    if (kind === 'h') return '<svg class="dc-arr" viewBox="0 0 44 14" width="40" aria-hidden="true"><path d="M2 7h40M7 2L2 7l5 5M37 2l5 5-5 5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return '<svg class="dc-arr" viewBox="0 0 14 40" width="12" aria-hidden="true"><path d="M7 2v36M2 7l5-5 5 5M2 33l5 5 5-5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function floorsSVG() {   // a stack of storeys, one of them lit, and a pointer on it
    var s = '<svg class="dc-floors" viewBox="0 0 90 70" width="86" aria-hidden="true">';
    for (var i = 0; i < 5; i++) {
      var y = 56 - i * 11, lit = i === 2;
      s += '<path d="M10 ' + y + 'l30 -8 40 8 -30 8z" fill="' + (lit ? 'rgba(255,255,255,.9)' : 'none') + '" stroke="' + (lit ? '#fff' : '#777') + '" stroke-width="1.4" stroke-linejoin="round"/>';
    }
    s += '<path d="M54 30l0 18 5-5 4 8 3-1.5-4-8 7-1z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>';
    return s + '</svg>';
  }
  function liftSVG() {
    return '<svg viewBox="0 0 22 40" width="20" aria-hidden="true"><path d="M11 2v36" stroke="#d0d0d0" stroke-width="1.2"/><path d="M11 8h4M11 14h4M11 20h4M11 26h4M11 32h4" stroke="#d0d0d0"/><rect x="6" y="20" width="10" height="10" fill="#000" stroke="#fff" stroke-width="1.4"/></svg>';
  }
  function mapSVG() {
    return '<svg viewBox="0 0 40 40" width="30" aria-hidden="true"><rect x="2" y="2" width="36" height="36" fill="none" stroke="#8c8c8c" stroke-width="1.6"/><path d="M2 14h36M2 26h36M14 2v36M26 2v36" stroke="#444"/><path d="M20 12l5 13-5-3-5 3z" fill="#fff"/></svg>';
  }
  function kc(k) { return '<kbd>' + k + '</kbd>'; }
  // the welcome's own icons (bigger, with the part you use lit)
  function wasdGraphic() {
    return '<div class="dc-wasd" aria-hidden="true"><div class="dc-row"><kbd class="on">W</kbd></div><div class="dc-row"><kbd class="on">A</kbd><kbd class="on">S</kbd><kbd class="on">D</kbd></div></div>';
  }

  // ---------------------------------------------------------------- styles
  var css = '' +
    '.dc-ui,.dc-ui *{box-sizing:border-box}' +
    '.dc-ui{font-family:"Noto Sans KR","Arial Narrow",Arial,sans-serif;color:#e8e8e8;-webkit-font-smoothing:antialiased}' +
    '.dc-ui kbd{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 7px;margin:0 2px;border:1px solid #9a9a9a;border-bottom-width:3px;border-radius:4px;background:#0d0d0d;color:#f4f4f4;font:600 12.5px/1 "Arial Narrow",Arial,sans-serif;letter-spacing:.02em;vertical-align:middle;white-space:nowrap}' +
    '.dc-ui button{font:inherit;color:inherit;cursor:pointer}' +
    '.dc-ui button:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    /* language switch */
    '.dc-lang{display:none!important}' +
    '.dc-lang button{background:transparent;border:0;padding:5px 9px;font:600 11.5px/1 "Arial Narrow",Arial,sans-serif;letter-spacing:.1em;color:#9a9a9a}' +
    '.dc-lang button.on{background:#e8e8e8;color:#000}' +
    /* welcome */
    '.dc-welcome{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:28px 20px;overflow:auto;background:rgba(0,0,0,.5);transition:opacity .45s ease}' +
    '.dc-welcome.is-off{opacity:0;pointer-events:none}' +
    '.dc-wbox{width:min(880px,100%);margin:auto;text-align:center}' +
    '.dc-wtop{position:fixed;top:16px;right:18px}' +
    '.dc-wbox h1{margin:0;font:400 15px/1 "Arial Narrow",Arial,sans-serif;letter-spacing:.42em;padding-left:.42em;color:#fff}' +
    '.dc-wbox h2{margin:22px 0 0;font-weight:500;font-size:clamp(22px,2.6vw,30px);line-height:1.35;letter-spacing:-.01em;color:#fff;word-break:keep-all}' +
    '.dc-wbox .dc-lede{margin:14px auto 0;max-width:560px;font-size:15px;line-height:1.75;color:#c4c4c4;word-break:keep-all}' +
    '.dc-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:34px 0 0}' +
    '.dc-card{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:12px;padding:20px 10px 16px;border:1px solid #3a3a3a;background:rgba(0,0,0,.55);min-height:178px}' +
    '.dc-card .dc-g{flex:1;display:flex;align-items:center;justify-content:center;gap:8px}' +
    '.dc-card b{font-weight:500;font-size:15px;color:#fff}' +
    '.dc-card small{display:block;margin-top:3px;font-size:12.5px;color:#a8a8a8}' +
    '.dc-wasd{display:flex;flex-direction:column;align-items:center;gap:5px}.dc-wasd .dc-row{display:flex;gap:5px}' +
    '.dc-wasd kbd{min-width:32px;height:32px;margin:0;font-size:14px}' +
    '.dc-ui kbd.on{border-color:#fff;background:#fff;color:#000;animation:dc-press 2.4s ease-in-out infinite}' +
    '.dc-wasd .dc-row:last-child kbd:nth-child(1){animation-delay:.6s}.dc-wasd .dc-row:last-child kbd:nth-child(2){animation-delay:1.2s}.dc-wasd .dc-row:last-child kbd:nth-child(3){animation-delay:1.8s}' +
    '@keyframes dc-press{0%,30%,100%{transform:none;border-bottom-width:3px}12%{transform:translateY(2px);border-bottom-width:1px}}' +
    '.dc-acts{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin-top:34px}' +
    '.dc-primary{position:relative;min-width:min(420px,calc(100vw - 40px));padding:15px 64px 15px 28px;border:1px solid rgba(255,255,255,.8);border-radius:999px;background:rgba(255,255,255,.07);color:#fff!important;text-align:left;font-weight:500!important;font-size:16px!important;letter-spacing:.01em;box-shadow:inset 0 1px 0 rgba(255,255,255,.18);transition:background-color .2s,border-color .2s}' +
    '.dc-primary:after{content:"";position:absolute;right:24px;top:50%;width:22px;height:22px;margin-top:-11px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.7%27 stroke-linecap=%27round%27%3E%3Ccircle cx=%2710%27 cy=%2710%27 r=%276.5%27/%3E%3Cpath d=%27M15 15l6 6%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    '.dc-primary:hover{background:rgba(255,255,255,.16);border-color:#fff}' +
    '.dc-ui .dc-primary:focus,.dc-ui .dc-primary:focus-visible,.dc-ui .dc-second:focus,.dc-ui .dc-second:focus-visible{outline:none}' +
    '.dc-primary:focus-visible{border-color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 0 3px rgba(255,255,255,.18)}' +
    '.dc-second:focus-visible{border-color:#fff;color:#fff}' +
    '.dc-primary[disabled]{opacity:.55;cursor:progress}' +
    '.dc-second{padding:11px 24px;border:1px solid #6a6a6a;border-radius:999px;background:transparent;color:#d8d8d8;font-size:14px}' +
    '.dc-second:hover{border-color:#fff;color:#fff}' +
    '@media (max-width:760px){.dc-cards{grid-template-columns:repeat(2,1fr)}.dc-primary{width:100%}}' +
    '@media (max-width:420px){.dc-cards{grid-template-columns:1fr 1fr;gap:8px}.dc-card{min-height:150px;padding:14px 6px}}' +
    /* tutorial bubble */
    '.dc-tip{position:fixed;z-index:30;left:0;top:0;max-width:min(440px,calc(100vw - 24px));padding:11px 14px 10px;border:1px solid #8a8a8a;background:rgba(0,0,0,.86);color:#f2f2f2;font-size:14.5px;line-height:1.55;opacity:0;transition:opacity .35s ease;pointer-events:none;word-break:keep-all}' +
    '.dc-tip.is-on{opacity:1;pointer-events:auto}' +
    '.dc-tip.is-cursor{pointer-events:none!important}' +
    '.dc-tip .dc-skip{display:block;margin:7px 0 0 auto;padding:0;border:0;background:none;color:#9a9a9a;font-size:12px;text-decoration:underline;text-underline-offset:2px}' +
    '.dc-tip .dc-skip:hover{color:#fff}' +
    '.dc-tip.is-cursor .dc-skip{display:none}' +
    /* bottom bar */
    '.dc-bar{position:fixed;z-index:25;left:50%;bottom:14px;transform:translateX(-50%);display:flex;align-items:stretch;gap:2px;padding:3px;border:1px solid #3c3c3c;background:rgba(0,0,0,.8)}' +
    '.dc-bar>button{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:72px;padding:8px 10px 7px;border:1px solid transparent;background:transparent;color:#b4b4b4;font-size:12.5px;line-height:1}' +
    '.dc-bar>button svg{width:20px;height:20px}' +
    '.dc-bar>button:hover{color:#fff;border-color:#555}' +
    '.dc-bar>button.on{color:#000;background:#e8e8e8}' +
    '.dc-bar .dc-sep{width:1px;margin:6px 4px;background:#3c3c3c}' +
    '.dc-bar .dc-lang{align-self:center;margin:0 6px}' +
    '.dc-bar>button .dc-tt{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);padding:7px 10px;border:1px solid #777;background:#000;color:#f2f2f2;font-size:13px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s ease}' +
    '.dc-bar>button .dc-tt kbd{min-width:22px;height:22px;font-size:11.5px;margin-left:6px}' +
    '.dc-bar>button:hover .dc-tt,.dc-bar>button:focus-visible .dc-tt{opacity:1}' +
    '@media (max-width:640px){.dc-bar>button{min-width:54px;padding:7px 5px;font-size:11px}.dc-bar .dc-lang{display:none}}' +
    /* busy */
    '.dc-busy{position:fixed;z-index:35;left:50%;top:46%;transform:translate(-50%,-50%);padding:14px 20px;border:1px solid #777;background:rgba(0,0,0,.88);color:#fff;font-size:14px;display:none;align-items:center;gap:12px}' +
    '.dc-busy.is-on{display:flex}' +
    '.dc-busy i{display:block;width:120px;height:2px;background:#333;overflow:hidden;position:relative}' +
    '.dc-busy i:after{content:"";position:absolute;left:-40%;top:0;bottom:0;width:40%;background:#fff;animation:dc-load 1s linear infinite}' +
    '@keyframes dc-load{to{left:100%}}' +
    /* panels */
    '.dc-modal{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.6)}' +
    '.dc-modal.is-on{display:flex}' +
    '.dc-panel{position:relative;display:flex;flex-direction:column;width:min(820px,100%);max-height:calc(100vh - 40px);border:1px solid #6a6a6a;background:#050505}' +
    '.dc-ph{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2e2e2e;flex-wrap:wrap}' +
    '.dc-tabs{display:flex;gap:4px;flex:1;min-width:0}' +
    '.dc-tabs button{padding:8px 13px;border:1px solid #444;background:transparent;color:#aaa;font-size:14px}' +
    '.dc-tabs button.on{background:#e8e8e8;border-color:#e8e8e8;color:#000}' +
    '.dc-x{display:flex;align-items:center;gap:6px;padding:7px 10px;border:1px solid #555;background:transparent;color:#ddd;font-size:13px}' +
    '.dc-x:hover{border-color:#fff;color:#fff}' +
    '.dc-x kbd{min-width:0;height:20px;font-size:10.5px;padding:0 5px;border-bottom-width:2px}' +
    '.dc-pb{overflow:auto;padding:6px 22px 22px;scrollbar-color:#555 #050505}' +
    '.dc-pb h3{margin:24px 0 10px;font:600 12.5px/1 "Arial Narrow",Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8c8c8c}' +
    '.dc-pb h3 span{font-family:"Noto Sans KR",sans-serif;letter-spacing:0;text-transform:none;font-size:15px;font-weight:500;color:#fff;margin-left:10px}' +
    '.dc-ctl{display:grid;grid-template-columns:170px 1fr;gap:14px;align-items:center;padding:10px 0;border-top:1px solid #1e1e1e}' +
    '.dc-ctl .dc-keys{display:flex;flex-wrap:wrap;align-items:center;gap:3px}' +
    '.dc-ctl b{display:block;font-weight:500;font-size:14.5px;color:#fff}' +
    '.dc-ctl small{display:block;margin-top:3px;font-size:13px;line-height:1.5;color:#a8a8a8;word-break:keep-all}' +
    '@media (max-width:560px){.dc-ctl{grid-template-columns:1fr;gap:6px}}' +
    '.dc-sec{padding:16px 0 4px;border-top:1px solid #1e1e1e}' +
    '.dc-sec:first-child{border-top:0}' +
    '.dc-sec h4{margin:0 0 8px;display:flex;align-items:baseline;gap:10px;font-weight:500;font-size:17px;color:#fff}' +
    '.dc-sec h4 em{font:600 12px/1 "Arial Narrow",Arial,sans-serif;font-style:normal;letter-spacing:.14em;color:#8c8c8c}' +
    '.dc-sec ul{margin:0;padding:0 0 0 18px}' +
    '.dc-sec li{margin:7px 0;font-size:14.5px;line-height:1.7;color:#d6d6d6;word-break:keep-all}' +
    '.dc-sec li b{font-weight:500;color:#fff}' +
    '.dc-sec a{color:#fff;text-decoration:underline;text-underline-offset:3px;word-break:break-all}' +
    '.dc-check{margin:10px 0 4px;padding:10px 14px;border:1px dashed #555;color:#bdbdbd;font-size:13.5px;line-height:1.6}' +
    '.dc-check strong{display:block;margin-bottom:4px;font-weight:500;color:#fff;font-size:13px;letter-spacing:.02em}' +
    '.dc-check ul{margin:0;padding-left:18px}.dc-check li{margin:3px 0;font-size:13.5px;color:#bdbdbd}' +
    '.dc-index{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 2px}' +
    '.dc-index button{padding:6px 10px;border:1px solid #3a3a3a;background:transparent;color:#bbb;font-size:13px}' +
    '.dc-index button:hover{border-color:#aaa;color:#fff}' +
    '.dc-pf{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-top:1px solid #2e2e2e;flex-wrap:wrap}' +
    '.dc-pf .dc-note{font-size:13px;color:#9a9a9a}' +
    /* the old one-line hint and the iframe peek */
    'html.peek .dc-ui{display:none!important}' +
    /* inside the main site the overlay's own '← Back to the archive' sits at the bottom centre: the bar goes above it */
    'html.dc-embedded .dc-bar{bottom:78px}' +
    'html.dc-welcoming .dc-bar{opacity:0;pointer-events:none}.dc-bar{transition:opacity .45s ease}' +
    '@media (prefers-reduced-motion:reduce){.dc-ui kbd.on{animation:none}.dc-busy i:after{animation:none;left:30%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------------------------------------------------------------- icons for the bar
  var IC = {
    plaza: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>',
    walk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v3M12 15l-1-5 4 1 2 3M11 10l-3 2-1 3"/></svg>',
    fly: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v14M7 8l5-5 5 5"/><path d="M5 21h14"/></svg>',
    over: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l8 4.5-8 4.5-8-4.5z"/><path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5"/></svg>',
    newc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>',
    look: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>'
  };

  // ---------------------------------------------------------------- city bridge
  function dbg() { return window.__dbg; }
  function locked() { var d = window.__dbg; return !!document.pointerLockElement || !!(d && d.locked && d.locked()); }
  function unlock() { var d = window.__dbg; if (d && d.unlockView) d.unlockView(); else if (document.pointerLockElement) document.exitPointerLock(); }
  var unlockedAt = 0;
  document.addEventListener('pointerlockchange', function () {
    if (locked()) learn('lock'); else unlockedAt = performance.now();
    if (tipShown) placeTip(tipShown);
  });
  function press(code) {        // the same key press the city already listens to
    window.dispatchEvent(new KeyboardEvent('keydown', { code: code, key: code.replace(/^Key/, ''), bubbles: true }));
    window.dispatchEvent(new KeyboardEvent('keyup', { code: code, key: code.replace(/^Key/, ''), bubbles: true }));
  }
  var busyEl;
  function withBusy(msg, fn) {   // show the progress box, let it paint, then do the heavy, blocking work
    busyEl.querySelector('span').textContent = msg; busyEl.classList.add('is-on');
    setTimeout(function () {         // long enough for the box to be painted first (no rAF: it stalls in hidden tabs)
      try { fn(); } finally { busyEl.classList.remove('is-on'); }
    }, 90);
  }

  // ---------------------------------------------------------------- build
  var welcome, tip, bar, modal, panelBody, tabs = {}, tabNow = 'controls', overlayFromWelcome = false;
  var learned = saved.learned || {};
  var started = false, tipKey = '', tipShown = '';
  var mouseX = 0, mouseY = 0, overMap = false;

  function langSwitch() {
    var d = document.createElement('div'); d.className = 'dc-lang'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language');
    d.innerHTML = '<button type="button" data-l="ko">KR</button><button type="button" data-l="en">EN</button>';
    d.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setLang(b.getAttribute('data-l')); });
    return d;
  }

  function buildWelcome() {
    welcome = document.createElement('div'); welcome.className = 'dc-ui dc-welcome'; welcome.setAttribute('role', 'dialog'); welcome.setAttribute('aria-modal', 'true');
    welcome.innerHTML =
      '<div class="dc-wtop"></div>' +
      '<div class="dc-wbox">' +
        '<h1 data-t="title"></h1>' +
        '<h2 data-t="headline"></h2>' +
        '<p class="dc-lede" data-th="intro"></p>' +
        '<div class="dc-cards">' +
          '<div class="dc-card"><div class="dc-g">' + wasdGraphic() + '</div><div><b data-t="c_move"></b><small data-t="c_move_s"></small></div></div>' +
          '<div class="dc-card"><div class="dc-g">' + mouseSVG('left', 40) + arrows('h') + '</div><div><b data-t="c_look"></b><small data-t="c_look_s"></small></div></div>' +
          '<div class="dc-card"><div class="dc-g">' + mouseSVG('wheel', 40) + arrows('v') + '</div><div><b data-t="c_zoom"></b><small data-t="c_zoom_s"></small></div></div>' +
          '<div class="dc-card"><div class="dc-g">' + floorsSVG() + '</div><div><b data-t="c_enter"></b><small data-t="c_enter_s"></small></div></div>' +
        '</div>' +
        '<div class="dc-acts">' +
          '<button type="button" class="dc-primary" data-act="start" disabled></button>' +
        '</div>' +
        '<div class="dc-acts" style="margin-top:12px">' +
          '<button type="button" class="dc-second" data-act="controls" data-t="b_controls"></button>' +
          '<button type="button" class="dc-second" data-act="info" data-t="b_info"></button>' +
        '</div>' +
      '</div>';
    welcome.querySelector('.dc-wtop').appendChild(langSwitch());
    document.documentElement.classList.add('dc-welcoming');
    welcome.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'start') closeWelcome();
      else openPanel(a, true);
    });
    document.body.appendChild(welcome);
  }

  function buildTip() {
    tip = document.createElement('div'); tip.className = 'dc-ui dc-tip'; tip.setAttribute('role', 'status'); tip.setAttribute('aria-live', 'polite');
    tip.innerHTML = '<div class="dc-tx"></div><button type="button" class="dc-skip"></button>';
    tip.querySelector('.dc-skip').addEventListener('click', function () {
      ['move', 'look', 'go', 'lock', 'fly', 'floor', 'inside', 'map'].forEach(function (k) { learned[k] = 1; });
      saved.learned = learned; save(); setTip('');
    });
    document.body.appendChild(tip);
  }

  function buildBar() {
    bar = document.createElement('div'); bar.className = 'dc-ui dc-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'City controls');
    function btn(id, icon) { return '<button type="button" data-b="' + id + '"><span class="dc-ic">' + icon + '</span><span class="dc-lb"></span><span class="dc-tt" role="tooltip"></span></button>'; }
    bar.innerHTML = btn('plaza', IC.plaza) + btn('over', IC.over) + btn('new', IC.newc) + '<span class="dc-sep"></span>' + btn('help', IC.help);
    bar.appendChild(langSwitch());
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]'); if (!b) return;
      var k = b.getAttribute('data-b'), d = dbg();
      if (k === 'plaza') press('KeyR');
      else if (k === 'look') { if (d) { if (locked()) unlock(); else if (d.lockView) { if (d.mode() !== 'walk') press('KeyR'); d.lockView(); } } }
      else if (k === 'over') press('KeyO');
      else if (k === 'new') newCity();
      else if (k === 'help') openPanel('controls', false);
      b.blur(); refreshBar();
    });
    document.body.appendChild(bar);
  }

  function buildBusy() {
    busyEl = document.createElement('div'); busyEl.className = 'dc-ui dc-busy'; busyEl.setAttribute('role', 'status');
    busyEl.innerHTML = '<span></span><i></i>';
    document.body.appendChild(busyEl);
  }

  function buildModal() {
    modal = document.createElement('div'); modal.className = 'dc-ui dc-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<div class="dc-panel">' +
        '<div class="dc-ph"><div class="dc-tabs" role="tablist">' +
          '<button type="button" role="tab" data-tab="controls" data-t="p_controls"></button>' +
          '<button type="button" role="tab" data-tab="info" data-t="p_info"></button>' +
        '</div><span class="dc-lslot"></span><button type="button" class="dc-x" data-close><span data-t="close"></span><kbd>ESC</kbd></button></div>' +
        '<div class="dc-pb"></div>' +
        '<div class="dc-pf"><span class="dc-note"></span><button type="button" class="dc-second" data-restart data-t="restart"></button></div>' +
      '</div>';
    modal.querySelector('.dc-lslot').appendChild(langSwitch());
    panelBody = modal.querySelector('.dc-pb');
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-close]')) return closePanel();
      var tb = e.target.closest('[data-tab]'); if (tb) { tabNow = tb.getAttribute('data-tab'); renderPanel(); panelBody.scrollTop = 0; return; }
      var ix = e.target.closest('[data-go]'); if (ix) { var s = panelBody.querySelector('#dc-s' + ix.getAttribute('data-go')); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (e.target.closest('[data-restart]')) {
        learned = {}; saved.learned = learned; saved.skipped = false; save(); tipKey = ''; tipShown = '';
        modal.querySelector('.dc-note').textContent = t('restarted');
      }
    });
    document.body.appendChild(modal);
  }

  function ctlKeys(c) {
    if (Array.isArray(c)) return c.map(kc).join(c.length === 2 && c[0] !== 'Page Up' ? '<span style="color:#777">/</span>' : '');
    if (c.mouse) return mouseSVG(c.mouse === 'scroll' ? 'wheel' : c.mouse, 26) + (c.mouse === 'double' ? '<span style="color:#ccc;font-size:12px;margin-left:4px">×2</span>' : c.mouse === 'scroll' ? arrows('v') : '');
    if (c.icon === 'lift') return liftSVG();
    if (c.icon === 'map') return mapSVG();
    return '';
  }
  function renderPanel() {
    tabs.controls = modal.querySelector('[data-tab=controls]'); tabs.info = modal.querySelector('[data-tab=info]');
    tabs.controls.classList.toggle('on', tabNow === 'controls'); tabs.info.classList.toggle('on', tabNow === 'info');
    tabs.controls.setAttribute('aria-selected', tabNow === 'controls'); tabs.info.setAttribute('aria-selected', tabNow === 'info');
    var h = '', en = lang === 'en';
    if (tabNow === 'controls') {
      CONTROLS.forEach(function (g, gi) {
        h += '<h3>0' + (gi + 1) + '<span>' + t(g[0]) + '</span></h3>';
        g[1].forEach(function (r) {
          h += '<div class="dc-ctl"><div class="dc-keys">' + ctlKeys(r[0]) + '</div><div><b>' + (en ? r[3] : r[1]) + '</b>' + ((en ? r[4] : r[2]) ? '<small>' + (en ? r[4] : r[2]) + '</small>' : '') + '</div></div>';
        });
      });
    } else {
      var L = INFO[lang];
      h += '<div class="dc-index">' + L.map(function (s) { return '<button type="button" data-go="' + s[0] + '">' + s[0] + ' ' + s[1] + '</button>'; }).join('') + '</div>';
      L.forEach(function (s) {
        h += '<section class="dc-sec" id="dc-s' + s[0] + '"><h4><em>' + s[0] + '</em>' + s[1] + '</h4><ul>' + s[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
        h += '</section>';
      });
    }
    panelBody.innerHTML = h;
  }

  // ---------------------------------------------------------------- open / close
  function anyOverlay() { return (welcome && !welcome.classList.contains('is-off')) || (modal && modal.classList.contains('is-on')); }
  function releaseKeys() { var d = dbg(); if (d && d.keys) for (var k in d.keys) d.keys[k] = false; }
  var lastFocus = null;
  function openPanel(tab, fromWelcome) {
    tabNow = tab; overlayFromWelcome = !!fromWelcome; lastFocus = document.activeElement;
    modal.querySelector('.dc-note').textContent = '';
    if (locked()) unlock();
    renderPanel(); modal.classList.add('is-on'); panelBody.scrollTop = 0; releaseKeys(); setTip('');
    setTimeout(function () { var c = modal.querySelector('[data-close]'); if (c) c.focus(); }, 30);
  }
  function closePanel() {
    modal.classList.remove('is-on');
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
  }
  function closeWelcome() {
    if (!dbg()) return;
    welcome.classList.add('is-off'); started = true; releaseKeys();
    document.documentElement.classList.remove('dc-welcoming');
    setTimeout(function () { welcome.style.display = 'none'; }, 460);
  }

  // ---------------------------------------------------------------- language
  function applyText(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-t]'), function (el) { el.textContent = t(el.getAttribute('data-t')); });
    Array.prototype.forEach.call(root.querySelectorAll('[data-th]'), function (el) { el.innerHTML = t(el.getAttribute('data-th')); });
  }
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'ko'; saved.lang = lang; save();
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll('.dc-lang button'), function (b) { b.classList.toggle('on', b.getAttribute('data-l') === lang); b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang); });
    [welcome, modal, tip].forEach(function (r) { if (r) applyText(r); });
    var sb = welcome && welcome.querySelector('.dc-primary'); if (sb) sb.textContent = dbg() ? t('start') : t('loading');
    if (tip) tip.querySelector('.dc-skip').textContent = t('t_skip');
    if (modal && modal.classList.contains('is-on')) renderPanel();
    cityLabels(); refreshBar(true); tipShown = '';
  }
  // the city's own top-right panel, in the chosen language
  function cityLabels() {
    var d = dbg(), set = function (id, k) { var e = document.getElementById(id); if (e) e.textContent = t(k); };
    set('bWalk', 'pn_walk'); set('bOrbit', 'pn_over'); set('bNew', 'pn_new'); set('bTop', 'pn_top');
    set('bView', d && d.xray && d.xray() ? 'pn_xray' : 'pn_hidden');
    set('bOrtho', d && d.ortho && d.ortho() ? 'pn_persp' : 'pn_par');
    var fl = document.querySelector('#panel label'); if (fl && fl.firstChild && fl.firstChild.nodeType === 3) fl.firstChild.nodeValue = t('pn_floors') + ' ';
    var sp = document.getElementById('split'); if (sp) sp.title = t('pn_split');
    var bz = document.getElementById('busy'); if (bz) bz.textContent = t('building');
  }

  // ---------------------------------------------------------------- bar state
  var barState = '';
  function refreshBar(force) {
    var d = dbg(); if (!d || !bar) return;
    var m = d.mode(), fly = !!(d.player && d.player.fly), inside = !!(d.coverKey && d.coverKey());
    var s = m + fly + inside + lang + locked();
    if (s === barState && !force) return; barState = s;
    function lab(id, label, tt, key) {
      var b = bar.querySelector('[data-b=' + id + ']'); if (!b) return b;
      b.querySelector('.dc-lb').textContent = label;
      b.querySelector('.dc-tt').innerHTML = tt + (key ? ' <kbd>' + key + '</kbd>' : '');
      b.setAttribute('aria-label', tt + (key ? ' (' + key + ')' : ''));
      return b;
    }
    lab('plaza', t('m_plaza'), t('m_plaza_t'), 'R');
    lab('over', t('m_over'), t('m_over_t'), 'O');
    lab('new', t('m_new'), t('m_new_t'), 'N');
    lab('help', t('m_help'), t('m_help_t'), 'H');
  }

  // ---------------------------------------------------------------- new city with a progress box
  function newCity() {
    var b = document.getElementById('bNew'); if (!b || !b.onclick) return;
    withBusy(t('newcity'), function () { b.onclick(); });
  }

  // ---------------------------------------------------------------- tutorial
  function setTip(key) {
    if (key === tipKey && key === tipShown) return;
    tipKey = key;
    if (!key) { tip.classList.remove('is-on'); tipShown = ''; return; }
    if (tipShown && tipShown !== key) { tip.classList.remove('is-on'); tipShown = ''; setTimeout(function () { if (tipKey === key) showTip(key); }, 260); return; }
    showTip(key);
  }
  function tipText(key) {
    var d = dbg();
    if (key === 'inside') return t(d && d.mode() === 'walk' ? 't_inside_walk' : 't_inside_view');
    return t('t_' + key);
  }
  function showTip(key) {
    tip.querySelector('.dc-tx').innerHTML = tipText(key);
    tip.querySelector('.dc-skip').textContent = t('t_skip');
    tip.classList.toggle('is-cursor', key === 'floor');
    placeTip(key); tip.classList.add('is-on'); tipShown = key;
  }
  function placeTip(key) {
    var w = tip.offsetWidth, h = tip.offsetHeight, W = innerWidth, H = innerHeight, x, y;
    if (key === 'floor') { x = mouseX + 18; y = mouseY + 20; if (x + w > W - 8) x = mouseX - w - 14; if (y + h > H - 8) y = mouseY - h - 14; }
    else if (key === 'map') { var r = document.getElementById('map').getBoundingClientRect(); x = r.left - w - 14; y = r.top + r.height / 2 - h / 2; if (x < 8) { x = r.right - w; y = r.top - h - 10; } }
    else if (key === 'go') { var fb = bar.querySelector('[data-b=plaza]').getBoundingClientRect(); x = fb.left - 10; y = fb.top - h - 54; }
    else { var br = bar.getBoundingClientRect(); x = W / 2 - w / 2; y = br.top - h - 54; }
    x = Math.max(8, Math.min(W - w - 8, x)); y = Math.max(8, Math.min(H - h - 8, y));
    tip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
  }
  function wantTip() {
    var d = dbg(); if (!started || !d || anyOverlay()) return '';
    var m = d.mode(), fly = !!(d.player && d.player.fly), inside = !!(d.coverKey && d.coverKey());
    var ortho = d.ortho && d.ortho();
    var lk = locked();
    if (overMap && !learned.map) return 'map';
    if (m === 'walk' && !learned.fly) return 'fly';
    if (!learned.look) return 'look';
    if (!inside && !ortho && d.hovered && d.hovered() && !learned.floor) return 'floor';
    if (inside && !learned.inside) return 'inside';
    if (!inside && learned.floor && !learned.go) return 'go';
    return '';
  }
  function learn(k) { if (learned[k]) return; learned[k] = 1; saved.learned = learned; save(); if (tipKey === k) setTip(''); }

  // what counts as having done it
  var dragX = 0, dragY = 0, dragging = false, insideWas = false;
  window.addEventListener('keydown', function (e) {
    if (anyOverlay()) return;
    var d = dbg(); if (!d || !started) return;
    var inside = !!(d.coverKey && d.coverKey());
    if (inside && (e.code === 'PageUp' || e.code === 'PageDown' || e.code === 'KeyE' || e.code === 'KeyQ')) learn('inside');
    if (/^Key[WASDEQ]$/.test(e.code)) learn('fly');
    if (e.code === 'KeyR' || e.code === 'KeyO') learn('go');
  });
  window.addEventListener('pointerdown', function (e) { if (e.target && e.target.tagName === 'CANVAS' && e.target.id !== 'map' && e.target.id !== 'plan') { dragging = true; dragX = e.clientX; dragY = e.clientY; } });
  window.addEventListener('pointermove', function (e) {
    mouseX = e.clientX; mouseY = e.clientY;
    if (dragging && (e.buttons & 1) && Math.hypot(e.clientX - dragX, e.clientY - dragY) > 40 && started) learn('look');
    if (tipShown === 'floor') placeTip('floor');
  }, { passive: true });
  window.addEventListener('pointerup', function () { dragging = false; });

  // ---------------------------------------------------------------- keys while a panel is open, ESC, H, N
  window.addEventListener('keydown', function (e) {
    if (anyOverlay()) {
      // no moving the city behind a panel; ESC closes the panel (and not the whole city)
      if (e.code === 'Escape' || e.key === 'Escape') {
        if (modal.classList.contains('is-on')) closePanel(); else if (dbg()) closeWelcome();
      } else if ((e.code === 'KeyH') && modal.classList.contains('is-on')) closePanel();
      else if ((e.code === 'Enter') && !modal.classList.contains('is-on') && document.activeElement === document.body) closeWelcome();
      e.stopImmediatePropagation();   // keys still work inside the panel (Tab, Enter, scrolling), the city just doesn't hear them
      return;
    }
    // ESC while the view is locked (or just let go) only frees the cursor: it must not close the city as well
    if ((e.code === 'Escape' || e.key === 'Escape') && (locked() || performance.now() - unlockedAt < 600)) {
      e.stopImmediatePropagation(); if (locked()) unlock(); return;
    }
    if (e.code === 'KeyH' && !e.repeat) { e.stopImmediatePropagation(); openPanel('controls', false); return; }
    if (e.code === 'KeyN') { e.stopImmediatePropagation(); if (!e.repeat) newCity(); return; }
  }, true);
  // the city's own "New city" button gets the progress box too
  window.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'bNew' && e.isTrusted) { e.stopPropagation(); e.preventDefault(); newCity(); }
  }, true);

  // ---------------------------------------------------------------- start
  function init() {
    try { if (window.parent && window.parent !== window) document.documentElement.classList.add('dc-embedded'); } catch (e) {}
    var old = document.getElementById('tip'); if (old) old.remove();
    buildWelcome(); buildTip(); buildBar(); buildBusy(); buildModal();
    var mapEl = document.getElementById('map');
    if (mapEl) {
      mapEl.addEventListener('pointerenter', function () { overMap = true; });
      mapEl.addEventListener('pointerleave', function () { overMap = false; });
      mapEl.addEventListener('click', function () { learn('map'); });
    }
    setLang(lang);
    // the city script finishes building right after this file: then the start button wakes up
    (function ready() {
      if (!dbg()) return setTimeout(ready, 60);
      var b = welcome.querySelector('.dc-primary'); b.disabled = false; b.textContent = t('start'); b.focus();
      cityLabels(); refreshBar(true);
    })();
    setInterval(function () {
      refreshBar();
      var d = dbg(); if (!d) return;
      var inside = !!(d.coverKey && d.coverKey());
      if (inside && !insideWas) learn('floor');
      insideWas = inside;
      var k = wantTip();
      if (k !== tipKey) setTip(k);
      else if (k && tipShown === k && k !== 'floor') { var want = tipText(k); if (tip.querySelector('.dc-tx').innerHTML !== want) tip.querySelector('.dc-tx').innerHTML = want; placeTip(k); }
    }, 160);
    addEventListener('resize', function () { if (tipShown) placeTip(tipShown); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
