window.lessonRuntime=(G,short,seg)=>{
 const params=new URLSearchParams(location.search),lo=seg?.a||1,hi=seg?.b||2;
 const q=Math.min(hi,Math.max(lo,Number(params.get('at'))||lo)),s=short[q-1];
 const cards={
  1:['haesol','해솔','도서관으로 가는 길','지팡이로 길을 찾고 싶어. 점자블록 위에 물건이 있네.','자전거와 화분을 옆으로 옮겨요. 블록을 고른 뒤 빈칸을 눌러요.','길을 비우고 블록을 이었어요. 해솔이가 길을 찾을 때 무엇이 달라졌나요?','ui/art/tiles_bg'],
  2:['miru','미루','함께 가는 음악회','음악회에 가고 싶어. 가는 길에 큰 소리가 날 때 내 말을 들어 줘.','미루가 원하는 방법을 골라요. 도구를 누르거나 미루에게 끌어 놓아요.','미루가 고른 방법으로 음악회에 도착했어요. 내가 고를 방법은 무엇인가요?','ui/art/bell_bg'],
  6:['maru','마루 할머니','건너는 시간과 신호','나는 초록불이 더 길면 좋겠어. 다른 사람의 이야기도 들어 볼까?','초록불을 켜고 살펴봐요. 필요한 도구를 눌러 붙인 뒤 다시 켜요.','건너는 시간을 늘리고 소리로도 신호를 알려요. 우리 동네에는 무엇이 필요할까요?','scenes/pz1_road'],
  7:['daon','다온','그림으로 찾는 길','빵집에 밀가루를 가져가려고 해. 글 옆에 그림이 있으면 길을 찾기 쉬워.','그림을 고르고 표지판을 눌러요. 모두 놓으면 출발해요.','그림을 더해 수레가 빵집에 도착했어요. 글과 그림을 함께 쓰면 어떨까요?','scenes/pz1_road'],
  8:['naru','나루','나루가 이끄는 뱃길','내가 뱃길을 알려 줄게. 우리끼리 정한 손 신호를 봐 줘.','손이 가리키는 쪽을 눌러요. 손바닥을 펴면 멈춰요. 이 신호는 게임 속 약속이에요.','나루가 길을 안내했어요. 소리 외에 서로 신호를 주고받는 방법은 무엇이 있나요?','scenes/pz8_river']
 };
 const [id,name,title,line,how,result,bg]=cards[q], st=G.st=G.star.before(9,{slot:0,name:'친구'});
 st.place=s.place; st.seen=[...new Set([...(st.seen||[]),'demo_drag'])];
 G.star.maybeBegin=()=>{};G.$('#game').classList.add('cq');G.screen='map';G.$('#overlay').replaceChildren();
 const host=parent!==window,post=(type,extra={})=>{if(host)parent.postMessage({pixelLesson:true,type,q,...extra},'*')};
 function options(muted,reduce,paused){
   G.settings.volume=muted?0:.8;G.settings.reduceMotion=reduce;G.settings.reduceAuto=false;
   G.settings.tapPlace=true;G.paused=paused;G.audio.setVolume();if(paused)G.audio.pause();else if(G.audio.ready)G.audio.resume();
   document.documentElement.classList.toggle('reduce',reduce);
 }
 options(params.has('quiet'),params.has('still'),false);
 window.addEventListener('message',e=>{if(!host||e.source!==parent||!e.data?.pixelSettings)return;const d=e.data;options(d.mute,d.still,!d.show)});
 const key=e=>{if(['PageDown','PageUp','m','M'].includes(e.key)){e.preventDefault();post('key',{key:e.key})}};
 addEventListener('keydown',key,true);
 addEventListener('message',e=>{if(e.source===document.querySelector('.pzf iframe')?.contentWindow&&['PageUp','PageDown','m','M'].includes(e.data?.pedKey))post('key',{key:e.data.pedKey})});
 function next(n){const url=new URL(location.href);url.searchParams.set('at',n);location.replace(url.href)}
 function panel(mode){
   const box=document.createElement('section');box.className='pxIntro';box.style.backgroundImage='linear-gradient(#18233d44,#181b3055),url("assets/'+bg+'.webp")';
   const win=mode==='win',last=q===hi;
   box.innerHTML='<div class="pxTalk"><aside><img alt="" src="'+G.asset(G.D.portraits[id].img)+'"><strong>'+name+'</strong></aside><article><small>마을 게임　'+(q-lo+1)+' / '+(hi-lo+1)+'</small><h1>'+title+'</h1><p>'+(win?result:line)+'</p><div>'+(win?'친구와 이야기해요. 가리키거나 몸짓으로 답해도 좋아요.':how)+'</div><footer><button id="begin">'+(!win?'시작하기':last?'정리로 가기':'다음 장소')+'</button></footer></article></div>';
   document.body.append(box);
   const start=box.querySelector('#begin');
   if(win){let again=document.createElement('button');again.textContent='다시 해 보기';again.onclick=()=>next(q);start.before(again)}
   start.onclick=async()=>{
     if(win){if(!last)return next(q+1);if(host)return post('advance');return next(lo)}
     start.disabled=true;box.remove();G.audio.unlock();
     try{const solved=await s.open();if(solved){post('won');panel('win')}else next(q)}catch(err){console.error(err);panel('retry')}
   };
   if(mode==='retry')box.querySelector('p').textContent='게임을 열지 못했어요. 다시 시작하거나 아래의 다음 장을 눌러요.';
 }
 panel('start');post('ready');
};

window.pixelCards=h=>h.replace('function drag(c){let st=null;const e=c.el;',()=>"let chosen=null;\naddEventListener('keydown',ev=>{if(['PageUp','PageDown','m','M'].includes(ev.key)){ev.preventDefault();parent.postMessage({pedKey:ev.key},'*')}},true);\nfunction keyboard(e,fn){\n e.tabIndex=0;e.setAttribute('role','button');e.addEventListener('keydown',ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();if(!busy&&!fin)fn()}});\n}\nfunction select(c){\n if(busy||fin)return;\n const old=chosen;chosen=null;\n if(old)old.el.classList.remove('selected');\n const occupied=SIGNS.find(s=>s.card===c);\n if(old&&occupied&&old!==c){place(old,occupied);return}\n if(old===c){if(occupied){unplace(c);home(c);document.getElementById('go').disabled=true}return}\n chosen=c;c.el.classList.add('selected');say('그림을 놓을 표지판을 눌러요.');\n}\nfunction assign(s){\n if(busy||fin||!chosen)return;\n const c=chosen;chosen=null;c.el.classList.remove('selected');place(c,s);\n say(SIGNS.every(a=>a.card)?'출발을 눌러서 길을 확인해요.':'그림을 고르고 다음 표지판을 눌러요.');\n}\nSIGNS.forEach((s,i)=>{s.el.style.pointerEvents='auto';s.el.setAttribute('aria-label',(i+1)+'번째 표지판');keyboard(s.el,()=>assign(s));s.el.addEventListener('click',()=>assign(s))});\nconst cardStyle=document.createElement('style');\ncardStyle.textContent='.card.selected,.card:focus-visible,.sign:focus-visible{outline:8px solid #ffda35!important;outline-offset:2px;box-shadow:0 0 0 14px #1b536a!important}.card{cursor:pointer}.sign{cursor:pointer}.cur{display:none!important}body,body *{cursor:auto}';\ndocument.head.append(cardStyle);\n"+"\nfunction drag(c){let st=null;const e=c.el;keyboard(e,()=>select(c));e.setAttribute('aria-label',({left:'꺾는 화살표',right:'오른쪽 화살표',straight:'직진',bridge:'다리',back:'돌아가기'})[c.k.split('@')[0]]+' '+c.k.split('@')[1]+'도');")
.replace("const up=ev=>{if(!st)return;st=null;", "const up=ev=>{if(!st)return;const tap=Math.hypot(ev.clientX-st.x,ev.clientY-st.y)<13;e.style.left=st.l+'px';e.style.top=st.t+'px';if(!tap&&ev.type!=='pointercancel'){e.style.left=st.l+(ev.clientX-st.x)/(window.K||1)+'px';e.style.top=st.t+(ev.clientY-st.y)/(window.K||1)+'px'}st=null;if(tap||ev.type==='pointercancel'){e.classList.remove('drag');SIGNS.forEach(q=>q.el.classList.remove('hot'));if(ev.type==='pointerup')select(c);return}if(chosen)chosen.el.classList.remove('selected');chosen=null;")
.replace("else{unplace(c);home(c);}","else{unplace(c);home(c);document.getElementById('go').disabled=true;}")
.replace("if(s&&s.card&&s.card.k!==R.ok){","if(s&&(!s.card||s.card.k!==R.ok)){say('수레가 멈춘 갈림길의 방향을 다시 살펴봐요.');")
.replace("makeCards();hintPath","makeCards();say('그림을 누르고 표지판을 눌러요. 끌어서 놓아도 돼요.');hintPath")
.replace("됐다. 이제 누구나 길을 알아.","그림 표지를 따라 빵집에 도착했어!").replace("log('v:IA05_daon_04');","");
