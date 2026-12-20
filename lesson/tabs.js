// 상단 제본 수업판의 하단 종이 단추
(()=>{
  if(!document.documentElement.classList.contains('th-pop'))return;
  const house=`<path fill="#87613c" d="M13 29h33v24H13z"/>
  <path fill="#efcf91" d="M14 26L30 12l17 14-2 24-30 1z"/>
  <path fill="#fff1bb" d="M14 26L30 12v38H14z"/>
  <path fill="#af583e" d="M38 9l8 1-1 12-7-2z"/>
  <path fill="#f9e6c0" d="M37 7l10 1v5l-10-1z"/>
  <path fill="#8c3b28" d="M5 29L29 7l26 21-5 6-21-17L9 34z"/>
  <path fill="#da6246" d="M4 27L29 5l26 21-5 5-21-17L9 31z"/>
  <path fill="#f58b61" d="M4 27L29 5v9L9 31z"/>
  <path fill="#355167" d="M20 51V38q5-8 10 0v13z"/>
  <path fill="#518397" d="M33 32h10v10H33z"/><path stroke="#fff2bd" stroke-width="1.8" d="M38 31v12m-6-6h12"/>
  <circle fill="#ffd964" cx="27" cy="43" r="1.6"/>
  <path fill="#385f48" d="M37 52q-1-9 7-10 4-14 12-4 8 5 3 13z"/>
  <path fill="#91a856" d="M47 48q-4-14 5-16 8 2 5 14z"/><path fill="#66874b" d="M38 52q0-14 10-8 10-7 13 6z"/>`;
  const arrow=`<path fill="#25394f" d="M4 23l28 1-1-15 30 23-30 25 1-15-28-1z"/>
  <path fill="#375f79" d="M4 21l28 1-1-15 30 23-30 23 1-15-28-1z"/>
  <path fill="#5989a0" d="M4 21l28 1-1-15 30 23H4z"/>
  <path fill="#2c4a63" d="M4 30h57l-29 8-28-1z"/>
  <path fill="#7498ac" d="M4 21l28 1 29 8z"/>
  <path fill="#aac7ce" d="M31 7l30 23-25-15-4 2z"/>
  <path stroke="#aec6c8" stroke-width="1.4" d="M5 29.5l52 .5"/>`;
  const tooth=Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+' 32 32)" d="M26 15l1-11h10l2 12z"/>').join('');
  const gear=`<g fill="#31564f" transform="translate(0 2)">${tooth}<circle cx="32" cy="32" r="22"/></g>
    <g fill="#568b81">${tooth}<circle cx="32" cy="32" r="22"/></g>
    <path fill="#81aba0" d="M10 32a22 22 0 0 1 44 0L32 23z"/>
    <circle fill="#284e4d" cx="32" cy="32" r="15"/>
    <circle fill="#f9ebcc" cx="32" cy="33" r="13"/>
    <circle fill="#b06e30" cx="32" cy="33" r="9"/>
    <circle fill="#f4af43" cx="32" cy="31" r="8.5"/>
    <path fill="#ffda7c" d="M24 31a8 8 0 0 1 16 0z"/>
    <path stroke="#8b5429" stroke-width="2.4" stroke-linecap="round" d="M28 35l8-8"/>`;
  const actions=[['.home',house],['#bPrev','<g transform="translate(64 0) scale(-1 1)">'+arrow+'</g>'],['#bNext',arrow],['#bSet',gear]];
  const still=()=>document.documentElement.classList.contains('still');
  for(const [selector,drawing] of actions){
    const el=document.querySelector('#ui '+selector);
    const label=el.textContent;
    el.classList.add('paperTab');
    el.innerHTML='<i class="paperRelief" aria-hidden="true"><svg viewBox="0 0 64 64" focusable="false">'+drawing+'</svg></i><b></b>';
    el.querySelector('b').textContent=label;
    const art=el.firstChild;
    function press(){
      if(el.disabled||still()||!el.animate)return;
      for(const obj of [art,el])for(const a of obj.getAnimations())if(a.id==='popTab')a.cancel();
      const timing={duration:365,easing:'cubic-bezier(.24,.7,.34,1)',id:'popTab'};
      el.animate([{transform:'translateY(0)'},{transform:'translateY(3px) rotateX(-5deg)',offset:.16},{transform:'translateY(-.6px)',offset:.7},{transform:'none'}],timing);
      const tilt=selector==='#bPrev'?-7:selector==='#bNext'?7:selector==='#bSet'?25:-4;
      art.animate([{transform:'perspective(120px) rotateX(0)'},{transform:'perspective(120px) rotateX(-52deg) translateY(2px)',offset:.17},{transform:'perspective(120px) rotateX(16deg) translateY(-3px) rotate('+tilt+'deg)',offset:.57},{transform:'perspective(120px) rotateX(0)'}],timing);
    }
    el.addEventListener('click',press);
    if(selector==='#bNext'||selector==='#bPrev'){
      const keys=selector==='#bNext'?['ArrowRight','PageDown']:['ArrowLeft','PageUp','Backspace'];
      window.addEventListener('keydown',e=>{
        if(!e.repeat&&keys.includes(e.key)&&!e.target.closest?.('input,[role=slider],.plens,.phold,.pwin')&&!sketchLeaf.busy)press();
      });
    }
  }
})();
