// 수업 화면 안에서 원래 퀴즈 수업판을 실행하고 장을 떠나면 그 자리에서 멈춘다.
(()=>{
 const frames=new Map();
 const sync=(slide,show)=>frames.get(slide)?.contentWindow?.postMessage({pixelSettings:true,show,mute:DECK.muted,still:DECK.still()},'*');
 window.pixelSync=()=>{for(const [s] of frames)sync(s,s===DECK.slides[DECK.idx])};
 window.runMission=s=>{
   const {qs,lv}=s._mission,host=s.querySelector('.missionHost');host.replaceChildren();
   const frame=document.createElement('iframe');frame.className='originalGame';
   frame.title='픽셀 마을 게임 · '+qs.map(i=>COMMON.Q[i][1]).join(', ');
   frame.allow='autoplay';frame.src='pixel/index.html?q='+qs[0]+'-'+qs.at(-1)+'&lv='+lv+(DECK.muted?'&quiet=1':'')+(DECK.still()?'&still=1':'');
   frames.set(s,frame);host.append(frame);
   frame.addEventListener('load',()=>sync(s,s===DECK.slides[DECK.idx]));
 };
 window.addEventListener('message',e=>{
  const s=DECK.slides[DECK.idx],data=e.data,frame=frames.get(s);
  if(!frame||e.source!==frame.contentWindow||!data?.pixelLesson||!s._mission.qs.includes(data.q))return;
  if(data.type==='ready')sync(s,true);
  if(data.type==='won'&&data.q===s._mission.qs.at(-1))s._answered=true;
  if(data.type==='advance'&&s._answered){window.focus();DECK.next()}
  if(data.type==='key'&&['m','M','PageDown','PageUp'].includes(data.key))window.dispatchEvent(new KeyboardEvent('keydown',{key:data.key}));
 });
})();
