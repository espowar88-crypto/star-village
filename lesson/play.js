// 수업 안 작은 놀이 v2 (12/3 선생님: 「평균 9점 이상, 저장소 에셋으로 참신하게, 풀이 방식이 겹치지 않게」)
// 놀이마다 조작이 다름: 1 끌어 치우고 손가락으로 길 긋기 · 2 다이얼 돌리기 · 3 끌어다 메뉴판 만들고 카드 주문 받기 · 4 길이 밀대
// 5 누르고 있기 · 6 갈림길 화살표 놓고 시험 걷기 · 7 주인공을 끌어 자리 잡기 · 8 손전등으로 어두운 지도 비추기 · 9 자유 붙이기와 선 잇기
// 네 걸음: 묻기(친구 창) → 바꾸기(환경) → 친구가 해요(픽셀 인물이 직접) → 친구에게 배워요(친구가 알려 주는 것)
// 장에 들어올 때 만들고, 나가면 타이머·인터벌·움직임·소리·그림을 모두 지움(deck.js go()가 멈춤 함수를 부름). 저장하는 것 없음.
(function () {
  'use strict';
  const C = COMMON, LV = C.LV;
  const CW = 200, CH = 260, STAND = 16, BW = 1340, BH = 790;   // 걷기 그림 한 칸(18칸×4줄: 0~15 걷기, 16 서 있기, 17 숨). 줄: 0 앞오른 1 앞왼 2 뒤왼 3 뒤오른
  const I = n => /^(sc\/|px\/|fx\/|g_|st_|px_|pz_)/.test(n)?'img/'+n+'?v=motion1222':DECK.img(n);
  const lv = (e, n, h) => (LV === 'easy' ? e : LV === 'normal' ? n : h);
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const NS = 'http://www.w3.org/2000/svg';
  // pixelfx 시트: [파일, 칸 너비, 칸 높이, 줄당 칸, 칸 수, 기준점 x, y]
  const FX = { snap: ['snap_twinkle', 112, 108, 7, 42, 56, 94], burst: ['star_burst', 112, 108, 7, 42, 56, 94], mark: ['notice_mark', 84, 104, 8, 43, 42, 92],
    dust: ['dust_thud', 128, 88, 5, 28, 64, 72], heart: ['thanks_heart', 56, 60, 7, 36, 28, 52], twinkle: ['dust_twinkle', 112, 108, 7, 42, 56, 94],
    // 늘 도는 것(G.fxLoop): 끝에 fps
    ringMid: ['sound_ring_mid', 80, 80, 5, 24, 40, 40, 20], ringLoud: ['sound_ring_loud', 80, 80, 5, 24, 40, 40, 20], star: ['start_star', 88, 84, 5, 24, 44, 76, 15] };

  function mount(root, def, slide) {
    let stopNow = null;
    const start = () => { stopNow = run(root, def, slide, () => { stopNow && stopNow(); start(); }); };
    start();
    return () => { if (stopNow) stopNow(); stopNow = null; };
  }

  function run(root, def, slide, restart) {
    let alive = true; const tms = new Set(), ivs = new Set(), anims = new Set(), auds = new Map();
    const still = () => DECK.still();
    // 놀이판과 배치, 진행 중인 동작을 같은 발표 동안 보존한다.
    let paused=false;
    const pending=new Set();
    const active=()=>new Promise(resolve=>{ if(alive) paused ? pending.add(resolve) : resolve(); });
    const wait=s=>new Promise(resolve=>{
      if(!alive)return;
      const t=setTimeout(()=>{tms.delete(t);active().then(resolve);},1000*(still()?Math.min(s,.15):s*1.18));
      tms.add(t);
    });
    const every=(ms,fn)=>{const iv=setInterval(()=>{if(alive&&!paused)fn();},ms);ivs.add(iv);return ()=>{clearInterval(iv);ivs.delete(iv);};};
    root._pause=()=>{
      paused=true;
      auds.forEach(a=>a.pause()); notes.forEach(a=>a.pause());
      anims.forEach(a=>{if(a.playState==='running')a.pause();});
    };
    root._resume=()=>{
      paused=false;
      anims.forEach(a=>{if(a.playState==='paused')a.play();});
      pending.forEach(resolve=>resolve());pending.clear();
    };
    const el = (tag, cls, par, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (par || root).appendChild(e); return e; };
    const at = (e, x, y, w, h) => { const st = e.style; st.left = x + 'px'; st.top = y + 'px'; if (w != null) st.width = w + 'px'; if (h != null) st.height = h + 'px'; return e; };
    const btn = (cls, par, html, label, fn) => { const b = el('button', 'pb ' + (cls || ''), par, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', ev => { ev.stopPropagation(); if (!alive || b._dragged || b.disabled) return; fn(ev, b); }); return b; };
    const pic = (name, par, cls) => { const i = el('img', 'pimg ' + (cls || ''), par); i.src = I(name); i.alt = ''; return i; };
    const ani = (e, kf, opt) => {
      const last = kf[kf.length - 1];
      if (still() || !e.animate) { Object.assign(e.style, last); return Promise.resolve(); }
      const a = e.animate(kf, Object.assign({ fill: 'forwards' }, opt,{duration:(opt.duration||0)*1.24})); anims.add(a);
      return a.finished.then(active).then(() => { anims.delete(a); if (!alive) return; Object.assign(e.style, last); a.cancel(); }).catch(() => { anims.delete(a); });
    };
    // 효과음 파일(게임 audio/sfx). 이름마다 하나만 만들어 다시 씀, 나가면 멈추고 비움
    const snd = (n, vol) => { if (DECK.muted || paused || !alive) return; let a = auds.get(n); if (!a) { a = new Audio('audio/sfx/sfx_' + n + '.mp3'); auds.set(n, a); } a.volume = vol == null ? 0.6 : vol; try { a.currentTime = 0; } catch (e) {} const p = a.play(); if (p && p.catch) p.catch(() => {}); };

    // 손맛 1: 음 계단. 실로폰 소리 4개를 돌려 쓰며 높이를 바꿈(차오를수록 높아짐)
    const notes = []; let ni = 0; const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
    const note = (i, vol) => { if (DECK.muted || paused || !alive) return; if (notes.length < 4) { const a = new Audio('audio/sfx/sfx_xylo.mp3'); a.preservesPitch = false; a.mozPreservesPitch = false; a.webkitPreservesPitch = false; notes.push(a); } const a = notes[ni++ % notes.length]; try { a.currentTime = 0; } catch (e) {} a.playbackRate = Math.pow(2, (SCALE[Math.max(0, Math.min(SCALE.length - 1, i))] - 7) / 12); a.volume = vol == null ? 0.45 : vol; const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); };
    // ---- 픽셀 인물: 발끝(x,y)에 서고 발 그림자가 붙음. 앞뒤는 발 높이로 ----
    const sheet = (p, who) => { p.style.backgroundImage = `url("${I('px/walk16_' + who + '.webp')}")`; p.style.backgroundSize = `${18 * CW * p._k}px ${4 * CH * p._k}px`; };   // 16칸 걷기 + 16 서기 + 17 숨(도구/fix_walk.py)
    const frame = (p, col, row) => { p.style.backgroundPosition = `${-col * CW * p._k}px ${-row * CH * p._k}px`; };
    const place = (w, x, y) => { w._x = x; w._y = y; w.style.left = x + 'px'; w.style.top = y + 'px'; w.style.zIndex = 100 + Math.round(y); };
    // 점 하나가 화면 점에 딱 맞게(울퉁불퉁하지 않게) 크기를 조금 맞춤. 차이가 크면(0.8~1.35배 밖) 원래 크기 그대로
    const snapK = (par, k) => { const w = par.offsetWidth, s = w ? par.getBoundingClientRect().width / w * (window.devicePixelRatio || 1) : 0, dot = 2 * k * s; if (!dot) return k; const q = Math.max(1, Math.round(dot)) / dot; return q > .8 && q < 1.35 ? k * q : k; };
    const fig = (par, who, k, x, y, row = 0) => {
      if (par !== fwin) k = snapK(par, k);
      const w = el('div', 'pfig', par); w._who = who; w._row = row; w.setAttribute('aria-hidden', 'true');
      at(el('i', 'pshd', w), -CW * k * 0.24, -CW * k * 0.07, CW * k * 0.48, CW * k * 0.14);
      w.style.setProperty('--standee','url("'+I('pt_'+who+'.webp')+'")');
      const p = el('div', 'px', w); p._k = k; at(p, -CW * k / 2, -CH * k * 0.97, CW * k, CH * k); sheet(p, who); w._p = p;
      place(w, x, y); face(w, row); return w;
    };
    const rowOf = (dx, dy) => (dy >= 0 ? (dx >= 0 ? 0 : 1) : (dx < 0 ? 2 : 3));
    const rest = w => { if (w._br) { w._br.cancel(); anims.delete(w._br); w._br = null; } };
    // 서 있을 때 숨쉬기: 여덟 번(약 20초)만 하고 멈춤. 걷거나 몸짓을 하면 바로 거둠
    const face = (w, row) => {
      const p = w._p, u = CW * p._k; w._row = row; rest(w); sheet(p, w._who); frame(p, STAND, row);
      if (still() || !p.animate) return;
      const X = c => -c * u + 'px', a = p.animate([{ backgroundPositionX: X(STAND), easing: 'step-end' }, { backgroundPositionX: X(STAND + 1), offset: .56, easing: 'step-end' }, { backgroundPositionX: X(STAND) }], { duration: 2500, delay: Math.random() * 900, iterations: 8 });
      w._br = a; anims.add(a); a.onfinish = () => { anims.delete(a); if (w._br === a) w._br = null; };
      if (paused) a.pause();
    };
    // 걷기: 칸은 간 거리로 넘김(한 걸음 두 발 = 점 56개)이라 발이 미끄러지지 않고, 첫걸음과 멈춤은 살짝 천천히. 길이 꺾이는 곳에서는 멈추지 않음
    async function walkTo(w, x, y, speed = 170, row, go = true, end = true) {
      const x0 = w._x, y0 = w._y, dx = x - x0, dy = y - y0, d = Math.hypot(dx, dy); if (d < 1 || !alive) return;
      const r = row == null ? rowOf(dx, dy) : row, p = w._p, k = p._k, u = CW * k, ry = -r * CH * k + 'px'; w._row = r; rest(w); sheet(p, w._who); frame(p, 0, r);
      w.style.zIndex = 100 + Math.round(Math.max(y, y0));
      const am = Math.min(.4, 30 / d), a1 = go ? am : 0, a2 = end ? am : 0, v = 1 / (1 - (a1 + a2) / 2), T = d / speed * 1000 * v;   // 시간 몫 a1·a2 동안 빨라지고 느려짐
      const pos = t => t < a1 ? v * t * t / (2 * a1) : t > 1 - a2 ? 1 - v * (1 - t) * (1 - t) / (2 * a2) : v * (t - a1 / 2);
      const when = q => { const q1 = v * a1 / 2, q2 = 1 - v * a2 / 2; return q < q1 ? Math.sqrt(2 * a1 * q / v) : q > q2 ? 1 - Math.sqrt(2 * a2 * (1 - q) / v) : q / v + a1 / 2; };
      if (!still() && p.animate) {
        const step = 112 * k / 16, n = Math.floor(d / step), c0 = go ? 0 : (w._c || 0), kf = [];
        for (let i = 0; i <= n; i++) kf.push({ backgroundPosition: `${-((c0 + i) % 16) * u}px ${ry}`, offset: Math.min(1, when(i * step / d)), easing: 'step-end' });
        kf.push({ backgroundPosition: `${-((c0 + n) % 16) * u}px ${ry}`, offset: 1 }); w._c = (c0 + n) % 16;
        const f = p.animate(kf, { duration: T * 1.24, fill: 'forwards' }); anims.add(f); w._wk = f;
      }
      const at = q => ({ left: x0 + dx * q + 'px', top: y0 + dy * q + 'px' }), P = [Object.assign(at(0), { easing: a1 ? 'cubic-bezier(.333,0,.667,.333)' : 'linear' })];
      if (a1) P.push(Object.assign(at(pos(a1)), { offset: a1, easing: 'linear' }));
      if (a2) P.push(Object.assign(at(pos(1 - a2)), { offset: 1 - a2, easing: 'cubic-bezier(.333,.667,.667,1)' }));
      P.push(at(1));
      await ani(w, P, { duration: T });
      if (w._wk) { w._wk.cancel(); anims.delete(w._wk); w._wk = null; }
      place(w, x, y); if (alive) { if (end) face(w, r); else frame(p, w._c || 0, r); }
    }
    const walkPath = async (w, pts, speed) => { for (let i = 0; i < pts.length; i++) { if (!alive) return; await walkTo(w, pts[i][0], pts[i][1], speed, null, !i, i === pts.length - 1); } };
    async function act(w, name, dur = 1.1) {
      const signed=w===friend && def.scene==='n7' && ['hello','thanks','okay'].includes(name);
      const gesture=['hello','thanks','okay','wave','reach'].includes(name);
      if(gesture)w.classList.add('gesture');
      else if(w.parentElement!==fwin)hop(w);
      if(signed)fwin.classList.add('signing');
      if (w._who.endsWith('_hs')) { await hop(w); return; }   // 헤드폰 쓴 몸짓 그림은 없어 폴짝만
      rest(w); const p = w._p, k = p._k; p.style.backgroundImage = `url("${I('px/act_' + w._who + '_' + name + '.png')}")`; p.style.backgroundSize = `${9 * CW * k}px ${CH * k}px`; p.style.backgroundPosition = '0px 0px';
      await ani(p, [{ backgroundPosition: '0px 0px' }, { backgroundPosition: `${-9 * CW * k}px 0px` }], { duration: dur * 1000, easing: 'steps(9)' });
      if (!alive) return; p.style.backgroundPosition = `${-8 * CW * k}px 0px`; await wait(signed?1.2:.35); if (alive) face(w, w._row || 0); if(gesture)w.classList.remove("gesture"); if(signed)fwin.classList.remove('signing');
    }
    const hop = w => ani(w._p || w, [{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' });

    // ---- 공통 틀: 단계 칩 · 친구 창 · 말풍선 · 판 · 끝 줄 · 교사 단추 ----
    root.innerHTML = ''; root.dataset.scene=def.scene; if (slide) {slide._answered=false;slide.classList.remove('playing');}
    const CHIPS = def.chips || ['묻기', '바꾸기', '친구가 해요', '친구에게 배워요'];
    const off = def.noFriend ? 1 : 0;
    const chipRow = at(el('div', 'pchips', root), 760, -112, 1130, 74); const chips = CHIPS.map(t => el('div', 'pchip', chipRow, t));
    const chip = n => chips.forEach((c, i) => { c.classList.toggle('on', i === n - off); c.classList.toggle('done', i < n - off); });
    const G = { root, el, at, btn, pic, ani, wait, every, snd, note, rowOf, fig, place, face, walkTo, walkPath, act, hop, alive: () => alive, still, lv, I, chip, rnd };
    let bub = null, fwin = null, friend = null, finger = null;
    if (!def.noFriend) {
      fwin = at(el('button', 'pwin tap', root), 40, 20, 440, 480); fwin.type = 'button'; fwin.setAttribute('aria-label', def.name + '에게 물어보기');
      fwin.style.setProperty('--character','url("'+I('pt_'+def.who+'.webp')+'")'); fwin.classList.add('portrait');
      friend = fig(fwin, def.who, 1.4, 220, 400);   // 발이 이름표 위에 오게(이름표를 가리지 않음)
      at(el('div', 'pname', root, def.name + (def.like ? `<small>${def.like}</small>` : '')), 100, 462, 320, 92);
      bub = at(el('div', 'pbub', root), 24, 580, 470, 260); bub.setAttribute('aria-live', 'polite');
    }
    const board = at(el('div', 'pboard', root), def.noFriend ? 290 : 540, 20, BW, BH);
    board.addEventListener('click', ev => ev.stopPropagation());
    if (def.scene) { const sc = at(el('div', 'pscene', board), 0, 0, BW, def.room ? 603 : BH); sc.style.backgroundImage = `url("${I('sc/' + def.scene + '.webp')}")`; if (def.room) at(el('div', 'pshelf', board), 0, 603, BW, BH - 603); }
    const endP = at(el('div', 'pend', root), def.noFriend ? 440 : 560, 820, def.noFriend ? 1180 : 1300, 100);
    const tb = at(el('div', 'pteach', root), 28, 834);
    btn('small', tb, '처음부터', '미션 처음부터', () => restart());
    const skipB = btn('small', tb, '건너뛰기', '미션 건너뛰기(답 보여 주기)', () => { G.skip = true; DECK.stopVoice(); if (!G.asked) askNow(true); else askedRes(); wait(0.1).then(() => { if (G.finish) G.finish(true); }); });
    G.board = board; G.friend = friend; G.fwin = fwin;
    G.say = (text, vo, who) => { if (!bub) { if (text) DECK.say(String(text).replace(/<[^>]+>/g, ' ')); return vo ? DECK.voice1(vo).then(active) : wait(0.6); } bub.innerHTML = (who ? '<b>' + who + '</b> ' : '') + text; bub.classList.remove('on'); void bub.offsetWidth; bub.classList.add('on'); DECK.say(String(text).replace(/<[^>]+>/g, ' ')); return vo ? DECK.voice1(vo).then(active) : wait(0.6); };
    // 틀림: 까닭 한 마디. 같은 곳 두 번이면 맞는 것에 형광 테두리
    const wrongN = new Map();
    G.no = (key, text, vo, hintEl) => { snd('pk_no', 0.5); const n = (wrongN.get(key) || 0) + 1; wrongN.set(key, n); if (n >= 2 && hintEl) [].concat(hintEl).forEach(h => h && h.classList.add('hint')); return G.say(text, n === 1 ? vo : null); };
    G.ok = () => snd('pk_ok', 0.45);
    G.nudge = e => { if (!e) return; e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge'); };
    G.cap = (text, y) => { let c = board.querySelector('.pcap'); if (!c) c = el('div', 'pcap', board); at(c, 120, y == null ? 690 : y, 1100, 84); c.textContent = text; DECK.say(text); return c; };
    G.svg = (par, cls) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', `0 0 ${BW} ${BH}`); s.setAttribute('class', cls || ''); s.setAttribute('aria-hidden', 'true'); (par || board).appendChild(s); at(s, 0, 0, BW, BH); return s; };
    G.sv = (par, tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); par.appendChild(e); return e; };
    G.bpt = ev => { const r = board.getBoundingClientRect(); return { x: (ev.clientX - r.left) * BW / r.width, y: (ev.clientY - r.top) * BH / r.height }; };
    // 끌기: setPointerCapture라 창에 리스너를 달지 않음. 조금도 안 움직이면 누르기(click)로 처리
    G.drag = (e, o) => {
      e.classList.add('drag'); let st = null;
      e.addEventListener('pointerdown', ev => { if (!alive || !G.asked || (o.can && !o.can())) return; if (ev.button > 0) return; ev.preventDefault(); ev.stopPropagation(); try { e.setPointerCapture(ev.pointerId); } catch (x) {} const p = G.bpt(ev); st = { id: ev.pointerId, x: p.x, y: p.y, moved: false }; if (!o.noLift) { e.classList.add('lift'); snd('pk_lift', 0.5); } if (o.down) o.down(p); });
      e.addEventListener('pointermove', ev => { if (!st || ev.pointerId !== st.id) return; const p = G.bpt(ev); if (!st.moved && Math.hypot(p.x - st.x, p.y - st.y) > 10) { st.moved = true; e.classList.add('dragging'); } if (st.moved && o.move) o.move(p, p.x - st.x, p.y - st.y); });
      const end = ev => { if (!st || ev.pointerId !== st.id) return; const s = st; st = null; e.classList.remove('dragging'); if (e.classList.contains('lift')) { e.classList.remove('lift'); if (s.moved && !o.noLift) G.land(e); } if (s.moved) { e._dragged = true; setTimeout(() => { e._dragged = false; }, 0); } if (o.up && alive) o.up(G.bpt(ev), s.moved); };
      e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
    };
    G.land = e => ani(e, [{ transform: 'scale(1.12,.86)' }, { transform: 'scale(.95,1.06)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
    G.shake = e => e && ani(e, [{ transform: 'translateX(0)' }, { transform: 'translateX(-9px) rotate(-2deg)' }, { transform: 'translateX(8px) rotate(2deg)' }, { transform: 'translateX(-4px)' }, { transform: 'none' }], { duration: 380 });
    // 서랍에서 끌어 꺼내기: 끄는 동안 복제 그림이 손가락을 따라옴. drop(p)가 참이면 놓임, 아니면 사라짐
    G.ghost = (src, html, o) => G.drag(src, {
      can: o.can,
      noLift: true, down(p) { const g = at(el('div', 'pghost lift', board, html), p.x - o.w / 2, p.y - o.h / 2, o.w, o.h); g.style.display = 'none'; src._g = g; },
      move(p) { const g = src._g; if (!g) return; if (g.style.display === 'none') { g.style.display = ''; snd('pk_lift', 0.5); } let q = p; const t = o.near && o.near(p);
        if (t !== src._near) { if (src._near && src._near.el) src._near.el.classList.remove('near'); src._near = t; if (t && t.el) { t.el.classList.add('near'); snd('pk_hover', 0.4); } }
        if (t) q = { x: p.x + (t.x - p.x) * 0.55, y: p.y + (t.y - p.y) * 0.55 }; at(g, q.x - o.w / 2, q.y - o.h / 2); },
      up(p, moved) { const g = src._g; src._g = null; if (src._near && src._near.el) src._near.el.classList.remove('near'); src._near = null; if (!g) return; if (!moved) { g.remove(); return; } if (o.drop(p, g)) g.remove(); else { snd('pk_fade', 0.35); } if (g.isConnected) ani(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).then(() => g.remove()); }
    });
    G.fx = (k, x, y, par, sc = 2) => {
      if (still() || !alive) return; const [n, fw, fh, cols, N, px, py] = FX[k];
      const e = at(el('div', 'pfx', par || board), x - px * sc, y - py * sc, fw * sc, fh * sc);
      e.style.backgroundImage = `url("${I('fx/' + n + '.png')}")`; e.style.backgroundSize = `${cols * fw * sc}px auto`;
      let i = 0; const stop = every(41, () => { if (i >= N) { stop(); e.remove(); return; } e.style.backgroundPosition = `${-(i % cols) * fw * sc}px ${-Math.floor(i / cols) * fh * sc}px`; i++; });
    };
    // 늘 도는 pixelfx(요소 크기에 맞춰 늘어남). 움직임 줄이기면 첫 칸만 보임. 타이머는 every라 장면이 끝나면 함께 멈춤
    G.fxLoop = (e, k) => {
      e.classList.add('pfxl'); let i = 0, cur = null, stop = () => {};
      const pos = () => { const [, , , cols, N] = FX[cur], rows = Math.ceil(N / cols), c = i % cols, r = Math.floor(i / cols); e.style.backgroundPosition = `${cols > 1 ? c / (cols - 1) * 100 : 0}% ${rows > 1 ? r / (rows - 1) * 100 : 0}%`; };
      const set = k => { if (k === cur) return; cur = k; const [n, , , cols, N, , , fps] = FX[k]; e.style.backgroundImage = `url("${I('fx/' + n + '.png')}")`; e.style.backgroundSize = `${cols * 100}% ${Math.ceil(N / cols) * 100}%`; i = 0; pos(); stop(); if (!still()) stop = every(1220 / fps, () => { i = (i + 1) % N; pos(); }); };
      set(k); return { set, stop: () => stop() };
    };
    // 날려 보내기(복제 그림이 a → b), 판 좌표
    G.flyTo = async (html, x0, y0, x1, y1, w, h) => { const f = at(el('div', 'pghost fly', board, html), x0 - w / 2, y0 - h / 2, w, h); await ani(f, [{ left: (x0 - w / 2) + 'px', top: (y0 - h / 2) + 'px' }, { left: (x1 - w / 2) + 'px', top: (y1 - h / 2) + 'px' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)' }); f.remove(); };
    G.mid = e => ({ x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2 });
    // 고르기 판(배워요 단계): 맞는 것을 누르면 풀림. 건너뛰기면 바로 정답
    G.quiz = (q, opts, o = {}) => new Promise(res => {
      const p = at(el('div', 'pquiz', board), o.x == null ? 120 : o.x, o.y == null ? 70 : o.y, o.w || 1100, o.h || 560);
      if (o.img) { const qi = el('img', 'pqimg', p); qi.src = I(o.img); qi.alt = o.imgAlt || ''; }
      el('div', 'pqq', p, q); const row = el('div', 'pqrow', p); let done = false;
      const bs = opts.map((op, i) => btn('popt2', row, (op.img ? `<img src="${I(op.img)}" alt="">` : '') + `<em>${op.t}</em>`, op.t, async () => {
        if (done) return;
        if (!op.ok) { b0(i).classList.add('nope'); await G.no('q:' + q, op.no || '다시 생각해 봐요', op.nvo, bs.filter((x, j) => opts[j].ok)); return; }
        done = true; G.finish = null; bs[i].classList.add('ok'); G.ok(); const m = G.mid(p); G.fx('snap', m.x, m.y + 60);
        if (op.say) await G.say(op.say, op.vo); else await wait(0.7);
        p.remove(); res(op);
      }));
      const b0 = i => bs[i];
      const auto = () => { const i = opts.findIndex(x => x.ok); if (i >= 0 && !done) bs[i].click(); };
      G.finish = auto; if (G.skip) wait(0.3).then(auto);
    });

    // ---- 묻기 ----
    if(bub){bub.classList.add('on');bub.textContent=({n2:'어떤 소리가 불편한지 미루에게 먼저 물어봐요.',n4:'가게에 들어가려면 무엇이 필요할까요? 누리에게 물어봐요.',n7:'어디에 서면 잘 보일까요? 나루에게 물어봐요.'})[def.scene]||'친구의 이야기를 들어 봐요.'}
    if(def.tog&&!def.noFriend){endP.classList.add('on','tog');endP.innerHTML='<span><b>먼저</b> 왼쪽 친구 그림을 눌러 이야기를 들어요.</span>'}
    let askedRes; const asked = new Promise(r => { askedRes = r; });
    let A = { text: '' };
    async function askNow(quiet) {
      if (G.asked) return; G.asked = true; fwin && fwin.classList.add('asked'); if (finger) finger.remove();
      board.inert=false; chip(1); board.classList.remove('wait'); slide && slide.classList.add('playing');
      if (def.tog) { endP.innerHTML = '<span><b>다 같이</b> ' + def.tog + '</span>'; endP.classList.add('on', 'tog'); }
      askedRes();   // 듣는 동안에도 바로 해 볼 수 있게
      if (!quiet) { G.say(A.text, A.vo); if (A.act && friend) act(friend, A.act, 1.2); }
      else if (bub) { bub.innerHTML = A.text; bub.classList.add('on'); }
    }
    if (fwin) {
      board.inert=true; chip(0); board.classList.add('wait');
      fwin.addEventListener('click', ev => { ev.stopPropagation(); if (!alive) return; if (G.asked) { G.say(G.reask || A.text, G.reask ? G.reaskVo : A.vo); if (G.onReask) G.onReask(); else if (A.act) act(friend, A.act, 1.2); } else askNow(); });
      board.addEventListener('pointerdown', ev => { if (!G.asked) { ev.stopPropagation(); G.nudge(fwin); } }, true);
      wait(3).then(() => { if (!G.asked) { finger = at(el('img', 'pfinger', root), 330, 300, 150, 110); finger.src = I('hand_point.webp'); finger.alt = ''; } });
    } else { G.asked = true; chip(1); askedRes(); }

    // ---- 진행 ----
    (async () => {
      def.setup(G); A = typeof def.ask === 'function' ? def.ask(G) : (def.ask || A);
      await asked; if (!alive) return;
      const pp = def.play(G); if (G.skip && G.finish) G.finish(true); await pp; if (!alive) return;
      G.finish = null;
      chip(2); await def.doIt(G); if (!alive) return;
      chip(3); if (def.teach) await def.teach(G); if (!alive) return;
      G.finish = null; skipB.disabled = true;
      chips.forEach(c => { c.classList.remove('on'); c.classList.add('done'); });
      const E = typeof def.end === 'function' ? def.end(G) : def.end;
      endP.classList.remove('tog'); endP.innerHTML = '<span>' + E.text + '</span>'; endP.classList.add('on'); snd('pk_clear', 0.5); DECK.say(E.text);
      if (slide) { slide._answered = true; slide.classList.remove('playing'); }
      await DECK.voice1(E.vo);
    })();

    return () => {
      alive = false; pending.clear(); tms.forEach(clearTimeout); tms.clear(); ivs.forEach(clearInterval); ivs.clear();
      anims.forEach(a => { try { a.cancel(); } catch (e) {} }); anims.clear();
      auds.forEach(a => { try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} }); auds.clear();
      notes.forEach(a => { try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} }); notes.length = 0;
      DECK.stopVoice(); root.innerHTML = '';
    };
  }

  // 점과 선분 거리, 선분 위 위치(0~1)
  const segT = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy; let t = ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / L2; t = Math.max(0, Math.min(1, t)); return { t, d: Math.hypot(p.x - (a[0] + dx * t), p.y - (a[1] + dy * t)) }; };
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // ==================== 놀이 데이터 ====================
  const G_ = {};

  // N1 해솔이의 길 (끌어 치우기 + 손가락으로 노란 길 긋기 + 꺾이는 곳 고르기)
  G_.n1 = { name: '해솔', like: '도서관 사서예요', tog: '「막대는 곧장, 점은 멈춰!」 손으로 따라 해요', who: 'haesol', scene: 'n1', ground: 'ground_path', chips: ['묻기', '블록 깔기', '해솔이가 걸어요', '해솔이에게 배워요'],
    ask: { text: '길에 물건이 있으면 지팡이에 걸려요. 노란 길을 이어 줄래요?', vo: 'n1_ask', act: 'call' },
    end: { text: '해솔이가 혼자 도서관까지 걸어갔어요', vo: 'n1_end' },
    // 12/3 선생님: 처음 판처럼 도서관 앞까지 블록 칸을 하나씩 까는 방식(레이아웃은 지금 장면 방식)
    setup(G) {
      const B = G.board, P = [[70, 462], [440, 525], [760, 262]], CS = 66, hard = LV === 'hard', easy = LV === 'easy';
      G.at(G.el('div', 'pdest', B, '도서관'), 680, 150, 170, 60);
      const seg = (a, b) => ({ a, b, deg: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI });
      const S0 = seg(P[0], P[1]), S1 = seg(P[1], P[2]);
      // 길 칸 11개: 곧은 길 5 + 꺾이는 곳 1 + 곧은 길 5
      const spec = [0.1, 0.28, 0.46, 0.64, 0.82].map(t => [S0, t]).concat([[null, 0]], [0.16, 0.33, 0.5, 0.67, 0.84].map(t => [S1, t]));
      const EMPTY = lv([2, 5, 7], [1, 3, 5, 7, 9], [1, 2, 3, 5, 6, 8, 9]);
      const C = spec.map(([s, t], i) => {
        const pos = s ? lerp(s.a, s.b, t) : P[1], need = s ? 'line' : 'dot', deg = s ? s.deg : 0, pre = !EMPTY.includes(i);
        const c = { i, x: pos[0], y: pos[1], need, deg, pre, type: pre ? need : null, rot: 0, done: pre, block: null };
        c.el = G.btn('pcell1' + (pre ? ' pre' : ''), B, '', '', () => tapCell(c)); G.at(c.el, c.x - CS / 2, c.y - CS / 2, CS, CS);
        c.el.style.transform = `rotate(${deg}deg)`; if (pre) c.el.disabled = true;
        draw(c); return c;
      });
      function draw(c) {
        const ok = c.type === c.need && (c.need !== 'line' || c.rot % 180 === 0);
        c.el.innerHTML = c.type ? `<img src="${G.I('g_block_' + c.type + '_top.webp')}" alt="" style="transform:rotate(${c.type === 'line' ? 90 + c.rot : 0}deg)">` + (hard && c.type === 'line' && !ok ? '<i class="turn">눌러서 돌려요</i>' : '')
          : (easy ? `<img class="ghost" src="${G.I('g_block_' + c.need + '_top.webp')}" alt="" style="transform:rotate(${c.need === 'line' ? 90 : 0}deg)">` : '');
        c.el.setAttribute('aria-label', c.type ? (c.type === 'line' ? '막대 블록' : '점 블록') + (ok ? ', 맞아요' : ', 돌려야 해요') : (c.block ? '물건이 막은 칸' : '빈칸') + (G.sel ? ', 눌러서 놓기' : ''));
        return ok;
      }
      // 길을 막은 물건: [이름, 그림, 칸, 너비, 높이, 치울 자리]
      const OB = [['자전거', 'g_tiles_bike.webp', lv(2, 3, 3), 150, 82, [560, 660]], ['화분', 'g_tiles_pot.webp', 7, 84, 84, [640, 440]], ['입간판', 'g_i7_guide_longtext.webp', 9, 92, 92, [250, 650]]].slice(0, lv(1, 2, 3));
      const obs = OB.map(([nm, im, ci, w, h, home]) => {
        const c = C[ci], o = { nm, c, w, h, home, cleared: false, x: c.x, y: c.y + 20 }; c.block = o; draw(c);
        o.el = G.btn('pobs2', B, `<img src="${G.I(im)}" alt="">`, nm + ' 길 밖으로 치우기', () => clear(o, true));
        G.at(o.el, o.x - w / 2, o.y - h + 16, w, h);
        G.drag(o.el, { can: () => !o.cleared,
          move(p, dx, dy) { G.at(o.el, o.x - w / 2 + dx, o.y - h + 16 + dy); },
          up(p, moved) { if (!moved) return; const d = Math.min(segT(p, S0.a, S0.b).d, segT(p, S1.a, S1.b).d); if (d > 70) { o.x = p.x; o.y = p.y + h / 2 - 16; clear(o, false); } else { G.ani(o.el, [{ left: o.el.style.left, top: o.el.style.top }, { left: (o.x - w / 2) + 'px', top: (o.y - h + 16) + 'px' }], { duration: 300 }); G.say('길 밖 풀밭에 두어요'); } } });
        return o;
      });
      async function clear(o, fly) {
        if (!G.asked || o.cleared) return; o.cleared = true; o.el.classList.add('done'); o.el.setAttribute('aria-label', o.nm + ', 치웠어요');
        if (fly) { o.x = o.home[0]; o.y = o.home[1]; await G.ani(o.el, [{ left: o.el.style.left, top: o.el.style.top }, { left: (o.x - o.w / 2) + 'px', top: (o.y - o.h + 16) + 'px' }], { duration: 520, easing: 'ease-in-out' }); }
        G.snd('kung', 0.4); G.fx('dust', o.x, o.y + 10, B, 1.2); o.el.style.zIndex = 100 + Math.round(o.y); o.c.block = null; draw(o.c); placeTip();
      }
      // 블록 서랍: 끌어다 칸에 놓기(자석). 눌러서 고른 뒤 칸을 눌러도 됨(키보드)
      const tray = G.at(G.el('div', 'ptray1', B), 960, 560, 360, 210); G.el('b', '', tray, '블록 서랍');
      const KB = [['line', '막대 블록'], ['dot', '점 블록']];
      const tb = KB.map(([k, nm]) => {
        const b = G.btn('pblk1', tray, `<img src="${G.I('g_block_' + k + '_top.webp')}" alt=""><em>${nm}</em>`, nm + ' 고르기', () => { G.sel = k; tb.forEach(x => x.classList.toggle('sel', x === b)); G.snd('click', 0.35); C.forEach(draw); });
        G.ghost(b, `<img src="${G.I('g_block_' + k + '_top.webp')}" alt="" style="transform:rotate(${k === 'line' ? 90 : 0}deg)">`, { w: CS, h: CS, can: () => !G.st.walking,
          near: p => { const c = nearest(p, 90); return c ? { x: c.x, y: c.y, el: c.el } : null; },
          drop(p) { const c = nearest(p, 80); if (!c) return false; put(c, k); return true; } });
        return b;
      });
      const nearest = (p, r) => { let m = null, md = r; C.forEach(c => { if (c.done && !c.block) return; const d = Math.hypot(p.x - c.x, p.y - c.y); if (d < md) { md = d; m = c; } }); return m; };
      function put(c, k) {
        if (!G.asked || c.done) return;
        if (c.block) { G.shake(c.block.el); G.snd('kung', 0.3); return G.no('clear', '먼저 길 위의 물건을 치워 줄래요?', 'n1_clear', c.block.el); }
        if (k !== c.need) { G.shake(c.el); return G.no('c' + c.i, c.need === 'dot' ? '여기는 꺾이는 곳이에요. 점 블록이 필요해요.' : '여기는 곧은 길이에요. 막대 블록이 필요해요.', c.need === 'dot' ? 'n1_dot' : 'n1_line', tb[c.need === 'line' ? 0 : 1]); }
        c.type = k; c.rot = hard && k === 'line' ? 90 : 0; G.land(c.el); G.fx('dust', c.x, c.y + 26, B, 0.7);
        if (draw(c)) fit(c); else { G.snd('pk_drop', 0.5); G.say('막대가 길과 같은 쪽을 보게 돌려 주세요.', 'n1_turn'); }
      }
      function fit(c) {
        c.done = true; c.el.classList.add('ok'); c.el.disabled = true; G.snd('pk_slot', 0.45);
        const n = C.filter(x => !x.pre && x.done).length; G.note(n + 1); G.fx('snap', c.x, c.y + 30, B, 0.9);
        if (c.need === 'dot') { G.snd('xylo', 0.45); G.fx('twinkle', c.x, c.y + 30, B, 1.2); }
        placeTip(); G.check && G.check();
      }
      function tapCell(c) {
        if (!G.asked || c.done) return;
        if (c.type === 'line' && hard) { c.rot = (c.rot + 90) % 180; G.snd('pk_tick', 0.5); if (draw(c)) fit(c); return; }
        if (!G.sel) { tb.forEach(t => G.nudge(t)); return G.say('블록 서랍에서 블록을 끌어 와요'); }
        put(c, G.sel);
      }
      // 다음에 채울 칸 위에 반짝이는 별(pixelfx)
      const tip = G.at(G.el('div', 'pstart', B), 0, 0, 120, 114); G.fxLoop(tip, 'star');
      function placeTip() { const c = C.find(c => !c.done && !c.block); if (!c) { tip.style.display = 'none'; return; } tip.style.display = ''; G.at(tip, c.x - 60, c.y - 100); }
      placeTip();
      G.st = { C, obs, clear, P, tip, draw, fit };
    },
    play(G) { return new Promise(res => {
      const st = G.st;
      G.check = () => { if (st.C.every(c => c.done && !c.block)) res(); };
      G.finish = async () => { for (const o of st.obs) if (!o.cleared) await st.clear(o, true); st.C.forEach(c => { if (!c.done) { c.type = c.need; c.rot = 0; st.draw(c); st.fit(c); } }); res(); };
    }); },
    async doIt(G) {
      const B = G.board, P = G.st.P; G.st.walking = true; G.st.tip.remove();
      const h = G.fig(B, 'haesol', 0.62, P[0][0], P[0][1], 0); G.cap('해솔이가 지팡이로 노란 블록을 짚으며 걸어가요');
      let k = 0; const stop = G.every(380, () => G.snd(k++ % 2 ? 'tap' : 'step1', 0.4));
      await G.walkTo(h, P[1][0], P[1][1], 120); stop();
      G.snd('xylo', 0.5); G.fx('mark', P[1][0], P[1][1] - 150, B, 1.2); await G.act(h, 'braille', 1.2);
      const stop2 = G.every(380, () => G.snd(k++ % 2 ? 'tap' : 'step2', 0.4));
      await G.walkTo(h, P[2][0], P[2][1], 120); stop2(); G.snd('door', 0.5);
      await G.act(h, 'joy', 1.2); G.fx('heart', P[2][0], P[2][1] - 170, B, 2);
      G.st.h = h;
    },
    async teach(G) {
      const B = G.board; G.cap('해솔이가 알려 줘요: 블록마다 뜻이 있어요');
      const pn = G.at(G.el('div', 'pquiz', B), 220, 70, 900, 540); G.el('div', 'pqq', pn, '블록을 눌러 뜻을 들어 봐요'); const row = G.el('div', 'pqrow', pn);
      const said = new Set();
      await new Promise(res => {
        G.say('막대 블록은 곧장, 점 블록은 멈춰서 살펴요. 하나씩 눌러 볼래요?', 'n1_teach');
        const T = [['line', '막대 블록', '곧장 가요', 'tap'], ['dot', '점 블록', '멈춰서 살펴요', 'xylo']];
        const bs = T.map(([k, nm, mean, s]) => G.btn('popt2', row, `<img src="${G.I('g_block_' + k + '_top.webp')}" alt=""><em>${nm}</em><small>${mean}</small>`, nm + ': ' + mean, (ev, b) => {
          G.snd(s, 0.55); b.classList.add('ok'); G.say(mean, null, '해솔:'); said.add(k); if (said.size === 2) G.wait(1.2).then(res);
        }));
        G.finish = () => { bs.forEach(b => b.click()); }; if (G.skip) G.finish();
      });
      pn.remove();
    } };

  // N2 미루의 조용한 무대 (다이얼 돌려 소리 줄이기 → 미루가 편한 방법은 물어서 고르기)
  G_.n2 = { name: '미루', like: '살살 치는 리듬을 좋아해요', tog: '미루가 원하는 소리 크기를 함께 찾아요', who: 'miru', scene: 'n2', chips: ['묻기', '소리 줄이기', '미루가 골라요', '미루에게 배워요'],
    ask: { text: '갑자기 큰 소리가 나면 귀가 아파. 조용한 길을 같이 만들어 줄래?', vo: 'n2_ask', act: 'nod' },
    end(G) { return G.st.pref === 'hp' ? { text: '미루가 헤드폰을 쓰고 공연을 봤어요', vo: 'n2_end_hp' } : { text: '미루가 조용한 쉼터에서 쉬었어요', vo: 'n2_end_rest' }; },
    setup(G) {
      const B = G.board, pref = G.rnd(['hp', 'rest']);
      G.at(G.el('div','howPC',B,'두 소리를 줄여요. 다이얼을 누르거나 좌우 방향키를 써요.'),20,18);
      G.at(G.el('div', 'pdest', B, '쉼터'), 1140, 120, 130, 56);
      const miru = G.fig(B, 'miru', 0.6, 1010, 640, 2);
      // 소리 나는 것: [이름, 그림, 중심, 크기, 처음 소리, 가장 작게, 다이얼 자리]
      const SRC = [['스피커', 'pz_speaker.png', [760, 330], [149, 136], 9, 0, [782, 422]], ['북', 'px_drum.png', [400, 420], [122, 122], 8, 5, [250, 470]]];
      const srcs = SRC.map(([nm, im, c, sz, v0, min, dp]) => {
        const s = { nm, c, v: v0, min };
        s.ring = G.at(G.el('div', 'pring', B), c[0], c[1], 0, 0); s.rfx = G.fxLoop(s.ring, 'ringMid');
        const ii = G.el('img', 'psrc', B); ii.src = G.I(im); ii.alt = ''; G.at(ii, c[0] - sz[0] / 2, c[1] - sz[1] / 2, sz[0], sz[1]);
        const d = G.at(G.el('div', 'pdial', B), dp[0], dp[1], 150, 190); G.el('b', '', d, nm + ' 소리');
        s.k = G.el('button', 'pb pknob', d); s.k.type = 'button'; s.k.setAttribute('role', 'slider'); s.k.setAttribute('aria-label', nm + ' 소리 크기'); s.k.setAttribute('aria-valuemin', s.min); s.k.setAttribute('aria-valuemax', 10);
        s.ind = G.el('i', '', s.k);
        s.d = d; return s;
      });
      let drumSaid = false;
      const show = s => { const r = 50 + s.v * 26; G.at(s.ring, s.c[0] - r, s.c[1] - r, r * 2, r * 2); s.ring.classList.toggle('loud', s.v > 3); s.rfx.set(s.v > 3 ? 'ringLoud' : 'ringMid'); s.ring.classList.toggle('mid', s.v > 1 && s.v <= 3 || (s.min && s.v === s.min)); s.ring.style.opacity = s.v === 0 ? 0 : 1; s.ind.style.transform = `rotate(${-135 + s.v * 27}deg)`; s.k.dataset.volume=String(s.v); s.k.setAttribute('aria-valuenow', s.v); s.k.setAttribute('aria-valuetext', s.v + ' / 10'); };
      const setV = (s, v) => {
        v = Math.max(0, Math.min(10, Math.round(v)));
        if (v < s.min) { v = s.min; if (!drumSaid) { drumSaid = true; G.say('북은 더 작게는 못 친대. 그래도 아직 시끄러워.', 'n2_drum'); } }
        if (v !== s.v) { s.v = v; G.snd('pk_tick', 0.55); G.note(v, 0.2); show(s); G.check && G.check(); if (v <= 3 && s === srcs[0]) G.fx('twinkle', s.c[0], s.c[1] + 40, B, 0.8); }
      };
      srcs.forEach(s => {
        show(s);
        const cx = () => { const m = G.mid(s.d); return { x: m.x, y: s.d.offsetTop + 40 + 60 }; };
        G.drag(s.k, { noLift: true, move(p) { const c = cx(); let a = Math.atan2(p.x - c.x, -(p.y - c.y)) * 180 / Math.PI; a = Math.max(-135, Math.min(135, a)); setV(s, (a + 135) / 27); },
          up(p, moved) { if (!moved) setV(s, s.v - 2); } });
        s.k.addEventListener('keydown', ev => { const k = ev.key; if (k === 'ArrowLeft' || k === 'ArrowDown') setV(s, s.v - 1); else if (k === 'ArrowRight' || k === 'ArrowUp') setV(s, s.v + 1); else if (k === 'Enter' || k === ' ') setV(s, s.v - 2); else return; ev.preventDefault(); ev.stopPropagation(); });
      });
      // 소리가 크면 미루 머리 위에 느낌표
      const fret = G.every(1600, () => { if (srcs[0].v > 3 && G.asked) G.fx('mark', miru._x, miru._y - 170, B, 1); });
      G.st = { pref, miru, srcs, setV, fret };
    },
    play(G) { return new Promise(res => {
      const st = G.st, B = G.board; let step = 1;
      G.check = () => { if (step !== 1 || st.srcs[0].v > 3 || st.srcs[1].v > st.srcs[1].min) return; step = 2; st.fret(); G.ok(); tray(); };
      const PREF = { hp: ['나는 헤드폰을 쓰면 편해.', 'n2_pref_hp'], rest: ['나는 조용한 쉼터에 가 있으면 편해.', 'n2_pref_rest'] };
      function tray() {
        if(B.contains(document.activeElement))G.fwin.focus({preventScroll:true});
        B.querySelectorAll('.pdial,.howPC').forEach(el=>el.hidden=true);
        G.reask = PREF[st.pref][0]; G.reaskVo = PREF[st.pref][1];
        G.say('스피커는 줄였는데 북 소리가 남았어요. 미루에게 어떻게 하면 편한지 물어봐요');
        G.nudge(G.fwin); G.fwin.classList.add('askme');
        const pn = G.at(G.el('div', 'ptray2', B), 20, 560, 640, 210); G.el('b', '', pn, '미루에게 건네요');
        const O = [['hp', '헤드폰', 'g_item_headphones.webp'], ['rest', '쉼터 가는 길', 'g_place_s2rest.webp']];
        const bs = O.map(([k, nm, im]) => G.btn('pgive', pn, `<img src="${G.I(im)}" alt=""><em>${nm}</em>`, nm + ' 건네기', async (ev, b) => {
          const m = G.mid(b); await G.flyTo(`<img src="${G.I(im)}" alt="">`, pn.offsetLeft + m.x, pn.offsetTop + m.y, st.miru._x, st.miru._y - 80, 110, 110);
          if (k !== st.pref) return G.no('pref', k === 'hp' ? '고마워. 그런데 나는 헤드폰보다 쉼터가 더 편해.' : '고마워. 그런데 나는 쉼터보다 헤드폰이 더 편해.', k === 'hp' ? 'n2_wrong_hp' : 'n2_wrong_rest', bs[O.findIndex(o => o[0] === st.pref)]);
          G.ok(); G.fwin.classList.remove('askme'); G.onReask=null; pn.remove(); res();
        }));
        st.pn = pn; st.bs = bs; st.O = O;
        const waitForReply=()=>{
          if (!G.skip && !st.askedAgain) { G.nudge(G.fwin);G.say('먼저 미루를 눌러 어떤 방법이 편한지 물어봐요.');return false; }
          return true;
        };
        G.onReask=()=>{st.askedAgain=true;G.fwin.classList.remove('askme');};
        bs.forEach(b=>b.addEventListener('click',ev=>{if(!waitForReply())ev.stopImmediatePropagation();},true));
      }
      G.finish = () => { st.srcs.forEach(s => st.setV(s, s.min)); if (step === 1) G.check(); if (st.pn && st.pn.parentNode) { G.fwin.classList.remove('askme'); st.pn.remove(); } res(); };
    }); },
    async doIt(G) {
      const st = G.st, B = G.board, m = st.miru;
      if (st.pref === 'hp') {
        m._who = 'miru_hs'; G.face(m, 0); G.fx('snap', m._x, m._y - 120, B, 1); await G.wait(.5);   // 헤드폰을 쓴 걷기 그림으로 바꿈
        G.cap('미루가 헤드폰을 쓰고 무대 앞 의자로 가요'); await G.walkTo(m, 860, 560, 130); G.face(m, 2);
      } else { G.cap('미루가 조용한 쉼터로 걸어가요'); await G.walkPath(m, [[1120, 520], [1160, 360]], 130); }
      await G.act(m, 'joy', 1.2); G.fx('heart', m._x, m._y - 170, B, 2);
    },
    teach(G) {
      G.cap('미루가 알려 줘요: 힘들 때 보여 주는 카드');
      G.say('힘들 때 나는 이 카드를 보여 줘. 무슨 뜻일까?', 'n2_teach');
      return G.quiz('미루가 이 카드를 보여 주면?', [{ t: '조용한 곳에서 쉬고 싶어요', img: 'guide_rest.webp', ok: true, say: '맞아. 그럴 땐 잠깐 쉬게 해 줘.', vo: 'n2_teach_ok' }, { t: '같이 큰 소리로 놀자', img: 'card_together.webp', no: '다시 볼까? 이 카드는 쉬고 싶다는 뜻이야.' }], { img: 'card_rest.webp', imgAlt: '쉬고 싶어요 카드' });
    } };

  // N3 하랑이네 찻집 (끌어다 그림 메뉴판 만들기 → 하랑이가 그림 카드로 주문 → 카드로 대답)
  G_.n3 = { name: '하랑', like: '찻집에서 일해요', tog: '하랑이 카드를 보고 같은 음식을 손가락으로 가리켜요', who: 'harang', scene: 'n3', room: true, ground: 'ground_floor', chips: ['묻기', '메뉴판 만들기', '하랑이가 주문해요', '카드로 대답해요'],
    ask: { text: '<img class="cardi" src="' + I('card_yes.webp') + '" alt="">(그림 카드) 나는 그림 카드로 말해. 그림 메뉴판이 있으면 혼자 주문해.', act: 'card' },
    end: { text: '하랑이가 그림 메뉴판으로 혼자 주문했어요', vo: 'n3_end' },
    setup(G) {
      const B = G.board, N = lv(2, 3, 3);
      const FOOD = [['bread', '빵'], ['tea', '차'], ['juice', '주스'], ['milk', '우유'], ['cake', '케이크']].slice(0, lv(3, 4, 5));
      const menu = G.at(G.el('div', 'pmenu', B), 740, 16, 300, 70 + N * 96); G.el('b', '', menu, '그림 메뉴판');
      const slots = []; for (let i = 0; i < N; i++) slots.push({ k: null, el: G.at(G.el('div', 'pms', menu), 20, 62 + i * 96, 260, 86) });
      G.el('div', 'pstripl', B, '오늘 파는 것을 끌어서 메뉴판에 붙여요').style.cssText = 'left:24px;top:606px';
      const fw = 190, fg = (BW - 40 - FOOD.length * fw) / Math.max(1, FOOD.length - 1);
      const foods = FOOD.map(([k, nm], i) => {
        const b = G.btn('pfood', B, `<img src="${G.I('f_' + k + '.webp')}" alt=""><em>${nm}</em>`, nm + ' 메뉴판에 붙이기', () => put(k));
        G.at(b, 20 + i * (fw + fg), 650, fw, 130); b._k = k;
        G.ghost(b, `<img src="${G.I('f_' + k + '.webp')}" alt="">`, { w: 120, h: 92, can: () => !b.classList.contains('used') && !G.st.full, near: p => { const r = menu; if (p.x > r.offsetLeft - 80 && p.x < r.offsetLeft + r.offsetWidth + 80 && p.y > r.offsetTop - 80 && p.y < r.offsetTop + r.offsetHeight + 80) { const s = slots.find(s => !s.k); return s ? { x: r.offsetLeft + 150, y: r.offsetTop + s.el.offsetTop + 43, el: s.el } : null; } return null; },
          drop(p) { const r = { x: menu.offsetLeft, y: menu.offsetTop, w: menu.offsetWidth, h: menu.offsetHeight }; if (p.x > r.x - 40 && p.x < r.x + r.w + 40 && p.y > r.y - 40 && p.y < r.y + r.h + 40) { put(k, true); return true; } return false; } });
        return b;
      });
      function put(k, here) {
        if (!G.asked || G.st.full) return; const b = foods.find(f => f._k === k); if (b.classList.contains('used')) return;
        const s = slots.find(s => !s.k); if (!s) return; s.k = k; b.classList.add('used'); b.setAttribute('aria-label', FOOD.find(f => f[0] === k)[1] + ', 붙였어요');
        s.el.innerHTML = `<img src="${G.I('f_' + k + '.webp')}" alt=""><em>${FOOD.find(f => f[0] === k)[1]}</em>`; s.el.classList.add('has'); G.land(s.el);
        G.snd('pk_drop', 0.55); G.note(slots.filter(x => x.k).length * 2); G.fx('snap', menu.offsetLeft + 150, menu.offsetTop + s.el.offsetTop + 40, B, 0.9);
        if (slots.every(s => s.k)) { G.st.full = true; G.ok(); G.check && G.check(); }
      }
      G.st = { slots, foods, put, menu, FOOD, full: false };
    },
    play(G) { return new Promise(res => {
      const st = G.st, B = G.board;
      let busy = false;
      G.check = async () => {
        if (busy) return; busy = true;
        st.foods.forEach(f => { f.disabled = true; });
        const h = G.fig(B, 'harang', 0.62, 165, 300, 0); st.h = h; G.snd('door', 0.5);
        await G.walkPath(h, [[560, 480], [1080, 440]], 150); G.face(h, 1);
        const ords = st.slots.map(s => s.k).sort(() => Math.random() - 0.5).slice(0, lv(1, 1, 2));
        for (const want of ords) {
          if (!G.alive()) return;
          await order(h, want);
        }
        res();
      };
      async function order(h, want) {
        const card = G.at(G.el('div', 'pord3', B), h._x - 90, h._y - 300, 180, 140); card.innerHTML = `<img src="${G.I('g_card_' + want + '.webp')}" alt="그림 카드: ${st.FOOD.find(f => f[0] === want)[1]}">`;
        G.act(h, 'card', 1.1); G.snd('pk_card', 0.5);
        G.say('하랑이가 그림 카드로 주문해요. 메뉴판에서 같은 것을 눌러 줘요');
        await new Promise(r => {
          st.slots.forEach(s => {
            s.el.classList.add('serve'); s.el.setAttribute('role', 'button'); s.el.tabIndex = 0;
            s.fn = async ev => {
              if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); ev.stopPropagation();
              if (s.k !== want) { card.innerHTML = `<img src="${G.I('card_no.webp')}" alt="그림 카드: 아니요">`; G.no('ord' + want, '(그림 카드) 아니요. 카드 그림을 다시 봐요', null, st.slots.find(x => x.k === want).el); await G.wait(1.2); card.innerHTML = `<img src="${G.I('g_card_' + want + '.webp')}" alt="">`; return; }
              st.slots.forEach(x => { x.el.classList.remove('serve'); x.el.removeEventListener('click', x.fn); x.el.removeEventListener('keydown', x.fn); x.el.removeAttribute('role'); x.el.tabIndex = -1; });
              G.finish = null; G.ok(); await G.flyTo(`<img src="${G.I('f_' + want + '.webp')}" alt="">`, st.menu.offsetLeft + 150, st.menu.offsetTop + s.el.offsetTop + 40, h._x, h._y - 90, 120, 92);
              card.remove(); G.fx('heart', h._x, h._y - 170, B, 2); r();
            };
            s.el.addEventListener('click', s.fn); s.el.addEventListener('keydown', s.fn);
          });
          G.finish = () => { const s = st.slots.find(x => x.k === want); s.fn({ type: 'click', preventDefault() {}, stopPropagation() {} }); };
          if (G.skip) G.finish();
        });
      }
      G.finish = () => { st.slots.forEach(s => { if (!s.k) { const f = st.foods.find(f => !f.classList.contains('used')); if (f) st.put(f._k); } }); };
    }); },
    async doIt(G) { const h = G.st.h; G.cap('하랑이가 그림 메뉴판을 보고 혼자 주문했어요'); await G.act(h, 'joy', 1.2); },
    async teach(G) {
      G.cap('하랑이가 「고마워」 카드를 보여 줘요');
      const h = G.st.h, c = G.at(G.el('div', 'pord3', G.board), h._x - 90, h._y - 300, 180, 140); c.innerHTML = `<img src="${G.I('card_thanks.webp')}" alt="그림 카드: 고마워">`;
      await G.quiz('나도 카드로 대답해요', [{ t: '괜찮아', img: 'card_okay.webp', ok: true, say: '카드로 대답하니 하랑이가 바로 알아요' }, { t: '좋아', img: 'card_good.webp', ok: true, say: '카드로 대답하니 하랑이가 바로 알아요' }, { t: '또 만나', img: 'card_hi.webp', ok: true, say: '카드로 대답하니 하랑이가 바로 알아요' }], { x: 50, y: 40, w: 960, h: 540 });
      c.remove(); G.act(h, 'nod', 1);
    } };

  // N4 누리의 경사로 (모눈종이 설계도에서 길이 밀대 → 누리가 직접 올라가 봄)
  G_.n4 = { name: '누리', like: '지도 그리기를 좋아해요', tog: '손으로 경사로 기울기를 만들어 보여요', who: 'nuri', scene: 'n4', chips: ['묻기', '경사로 설계', '누리가 올라가요', '누리에게 배워요'],
    ask(G) { return G.st.pref === 'rail' ? { text: '바퀴는 계단을 못 올라가. 경사로를 놓아 줄래? 손잡이도 있으면 좋겠어.', vo: 'n4_ask_rail', act: 'nod' } : { text: '바퀴는 계단을 못 올라가. 혼자 올라갈 수 있게 경사로를 놓아 줄래?', vo: 'n4_ask_self', act: 'nod' }; },
    end: { text: '누리가 원하는 길로 가게에 들어갔어요' },
    setup(G) {
      const B = G.board, pref = LV === 'easy' ? 'self' : G.rnd(['rail', 'self']);
      // 12/22: 모눈종이 대신 게임 퀴즈와 같은 픽셀 공원. 배경 점(688x384)을 F배로 키우고, 경사로는 같은 점판 캔버스에 판자 무늬로 그림
      const F = 2.186, OX = 100, OY = 172, RP = { edge: 466, gy: 326, h: 18 };   // OX·OY = 잘라 낸 왼쪽·위
      const pg = G.at(G.el('div', 'pgraph park4', B), 0, 0, BW, 620);
      const bg = G.pic('sc/n4_park.webp', pg, 'px4'); G.at(bg, -OX, -OY, 688 * F, 384 * F);
      const cv = G.at(G.el('canvas', 'px4', pg), -OX, -OY, 688 * F, 384 * F); cv.width = 688; cv.height = 384; const cx = cv.getContext('2d');
      const H = RP.h * F, EDGE = RP.edge * F - OX, GY = RP.gy * F - OY;   // 길이 n이면 경사 1:n(우리나라 기준 1:12)
      let pat = null; const plank = new Image(); plank.onload = () => { pat = cx.createPattern(plank, 'repeat'); draw(); }; plank.src = G.I('sc/n4_plank.png');
      const lab = G.el('div', 'psign4', pg);
      const nuri = G.fig(pg, 'nuri', 0.55, 120, GY, 0);
      const ctl = G.at(G.el('div', 'pctl4', B), 40, 632, 1260, 146);
      G.at(G.el('div','howPC',B,'막대를 끌거나 좌우 방향키로 길이를 바꿔요'), 28,18);
      const meter = G.el('div', 'pmeter', ctl);
      const sl = G.el('input', 'pslide', ctl); sl.type = 'range'; sl.min = 2; sl.max = 14; sl.step = 1; sl.value = lv(4, 3, 2); sl.setAttribute('aria-label', '경사로 길이(높이 1에 길이 몇)');
      const railB = LV === 'easy' ? null : G.btn('prailb', ctl, '손잡이 달기', '손잡이 달기', () => { st.rail = !st.rail; railB.classList.toggle('on', st.rail); railB.textContent = st.rail ? '손잡이 떼기' : '손잡이 달기'; railB.setAttribute('aria-label',railB.textContent); draw(); G.snd('click', 0.4); });
      const go = G.btn('pgo4', ctl, '누리가 올라가 봐요', '누리가 올라가 봐요', () => tryIt());
      const st = { pref, rail: false, n: +sl.value, nuri, pg, go, sl, busy: false };
      const draw = () => {
        const n = st.n = +sl.value, x0 = EDGE - n * H;
        const c0 = RP.edge - n * RP.h, y1 = RP.gy - RP.h;
        cx.clearRect(0, 0, 688, 384); cx.beginPath(); cx.moveTo(c0, RP.gy); cx.lineTo(RP.edge, y1); cx.lineTo(RP.edge, RP.gy); cx.closePath(); cx.fillStyle = pat || '#C08A55'; cx.fill();
        const line = (ax, ay, bx, by, col) => { cx.fillStyle = col; const L = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let i = 0; i <= L; i++) cx.fillRect(Math.round(ax + (bx - ax) * i / L), Math.round(ay + (by - ay) * i / L), 1, 1); };
        line(c0, RP.gy - 1, RP.edge, y1 - 1, '#4A2E1E'); line(c0, RP.gy, RP.edge, y1, '#F2D19A');
        if (st.rail) { const h = 24; line(c0 + 2, RP.gy - h, RP.edge, y1 - h, '#5B6270'); line(c0 + 2, RP.gy - h + 1, RP.edge, y1 - h + 1, '#AEB6C2'); for (let x = c0 + 2; x <= RP.edge; x += 22) { const y = Math.round(RP.gy - RP.h * (x - c0) / (RP.edge - c0)); line(x, y - h, x, y - 1, '#5B6270'); } }
        lab.style.left = (x0 + EDGE) / 2 + 'px'; lab.textContent = `높이 1 : 길이 ${n}`;
        meter.className = 'pmeter ' + (n >= 12 ? 'ok' : n >= 8 ? 'mid' : 'bad'); meter.textContent = n >= 12 ? '완만해요' : n >= 8 ? '조금 가팔라요' : '너무 가팔라요';
        st.x0 = x0;
      };
      sl.addEventListener('input', () => { if (st.busy) return; draw(); G.snd('pk_tick', 0.45); G.note(st.n - 2, 0.3); if (st.n === 12) { G.fx('snap', EDGE - 6 * H, GY - 20, pg, 1); G.snd('pk_unlock', 0.45); } });
      sl.addEventListener('pointerdown', ev => ev.stopPropagation()); sl.addEventListener('keydown', ev => ev.stopPropagation());   // 화살표·Home·End가 장 넘기기로 새지 않게
      draw();
      async function tryIt() {
        if (!G.asked || st.busy) return; st.busy = true; go.disabled = sl.disabled = true; if (railB) railB.disabled = true;
        const n = st.n, x0 = st.x0, top = [EDGE, GY - H];
        await G.walkTo(nuri, x0 - 30, GY, 160, 0);
        const frac = n < 8 ? 0.45 : 1, mid = lerp([x0, GY], top, frac);
        nuri._p.style.transformOrigin = '50% 96%'; nuri._p.style.transition = 'transform .25s'; nuri._p.style.transform = `rotate(${-Math.atan(1 / n) * 57.3}deg)`;   // 바퀴가 경사로에 붙게 몸도 기울임
        await G.walkTo(nuri, mid[0], mid[1], n < 8 ? 120 : n < 12 ? 95 : 110, 0);   // 12/6: 힘든 오르막을 55→95로(실패 뒤 다시 해 보기까지 22초 → 약 15초)
        let ok = false;
        if (n < 8) { G.fx('dust', mid[0], mid[1], pg, 1); DECK.sfx('no'); await G.ani(nuri, [{ left: nuri.style.left, top: nuri.style.top }, { left: (x0 - 30) + 'px', top: GY + 'px' }], { duration: 700, easing: 'ease-in' }); G.place(nuri, x0 - 30, GY); await G.no('plank', '너무 가팔라서 미끄러져.', 'n4_no', sl); }
        else if (n < 12) { G.fx('mark', top[0], top[1] - 130, pg, 1); await G.no('tired', '올라가긴 했는데 너무 힘들어. 조금 더 길게 해 줄래?', 'n4_tired', sl); }
        else if (st.pref === 'rail' && !st.rail) { G.fx('mark', top[0], top[1] - 130, pg, 1); await G.no('rail', '손잡이가 있으면 더 안전해.', 'n4_rail', railB); }
        else ok = true;
        nuri._p.style.transform = '';
        if (ok) { await G.walkTo(nuri, EDGE + 150, GY - H, 110, 0); G.ok(); st.res && st.res(); return; }
        await G.walkTo(nuri, 120, GY, 420, 1); G.face(nuri, 0);
        st.busy = false; go.disabled = sl.disabled = false; if (railB) railB.disabled = false;
      }
      Object.assign(st, { draw, tryIt, railB, EDGE, GY, H, ctl });   // 12/6: 손잡이 그림을 st.rail에 넣어 손잡이 켬·끔 값을 덮던 것 고침(첫 누름이 먹지 않고, 손잡이 없이도 통과됨)
      G.st = st;
    },
    play(G) { return new Promise(res => { const st = G.st; st.res = res; G.finish = () => { if (st.busy) return; st.sl.value = 12; st.draw(); if (st.pref === 'rail' && !st.rail && st.railB) st.railB.click(); st.tryIt(); }; }); },
    async doIt(G) {
      const st = G.st, B = G.board;
      G.cap('누리가 경사로를 따라 가게에 들어가요'); G.snd('door', 0.5);
      await G.act(st.nuri, 'joy', 1.2); G.fx('heart', st.nuri._x, st.nuri._y - 130, st.pg, 1.6);
      await G.wait(0.8); G.cap('가게 앞 경사로는 법으로 정한 모두의 약속이에요'); await G.wait(1.6); void B;
    },
    teach(G) {
      G.st.ctl.remove(); G.cap('누리가 알려 줘요');
      G.say('친구가 나를 도와주고 싶대. 어떻게 하면 좋을까?', 'n4_teach');
      return G.quiz('누리를 도와주고 싶을 때는?', [{ t: '묻지 않고 휠체어를 밀어요', img: 'nuri_push.png', no: '갑자기 밀면 깜짝 놀라. 먼저 물어봐 줘.', nvo: 'n4_teach_no' }, { t: '“밀어 줄까?” 먼저 물어봐요', img: 'card_ask.webp', ok: true, say: '물어봐 줘서 고마워. 이번엔 혼자 갈게.', vo: 'n4_teach_ok' }]);
    } };

  // N5 모두 건너는 초록불 (누르고 있으면 초록불이 늘어남 → 건너 봄 → 몇 칸이면 되는지 알아냄)
  G_.n5 = { name: '마루 할머니', like: '천천히 산책해요', tog: '초록불 칸을 소리 내어 세어요', who: 'maru', scene: 'n5', chips: ['묻기', '초록불 늘리기', '함께 건너요', '할머니에게 배워요'],
    ask: { text: '나는 천천히 걷는단다. 초록불이 짧으면 끝까지 못 건너.', vo: 'n5_ask', act: 'wave' },
    end: { text: '마루 할머니가 끝까지 건넜어요', vo: 'n5_end' },
    setup(G) {
      const B = G.board, MAX = 12, need = G.rnd(lv([6, 7], [7, 8], [8, 9]));
      const W = [['hero', 4, [470, 690], [830, 520]], ['chaei', 5, [525, 715], [885, 545]], ['maru', need, [580, 740], [940, 570]]];
      const ws = W.map(([who, n, s, e]) => ({ who, n, s, e, f: G.fig(B, who, 0.5, s[0], s[1], 3) }));
      const lamp = G.at(G.el('div', 'plamp5', B), 752, 528, 34, 34);
      const pn = G.at(G.el('div', 'ppanel5', B), 820, 20, 500, 270); G.el('b', '', pn, '초록불 시간');
      const bar = G.el('div', 'pbar5', pn); const cells = []; for (let i = 0; i < MAX; i++) cells.push(G.el('i', '', bar));
      const hold = G.el('button', 'pb phold', pn, '누르고 있으면 늘어나요'); hold.type = 'button'; hold.setAttribute('aria-label', '초록불 늘리기: 누르고 있어요');
      const go = G.btn('pbtn5', pn, '건너기', '건너기', () => cross());
      let seg = lv(3, 3, 2), busy = false, stopH = null;
      const paint = left => { cells.forEach((c, i) => { c.classList.toggle('on', i < seg); c.classList.toggle('left', left != null && i >= left); }); hold.setAttribute('aria-label', '초록불 늘리기, 지금 ' + seg + '칸'); };
      const add = () => { if (seg >= MAX) { stopHold(); G.shake(hold); return; } seg++; G.note(seg, 0.4); paint(); G.land(cells[seg - 1]); };
      const startHold = () => { if (!G.asked || busy || stopH) return; hold.classList.add('down'); add(); stopH = G.every(420, add); };
      const stopHold = () => { hold.classList.remove('down'); if (stopH) { stopH(); stopH = null; } };
      hold.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); try { hold.setPointerCapture(ev.pointerId); } catch (e) {} startHold(); });
      hold.addEventListener('pointerup', stopHold); hold.addEventListener('pointercancel', stopHold); hold.addEventListener('lostpointercapture', stopHold);
      hold.addEventListener('keydown', ev => { if (ev.key !== ' ' && ev.key !== 'Enter') return; ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) startHold(); });
      hold.addEventListener('keyup', ev => { if (ev.key !== ' ' && ev.key !== 'Enter') return; ev.preventDefault(); stopHold(); });
      hold.addEventListener('click', ev => ev.stopPropagation());
      paint();
      const T = 0.5;   // 초록불 한 칸 = 0.5초
      async function cross() {
        if (!G.asked || busy) return; busy = true; go.disabled = hold.disabled = true; stopHold(); lamp.classList.add('go'); G.snd('xylo', 0.4);
        const dur = seg * T;
        const runs = ws.map(w => { const fr = Math.min(1, seg / w.n), q = lerp(w.s, w.e, fr), d = Math.hypot(q[0] - w.s[0], q[1] - w.s[1]); return G.walkTo(w.f, q[0], q[1], Math.max(30, d / Math.min(dur, w.n * T)), 3); });
        let left = seg; const tick = async () => { while (left > 0 && G.alive()) { await G.wait(T); left--; paint(left); } };
        await Promise.all(runs.concat([tick()])); lamp.classList.remove('go'); paint();
        if (seg < need) {
          G.fx('mark', ws[2].f._x, ws[2].f._y - 150, B, 1.1);
          await G.no('short', '초록불이 너무 짧아요. 할머니가 끝까지 못 건넜어요.', 'n5_short', hold);
          await Promise.all(ws.map(w => G.walkTo(w.f, w.s[0], w.s[1], 220))); ws.forEach(w => G.face(w.f, 3));
          busy = false; go.disabled = hold.disabled = false; return;
        }
        G.ok(); G.st.res && G.st.res();
      }
      G.st = { ws, cross, need, setSeg: n => { seg = n; paint(); }, pn };
    },
    play(G) { return new Promise(res => { G.st.res = res; G.finish = () => { G.st.setSeg(G.st.need); G.st.cross(); }; }); },
    async doIt(G) { const m = G.st.ws[2].f; G.cap('모두 끝까지 건넜어요'); await G.act(m, 'clap', 1.2); G.fx('heart', m._x, m._y - 140, G.board, 1.6); },
    teach(G) {
      G.st.pn.remove(); G.cap('마루 할머니가 알려 줘요');
      G.say('나랑 같이 건너 줄래? 어떻게 걸으면 좋을까?', 'n5_teach');
      return G.quiz('할머니와 같이 건널 때는?', [{ t: '먼저 뛰어가서 기다려요', img: 'guide_run.webp', no: '혼자 남으면 무섭단다. 같이 가 주렴.' }, { t: '할머니 빠르기에 맞춰 같이 걸어요', img: 'guide_snail.webp', ok: true, say: '천천히 같이 걸어 줘서 고맙구나.', vo: 'n5_teach_ok' }], { y: 40 });
    } };

  // N6 다온이의 그림 안내판 (갈림길에 그림 화살표를 끌어 놓고 → 다온이가 표지판대로 걸어 봄)
  G_.n6 = { name: '다온', like: '그림으로 보면 잘 알아요', tog: '다온이가 갈 길을 손가락으로 따라가요', who: 'daon', scene: 'n6', chips: ['묻기', '그림 화살표', '다온이가 가요', '다온이에게 배워요'],
    ask(G) { const D = { bread: '빵집', stage: '무대', lib: '도서관' }[G.st.dest]; return { text: `글이 길면 어디부터 읽을지 몰라. ${D} 가는 길을 그림 화살표로 알려 줄래?`, vo: 'n6_ask_' + G.st.dest, act: 'nod' }; },
    end(G) { return { bread: { text: '다온이가 혼자 빵집에 갔어요', vo: 'n6_end' }, stage: { text: '다온이가 혼자 무대에 갔어요', vo: 'n6_end_stage' }, lib: { text: '다온이가 혼자 도서관에 갔어요', vo: 'n6_end_lib' } }[G.st.dest]; },
    setup(G) {
      const B = G.board, dest = G.rnd(lv(['bread'], ['bread', 'stage', 'lib'], ['stage', 'lib']));
      const S = [110, 650], A = [420, 565], Bj = [630, 290], Cj = [1000, 565];
      const PL = { bread: [[1200, 640], '빵집', 'g_place_market.webp'], stage: [[830, 345], '무대', 'g_place_s2hall.webp'], lib: [[655, 120], '도서관', 'g_place_library.webp'] };
      for (const k in PL) { const [p, nm] = PL[k]; G.at(G.el('div', 'pdname' + (k === dest ? ' me' : ''), B, nm), p[0] - 70, p[1] - 30, 140, 50); }
      const old = G.at(G.el('div', 'poldsign', B), 150, 380, 150, 110); old.innerHTML = `<img src="${G.I('g_i7_guide_longtext.webp')}" alt=""><span>글 안내판</span>`;
      // 갈림길 표지판 자리. 오는 쪽에서 보아 곧장 / 왼쪽 / 오른쪽
      const SL = [{ id: 'A', at: A, pos: [470, 440] }, { id: 'B', at: Bj, pos: [520, 190] }];
      const slots = SL.map(s => { s.el = G.btn('pslot6', B, '<span>?</span>', (s.id === 'A' ? '첫째' : '둘째') + ' 갈림길 표지판 자리', () => tapSlot(s)); G.at(s.el, s.pos[0], s.pos[1], 110, 110); s.k = null; return s; });
      const ARW = { straight: ['g_i7_arw_straight.webp', '곧장'], left: ['g_i7_arw_left.webp', '왼쪽'], right: ['g_i7_arw_right.webp', '오른쪽'] };
      const ks = lv(['straight', 'right'], ['straight', 'left', 'right'], ['straight', 'left', 'right']);
      const tray = G.at(G.el('div', 'ptray6', B), 960, 20, 360, 150); G.el('b', '', tray, '그림 화살표');
      let sel = null;
      const tb = ks.map((k, i) => { const b = G.btn('psign6', tray, `<img src="${G.I(ARW[k][0])}" alt=""><em>${ARW[k][1]}</em>`, ARW[k][1] + ' 화살표', () => { sel = k; tb.forEach(x => x.classList.toggle('sel', x === b)); G.snd('page', 0.3); }); b._k = k;
        G.ghost(b, `<img src="${G.I(ARW[k][0])}" alt="">`, { w: 90, h: 90, can: () => !G.st.busy, near: p => { const s = slots.find(s => Math.hypot(p.x - (s.pos[0] + 55), p.y - (s.pos[1] + 55)) < 140); return s ? { x: s.pos[0] + 55, y: s.pos[1] + 55, el: s.el } : null; }, drop(p) { const s = slots.find(s => Math.hypot(p.x - (s.pos[0] + 55), p.y - (s.pos[1] + 55)) < 110); if (!s) return false; setSlot(s, k); return true; } });
        return b; });
      function setSlot(s, k) { s.k = k; s.el.innerHTML = `<img src="${G.I(ARW[k][0])}" alt=""><img class="mini" src="${G.I(PL[dest][2])}" alt="">`; s.el.classList.add('has'); s.el.setAttribute('aria-label', (s.id === 'A' ? '첫째' : '둘째') + ' 갈림길: ' + ARW[k][1]); G.snd('pk_slot', 0.45); G.land(s.el); G.fx('dust', s.pos[0] + 55, s.pos[1] + 112, B, 0.9); }
      function tapSlot(s) { if (!G.asked || G.st.busy) return; if (!sel) { tb.forEach(G.nudge); return G.say('위에서 그림 화살표를 골라요'); } setSlot(s, sel); }
      const daon = G.fig(B, 'daon', 0.5, S[0], S[1], 3);
      const go = G.btn('pbtn5 go6', B, '다온이 출발', '다온이 출발', () => sim());
      G.at(go, 1040, 190, 260, 80);
      // 표지판대로 걷기. 끝 장소를 돌려줌
      const NEXT = { A: { straight: Cj, left: Bj, right: null }, B: { straight: PL.lib[0], right: PL.stage[0], left: null } };
      async function sim() {
        if (!G.asked || G.st.busy) return; G.st.busy = true; go.disabled = true;
        await G.walkTo(daon, A[0], A[1], 150);
        const end = async (msg, vo) => { G.fx('mark', daon._x, daon._y - 140, B, 1.1); await G.no('route', msg, vo, null); await G.walkTo(daon, S[0], S[1], 260); G.face(daon, 3); G.st.busy = false; go.disabled = false; };
        const a = slots[0].k; if (!a || !NEXT.A[a]) { G.face(daon, 3); return end('어? 여기서 어디로 가지?', 'n6_lost'); }
        let p = NEXT.A[a]; await G.walkTo(daon, p[0], p[1], 150);
        let place;
        if (p === Cj) { await G.walkTo(daon, PL.bread[0][0], PL.bread[0][1], 150); place = 'bread'; }
        else { const b = slots[1].k; if (!b || !NEXT.B[b]) return end('어? 여기서 어디로 가지?', 'n6_lost'); p = NEXT.B[b]; await G.walkTo(daon, p[0], p[1], 150); place = b === 'straight' ? 'lib' : 'stage'; }
        if (place !== dest) return end('어? 여기가 아니야.', 'n6_wrong');
        G.ok(); G.st.res && G.st.res();
      }
      G.st = { dest, daon, slots, setSlot, sim, go, busy: false, ANS: { bread: ['straight', null], stage: ['left', 'right'], lib: ['left', 'straight'] }[dest], tray, old };
    },
    play(G) { return new Promise(res => { const st = G.st; st.res = res; G.finish = () => { if (st.busy) return; st.ANS.forEach((k, i) => k && st.setSlot(st.slots[i], k)); st.sim(); }; }); },
    async doIt(G) { const d = G.st.daon; G.st.go.remove(); G.cap('다온이가 그림 화살표만 보고 혼자 찾아갔어요'); G.snd('door', 0.4); await G.act(d, 'joy', 1.2); G.fx('heart', d._x, d._y - 140, G.board, 1.6); },
    teach(G) {
      G.st.tray.remove(); G.cap('다온이가 알려 줘요');
      G.say('나한테 길을 알려 줄 때는 어떻게 하면 좋을까?', 'n6_teach');
      return G.quiz('다온이에게 길을 알려 줄 때는?', [{ t: '긴 글로 써서 줘요', img: 'g_i7_guide_longtext.webp', no: '글이 길면 어디부터 볼지 몰라.' }, { t: '그림이나 손으로 가리켜요', img: 'hand_point.webp', ok: true, say: '맞아. 그림으로 보면 혼자 갈 수 있어.' }]);
    } };

  // N7 나루와 이야기해요 (주인공을 끌어 나루 눈에 보이는 자리로 → 알리는 방법 → 나루가 수어를 가르쳐 줌)
  G_.n7 = { name: '나루', like: '나룻배를 저어요', tog: '서로 잘 보이는 자리에서 인사해요', who: 'naru', scene: 'n7', chips: ['묻기', '보이는 자리', '나루와 인사', '뜻 알아보기'],
    ask: { text: '(수어) 안녕. 나는 수어로 이야기해. 서로 잘 보이는 곳에서 인사할까?', act: 'hello' },
    end: { text: '나루와 서로 보이는 자리에서 인사했어요' },
    setup(G) {
      const B = G.board;
      const naru = G.fig(B, 'naru', 0.5, 930, 413, 1);
      const SP = [{ k: 'back', p: [1092, 331] }, { k: 'front', p: [803, 470] }, { k: 'far', p: [150, 261] }];
      SP.forEach(s => { s.el = G.at(G.el('div', 'pspot7', B), s.p[0] - 60, s.p[1] - 30, 120, 60); });
      const hero = G.fig(B, 'hero', 0.5, 1250, 230, 1);
      const hb = G.btn('pherob', B, '', '주인공 옮기기(누르면 다음 자리로)', () => cycle()); G.at(hb, 1250 - 50, 230 - 130, 100, 140);
      G.at(G.el('div', 'pnote7', B, '주인공을 누르거나 끌어 옮겨요'), 785, 14, 530, 64);
      const st = { naru, hero, hb, SP, busy: false, stage: 1, ci: -1 };
      const syncB = () => G.at(hb, hero._x - 50, hero._y - 130);
      G.drag(hb, { noLift: true, can: () => !st.busy && st.stage === 1,
        down() { hero.classList.add('held'); G.snd('pk_lift', 0.5); }, move(p) { G.place(hero, p.x, p.y + 50); syncB(); const n = SP.find(s => Math.hypot(hero._x - s.p[0], hero._y - s.p[1]) < 120); SP.forEach(s => s.el.classList.toggle('near', s === n)); },
        up(p, moved) { hero.classList.remove('held'); SP.forEach(s => s.el.classList.remove('near')); if (!moved) return; G.fx('dust', hero._x, hero._y, B, 0.8); const s = SP.reduce((m, s) => (Math.hypot(hero._x - s.p[0], hero._y - s.p[1]) < Math.hypot(hero._x - m.p[0], hero._y - m.p[1]) ? s : m)); arrive(s); } });
      function cycle() { if (!G.asked || st.busy || st.stage !== 1) return; st.ci = (st.ci + 1) % SP.length; arrive(SP[st.ci], true); }
      async function arrive(s, walk) {
        st.busy = true;
        if (walk) await G.walkTo(hero, s.p[0], s.p[1], 220); else { G.place(hero, s.p[0], s.p[1]); G.snd('step1', 0.4); }
        syncB(); G.face(hero, G.rowOf(naru._x - hero._x, naru._y - hero._y));
        await G.act(hero, 'wave', 1.0);
        if (s.k === 'front') { G.fx('mark', naru._x, naru._y - 150, B, 1.1); G.snd('sparkle', 0.4); G.face(naru, 3); await G.act(naru, 'nod', 0.9); st.stage = 2; G.ok(); st.ok && st.ok(); st.busy = false; return; }
        await G.no(s.k, s.k === 'back' ? '뒤에서 부르면 나루가 알 수 없어요. 나루 눈에 보이는 곳으로 가요.' : '너무 멀면 손짓이 잘 안 보여요.', s.k === 'back' ? 'n7_back' : 'n7_far', SP[1].el);
        st.busy = false;
      }
      G.st = st;
    },
    play(G) { return new Promise(res => {
      const st = G.st, B = G.board;
      const how = () => {
        B.querySelector('.pnote7').remove(); st.SP.forEach(s => s.el.remove()); st.hb.remove();
        const pn = G.at(G.el('div', 'ptray7', B), 30, 560, 880, 210); G.el('b', '', pn, '어떻게 알릴까요?');
        const O = [['loud', '큰 소리로 불러요', 'g_mark_loud.webp'], ['wave', '손을 흔들어요', 'hand_wave.webp'], ['card', '글이나 그림을 보여 줘요', 'card_hi.webp']];
        const bs = O.map(([k, t, im]) => G.btn('pgive', pn, `<img src="${G.I(im)}" alt=""><em>${t}</em>`, t, async () => {
          if (k === 'loud') return G.no('loud', '나루가 볼 수 있게 앞에서 손을 흔들어 볼까요?', null, bs.slice(1));
          pn.remove(); G.ok(); if (k === 'wave') await G.act(st.hero, 'wave', 1); else await G.act(st.hero, 'reach', 1); res();
        }));
        G.finish = () => { bs[1].click(); };
        if (G.skip) G.finish();
      };
      st.ok = how;
      G.finish = () => { if (st.stage !== 1 || st.busy) return; const s = st.SP[1]; G.place(st.hero, s.p[0], s.p[1]); st.stage = 2; G.face(st.naru, 3); how(); };
    }); },
    async doIt(G) { const st = G.st, B = G.board; G.cap('나루가 알아보고 웃으며 수어로 인사해요'); await G.act(st.naru, 'hello', 1.3); G.fx('heart', st.naru._x, st.naru._y - 150, B, 1.6); await G.act(st.hero, 'wave', 1); },
    async teach(G) {
      const st = G.st; G.cap('나루의 표정과 손동작을 함께 봐요');
      const SG = [['hello', '안녕'], ['thanks', '고마워'], ['okay', '괜찮아']].slice(0, lv(1, 2, 3));
      const OPT = [{ k: 'hello', t: '안녕', img: 'g_sign_hello.webp' }, { k: 'thanks', t: '고마워', img: 'g_sign_thanks.webp' }, { k: 'okay', t: '괜찮아', img: 'naru_answer.png' }].slice(0, Math.max(2, SG.length));
      for (const [a, w] of SG) {
        if (!G.alive()) return;
        const repeatSign=()=>{if(G.fwin.classList.contains('signing'))return;G.act(G.friend,a,1.4);G.act(st.naru,a,1.4);};
        G.onReask=repeatSign;G.reask='손 모양과 움직임을 다시 볼까요?';G.fwin.setAttribute('aria-label','나루의 동작 다시 보기');
        repeatSign(); G.say('무슨 뜻일까요? 나루를 누르면 다시 볼 수 있어요.');
        await G.quiz('나루가 전한 말은?', OPT.map(o => ({ t: o.t, img: o.img, ok: o.k === a, no: '나루를 눌러 다시 볼 수 있어요', say: `나루가 전한 말은 「${w}」예요` })), { x: 80, y: 40, w: 1180, h: 500 });
        G.onReask=null; await G.act(st.hero, 'wave', 0.9); while(G.alive()&&G.fwin.classList.contains('signing'))await G.wait(.1);
      }
    } };

  // N8 바뀐 마을 지도 (손전등을 끌어 어두운 지도를 비추며 바뀐 곳 찾기 → 하늘에 별)
  G_.n8 = { name: '누리', like: '지도 그리기를 좋아해요', tog: '별이 켜질 때마다 「찾았다!」 말해요', who: 'nuri', chips: ['묻기', '손전등으로 찾기', '별이 켜져요', '친구들 이야기'],
    ask: { text: '마을이 어두워졌어. 손전등으로 바뀐 곳을 찾아 줄래?', vo: 'n8_ask', act: 'map' },
    end: { text: '모두 함께 바꾼 마을이에요', vo: 'n8_end' },
    setup(G) {
      const B = G.board, MY = 150, MH = 640;
      const ALL = [['haesol', '해솔', 'acc_block.png', '점자블록', '발로 느끼는 노란 길이 생겼어요', 700, 270], ['miru', '미루', 'acc_rest.png', '쉼터', '조용히 쉬는 곳이 생겼어요', 330, 120], ['nuri', '누리', 'acc_ramp.png', '경사로', '가게 앞에 경사로가 생겼어요', 1010, 360],
        ['harang', '하랑', 'acc_menu.png', '그림 메뉴판', '찻집에 그림 메뉴판이 생겼어요', 560, 470], ['maru', '마루 할머니', 'acc_snail.png', '넉넉한 신호등', '초록불이 길어졌어요', 240, 330], ['daon', '다온', 'acc_guide7.png', '그림 안내판', '그림 안내판이 생겼어요', 1170, 160]];
      const set = ALL.slice(0, lv(3, 4, 6));
      const sky = G.at(G.el('div', 'psky8', B), 0, 0, BW, MY - 10);
      const stars = set.map((s, i) => { const e = G.el('i', 'pstar', sky, '<svg viewBox="0 0 100 100"><polygon points="50,5 61,38 96,38 68,59 78,93 50,72 22,93 32,59 4,38 39,38"/></svg>'); return e; });
      const map = G.at(G.el('div', 'pmap8', B), 0, MY, BW, MH); map.style.backgroundImage = `url("${G.I('map.webp')}")`;
      const spots = set.map(([k, nm, im, lb, need, x, y]) => { const s = { k, nm, lb, need, x, y, on: false }; s.el = G.at(G.el('div', 'pfind', map), x - 60, y - 75, 120, 120); s.el.innerHTML = `<img src="${G.I(im)}" alt=""><img class="face" src="${G.I('pt_' + k + '.webp')}" alt="">`; return s; });
      const dark = G.at(G.el('div', 'pdark', map), 0, 0, BW, MH);
      const lens = G.btn('plens', map, '', '손전등(끌거나 화살표 키로 움직여요)', () => {}); const R = 150;
      let lx = 140, ly = MH - 140, found = 0, idle = 0;
      const put = (x, y) => { lx = Math.max(0, Math.min(BW, x)); ly = Math.max(0, Math.min(MH, y)); G.at(lens, lx - R, ly - R, R * 2, R * 2); dark.style.setProperty('--x', lx + 'px'); dark.style.setProperty('--y', ly + 'px'); check(); };
      let heat = 0, moved = 0, tick = 0;
      G.every(90, () => { if (!G.asked || found === spots.length || Date.now() - moved > 1200 || heat < 0.15) return; const per = Math.max(2, Math.round(11 - heat * 9)); if (++tick % per === 0) { G.note(Math.round(heat * 8), 0.18 + heat * 0.2); if (heat > 0.5 && tick % (per * 2) === 0) G.fx('twinkle', lx + (Math.random() - 0.5) * 120, MY + ly + 30, B, 0.5 + heat * 0.5); } });
      function check() {
        const un = spots.filter(s => !s.on); const d = un.length ? Math.min(...un.map(s => Math.hypot(s.x - lx, s.y - ly))) : 999; heat = Math.max(0, Math.min(1, 1 - (d - 100) / 380)); lens.style.setProperty('--heat', heat.toFixed(2)); moved = Date.now();
        spots.forEach(s => { if (s.on || Math.hypot(s.x - lx, s.y - ly) > 105 || !G.asked) return; s.on = true; idle = 0; s.el.classList.add('on'); stars[found++].classList.add('on'); G.snd('pk_star', 0.45); G.fx('twinkle', s.x, MY + s.y + 40, B, 1.4); G.say(s.need, null, s.nm + ':'); if (found === spots.length) G.check && G.check(); });
      }
      G.drag(lens, { noLift: true, down(p) { lens._o = { x: lx - p.x, y: ly - p.y }; }, move(p) { put(p.x + lens._o.x, p.y + lens._o.y); } });
      lens.addEventListener('keydown', ev => { const d = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[ev.key]; if (!d) return; ev.preventDefault(); ev.stopPropagation(); put(lx + d[0], ly + d[1]); });
      // 손전등을 처음 쓰는 곳 = 지도 아무 데나 누르면 그리로 옮김
      dark.addEventListener('pointerdown', ev => { if (!G.asked) return; const p = G.bpt(ev); put(p.x, p.y - MY); });
      put(lx, ly);
      // 오래 못 찾으면 가장 가까운 곳 위에 느낌표
      G.every(1000, () => { if (!G.asked || found === spots.length) return; if (++idle < 14) return; idle = 0; const s = spots.filter(s => !s.on).sort((a, b) => Math.hypot(a.x - lx, a.y - ly) - Math.hypot(b.x - lx, b.y - ly))[0]; if (s) { G.fx('mark', s.x, MY + s.y - 40, B, 1.3); G.snd('sparkle', 0.3); } });
      G.st = { spots, stars, set, dark, lens, put, MY };
    },
    play(G) { return new Promise(res => { const st = G.st; G.check = () => res(); G.finish = () => { st.spots.forEach(s => { if (!s.on) { s.on = true; s.el.classList.add('on'); } }); st.stars.forEach(x => x.classList.add('on')); res(); }; }); },
    async doIt(G) {
      const st = G.st; st.dark.classList.add('gone'); st.lens.remove(); G.snd('pk_secret', 0.5);
      st.stars.forEach((s, i) => G.wait(i * 0.15).then(() => { const m = G.mid(s); G.fx('burst', m.x, m.y + 50, G.board, 1.3); }));
      await G.act(G.friend, 'joy', 1.2); await G.wait(0.6);
    },
    async teach(G) {
      const B = G.board, st = G.st; G.cap('친구 얼굴을 눌러 이야기를 들어요', 170);
      const row = G.at(G.el('div', 'pfaces8', B), 120, 620, 1100, 150); const heard = new Set();
      await new Promise(res => {
        const bs = st.set.map(([k, nm, im, lb, need]) => G.btn('pf8', row, `<img src="${G.I('pt_' + k + '.webp')}" alt=""><em>${nm}</em>`, nm + ' 이야기 듣기', (ev, b) => { G.say(need.replace('생겼어요', '있어서 편해요').replace('길어졌어요', '길어서 편해요'), null, nm + ':'); b.classList.add('ok'); G.snd('page', 0.3); heard.add(k); if (heard.size >= 2) G.wait(1.4).then(res); }));
        G.finish = () => { bs.slice(0, 2).forEach(b => b.click()); }; if (G.skip) G.finish();
      });
    } };

  // N9 우리 교실 바꾸기 (교실 그림에 자유롭게 끌어 붙이기 → 붙인 것과 편해질 친구를 선으로 잇기. 정답 없음)
  G_.n9 = { noFriend: true, tog: '내가 붙인 것을 짝에게 손으로 가리켜요', scene: 'n9', room: true, chips: ['붙이기', '친구와 잇기', '이야기해요'], ask: { text: '' },
    end: { text: '우리 교실도 모두가 편하게 바꿀 수 있어요', vo: 'n9_end' },
    setup(G) {
      const B = G.board;
      const ST = [['acc_ramp.png', '경사로'], ['acc_block.png', '점자블록'], ['acc_guide7.png', '그림 안내판'], ['acc_rest.png', '쉼터'], ['acc_menu.png', '그림 메뉴판'], ['acc_bench.png', '쉬는 의자'], ['acc_lamp.png', '밝은 등']];
      const FR = [['haesol', '해솔'], ['miru', '미루'], ['nuri', '누리'], ['harang', '하랑'], ['maru', '마루 할머니'], ['daon', '다온'], ['naru', '나루']];
      const lab = G.at(G.el('div', 'pstripl classroomCue', B), 0, 564, BW, 72);
      lab.setAttribute('role','status');
      const tray = G.at(G.el('div', 'ptray9', B), 0, 640, BW, 150);
      const placed = [];
      const sts = ST.map(([im, nm], i) => { const b = G.btn('pst9', tray, `<img src="${G.I(im)}" alt=""><em>${nm}</em>`, nm + ' 붙이기', () => add(im, nm, 200 + (placed.length % 5) * 210, 250 + Math.floor(placed.length / 5) * 160)); G.at(b, 14 + i * 188, 0, 176, 140);
        G.ghost(b, `<img src="${G.I(im)}" alt="">`, { w: 110, h: 110, can: () => G.st.mode === 1, drop(p) { if (p.y > 560) return false; add(im, nm, p.x, p.y); return true; } }); return b; });
      const svg = G.svg(B, 'plines');
      function add(im, nm, x, y) {
        if (G.st.mode !== 1) return; if(placed.length>=10){tell('열 개를 붙였어요. 다 붙였으면 오른쪽 위를 눌러요.');return;} x=Math.max(66,Math.min(BW-66,x));y=Math.max(162,Math.min(500,y)); const e = G.btn('pplaced', B, `<img src="${G.I(im)}" alt="">`, nm + '(붙인 것)', () => pick(e)); e._nm = nm; G.at(e, x - 55, y - 55, 110, 110);
        e._x = x; e._y = y; placed.push(e); G.snd('pk_drop', 0.55); G.note(placed.length + 2); G.fx('snap', x, y + 40, B, 1);
        G.land(e); let tmp = null;
        G.drag(e, { can: () => G.st.mode <= 2, noLift: false,
          down() { if (G.st.mode === 2) { pick(e); tmp = G.sv(svg, 'line', { x1: e._x, y1: e._y, x2: e._x, y2: e._y, class: 'tmp' }); } },
          move(p) { if (G.st.mode === 1) { e._x = Math.max(66,Math.min(BW-66,p.x)); e._y = Math.max(162,Math.min(500, p.y)); G.at(e, e._x - 55, e._y - 55); } else if (tmp) { tmp.setAttribute('x2', p.x); tmp.setAttribute('y2', p.y); } },
          up(p, moved) { if (tmp) { tmp.remove(); tmp = null; } if (G.st.mode === 2 && moved && p.y > 630) { const fb = (G.st.fbs || []).find(b => p.x > b.offsetLeft && p.x < b.offsetLeft + b.offsetWidth); if (fb) link(fb); } } });
        update();
      }
      let sel=null;
      const lines=[];
      const undo=G.btn('pbtn5 done9 undo9', B, '한 단계 취소', '한 단계 취소', undoLast);
      const doneB=G.btn('pbtn5 done9',B,'다 붙였어요','다 붙였어요',advance);
      G.at(undo,22,18,254,80); G.at(doneB,1022,18,292,80);
      const tell=msg=>{lab.textContent=msg;};
      function update() {
        const putting=G.st.mode===1, talk=G.st.mode===3;
        tray.inert=talk; placed.forEach(e=>{e.inert=talk;e.setAttribute('aria-label',e._nm+(putting?' (붙인 것)':' 선택'));});
        undo.disabled=putting&&!placed.length;
        doneB.disabled=putting?placed.length<2:(!talk&&lines.length<2);
        doneB.textContent=putting?'다 붙였어요':talk?'이야기했어요':'이야기하기';
        doneB.setAttribute('aria-label',doneB.textContent);
        if(putting)tell(!placed.length?'두 개를 골라요. 누르거나 끌어 놓아요.':placed.length===1?'하나 더 골라요. 누르거나 끌어 놓아요.':placed.length+'개를 붙였어요. 다 붙였으면 오른쪽 위를 눌러요.');
        else if(talk) {
          const [obj,person]=lines[0];
          tell(COMMON.josa(obj._nm,'이','가')+' 있으면 '+COMMON.josa(person._nm,'은','는')+' 무엇을 할 수 있을까요?');
        } else tell('연결 '+lines.length+' / 2　'+(lines.length===2?'두 번째 연결도 살펴보고 이야기해요.':sel?sel._nm+' 덕분에 편해질 친구를 눌러요.':'붙인 것을 누르고 편해질 친구를 골라요.'));
        placed.forEach(e=>{e.classList.toggle('sel',e===sel);e.setAttribute('aria-pressed',String(e===sel));});
        (G.st.fbs||[]).forEach(b=>b.classList.toggle('ok',lines.some(pair=>pair[1]===b)));
      }
      function pick(e) {
        if(G.st.mode===1){tell('위치를 바꾸려면 끌어요. 다 붙였으면 오른쪽 위를 눌러요.');return;}
        if(G.st.mode!==2||lines.length>=2)return;
        sel=e;G.snd('click',.3);update();
      }
      function connectMode(){
        if(G.st.mode!==1||placed.length<2)return;
        G.st.mode=2; G.chip(2); tray.replaceChildren();
        G.st.fbs=FR.map(([k,nm],i)=>{
          const b=G.btn('pf8 f9',tray,'<img src="'+G.I('pt_'+k+'.webp')+'" alt=""><em>'+nm+'</em>',COMMON.josa(nm,'과','와')+' 잇기',()=>link(b));
          b._nm=nm; G.at(b,20+i*188,0,176,140);return b;
        });
        update();placed[0].focus({preventScroll:true});
      }
      function undoLast(){
        if(G.st.mode===3){G.st.mode=2;G.chip(2); B.querySelector('.reason9')?.remove();}
        else if(G.st.mode===1){placed.pop()?.remove();}
        else if(sel){sel=null;}
        else if(lines.length){lines.pop()[2].remove();}
        else{G.st.mode=1;G.chip(1);tray.replaceChildren(...sts);G.st.fbs=[];}
        update();
      }
      function link(fb){
        if(G.st.mode!==2||lines.length>=2)return;
        if(!sel){placed.forEach(G.nudge);return tell('먼저 교실에 붙인 것을 눌러요.');}
        if(lines.some(([el,b])=>el._nm===sel._nm&&b===fb)){
          sel=null;update();tell('이미 이었어요. 다른 물건이나 다른 친구를 골라요.　연결 1 / 2');return;
        }
        const x=fb.offsetLeft+88,y=670;
        const line=G.sv(svg,'line',{x1:sel._x,y1:sel._y,x2:x,y2:y});
        lines.push([sel,fb,line]);sel=null;
        G.snd('pk_plink',.45); G.note(4+lines.length);G.land(fb);G.fx('heart',x,y+10,B,1.2);
        update();
      }
      function advance(){
        if(G.st.mode===1)return connectMode();
        if(G.st.mode===2){
          G.st.mode=3;G.chip(3);
          const box=G.at(G.el('div','reason9',B),120,134,1100,380);
          lines.forEach(([obj,person])=>{
            const row=G.el('div','pair9',box);
            row.append(obj.querySelector('img').cloneNode(),obj._nm,' / ',person.querySelector('img').cloneNode(),person._nm);
          });
          G.el('p','',box,'두 연결의 이유를 말이나 그림, 몸짓으로 알려 주세요.');
          update();return;
        }
        G.st.mode=4;undo.remove();doneB.remove(); B.querySelector('.reason9')?.remove();
        tell('짝의 이야기도 들어 봐요.'); G.check?.();
      }
      G.st={mode:1,placed,lines};update();
    },
    play(G){return new Promise(resolve=>{
      G.check=resolve;
      G.finish=()=>{G.st.mode=4;G.board.querySelectorAll('.done9,.reason9').forEach(e=>e.remove());resolve();};
    });},
    async doIt(G){G.chip(3);G.st.placed.forEach((e,i)=>G.wait(i*.12).then(()=>G.fx('burst',e._x,e._y+40,G.board,1.1)));await G.wait(1.3);} };

  window.PLAY = { mount, GAMES: G_ };
})();
