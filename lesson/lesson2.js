// 2차시: 모두가 편한 마을을 만들어요 (초등 지적장애, 40분)
(function () {
  const C = COMMON;
  const T = DECK.start([['지난 시간', '#8e7cf0'], ['동기유발', '#ff9f43'], ['오늘 공부', '#f0a500'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
  C.cover(T, { kicker: '장애이해교육  |  별의 스펙트럼  |  2차시', t1: '모두가 편한', t2: '마을을 만들어요', t2fs: 96, sub: C.SP ? '마을을 바꾸면 할 수 있어요' : '사람이 아니라 마을을 바꿔요', pic: 'pt_nuri.webp', picX: 820 });

  // 지난 시간
  T.section(0, '지난 시간에 만난 친구', 'card_friend.webp');
  if (!C.SP) T.slide('kraft', h => {   // 12/5 평가 개선 3: 특수학교 판은 바로 친구 정리로
    T.head(h, 0, '지난 이야기');
    h.photo('st_grey.webp', { x: 110, y: 200, w: 820, h: 470, r: -2, cap: '별이 떨어진 마을', capfs: 44, tape: 'tl tr', step: 1, snd: 'pop' });
    h.photo('st_party.webp', { x: 990, y: 200, w: 820, h: 470, r: 2, cap: '별이 다시 빛나는 마을', capfs: 44, tape: 'tc', step: 2, snd: 'pop', anim: 'rise' });
    h.doo('arrow', { x: 860, y: 400, w: 160, h: 90, color: 'ink', sw: 9, step: 2 });
    h.paper('모두가 편한 방법을 찾으면<br>별이 다시 하늘로 올라가요', { x: 360, y: 800, w: 1200, h: 200, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  T.slide('kraft', h => {
    T.head(h, 0, '친구마다 편한 방법이 달랐어요');
    C.FRIENDS.forEach(([k, nm, , , , c], i) => h.photo('pt_' + k + '.webp', { x: 150 + i * 420, y: 190, w: 360, h: 500, r: [-3, 2, -2, 3][i], contain: true, cap: nm, capfs: 52, caph: 86, capColor: c, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    [['도와줄까?', 'red', 'pink'], ['기다려요', 'orange', 'butter'], ['친구 방법으로', 'green', 'mint']].forEach(([t, c, bg], i) =>
      h.paper(t, { x: 150 + i * 560, y: 800, w: 500, h: 160, r: [-2, 1, -1][i], bg, color: c, fs: 62, torn: true, tape: 'tc', step: 2, snd: i === 0 ? 'chime' : undefined, anim: 'pop' }));
  });

  // 동기유발: 게시판 전과 후
  T.section(1, '마을이 바뀌었어요', 'acc_lamp.png');
  T.slide('kraft', h => {
    T.head(h, 1, '무엇이 달라졌을까요?');
    h.photo('board_before.webp', { x: 110, y: 220, w: 820, h: 520, r: -3, contain: true, cap: '전', capfs: 56, capColor: '#8d7a5a', tape: 'tc', step: 1, snd: 'pop' });
    h.photo('board_after.webp', { x: 990, y: 200, w: 820, h: 520, r: 2.5, contain: true, cap: '후', capfs: 56, capColor: 'purple', tape: 'tc', step: 1, anim: 'slideR' });
    h.doo('circle', { x: 950, y: 160, w: 900, h: 620, color: 'green', sw: 12, step: 2, snd: 'chime' });
    h.paper('그림, 점자, 소리 단추, 점자블록이 생겼어요', { x: 360, y: 840, w: 1200, h: 140, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 2, anim: 'pop' });
  });
  T.slide('kraft', h => {
    T.head(h, 1, '이제 누가 읽을 수 있을까요?');
    h.photo('board_after.webp', { x: 90, y: 230, w: 760, h: 500, r: -2, contain: true, tape: 'tl tr', step: 1, snd: 'pop' });
    [['haesol', '해솔'], ['daon', '다온'], ['soyul', '소율'], ['hero', '나']].forEach(([k, nm], i) => {
      h.stk('pt_' + k + '.webp', { x: 920 + i * 240, y: 210, w: 220, h: 470, step: 1, anim: 'pop' });
      h.text(nm, { x: 920 + i * 240, y: 690, w: 220, h: 70, fs: 52, step: 1 });
    });
    h.ransom('모두 읽을 수 있어요', { x: 420, y: 830, w: 1300, fs: 96, step: 2, snd: 'chime' });
  });

  // 오늘 공부 (12/5: 구간 장은 빼고 목표 장으로 바로)
  T.slide('kraft', h => {
    T.head(h, 2, '오늘은 이것을 공부해요');
    h.paper('막힌 곳을 찾고<br>모두 편하게 <b style="color:#3a74c9">바꾸는 방법</b>을 골라요', { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, [['무엇을 바꿀까요?', 'guide_ramp.webp', 'blue', 'sky'], ['게임 퀴즈 다시', 'pt_gil.webp', 'teal', 'mint'], ['우리 학교에서 찾기', 'i7_guide_arrows.webp', 'green', 'cream']], { y: 460, h: 520, step: 2 });
  });
  if (!C.SP) C.answerWays(T, 2, '경사로!', 'a_ramp');   // 특수학교 판은 1차시에 익힘
  T.slide('kraft', h => {
    T.head(h, 2, '마을을 바꾸는 3단계');
    T.three(h, [['막힌 곳을 찾아요', 'card_look.webp', 'red', 'pink'], ['바꿀 방법을 골라요', 'hand_point.webp', 'orange', 'butter'], ['모두 할 수 있어요', 'card_together.webp', 'green', 'mint']], { steps: [1, 2, 3] });
  });

  // 활동 1: 무엇을 바꿀까요? (단서 강 -> 중 -> 약 -> 약, 정답 자리 왼 오 왼 오)
  T.section(3, '무엇을 바꿀까요?', 'guide_ramp.webp');
  const fix = (title, pt, prob, probLb, opts, ans, hint, also) => T.slide('kraft', h => {
    T.head(h, 3, title, { tw: 980 });
    // 단계 칩: 클릭마다 하나씩 켜짐
    [['찾기', '#2a2925'], ['고르기', '#2a2925'], ['편해요', 'green']].forEach(([t, c], i) => {
      h.paper(t, { x: 1350 + i * 180, y: 56, w: 160, h: 76, r: [-3, 2, -2][i], bg: '#efe6d2', color: '#a8977a', fs: 38, torn: true });
      h.paper(t, { x: 1350 + i * 180, y: 56, w: 160, h: 76, r: [-3, 2, -2][i], bg: c, color: 'white', fs: 38, torn: true, step: i === 0 ? 1 : i === 1 ? 1 : 2, anim: 'pop' });
    });
    h.paper(null, { x: 80, y: 190, w: 640, h: 640, r: -1.5, bg: 'pink', tape: 'tc' });
    h.stk(pt, { x: 100, y: 220, w: 250, h: 440 });
    h.photo(prob, { x: 360, y: 240, w: 330, h: 380, r: 3, contain: true });
    h.paper(probLb, { x: 120, y: 690, w: 560, h: 110, r: -1, bg: 'white', color: 'red', fs: 52, torn: true, nudge: 1 });
    h.doo('arrow', { x: 730, y: 450, w: 120, h: 80, color: 'ink', sw: 9, step: 1 });
    const xs = [870, 1390], y = 200, w = 470, hh = 600;
    const hs = hint === 'strong' ? 0 : hint === 'mid' ? 1 : 2;
    h.marker({ x: xs[ans] - 26, y: y - 26, w: w + 52, h: hh + 52, step: hs, r: -1 });
    opts.forEach(([im, lb], i) => h.pick(h.photo(im, { x: xs[i], y, w, h: hh, r: i ? 2 : -2, contain: true, cap: lb, capfs: lb.length > 8 ? 40 : 48, caph: 100, tape: 'tc' }), i === ans));
    h.paper('눌러 봐요', { x: 1740, y: 820, w: 160, h: 90, r: 4, bg: 'mint', color: 'green', fs: 34, torn: true });
    h.doo('circle', { cls: 'ans', x: xs[ans] - 46, y: y - 46, w: w + 92, h: hh + 92, color: 'green', sw: 12, step: 2, snd: 'chime' });
    h.paper(also, { x: 830, y: 880, w: 1030, h: 130, r: 1, bg: 'mint', color: 'green', fs: also.length > 15 ? 50 : 56, torn: true, tape: 'tl', step: 2, anim: 'pop' });
  });
  fix('누리가 가게에 가요', 'pt_nuri.webp', 'guide_stairs.webp', '계단만 있어요', [['guide_ramp.webp', '경사로를 놓아요'], ['guide_stairs.webp', '계단을 더 놓아요']], 0, 'strong', '누리도, 할머니도, 유모차도 들어가요');
  fix('다온이가 사용법을 읽어요', 'pt_daon.webp', 'i7_guide_longtext.webp', '글이 너무 길어요', [['guide_textsign.webp', '글을 더 써요'], ['i7_guide_arrows.webp', '그림 안내판']], 1, 'mid', '다온이도, 처음 온 사람도 알 수 있어요');
  fix('미루가 음악회에 가요', 'pt_miru.webp', 'guide_drum.webp', '소리가 너무 커요', [['guide_rest.webp', '헤드폰과 쉬는 자리'], ['guide_whistle.webp', '참으라고 해요']], 0, 'light', '미루도, 피곤한 사람도 쉬어 가요');
  fix('할머니가 길을 건너요', 'pt_maru.webp', 'guide_run.webp', '초록불이 너무 짧아요', [['guide_run.webp', '더 빨리 뛰어요'], ['guide_snail.webp', '기다려 주는 신호등']], 1, 'light', '할머니도, 아기와 함께 온 사람도 건너요');
  // 12/5 선생님 「할 수 있는 것」: 하랑이 강점(그림으로 잘 알려 줌)으로 직접 마을을 바꿈(게임 속도의 별 그림 시간표, SP01_harang_01)
  T.slide('kraft', h => {
    T.head(h, 3, '하랑이가 마을을 바꿔요');
    h.stk('pt_harang.webp', { x: 110, y: 230, w: 300, h: 560, snd: 'pop', anim: 'pop' });
    h.say('나, 알아', { x: 330, y: 190, w: 330, h: 150, fs: 58, dir: 'bl', color: 'orange', anim: 'pop', vo: 'SP01_harang_01' });
    h.paper('기차 시간표가 글뿐이라<br>헷갈려요', { x: 520, y: 430, w: 440, h: 190, r: -2, bg: 'white', color: 'red', fs: 44, torn: true, tape: 'tc', step: 1, anim: 'pop' });
    h.doo('arrow', { x: 970, y: 470, w: 130, h: 80, color: 'ink', sw: 9, step: 2 });
    h.photo('harang_timetable.webp', { x: 1120, y: 190, w: 640, h: 560, r: 2, contain: true, cap: '하랑이가 만든 그림 시간표', capfs: 42, caph: 80, tape: 'tc', step: 2, snd: 'pop', anim: 'drop' });
    h.paper('할머니도, 처음 온 사람도 기차를 타요', { x: 1000, y: 790, w: 860, h: 110, r: 1, bg: 'mint', color: 'green', fs: 44, torn: true, step: 3, anim: 'pop' });
    h.paper('하랑이가 잘하는 것으로 모두를 도왔어요', { x: 260, y: 930, w: 1400, h: 110, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 3, snd: 'chime', anim: 'pop' });
  });
  // 12/3 v2: 특수학교 판은 나루 놀이가 들어와 32장을 넘지 않게 이 장을 뺌(놀이마다 「친구가 해요」에서 같은 장면을 직접 봄)
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 3, '마을을 바꾸니까 모두 편해요');
    h.photo('sc_ramp_nuri.webp', { x: 170, y: 165, w: 720, h: 730, r: -2.5, cap: '누리가 혼자 올라가요', capfs: 50, caph: 100, capColor: 'purple', tape: 'tc', snd: 'pop', anim: 'drop' });
    h.photo('sc_cross_maru.webp', { x: 1030, y: 165, w: 720, h: 730, r: 2, cap: '할머니가 천천히 건너요', capfs: 50, caph: 100, capColor: 'green', tape: 'tc', step: 1, snd: 'pop', anim: 'slideR' });
    h.paper('사람이 아니라 마을을 바꿔요', { x: 420, y: 920, w: 800, h: 120, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 3, '모두를 위한 디자인');
    h.paper('처음부터 누구나 쓰기 편하게 만드는 것을<br><b>유니버설 디자인</b>이라고 해요', { x: 200, y: 190, w: 1520, h: 210, r: -1, bg: 'cream', fs: 56, torn: true, tape: 'tl tr', step: 1, snd: 'pop', anim: 'pop' });
    [['acc_ramp.png', '경사로'], ['acc_guide7.png', '그림 안내판'], ['acc_snail.png', '넉넉한 신호등']].forEach(([im, lb], i) => h.photo(im, { x: 200 + i * 520, y: 450, w: 440, h: 400, r: [-2, 1.5, -1][i], contain: true, pixel: DECK.px(im), cap: lb, capfs: 44, tape: 'tc', step: 1, anim: 'rise' }));
    h.paper('우리 주변에는 또 무엇이 있을까요?', { x: 360, y: 910, w: 1200, h: 120, r: 1, bg: 'butter', fs: 54, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/3 선생님: 「몸으로 별 만들기」 대신 활동 1 정리로 우리 주변 유니버설 디자인 예시(그림은 제미나이, 그림원본_1203/)
  T.slide('kraft', h => {
    T.head(h, 3, C.SP ? '우리 주변에도 있어요' : '우리 주변 유니버설 디자인', { tfs: 56 });
    [['ud_bus.webp', '낮은 버스와 발판'], ['ud_door.webp', '턱 없는 자동문'], ['ud_lever.webp', '누르는 문손잡이'], ['ud_elev.webp', '점자와 소리 단추'], ['ud_toilet.webp', '그림 표지'], ['ud_tap.webp', '저절로 나오는 물']].forEach(([im, lb], i) => {
      const row = Math.floor(i / 3), col = i % 3;
      h.photo(im, { x: 170 + col * 540, y: 170 + row * 390, w: 460, h: 360, r: [-2, 1.5, -1, 1, -1.5, 2][i], contain: true, cap: lb, capfs: 42, caph: 70, tape: 'tc', step: row + 1, snd: col === 0 ? 'pop' : undefined, anim: 'rise' });
    });
    h.paper('처음부터 모두가 편하게 만든 것들이에요', { x: 360, y: 950, w: 1200, h: 110, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 3, snd: 'chime', anim: 'pop' });
  });

  // 활동 2: 게임 퀴즈 다시 (짧게, 단계를 한 칸 올림)
  T.section(4, '게임 퀴즈 다시 풀기', 'pt_gil.webp');
  if (!C.SP) C.gameHow(T, 4);   // 12/5 평가 개선 3: 특수학교 판은 1차시에 해 봐서 뺌
  // 1~3문제씩 풀고 바로 정리(12/1 선생님)
  // 12/3 선생님: 2차시도 한 번에 두 명씩
  C.round(T, 4, 1, [6, 7], '초록불은 넉넉하게, 안내는 그림으로 바꿨어요');
  C.round(T, 4, 2, [8, 9], '함께 바꾸니 마을에 별이 다시 빛나요');

  T.slide('kraft', h => {
    T.head(h, 4, '게임 끝에 나온 말');
    h.stk('card_together.webp', { x: 110, y: 230, w: 640, h: 560 });
    // 12/3: 특수학교 판은 「환경」 대신 「마을」(추상어 줄이기)
    h.paper(C.SP ? '마을을 바꿨어요' : '불편한 사람이 아니라', { x: 820, y: 250, w: 980, h: 180, r: -1, bg: 'lilac', fs: 70, torn: true, tape: 'tl', step: 1, snd: 'pop', anim: 'slideR' });
    h.paper(C.SP ? '그래서 모두 할 수 있어요' : '불편한 환경을 바꿨어요', { x: 800, y: 480, w: 1020, h: 190, r: 1, bg: 'cream', fs: 78, torn: true, tape: 'tr', step: 1, anim: 'slideR' });
    h.doo('under', { x: 900, y: 650, w: 820, h: 70, color: 'red', sw: 11, step: 1 });
    h.paper('누구에게 편해졌나요?', { x: 560, y: 840, w: 820, h: 140, r: -1, bg: 'mint', color: 'green', fs: 62, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });

  // 활동 3: 우리 학교에서 찾아요
  T.section(5, '우리 학교에서 찾아요', 'i7_guide_arrows.webp');
  T.slide('kraft', h => {
    T.head(h, 5, '우리 학교에도 있을까요?');
    const ph = [['sch_ramp.webp', '경사로'], ['sch_block.webp', '점자블록'], ['sch_door.webp', '그림 안내판'], ['sch_elev.webp', '엘리베이터']].map(([im, lb], i) =>
      h.photo(im, { x: 120 + i * 430, y: 200, w: 390, h: 540, r: [-3, 2, -2, 3][i], cap: lb, capfs: 54, caph: 96, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper('본 적 있으면 손을 들어요', { x: 460, y: 850, w: 1000, h: 140, r: -1, bg: 'mint', color: 'green', fs: 64, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    // 12/5 평가 개선 11: 선생님이 찍은 우리 학교 사진을 네 칸에 넣기(이 기기에서만, 올리지 않음). 새로 고르면 앞 주소는 풂
    const bt = h.paper('우리 학교 사진 넣기', { x: 1520, y: 40, w: 360, h: 84, r: 1, bg: 'white', fs: 36, torn: true, link: true });
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.hidden = true; bt.appendChild(inp);
    let urls = [];
    bt.addEventListener('click', ev => { ev.stopPropagation(); if (ev.target !== inp) inp.click(); });
    inp.addEventListener('change', () => {
      const fs = [...inp.files].slice(0, 4); if (!fs.length) return;
      urls.forEach(u => URL.revokeObjectURL(u)); urls = fs.map(f => URL.createObjectURL(f));
      urls.forEach((u, i) => { const im = ph[i].querySelector('.img'); im.style.backgroundImage = `url(${u})`; im.classList.remove('pixel', 'contain'); });
      inp.value = '';
    });
  });
  T.slide('kraft', h => {
    T.head(h, 5, '우리 학교에 무엇이 있으면 좋을까요?', { tfs: 58 });
    h.paper(null, { x: 100, y: 200, w: 560, h: 700, r: -2, bg: 'pink', tape: 'tc', step: 1, snd: 'pop', anim: 'rise' });
    h.stk('card_ask.webp', { x: 150, y: 240, w: 460, h: 460, step: 1, anim: 'pop' });
    h.text('친구에게 물어봐요', { x: 100, y: 760, w: 560, h: 90, fs: 54, color: 'red', step: 1 });
    // 12/5 평가 개선 2: 나에게 필요한 것과 친구에게 필요한 것을 따로
    ['나는?', '친구는?'].forEach((t, i) => {
      h.paper('?', { x: 740 + i * 560, y: 220, w: 500, h: 520, r: [2, -2][i], bg: 'white', color: '#d8cdb6', fs: 260, lined: true, tape: 'tc', step: 1, anim: 'drop' });
      h.paper(t, { x: 820 + i * 560, y: 180, w: 340, h: 90, r: [-2, 2][i], bg: ['sky', 'pink'][i], fs: 52, torn: true, step: 1, anim: 'pop' });
    });
    h.paper('학습지에 그리거나 골라요', { x: 780, y: 810, w: 980, h: 140, r: 1, bg: 'butter', fs: 60, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });

  // 정리
  T.section(6, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 6, '막힌 곳을 찾고<br>모두 편하게 <b style="color:#3a74c9">바꾸는 방법</b>을 골라요');   // 12/5 평가 개선 7
  T.slide('kraft', h => {
    T.head(h, 6, C.SP ? '마을을 바꿔요' : '사람이 아니라 마을을 바꿔요');
    [['guide_stairs.webp', 'guide_ramp.webp'], ['i7_guide_longtext.webp', 'i7_guide_arrows.webp'], ['guide_drum.webp', 'guide_rest.webp'], ['guide_run.webp', 'guide_snail.webp']].forEach(([a, b], i) => {
      const x = 110 + (i % 2) * 870, y = 190 + Math.floor(i / 2) * 330, st = 1;
      h.paper(null, { x, y, w: 820, h: 300, r: [-1.5, 1, 1, -1.5][i], tape: 'tc', step: st, snd: i === 0 ? 'pop' : undefined, anim: 'drop' });
      h.stk(a, { x: x + 40, y: y + 25, w: 280, h: 250, step: st, anim: 'pop' });
      h.doo('arrow', { x: x + 340, y: y + 110, w: 140, h: 80, color: 'green', sw: 10, step: st });
      h.stk(b, { x: x + 500, y: y + 25, w: 280, h: 250, step: st, anim: 'pop' });
    });
    h.paper('바꾸면 모두 함께할 수 있어요', { x: 380, y: 880, w: 1160, h: 140, r: -1, bg: 'butter', fs: 64, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/1 선생님: 마을이 바뀌면 스스로 해요 · 바뀐 마을 · 도와줘 · 전하는 말 · 엔딩 영상
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 6, '마을이 바뀌면 혼자 할 수 있어요');
    h.photo('pt_haesol.webp', { x: 160, y: 190, w: 480, h: 780, r: -2, contain: true, cap: '해솔', capfs: 60, caph: 96, tape: 'tc', step: 1, snd: 'pop' });
    h.photo('map_block_path.webp', { x: 760, y: 190, w: 980, h: 580, r: 1, cap: '노란 점자블록 길', capfs: 48, tape: 'tc', step: 1, anim: 'rise' });
    h.say('노란 길도 끝까지 이어졌네.<br>이제 나도 갈 수 있어.', { x: 760, y: 810, w: 980, h: 170, fs: 50, dir: 'l', step: 2, snd: 'pop', anim: 'pop', vo: 'TD04_haesol_03' });
  });
  if (!C.SP) T.slide('kraft', h => {   // 12/5: 특수학교 판은 퀴즈 정리 장에서 이미 봄
    T.head(h, 6, '마을이 이렇게 바뀌었어요');
    C.Q.slice(1).forEach(([, , im, nm], i) => {
      const row = i < 5 ? 0 : 1, col = row ? i - 5 : i, n = row ? 4 : 5, w = 320, gap = 40, x0 = (1920 - (n * w + (n - 1) * gap)) / 2;
      h.photo(im, { x: x0 + col * (w + gap), y: 180 + row * 360, w, h: 320, r: [-2, 1.5, -1, 2, -1.5][col], contain: true, cap: nm, capfs: nm.length > 8 ? 34 : 42, caph: 70, tape: 'tc', step: row + 1, snd: col === 0 ? 'pop' : undefined, anim: 'drop' });
    });
    h.paper('모두 마을 사람들이 함께 찾은 방법이에요', { x: 360, y: 920, w: 1200, h: 120, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/3 E7: 일반학교 판에만 「권리」 한 장
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 6, '편한 방법은 약속이에요');
    h.stk('card_together.webp', { x: 140, y: 230, w: 520, h: 520, step: 0 });
    h.paper('편한 방법을 마련하는 것은<br>친절이 아니라 약속이에요', { x: 760, y: 220, w: 1040, h: 230, r: -1, bg: 'cream', fs: 62, torn: true, tape: 'tl', step: 1, snd: 'pop', anim: 'pop' });
    h.paper('우리나라에는 「장애인차별금지법」이 있어요', { x: 760, y: 520, w: 1040, h: 140, r: 1, bg: 'white', color: 'red', fs: 50, torn: true, step: 1, anim: 'pop' });
    h.paper('경사로, 점자, 그림 안내는 모두가 함께 쓰는 마을의 약속이에요', { x: 260, y: 860, w: 1400, h: 130, r: -1, bg: 'butter', fs: 48, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 6, '나도 도와줘 하고 말해요');
    h.stk('pt_gil.webp', { x: 140, y: 210, w: 300, h: 300, step: 1, snd: 'pop', anim: 'pop' });
    h.say('모를 땐 이렇게 말해도 돼.<br>도와줘.', { x: 470, y: 210, w: 640, h: 240, fs: 52, dir: 'l', step: 1, anim: 'pop', vo: 'HM02_gil_10' });
    h.photo('pt_hero.webp', { x: 150, y: 540, w: 300, h: 460, r: -2, contain: true, tape: 'tc', step: 2, anim: 'rise' });
    h.say('누리야, 도와줘.<br>미끄러운 곳을 모르겠어.', { x: 480, y: 600, w: 680, h: 240, fs: 50, dir: 'l', step: 2, snd: 'pop', anim: 'pop', vo: 'HM02_hero_11' });
    h.photo('pt_nuri.webp', { x: 1260, y: 330, w: 480, h: 600, r: 2.5, contain: true, cap: '누리', capfs: 52, caph: 86, tape: 'tc', step: 2, anim: 'slideR' });
    h.paper('누구나 도울 수 있고, 누구나 도움을 받을 수 있어요', { x: 1180, y: 190, w: 640, h: 120, r: -2, bg: 'mint', color: 'green', fs: 44, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/5 평가 개선 6: 특수학교 판에도 권리 한 장(법 이름 없이 쉬운 말, 「필요해요」 말하기 = 자기옹호의 권리 알기)
  if (C.SP) T.slide('kraft', h => {
    T.head(h, 6, '편한 방법은 약속이에요');
    h.stk('card_together.webp', { x: 140, y: 230, w: 520, h: 520, step: 0 });
    h.paper('경사로, 그림 안내, 조용한 자리는<br>우리 모두가 받을 수 있는 약속이에요', { x: 720, y: 220, w: 1100, h: 230, r: -1, bg: 'cream', fs: 56, torn: true, tape: 'tl', step: 1, snd: 'pop', anim: 'pop' });
    h.say('나는 그림 안내가 필요해요.', { x: 760, y: 540, w: 900, h: 170, fs: 58, dir: 'l', color: 'blue', step: 2, anim: 'pop', vo: 'need_pic' });
    h.paper('필요한 것은 "필요해요" 하고 말해요', { x: 360, y: 880, w: 1200, h: 120, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 6, '별의 스펙트럼이 전하는 말');
    [['사람마다 편한 방법이 달라요', 'cream'], ['마을을 바꾸면 모두 함께해요', 'butter'], ['도와줄까? 묻고, 대답을 기다려요', 'cream'], ['대신 하지 않고 친구 방법으로 해요', 'butter'], ['나도 도와줘 하고 말해요', 'cream']].forEach(([t, bg], i) => {
      h.num(i + 1, { x: 300, y: 200 + i * 162, step: i < 3 ? 1 : 2, bg: 'ink', anim: 'pop' });
      h.paper(t, { x: 410, y: 186 + i * 162, w: 1200, h: 116, r: [-1, 1, -0.5, 1, -1][i], bg, fs: 56, torn: true, align: 'left', pad: 40, step: i < 3 ? 1 : 2, snd: i === 0 || i === 3 ? 'pop' : undefined, anim: 'slideR' });
    });
  });
  T.slide('kraft', h => {
    T.head(h, 6, '마지막 이야기');
    h.video('video/ending.mp4', { x: 250, y: 190, w: 1420, h: 820, r: 0 });
  });
  T.slide('cork', h => {
    T.head(h, 6, '우리는 모두 별의 아이');
    h.stk('pt_hero.webp', { x: 150, y: 200, w: 420, h: 820, step: 1, snd: 'pop', anim: 'slideL' });
    h.stk('pt_lumi.webp', { x: 560, y: 220, w: 260, h: 240, step: 1, anim: 'pop', loop: 'bob' });
    // 12/3 E5: 돕는 사람만이 아니라 주고받는 사람 모두
    h.paper('묻는 사람도, 도와줘 하는 사람도,<br>내가 할게 하는 사람도', { x: 860, y: 220, w: 960, h: 270, r: -1, bg: 'lilac', fs: 56, torn: true, tape: 'tl tr', step: 1, anim: 'slideR' });
    h.ransom('모두 별의 아이예요', { x: 860, y: 600, w: 1040, fs: 82, step: 2, snd: 'chime' });
    h.doo('star', { x: 1650, y: 820, w: 140, h: 140, color: 'butter', fill: '#ffe59a', sw: 6, step: 2 });
  });
  // 12/5 평가 개선 8: 1차시 첫 「생각 열기」와 같은 물음을 다시(교사는 손 든 수를 견줌)
  C.tpick(T, 6, '다시 생각해요', { pt: 'pt_harang.webp', text: '하랑이가 식당에서 메뉴를 고르기 어려워요.' }, ['하랑이가 글을 더 공부해요', '그림 메뉴판을 놓아요'], 1, { after: '마을을 바꾸면 하랑이도 고를 수 있어요' });
  C.praise(T, 'card_together.webp', '모두가 편한 마을을 만들었어요', '마을을 바꿨어요');
  DECK.run();
})();
