// 수업 발표용 가로 화면. 표지, 원래 그림, 본편의 게임과 문제 데이터는 그대로 사용한다.
(function(C){
  C.rowSlide=(T,actions,fn,independent=false)=>{
    const slide=T.slide('kraft',fn);
    slide.classList.add('aligned');
    slide._actions=actions; slide._independent=independent;
    return slide;
  };
  function placeButton(node,fn) {
    node.tabIndex=0;node.setAttribute('role','button');
    node.addEventListener('click',ev=>{ev.stopPropagation();fn(node);});
    node.addEventListener('keydown',ev=>{
      if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ev.stopPropagation();node.click();}
    });
    return node;
  }
  const asset=file=>'<img draggable="false" alt="" src="'+DECK.img(file)+'">';
  // 작은 전시판에 같은 빵·차를 글, 그림, 소리로 제시한다.
  function illustrate(photo,kind) {
    if(!kind)return;
    const box=photo.querySelector('.img');
    box.classList.add('compareArt',kind);
    const menu={
      written:'<strong>빵</strong><strong>차</strong>',
      pictured:asset('g_card_bread.webp')+asset('g_card_tea.webp'),
      spoken:asset('pz_speaker.png')
    };
    if(menu[kind]){
      box.style.backgroundImage='none';
      box.innerHTML='<div class="menuBoard" aria-hidden="true">'+menu[kind]+'</div>';
    } else if(kind==='call'||kind==='sign'){
      box.innerHTML=kind==='sign'?asset('guide_textsign.webp'):asset('callbell.png');
    }
  }
  C.question=(T,sec,title,q,options,answer,o={})=>{
    const poll=o.poll===true, n=options.length;
    const L=C.optsXY(n), hasReason=!!o.after;
    const width=L.w, top=446, height=428;
    let feedback,base;
    const s=C.rowSlide(T,poll?['보기 열기']:['이유 보기'],h=>{
      T.head(h,sec,title,o.head);
      if(q.pt)h.stk(q.pt,{cls:'bust',x:104,y:178,w:262,h:252,alt:q.alt||'',anim:'slideL'});
      h.paper(q.text,{cls:'previewPrompt',x:412,y:196,w:1382,h:186,bg:'cream',fs:q.text.length>42?48:54,tape:'tl',vo:q.vo});
      base=poll?'손을 들거나 가리켜요. 시선으로 알려도 좋아요.':'가리키거나 숫자키 1~'+n+(n===2||n===4||n===5||n===9?'로':'으로')+' 골라요.';
      feedback=h.paper(base,{x:1000,y:66,w:830,h:98,fs:38,bg:'mint',cls:'choiceCue'});
      if(!poll)h.marker({x:L.xs[answer]-17,y:top-18,w:width+34,h:height+36,step:1,r:0,snd:'chime'});
      options.forEach((entry,i)=>{
        const [img,caption,kind]=Array.isArray(entry)?entry:[null,entry];
        const pos={x:L.xs[i],y:top,w:width,h:height,step:poll?1:0,tape:'tc',anim:'rise'};
        const card=img?h.photo(img,{...pos,contain:true,cap:caption,capfs:caption.length>11?39:45,caph:92}):h.paper(caption,{...pos,bg:'white',fs:L.fs(caption)});
        illustrate(card,kind);
        card.classList.add('numbered');card.dataset.number=String(i+1);
        if(!poll)h.pick(card,i===answer);
        else {card.classList.add('pollCard');card.setAttribute('aria-label',caption);placeButton(card,()=>{s._answered=true;DECK.say(caption);});}
      });
      if(poll)h.paper('어떤 걸 골랐나요? 그 까닭도 들어 봐요.',{x:300,y:918,w:1320,h:108,bg:'butter',fs:48,step:1});
      if(hasReason){
        if(o.result)h.stk(o.result,{x:110,y:875,w:218,h:184,step:1,alt:o.resultAlt||''});
        h.paper(o.after,{x:o.result?340:155,y:894,w:o.result?1450:1610,h:150,bg:'butter',fs:o.after.length>30?42:48,tape:'tl',step:1,anim:'pop'});
      }
    },true);
    s._retry=o.retry||'그림과 질문을 다시 살펴봐요.';
    s._feedback=ok=>{feedback.querySelector('span').textContent=ok===null?base:ok?'고른 까닭도 알려 줄래요?':s._retry;};
    return s;
  };

  // 정답이 없는 개인 선택. 교사가 다음 장으로 가기 전까지 다시 고를 수 있다.
  C.preferences=(T,sec,title,cards,prompt,o={})=>{
    const all=[],large=cards.length>3; let cue,more,second=false;
    function group(on){
      second=on;
      if(more)more.querySelector('span').textContent=on?'앞의 세 가지':'다음 세 가지';
      all.forEach((card,i)=>{card.hidden=i<cards.length&&((i>=3)!==on);});
    }
    function choose(node,words) {
      s._answered=true; s.classList.remove('idle');
      all.forEach(e=>e.setAttribute('aria-pressed',String(node===e)));
      cue.querySelector('span').textContent=words;
      DECK.say(words);DECK.sfx('pop');
    }
    function option(e,response) {
      e.classList.add('pick','personal');e.setAttribute('aria-pressed','false');
      all.push(placeButton(e,node=>choose(node,response)));
    }
    const s=C.rowSlide(T,[],h=>{
      T.head(h,sec,title);
      h.paper(prompt,{x:140,y:207,w:1640,h:130,fs:prompt.length>34?44:50,bg:'butter',tape:'tl'});
      const L=C.optsXY(Math.min(cards.length,3));
      cards.forEach(([im,t],i)=>{
        const card=h.photo(im,{x:L.xs[i%3],y:386,w:L.w,h:390,cap:t,capfs:t.length>11?39:45,caph:98,contain:true,tape:'tc',anim:'drop'});
        option(card,o.responses?.[i]||'그렇게 하고 싶구나. 알려 줘서 고마워.');
      });
      option(h.paper('다른 방법이 있어요',{x:large?145:355,y:830,w:510,h:100,fs:42,bg:'white'}),'네 방법을 보여 줘도 좋아.');
      option(h.paper('지금은 고르지 않을래요',{x:large?690:924,y:830,w:630,h:100,fs:42,bg:'white'}),'알겠어. 지금은 쉬어도 좋아.');
      if(large)more=placeButton(h.paper('다음 세 가지',{x:1360,y:830,w:415,h:100,fs:42,bg:'sky',cls:'moreChoices'}),()=>group(!second));
      cue=h.paper('',{x:210,y:951,w:1500,h:93,fs:41,bg:'mint'});
    });
    s._clearChoice=()=>{
      all.forEach(e=>e.setAttribute('aria-pressed','false'));group(false);
      cue.querySelector('span').textContent=o.cue||'마음에 드는 것을 하나 알려 주세요.';
    };
    s._clearChoice();
    return s;
  };


  C.quizFrame=(T,no,qs,url)=>{
    const s=T.slide('cork',h=>{
      const host=h.paper(null,{x:96,y:58,w:1728,h:972,cls:'missionHost',bg:'transparent'});
      host.addEventListener('click',e=>e.stopPropagation());
    });
    s._lock=true;s._mission={qs,url,lv:C.LV};s.setAttribute('aria-label','마을 게임 · '+qs.map(q=>C.Q[q][1]).join(', '));
  };
})(COMMON);