// 1920 × 1080 한 장. 제목과 본문은 별도 영역을 사용한다.
window.fitSheet=function(s){
  const all=[...s.children].filter(e=>e.matches('.it:not(.vil)'));
  const move=(e,x,y,w,h)=>{for(const [k,v] of Object.entries({left:x,top:y,width:w,height:h}))if(isFinite(v))e.style[k]=Math.round(v)+'px'};
  const banner=s.querySelector('.bmark'),title=s.querySelector('.skTitle');
  for(const e of all)e.style.setProperty('--r','0deg');
  if(!title)return;
  const play=s.querySelector('.play');
  const heads=all.filter(e=>e!==title&&e!==banner&&e!==play&&e.offsetWidth&&e.offsetTop<145&&!e.matches('.doo,.scrap,.vbox,.draw,.marker,.lamp'));
  const headX=banner.offsetLeft+banner.offsetWidth+24;
  const end=play?825:heads.length?Math.min(...heads.map(e=>e.offsetLeft))-20:1818;
  if(play)s.classList.add('gamePage');
  move(title,headX,63,end-headX,98);
  const words=title.firstElementChild;
  if(words){
    words.style.whiteSpace='nowrap';
    const fs=parseFloat(title.style.fontSize);
    title.style.fontSize=Math.min(fs,Math.floor(fs*(end-headX-12)/Math.max(1,words.scrollWidth)))+'px';
  }
  for(const e of heads){
    const w=Math.min(e.offsetWidth,1848-e.offsetLeft);
    move(e,e.offsetLeft,66,w,92);
  }
  if(play||s.matches('.roundPage,.vilPage'))return;
  const body=all.filter(e=>e!==title&&e!==banner&&!heads.includes(e)&&!e.matches('.doo,.scrap,.lamp,.marker,.draw,.num,.hideAway'));
  const rect=e=>[e,e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight];
  const measured=body.filter(e=>e.offsetWidth&&e.offsetHeight).map(rect);
  if(!measured.length)return;
  const min=(a,k)=>Math.min(...a.map(r=>r[k]));
  const max=(a,k)=>Math.max(...a.map(r=>r[k]+r[k+2]));
  const left=min(measured,1),top=min(measured,2),width=max(measured,1)-left,height=max(measured,2)-top;
  const sx=Math.min(1.22,1736/width),sy=Math.min(1.18,799/height);
  const ox=960-sx*(left+width/2),oy=607-sy*(top+height/2);
  const targets=all.filter(e=>e!==title&&e!==banner&&!heads.includes(e)&&!e.matches('.scrap,.lamp'));
  const geometry=targets.map(e=>[e,parseFloat(e.style.left),parseFloat(e.style.top),parseFloat(e.style.width)||e.offsetWidth,parseFloat(e.style.height)||e.offsetHeight]);
  for(const [e,x,y,w,h] of geometry){
    if(e.matches('.doo')&&!e.classList.contains('arrow')){if(y<150||x<40||x>1800){e.style.display='none';continue}}
    move(e,x*sx+ox,y*sy+oy,w*sx,h*sy);
    if(e.matches('.vbox')){const rw=Math.min(w*sx,h*sy*16/9);move(e,960-rw/2,607-rw*9/32,rw,rw*9/16);}
  }
  for(const e of body){
    if(!e.offsetWidth)continue;
    if(e.matches('.paper,.say,.text')&&!e.matches('.gcard')) {
      const t=e.querySelector(':scope>span')||e;
      let f=parseFloat(getComputedStyle(e).fontSize);
      for(let i=0;i<15&&f>32&&(t.offsetHeight>e.offsetHeight-3||t.scrollWidth>e.offsetWidth+1||t.scrollHeight>e.offsetHeight+1);i++)e.style.fontSize=(f-=2)+'px';
    }
  }
};
