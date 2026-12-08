/* ───────── "Read more": the essay draft, laid out like a printed journal (spreads, serif text,
   side notes, monotone figures). Opens over the About window; click outside / × / Esc to close. ───────── */
(function () {
  var TITLE = '욕망을 여행하는 거주자들을 위한 안내서';
  var AUTHOR = '한정우', DATE = 'Dec 7, 2026';
  var BATCH = '20261125_1600';                 // figure 1: one round of ten searches
  var EXAMPLE = '20261111_2000_003';           // the case study

  var css =
    '.rm{position:fixed;inset:0;z-index:2147483100;display:none;background:rgba(10,12,11,.62);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);overflow-y:auto;overscroll-behavior:contain}' +
    'html.rm-on .rm{display:block}html.rm-on,html.rm-on body{overflow:hidden}' +
    'html.rm-on .cursor{z-index:2147483647!important;--ink:#e9ebea;--muted:#c9ccca}' +
    '.rm-x{position:fixed;top:14px;right:18px;z-index:2;font:800 12px/1 "Inter Tight",sans-serif;letter-spacing:.14em;color:#e9ebea;background:none;border:0;border-bottom:1px solid rgba(233,235,234,.7);padding:2px 0 5px;cursor:pointer}' +
    '.rm-book{--pw:min(46vw,600px);display:flex;flex-direction:column;align-items:center;gap:34px;padding:56px 16px 90px}' +
    '.rm-sp{display:grid;grid-template-columns:var(--pw) var(--pw);background:#f4f4f1;box-shadow:0 30px 70px -30px rgba(0,0,0,.7);cursor:auto}' +
    '.rm-pg{position:relative;height:calc(var(--pw) * 1.36);padding:calc(var(--pw) * .085) calc(var(--pw) * .085) calc(var(--pw) * .1);color:#141615;overflow:hidden;box-sizing:border-box}' +
    '.rm-pg + .rm-pg{border-left:1px solid rgba(20,22,21,.08)}' +
    '.rm-run{position:absolute;top:calc(var(--pw) * .045);left:calc(var(--pw) * .085);right:calc(var(--pw) * .085);display:flex;justify-content:space-between;font:500 10.5px/1 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.02em;color:#141615}' +
    '.rm-pg.full{padding:0}.rm-pg.full .rm-run{color:#141615;z-index:2}' +
    /* type */
    '.rm-t{font:400 clamp(26px,2.6vw,38px)/1.15 "EB Garamond","Noto Serif KR",serif;letter-spacing:-.01em;margin:calc(var(--pw) * .05) 0 0}' +
    '.rm-au{font:700 15px/1.2 "Inter Tight","Noto Sans KR",sans-serif;margin:0 0 8px}' +
    '.rm-bio{font:500 11.5px/1.5 "Inter Tight","Noto Sans KR",sans-serif;text-align:justify;word-break:keep-all;margin:0}' +
    '.rm-h{font:700 12.5px/1.4 "Inter Tight","Noto Sans KR",sans-serif;margin:0 0 .5em}' +
    '.rm-col{font:400 12.6px/1.72 "Noto Serif KR","EB Garamond",serif;text-align:justify;word-break:keep-all;hyphens:auto}' +
    '.rm-col p{margin:0 0 .85em}.rm-col p.in{text-indent:1.2em}' +
    '.rm-col ol{margin:.2em 0 .9em;padding-left:1.2em}.rm-col li{margin:.15em 0}' +
    '.rm-2{column-count:2;column-gap:calc(var(--pw) * .06)}' +
    '.rm-side{position:absolute;right:calc(var(--pw) * .03);width:calc(var(--pw) * .17);font:600 9.5px/1.38 "Inter Tight","Noto Sans KR",sans-serif;color:#141615}' +
    '.rm-wide{display:grid;grid-template-columns:1fr calc(var(--pw) * .2);gap:calc(var(--pw) * .04)}' +
    '.rm-wide .rm-side{position:static;width:auto}' +
    'sup.rm-r{font:700 8px/0 "Inter Tight",sans-serif;vertical-align:super;margin-left:1px}' +
    /* figures */
    '.rm-fig{margin:0}.rm-fig img{display:block;width:100%;height:100%;object-fit:contain;filter:grayscale(1) contrast(1.05);mix-blend-mode:multiply}' +
    '.rm-cap{font:600 9.5px/1.4 "Inter Tight","Noto Sans KR",sans-serif;margin-top:8px}' +
    '.rm-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:0;position:absolute;inset:0}' +
    '.rm-grid div{border:.5px solid rgba(20,22,21,.12);display:flex;align-items:center;justify-content:center;padding:10%}' +
    '.rm-grid img{width:100%;height:100%;object-fit:contain;filter:grayscale(1) contrast(1.1);mix-blend-mode:multiply}' +
    '.rm-tb{width:100%;border-collapse:collapse;font:500 10px/1.35 "Noto Sans KR",sans-serif}' +
    '.rm-tb th{font:700 9px/1 "Inter Tight",sans-serif;letter-spacing:.08em;text-align:left;padding:0 6px 6px 0;border-bottom:1px solid #141615}' +
    '.rm-tb td{padding:5px 6px 5px 0;border-bottom:1px solid rgba(20,22,21,.18);vertical-align:top}' +
    '.rm-tb td:first-child{font:700 9px/1.35 "Inter Tight",sans-serif;width:18px}' +
    '.rm-pipe{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:6px 0 4px}' +
    '.rm-pipe div{border:1px solid #141615;border-right:0;padding:10px 8px 26px;font:700 10px/1.3 "Inter Tight","Noto Sans KR",sans-serif;position:relative}' +
    '.rm-pipe div:last-child{border-right:1px solid #141615}' +
    '.rm-pipe div b{display:block;font:500 9px/1 "Inter Tight",sans-serif;letter-spacing:.08em;margin-bottom:8px}' +
    '.rm-big{position:absolute;inset:calc(var(--pw) * .12) calc(var(--pw) * .1) calc(var(--pw) * .16)}' +
    '.rm-n{position:absolute;bottom:calc(var(--pw) * .045);font:500 10.5px/1 "Inter Tight",sans-serif}.rm-n.l{left:calc(var(--pw) * .085)}.rm-n.r{right:calc(var(--pw) * .085)}' +
    '.rm-ring{position:absolute;left:18%;top:28%;width:64%;aspect-ratio:1;border:1px solid #141615;border-radius:50%}' +
    '.rm-ring:after{content:"";position:absolute;left:62%;top:2.2%;width:6px;height:6px;background:#141615;transform:rotate(45deg)}' +
    '.rm-q{font:400 clamp(17px,1.6vw,22px)/1.45 "Noto Serif KR",serif;letter-spacing:-.01em;word-break:keep-all}' +
    '@media (max-width:900px){.rm-book{--pw:min(92vw,560px)}.rm-sp{grid-template-columns:var(--pw)}.rm-pg + .rm-pg{border-left:0;border-top:1px solid rgba(20,22,21,.08)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (!document.querySelector('link[data-rm-fonts]')) {
    var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.setAttribute('data-rm-fonts', '1');
    lk.href = 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital@0;1&family=Noto+Serif+KR:wght@400;600&display=swap';
    document.head.appendChild(lk);
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plans() { return (window.__extraPlans || []).filter(function (p) { return p && p.image; }); }
  function planFor(q, title) { return plans().filter(function (p) { return p.query === q && (!title || p.title === title); })[0] || plans().filter(function (p) { return p.query === q; })[0]; }
  function run(l, r) { return '<div class="rm-run"><span>' + l + '</span><span>' + r + '</span></div>'; }
  function num(n, side) { return '<span class="rm-n ' + side + '">' + n + '</span>'; }
  var RUN_L = esc(AUTHOR), RUN_R = esc(TITLE);

  function build(proc) {
    var P = plans(), pick = function (i) { return P[Math.floor(i * P.length / 20 + 3) % P.length]; };
    var ex = proc[EXAMPLE] || {}, s1 = ex.s1 || {}, s2 = ex.s2 || {}, s3 = ex.s3 || {};
    var exPlan = planFor(s1.keyword, s3.title);
    var rows = Object.keys(proc).filter(function (k) { return k.indexOf(BATCH + '_') === 0 && proc[k].s1; }).sort().slice(0, 10)
      .map(function (k, i) { var a = proc[k].s1; return '<tr><td>' + String(i + 1).padStart(2, '0') + '</td><td>' + esc(a.keyword) + '</td><td>' + esc(a.reason) + '</td><td>' + esc(a.desire) + '</td></tr>'; }).join('');
    var bt = BATCH.slice(0, 4) + '.' + BATCH.slice(4, 6) + '.' + BATCH.slice(6, 8) + ' ' + BATCH.slice(9, 11) + ':' + BATCH.slice(11, 13);
    var grid = ''; for (var g = 0; g < 35; g++) { var pp = P[(g * 11 + 7) % P.length]; grid += '<div><img loading="lazy" alt="" src="' + esc(pp && pp.image) + '"></div>'; }
    var big1 = pick(6), big2 = pick(13);
    var scen = (Array.isArray(s2.scenario) ? s2.scenario : [s2.scenario || '']).map(function (t) { return '<p class="in">' + esc(t) + '</p>'; }).join('');

    var h = '';
    /* 1 — title spread */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + num(58, 'l') + '<div class="rm-ring"></div></div>' +
      '<div class="rm-pg"><h1 class="rm-t">' + esc(TITLE) + '</h1>' +
        '<div style="position:absolute;left:calc(var(--pw)*.085);right:calc(var(--pw)*.085);bottom:calc(var(--pw)*.16)">' +
        '<p class="rm-au">' + esc(AUTHOR) + '</p>' +
        '<p class="rm-bio">' + esc(DATE) + ' · 본문 초안. 「욕망을 여행하는 거주자들을 위한 안내서」는 30분마다 갱신되는 실시간 검색어에서 동시대의 미시적 욕망을 읽어 내고, 그 욕망이 극단화된 가상의 주거 시나리오와 평면으로 옮겨지는 과정을 아카이빙하는 사변적 건축 프로젝트다.</p>' +
        '</div>' + num(59, 'r') + '</div></section>';
    /* 2 — abstract */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') + '<div class="rm-col" style="margin-top:calc(var(--pw)*.06)"><p class="rm-h">초록 (Abstract)</p>' +
        '<p>우리의 프로젝트 ‘욕망을 여행하는 거주자들을 위한 안내서’는 다음과 같은 질문에서 출발한다. 우리가 익숙하게 살아가는 공간들은 과연 당연한 것일까? 당연하지 않다면, 그 공간들을 변화시키는 것은 무엇일까?</p>' +
        '<p class="in">우리는 그 답 중 하나를 욕망에서 찾는다. 우리의 삶은 우리가 모르는 순간들에도 욕망처럼 눈에 보이지 않는 힘과 관계로 조직되어 있으며, 그 흔적이 가장 잘 드러나는 매체 중 하나가 집의 평면이다. 본 프로젝트는 순간순간의 미시적 욕망들이 공간이 되기까지의 과정을 과장해 보여줌으로써, 이 보이지 않는 힘들을 가시화하고자 한다.</p>' +
        '<p class="in">이를 위해 30분마다 구글 트렌드의 상위 10개 검색어를 수집하고, 각 검색어를 찾아본 사람들의 욕망을 해석한다. 이어서 그 욕망이 극단화된 가상의 주거 시나리오를 만들고, 욕망에 내재된 관계와 구조를 주거 유형과 공간 구조로 옮겨 평면을 생성한다. 이 과정은 네 개의 AI 에이전트가 차례로 수행하며, 검색어가 바뀔 때마다 새로운 평면이 만들어지고 아카이빙된다.</p>' +
        '<p class="in">MVRDV의 Pig City와 던과 레이비의 사변적 디자인이 그러했듯, 이 평면들은 문제를 해결하는 답이 아니라 질문을 던지는 장치다. 과장된 평면들은 우리 사회에 숨어 있는 동시대의 욕망들을 드러내고, 관람자가 익숙한 공간을 낯설게 바라보며 한 시대의 욕망이 어떤 공간을 만들어 낼 수 있을지 묻게 한다.</p></div>' + num(60, 'l') + '</div>' +
      '<div class="rm-pg full">' + run('', RUN_R) + '<div class="rm-grid" style="top:calc(var(--pw)*.1)">' + grid + '</div>' + num(61, 'r') + '</div></section>';
    /* 3 — familiar space / exaggeration */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') +
        '<div class="rm-wide" style="margin-top:calc(var(--pw)*.06)"><div class="rm-col">' +
        '<p><b class="rm-h" style="display:inline">익숙한 공간, 보이지 않는 욕망:</b> 우리가 매일 지내는 방과 거실, 복도는 너무 익숙해서 대개 그냥 원래 그런 것으로 받아들여진다. 그러나 집의 평면은 한 시대의 사람들이 서로 어떤 관계를 맺고 싶어 했는지를 담고 있다.</p>' +
        '<p class="in">건축 이론가 로빈 에반스는 이를 방과 문, 복도의 변화로 보여준다<sup class="rm-r">1</sup>. 16세기 이탈리아 저택은 방과 방이 문으로 곧장 이어져, 사람들은 서로의 방을 지나다니며 자연스럽게 마주쳤다. 19세기 영국 주택에서는 복도가 생기면서 방들이 서로 떨어졌고, 가족 구성원은 서로를 마주치지 않고도 각자의 방에 닿을 수 있게 되었다. 복도는 설계 기법이기 이전에, 서로에게서 거리를 두고 싶어 한 사람들의 욕망이 공간으로 굳은 결과였다.</p>' +
        '<p class="in">우리의 삶은 우리가 모르는 순간들에도 이처럼 욕망이라는 보이지 않는 힘과 관계로 조직되어 있다. 다만 공간이 바뀌는 속도는 느리고, 그 변화를 이끈 욕망은 너무 작고 익숙해서 잘 인식되지 않는다. 우리는 우리의 삶과 공간을 조금씩 바꿔 나가는 이 미시적 욕망들을 눈에 보이게 드러내고 싶었다.</p>' +
        '</div><div class="rm-side">1. Robin Evans, “Figures, Doors and Passages,” <i>Architectural Design</i> 48, no. 4 (1978).</div></div>' + num(62, 'l') + '</div>' +
      '<div class="rm-pg">' + run('', RUN_R) +
        '<div class="rm-wide" style="margin-top:calc(var(--pw)*.06)"><div class="rm-col">' +
        '<p><b class="rm-h" style="display:inline">과장이라는 방법:</b> 보이지 않는 것을 드러내기 위해 우리는 과장을 택했다. 이 방법은 사변적 건축과 디자인에서 빌려 왔다. MVRDV의 Pig City는 네덜란드의 돼지고기 소비량을 데이터로 계산하고, 그 돼지를 모두 기르는 데 필요한 땅을 극단까지 밀어붙여 돼지를 기르는 고층 건물을 제안했다<sup class="rm-r">2</sup>. 실제로 지으려는 건물이 아니라, 평소에는 보이지 않던 소비의 규모를 눈앞에 세워 보인 것이다.</p>' +
        '<p class="in">던과 레이비는 이러한 작업을 사변적 디자인이라 부르며, 디자인이 문제를 해결하는 대신 “만약 ~라면?”이라는 상황을 보여 주어 사람들이 현재를 다시 생각하게 만들 수 있다고 말한다<sup class="rm-r">3</sup>.</p>' +
        '<p class="in">우리도 같은 태도를 취한다. 우리가 만드는 평면은 살기 좋은 집을 제안하지 않는다. 작은 욕망을 현실보다 훨씬 크게 키워, 그 욕망이 공간을 어떻게 비틀 수 있는지를 보여 주는 질문의 도구다.</p>' +
        '</div><div class="rm-side">2. MVRDV, <i>Pig City</i> (2001).<br><br>3. Anthony Dunne and Fiona Raby, <i>Speculative Everything</i> (MIT Press, 2013).</div></div>' +
        '<figure class="rm-fig" style="position:absolute;left:calc(var(--pw)*.085);right:calc(var(--pw)*.3);bottom:calc(var(--pw)*.13);height:calc(var(--pw)*.42)"><img alt="" src="' + esc(big1 && big1.image) + '"></figure>' +
        num(63, 'r') + '</div></section>';
    /* 4 — from searches to desire (figure 1: a real round of ten) */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') + '<div class="rm-col" style="margin-top:calc(var(--pw)*.06)">' +
        '<p><b class="rm-h" style="display:inline">실시간 검색어에서 욕망으로:</b> 우리는 욕망을 읽어 낼 출발점으로 실시간 검색어를 택했다. 검색어는 사람들이 지금 이 순간 무엇에 마음이 움직이는지를 보여주고, 남에게는 드러내지 않는 관심이 비교적 솔직하게 남는 데이터이기 때문이다<sup class="rm-r">4</sup>.</p>' +
        '<p class="in">프로젝트는 30분마다 구글 트렌드에서 검색량 기준 상위 10개 검색어를 수집하고, 순위를 그대로 유지한 채 하나씩 해석한다. 해석은 세 단계로 이루어진다.</p>' +
        '<ol><li>검색어와 그 맥락: 관련 기사 제목들을 함께 읽어 왜 검색이 늘었는지 파악한다.</li><li>행동 방향성: 검색한 사람이 무엇을 확인하고, 어떤 대상과 어떤 관계를 맺으려 하는지를 한 문장으로 쓴다.</li><li>욕망 키워드: 그 행동 밑에 있는 근원적인 욕망을 ‘~에 대한 욕망’, ‘~하려는 욕망’의 형태로 이름 붙인다.</li></ol>' +
        '<p class="in">이때 중요한 기준은 기사 속 인물이 아니라 그 소식을 검색한 사람을 읽는 것이다. 예를 들어 축구 경기 결과를 검색한 사람에게서는 경기 자체가 아니라, 다른 사람의 승리에 자신을 겹쳐 보려는 ‘자기 고양의 욕망’을 읽는다.</p>' +
        '</div><div class="rm-side" style="bottom:calc(var(--pw)*.14)">4. Seth Stephens-Davidowitz, <i>Everybody Lies</i> (Dey Street Books, 2017).</div>' + num(64, 'l') + '</div>' +
      '<div class="rm-pg">' + run('', RUN_R) + '<div style="margin-top:calc(var(--pw)*.06)">' +
        '<table class="rm-tb"><thead><tr><th></th><th>SEARCH</th><th>ACTION</th><th>DESIRE</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<p class="rm-cap">Fig. 1. 한 회차(' + bt + ')의 검색어 10개 → 행동 방향성 → 욕망 키워드.</p></div>' + num(65, 'r') + '</div></section>';
    /* 5 — from desire to plan, the agents */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') + '<div class="rm-col rm-2" style="margin-top:calc(var(--pw)*.06)">' +
        '<p><b class="rm-h" style="display:inline">욕망에서 평면으로:</b> 해석된 욕망은 그 욕망이 극단으로 커진 가상의 주거 시나리오가 된다. 시나리오는 모든 것을 자세히 설정하지 않는다. Pig City가 돼지와 땅의 관계만 남겨 두었듯, 우리도 욕망과 관련된 조건만 남기고 나머지는 과감히 지운다.</p>' +
        '<p class="in">시나리오에서 평면으로 넘어갈 때 우리는 욕망의 대상을 그대로 그리지 않는다. 아이돌에 대한 욕망이라고 해서 아이돌의 방을 만들지는 않는다. 대신 그 욕망에 담긴 관계와 구조, 즉 무엇에 가까워지려 하고 무엇과 거리를 두려 하는지를 방의 크기, 순서, 연결, 위계 같은 공간의 관계로 옮긴다. 에반스가 복도에서 거리를 두려는 욕망을 읽었다면, 우리는 그 방향을 거꾸로 돌려 욕망에서 복도를 만든다.</p>' +
        '<p class="in">모든 평면은 단층 주택을 기본으로 한다. 층을 없애면 방과 방의 관계가 평면 하나에 모두 드러나기 때문이다.</p>' +
        '<p><b class="rm-h" style="display:inline">AI 에이전트와 함께 설계한 과정:</b> 우리는 이 과정을 AI 에이전트와 협업하는 방식으로 설계했다. 검색어 분석, 라이프스타일 세계관, 주거 조건, 평면 생성을 맡은 네 개의 에이전트가 앞 단계의 결과를 이어받아 차례로 작업한다.</p>' +
        '<p class="in">각 에이전트가 무엇을 하는지는 우리가 정했다. 검색한 사람의 마음을 읽을 것, 행동과 욕망을 구분할 것, 욕망에 담긴 관계를 방의 크기와 순서, 연결로 옮길 것 같은 기준을 세우고, 데이터 수집에서 평면 생성까지의 단계를 하나의 사변적 과정으로 조직했다. AI는 이 기준 위에서 해석하고 생성하는 협업자다.</p>' +
        '</div>' + num(66, 'l') + '</div>' +
      '<div class="rm-pg">' + run('', RUN_R) + '<div style="margin-top:calc(var(--pw)*.06)">' +
        '<div class="rm-pipe"><div><b>AGENT 01</b>검색어 분석</div><div><b>AGENT 02</b>라이프스타일 세계관</div><div><b>AGENT 03</b>주거 조건</div><div><b>AGENT 04</b>평면 생성</div></div>' +
        '<p class="rm-cap">Fig. 2. 파이프라인 · 에이전트 4개, 30분 주기. 네 에이전트는 팀이 세운 기준 위에서 차례로 일하고, 30분마다 새 검색어로 같은 과정을 되풀이한다.</p>' +
        '<div class="rm-col" style="margin-top:calc(var(--pw)*.05)">' +
        '<p class="in">AI와 협업한 이유는 단지 더 빠르게 많은 평면을 만들기 위해서가 아니다. 검색어는 30분마다 바뀌고, 그 안에 담긴 욕망도 계속 달라진다. 에이전트들은 바뀌는 데이터에 맞춰 해석과 생성, 축적을 멈추지 않고 이어 가게 한다. 그 결과 욕망이 포착되는 시점과 그것이 평면으로 제시되는 시점 사이의 간격이 크게 줄어든다.</p>' +
        '<p class="in">Pig City가 한 시점의 데이터로 하나의 시나리오를 만들었다면, 우리의 평면들은 지금 이 순간의 욕망과 거의 동시에 만들어지고 쌓인다. 같은 검색어도 회차마다 조금씩 다르게 해석되지만, 우리는 이 흔들림을 결함이 아니라 끊임없이 변하는 욕망의 모습으로 받아들인다.</p></div></div>' +
        '<figure class="rm-fig" style="position:absolute;left:calc(var(--pw)*.3);right:calc(var(--pw)*.085);bottom:calc(var(--pw)*.13);height:calc(var(--pw)*.3)"><img alt="" src="' + esc(big2 && big2.image) + '"></figure>' +
        num(67, 'r') + '</div></section>';
    /* 6 — one search's journey (real record) */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') + '<div class="rm-col" style="margin-top:calc(var(--pw)*.06)">' +
        '<p class="rm-h">검색어 하나의 여정</p>' +
        '<p><b>1. 검색어와 그 순간의 맥락.</b> ' + EXAMPLE.slice(0, 4) + '.' + EXAMPLE.slice(4, 6) + '.' + EXAMPLE.slice(6, 8) + ' ' + EXAMPLE.slice(9, 11) + ':' + EXAMPLE.slice(11, 13) + ', ‘' + esc(s1.keyword) + '’. ' + esc(s1.reason) + '</p>' +
        '<p><b>2. 행동 방향성과 욕망 키워드.</b> ' + esc(s1.note) + ' — <b>' + esc(s1.desire) + '</b></p>' +
        '<p><b>3. 극단화된 주거 시나리오. 「' + esc(s2.title) + '」(' + esc(s2.year) + ')</b></p>' + scen +
        '<p><b>4. 공간 번역.</b> ' + esc(String(s3.concept || '')) + ' ' + esc(String(s3.order || '')) + '</p>' +
        '</div>' + num(68, 'l') + '</div>' +
      '<div class="rm-pg">' + run('', RUN_R) +
        '<figure class="rm-fig rm-big"><img alt="" src="' + esc(exPlan && exPlan.image) + '"></figure>' +
        '<p class="rm-cap" style="position:absolute;left:calc(var(--pw)*.1);bottom:calc(var(--pw)*.1)">Fig. 3. 5. 생성된 평면 — 「' + esc(s3.title) + '」. 검색어 ‘' + esc(s1.keyword) + '’에서.</p>' +
        num(69, 'r') + '</div></section>';
    /* 7 — closing */
    h += '<section class="rm-sp">' +
      '<div class="rm-pg">' + run(RUN_L, '') + '<div class="rm-col" style="margin-top:calc(var(--pw)*.06)">' +
        '<p><b class="rm-h" style="display:inline">질문을 던지는 평면:</b> 이렇게 만들어진 평면은 욕망을 채워 주는 해결책이 아니다. 우리 사회에 숨어 있는 욕망을 드러내는 비평적 장치다.</p>' +
        '<p class="in">평면들은 아카이빙 사이트에 계속 쌓인다. 관람자는 검색어가 욕망이 되고, 욕망이 공간이 되는 과정을 따라가며 과장된 평면들을 마주한다. 하나하나는 한 순간의 욕망이지만, 쌓여 간 평면들은 점차 한 시대의 욕망을 보여주는 기록이 된다.</p>' +
        '<p class="in">우리는 관람자가 이 낯선 평면들을 본 뒤 자신의 익숙한 집으로 돌아가, 그곳에도 어떤 욕망과 힘이 작용하고 있는지 묻기를 바란다. 그리고 지금 이 시대의 욕망이 앞으로 어떤 공간을 만들어 낼 수 있을지 상상해 보기를 바란다.</p>' +
        '</div><div style="position:absolute;left:calc(var(--pw)*.085);right:calc(var(--pw)*.085);bottom:calc(var(--pw)*.14)"><p class="rm-h">참고문헌</p><div class="rm-bio" style="font-weight:500">' +
        '1. Robin Evans, “Figures, Doors and Passages,” <i>Architectural Design</i> 48, no. 4 (1978).<br>2. MVRDV, <i>Pig City</i> (2001).<br>3. Anthony Dunne and Fiona Raby, <i>Speculative Everything: Design, Fiction, and Social Dreaming</i> (MIT Press, 2013).<br>4. Seth Stephens-Davidowitz, <i>Everybody Lies</i> (Dey Street Books, 2017).</div></div>' + num(70, 'l') + '</div>' +
      '<div class="rm-pg">' + run('', RUN_R) + '<p class="rm-q" style="position:absolute;left:calc(var(--pw)*.12);right:calc(var(--pw)*.12);top:40%">지금 이 시대의 욕망은<br>앞으로 어떤 공간을<br>만들어 낼 수 있을까?</p>' + num(71, 'r') + '</div></section>';
    return h;
  }

  var rm = document.createElement('div'); rm.className = 'rm'; rm.setAttribute('role', 'dialog'); rm.setAttribute('aria-label', 'Read more');
  rm.innerHTML = '<button type="button" class="rm-x" data-cursor="CLOSE">CLOSE ×</button><div class="rm-book"></div>';
  document.body.appendChild(rm);
  var book = rm.querySelector('.rm-book'), built = false;
  function open() {
    document.documentElement.classList.add('rm-on'); rm.scrollTop = 0;
    if (built) return;
    fetch('./assets/process.json').then(function (r) { return r.json(); }).catch(function () { return {}; })
      .then(function (j) { book.innerHTML = build(j || {}); built = true; });
  }
  function close() { document.documentElement.classList.remove('rm-on'); }
  rm.addEventListener('click', function (e) { if (e.target === rm || e.target === book || e.target.closest('.rm-x')) close(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.documentElement.classList.contains('rm-on')) { e.stopImmediatePropagation(); close(); } }, true);
  window.__readMore = open;
})();
