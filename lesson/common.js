// 두 차시가 함께 쓰는 장 모양
(function () {
  const C = {};
  // 마을 친구 (이름, 그림, 한 줄, 방법 그림, 방법 이름, 색)
  // 12/1 선생님: 대상(특수학교 sp / 일반학교 gen)과 퀴즈 난이도(기본 어려움)를 첫 화면에서 고름
  const QS = new URLSearchParams(location.search);
  C.SP = QS.get('for') !== 'gen';
  // 12/5 평가 개선 3: 주소에 lv가 없으면 특수학교 판은 쉬움, 일반학교 판은 어려움
  C.LV = ['easy', 'normal', 'hard'].includes(QS.get('lv')) ? QS.get('lv') : (C.SP ? 'easy' : 'hard');
  C.FRIENDS = [
    ['haesol', '해솔', '나는 손으로 읽고<br>귀로 들어요', 'board_after.webp', '점자|소리', 'teal', '책을 많이 읽어요'],
    ['miru', '미루', '나는 조용한 곳이<br>편해요', 'guide_rest.webp', '헤드폰과 쉬는 자리', 'purple', '악기를 잘 연주해요'],
    ['harang', '하랑', '하랑이는 그림 카드로<br>말해요', 'card_harang_hand.webp', '그림 카드', 'orange', '그림으로 길을 잘 알려 줘요'],
    ['nuri', '누리', '나는 휠체어를 타고<br>다녀요', 'guide_ramp.webp', '경사로', 'blue', '마을 지도를 잘 그려요'],
  ];
  C.F8 = [['haesol', '해솔', 'teal'], ['miru', '미루', 'purple'], ['harang', '하랑', 'orange'], ['nuri', '누리', 'blue'], ['suhyeon', '수현', 'red'], ['maru', '마루 할머니', 'pinkd'], ['daon', '다온', 'green'], ['naru', '나루', 'blue']];
  C.josa = (nm, a, b) => ((nm.charCodeAt(nm.length - 1) - 0xAC00) % 28 ? nm + a : nm + b);
  C.INTRO_SUBS = [[1.0, 5.4, '옛날, 이 마을 하늘에는 별 아홉 개가 반짝였어요.'], [12.8, 17.4, '별빛 아래에서 마을 사람들은 서로 다른 모습 그대로 함께 지냈지요.'], [17.6, 22.4, '좋은 방법을 찾으면, 별의 아이가 그 마음을 빛으로 바꾸었어요.'], [22.6, 28.4, '그런데 어느 밤, 별이 하나둘 사라지고 마을은 빛을 잃었어요.'], [29.0, 35.0, '바로 그날 밤, 한 아이가 할머니가 살던 옛집으로 이사를 왔어요.']];   // 게임 cutscene.js VSUB.intro와 같음
  C.GAME = 'https://espowar88-crypto.github.io/star-village/class/';
  // 퀴즈 수업판 짧게 9문제(퀴즈 스레드 classquiz.js 순서). 친구, 마을에 생긴 것 그림, 이름
  C.Q = [null,
    ['haesol', '해솔', 'map_block_path.webp', '점자블록 길'], ['miru', '미루', 'acc_rest.png', '조용한 쉼터'], ['harang', '하랑', 'acc_menu.png', '그림 메뉴판'],
    ['nuri', '누리', 'acc_ramp.png', '경사로'], ['harang', '하랑', 'card_harang_hand.webp', '그림 카드'], ['maru', '마루 할머니', 'acc_snail.png', '넉넉한 신호등'],
    ['daon', '다온', 'acc_guide7.png', '그림 안내판'], ['naru', '나루', 'acc_boat8.png', '두 마을 뱃길'], ['lumi', '루미', 'card_star.webp', '다시 빛나는 별']];
  // 퀴즈 앞 장에서 보여 줄 그 사람의 특징(C.Q와 같은 번호)
  C.QF = [null, '손과 귀로 길을 알아요', '조용한 곳이 편해요', '그림 카드로 말해요', '휠체어를 타고 다녀요', '하고 싶은 말을 그림 카드로 전해요', '천천히 걸어요', '긴 글보다 그림이 쉬워요', '손으로 말해요', '잃어버린 별을 찾고 있어요'];
  // 퀴즈 한 묶음(1~3문제): 누구를 도울까 → 게임 창 → 정리(무엇이 생겼나, 한 줄 정리)
  // 12/6: ttl = 정리 장 제목(1차시는 「누구에게 어떤 방법이 편했나요?」, 2차시는 「무엇이 생겼나요?」)
  C.round = (T, sec, no, qs, sum, lv = C.LV, ttl = '무엇이 생겼나요?') => {
    const url = C.GAME + '?q=' + (qs.length > 1 ? qs[0] + '-' + qs[qs.length - 1] : qs[0]) + '&lv=' + lv;
    const n = qs.length, w = n === 1 ? 560 : n === 2 ? 520 : 460, gap = n === 1 ? 0 : n === 2 ? 140 : 90;
    const x0 = (1920 - (n * w + (n - 1) * gap)) / 2;
    T.slide('kraft', h => {
      // 12/3 선생님: 「이번에 도울 친구」 대신 「이번에 만날 사람」, 그 사람의 특징을 한 번 더
      T.head(h, sec, '퀴즈 ' + no + '  이번에 만날 사람', { tw: 1000 });
      qs.forEach((q, i) => { const [k, nm] = C.Q[q], x = x0 + i * (w + gap);
        h.photo('pt_' + k + '.webp', { x, y: 170, w, h: 520, r: [-3, 2, -2][i], contain: true, cap: nm, capfs: 52, caph: 86, tape: 'tc', snd: i === 0 ? 'pop' : undefined, anim: 'drop' });
        h.paper(C.QF[q], { x: x - 20, y: 715, w: w + 40, h: 100, r: [1, -1, 1][i], bg: 'white', fs: C.QF[q].length > 13 ? 36 : 42, torn: true, step: 1, anim: 'pop' });
      });
      h.paper('어떤 방법이 편할까요? 같이 풀어 봐요', { x: 410, y: 860, w: 1100, h: 140, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl', step: 1, snd: 'chime', anim: 'pop' });
    });
    T.slide('cork', h => {
      h.paper('퀴즈 ' + no, { x: 40, y: 22, w: 230, h: 76, r: -3, bg: '#0f8f80', color: 'white', fs: 44, torn: true, tape: 'tl' });
      h.frame(url, { x: 100, y: 112, w: 1720, h: 868 });
      h.paper('다 풀었어요. 다음을 눌러요', { x: 560, y: 22, w: 600, h: 76, r: -1, bg: 'butter', color: 'green', fs: 40, torn: true, cls: 'cqdone' });
      h.link('창이 안 보이면 여기를 눌러요', url, { x: 1180, y: 22, w: 700, h: 76, r: 1, bg: 'cream', fs: 38, torn: true });
    });
    T.slide('kraft', h => {
      T.head(h, sec, '퀴즈 ' + no + '  ' + ttl, { tw: 1100 });
      qs.forEach((q, i) => { const [k, nm, im, lb] = C.Q[q], x = x0 + i * (w + gap);
        h.paper(null, { x, y: 170, w, h: 640, r: [-2, 1.5, -1][i], bg: ['sky', 'mint', 'lilac'][i], tape: 'tc' });
        h.stk('pt_' + k + '.webp', { x: x + 20, y: 190, w: w * .42, h: 300 });
        h.text(nm, { x: x + 10, y: 495, w: w * .46, h: 70, fs: 44 });
        h.stk(im, { x: x + w * .46, y: 230, w: w * .5, h: 300, pixel: DECK.px(im), step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'pop' });
        h.paper(lb, { x: x + 20, y: 640, w: w - 40, h: 130, r: 1, bg: 'white', color: 'green', fs: lb.length > 7 ? 44 : 54, torn: true, step: 1, anim: 'pop' });
      });
      h.paper(sum, { x: 260, y: 860, w: 1400, h: 150, r: -1, bg: 'butter', fs: sum.length > 22 ? 52 : 60, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
  };

  // 12/14 팝업북 표지: 새 그림 P3(펼친 책 위에 선 마을) 위에, 제목은 왼쪽 위 밤하늘, 인물은 광장에
  C.cover = (T, o) => (DECK.TH === 'pop' && DECK.POP.has('bg_cover')) ? T.slide('cover', h => {
    const fix = e => { e.dataset.pl = 'fix'; return e; };
    fix(h.paper(o.kicker + (C.SP ? '' : '  |  일반학교'), { x: 140, y: 40, w: C.SP ? 600 : 760, h: 70, r: 0, bg: 'white', fs: 32, color: 'purple', anim: 'slideL' }));
    fix(h.ransom(o.t1, { x: 130, y: 128, w: 900, fs: 112, anim: 'fade' }));
    fix(h.ransom(o.t2, { x: 130, y: 268, w: 1000, fs: Math.round((o.t2fs || 110) * 0.8), anim: 'fade' }));
    fix(h.paper(o.sub, { x: 140, y: 880, w: 600, h: 90, r: 0, bg: 'cream', fs: 44, color: 'red' }));
    fix(h.stk(o.pic, { x: o.picX ? o.picX - 120 : 760, y: 520, w: 300, h: 420, anim: 'drop', snd: 'pop' }));
    fix(h.stk('pt_lumi.webp', { x: 1040, y: 560, w: 180, h: 180, anim: 'pop' }));
  }) : T.slide('kraft', h => {
    h.photo('map.webp', { x: 1120, y: 110, w: 720, h: 500, r: 4, tape: 'tl br', cap: '별이 사라진 마을', capfs: 40, anim: 'drop' });
    h.paper(o.kicker + (C.SP ? '' : '  |  일반학교'), { x: 110, y: 110, w: C.SP ? 640 : 820, h: 80, r: -2, bg: 'white', fs: 36, color: 'purple', torn: true, tape: 'tl', anim: 'slideL' });
    h.ransom(o.t1, { x: 100, y: 250, w: 900, fs: 140, anim: 'fade' });
    h.ransom(o.t2, { x: 100, y: 440, w: 1040, fs: o.t2fs || 110, anim: 'fade', bgs: ['#ddd5f7', '#fffdf7', '#ffe59a', '#c4e2f4', '#f9c9cb', '#cdeed9', '#fffdf7', '#ddd5f7'] });
    h.paper(o.sub, { x: 120, y: 690, w: 620, h: 96, r: 1, bg: 'cream', fs: 48, color: 'red', torn: true });
    h.stk(o.pic, { x: o.picX || 860, y: 560, w: 380, h: 500, anim: 'slideR', snd: 'pop', loop: 'bob' });
    h.stk('pt_lumi.webp', { x: 1600, y: 620, w: 230, h: 210, anim: 'pop', loop: 'wiggle' });
    h.doo('star', { x: 900, y: 140, w: 110, h: 110, color: 'orange', sw: 8 });
    h.doo('spark', { x: 1460, y: 760, w: 110, h: 110, color: '#fff3b0', sw: 7 });
  });

  // 대답 방법: 말해요 / 가리켜요 / 카드를 골라요
  C.answerWays = (T, sec, sample, vo) => T.slide('kraft', h => {
    T.head(h, sec, '이렇게 대답해요');
    const xs = [170, 720, 1270];
    h.paper(null, { x: xs[0], y: 260, w: 480, h: 520, r: -2, tape: 'tc', step: 1, snd: 'pop', anim: 'rise' });
    h.say(sample, { x: xs[0] + 70, y: 330, w: 340, h: 200, fs: 76, color: 'red', step: 1, anim: 'pop', vo });
    h.text('말해요', { x: xs[0], y: 640, w: 480, h: 90, fs: 64, step: 1 });
    h.paper(null, { x: xs[1], y: 260, w: 480, h: 520, r: 1.5, tape: 'tc', step: 1, anim: 'rise' });
    h.stk('hand_point.webp', { x: xs[1] + 60, y: 330, w: 360, h: 260, step: 1, anim: 'slideR' });
    h.text('가리켜요', { x: xs[1], y: 640, w: 480, h: 90, fs: 64, step: 1 });
    h.paper(null, { x: xs[2], y: 260, w: 480, h: 520, r: -1, tape: 'tc', step: 1, anim: 'rise' });
    h.stk('card_yes.webp', { x: xs[2] + 90, y: 310, w: 300, h: 300, step: 1, anim: 'pop' });
    h.text('카드를 골라요', { x: xs[2], y: 640, w: 480, h: 90, fs: 60, step: 1 });
    h.paper('모두 좋은 대답이에요', { x: 510, y: 850, w: 900, h: 130, r: -1, bg: 'mint', color: 'green', fs: 64, torn: true, step: 2, snd: 'chime', anim: 'pop' });
    h.doo('spark', { x: 1420, y: 830, w: 120, h: 120, color: 'orange', step: 2 });
  });

  // 두 보기 고르기 (hint: strong 처음부터 형광펜 / mid 첫 클릭 / light 정답 때)
  C.choose = (T, sec, title, q, opts, ans, hint, okVo) => T.slide('kraft', h => {
    T.head(h, sec, title);
    h.stk(q.pt, { x: 110, y: 190, w: 240, h: 330, anim: 'slideL' });
    h.say(q.text, { x: 390, y: 220, w: 1300, h: 170, fs: 64, dir: 'l', bg: 'butter', nudge: 1, vo: q.vo });
    const xs = [270, 1030], y = 504, w = 640, hh = 486;   // 12/6 레이아웃: 안내 글과 카드 테이프가 닿지 않게 조금 내림
    const hs = hint === 'strong' ? 0 : hint === 'mid' ? 1 : 2;
    h.marker({ x: xs[ans] - 30, y: y - 30, w: w + 60, h: hh + 60, step: hs, r: -1 });
    opts.forEach(([im, lb], i) => h.pick(h.photo(im, { x: xs[i], y, w, h: hh, r: i ? 2 : -2, contain: true, cap: lb, capfs: 50, caph: 100, tape: 'tc', step: 0, pixel: DECK.px(im) }), i === ans, () => DECK.okThen(okVo)));
    C.lamp(h);   // 12/5 선생님: 힌트 보기 = 줄 당기는 등(누르기·끌기 둘 다)
    h.text('그림을 눌러서 골라요', { x: 390, y: 404, w: 1300, h: 50, fs: 36, color: '#4a463e', align: 'left' });   // 12/3: 오른쪽 작은 쪽지 대신 물음 아래 한 줄
  });

  // 12/5 선생님: 힌트 보기 등. 켜면 그 장의 형광펜(.marker)이 보임. 끌기는 setPointerCapture로 이 요소에만 듣고 손을 떼면 끝(창 리스너 없음)
  C.lamp = h => {
    const e = h.paper(null, { x: 1730, y: -40, w: 170, h: 420, bg: 'transparent', step: 0 }); e.classList.add('lamp'); e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', '힌트 보기');
    e.insertAdjacentHTML('beforeend', `<i class="cone"></i><img class="shade" src="${DECK.img('g_lamp.webp')}" alt=""><img class="cord" src="${DECK.img('g_cord.webp')}" alt=""><span class="llb">힌트 보기</span>`);
    const cord = e.querySelector('.cord'); let y0 = null, dy = 0, moved = false;
    const flip = () => { const sl = e.closest('.slide'), on = e.classList.toggle('lit'); sl.querySelectorAll('.marker').forEach(m => { if (m._base == null) m._base = m.classList.contains('show'); if (on) { m.classList.remove('hide'); m.classList.add('show'); } else if (!m._base) { m.classList.remove('show'); m.classList.add('hide'); } }); DECK.sfx(on ? 'chime' : 'pop'); };
    e.addEventListener('click', ev => ev.stopPropagation());
    e.addEventListener('pointerdown', ev => { ev.stopPropagation(); y0 = ev.clientY; dy = 0; moved = false; e.setPointerCapture(ev.pointerId); e.classList.add('drag'); });
    e.addEventListener('pointermove', ev => { if (y0 == null) return; const k = e.getBoundingClientRect().height / 420; dy = Math.max(0, Math.min(90, (ev.clientY - y0) / k)); if (dy > 6) moved = true; cord.style.transform = `translateY(${dy}px)`; });
    const up = () => { if (y0 == null) return; y0 = null; e.classList.remove('drag'); cord.style.transform = ''; if (!moved || dy > 40) flip(); };
    e.addEventListener('pointerup', up); e.addEventListener('pointercancel', () => { y0 = null; e.classList.remove('drag'); cord.style.transform = ''; });
    e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); flip(); } });
    return e;
  };

  // 게임 안내
  C.gameHow = (T, sec) => T.slide('kraft', h => {
    T.head(h, sec, '게임은 이렇게 해요');
    T.three(h, [['저절로 걸어가요', 'pt_hero.webp', 'blue', 'sky'], ['문제가 나오면 풀어요', 'hand_point.webp', 'teal', 'mint'], ['마을에 생긴 것을 봐요', 'acc_ramp.png', 'orange', 'butter']], { steps: [1, 2, 3] });
  });
  C.friends8 = (h, y0, step) => C.F8.forEach(([k, nm, c], i) => {
    const x = 130 + (i % 4) * 425, y = y0 + Math.floor(i / 4) * 350;
    h.photo('pt_' + k + '.webp', { x, y, w: 380, h: 335, r: [-3, 2, -1, 3, 2, -2, 3, -3][i], contain: true, cap: nm, capfs: nm.length > 3 ? 40 : 46, caph: 70, capColor: c, step, anim: 'drop', snd: i === 0 ? 'pop' : undefined });
  });
  C.A9 = [['map_block_path.webp', '점자블록'], ['acc_rest.png', '조용한 쉼터'], ['acc_menu.png', '그림 메뉴판'], ['acc_ramp.png', '경사로'], ['acc_turnboard.png', '그림 차례판'], ['acc_snail.png', '넉넉한 신호등'], ['acc_guide7.png', '그림 안내판'], ['acc_sign8.png', '수어 인사 표지'], ['acc_boat8.png', '두 마을 뱃길']];
  // 12/3 행동을 짚는 칭찬: 큰 제목도 한 일(「먼저 물어봤어요」)로
  C.praise = (T, pic, line, title, link, next) => T.slide('paper', h => {
    h.stk(pic, { x: 150, y: 220, w: 700, h: 640, anim: 'pop', snd: 'yay', loop: 'bob' });
    h.ransom(title || '참 잘했어요', { x: 900, y: 330, w: 950, fs: Math.min(150, Math.floor(900 / (title || '참 잘했어요').length)), anim: 'fade' });
    if (link) h.link('게임에서 더 해 보기', C.GAME, { x: 1380, y: 880, w: 460, h: 100, r: 0, bg: 'white', fs: 40, torn: true });
    h.paper(line, { x: 920, y: 600, w: 860, h: 120, r: -1.5, bg: 'butter', fs: 52, torn: true, tape: 'tl' });
    if (next) h.paper('다음 시간: ' + next, { x: 940, y: 760, w: 820, h: 100, r: 1, bg: 'lilac', fs: 44, torn: true });   // 12/5: 「다음 시간에는」 장을 칭찬 장에 합침
    [[900, 180], [1700, 220], [1760, 760], [820, 820]].forEach(([x, y], i) => h.doo('star', { x, y, w: 110 + i * 10, h: 110 + i * 10, color: ['orange', 'red', 'purple', 'teal'][i], sw: 8 }));
  });
  // 12/6: 보기 2·3개 자리(가운데 맞춤)와 글 크기
  // 그림 보기 밑 글: 칸 넓이에 맞춰 한 줄로
  C.capFs = (t, w) => Math.min(50, Math.floor((w - 40) / Math.max(1, t.replace(/["\s]/g, '').length + 1)));
  C.optsXY = n => { const w = n === 3 ? 500 : 640, gap = n === 3 ? 40 : 70, x0 = (1920 - (n * w + (n - 1) * gap)) / 2;
    return { w, xs: Array.from({ length: n }, (_, i) => x0 + i * (w + gap)), fs: t => n === 3 ? (t.length > 12 ? 44 : 50) : (t.length > 10 ? 54 : 62) }; };
  // 12/6: 마을 친구 한 줄(주인공 + 친구들). 「모두 별의 아이」처럼 「모두」를 말하는 장에서 주인공만 보이지 않게
  C.lineup = (h, ks, y, step) => { const w = Math.min(250, Math.floor(1700 / ks.length)), x0 = (1920 - ks.length * w) / 2;
    ks.forEach((k, i) => h.stk('pt_' + k + '.webp', { x: x0 + i * w, y, w: w - 10, h: 330, step, snd: i === 0 ? 'pop' : undefined, anim: 'pop' })); };
  // 글 보기 두 개 중 눌러서 맞히기 (그림이 맞지 않는 보기는 글로)
  C.tpick = (T, sec, title, q, opts, ans, o = {}) => T.slide('kraft', h => {
    T.head(h, sec, title, o.head);
    const pic = Array.isArray(opts[0]);
    if (q.pt) h.stk(q.pt, { x: 110, y: 190, w: 260, h: pic ? 290 : 360, anim: 'slideL' });   // 그림 보기 땐 인물을 줄여 첫 카드와 안 겹치게
    h.paper(q.text, { x: 420, y: 210, w: 1360, h: 200, r: -1, bg: 'cream', fs: q.text.length > 40 ? 46 : q.text.length > 30 ? 52 : 60, torn: true, tape: 'tl', nudge: 1, vo: q.vo });
    // 12/6: 보기 2개 또는 3개(일반학교 판은 그럴듯한 오답을 하나 더)
    const L = C.optsXY(opts.length);
    // 12/6 선생님: 보기 카드에 그림 단서(게임 인물 그림). 보기는 글만 또는 [그림, 글]
    if (pic) h.marker({ x: L.xs[ans] - 26, y: 474, w: L.w + 52, h: 420, step: 1, r: -1, snd: 'chime' });   // 그림 보기는 글을 가리지 않게 뒤에 형광 칸(C.choose와 같은 방식)
    opts.forEach((t, i) => h.pick(pic ? h.photo(t[0], { x: L.xs[i], y: 500, w: L.w, h: 390, r: [-1.5, 1.5, -1][i], contain: true, cap: t[1], capfs: C.capFs(t[1], L.w), caph: 86, tape: 'tc' })
      : h.paper(t, { x: L.xs[i], y: 520, w: L.w, h: 300, r: [-1, 1, -0.5][i], bg: ['cream', 'white', 'cream'][i], fs: L.fs(t), torn: true, tape: 'tc' }), i === ans));
    h.text('눌러서 골라요', { x: 420, y: pic ? 432 : 425, w: 1300, h: pic ? 50 : 60, fs: pic ? 36 : 40, color: '#4a463e', align: 'left' });
    if (!pic) h.doo('circle', { cls: 'ans', x: L.xs[ans] - 40, y: 480, w: L.w + 80, h: 380, color: 'green', sw: 12, step: 1, snd: 'chime' });
    if (o.after) h.paper(o.after, { x: 360, y: pic ? 914 : 900, w: 1200, h: 120, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 1, anim: 'pop' });
  });
  // 12/3 결정판 D1: 수업 안 작은 놀이 한 장(play.js). 게임 창(iframe)을 띄우지 않아 바로 시작
  C.game = (T, sec, id, title) => T.slide('cork', h => {
    const fs = Math.min(58, Math.floor(560 / title.length));
    T.head(h, sec, title, { tfs: fs, tw: Math.min(690, 120 + title.length * fs) });
    h.play(PLAY.GAMES[id]);
  });
  // 12/5 평가 개선 8: 생각 열기(답을 알려 주지 않고 손 들기만, 교사가 수를 적음). 같은 물음을 2차시 끝에 C.tpick으로 다시 물어 전후를 견줌
  C.poll = (T, sec, title, q, opts) => T.slide('kraft', h => {
    T.head(h, sec, title);
    if (q.pt) h.stk(q.pt, { x: 110, y: 190, w: 260, h: 360, anim: 'slideL' });
    h.paper(q.text, { x: 420, y: 210, w: 1360, h: 200, r: -1, bg: 'cream', fs: q.text.length > 40 ? 46 : q.text.length > 30 ? 52 : 60, torn: true, tape: 'tl', vo: q.vo });
    // 12/6: 보기는 [그림, 이름] 또는 글만(문자열), 2개 또는 3개
    const L = C.optsXY(opts.length);
    opts.forEach((o, i) => typeof o === 'string'
      ? h.paper(o, { x: L.xs[i], y: 500, w: L.w, h: 340, r: [-1, 1, -0.5][i], bg: ['cream', 'white', 'cream'][i], fs: L.fs(o), torn: true, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'rise' })
      : h.photo(o[0], { x: L.xs[i], y: 470, w: L.w, h: 420, r: [-2, 2, -1][i], contain: true, pixel: DECK.px(o[0]), cap: o[1], capfs: C.capFs(o[1], L.w), caph: 86, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'rise' }));
    h.paper('어느 쪽일까요? 손을 들거나 가리켜요', { x: 460, y: 950, w: 1000, h: 100, r: -1, bg: 'butter', fs: 48, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/5 평가 개선 7: 오늘 목표를 해냈나요? (학생이 가리켜 스스로 평가, 교사는 관찰 기록지에 적음)
  C.goalCheck = (T, sec, goal) => T.slide('kraft', h => {
    T.head(h, sec, '오늘 목표를 해냈나요?');
    h.paper(goal, { x: 260, y: 180, w: 1400, h: 200, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl tr', snd: 'pop', anim: 'pop', vo: 'goal_check' });
    // 12/5 선생님: 「혼자 했어요」 → 「내 방법으로 했어요」, 별 개수 줄 세우기 없앰. 누르면 체크가 그려지고 별 스티커(하나만 고름)
    const cards = [['내 방법으로 했어요', 'card_me.webp', 'green', 'mint'], ['도움 받아 했어요', 'card_ask.webp', 'orange', 'butter'], ['다음에 더 해요', 'card_wait.webp', 'blue', 'sky']].map(([t, im, c, bg], i) => {
      const x = 170 + i * 560, e = h.paper(null, { x, y: 450, w: 500, h: 460, r: [-2, 1.5, -1][i], bg, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'rise' });
      e.classList.add('gcard'); e.style.color = DECK.col ? DECK.col(c) : c; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', t);
      e.insertAdjacentHTML('beforeend', `<img class="gpic" src="${DECK.img(im)}" alt=""><span class="gt" style="font-size:${t.length > 7 ? 50 : 56}px">${t}</span><span class="gck"><img src="${DECK.img('g_box.webp')}" alt=""><img class="v" src="${DECK.img('g_check.webp')}" alt=""></span><img class="gst" src="${DECK.img('g_star.webp')}" alt="">`);
      return e;
    });
    const pickCard = e => { const on = !e.classList.contains('gon'); cards.forEach(x => { x.classList.remove('gon', 'gdim'); if (on && x !== e) x.classList.add('gdim'); }); if (on) { e.classList.add('gon'); DECK.sfx('chime'); } };
    cards.forEach(e => { e.addEventListener('click', ev => { ev.stopPropagation(); pickCard(e); }); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); pickCard(e); } }); });
    h.paper('손가락이나 카드로 알려요', { x: 510, y: 960, w: 900, h: 96, r: 1, bg: 'cream', fs: 46, torn: true, step: 2, anim: 'pop' });
  });
  window.COMMON = C;
})();
