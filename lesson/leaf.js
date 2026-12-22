// 한 장의 위쪽은 철심에 고정하고, 각 세로선에서 접선 방향을 적분해 늘어나지 않는 종이를 만든다.
window.sketchLeaf=(()=>{
  'use strict';
  const W=1920,H=1080, left=24,top=21,w=1872,h=1028, duration=/slowleaf/.test(location.search)?6000:880;
  const stage=document.getElementById('stage'),pi=Math.PI;
  const smooth=(a,b,x)=>{let v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)};
  let engine,active=null,failed=false;
  // 12/20 2판: 위 철심 줄은 늘 제자리. 아래부터 크게 휘어 올라오고(뒷면이 보일 만큼), 위쪽은 뒤늦게 따라 일어선다.
  const P=3400;
  const bendAt=(s,v,u)=>{const lift=Math.sin(pi*s);return pi/2*smooth(.28,1,s)+lift*(2.15+.35*(u-.5))*Math.pow(v,2.1)+.22*lift*(u-.45)*v};
  const node=(tag,cls)=>{const e=document.createElement(tag);e.className=cls;e.setAttribute('aria-hidden','true');e.inert=true;return e};
  function create(){
    const output=node('canvas','leafCanvas'), ink=node('canvas','leafInk');
    ink.width=W;ink.height=H;ink.setAttribute('content','drawable');ink.setAttribute('layoutsubtree','');
    const source=ink.getContext('2d');
    if(!source?.drawElementImage||!ink.requestPaint)return;
    output.width=W;output.height=H;
    const gl=output.getContext('webgl2',{alpha:true,antialias:true,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
    if(!gl)return;
    const prog=gl.createProgram();
    function add(type,code){
      const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(prog,shader);gl.deleteShader(shader);
    }
    add(gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec2 xy;
      layout(location=1) in vec2 tex;
      layout(location=2) in vec2 surface;
      out vec2 uv;
      out vec2 shape;
      void main(){
        uv=tex; shape=surface;
        gl_Position=vec4(xy.x/960.-1.,1.-xy.y/540.,0.,1.);
      }`);
    add(gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;
      uniform sampler2D page;
      uniform float shadow;
      uniform float lift;
      uniform float backlit;
      in vec2 uv;
      in vec2 shape;
      out vec4 color;
      void main(){
        if(shadow>0.5){
          float a=(.24*exp(-uv.y*4.3)+.11*exp(-uv.y*16.))*(1.-smoothstep(.72,1.,uv.y));
          a*=smoothstep(.0,.03,min(uv.x,1.-uv.x))*shape.x;
          color=vec4(.16,.095,.04,a);
          return;
        }
        vec2 pt=uv*vec2(1872.,1028.);
        vec2 corner=max(abs(pt-vec2(936.,514.))-vec2(927.,505.),0.);
        if(length(corner)>9.)discard;
        vec4 pigment=texture(page,(pt+vec2(24.,21.))/vec2(1920.,1080.));
        float angle=shape.x, height=shape.y;
        float facing=cos(angle);
        vec3 face=pigment.rgb;
        float low=1.-abs(facing);
        float tip=1.-smoothstep(.0,.05,abs(facing));
        if(facing<0.){
          float noise=fract(52.982*fract(dot(floor(pt),vec2(.06711056,.00583715))))-.5;
          vec3 paper=vec3(.987,.964,.909)+noise*.019;
          face=mix(paper,face,.053*backlit);
          face*=1.-.21*low+.042*sin(uv.x*3.2+height*.006);
          face+=.06*exp(-(angle-2.12)*(angle-2.12)*25.);
          face-=.084*(1.-smoothstep(1.,16.,1028.-pt.y));
          face+=.14*(1.-smoothstep(0.,2.,1028.-pt.y));
        }else{
          face*=1.-.25*low-.065*lift*uv.y;
          face+=lift*.059*exp(-(angle-.57)*(angle-.57)*12.25);
        }
        face=mix(face,vec3(.98,.94,.85),tip*.25);
        color=vec4(face,1.);
      }`);
    gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('sheet link');
    const C=48,R=96,stride=C+1,count=(R+1)*stride, points=new Float32Array((count+stride*2)*6);
    const indices=[];
    function strip(row){
      for(let i=0;i<C;i++){
        const k=row*stride+i;
        indices.push(k,k+stride,k+1,k+1,k+stride,k+stride+1);
      }
    }
    strip(R+1);
    for(let j=0;j<R;j++)strip(j);
    gl.useProgram(prog);
    const buffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,points.byteLength,gl.DYNAMIC_DRAW);
    for(let k=0;k<3;k++){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,2,gl.FLOAT,false,24,k*8)}
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
    const texture=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const light=gl.getUniformLocation(prog,'lift'),shadow=gl.getUniformLocation(prog,'shadow'),bleed=gl.getUniformLocation(prog,'backlit');
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);
    const upload=(shine=1)=>{
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ink);gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1f(bleed,shine);
    };
    function point(k,x,y,u,v,a,z){
      let j=k*6;points[j++]=x;points[j++]=y;points[j++]=u;points[j++]=v;points[j++]=a;points[j]=z;
    }
    function frame(t){
      const s=smooth(.07,.75,t), lift=Math.sin(pi*s);
      for(let i=0;i<=C;i++){
        const u=i/C;
        let y=0,z=0,peak=0,rise=0,sx=left+u*w;
        for(let j=0;j<=R;j++){
          const v=j/R;
          if(j){
            const a=bendAt(s,v-.5/R,u);
            y+=h/R*Math.cos(a);z+=h/R*Math.sin(a);
          }
          const theta=bendAt(s,v,u);
          const f=P/(P-Math.min(z,P*.6));
          const x=960+(left+u*w-960)*f, dy=Math.max(-top,y*f);
          if(dy>=peak){peak=dy;rise=z;sx=x}
          point(j*stride+i,x,top+dy,u,v,theta,z);
        }
        const density=smooth(0,80,rise)*smooth(0,85,peak)*Math.min(1,lift*3);
        point(count+i,sx,top+peak-2,u,0,density,0);
        point(count+stride+i,sx,top+peak+30+rise*.12,u,1,density,0);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,points);gl.uniform1f(light,lift);
      gl.uniform1f(shadow,1);gl.drawElements(gl.TRIANGLES,C*6,gl.UNSIGNED_SHORT,0);
      gl.uniform1f(shadow,0);gl.drawElements(gl.TRIANGLES,C*6*R,gl.UNSIGNED_SHORT,C*12);
    }
    output.addEventListener('webglcontextlost',()=>{failed=true;active?.stop()});
    stage.append(ink,output);
    upload();frame(0);
    return {source,ink,output,frame,upload};
  }

  // 로컬 file: 수업판에서도 배포한 삽화가 빠지지 않게, 종이를 그릴 때 쓸 자료만 준비한다.
  const media=new Map();
  function localURL(path,wait){
    if(!path||path.startsWith('data:')||path.startsWith('blob:'))return path;
    let key=path.split('img/').pop().split('?')[0];
    if(!media.has(key)){
      let url=path;
      if(location.protocol==='file:'){
        const data=window.paperInk?.[key];if(!data)throw Error('missing ink: '+key);
        const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(data.split(',')[1]):Uint8Array.from(atob(data.split(',')[1]),x=>x.charCodeAt(0));
        url=URL.createObjectURL(new Blob([bytes],{type:key.endsWith('.png')?'image/png':'image/webp'}));
        delete window.paperInk[key];
      }
      const img=new Image();img.src=url;
      const decoded=img.decode();decoded.catch(()=>{});
      media.set(key,{url,decoded});
    }
    const item=media.get(key);wait.push(item.decoded);return item.url;
  }
  function prepare(s,copy){
    const wait=[];
    const replaceBackground=css=>css.replace(/url\(["']?([^"')]+)["']?\)/g,(_,url)=>'url("'+localURL(url,wait)+'")');
    for(const e of s.querySelectorAll('img,[style*="url("]')){
      if(e.tagName==='IMG' && e.getAttribute('src')){
        const src=localURL(e.src,wait);if(copy)e.src=src;
      }
      for(const prop of ['background-image','--character','--standee']){
        const css=e.style.getPropertyValue(prop);
        if(!css.includes('url('))continue;
        const value=replaceBackground(css);if(copy)e.style.setProperty(prop,value);
      }
    }
    for(const [selector,name]of [['bg-cover','pop/bg_cover.webp'],['bgimg','pop/bg_night.webp'],['part2','paper/n2.png']]){
      if(!s.classList.contains(selector)&&!s.querySelector('.'+selector))continue;
      const src=localURL('img/'+name,wait);if(copy)s.style.setProperty('--'+selector,'url("'+src+'")');
    }
    return Promise.all(wait);
  }
  // 게임의 큰 배경과 인물은 앞 장에서 미리 읽어 첫 장면에 드는 비용을 줄인다.
  const decodedGames=new Map();
  function preloadGame(s){
    for(const panel of s?._plays||[]){
      const {scene,who}=panel._def;
      if(!scene||decodedGames.has(scene))continue;
      const names=['sc/'+scene+'.webp'];
      if(who)names.push('pt_'+who+'.webp','px/walk16_'+who+'.webp');
      if(scene==='n2')names.push('px/walk16_miru_hs.webp');if(scene==='n4')names.push('sc/n4_park.webp','sc/n4_plank.png');
      if(scene==='n2')names.push('pz_speaker.png','px_drum.png','fx/sound_ring_mid.png','fx/sound_ring_loud.png');
      decodedGames.set(scene,names.map(name=>{
        const im=new Image();im.decoding='async';im.src=DECK.img(name);im.decode().catch(()=>{});return im;
      }));
    }
  }
  function warm(s){
    if(!engine||failed||!s||s.querySelector('video')||(!window.paperInk&&location.protocol==='file:'))return;
    if(active)return;
    try{preloadGame(s);prepare(s,false).catch(()=>{})}catch{}
  }
  // 읽는 동안 정적인 장 한 장만 준비한다. 내용이나 단계가 달라지면 다시 그린다.
  let buffered=null,job=null,waitPrime=0;
  const readyFor=s=>engine&&!failed&&s&&!s.querySelector('video,iframe')&&(location.protocol!=='file:'||window.paperInk);
  const signature=s=>document.documentElement.className+'|'+s.dataset.phase+'|'+s.innerHTML;
  function clearJob(){
    clearTimeout(waitPrime);
    if(job)job.cancel();
  }
  function print(s,finish,fail){
    const {ink,source,upload}=engine;
    let copy,timeout;
    const task=job={cancel};
    function cancel(){
      clearTimeout(timeout);
      ink.removeEventListener('paint',paint);
      copy?.remove();
      if(job===task)job=null;
    }
    function abort(){if(job===task){cancel();fail()}}
    function paint(){
      if(job!==task)return;
      try{
        source.clearRect(0,0,W,H);source.drawElementImage(copy,0,0,W,H);
        buffered=null;
        upload(s.classList.contains('bg-cover')?.48:1);
      }catch{return abort()}
      cancel();finish();
    }
    try{
      copy=s.cloneNode(true);
      copy.classList.remove('on','leaving','returning','uncover','enter','leafHidden');
      copy.classList.add('printLeaf');copy.setAttribute('drawable','');
      copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
      const ready=prepare(copy,true);
      ink.appendChild(copy);
      timeout=setTimeout(abort,active?165:500);
      ready.then(()=>{
        if(job!==task)return;
        ink.addEventListener('paint',paint,{once:true});ink.requestPaint();
      }).catch(abort);
    }catch{abort()}
  }
  function prime(s){
    if(active)return;
    clearJob();
    if(!readyFor(s)||s._mission||s._plays||s.querySelector('canvas,input,select,textarea'))return;
    const current=()=>!active&&!failed&&s.classList.contains('on')&&!document.documentElement.classList.contains('still');
    waitPrime=setTimeout(()=>{
      if(!current())return;
      const key=signature(s);
      if(buffered?.s===s&&buffered.key===key)return;
      print(s,()=>{if(current()){buffered={s,key};engine.frame(.07)}},()=>{});
    },160);
  }
  function init(){
    if(engine||failed)return;
    try{engine=create()}catch{failed=true}
    if(!engine)return;
    if(location.protocol==='file:'){
      const pack=document.createElement('script');pack.src='paper-ink.js?v=leaf1';
      pack.onload=()=>{warm(DECK.slides[DECK.idx]);warm(DECK.slides[DECK.idx+1]);prime(DECK.slides[DECK.idx])};
      document.head.append(pack);
    }
  }
  function turn(old,next,back,release){
    clearJob();
    const moving=back?next:old;
    const leaf={};active=leaf;
    let raf=0,done=false,fold=null,animation=[];
    const live=()=>active===leaf&&!done;
    function stop(){
      if(done)return;done=true;cancelAnimationFrame(raf);clearJob();
      for(const a of animation)a.cancel();
      fold?.remove();
      if(engine)engine.output.style.visibility='hidden';
      moving.classList.remove('leafHidden','curling');
      stage.classList.remove('leafBusy');active=null;release();prime(next);
      (window.requestIdleCallback||window.setTimeout)(()=>{
        if(!active&&DECK.slides[DECK.idx]===next&&!DECK.still()){
          for(const i of [0,1,-1])warm(DECK.slides[DECK.idx+i]);
        }
      });
    }
    leaf.stop=stop;
    stage.classList.add('leafBusy');
    function fallback(){
      if(!live())return;
      clearJob();
      moving.classList.remove('leafHidden');moving.classList.add('curling');
      if(engine)engine.output.style.visibility='hidden';
      if(!moving.animate)return stop();
      // 3D 미지원(아이패드 사파리 등): 장을 가로 띠 N개로 복사해 같은 휘는 모양을 CSS 3D로 만든다.
      // 영상·게임 창이 든 장은 복사하면 다시 불러오므로 띠 없이 한 장으로만 일으킨다.
      const under=back?old:next, solid=moving.querySelector('iframe,video,canvas');
      const N=solid?1:20, band=1028/N, host=node('div','leafStrips'), strips=[];
      for(let k=0;k<N;k++){
        const sw=node('div','leafStrip');sw.style.top=(21+k*band)+'px';sw.style.height=(band+1.5)+'px';
        if(solid){sw.style.top='0px';sw.style.height='1080px'}
        const face=solid?null:moving.cloneNode(true);
        if(face){
          face.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
          face.classList.remove('on','leaving','returning','uncover','enter','leafHidden','curling');face.classList.add('leafCopy');
          face.style.top=-(21+k*band)+'px';sw.appendChild(face);
        }
        const dim=node('i','leafDim');sw.appendChild(dim);
        host.appendChild(sw);strips.push([sw,dim]);
      }
      if(!solid){stage.appendChild(host);moving.classList.add('leafHidden')}
      const cast=node('i','leafCast');under.appendChild(cast);
      fold={remove(){host.remove();cast.remove();if(solid)moving.style.transform=''}};
      let start=null;
      const step=now=>{
        if(!live())return;
        if(start==null)start=now;
        const t=Math.min(1,(now-start)/duration), q=back?1-t:t, s=q*q*(3-2*q), lift=Math.sin(pi*s);
        let y=0,z=0,low=0;
        for(let k=0;k<N;k++){
          const v0=k/N,v1=(k+1)/N,a=bendAt(s,(v0+v1)/2,.5),[sw,dim]=strips[k];
          if(solid){
            moving.style.transform='perspective('+P+'px) rotateX('+(bendAt(s,.5,.5)*180/pi).toFixed(2)+'deg)';
          }else{
            sw.style.transform='translate3d(0,'+(y-v0*1028).toFixed(2)+'px,'+z.toFixed(2)+'px) rotateX('+(a*180/pi).toFixed(2)+'deg)';
            const tone=a=>{const c=Math.cos(a),l=.8+.19*Math.min(1,-c*1.4);return c<0?'rgb('+Math.round(252*l)+','+Math.round(245*l)+','+Math.round(230*l)+')':'rgba(70,44,20,'+((1-c)*.32).toFixed(3)+')'};
            const a0=bendAt(s,v0,.5),a1=bendAt(s,v1,.5);
            dim.style.background=(Math.cos(a0)<0)===(Math.cos(a1)<0)?'linear-gradient('+tone(a0)+','+tone(a1)+')':tone(a);
          }
          y+=band*Math.cos(a);z+=band*Math.sin(a);
          low=Math.max(low,21+y*P/(P-Math.min(z,P*.6)));
        }
        cast.style.transform='translateY('+(Math.min(1080,low)-1080).toFixed(1)+'px)';cast.style.opacity=Math.min(1,lift*2.2).toFixed(3);
        if(t>=1){if(solid)moving.style.transform='';return stop()}
        raf=requestAnimationFrame(step);
      };
      raf=requestAnimationFrame(step);
      return;
    }
    if(!readyFor(moving))return fallback();
    const {output,frame}=engine;
    function run(){
      if(!live())return;
      let start,last,elapsed=0;
      function tick(now){
        if(!live())return;
        if(start==null)last=start=now;
        // 첫 게임이 그려질 때 한 프레임이 늦어져도 종이 모서리가 한꺼번에 뛰지 않게 한다.
        elapsed+=Math.min(36,Math.max(0,now-last));last=now;
        const t=Math.min(1,elapsed/duration);
        if(t>=1)return stop();
        // 모서리의 첫 움직임부터 마지막 그림자까지 중간 멈춤 없이 한 번에 넘긴다.
        frame(back? .75-.68*t : .07+.68*t);
        if(now===start){
          output.style.visibility='visible';
          moving.classList.add('leafHidden');
        }
        raf=requestAnimationFrame(tick);
      }
      raf=requestAnimationFrame(tick);
    }
    if(buffered?.s===moving&&buffered.key===signature(moving))run();
    else print(moving,run,fallback);
  }
  return {turn,init,warm,prime,stop:()=>active?.stop(),get busy(){return !!active}};
})();
