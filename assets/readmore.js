/* ───────── "Read more": the essay draft in its own black window — one column to scroll, serif text,
   side notes and numbered figures (a nod to printed journals). Click outside / × / Esc to close. ───────── */
(function () {
  // the TDGTD line logo (same drawing as the plan detail sheet), drawn here so this window doesn't depend on that script
  var RM_LOGO = (function () {
    var G = {
      T: ['111111', '111111', '001100', '001100', '001100', '001100', '001100', '001100'],
      D: ['111110', '111111', '110011', '110011', '110011', '110011', '111111', '111110'],
      G: ['011111', '111111', '110000', '110000', '110111', '110011', '111111', '011111']
    };
    var d = '';
    'TDGTD'.split('').forEach(function (ch, li) {
      var g = G[ch], ox = li * 7, on = function (x, y) { return y >= 0 && y < 8 && x >= 0 && x < 6 && g[y][x] === '1'; };
      for (var y = 0; y < 8; y++) for (var x = 0; x < 6; x++) {
        if (!on(x, y)) continue;
        var X = ox + x;
        if (!on(x, y - 1)) d += 'M' + X + ' ' + y + 'h1';
        if (!on(x, y + 1)) d += 'M' + X + ' ' + (y + 1) + 'h1';
        if (!on(x - 1, y)) d += 'M' + X + ' ' + y + 'v1';
        if (!on(x + 1, y)) d += 'M' + (X + 1) + ' ' + y + 'v1';
      }
    });
    return '<svg viewBox="0 0 34 8" preserveAspectRatio="none" overflow="visible" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linecap="square"><path vector-effect="non-scaling-stroke" d="' + d + '"/></svg>';
  })();
  var TITLE = '욕망을 여행하는 거주자들을 위한 안내서';
  var AUTHOR = '한정우', DATE = 'Dec 7, 2026';
  var BATCH = '20261125_1600';                 // figure 1: one round of ten searches
  var EXAMPLE = '20261111_2000_003';           // the case study

  var css =
    /* same family as the About window: a black, slightly see-through window — one column you scroll down */
    '.rm{position:fixed;inset:0;z-index:2147483100;display:none;align-items:center;justify-content:center;padding:clamp(14px,4vw,56px);background:rgba(10,12,11,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    'html.rm-on .rm{display:flex}html.rm-on,html.rm-on body{overflow:hidden}' +
    'html.rm-on .cursor{z-index:2147483647!important;--ink:#e9ebea;--muted:#c9ccca}' +
    '.rm-win{position:relative;width:min(1060px,100%);height:min(90vh,980px);display:flex;flex-direction:column;background:rgba(15,17,16,.9);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);border:1px solid #2a2d2c;box-shadow:0 30px 80px -30px rgba(0,0,0,.6);color:#e9ebea;cursor:auto}' +
    '.rm-bar{flex:none;display:flex;justify-content:space-between;align-items:center;padding:12px clamp(18px,3.4vw,44px);border-bottom:1px solid rgba(233,235,234,.18);font:700 11px/1 "Inter Tight",sans-serif;letter-spacing:.12em;text-transform:uppercase}' +
    '.rm-x{font:800 11px/1 "Inter Tight",sans-serif;letter-spacing:.12em;color:#e9ebea;background:none;border:0;cursor:pointer}' +
    '.rm-body{flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:clamp(30px,6vh,64px) clamp(18px,3.4vw,44px) 80px}' +
    '.rm-body,html body .ab .ab-body{scrollbar-width:thin;scrollbar-color:#3a3d3c transparent;color-scheme:dark}' +
    '.rm-body::-webkit-scrollbar,html body .ab .ab-body::-webkit-scrollbar{width:8px;background:transparent}' +
    '.rm-body::-webkit-scrollbar-track,html body .ab .ab-body::-webkit-scrollbar-track{background:transparent}' +
    '.rm-body::-webkit-scrollbar-thumb,html body .ab .ab-body::-webkit-scrollbar-thumb{background:#3a3d3c;border-radius:4px}' +
    '.rm-body::-webkit-scrollbar-thumb:hover,html body .ab .ab-body::-webkit-scrollbar-thumb:hover{background:#555957}' +
    '.rm-body::-webkit-scrollbar-button,html body .ab .ab-body::-webkit-scrollbar-button{display:none;height:0}' +
    '.rm-doc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,640px) minmax(0,1fr);column-gap:clamp(16px,3vw,36px)}' +
    '.rm-doc > *{grid-column:2}' +
    /* title block */
    '.rm-k{font:600 11px/1 "Inter Tight",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(233,235,234,.55);margin:0 0 16px}' +
    '.rm-t{font:700 clamp(26px,3vw,40px)/1.25 "Noto Sans KR",sans-serif;letter-spacing:-.02em;margin:0 0 22px;color:#f3f4f3}' +
    '.rm-au{font:700 14px/1.3 "Inter Tight","Noto Sans KR",sans-serif;margin:0}.rm-dt{font:500 12px/1.4 "Inter Tight",sans-serif;color:rgba(233,235,234,.55);margin:4px 0 0}' +
    '.rm-rule{grid-column:1 / -1;height:1px;background:rgba(233,235,234,.16);margin:clamp(26px,5vh,46px) 0}' +
    /* header: label + date, a little more room below, and the TDGTD line logo at its bottom right */
    '.rm-hdr{position:relative;padding-bottom:clamp(28px,5vh,52px)}.rm-hdr .rm-k{margin:0 0 16px}' +
    '.rm-logo{position:absolute;right:0;bottom:0;color:rgba(233,235,234,.8);line-height:0}.rm-logo svg{display:block;width:104px;height:24px}' +
    /* body text: serif, justified; section heads in bold sans run into the paragraph */
    '.rm-h{font:700 13px/1.5 "Inter Tight","Noto Sans KR",sans-serif;letter-spacing:.01em;color:#f3f4f3}' +
    '.rm-p{font:400 15px/1.85 "Noto Sans KR",sans-serif;text-align:left;word-break:keep-all;color:#dcdfdd;margin:0 0 1em;position:relative}' +
    '.rm-p.in{text-indent:1.2em}' +
    '.rm-ol{font:400 15px/1.8 "Noto Sans KR",sans-serif;color:#dcdfdd;margin:0 0 1em;padding-left:1.3em}.rm-ol li{margin:.2em 0}' +
    'sup.rm-r{font:700 9px/0 "Inter Tight",sans-serif;vertical-align:super;margin-left:1px;color:#f3f4f3}' +
    /* side notes sit in the right margin next to their paragraph */
    '.rm-note{grid-column:3;align-self:start;font:600 10.5px/1.45 "Inter Tight","Noto Sans KR",sans-serif;color:rgba(233,235,234,.75);margin-top:.35em}' +
    '.rm-row{grid-column:1 / -1;display:grid;grid-template-columns:subgrid}.rm-row > .rm-p,.rm-row > .rm-ol{grid-column:2}' +
    /* figures: plans read as white line on black */
    '.rm-fig{margin:clamp(18px,4vh,34px) 0 clamp(26px,5vh,44px)}.rm-fig.wide{grid-column:1 / -1}' +
    '.rm-grid img,.rm-fig .rm-im img{display:block;width:100%;height:100%;object-fit:contain;filter:grayscale(1) invert(1) contrast(1.1);mix-blend-mode:screen}' +
    '.rm-cap{font:600 10.5px/1.45 "Inter Tight","Noto Sans KR",sans-serif;color:rgba(233,235,234,.7);margin-top:10px}' +
    '.rm-grid{display:grid;grid-template-columns:repeat(7,1fr);border-top:1px solid rgba(233,235,234,.14);border-left:1px solid rgba(233,235,234,.14)}' +
    '.rm-grid div{aspect-ratio:1;border-right:1px solid rgba(233,235,234,.14);border-bottom:1px solid rgba(233,235,234,.14);padding:14%}' +
    '.rm-pair{display:grid;grid-template-columns:1.4fr 1fr;gap:clamp(16px,3vw,36px);align-items:end}.rm-pair .rm-im{height:clamp(220px,34vh,380px)}' +
    '.rm-one .rm-im{height:clamp(300px,52vh,560px)}' +
    '.rm-ess{display:block;width:100%;height:auto;filter:none;mix-blend-mode:normal}.rm-g2{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(12px,2vw,24px);align-items:end}.rm-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(10px,1.6vw,18px)}' +
    '.rm-tb{width:100%;border-collapse:collapse;font:500 12px/1.45 "Noto Sans KR",sans-serif;color:#dcdfdd}' +
    '.rm-tb th{font:700 10px/1 "Inter Tight",sans-serif;letter-spacing:.1em;text-align:left;padding:0 10px 8px 0;border-bottom:1px solid rgba(233,235,234,.6);color:#f3f4f3}' +
    '.rm-tb td{padding:7px 10px 7px 0;border-bottom:1px solid rgba(233,235,234,.14);vertical-align:top}' +
    '.rm-tb td:first-child{font:700 10px/1.45 "Inter Tight",sans-serif;width:22px;color:rgba(233,235,234,.6)}.rm-tb td:last-child{color:#f3f4f3}' +
    '.rm-pipe{display:grid;grid-template-columns:repeat(4,1fr)}' +
    '.rm-pipe div{border:1px solid rgba(233,235,234,.7);border-right:0;padding:14px 12px 34px;font:700 13px/1.35 "Inter Tight","Noto Sans KR",sans-serif;color:#f3f4f3}' +
    '.rm-pipe div:last-child{border-right:1px solid rgba(233,235,234,.7)}.rm-pipe b{display:block;font:600 10px/1 "Inter Tight",sans-serif;letter-spacing:.1em;color:rgba(233,235,234,.6);margin-bottom:10px}' +
    '.rm-refs{font:500 12px/1.65 "Inter Tight","Noto Sans KR",sans-serif;color:rgba(233,235,234,.75)}' +
    '.rm-q{font:500 clamp(20px,2.2vw,28px)/1.5 "Noto Sans KR",sans-serif;letter-spacing:-.01em;color:#f3f4f3;margin:clamp(30px,6vh,60px) 0 0}' +
    '@media (max-width:860px){.rm-g2,.rm-g3{grid-template-columns:1fr}.rm-doc{grid-template-columns:minmax(0,1fr)}.rm-doc > *,.rm-row > *,.rm-note{grid-column:1}.rm-row{grid-template-columns:minmax(0,1fr)}.rm-note{margin:-.4em 0 1em}.rm-grid{grid-template-columns:repeat(4,1fr)}.rm-pair{grid-template-columns:1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plans() { return (window.__extraPlans || []).filter(function (p) { return p && p.image; }); }
  function planFor(q, title) { return plans().filter(function (p) { return p.query === q && (!title || p.title === title); })[0] || plans().filter(function (p) { return p.query === q; })[0]; }
  function P_(t, cls) { return '<p class="rm-p' + (cls ? ' ' + cls : '') + '">' + t + '</p>'; }
  function H_(t) { return '<b class="rm-h">' + t + ':</b> '; }
  function row(inner, note) { return '<div class="rm-row">' + inner + (note ? '<div class="rm-note">' + note + '</div>' : '') + '</div>'; }
  var FN = 0;
  function E(n) { return '<img class="rm-ess" loading="lazy" alt="" src="./assets/essay/' + n + '.jpg">'; }
  function fig(inner, cap, wide) { FN++; return '<figure class="rm-fig' + (wide === false ? '' : ' wide') + '">' + inner + '<p class="rm-cap">Fig. ' + FN + '. ' + cap + '</p></figure>'; }
  function img(p) { return '<img loading="lazy" alt="" src="' + esc(p && p.image) + '">'; }

  function build(proc) {
    FN = 0;
    var P = plans(), at = function (i) { return P[((i % P.length) + P.length) % P.length]; };
    var ex = proc[EXAMPLE] || {}, s1 = ex.s1 || {}, s2 = ex.s2 || {}, s3 = ex.s3 || {};
    var exPlan = planFor(s1.keyword, s3.title);
    var rows = Object.keys(proc).filter(function (k) { return k.indexOf(BATCH + '_') === 0 && proc[k].s1; }).sort().slice(0, 10)
      .map(function (k, i) { var a = proc[k].s1; return '<tr><td>' + String(i + 1).padStart(2, '0') + '</td><td>' + esc(a.keyword) + '</td><td>' + esc(a.reason) + '</td><td>' + esc(a.desire) + '</td></tr>'; }).join('');
    var bt = BATCH.slice(0, 4) + '.' + BATCH.slice(4, 6) + '.' + BATCH.slice(6, 8) + ' ' + BATCH.slice(9, 11) + ':' + BATCH.slice(11, 13);
    var et = EXAMPLE.slice(0, 4) + '.' + EXAMPLE.slice(4, 6) + '.' + EXAMPLE.slice(6, 8) + ' ' + EXAMPLE.slice(9, 11) + ':' + EXAMPLE.slice(11, 13);
    var grid = ''; for (var g = 0; g < 21; g++) grid += '<div>' + img(at(g * 17 + 5)) + '</div>';
    var scen = (Array.isArray(s2.scenario) ? s2.scenario : [s2.scenario || '']).map(function (t) { return P_(esc(window.__scenFix ? window.__scenFix(t) : t), 'in'); }).join('');
    var N1 = '1. Robin Evans, “Figures, Doors and Passages,” <i>Architectural Design</i> 48, no. 4 (1978).';
    var N2 = '2. MVRDV, <i>Pig City</i> (2001).', N3 = '3. Anthony Dunne and Fiona Raby, <i>Speculative Everything</i> (MIT Press, 2013).';
    var N4 = '4. Seth Stephens-Davidowitz, <i>Everybody Lies</i> (Dey Street Books, 2017).';
    var h = '<div class="rm-doc">';
    h += '<div class="rm-hdr"><p class="rm-k">SA—ARCHIVE 001 · ESSAY (DRAFT)</p><p class="rm-dt">' + esc(DATE) + '</p><span class="rm-logo" aria-hidden="true">' + RM_LOGO + '</span></div>';   // title and author name left out for now
    h += '<div class="rm-rule"></div>';
    h += '<p class="rm-h" style="margin:0 0 .8em">초록 (Abstract)</p>' +
      P_('우리의 프로젝트는 다음과 같은 질문에서 출발한다. 우리가 익숙하게 살아가는 공간들은 과연 당연한 것일까? 당연하지 않다면, 그 공간들을 변화시키는 것은 무엇일까?') +
      P_('우리는 그 답 중 하나를 욕망에서 찾는다. 우리의 삶은 우리가 모르는 순간들에도 욕망처럼 눈에 보이지 않는 힘과 관계로 조직되어 있으며, 그 흔적이 가장 잘 드러나는 매체 중 하나가 집의 평면이다. 본 프로젝트는 순간순간의 미시적 욕망들이 공간이 되기까지의 과정을 과장해 보여줌으로써, 이 보이지 않는 힘들을 가시화하고자 한다.', 'in') +
      P_('이를 위해 30분마다 구글 트렌드의 상위 10개 검색어를 수집하고, 각 검색어를 찾아본 사람들의 욕망을 해석한다. 이어서 그 욕망이 극단화된 가상의 주거 시나리오를 만들고, 욕망에 내재된 관계와 구조를 주거 유형과 공간 구조로 옮겨 평면을 생성한다. 이 과정은 네 개의 AI 에이전트가 차례로 수행하며, 검색어가 바뀔 때마다 새로운 평면이 만들어지고 아카이빙된다.', 'in') +
      P_('MVRDV의 Pig City와 던과 레이비의 사변적 디자인이 그러했듯, 이 평면들은 문제를 해결하는 답이 아니라 질문을 던지는 장치다. 과장된 평면들은 우리 사회에 숨어 있는 동시대의 욕망들을 드러내고, 관람자가 익숙한 공간을 낯설게 바라보며 한 시대의 욕망이 어떤 공간을 만들어 낼 수 있을지 묻게 한다.', 'in');
    h += fig(E('cloud'), '평면의 구름. 아카이브에 쌓인 평면들이 그것을 만든 욕망끼리 모여 떠 있다.');
    h += row(P_(H_('익숙한 공간, 보이지 않는 욕망') + '우리가 매일 지내는 방과 거실, 복도는 너무 익숙해서 대개 그냥 원래 그런 것으로 받아들여진다. 그러나 집의 평면은 한 시대의 사람들이 서로 어떤 관계를 맺고 싶어 했는지를 담고 있다.'));
    h += row(P_('건축 이론가 로빈 에반스는 이를 방과 문, 복도의 변화로 보여준다<sup class="rm-r">1</sup>. 16세기 이탈리아 저택은 방과 방이 문으로 곧장 이어져, 사람들은 서로의 방을 지나다니며 자연스럽게 마주쳤다. 19세기 영국 주택에서는 복도가 생기면서 방들이 서로 떨어졌고, 가족 구성원은 서로를 마주치지 않고도 각자의 방에 닿을 수 있게 되었다. 복도는 설계 기법이기 이전에, 서로에게서 거리를 두고 싶어 한 사람들의 욕망이 공간으로 굳은 결과였다.', 'in'), N1);
    h += row(P_('우리의 삶은 우리가 모르는 순간들에도 이처럼 욕망이라는 보이지 않는 힘과 관계로 조직되어 있다. 다만 공간이 바뀌는 속도는 느리고, 그 변화를 이끈 욕망은 너무 작고 익숙해서 잘 인식되지 않는다. 우리는 우리의 삶과 공간을 조금씩 바꿔 나가는 이 미시적 욕망들을 눈에 보이게 드러내고 싶었다.', 'in'));
    h += fig('<div class="rm-grid">' + grid + '</div>', '아카이브의 평면들 가운데 일부. 한 장 한 장이 30분 사이의 욕망 하나다.');
    h += row(P_(H_('과장이라는 방법') + '보이지 않는 것을 드러내기 위해 우리는 과장을 택했다. 이 방법은 사변적 건축과 디자인에서 빌려 왔다. MVRDV의 Pig City는 네덜란드의 돼지고기 소비량을 데이터로 계산하고, 그 돼지를 모두 기르는 데 필요한 땅을 극단까지 밀어붙여 돼지를 기르는 고층 건물을 제안했다<sup class="rm-r">2</sup>. 실제로 지으려는 건물이 아니라, 평소에는 보이지 않던 소비의 규모를 눈앞에 세워 보인 것이다.'), N2);
    h += row(P_('던과 레이비는 이러한 작업을 사변적 디자인이라 부르며, 디자인이 문제를 해결하는 대신 “만약 ~라면?”이라는 상황을 보여 주어 사람들이 현재를 다시 생각하게 만들 수 있다고 말한다<sup class="rm-r">3</sup>.', 'in'), N3);
    h += row(P_('우리도 같은 태도를 취한다. 우리가 만드는 평면은 살기 좋은 집을 제안하지 않는다. 작은 욕망을 현실보다 훨씬 크게 키워, 그 욕망이 공간을 어떻게 비틀 수 있는지를 보여 주는 질문의 도구다.', 'in'));
    h += fig('<div class="rm-g2">' + E('city_street') + E('city_iso') + '</div>', '평면을 층층이 쌓아 올린 가상의 도시. 거리에서 본 모습과 평행투시로 본 모습.');
    h += row(P_(H_('실시간 검색어에서 욕망으로') + '우리는 욕망을 읽어 낼 출발점으로 실시간 검색어를 택했다. 검색어는 사람들이 지금 이 순간 무엇에 마음이 움직이는지를 보여주고, 남에게는 드러내지 않는 관심이 비교적 솔직하게 남는 데이터이기 때문이다<sup class="rm-r">4</sup>.'), N4);
    h += row(P_('프로젝트는 30분마다 구글 트렌드에서 검색량 기준 상위 10개 검색어를 수집하고, 순위를 그대로 유지한 채 하나씩 해석한다. 해석은 세 단계로 이루어진다.', 'in'));
    h += row('<ol class="rm-ol"><li>검색어와 그 맥락: 관련 기사 제목들을 함께 읽어 왜 검색이 늘었는지 파악한다.</li><li>행동 방향성: 검색한 사람이 무엇을 확인하고, 어떤 대상과 어떤 관계를 맺으려 하는지를 한 문장으로 쓴다.</li><li>욕망 키워드: 그 행동 밑에 있는 근원적인 욕망을 ‘~에 대한 욕망’, ‘~하려는 욕망’의 형태로 이름 붙인다.</li></ol>');
    h += row(P_('이때 중요한 기준은 기사 속 인물이 아니라 그 소식을 검색한 사람을 읽는 것이다. 예를 들어 축구 경기 결과를 검색한 사람에게서는 경기 자체가 아니라, 다른 사람의 승리에 자신을 겹쳐 보려는 ‘자기 고양의 욕망’을 읽는다.', 'in'));
    h += fig('<div class="rm-g2">' + E('trend') + E('preview') + '</div>', '30분마다 바뀌는 검색 순위(왼쪽)와, 검색어 하나를 넣었을 때 그 뒤로 떠오르는 평면(오른쪽).');
    h += fig('<table class="rm-tb"><thead><tr><th></th><th>SEARCH</th><th>ACTION</th><th>DESIRE</th></tr></thead><tbody>' + rows + '</tbody></table>', '한 회차(' + bt + ')의 검색어 10개 → 행동 방향성 → 욕망 키워드.');
    h += row(P_(H_('욕망에서 평면으로') + '해석된 욕망은 그 욕망이 극단으로 커진 가상의 주거 시나리오가 된다. 시나리오는 모든 것을 자세히 설정하지 않는다. Pig City가 돼지와 땅의 관계만 남겨 두었듯, 우리도 욕망과 관련된 조건만 남기고 나머지는 과감히 지운다.'));
    h += row(P_('시나리오에서 평면으로 넘어갈 때 우리는 욕망의 대상을 그대로 그리지 않는다. 아이돌에 대한 욕망이라고 해서 아이돌의 방을 만들지는 않는다. 대신 그 욕망에 담긴 관계와 구조, 즉 무엇에 가까워지려 하고 무엇과 거리를 두려 하는지를 방의 크기, 순서, 연결, 위계 같은 공간의 관계로 옮긴다. 에반스가 복도에서 거리를 두려는 욕망을 읽었다면, 우리는 그 방향을 거꾸로 돌려 욕망에서 복도를 만든다.', 'in'));
    h += row(P_('모든 평면은 단층 주택을 기본으로 한다. 층을 없애면 방과 방의 관계가 평면 하나에 모두 드러나기 때문이다.', 'in'));
    h += fig('<div class="rm-g2">' + E('grammar') + E('plan_overlay') + '</div>', '욕망을 공간의 관계로 옮기는 말들(공간 문법)과, 서로 다른 욕망에서 나온 평면 서른 장을 겹친 모습.');
    h += row(P_(H_('AI 에이전트와 함께 설계한 과정') + '우리는 이 과정을 AI 에이전트와 협업하는 방식으로 설계했다. 검색어 분석, 라이프스타일 세계관, 주거 조건, 평면 생성을 맡은 네 개의 에이전트가 앞 단계의 결과를 이어받아 차례로 작업한다.'));
    h += fig('<div class="rm-pipe"><div><b>AGENT 01</b>검색어 분석</div><div><b>AGENT 02</b>라이프스타일 세계관</div><div><b>AGENT 03</b>주거 조건</div><div><b>AGENT 04</b>평면 생성</div></div>', '파이프라인 · 에이전트 4개, 30분 주기. 네 에이전트는 팀이 세운 기준 위에서 차례로 일하고, 30분마다 새 검색어로 같은 과정을 되풀이한다.', false);
    h += row(P_('각 에이전트가 무엇을 하는지는 우리가 정했다. 검색한 사람의 마음을 읽을 것, 행동과 욕망을 구분할 것, 욕망에 담긴 관계를 방의 크기와 순서, 연결로 옮길 것 같은 기준을 세우고, 데이터 수집에서 평면 생성까지의 단계를 하나의 사변적 과정으로 조직했다. AI는 이 기준 위에서 해석하고 생성하는 협업자다.', 'in'));
    h += row(P_('AI와 협업한 이유는 단지 더 빠르게 많은 평면을 만들기 위해서가 아니다. 검색어는 30분마다 바뀌고, 그 안에 담긴 욕망도 계속 달라진다. 에이전트들은 바뀌는 데이터에 맞춰 해석과 생성, 축적을 멈추지 않고 이어 가게 한다. 그 결과 욕망이 포착되는 시점과 그것이 평면으로 제시되는 시점 사이의 간격이 크게 줄어든다.', 'in'));
    h += row(P_('Pig City가 한 시점의 데이터로 하나의 시나리오를 만들었다면, 우리의 평면들은 지금 이 순간의 욕망과 거의 동시에 만들어지고 쌓인다. 같은 검색어도 회차마다 조금씩 다르게 해석되지만, 우리는 이 흔들림을 결함이 아니라 끊임없이 변하는 욕망의 모습으로 받아들인다.', 'in'));
    h += fig('<div class="rm-g2">' + E('json') + E('clock') + '</div>', '에이전트가 남긴 한 평면의 기록(왼쪽)과, 30분마다 한 칸씩 채워지는 아카이브의 시계(오른쪽).');
    h += '<div class="rm-rule"></div><p class="rm-h" style="margin:0 0 .8em">검색어 하나의 여정</p>';
    h += row(P_('<b>1. 검색어와 그 순간의 맥락.</b> ' + et + ', ‘' + esc(s1.keyword) + '’. ' + esc(s1.reason)), '실제 기록 ' + esc(EXAMPLE));
    h += row(P_('<b>2. 행동 방향성과 욕망 키워드.</b> ' + esc(s1.note) + ' — ' + esc(s1.desire)));
    h += row(P_('<b>3. 극단화된 주거 시나리오. 「' + esc(s2.title) + '」 (' + esc(s2.year) + ')</b>')) + scen;
    h += row(P_('<b>4. 공간 번역.</b> ' + esc(String(s3.concept || '')) + ' ' + esc(String(s3.order || ''))));
    h += fig('<div class="rm-one"><div class="rm-im">' + img(exPlan) + '</div></div>', '생성된 평면 \u2014 「' + esc(s3.title) + '」. 검색어 \u2018' + esc(s1.keyword) + '\u2019에서.');
    h += '<div class="rm-rule"></div>';
    h += row(P_(H_('질문을 던지는 평면') + '이렇게 만들어진 평면은 욕망을 채워 주는 해결책이 아니다. 우리 사회에 숨어 있는 욕망을 드러내는 비평적 장치다.'));
    h += row(P_('평면들은 아카이빙 사이트에 계속 쌓인다. 관람자는 검색어가 욕망이 되고, 욕망이 공간이 되는 과정을 따라가며 과장된 평면들을 마주한다. 하나하나는 한 순간의 욕망이지만, 쌓여 간 평면들은 점차 한 시대의 욕망을 보여주는 기록이 된다.', 'in'));
    h += row(P_('우리는 관람자가 이 낯선 평면들을 본 뒤 자신의 익숙한 집으로 돌아가, 그곳에도 어떤 욕망과 힘이 작용하고 있는지 묻기를 바란다. 그리고 지금 이 시대의 욕망이 앞으로 어떤 공간을 만들어 낼 수 있을지 상상해 보기를 바란다.', 'in'));
    h += fig('<div class="rm-g3">' + E('city_top') + E('cloud_side') + E('city_inside') + '</div>', '쌓여 가는 평면들 \u2014 위에서 본 도시, 옆에서 본 구름, 평면 안으로 들어간 시점.');
    h += '<p class="rm-q">지금 이 시대의 욕망은 앞으로 어떤 공간을 만들어 낼 수 있을까?</p>';
    h += '<div class="rm-rule"></div><p class="rm-h" style="margin:0 0 .6em">참고문헌</p><div class="rm-refs">' + [N1, N2, '3. Anthony Dunne and Fiona Raby, <i>Speculative Everything: Design, Fiction, and Social Dreaming</i> (MIT Press, 2013).', N4].join('<br>') + '</div>';
    return h + '</div>';
  }

  var rm = document.createElement('div'); rm.className = 'rm'; rm.setAttribute('role', 'dialog'); rm.setAttribute('aria-label', 'Read more');
  rm.innerHTML = '<div class="rm-win"><header class="rm-bar"><span>READ MORE — ESSAY (DRAFT)</span><button type="button" class="rm-x" data-cursor="CLOSE">CLOSE ×</button></header><div class="rm-body"></div></div>';
  document.body.appendChild(rm);
  var book = rm.querySelector('.rm-body'), built = false;
  function open() {
    document.documentElement.classList.add('rm-on'); book.scrollTop = 0;
    if (built) return;
    fetch('./assets/process.json').then(function (r) { return r.json(); }).catch(function () { return {}; })
      .then(function (j) { book.innerHTML = build(j || {}); built = true; });
  }
  function close() { document.documentElement.classList.remove('rm-on'); }   // straight back to the main page
  rm.addEventListener('click', function (e) { if (e.target === rm || e.target.closest('.rm-x')) close(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.documentElement.classList.contains('rm-on')) { e.stopImmediatePropagation(); close(); } }, true);
  window.__readMore = open;
})();
