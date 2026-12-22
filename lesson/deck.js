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
  const COL = { ink: '#2a2925', red: '#b8432f', green: '#2f6a40', blue: '#4a463e', purple: '#4a463e', orange: '#4a463e', teal: '#4a463e', pinkd: '#4a463e' };
  const col = c => COL[c] || PAL[c] || c;
  const V = window.DV ? '?v=' + window.DV : '';   // 판 번호: 옛 저장본(서비스워커·캐시) 대신 새 파일을 받게
  // 12/14 선생님: PAPER 스타일 = 팝업북 입체(popup.css). ?style=collage 면 옛 콜라주. 새 종이 그림(img/pop/이름.webp)이 있으면 그것을 씀(make.py가 POPIMG 목록을 넣음)
  const TH = new URLSearchParams(location.search).get('style') === 'collage' ? 'collage' : 'pop';
  document.documentElement.classList.add('th-' + TH);
  const POP = new Set(TH === 'pop' && window.POPIMG ? window.POPIMG : []);
  const PAPER = new Set('acc_bench acc_block acc_lamp acc_sign8 acc_turnboard board_picture callbell card_hi card_look card_rest card_slow card_yes card_you g_box g_card_bread g_card_tea g_item_headphones g_lamp g_mark_loud g_sign_hello g_sign_thanks naru_answer g_place_market g_place_s2rest guide_run guide_snail guide_turnboard sc/n2 sc/n4 sc/n7 sc/n9 nuri_push px_drum pz_speaker sch_door st_grey st_party st_restbox st_scope'.split(' '));
  const img = n => {
    const key=String(n).replace(/\.\w+$/,'');
    if(PAPER.has(key))return IMG+'paper/'+key.replace('sc/','')+'.png'+V;
    if(key==='card_star')return IMG+'pop/g_star.webp'+V; const b = String(n).replace(/\.\w+$/, ''); return POP.has(b) ? IMG + 'pop/' + b + '.webp' + V : IMG + n + V; };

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
  // 12/5 선생님 가안(잡지 오린 글자): 주아체가 기본, 오린 글자에 고운바탕(신문 글자)·연성(붓글씨)을 더 섞음
  const MIX = [['Jua', 1], ['BlackHan', .92], ['GowunBatang', 1], ['DoHyeon', 1.05], ['YeonSung', 1.08]];
  // 12/3 선생님: 흐린 픽셀 아이콘은 Real-ESRGAN으로 올림(그림원본_1203/). 올린 것은 부드럽게, 나머지 acc_만 점 선명하게. 12/3 오후: 안내판·신호등·뱃길 등 8개는 픽셀랩으로 크게 다시 그려(도구/그림만들기/수업판_1203/deck_icons_pl.py) 점 선명하게
  const HQ = new Set(['bench','bridge8','button','flag','wave'].map(n => 'acc_' + n + '.png'));
  const px = n => typeof n === 'string' && n.startsWith('acc_') && !HQ.has(n);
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
      if (text != null && o.r && Math.abs(o.r) > 1) o = Object.assign({}, o, { r: Math.sign(o.r) });   // 12/3 D2: 글이 있는 종이는 1도까지만 기울임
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
      if (o.link) { e.classList.add('linkp'); e.tabIndex = 0; e.setAttribute('role', 'link'); }
      return e;
    },
    // 폴라로이드 사진
    photo(name, o) {
      const e = base('photo', o);
      if(PAPER.has(String(name).split('.')[0])) {e.classList.add('pp');o={...o,pixel:false,contain:true};}
      const im = document.createElement('div'); im.className = 'img' + (o.contain ? ' contain' : '') + ((o.pixel ?? px(name)) ? ' pixel' : '');
      im.style.backgroundImage = `url(${img(name)})`; e.appendChild(im);
      if (POP.has(String(name).replace(/\.\w+$/, ''))) { e.classList.add('pp'); if (/^pt_/.test(name)) e.classList.add('ppt'); }   // 12/14 새 종이 그림: 틀 안 배경 없이, 인물은 틀 없이 서 있게
      // 12/3 A2: 그림 뜻을 화면 읽기에 알림(캡션이 있으면 캡션, 없으면 alt, 둘 다 없으면 장식)
      const alt = o.alt || (o.cap ? String(o.cap).replace(/<[^>]+>/g, ' ').trim() : '');
      if (alt) { im.setAttribute('role', 'img'); im.setAttribute('aria-label', alt); } else im.setAttribute('aria-hidden', 'true');
      if (o.cap != null) { const c = document.createElement('div'); c.className = 'cap'; c.style.fontFamily = (o.capff || 'Jua') + ', Jua, sans-serif'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = o.cap; e.style.setProperty('--capfs', Math.max(36, o.capfs || 44) + 'px'); if (o.caph) e.style.setProperty('--caph', o.caph + 'px'); if (o.capColor) c.style.color = col(o.capColor); e.appendChild(c); }
      else e.style.paddingBottom = '16px';
      if (o.tape) addTape(e, o.tape, o.tapeColor);
      return e;
    },
    // 오려 낸 스티커 그림
    stk(name, o) {
      if (name === 'pt_lumi.webp' && !o.still) o = Object.assign({}, o, { loop: 'float' });   // 12/2 선생님: 루미는 늘 둥둥
      const e = base('', o);
      const im = document.createElement('img'); im.src = img(name); im.className = 'stk' + (o.plain ? ' plain' : '') + ((o.pixel ?? px(name)) ? ' pixel' : '') + (POP.has(String(name).replace(/\.\w+$/, '')) ? ' pp' : ''); im.alt = o.alt || '';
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
        s.style.setProperty('--rr', rr.toFixed(1) + 'deg'); s.style.setProperty('--ty', ty.toFixed(1) + 'px'); s.style.setProperty('--jd', (-rnd() * 0.9).toFixed(2) + 's'); s.style.setProperty('--li', e.childElementCount);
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
      sv.setAttribute('class', type === 'arrow' ? 'doo arw' : 'doo'); sv.setAttribute('viewBox', `0 0 ${o.w} ${o.h}`); sv.setAttribute('width', o.w); sv.setAttribute('height', o.h);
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
      else if (type === 'q') d = `M${w * .22} ${h * .3} C ${w * .22} ${sw}, ${w * .8} ${sw}, ${w * .78} ${h * .3} C ${w * .76} ${h * .48}, ${w * .5} ${h * .48}, ${w * .5} ${h * .66} M${w * .5} ${h * .86} L${w * .52} ${h * .9}`;
      else if (type === 'x') d = `M${sw} ${sw} L${w - sw} ${h - sw} M${w - sw} ${sw} L${sw} ${h - sw}`;
      else if (type === 'line') d = `M${sw} ${h / 2} L${w - sw} ${h / 2}`;
      const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      pth.setAttribute('d', d); pth.setAttribute('stroke', c); pth.setAttribute('stroke-width', sw);
      if (o.fill) { pth.setAttribute('fill', col(o.fill)); pth.style.fill = col(o.fill); }
      sv.appendChild(pth); e.appendChild(sv);
      e.style.setProperty('--len', Math.ceil((w + h) * 3.2));
      if (o.dd) e.style.setProperty('--dd', o.dd + 's');
      e.style.setProperty('--anim', 'fade'); e.style.setProperty('--dur', '.15s');
      if (!o.dd) e.style.setProperty('--dd', type === 'line' ? '.5s' : '.6s');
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
    // 12/3 선생님: X도 O처럼 그림 전체를 덮는 크기로(가운데)
    // 12/1 선생님: 굵은 O·X 대신 손으로 그린 얇은 O·X 하나만 (정답 동그라미와 같은 화풍)
    // 12/3 결정판 D3: 키보드(Tab·Enter·Space)로도 고름, 고르기 전에는 바탕을 눌러도 넘어가지 않음(장 잠금), 두 번 틀리면 형광펜 단서
    pick(e, ok, onOk) { const sl = cur; e.classList.add('pick'); e.tabIndex = 0; e.setAttribute('role', 'button');
      if (!e.getAttribute('aria-label')) e.setAttribute('aria-label', (e.textContent || '').replace(/\s+/g, ' ').trim() || '보기');
      e.addEventListener('click', ev => { ev.stopPropagation(); clearTimeout(idleT); sl.classList.remove('idle'); if (sl._answered && sl.querySelector('.okmsg')) return; sl.querySelectorAll('.ox').forEach(mark => mark.remove());
      if (sl._feedback) sl._feedback(ok);
      if (ok) { sl._answered = true; say('맞아요'); } else { sl._wrong = (sl._wrong || 0) + 1; say(sl._retry || '다시 골라 봐요'); if (sl._wrong >= 2 && !sl._independent) sl.querySelectorAll('.marker').forEach(m => { m.classList.remove('hide'); m.classList.add('show'); }); }
      const W = 78, Hh = 78, sw = 9, m = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      m.setAttribute('class', 'ox ' + (ok ? 'o' : 'x')); m.setAttribute('viewBox', `0 0 ${W} ${Hh}`); m.setAttribute('width', W); m.setAttribute('height', Hh);
      let d;
      if (ok) { const cx = W / 2, cy = Hh / 2, rx = W / 2 - sw, ry = Hh / 2 - sw, pts = []; for (let i = 0; i <= 64; i++) { const a = -2.2 + i / 64 * Math.PI * 2.25, k = 1 + (i / 64) * 0.04; pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`); } d = 'M' + pts.join(' L'); }
      else { const s0 = Math.min(W, Hh) - sw * 4, x0 = (W - s0) / 2, y0 = (Hh - s0) / 2; d = `M${x0} ${y0 + s0 * .04} C ${x0 + s0 * .35} ${y0 + s0 * .3}, ${x0 + s0 * .62} ${y0 + s0 * .66}, ${x0 + s0} ${y0 + s0} M ${x0 + s0 * .97} ${y0} C ${x0 + s0 * .62} ${y0 + s0 * .36}, ${x0 + s0 * .38} ${y0 + s0 * .6}, ${x0 + s0 * .02} ${y0 + s0 * .98}`; }
      const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', d); pth.setAttribute('stroke', ok ? col('green') : col('red')); pth.setAttribute('stroke-width', sw);
      m.style.setProperty('--len', Math.ceil((W + Hh) * 3.2)); m.appendChild(pth); m.style.left = (e.offsetLeft + e.offsetWidth - 89) + 'px'; m.style.top = (e.offsetTop + 9) + 'px'; m.style.transform='none'; m.style.transformOrigin = `${e.offsetWidth / 2 + 40}px ${Hh / 2}px`; e.after(m); e._ox = m; sfx(ok ? 'chime' : 'no'); if (ok && window.MO) MO.yes(sl, e); if (ok && onOk) { e._done = true; onOk(e); } }); return e; },
    // 영상: 그 장에 들어올 때만 불러오고 나가면 비움. 자막은 [시작 초, 끝 초, 문장]
    video(src, o) {
      const e = base('frame vbox', o); e.addEventListener('click', ev => ev.stopPropagation());
      const v = document.createElement('video'); v.dataset.src = src; v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload='auto';e.appendChild(v);
      const launch=document.createElement('button');launch.className='launchVideo';launch.textContent='영상 재생';launch.hidden=true;
      e.appendChild(launch);
      launch.onclick=()=>v.play().catch(()=>{launch.textContent='다시 재생';});
      v.addEventListener('playing',()=>{launch.hidden=true;});
      v.addEventListener('ended',()=>{launch.textContent='다시 재생';launch.hidden=false;});
      if (o.subs) { const sb = document.createElement('div'); sb.className = 'vsub'; e.appendChild(sb); let on = -2;
        v.addEventListener('timeupdate', () => { const t = v.currentTime, i = o.subs.findIndex(x => t >= x[0] && t < x[1]); if (i === on) return; on = i; sb.textContent = i < 0 ? '' : o.subs[i][2]; sb.classList.toggle('on', i >= 0); if (o.live && i >= 0) { if (aOn('read')) speak([sb.textContent]); else say(sb.textContent); } }); }
      ['play', 'pause', 'ended'].forEach(k => v.addEventListener(k, () => setBgm()));
      return e;
    },
    // 게임 창: 그 장에 들어올 때만 불러오고 나가면 비움(메모리 쌓임 없음)
    frame(href, o) { const e = base('frame', o); const f = document.createElement('iframe'); f.dataset.src = href; f.allow = 'autoplay; fullscreen'; f.title = '게임'; e.appendChild(f);
      // 12/3 P7 선생님: 게임이 열릴 때까지 루미가 기다리는 종이 화면(검은 상자 대신)
      const ld = document.createElement('div'); ld.className = 'ld'; ld.setAttribute('aria-hidden', 'true');
      ld.innerHTML = `<img src="${img('pt_lumi.webp')}" alt=""><p>마을로 가는 중<span>.</span><span>.</span><span>.</span></p>`; e.appendChild(ld);
      addTape(e, 'tl tr', 'mint');
      f.addEventListener('load', () => { if (f.src && f.src !== 'about:blank') { clearTimeout(e._lt2); e._lt2 = setTimeout(() => e.classList.add('ready'), 700); } else e.classList.remove('ready'); });
      return e; },
    // 같은 차시 안에서 놀이판을 일시정지하고 다시 씁니다.
    play(def, o) { const e = base('play', Object.assign({ x: 0, y: 150, w: 1920, h: 930 }, o)); e._def = def; (cur._plays = cur._plays || []).push(e); return e; },
    link(t, href, o) { const e = H_.paper(null, o); e.style.cursor = 'pointer'; const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t; a.style.cssText = 'color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;width:100%;height:100%'; e.appendChild(a); return e; },
  };

  // ---------- 장 목록과 넘기기 ----------
  const slides = [];
  const stage = document.getElementById('stage');
  // 12/3 P5 선생님: 펜 선이 살짝 떨리는(boil) 필터 세 장, 1초에 6번 바꿔 낌
  (() => { const ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg'); sv.setAttribute('width', 0); sv.setAttribute('height', 0); sv.style.position = 'absolute';
    sv.innerHTML = [3, 17, 41].map((sd, i) => `<filter id="boil${i}"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${sd}"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>`).join('');
    document.body.appendChild(sv); })();
  // 12/14 팝업북 구간 장: 뒤에서 앞으로 언덕 3겹(종이 색 세이지 셋)과 초승달. 그림이 오면(img/pop/bg_night) 그 그림이 바탕
  function popScene() {
    const d = document.createElement('div'); d.className = 'popsc'; d.setAttribute('aria-hidden', 'true');
    const hill = (cls, fill, path) => `<div class="hl ${cls}"><svg viewBox="0 0 1860 400" preserveAspectRatio="none"><path d="${path}" fill="${fill}"/></svg></div>`;
    d.innerHTML = `<svg class="moon" viewBox="0 0 100 100"><path d="M62 8a44 44 0 1 0 30 70A36 36 0 1 1 62 8z" fill="#f2c14e"/></svg>`
      + hill('h1', '#6b8f6a', 'M0 400V210C140 120 300 90 470 150C620 205 720 110 900 90C1080 70 1200 170 1380 140C1560 110 1700 60 1860 120V400Z')
      + hill('h2', '#86a982', 'M0 400V250C180 180 360 230 540 200C760 160 900 250 1120 220C1340 190 1520 150 1860 230V400Z')
      + hill('h3', '#a8c69f', 'M0 400V300C220 250 420 300 660 280C900 260 1100 320 1360 290C1560 268 1720 250 1860 280V400Z');
    return d;
  }
  function slide(bg, fn, meta = {}) {
    const s = document.createElement('section'); s.className = 'slide bg-' + (bg || 'kraft'); s.inert = true;
    stage.appendChild(s); cur = s;
    if (TH === 'pop' && bg === 'sheet' && !POP.has('bg_night')) s.appendChild(popScene());   // 12/14 팝업북: 밤 책장 위 언덕 3겹·달(장이 열릴 때 솟아오름)
    if (meta.scraps) scraps(slides.length);   // 12/3 D2: 종이 쪼가리 장식은 구간 장에만
    fn(H_); cur = null; noteFont(s);
    s._lock = !!s.querySelector('.pick, .play');   // 고를 것이 있는 장은 고르기 전엔 바탕 누르기로 안 넘어감(교사는 →·[다음])
    s._max = Math.max(0, ...[...s.querySelectorAll('.it')].map(e => +e.dataset.step));

    // 제목만 보이는 첫 화면은 첫 본문과 같이 연다.
    if(s.querySelector('.skTitle') && s._max>0 && ![...s.children].some(e=>e.matches('.it[data-step="0"]:not(.skTitle,.bmark,.scrap,.doo,.draw,.marker)')&&parseFloat(e.style.top)>=145)){
       s.querySelectorAll('.it').forEach(e=>{if(+e.dataset.step>0)e.dataset.step--;});
       s._max--;
    }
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
      e.style.setProperty('--d', (k === 0 ? (TH === 'pop' ? 0.48 : 0.25) : 0) + Math.min(i * (TH === 'pop' ? 0.085 : 0.09), .86) + 's');   // 12/14 팝업북: 책장이 넘어간 뒤 일어섬
      if (e.dataset.snd && snd < 2) { const d = parseFloat(e.style.getPropertyValue('--d')) || 0; const kind = e.dataset.snd; setTimeout(() => { if (slides[idx] === s) sfx(kind); }, d * 1000); snd++; }
      if (e.dataset.vo) vq.push(e.dataset.vo);
      if (e.dataset.loop) { const d = parseFloat(e.style.getPropertyValue('--d')) || 0; const lp = e.dataset.loop; e._lt = setTimeout(() => { e.classList.remove('show'); e.classList.add(lp); }, (d + 1.02) * 1000); }
    });
    if (vq.length) { clearTimeout(voT); voT = setTimeout(() => voice(vq), 500); }
    if (aOn('read')) readOut(list, vq.length > 0);
    // 앞 조각 다시 톡 (nudge = 이 step에서 흔들 조각)
    s.querySelectorAll(`[data-nudge="${k}"]`).forEach(e => { e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge'); });
  }
  function resetSlide(s) {
    s.querySelectorAll('.it').forEach(e => { clearTimeout(e._lt); e.classList.remove('show', 'settledStep', 'wiggle', 'bob', 'nudge'); e.classList.add('hide'); });
    s.classList.remove('idle'); s.querySelectorAll('.lamp.lit, .gcard.gon, .gcard.gdim').forEach(e => e.classList.remove('lit', 'gon', 'gdim'));   // 12/5 힌트 등·목표 카드도 처음으로
    s.querySelectorAll('.gcard').forEach(e=>e.setAttribute('aria-pressed','false'));
    if(s._clearChoice) s._clearChoice();
    if(s._feedback) s._feedback(null);
    if(window.MO) MO.reset(s);
  }
  let pendingTurn;
  function go(n, from = 'next') {
    if (n < 0 || n >= slides.length) return;
    pendingTurn=null;
    sketchLeaf.stop();
    const old = slides[idx];
    const moving=TH==='pop'&&old&&old!==slides[n]&&!still();
    function release(){
      old.classList.remove('leaving','uncover','returning');
      if (slides[idx] !== old) {
        old.querySelectorAll('.ox,.okmsg').forEach(e=>e.remove());
        old.querySelectorAll('.cqdone').forEach(e=>e.classList.remove('done'));
        old.querySelectorAll('video').forEach(v=>{v.removeAttribute('src');v.load()});
        resetSlide(old);
      }
      if(pendingTurn){const run=pendingTurn;pendingTurn=null;queueMicrotask(run)}
    }
    for(const el of stage.querySelectorAll('.leaving')) {
      clearTimeout(el._leave);el.classList.remove('leaving','uncover','returning');resetSlide(el);
    }
    const back = n < idx; stage.classList.toggle('back', back);
    if (old && old !== slides[n]) {
      old.inert = true;
      old.classList.remove('on','enter','returning','uncover');
      old.classList.add('leaving');
      if(!moving)old._leave=setTimeout(release,still()?0:520);
    }
    
    if (old && old !== slides[n]) old.querySelectorAll('video').forEach(v => { v.pause(); });
    stopVoice(); speakStop();
    if (old && old !== slides[n]) (old._plays || []).forEach(p => p._pause?.());
    slides.forEach(sl => sl.querySelectorAll('.pick').forEach(p => { p._done = false; }));
    idx = n; const s = slides[idx]; clearTimeout(s._leave); s.classList.remove('leaving'); s.inert = false;
    if (!s._plays && !s._mission) s._answered = false;
    s._wrong = 0; if (s._onshow) s._onshow();
    clearTimeout(calmT); slides.forEach(sl => sl.classList.remove('calm')); calmT = setTimeout(() => s.classList.add('calm'), 8000);
    clearTimeout(idleT); if (s.querySelector('.pick')) idleT = setTimeout(() => { if (!s._answered && !still()) s.classList.add('idle'); }, 3000);   // 12/5 선생님: 3초 안 누르면 누를 곳 테두리만 세 번 두근(타이머 하나)   // 12/3 D2: 반복 움직임은 8초 뒤 멈춤
    s.querySelectorAll('iframe[data-src]').forEach(f=>{if(f.src!==f.dataset.src)f.src=f.dataset.src});
    s.querySelectorAll('video').forEach(v => { if (!v.getAttribute('src')) v.src = v.dataset.src + V; v.muted = muted; v.currentTime = 0; v.play().catch(()=>{if(s.classList.contains('on')&&v.paused){const btn=v.parentElement.querySelector('.launchVideo');btn.textContent='영상 재생';btn.hidden=false;}}); });

    resetSlide(s);s.classList.toggle('openedByTurn',!!moving);s.classList.add('on','enter');
    if(TH==='pop') {
      if(!s._fit) { window.fitSheet(s); s._fit=true; }
      s.classList.toggle('returning',!!(old && old!==s && back));
      if(old && old!==s) old.classList.toggle('uncover',back);
    }
    if(s._mission && !s._mounted){s._mounted=true;window.runMission(s);} window.pixelSync();
    step = 0; reveal(s, 0);
    (s._plays || []).forEach(p => {
      if (p._resume) p._resume();
      else if (window.PLAY) p._stop = PLAY.mount(p, p._def, s);
    });
    if (from === 'back' && !s._independent) { for (let k = 1; k <= s._max; k++) { step = k; reveal(s, k); } }
    updateNav();
    if(moving&&back)s.querySelectorAll('.it.show').forEach(el=>el.classList.add('settledStep'));
    if(moving)sketchLeaf.turn(old,s,back,release);
    if(TH==='pop'&&!still())(window.requestIdleCallback||window.setTimeout)(()=>{if(slides[idx]===s)for(const slide of [s,slides[n+1],slides[n-1]])sketchLeaf.warm(slide)});
    history.replaceState(null, '', '#' + (idx + 1));
    if (idx > 0) sfx('swish');
    setBgm();
  }
  // 퀴즈 수업판이 끝나면 알려 줌(parent.postMessage {cq:'done'}): 그 장의 「다 풀었어요」 종이를 켬
  window.addEventListener('message', ev => {
    if (!ev.data || ev.data.cq !== 'done' || ev.origin!==location.origin || ev.source!==slides[idx]?.querySelector('iframe')?.contentWindow) return;
    const s = slides[idx]; const e = s && s.querySelector('.cqdone'); if (e) { e.classList.add('done'); sfx('chime'); }
  });
  let calmT = 0, idleT = 0;
  function updateNav() {
    const s=slides[idx], rest=step<s._max;s.dataset.phase=step;
    const upcoming = [...s.querySelectorAll('.it[data-step="'+(step+1)+'"]')];
    const action = s._actions?.[step] || (upcoming.some(e=>e.matches('.marker,.ans')) ? '이유 보기' :
      upcoming.some(e=>e.matches('.photo,.gcard')||e.querySelector('.stk')) ? '그림 보기' : '더 보기');
    const count=document.getElementById('count');
    count.textContent='발표 '+(idx+1)+' / '+slides.length + (s._max?'　단계 '+(step+1)+' / '+(s._max+1):'');
    if(TH==='pop'&&s._max){const detail=document.createElement('small');detail.textContent='단계 '+(step+1)+' / '+(s._max+1);count.textContent='발표 '+(idx+1)+' / '+slides.length;count.append(detail)}
    const nextB=document.getElementById('bNext'), prevB=document.getElementById('bPrev');
    (nextB.querySelector('b')||nextB).textContent = rest ? action : idx+1===slides.length?'차시 선택':'다음 장';
    (prevB.querySelector('b')||prevB).textContent = step ? '이전 단계':'이전 장';
    prevB.disabled = !idx && !step;
    if(TH==="pop"&&!still())sketchLeaf.prime(s);
  }
  function next() { if(sketchLeaf.busy){pendingTurn=next;return} const s = slides[idx]; if (step < s._max) { step++; reveal(s, step); updateNav(); } else go(idx + 1); }
  // 학생이 바탕을 누를 때: 고를 것이 남은 장이면 넘기지 않고 보기만 살짝 흔들어 알려 줌
  function tapNext() { if(sketchLeaf.busy)return; const s = slides[idx]; if (s._lock && !s._answered) { s.querySelectorAll('.pick, .play .tap').forEach(e => { e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge'); }); return; } next(); }
  // 화면 읽기 알림(한 곳)
  function say(t) { lastSay = t; const L = document.getElementById('live'); if (L) { L.textContent = ''; setTimeout(() => { L.textContent = t; }, 30); }
    if (aOn('read') && t) { clearTimeout(sayT); sayT = setTimeout(() => { if (voEl.paused) speak([t]); }, 350); } }   // 놀이 글도 목소리 파일이 없으면 읽어 줌
  let sayT = 0, lastSay = '';

  // ---------- 12/6 선생님: 접근성(기본은 꺼짐, 설정에서 켬. 이 컴퓨터에 기억) ----------
  // contrast 또렷한 화면 / read 글 읽어 주기(목소리 파일이 없는 글, 보기에 손을 대면 그 보기) / cap 말 자막(목소리를 글로) / time 넉넉한 시간(정답 뒤 저절로 안 넘어감)
  const aOn = k => document.documentElement.classList.contains('a-' + k);
  const tts = window.speechSynthesis;
  const tx = n => n.nodeType === 3 ? n.data : n.nodeName === 'BR' ? ' ' : n.nodeType === 1 ? [...n.childNodes].map(c => c.nodeType === 1 ? ' ' + tx(c) + ' ' : tx(c)).join('') : '';   // 보이든 안 보이든 같은 글(읽어 주기 파일 이름이 이 글로 정해짐)
  const plain = e => { const t = tx(e).replace(/\s+/g, ' ').replace(/\s*\|\s*/g, ', ').trim(); return /^(\S )+\S$/.test(t) ? t.replace(/ /g, '') : t; };   // 오린 글자(사 람 마 다)는 붙여 읽음
  // 글 읽어 주기: 미리 구운 루미 목소리(voice/rd, 목록 rdlist.js)가 있으면 그것, 없으면 기기 음성. 한 줄씩 차례로
  const RD = new Set((window.RD_LIST || '').split(' ').filter(Boolean));
  const rdEl = new Audio(); rdEl.preload = 'none'; let spkTok = 0;
  const rdName = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
  function speakStop() { clearTimeout(sayT); spkTok++; rdEl.onended = rdEl.onerror = null; rdEl.pause(); if (tts) tts.cancel(); }
  function speak(ts) {
    if (muted) return; speakStop(); const tok = spkTok, q = ts.filter(Boolean);
    const nx = () => {
      if (tok !== spkTok || !q.length) return; const t = q.shift(), n = rdName(t);
      if (RD.has(n)) { rdEl.onended = rdEl.onerror = nx; rdEl.src = 'voice/rd/rd_' + n + '.mp3' + V; rdEl.play().catch(nx); }
      else if (tts) { const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = 0.9; u.onend = u.onerror = nx; tts.speak(u); }
      else nx();
    };
    nx();
  }
  function readOut(list, hasVo) {   // 이번에 나온 조각 중 목소리가 없는 글(제목·쪽지)
    const ts = list.filter(e => !e.dataset.vo && !e.closest('[data-vo]') && !e.classList.contains('pick') && !e.dataset.noread && !e.closest('.play') && e.offsetWidth).map(plain).filter(t => t && t.length > 1);
    if (!ts.length) return;
    clearTimeout(sayT); sayT = setTimeout(() => { if (voEl.paused) speak(ts); else voEl.addEventListener('ended', () => { if (!vqNow.length && aOn('read')) speak(ts); }, { once: true }); }, hasVo ? 900 : 300);
  }
  // 말 자막: 지금 나는 목소리의 글을 화면 아래에(요소 하나를 다시 씀)
  const capEl = document.createElement('div'); capEl.id = 'cap'; capEl.setAttribute('aria-hidden', 'true');
  const capText = {};   // 장에 없는 목소리(정답 읽기)는 글을 따로 받아 둠
  const capName = () => decodeURIComponent((voEl.src.split('/voice/')[1] || '').split('.mp3')[0]);
  const capOff = () => capEl.classList.remove('on');
  function aSet(k, on) { document.documentElement.classList.toggle('a-' + k, on); document.querySelectorAll(`.a11y[data-a="${k}"]`).forEach(b => b.setAttribute('aria-pressed', on)); try { localStorage.setItem('sv_a_' + k, on ? '1' : '0'); } catch (e) {} if (!on && k === 'read') speakStop(); if (!on && k === 'cap') capOff(); if (k === 'cap') fit(); }
  function prev() { if(sketchLeaf.busy){pendingTurn=prev;return}
    const s = slides[idx];
    if (step > 0) { s.querySelectorAll(`.it[data-step="${step}"]`).forEach(e => { clearTimeout(e._lt); e.classList.remove('show', 'settledStep', 'wiggle', 'bob'); e.classList.add('hide'); }); step--; updateNav(); }
    else go(idx - 1, 'back');
  }

  // ---------- 인물 목소리(말풍선) · 배경음악: 오디오 요소를 하나씩만 만들어 다시 씀 ----------
  let voT = 0; const voEl = new Audio(); voEl.preload = 'none';
  const bgm = new Audio('audio/bgm.mp3' + V); bgm.loop = true; bgm.preload = 'none'; let musicOn = true, bgmVol = 0.14;
  const setBgm = () => { if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;   // 첫 누르기 전에는 소리를 낼 수 없으니 음악 파일(2.4MB)도 받지 않음
    const inQuiz = !!(slides[idx] && slides[idx].querySelector('.missionHost, iframe, video')); bgm.volume = voEl.paused ? bgmVol : bgmVol * 0.35; if (musicOn && !inQuiz) { if (bgm.paused) bgm.play().catch(() => {}); } else bgm.pause(); };
  voEl.addEventListener('play', setBgm); voEl.addEventListener('ended', setBgm); voEl.addEventListener('pause', setBgm);
  let vqNow = [];
  function voice(list) { if (muted) return; vqNow = list.slice(); playNext(); }
  function playNext() { const n = vqNow.shift(); if (!n) return; voEl.src = 'voice/' + n + '.mp3' + V; voEl.play().catch(() => {}); }
  voEl.addEventListener('ended', () => { if (vqNow.length) voT = setTimeout(playNext, 250); });
  voEl.addEventListener('play', () => {
    if (!aOn('cap')) return; const n = capName(), s = slides[idx];
    const e = s && s.querySelector(`[data-vo="${CSS.escape(n)}"]`); const t = e ? plain(e) : (capText[n] || lastSay || '');
    capEl.textContent = t; capEl.classList.toggle('on', !!t);
  });
  voEl.addEventListener('ended', capOff); voEl.addEventListener('pause', capOff);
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
      const crk = noiseBuf(0.88), d2 = crk.buffer.getChannelData(0), sr = ac.sampleRate;
      for (let i = 0; i < d2.length; i++) { const x = i / sr; const env = x < 0.26 ? x / 0.26 : Math.max(0, 1 - (x - 0.26) / 0.62); d2[i] *= env * (0.55 + 0.45 * Math.abs(Math.sin(x * 90 + Math.sin(x * 23) * 3))); }
      const hp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain();
      hp.type = 'highpass'; hp.frequency.value = 700; bp.type = 'peaking'; bp.frequency.setValueAtTime(2200, t); bp.frequency.exponentialRampToValueAtTime(4900, t + 0.61); bp.gain.value = 7; g.gain.value = 0.34;
      crk.connect(hp).connect(bp).connect(g).connect(out); crk.start(t);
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
    let k = 0; setInterval(() => { if (still() || document.hidden) return; k = (k + 1) % 4; tb.setAttribute('seed', k * 7 + 1); }, 160);
  }

  // ---------- 화면 크기 맞추기 ----------
  function fit() { const ui = document.getElementById('ui'), uh = ui ? ui.offsetHeight : 64; const vp = document.getElementById('viewport'), s = Math.min(innerWidth / W, ((vp && vp.clientHeight) || (innerHeight - uh)) / H); stage.style.transform = `scale(${s})`; }

  // 12/5 선생님 가안(잡지 오린 글자): 장 제목은 낱말마다 다른 글꼴·종이에 오려 붙임. 낱말은 쪼개지 않아 읽기 쉽게(글자 섞기는 큰 제목 ransom만)
  const CHIP_FF = [['BlackHan', .9], ['GowunBatang', .95], ['DoHyeon', 1], ['Jua', 1]];
  const CHIP_BG = [['#fbf9f3', '#2a2925'], ['#2a2925', '#f7f2e6'], ['#f3dc8c', '#2a2925'], ['#efe6d2', '#2a2925'], ['#ece4d4', '#2a2925']];
  function chips(t, n) {
    if (/[<&]/.test(t)) return null;   // 태그가 든 제목은 예전처럼 종이 한 장
    let k = (t.length + n) % CHIP_BG.length;
    return t.split(' ').filter(Boolean).map((w, i) => {
      k = (k + 1 + i % 2) % CHIP_BG.length; const [f, sc] = CHIP_FF[(i + n) % CHIP_FF.length], [bg, fg] = CHIP_BG[k];
      return `<b style="font-family:${f},Jua,sans-serif;font-size:${sc}em;background-color:${bg};color:${fg};--cr:${(((i * 37 + n) % 7) - 3) * 0.7}deg">${w}</b>`;
    }).join(' ');
  }
  // 작은 쪽지 글(26~42px, 띄어쓰기 빼고 12자 이하)은 고운바탕 굵게. 말풍선·고르기 답·놀이·오린 글자·긴 문장은 주아체 그대로
  const NOTE_SKIP = '.say, .pick, .ransom, .chips, .lamp, .play, .gcard, .photo';
  function noteFont(s) {
    s.querySelectorAll('.it').forEach(e => {
      if (e.querySelector('.it, img') || e.closest(NOTE_SKIP)) return;
      const t = e.textContent.replace(/\s/g, ''), fs = parseFloat(e.style.fontSize), ff = e.style.fontFamily || '';
      if (!t || t.length > 12 || !(fs >= 26 && fs <= 42) || /BlackHan|NanumPen|DoHyeon/.test(ff)) return;
      if (TH !== 'pop') e.style.fontFamily = 'GowunBatang, Jua, sans-serif'; e.classList.add('note');   // 12/14 팝업북은 본문 주아체
    });
  }
  // 12/2 선생님: 글꼴을 더 다양하게. 장 제목은 장마다 글꼴을 돌려 씀(본문은 주아체 그대로)
  // 12/3 D2: 읽어야 하는 장 제목은 굵고 또렷한 두 글꼴만(가는 손글씨 글꼴은 뺌)
  const TITLE_FF = [['Jua', 1], ['DoHyeon', 1.04], ['Jua', 1], ['DoHyeon', 1.04]];


  function popHead(h,label,title,o){
    const t=String(title),text=t.replace(/<[^>]+>/g,''),ch=chips(t,slides.length);
    const lb=h.paper(label,{x:72,y:72,w:Math.max(156,52+label.length*32),h:76,bg:'coral',fs:34,ff:'BlackHan',cls:'seclabel bmark'});
    const e=h.paper(ch?null:t,{x:0,y:64,w:1450,h:92,bg:'white',fs:Math.min(62,o.tfs||62),cls:'skTitle'+(ch?' chips':'')});
    if(ch)e.innerHTML='<span>'+ch+'</span>';
  }
  function popSection(idx, label, title, pic, o) {
    // 12/14 새 그림 P2(밤 책): 책장 뒤에 밤하늘·언덕·마을이 서 있는 펼친 책. 글은 왼쪽 책장, 인물은 오른쪽 책장
    const IMGBG = POP.has('bg_night');
    slide('sheet', h => {
      if (IMGBG) cur.classList.add('bgimg');
      cur.setAttribute('aria-label', label + ' ' + title);
      const fix = e => { e.dataset.pl = 'fix'; return e; };
      const top = IMGBG ? 364 : 190;
      fix(h.paper(label, { x: 155, y: top+20, w: 290, h: 88, r: 0, bg: '#2a2925', color: '#f7f2e6', fs: 44, ff: 'BlackHan', torn: true, anim: 'pop', cls: 'seclabel' }));
      const words = title.split(' '); let lines = [title];
      if (title.length > 7 && words.length > 1) { let best = null; for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '), m = Math.max(a.length, b.length); if (!best || m < best[0]) best = [m, a, b]; } lines = [best[1], best[2]]; }
      const L = Math.max(...lines.map(x => x.length)), fs = o.fs ? Math.min(o.fs, 108) : Math.min(108, Math.floor(700 / L) - 6);
      lines.forEach((t2, i) => fix(h.ransom(t2, { x: 155, y: top + 148 + i * (fs + 30), w: 760, fs, anim: 'fade' })));
      fix(h.stk(pic, IMGBG ? { x: 1035, y: 354, w: 744, h: 497, pixel: px(pic), anim: 'drop', snd: 'pop' } : { x: 1090, y: 250, w: 680, h: 560, pixel: px(pic), anim: 'drop', snd: 'pop' }));
      if (!IMGBG) { fix(h.doo('x', { x: 110, y: 90, w: 34, h: 34, color: '#7a6f60', sw: 3, step: 0 })); fix(h.doo('x', { x: 1790, y: 120, w: 28, h: 28, color: '#7a6f60', sw: 3, step: 0 })); fix(h.doo('spark', { x: 1770, y: 300, w: 56, h: 56, color: '#3b342b', sw: 4, step: 0 })); }
      const n = T.SECTIONS.length, nl = Math.ceil(n / 2), ty = 896;
      if (IMGBG && window.MO) MO.section(h, idx, n, 1700 / n);
      T.SECTIONS.forEach(([t, cc], i) => {
        const left = i < nl, j = left ? i : i - nl, m = left ? nl : n - nl, [a, b] = left ? [100, 915] : [1005, 1820];
        const slot = 1700 / n, on = i === idx, done = i < idx, w = Math.min(266,slot - 22);
        const pe = h.paper(t, { x: 110 + i * slot + (slot - w) / 2, y: on ? ty - 8 : ty, w, h: on ? 84 : 70, r: 0, bg: on ? '#2a2925' : done ? 'white' : '#f7f2e6', color: on ? '#f7f2e6' : done ? 'ink' : '#6f6450', fs: on ? 40 : 35, anim: 'fade', cls: 'tab' });
        pe.dataset.noread = '1'; fix(pe);
      });
    });
  }
  // ---------- 공통 틀 (수업 장 모양) ----------
  const T = {
    H: H_, slide, col,
    // 내용 장 머리: 구간 꼬리표 + 제목 종이
    head(h, sec, title, o = {}) {
      const [label, c] = T.SECTIONS[sec];
      const k = slides.length % TITLE_FF.length, [ff, sc] = TITLE_FF[k];
      cur.setAttribute('aria-label', String(title).replace(/<[^>]+>/g, ' '));
      if (TH === 'pop') return popHead(h, label, title, o);   // 12/14 팝업북: 머리는 왼쪽 쪽 안에(접힌 선을 넘지 않게)
      h.paper(label, { x: 60, y: 46, w: 230, h: 84, r: -4, bg: '#2a2925', color: '#f7f2e6', fs: 38, ff: 'BlackHan', tape: 'tl', torn: true, tj: 1.5, cls: 'seclabel' });
      const tw = o.tw || Math.min(1520, 120 + title.length * 66), ch = chips(String(title), slides.length);
      if (ch) { const e = h.paper(null, { x: 320, y: 36, w: tw, h: 108, r: 0, bg: 'transparent', fs: o.tfs || 66, cls: 'chips', anim: 'slideL' }); e.innerHTML = '<span>' + ch + '</span>'; }
      else h.paper(title, { x: 320, y: 36, w: tw, h: 108, r: o.tr ?? [0.8, -0.6, 1.1, -1][k], bg: ['white', 'white', 'cream', 'white'][k], lined: k === 2, fs: Math.round((o.tfs || 66) * sc), ff, torn: true, tj: 1.0, anim: 'slideL' });
    },
    // 구간 시작 장 (시각적 일과표)
    section(idx, title, pic, o = {}) {
      const [label, c] = T.SECTIONS[idx];
      if (TH === 'pop') return popSection(idx, label, title, pic, o);
      slide('sheet', h => {
        cur.setAttribute('aria-label', label + ' ' + title);
        // 12/3 P3 선생님: 미색 종이 위 넓은 여백, 오려 붙인 인물 하나, 가는 펜 낙서 몇 개(별 스티커·쪼가리 없음)
        h.paper(label, { x: 200, y: 200, w: 280, h: 92, r: -3, bg: '#2a2925', color: '#f7f2e6', fs: 46, ff: 'BlackHan', torn: true, tape: 'tl', anim: 'pop', cls: 'seclabel' });
        h.ransom(title, { x: 200, y: 330, w: 1500, fs: o.fs || Math.min(118, Math.floor(1100 / title.length) - 14), anim: 'fade' });   // 12/6 레이아웃: 긴 제목이 오른쪽 인물 그림에 닿지 않게
        h.stk(pic, { x: 1120, y: 400, w: 640, h: 470, pixel: px(pic), anim: 'drop', snd: 'pop' });
        h.doo('spark', { x: 1730, y: 560, w: 60, h: 60, color: '#3b342b', sw: 4, step: 0 });
        h.doo('x', { x: 110, y: 90, w: 34, h: 34, color: '#7a6f60', sw: 3, step: 0 });
        h.doo('x', { x: 1790, y: 120, w: 28, h: 28, color: '#7a6f60', sw: 3, step: 0 });
        h.doo('spark', { x: 560, y: 760, w: 40, h: 40, color: '#7a6f60', sw: 3, step: 0 });
        const n = T.SECTIONS.length, x0 = 170, gap = (1580) / (n - 1);
        h.doo('line', { x: 120, y: 940, w: 1680, h: 16, color: '#8a7a62', sw: 4, step: 0 });
        T.SECTIONS.forEach(([t, cc], i) => {
          const on = i === idx, done = i < idx;
          const pe = h.paper(t, { x: x0 + i * gap - 95, y: on ? 945 : 958, w: 190, h: on ? 92 : 72, r: (i % 2 ? 3 : -3), bg: on ? '#2a2925' : done ? 'white' : '#f7f2e6', color: on ? '#f7f2e6' : done ? 'ink' : '#6f6450', fs: on ? 38 : 32, anim: 'fade', torn: true }); pe.dataset.noread = '1';
        });
      });
    },
    // 번호 카드 세 장
    three(h, items, o = {}) {
      // 12/3 P2 선생님 가: 흰 카드 대신 길 따라 세 걸음(오린 그림 + 펜 화살표), 가운데가 위로
      const small = (o.y || 300) > 400, top = small ? 436 : 230, low = small ? 500 : 340, ih = small ? 360 : 470;   // 12/22 그림 크게
      const P = [[150, low], [750, top], [1370, low]];
      items.forEach(([t, im, c], i) => {
        const [x, y] = P[i], st = o.steps ? o.steps[i] : o.step != null ? o.step : (o.each ? i + 1 : 0);
        h.stk(im, { x:x+6, y, w:430, h:ih, step: st, anim: 'drop', snd: i === 0 || o.each || o.steps ? 'pop' : undefined, pixel: px(im) });
        h.num(i + 1, { x: x - 36, y: y + 10,w:76,h:76,bg: 'ink', step: st, anim: 'pop', r: -6 });
        h.paper(t, { x: x - 10, y: y + ih + 20, w: 440, h: 96, r: [-2, 1.5, -1.5][i], bg: 'white', color: c, fs: t.length > 9 ? 40 : 46, torn: true, step: st, anim: 'fade' });
        if (i < 2) { const nx = o.steps ? o.steps[i + 1] : st; h.doo('arrow', { x: x + 420, y: i ? y + ih / 3 : y + 10, w: 170, h: 90, color: '#3b342b', sw: 9, r: i ? 18 : -18, step: nx }); }
      });
    },
  };
  // 12/2 선생님: 정답을 누르면 「맞아요!」 + 정답을 읽어 주고, 다 읽으면 다음 장으로
  let okEnd = null;   // 12/5 안정성: 앞 정답 목소리 끝 리스너가 남아 쌓이지 않게 하나만 둠
  function okThen(name, text) {
    if (name && text) capText[name] = text;
    const sl = slides[idx]; if (!sl) return; const m = document.createElement('div'); m.className = 'okmsg'; m.setAttribute('aria-hidden', 'true'); m.textContent = text || '맞아요!'; sl.appendChild(m);if(sl.querySelector('.lamp'))m.classList.add('cornerOk');
    const myIdx = idx; let fired = false; const go1 = () => { if (fired || idx !== myIdx || !m.isConnected || aOn('time')) return; fired = true; clearTimeout(tm); go(idx + 1); };
    const tm = setTimeout(go1, 4200);   // 소리가 꺼져 있거나 못 읽어도 넘어감
    if (name && !muted) { stopVoice(); if (okEnd) voEl.removeEventListener('ended', okEnd); const onEnd = okEnd = () => { voEl.removeEventListener('ended', onEnd); okEnd = null; setTimeout(go1, 700); }; voEl.addEventListener('ended', onEnd); voEl.src = 'voice/' + name + '.mp3' + V; voEl.play().catch(() => { setTimeout(go1, 1500); }); }
    else setTimeout(go1, 2100);
  }
  // 놀이(play.js)가 쓰는 목소리: 한 줄을 읽고 끝나면 풀림(소리 꺼짐·실패면 바로)
  function voice1(n) { return new Promise(res => { stopVoice(); if (muted || !n) return res(); let done = false; const fin = () => { if (done) return; done = true; voEl.removeEventListener('ended', fin); voEl.removeEventListener('error', fin); clearTimeout(t); res(); }; const t = setTimeout(fin, 9000); voEl.addEventListener('ended', fin); voEl.addEventListener('error', fin); voEl.src = 'voice/' + n + '.mp3' + V; voEl.play().catch(fin); }); }
  const still = () => document.documentElement.classList.contains('still');
  window.DECK = { TH, POP, plain, px, col, T, H: H_, slides, go, next, prev, sfx, okThen, voice1, stopVoice, say, still, img, get idx() { return idx; }, get muted() { return muted; },
    start(sections) {
      T.SECTIONS = sections; return T;
    },
    run() {
      fit(); addEventListener('resize', fit); boil();
      stage.addEventListener('click', e => { if (e.target.closest('a, button, .linkp')) return; tapNext(); });
      const live = document.createElement('div'); live.id = 'live'; live.className = 'sr'; live.setAttribute('aria-live', 'polite'); document.body.appendChild(live);
      addEventListener('keydown', e => {
        const t = e.target, isBtn = t && t.closest && t.closest('button, .pick, .linkp, a');
        if(t?.closest?.('.play .pwin') && /^Arrow/.test(e.key)){e.preventDefault();return;}
        if (t && t.closest && t.closest('input, [role=slider], .plens, .phold')) return;   // 놀이 밀대·다이얼·손전등의 화살표 키는 장 넘기기가 아님
        if ((e.key === 'Enter' || e.key === ' ') && isBtn) { if (!t.closest('button, a')) { e.preventDefault(); t.click(); } return; }   // 보기·놀이 단추에 초점이 있으면 그것을 누름
        if (/^[1-9]$/.test(e.key)) { const ps = [...slides[idx].querySelectorAll('.pick,.gcard,.pollCard')].filter(x=>!x.hidden&&!x.closest('[hidden]')&&getComputedStyle(x).visibility!=='hidden'); const p = ps[+e.key - 1]; if (p) { e.preventDefault(); p.focus(); p.click(); } return; }   // 숫자로 바로 고르기
        if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); if (e.key === 'ArrowRight' || e.key === 'PageDown') next(); else tapNext(); }
        else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
        else if (e.key === 'Home') go(0, 'back');
        else if (e.key === 'End') go(slides.length - 1, 'back');
        else if (e.key === 'f' || e.key === 'F') toggleFs();
        else if (e.key === 'm' || e.key === 'M') toggleMute();
      });
      const toggleFs = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };
      const toggleMute = () => { muted = !muted;window.pixelSync(); if (muted) stopVoice(); document.querySelectorAll('video').forEach(v => { v.muted = muted; }); document.getElementById('bMute').textContent = muted ? '소리 켜기' : '소리 끄기'; };
      document.getElementById('bPrev').onclick = prev; document.getElementById('bNext').onclick = () => {
        if(idx===slides.length-1 && step===slides[idx]._max) document.querySelector('#ui .home').click();
        else next();
      };
      document.getElementById('bFs').onclick = toggleFs; document.getElementById('bMute').onclick = toggleMute;
      // 12/3 D2·A6: [움직임 줄이기] 교사 단추(기기 설정이 줄이기면 처음부터 켬)
      const bS = document.getElementById('bStill'), setStill = on => { if(on){pendingTurn=null;sketchLeaf.stop()}else if(TH==="pop")sketchLeaf.init(); document.documentElement.classList.toggle('still', on); if (bS) { bS.textContent = on ? '움직임 켜기' : '움직임 줄이기'; bS.setAttribute('aria-pressed', on); } };
      try { setStill(localStorage.getItem('sv_still') === '1' || (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)); } catch (e) { setStill(false); }
      if (bS) bS.onclick = () => { const on = !still(); setStill(on); window.pixelSync(); try { localStorage.setItem('sv_still', on ? '1' : '0'); } catch (e) {} };
      document.body.appendChild(capEl);
      const search = new URLSearchParams(location.search);
      document.querySelectorAll('.a11y').forEach(b => {
        const k=b.dataset.a, pref=search.get(k);
        let on=k==='pin';
        try { const v=localStorage.getItem('sv_a_'+k); if(v!==null)on=v==='1'; } catch(e){}
        if ((k==='pin'||k==='time') && (pref==='0'||pref==='1')) on=pref==='1';
        aSet(k,on);
        b.onclick=e=>{ e.stopPropagation(); aSet(k,!aOn(k)); };
      });
      let lastPick = null; const pickRead = e => { const p = e.target.closest && e.target.closest('.pick, .pb'); if (!aOn('read') || !p || p === lastPick) return; lastPick = p; speak([plain(p) || p.getAttribute('aria-label') || '']); };
      stage.addEventListener('pointerover', pickRead); stage.addEventListener('focusin', pickRead); stage.addEventListener('pointerout', e => { if (e.target.closest && e.target.closest('.pick, .pb') === lastPick) lastPick = null; });
      const bM = document.getElementById('bMusic');
      if (bM) bM.onclick = () => { musicOn = !musicOn; bM.textContent = musicOn ? '음악 끄기' : '음악 켜기'; setBgm(); };
      // 12/3 검토판 D7: [설정] 묶음과 쉬는 동안 단추 흐리기(타이머 하나를 다시 씀, 쌓이지 않음)
      const bSet = document.getElementById('bSet'), menu = document.getElementById('setMenu');
      const openSet = on => { if (!menu) return; menu.hidden = !on; bSet.setAttribute('aria-expanded', on); };
      if (bSet) bSet.onclick = (e) => { e.stopPropagation(); openSet(menu.hidden); };
      addEventListener('pointerdown', (e) => { if (menu && !menu.hidden && !e.target.closest('.set')) { openSet(false); e.stopPropagation(); addEventListener('click', (c) => { c.stopPropagation(); c.preventDefault(); }, { capture: true, once: true }); } }, true);   // 메뉴 닫는 첫 누름은 장을 넘기지 않음
      addEventListener('keydown', (e) => { if (e.key === 'Escape') openSet(false); });
      let idleT = 0; const wake = () => { document.documentElement.classList.remove('ui-idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (aOn('pin') || (menu && !menu.hidden)) return; const ae = document.activeElement; if (ae && ae.closest && ae.closest('#ui') && ae.matches(':focus-visible')) return; document.documentElement.classList.add('ui-idle'); }, 3000); };
      ['pointermove', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, wake, { passive: true })); wake();
      const kick = () => { setBgm(); removeEventListener('pointerdown', kick, true); removeEventListener('keydown', kick, true); };
      addEventListener('pointerdown', kick, true); addEventListener('keydown', kick, true);
      const start = parseInt(location.hash.slice(1)) || 1; go(Math.min(start, slides.length) - 1);
    },
  };
})();
