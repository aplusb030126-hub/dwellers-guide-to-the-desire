/* ───────── real-time sheet: a quiet backdrop ─────────
   Instead of the typing hands, the passing streaks and the ghosted charts: soft, blurred colour fields
   in the site's mint / teal / ink, drifting very slowly behind the searches. The site-wide grain stays on top. */
(function () {
  var sec = document.getElementById('essay'); if (!sec) return;
  var stage = sec.querySelector('.statement-sticky'); if (!stage) return;
  var css =
    '.trend .tr-hands,.trend .tr-noise,.trend .tr-ghost,.trend .tr-glow,.trend .tr-nums,.trend .tr-grid,.trend .tr-term,.trend .tr-tint{display:none!important}' +
    '.tr-mesh{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#c4d4d0}' +
    '.tr-mesh i{position:absolute;display:block;border-radius:50%;filter:blur(var(--b,80px));will-change:transform;' +
      'animation:tr-mesh var(--t,32s) ease-in-out var(--dl,0s) infinite alternate}' +
    '.tr-mesh .m1{--b:90px;--t:38s;width:62vw;height:58vh;left:-12vw;top:-14vh;background:rgba(236,243,240,.95)}' +
    '.tr-mesh .m2{--b:100px;--t:44s;--dl:-12s;width:55vw;height:62vh;right:-14vw;top:-8vh;background:rgba(124,170,162,.75)}' +
    '.tr-mesh .m3{--b:110px;--t:36s;--dl:-20s;width:58vw;height:55vh;left:18vw;bottom:-22vh;background:rgba(160,190,202,.8)}' +
    '.tr-mesh .m4{--b:120px;--t:50s;--dl:-6s;width:40vw;height:46vh;left:-8vw;bottom:-10vh;background:rgba(70,104,99,.42)}' +
    '.tr-mesh .m5{--b:90px;--t:41s;--dl:-28s;width:36vw;height:40vh;right:4vw;bottom:2vh;background:rgba(222,232,214,.85)}' +
    '.tr-mesh .m6{--b:130px;--t:47s;--dl:-16s;width:34vw;height:38vh;left:38vw;top:6vh;background:rgba(98,140,150,.38)}' +
    '@keyframes tr-mesh{' +
      '0%{transform:translate(0,0) scale(1)}' +
      '33%{transform:translate(6vw,4vh) scale(1.08)}' +
      '66%{transform:translate(-4vw,7vh) scale(.94)}' +
      '100%{transform:translate(3vw,-5vh) scale(1.05)}}' +
    '.tr-mesh .m2,.tr-mesh .m5{animation-direction:alternate-reverse}' +
    '@media (prefers-reduced-motion:reduce){.tr-mesh i{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var mesh = document.createElement('div'); mesh.className = 'tr-mesh'; mesh.setAttribute('aria-hidden', 'true');
  mesh.innerHTML = '<i class="m1"></i><i class="m2"></i><i class="m3"></i><i class="m4"></i><i class="m5"></i><i class="m6"></i>';
  stage.insertBefore(mesh, stage.firstChild);
})();
