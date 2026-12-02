// 별의 스펙트럼 수업 발표 엔진 (한 파일 html + img 폴더, 인터넷 없이 열림)
// 넘기기: 클릭·→·스페이스(다음 조각 → 다음 장), ←(앞으로), F 전체 화면, M 소리 끄기/켜기, Home 처음
// 조각마다 step 번호: 0은 장이 열릴 때, 1·2는 클릭할 때. 한 장에 클릭 두 번까지.
(function () {
  'use strict';
  const IMG = 'img/';
  const W = 1920, H = 1080;
  // ---------- 종이 결(노이즈) ----------
  const noise = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .16 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")`;
  const speck = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>${Array.from({ length: 60 }, (_, i) => `<circle cx='${(i * 73) % 180}' cy='${(i * 131) % 180}' r='${1 + (i % 3)}' fill='rgba(70,40,15,.${2 + (i % 4)})'/>`).join('')}</svg>")`;
  document.documentElement.style.setProperty('--noise', noise);
  document.documentElement.style.setProperty('--speck', speck);
  // 찢은 가장자리 다각형 (조각마다 조금씩 다르게)
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function torn(j = 1.2) {
    const p = []; const n = 22;
    for (let i = 0; i <= n; i++) p.push(`${(i / n * 100).toFixed(1)}% ${(rnd() * j * 1.6).toFixed(2)}%`);
    for (let i = 1; i <= 8; i++) p.push(`${100 - rnd() * j}% ${(i / 8 * 100).toFixed(1)}%`);
    for (let i = n; i >= 0; i--) p.push(`${(i / n * 100).toFixed(1)}% ${(100 - rnd() * j * 1.6).toFixed(2)}%`);
    for (let i = 7; i >= 1; i--) p.push(`${rnd() * j}% ${(i / 8 * 100).toFixed(1)}%`);
    return `polygon(${p.join(',')})`;
  }
  // unslop(12/1): 종이는 색종이 무지개 대신 실제 종이 몇 가지(미색·갱지·크라프트), 강조는 형광 노랑 하나
  const PAL = { cream: '#f7f2e6', butter: '#f3dc8c', pink: '#f4ede2', sky: '#eff0ea', mint: '#f1efe3', lilac: '#f3efe8', coral: '#f2e9dc', white: '#fbf9f3' };
  // 글자 색은 세 가지 역할만: 먹(본문), 연한 먹(보조), 크레파스 빨강(강조 하나). 초록은 정답 표시에만
  const COL = { ink: '#2a2925', red: '#b8432f', green: '#3c7a4e', blue: '#4a463e', purple: '#4a463e', orange: '#4a463e', teal: '#4a463e', pinkd: '#4a463e' };
  const col = c => COL[c] || PAL[c] || c;
  const V = window.DV ? '?v=' + window.DV : '';   // 판 번호: 옛 저장본(서비스워커·캐시) 대신 새 파일을 받게
  const img = n => IMG + n + V;

  // ---------- 조각 만들기 ----------
  let cur = null; // 지금 만드는 장
  function base(cls, o, tag = 'div') {
    if (o && o.cls) cls += ' ' + o.cls;
    const e = document.createElement(tag);
    e.className = 'it ' + cls;
    const st = e.style;
    st.left = o.x + 'px'; st.top = o.y + 'px';
    if (o.w != null) st.width = o.w + 'px';
    if (o.h != null) st.height = o.h + 'px';
    st.setProperty('--r', (o.r || 0) + 'deg');
    if (o.anim) st.setProperty('--anim', o.anim);
    if (o.dur) st.setProperty('--dur', o.dur + 's');
    if (o.z) st.zIndex = o.z;
    e.dataset.step = o.step || 0;
    if (o.snd) e.dataset.snd = o.snd;
    if (o.loop) e.dataset.loop = o.loop;
    if (o.nudge) e.dataset.nudge = o.nudge;
    cur.appendChild(e);
    return e;
  }
  const MIX = [['Jua', 1], ['BlackHan', .92], ['DoHyeon', 1.05], ['YeonSung', 1.05], ['Gaegu', 1.12], ['Gamja', 1.15]];
  let tapeN = 0;
  function addTape(e, where = 'tc', color = '') {
    where.split(' ').forEach(wh => {
      const t = document.createElement('div'); t.className = 'tape ' + (color || ['', 'blue', 'pink', 'mint'][tapeN++ % 4]);
      const pos = { tc: 'left:calc(50% - 75px);top:-22px;transform:rotate(-3deg)', tl: 'left:-40px;top:-6px;transform:rotate(-38deg)', tr: 'right:-40px;top:-6px;transform:rotate(38deg)', bl: 'left:-40px;bottom:-6px;transform:rotate(38deg)', br: 'right:-40px;bottom:-6px;transform:rotate(-38deg)', l: 'left:-60px;top:calc(50% - 22px);transform:rotate(-86deg)' }[wh];
      if (pos) { t.style.cssText = pos; e.appendChild(t); }
    });
  }
  const H_ = {
    // 종이 조각 + 글
    paper(text, o) {
      const e = base('paper' + (o.torn ? ' torn' : '') + (o.round ? ' round' : '') + (o.lined ? ' lined' : ''), o);
      e.style.setProperty('--pc', col(o.bg || 'cream'));
      if (o.torn) e.style.setProperty('--torn', torn(o.tj || 1.2));
      e.style.fontSize = (o.fs || 48) + 'px'; e.style.color = col(o.color || 'ink');
      if (o.ff) e.style.fontFamily = o.ff + ', Jua, sans-serif';
      if (o.pad != null) e.style.padding = o.pad + 'px';
      if (o.align) { e.style.justifyContent = o.align === 'left' ? 'flex-start' : 'center'; e.style.textAlign = o.align; }
      if (text != null) e.innerHTML = '<span>' + text + '</span>';
      if (o.tape) addTape(e, o.tape, o.tapeColor);
      if (o.vo) e.dataset.vo = o.vo;
      return e;
    },
    // 폴라로이드 사진
    photo(name, o) {
      const e = base('photo', o);
      const im = document.createElement('div'); im.className = 'img' + (o.contain ? ' contain' : '') + (o.pixel ? ' pixel' : '');
      im.style.backgroundImage = `url(${img(name)})`; e.appendChild(im);
      if (o.cap != null) { const c = document.createElement('div'); c.className = 'cap'; c.style.fontFamily = (o.capff || 'Gaegu') + ', Jua, sans-serif'; c.innerHTML = o.cap; if (o.capfs) e.style.setProperty('--capfs', o.capfs + 'px'); if (o.caph) e.style.setProperty('--caph', o.caph + 'px'); if (o.capColor) c.style.color = col(o.capColor); e.appendChild(c); }
      else e.style.paddingBottom = '16px';
      if (o.tape) addTape(e, o.tape, o.tapeColor);
      return e;
    },
    // 오려 낸 스티커 그림
    stk(name, o) {
      if (name === 'pt_lumi.webp' && !o.still) o = Object.assign({}, o, { loop: 'float' });   // 12/2 선생님: 루미는 늘 둥둥
      const e = base('', o);
      const im = document.createElement('img'); im.src = img(name); im.className = 'stk' + (o.plain ? ' plain' : '') + (o.pixel ? ' pixel' : ''); im.alt = o.alt || '';
      im.draggable = false; e.appendChild(im);
      if (o.move) im.classList.add(o.move);
      return e;
    },
    // 오린 글자 제목
    ransom(text, o) {
      const e = base('ransom', o);
      const bgs = ['#fbf9f3', '#efe6d2', '#2a2925', '#f7f2e6', '#e2d3b4', '#fbf9f3', '#f3dc8c', '#ece4d4'];
      const fgs = ['#2a2925', '#2a2925', '#f7f2e6', '#b8432f', '#2a2925', '#2a2925', '#2a2925', '#2a2925'];
      let k = Math.floor(rnd() * 8), lastF = -1;
      [...text].forEach(ch => {
        const s = document.createElement('span');
        if (ch === ' ') { s.className = 'sp'; e.appendChild(s); return; }
        k = (k + 1 + Math.floor(rnd() * 3)) % 8; s.textContent = ch;
        s.style.background = bgs[k]; s.style.color = fgs[k];
        // 글자마다 다른 글꼴(오려 붙인 느낌), 같은 글꼴이 이어지지 않게
        let f; do { f = Math.floor(rnd() * MIX.length); } while (f === lastF); lastF = f;
        s.style.fontFamily = MIX[f][0] + ', Jua, sans-serif';
        s.style.fontSize = (o.fs || 110) * MIX[f][1] * (0.9 + rnd() * 0.2) + 'px';
        const rr = (rnd() - 0.5) * 12, ty = (rnd() - 0.5) * 10;
        s.style.transform = `rotate(${rr}deg) translateY(${ty}px)`;
        // 12/1 콜라주 레퍼런스: 스톱모션처럼 글자가 제자리에서 툭툭 바뀜(CSS만, 타이머 없음)
        s.style.setProperty('--rr', rr.toFixed(1) + 'deg'); s.style.setProperty('--ty', ty.toFixed(1) + 'px'); s.style.animationDelay = (-rnd() * 0.9).toFixed(2) + 's';
        e.appendChild(s);
      });
      return e;
    },
    // 그냥 글 (종이 없이, 크레파스 느낌 그림자)
    text(t, o) {
      const e = base('', o); e.innerHTML = t;
      e.style.fontSize = (o.fs || 56) + 'px'; e.style.color = col(o.color || 'ink'); e.style.lineHeight = 1.2; e.style.textAlign = o.align || 'center';
      if (o.shadow !== false) e.style.textShadow = '0 2px 0 rgba(255,255,255,.55)';
      return e;
    },
    // 말풍선 (꼬리 방향 dir: 'bl' 'br' 'l' 'r')
    say(t, o) {
      const e = base('say', o); if (o.vo) e.dataset.vo = o.vo;
      const p = document.createElement('div'); p.className = 'paper'; p.style.setProperty('--pc', col(o.bg || 'white')); p.style.fontSize = (o.fs || 44) + 'px'; p.style.color = col(o.color || 'ink'); p.innerHTML = t; e.appendChild(p);
      const dir = o.dir || 'bl';
      const tail = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); tail.setAttribute('class', 'tail'); tail.setAttribute('viewBox', '0 0 70 60');
      tail.innerHTML = `<path d="M8 0 L60 0 L${dir.includes('l') ? 6 : 64} 58 Z" fill="${col(o.bg || 'white')}"/>`;
      const pos = { bl: 'left:60px;bottom:-50px', br: 'right:60px;bottom:-50px', l: 'left:-52px;top:calc(50% - 30px);transform:rotate(90deg)', r: 'right:-52px;top:calc(50% - 30px);transform:rotate(-90deg)' }[dir];
      tail.style.cssText = pos; e.appendChild(tail);
      return e;
    },
    // 크레파스 낙서: star, arrow, circle, under, swirl, check, spark
    doo(type, o) {
      const e = base('draw', o, 'div'); e.style.width = o.w + 'px'; e.style.height = o.h + 'px';
      const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      sv.setAttribute('class', 'doo'); sv.setAttribute('viewBox', `0 0 ${o.w} ${o.h}`); sv.setAttribute('width', o.w); sv.setAttribute('height', o.h);
      sv.style.left = '0'; sv.style.top = '0';
      const w = o.w, h = o.h, sw = o.sw || 9, c = col(o.color || 'red');
      let d = '';
      if (type === 'circle') { // 두 바퀴 겹친 손 동그라미
        const cx = w / 2, cy = h / 2, rx = w / 2 - sw, ry = h / 2 - sw; const pts = [];
        for (let i = 0; i <= 64; i++) { const a = -2.2 + i / 64 * Math.PI * 2.25; const k = 1 + (i / 64) * 0.04; pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`); }
        d = 'M' + pts.join(' L');
      } else if (type === 'under') d = `M${sw} ${h * .55} C ${w * .3} ${h * .2}, ${w * .6} ${h * .9}, ${w - sw} ${h * .4}`;
      else if (type === 'arrow') d = `M${sw} ${h * .55} C ${w * .35} ${h * .35}, ${w * .6} ${h * .7}, ${w - sw * 2} ${h * .5} M ${w - sw * 2 - h * .32} ${h * .2} L ${w - sw * 2} ${h * .5} L ${w - sw * 2 - h * .3} ${h * .82}`;
      else if (type === 'star') { const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - sw, r = R * .45, pts = []; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`); } d = 'M' + pts.join(' L'); }
      else if (type === 'spark') d = `M${w / 2} ${sw} L${w / 2} ${h * .3} M${w / 2} ${h * .7} L${w / 2} ${h - sw} M${sw} ${h / 2} L${w * .3} ${h / 2} M${w * .7} ${h / 2} L${w - sw} ${h / 2} M${w * .2} ${h * .2} L${w * .33} ${h * .33} M${w * .8} ${h * .8} L${w * .67} ${h * .67} M${w * .8} ${h * .2} L${w * .67} ${h * .33} M${w * .2} ${h * .8} L${w * .33} ${h * .67}`;
      else if (type === 'check') d = `M${sw} ${h * .55} L${w * .38} ${h - sw} L${w - sw} ${sw}`;
      else if (type === 'swirl') d = `M${sw} ${h * .6} C ${w * .2} ${sw}, ${w * .45} ${sw}, ${w * .4} ${h * .5} C ${w * .35} ${h * .9}, ${w * .7} ${h * .9}, ${w * .65} ${h * .45} C ${w * .62} ${h * .15}, ${w * .9} ${h * .15}, ${w - sw} ${h * .5}`;
      else if (type === 'line') d = `M${sw} ${h / 2} L${w - sw} ${h / 2}`;
      const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      pth.setAttribute('d', d); pth.setAttribute('stroke', c); pth.setAttribute('stroke-width', sw);
      if (o.fill) { pth.setAttribute('fill', col(o.fill)); pth.style.fill = col(o.fill); }
      sv.appendChild(pth); e.appendChild(sv);
      e.style.setProperty('--len', Math.ceil((w + h) * 3.2));
      if (o.dd) e.style.setProperty('--dd', o.dd + 's');
      e.style.setProperty('--anim', 'fade'); e.style.setProperty('--dur', '.15s');
      return e;
    },
    // 12/2 선생님: 잘 보이는 노란 종이 별을 테이프로 붙임(크게, 살짝 기울여)
    starStk(o) {
      const e = base('starstk', o); const w = o.w, hh = o.h, cx = w / 2, cy = hh / 2 + 6, R = Math.min(w, hh) / 2 - 8, r = R * .48, pts = [];
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`); }
      e.innerHTML = `<svg viewBox="0 0 ${w} ${hh}"><polygon points="${pts.join(' ')}" fill="#f6cf4a" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><polygon points="${pts.join(' ')}" fill="none" stroke="#2a2925" stroke-width="4" stroke-linejoin="round" opacity=".55"/><circle cx="${cx - R * .22}" cy="${cy - R * .2}" r="${R * .09}" fill="#fff6cf"/></svg>`;
      addTape(e, 'tc', 'mint'); return e;
    },
    // 노란 형광펜(정답 단서)
    marker(o) { const e = base('marker', o); e.style.setProperty('--anim', o.anim || 'fade'); return e; },
    num(n, o) { const e = base('num', Object.assign({ w: 86, h: 86 }, o)); e.style.background = col(o.bg || 'red'); e.textContent = n; return e; },
    // 링크 단추 (게임 열기)
    // 눌러서 맞히기: 맞으면 O, 아니면 X (장을 떠나면 지움)
    // 12/1 선생님: 굵은 O·X 대신 손으로 그린 얇은 O·X 하나만 (정답 동그라미와 같은 화풍)
    pick(e, ok, onOk) { e.classList.add('pick'); e.addEventListener('click', ev => { ev.stopPropagation(); if (e._ox) e._ox.remove(); if (ok && onOk && e._done) return;
      const W = e.offsetWidth + 80, Hh = e.offsetHeight + 80, sw = 12, m = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      m.setAttribute('class', 'ox ' + (ok ? 'o' : 'x')); m.setAttribute('viewBox', `0 0 ${W} ${Hh}`); m.setAttribute('width', W); m.setAttribute('height', Hh);
      let d;
      if (ok) { const cx = W / 2, cy = Hh / 2, rx = W / 2 - sw, ry = Hh / 2 - sw, pts = []; for (let i = 0; i <= 64; i++) { const a = -2.2 + i / 64 * Math.PI * 2.25, k = 1 + (i / 64) * 0.04; pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`); } d = 'M' + pts.join(' L'); }
      else { const s0 = Math.min(W, Hh) * 0.3, x0 = W - 40 - s0 * 0.7, y0 = 40 - s0 * 0.35; d = `M${x0} ${y0 + s0 * .04} C ${x0 + s0 * .35} ${y0 + s0 * .3}, ${x0 + s0 * .62} ${y0 + s0 * .66}, ${x0 + s0} ${y0 + s0} M ${x0 + s0 * .97} ${y0} C ${x0 + s0 * .62} ${y0 + s0 * .36}, ${x0 + s0 * .38} ${y0 + s0 * .6}, ${x0 + s0 * .02} ${y0 + s0 * .98}`; }
      const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', d); pth.setAttribute('stroke', ok ? col('green') : col('red')); pth.setAttribute('stroke-width', sw);
      m.style.setProperty('--len', Math.ceil((W + Hh) * 3.2)); m.appendChild(pth); m.style.left = (e.offsetLeft - 40) + 'px'; m.style.top = (e.offsetTop - 40) + 'px'; m.style.transform = getComputedStyle(e).transform === 'none' ? '' : getComputedStyle(e).transform; m.style.transformOrigin = `${e.offsetWidth / 2 + 40}px ${Hh / 2}px`; e.after(m); e._ox = m; sfx(ok ? 'chime' : 'no'); if (ok && onOk) { e._done = true; onOk(e); } }); return e; },
    // 영상: 그 장에 들어올 때만 불러오고 나가면 비움. 자막은 [시작 초, 끝 초, 문장]
    video(src, o) {
      const e = base('frame vbox', o); e.addEventListener('click', ev => ev.stopPropagation());
      const v = document.createElement('video'); v.dataset.src = src; v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; e.appendChild(v);
      if (o.subs) { const sb = document.createElement('div'); sb.className = 'vsub'; e.appendChild(sb); let on = -2;
        v.addEventListener('timeupdate', () => { const t = v.currentTime, i = o.subs.findIndex(x => t >= x[0] && t < x[1]); if (i === on) return; on = i; sb.textContent = i < 0 ? '' : o.subs[i][2]; sb.classList.toggle('on', i >= 0); }); }
      ['play', 'pause', 'ended'].forEach(k => v.addEventListener(k, () => setBgm()));
      return e;
    },
    // 게임 창: 그 장에 들어올 때만 불러오고 나가면 비움(메모리 쌓임 없음)
    frame(href, o) { const e = base('frame', o); const f = document.createElement('iframe'); f.dataset.src = href; f.allow = 'autoplay; fullscreen'; f.title = '게임'; e.appendChild(f); return e; },
    link(t, href, o) { const e = H_.paper(null, o); e.style.cursor = 'pointer'; const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t; a.style.cssText = 'color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;width:100%;height:100%'; e.appendChild(a); return e; },
  };

  // ---------- 장 목록과 넘기기 ----------
  const slides = [];
  const stage = document.getElementById('stage');
  function slide(bg, fn, meta = {}) {
    const s = document.createElement('section'); s.className = 'slide bg-' + (bg || 'kraft');
    stage.appendChild(s); cur = s;
    if (bg !== 'paper' && !meta.plain) scraps(slides.length);
    fn(H_); cur = null;
    s._max = Math.max(0, ...[...s.querySelectorAll('.it')].map(e => +e.dataset.step));
    s._meta = meta; slides.push(s); return s;
  }
  // 12/2 콜라주: 모서리(글이 없는 곳)에 모눈·공책·신문·물방울 종이 쪼가리. 장마다 자리를 바꿔 같은 모양이 반복되지 않게
  const SCRAP = [['grid', -40, 930, 360, 190, -6], ['note', 1640, 900, 320, 200, 5], ['news', 1700, -20, 260, 170, 8], ['dots', -30, -10, 190, 140, -10], ['grid', 1740, 300, 220, 140, 80], ['note', -20, 540, 150, 240, -4]];
  function scraps(n) {
    for (let j = 0; j < 3; j++) { const [kind, x, y, w, hh, r] = SCRAP[(n * 2 + j * 3) % SCRAP.length];
      const e = base('scrap ' + kind, { x, y, w, h: hh, r: r + ((n * 7 + j * 5) % 7) - 3 }); e.dataset.step = 0; e.style.setProperty('--torn', torn(2.5)); e.appendChild(document.createElement('i')); }
  }
  let idx = -1, step = 0;
  function reveal(s, k) {
    let snd = 0; const vq = [];
    const list = [...s.querySelectorAll(`.it[data-step="${k}"]`)];
    list.forEach((e, i) => {
      e.classList.remove('hide'); e.classList.add('show');
      e.style.setProperty('--d', (k === 0 ? 0.25 : 0) + Math.min(i * 0.09, 1.4) + 's');
      if (e.dataset.snd && snd < 2) { const d = parseFloat(e.style.getPropertyValue('--d')) || 0; const kind = e.dataset.snd; setTimeout(() => sfx(kind), d * 1000); snd++; }
      if (e.dataset.vo) vq.push(e.dataset.vo);
      if (e.dataset.loop) { const d = parseFloat(e.style.getPropertyValue('--d')) || 0; const lp = e.dataset.loop; e._lt = setTimeout(() => { e.classList.remove('show'); e.classList.add(lp); }, (d + 0.8) * 1000); }
    });
    if (vq.length) { clearTimeout(voT); voT = setTimeout(() => voice(vq), 500); }
    // 앞 조각 다시 톡 (nudge = 이 step에서 흔들 조각)
    s.querySelectorAll(`[data-nudge="${k}"]`).forEach(e => { e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge'); });
  }
  function resetSlide(s) {
    s.querySelectorAll('.it').forEach(e => { clearTimeout(e._lt); e.classList.remove('show', 'wiggle', 'bob', 'nudge'); e.classList.add('hide'); });
  }
  function go(n, from = 'next') {
    if (n < 0 || n >= slides.length) return;
    const old = slides[idx];
    if (old && old !== slides[n]) { old.classList.remove('on', 'enter'); old.classList.add('leaving'); setTimeout(() => { old.classList.remove('leaving'); resetSlide(old); }, 420); }
    if (old && old !== slides[n]) old.querySelectorAll('.cqdone').forEach(e => e.classList.remove('done'));
    if (old && old !== slides[n]) old.querySelectorAll('iframe').forEach(f => { f.src = 'about:blank'; });
    if (old && old !== slides[n]) old.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    stopVoice(); if (old && old !== slides[n]) old.querySelectorAll('.ox, .okmsg').forEach(e => e.remove());
    slides.forEach(sl => sl.querySelectorAll('.pick').forEach(p => { p._done = false; }));
    idx = n; const s = slides[idx];
    s.querySelectorAll('iframe').forEach(f => { if (f.src !== f.dataset.src) f.src = f.dataset.src; });
    s.querySelectorAll('video').forEach(v => { if (!v.getAttribute('src')) v.src = v.dataset.src + V; v.muted = muted; v.currentTime = 0; v.play().catch(() => {}); });
    resetSlide(s); s.classList.add('on', 'enter');
    step = 0; reveal(s, 0);
    if (from === 'back') { for (let k = 1; k <= s._max; k++) { step = k; reveal(s, k); } }
    document.getElementById('count').textContent = `${idx + 1} / ${slides.length}`;
    history.replaceState(null, '', '#' + (idx + 1));
    if (idx > 0) sfx('swish');
    setBgm();
  }
  // 퀴즈 수업판이 끝나면 알려 줌(parent.postMessage {cq:'done'}): 그 장의 「다 풀었어요」 종이를 켬
  window.addEventListener('message', ev => {
    if (!ev.data || ev.data.cq !== 'done' || !/github\.io$/.test(new URL(ev.origin).hostname)) return;
    const s = slides[idx]; const e = s && s.querySelector('.cqdone'); if (e) { e.classList.add('done'); sfx('chime'); }
  });
  function next() { const s = slides[idx]; if (step < s._max) { step++; reveal(s, step); } else go(idx + 1); }
  function prev() {
    const s = slides[idx];
    if (step > 0) { s.querySelectorAll(`.it[data-step="${step}"]`).forEach(e => { clearTimeout(e._lt); e.classList.remove('show', 'wiggle', 'bob'); e.classList.add('hide'); }); step--; }
    else go(idx - 1, 'back');
  }

  // ---------- 인물 목소리(말풍선) · 배경음악: 오디오 요소를 하나씩만 만들어 다시 씀 ----------
  let voT = 0; const voEl = new Audio(); voEl.preload = 'none';
  const bgm = new Audio('audio/bgm.mp3' + V); bgm.loop = true; bgm.preload = 'none'; let musicOn = true, bgmVol = 0.14;
  const setBgm = () => { const inQuiz = !!(slides[idx] && slides[idx].querySelector('iframe, video')); bgm.volume = voEl.paused ? bgmVol : bgmVol * 0.35; if (musicOn && !inQuiz) { if (bgm.paused) bgm.play().catch(() => {}); } else bgm.pause(); };
  voEl.addEventListener('play', setBgm); voEl.addEventListener('ended', setBgm); voEl.addEventListener('pause', setBgm);
  let vqNow = [];
  function voice(list) { if (muted) return; vqNow = list.slice(); playNext(); }
  function playNext() { const n = vqNow.shift(); if (!n) return; voEl.src = 'voice/' + n + '.mp3' + V; voEl.play().catch(() => {}); }
  voEl.addEventListener('ended', () => { if (vqNow.length) voT = setTimeout(playNext, 250); });
  function stopVoice() { clearTimeout(voT); vqNow = []; if (!voEl.paused) voEl.pause(); }

  // ---------- 효과음 (WebAudio로 만듦, 파일 없음) ----------
  let ac = null, muted = false;
  function sfx(kind) {
    if (muted) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const t = ac.currentTime, out = ac.createGain(); out.gain.value = 0.32; out.connect(ac.destination);
    const noiseBuf = (len) => { const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = ac.createBufferSource(); s.buffer = b; return s; };
    if (kind === 'pop' || kind === 'paper') { // 가벼운 종이 스침(툭 소리 대신)
      const n = noiseBuf(0.12), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(2600, t); f.frequency.linearRampToValueAtTime(4200, t + 0.1); f.Q.value = 0.9; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.32, t + 0.025); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12); n.connect(f).connect(g).connect(out); n.start(t);
    } else if (kind === 'chime') { // 정답 딩동
      [[880, 0], [1318.5, 0.12], [1760, 0.24]].forEach(([fq, dt]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = fq; g.gain.setValueAtTime(0, t + dt); g.gain.linearRampToValueAtTime(0.35, t + dt + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.7); o.connect(g).connect(out); o.start(t + dt); o.stop(t + dt + 0.75); });
    } else if (kind === 'swish') { // 책장 넘기는 소리: 종이를 들어 올리는 바스락 → 휙 넘어감 → 살짝 내려앉음
      const crk = noiseBuf(0.5), d2 = crk.buffer.getChannelData(0), sr = ac.sampleRate;
      for (let i = 0; i < d2.length; i++) { const x = i / sr; const env = x < 0.12 ? x / 0.12 : Math.max(0, 1 - (x - 0.12) / 0.38); d2[i] *= env * (0.55 + 0.45 * Math.abs(Math.sin(x * 90 + Math.sin(x * 23) * 3))); }
      const hp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain();
      hp.type = 'highpass'; hp.frequency.value = 700; bp.type = 'peaking'; bp.frequency.setValueAtTime(2200, t); bp.frequency.exponentialRampToValueAtTime(5200, t + 0.32); bp.gain.value = 8; g.gain.value = 0.55;
      crk.connect(hp).connect(bp).connect(g).connect(out); crk.start(t);
      const thud = noiseBuf(0.08), lp = ac.createBiquadFilter(), g2 = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = 900; g2.gain.value = 0.35; thud.connect(lp).connect(g2).connect(out); thud.start(t + 0.42);
    } else if (kind === 'no') { // 다시 생각해요(부드러운 두 음)
      [[392, 0], [330, 0.16]].forEach(([fq, dt]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = fq; g.gain.setValueAtTime(0, t + dt); g.gain.linearRampToValueAtTime(0.28, t + dt + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.4); o.connect(g).connect(out); o.start(t + dt); o.stop(t + dt + 0.45); });
    } else if (kind === 'yay') { // 칭찬
      [523.3, 659.3, 784, 1046.5].forEach((fq, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = fq; const dt = i * 0.1; g.gain.setValueAtTime(0, t + dt); g.gain.linearRampToValueAtTime(0.3, t + dt + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dt + 0.9); o.connect(g).connect(out); o.start(t + dt); o.stop(t + dt + 1); });
    }
  }

  // ---------- 낙서 떨림(정지 화면 같은 손그림 느낌): 필터 seed를 천천히 바꿈. 타이머 하나만 씀 ----------
  function boil() {
    const tb = document.getElementById('boilT'); if (!tb) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let k = 0; setInterval(() => { k = (k + 1) % 4; tb.setAttribute('seed', k * 7 + 1); }, 160);
  }

  // ---------- 화면 크기 맞추기 ----------
  function fit() { const s = Math.min(innerWidth / W, (innerHeight - 64) / H); stage.style.transform = `scale(${s})`; }

  // 12/2 선생님: 글꼴을 더 다양하게. 장 제목은 장마다 글꼴을 돌려 씀(본문은 주아체 그대로)
  const TITLE_FF = [['Jua', 1], ['DoHyeon', 1.04], ['YeonSung', 1.04], ['SingleDay', 1.0]];
  // ---------- 공통 틀 (수업 장 모양) ----------
  const T = {
    H: H_, slide, col,
    // 내용 장 머리: 구간 꼬리표 + 제목 종이
    head(h, sec, title, o = {}) {
      const [label, c] = T.SECTIONS[sec];
      const k = slides.length % TITLE_FF.length, [ff, sc] = TITLE_FF[k];
      h.paper(label, { x: 60, y: 46, w: 230, h: 84, r: -4, bg: '#2a2925', color: '#f7f2e6', fs: 38, ff: 'BlackHan', tape: 'tl', torn: true, tj: 1.5 });
      h.paper(title, { x: 320, y: 36, w: o.tw || Math.min(1520, 120 + title.length * 66), h: 108, r: o.tr ?? [0.8, -0.6, 1.1, -1][k], bg: ['white', 'white', 'cream', 'white'][k], lined: k === 2, fs: Math.round((o.tfs || 66) * sc), ff, torn: true, tj: 1.0, anim: 'slideL' });
    },
    // 구간 시작 장 (시각적 일과표)
    section(idx, title, pic, o = {}) {
      const [label, c] = T.SECTIONS[idx];
      slide('cork', h => {
        h.starStk({ x: 1600, y: 110, w: 230, h: 230, r: 14, anim: 'pop' });
        h.photo(pic, { x: 160, y: 170, w: 560, h: 640, r: -5, contain: true, tape: 'tc', snd: 'pop', anim: 'drop', pixel: pic.startsWith('acc_') });
        h.paper(label, { x: 820, y: 230, w: 300, h: 100, r: -3, bg: '#2a2925', color: '#f7f2e6', fs: 50, ff: 'BlackHan', torn: true, tape: 'tl', anim: 'pop' });
        h.ransom(title, { x: 820, y: 370, w: 1040, fs: o.fs || Math.min(112, Math.floor(1000 / title.length) - 18), anim: 'fade' });
        // 일과표: 끈에 매단 꼬리표
        const n = T.SECTIONS.length, x0 = 170, gap = (1580) / (n - 1);
        h.doo('line', { x: 120, y: 900, w: 1680, h: 20, color: '#6b4a2b', sw: 6, step: 0 });
        T.SECTIONS.forEach(([t, cc], i) => {
          const on = i === idx, done = i < idx;
          h.paper(t, { x: x0 + i * gap - 95, y: on ? 905 : 920, w: 190, h: on ? 92 : 72, r: (i % 2 ? 3 : -3), bg: on ? '#2a2925' : done ? 'cream' : '#efe6d2', color: on ? '#f7f2e6' : done ? 'ink' : '#9a8a70', fs: on ? 38 : 30, anim: 'fade', torn: true });
        });
      });
    },
    // 번호 카드 세 장
    three(h, items, o = {}) {
      const y = o.y || 300, hh = o.h || 640, step = o.step;
      items.forEach(([t, im, c, bg], i) => {
        const x = 150 + i * 560, st = o.steps ? o.steps[i] : step != null ? step : (o.each ? i + 1 : 0);
        h.paper(null, { x, y, w: 480, h: hh, r: [-2, 1.5, -1][i], bg: bg || 'cream', tape: 'tc', step: st, snd: i === 0 || o.each || o.steps ? 'pop' : undefined, anim: 'rise' });
        h.num(i + 1, { x: x - 22, y: y - 26, bg: 'ink', step: st, anim: 'pop', r: -6 });
        h.stk(im, { x: x + 50, y: y + 50, w: 380, h: hh - 220, step: st, anim: 'pop', pixel: im.startsWith('acc_') });
        h.text(t, { x: x + 10, y: y + hh - 160, w: 460, h: 140, fs: t.length > 9 ? 46 : 54, color: c, step: st, anim: 'fade' });
      });
    },
  };
  // 12/2 선생님: 정답을 누르면 「맞아요!」 + 정답을 읽어 주고, 다 읽으면 다음 장으로
  function okThen(name, text) {
    const sl = slides[idx]; if (!sl) return; const m = document.createElement('div'); m.className = 'okmsg'; m.textContent = text || '맞아요!'; sl.appendChild(m);
    const myIdx = idx; let fired = false; const go1 = () => { if (fired || idx !== myIdx) return; fired = true; clearTimeout(tm); go(idx + 1); };
    const tm = setTimeout(go1, 4200);   // 소리가 꺼져 있거나 못 읽어도 넘어감
    if (name && !muted) { stopVoice(); const onEnd = () => { voEl.removeEventListener('ended', onEnd); setTimeout(go1, 700); }; voEl.addEventListener('ended', onEnd); voEl.src = 'voice/' + name + '.mp3' + V; voEl.play().catch(() => { setTimeout(go1, 1500); }); }
    else setTimeout(go1, 1600);
  }
  window.DECK = { T, H: H_, slides, go, next, prev, sfx, okThen,
    start(sections) {
      T.SECTIONS = sections; return T;
    },
    run() {
      fit(); addEventListener('resize', fit); boil();
      stage.addEventListener('click', e => { if (e.target.closest('a')) return; next(); });
      addEventListener('keydown', e => {
        if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
        else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
        else if (e.key === 'Home') go(0, 'back');
        else if (e.key === 'End') go(slides.length - 1, 'back');
        else if (e.key === 'f' || e.key === 'F') toggleFs();
        else if (e.key === 'm' || e.key === 'M') toggleMute();
      });
      const toggleFs = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };
      const toggleMute = () => { muted = !muted; if (muted) stopVoice(); document.querySelectorAll('video').forEach(v => { v.muted = muted; }); document.getElementById('bMute').textContent = muted ? '소리 켜기' : '소리 끄기'; };
      document.getElementById('bPrev').onclick = prev; document.getElementById('bNext').onclick = next;
      document.getElementById('bFs').onclick = toggleFs; document.getElementById('bMute').onclick = toggleMute;
      const bM = document.getElementById('bMusic');
      if (bM) bM.onclick = () => { musicOn = !musicOn; bM.textContent = musicOn ? '음악 끄기' : '음악 켜기'; setBgm(); };
      const kick = () => { setBgm(); removeEventListener('pointerdown', kick, true); removeEventListener('keydown', kick, true); };
      addEventListener('pointerdown', kick, true); addEventListener('keydown', kick, true);
      const start = parseInt(location.hash.slice(1)) || 1; go(Math.min(start, slides.length) - 1);
    },
  };
})();
