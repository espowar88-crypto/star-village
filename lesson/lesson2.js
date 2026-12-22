// 2차시: 모두가 편한 마을을 만들어요 (40분)
// 12/6 다시 짬: 지난 시간 → 동기유발(게시판 전후·생각 열기) → 오늘 공부(목표·3단계 루틴) → 활동 1 무엇을 바꿀까(특수 보기 2개 단서 강→약 / 일반 그럴듯한 오답 포함 3개)·권리
//   → 활동 2 누리와 마을 길 바꾸기 → 활동 3 우리 학교(사진·교실 바꾸기 놀이) → 정리(목표 확인·다시 생각해요·칭찬·다음 시간)
//   정리에 있던 도와줘·전하는 말·엔딩 영상·별의 아이는 3차시(마지막 차시) 정리로, 권리는 활동 1 끝으로 옮김. 생각 열기는 같은 차시 끝에서 다시 물음(전후 비교)
(function () {
  const C = COMMON;
  const T = DECK.start([['지난 시간', '#8e7cf0'], ['동기유발', '#ff9f43'], ['오늘 공부', '#f0a500'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
  C.cover(T, { kicker: '장애이해교육  |  별의 스펙트럼  |  2차시', t1: '모두가 편한', t2: '마을을 만들어요', t2fs: 96, sub: C.SP ? '마을을 바꾸면 할 수 있어요' : '사람이 아니라 마을을 바꿔요', pic: 'pt_nuri.webp', picX: 820 });

  const GOAL = C.SP ? '막힌 곳을 찾고<br>모두 편하게 <b style="color:#3a74c9">바꾸는 방법</b>을 골라요'
    : '불편이 생기는 곳을 찾아<br><b style="color:#3a74c9">바꿀 방법과 까닭</b>을 말해요';
  // 지난 시간
  T.section(0, '지난 시간에 만난 친구', 'card_friend.webp');
  T.slide('kraft', h => {
    T.head(h, 0, '친구마다 편한 방법이 달랐어요');
    C.FRIENDS.forEach(([k, nm, , , , c], i) => h.photo('pt_' + k + '.webp', { x: 150 + i * 420, y: 190, w: 360, h: 500, r: [-3, 2, -2, 3][i], contain: true, cap: nm, capfs: 52, caph: 86, capColor: c, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper(C.SP ? '친구마다, 나도 편한 방법이 있었어요' : '방법이 맞지 않으면 불편해진다는 것도 생각했어요', { x: 260, y: 800, w: 1400, h: 150, r: -1, bg: 'butter', fs: C.SP ? 62 : 52, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 동기유발: 게시판 전과 후
  T.section(1, '마을이 바뀌었어요', 'acc_lamp.png');
  T.slide('kraft', h => {
    T.head(h, 1, '무엇이 달라졌을까요?');
    h.photo('board_before.webp', { x: 110, y: 220, w: 820, h: 520, r: -3, contain: true, cap: '전', capfs: 56, capColor: '#8d7a5a', tape: 'tc', step: 1, snd: 'pop' });
    MO.board(h.photo('board_after.webp', { x: 990, y: 200, w: 820, h: 520, r: 2.5, contain: true, cap: '후', capfs: 56, capColor: 'purple', tape: 'tc', step: 1, anim: 'slideR' }));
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
    h.ransom('여러 방법으로 읽을 수 있어요', { x: 420, y: 830, w: 1300, fs: 96, step: 2, snd: 'chime' });
  });

  // 12/6: 생각 열기를 1차시에서 이 차시로 옮김(같은 차시 끝 「다시 생각해요」와 전후 비교). 사람을 바꾸는 보기 둘, 마을을 바꾸는 보기 하나
  const MENU_Q={pt:'pt_harang.webp',alt:'하랑',text:'하랑이는 그림을 가리켜 주문하고 싶어요.<br>찻집에 어떤 메뉴판을 놓을까요?'};
  const MENU_O=[['g_card_bread.webp','글자만 있는 메뉴판','written'],['g_card_bread.webp','그림이 있는 메뉴판','pictured'],['pz_speaker.png','소리만 나는 메뉴판','spoken']];
  C.poll(T, 1, '생각 열기', MENU_Q, MENU_O);

  // 오늘 공부 (12/5: 구간 장은 빼고 목표 장으로 바로)
  T.slide('kraft', h => {
    T.head(h, 2, '오늘은 이것을 공부해요');
    h.paper(GOAL, { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: C.SP ? 60 : 54, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, [['무엇을 바꿀까요?', 'guide_ramp.webp', 'blue', 'sky'], ['누리와 마을 길 바꾸기', 'pt_nuri.webp', 'teal', 'mint'], ['우리 학교 바꾸기', 'sch_ramp.webp', 'green', 'cream']], { y: 460, h: 520, step: 2 });
  });
  if (C.SP) C.answerWays(T, 2, '경사로!', 'a_ramp');   // 12/6: 특수학교 판은 차시마다 대답 방법 루틴(일반학교 판은 1차시에 익힘)
  T.slide('kraft', h => {
    T.head(h, 2, '마을을 바꾸는 3단계');
    T.three(h, [['막힌 곳을 찾아요', 'card_look.webp', 'red', 'pink'], ['바꿀 방법을 골라요', 'hand_point.webp', 'orange', 'butter'], ['써 보고 다시 물어요', 'card_together.webp', 'green', 'mint']], { steps: [1, 2, 3] });
  });

  // 활동 1: 무엇을 바꿀까요? (단서 강 -> 중 -> 약 -> 약, 정답 자리 왼 오 왼 오)
  T.section(3, '무엇을 바꿀까요?', 'guide_ramp.webp');
  // 12/6: 특수학교 판은 보기 2개(단서 강→중→약→약, 정답 자리 왼 오 왼 오). 일반학교 판은 「그럴듯하지만 안 맞는 것」(사람에게 기대거나 따로 떼어 놓기)을 더한 3개와 까닭 한 줄
  const fix = (title, pt, prob, probLb, opts, ans, hint, also, why) => C.rowSlide(T,['힌트 보기','이유 보기'],h=>{
    T.head(h, 3, title, { tw: 980 });
    // 단계 칩: 클릭마다 하나씩 켜짐
    [['찾기', '#2a2925'], ['고르기', '#2a2925'], ['편해요', 'green']].forEach(([t, c], i) => {
      h.paper(t, { x: 1350 + i * 180, y: 56, w: 160, h: 76, r: [-3, 2, -2][i], cls:'baseStep'+i,bg:'#efe6d2',color:'#75644c', fs: 38, torn: true });
      h.paper(t, { x: 1350 + i * 180, y: 56, w: 160, h: 76, r: [-3, 2, -2][i], bg: c, color: 'white', fs: 38, torn: true, step: i === 0 ? 1 : i === 1 ? 1 : 2, anim: 'pop' });
    });
    h.paper(null, { x: 80, y: 190, w: 640, h: 640, r: -1.5, bg: 'pink', tape: 'tc' });
    h.stk(pt, { x: 100, y: 220, w: 250, h: 440 });
    h.photo(prob, { x: 360, y: 240, w: 330, h: 380, r: 3, contain: true });
    h.paper(probLb, { x: 120, y: 690, w: 560, h: 110, r: -1, bg: 'white', color: 'red', fs: 52, torn: true, nudge: 1 });
    h.doo('arrow', { x: 730, y: 450, w: 120, h: 80, color: 'ink', sw: 9, step: 1 });
    const n = opts.length, y = 200, w = n === 3 ? 320 : 470, hh = n === 3 ? 560 : 600, xs = n === 3 ? [860, 1205, 1550] : [870, 1390];
    const hs = hint === 'strong' ? 0 : hint === 'mid' ? 1 : 2;
    h.marker({ x: xs[ans] - 22, y: y - 22, w: w + 44, h: hh + 44, step: hs, r: -1 });
    opts.forEach(([im, lb], i) => h.pick(h.photo(im, { x: xs[i], y, w, h: hh, r: [-2, 2, -1][i], contain: true, cap: lb, capfs: n === 3 ? (lb.length > 7 ? 34 : 40) : (lb.length > 8 ? 40 : 48), caph: n === 3 ? 120 : 100, tape: 'tc' }), i === ans));
    if (n === 2) h.paper('눌러 봐요', { x: 1700, y: 808, w: 160, h: 64, r: 4, bg: 'mint', color: 'green', fs: 34, torn: true });
    // 12/6 레이아웃: 초록 동그라미가 정답 카드 글을 가려서 뺌. 정답은 뒤의 형광 칸과 아래 쪽지로 알림
    h.paper(also, { x: 830, y: n === 3 ? 820 : 880, w: 1030, h: 120, r: 1, bg: 'mint', color: 'green', fs: also.length > 15 ? 48 : 56, torn: true, tape: 'tl', step: 2, anim: 'pop', snd: 'chime' });
    if (why) h.paper(why, { x: 80, y: 960, w: 1780, h: 96, r: -0.5, bg: 'white', color: 'red', fs: 40, torn: true, step: 2, anim: 'pop' });
  });
  // 12/6 40분 맞춤: 할머니 장면은 뺌(활동 2 게임 퀴즈 6번 넉넉한 신호등과 겹침)
  if (C.SP) {
    fix('누리가 가게에 가요', 'pt_nuri.webp', 'guide_stairs.webp', '계단만 있어요', [['guide_ramp.webp', '경사로를 놓아요'], ['guide_stairs.webp', '계단을 더 놓아요']], 0, 'strong', '누리도, 할머니도, 유모차도 들어가요');
    fix('다온이가 사용법을 읽어요', 'pt_daon.webp', 'i7_guide_longtext.webp', '글이 너무 길어요', [['guide_textsign.webp', '글을 더 써요'], ['i7_guide_arrows.webp', '그림 안내판']], 1, 'mid', '다온이도, 처음 온 사람도 알 수 있어요');
    fix('미루가 음악회에 가요', 'pt_miru.webp', 'guide_drum.webp', '소리가 너무 커요', [['guide_rest.webp', '헤드폰과 쉬는 자리'], ['guide_whistle.webp', '호루라기를 불어요']], 0, 'light', '미루도, 피곤한 사람도 쉬어 가요');
  } else {
    C.question(T,3,'누리가 가게에 가요',{pt:'pt_nuri.webp',alt:'누리',text:'누리는 원할 때 직접 가게에 들어가고 싶어요.<br>계단만 있는 입구를 어떻게 바꿀까요?'},
      [['guide_stairs.webp','벨로 직원을 불러요','call'],['guide_ramp.webp','경사로를 놓아요'],['guide_stairs.webp','안내판을 달아요','sign']],1,
      {retry:'바퀴가 지나갈 길이 있나요?',after:'벨로 직원을 부를 수 있어요. 경사로가 있으면 누리가 기다리지 않고 들어갈 수 있어요.'});
    C.question(T,3,'다온이가 길을 찾아요',{pt:'pt_daon.webp',text:'안내 글이 너무 길어요. 다온이는 그림을 보고 싶어요.<br>어떤 안내판이 있으면 길을 찾기 쉬울까요?'},
      [['i7_guide_arrows.webp','그림 화살표'],['guide_textsign.webp','글로 쓴 안내판'],['i7_guide_longtext.webp','긴 글로 쓴 쪽지']],0,
      {after:'그림 화살표로 방향을 알려 주면 다온이도 처음 온 사람도 길을 찾을 수 있어요.'});
    C.question(T,3,'미루가 음악회에 가요',{pt:'pt_miru.webp',text:'북소리가 커요. 미루는 친구들과 음악회에 있고 싶어요.<br>어떻게 하면 함께 들을 수 있을까요?'},
      [['guide_whistle.webp','호루라기를 불어요'],['g_place_s2rest.webp','다른 방에서 쉬어요'],['guide_rest.webp','헤드폰과 쉬는 자리']],2,
      {after:'미루는 헤드폰을 쓰고 음악회에 함께할 수 있어요. 쉬고 싶을 땐 쉴 수도 있어요.'});
  }
  // 12/5 선생님 「할 수 있는 것」: 하랑이 강점(그림으로 잘 알려 줌)으로 직접 마을을 바꿈(게임 속도의 별 그림 시간표, SP01_harang_01)
  T.slide('kraft', h => {
    T.head(h, 3, '하랑이가 마을을 바꿔요');
    h.stk('pt_harang.webp', { x: 110, y: 230, w: 300, h: 560, snd: 'pop', anim: 'pop' });
    h.say('나, 알아', { x: 485, y: 190, w: 395, h: 150, fs: 58, dir: 'bl', color: 'orange', anim: 'pop', vo: 'SP01_harang_01' });
    h.paper('기차 시간표가 글뿐이라<br>헷갈려요', { x: 520, y: 430, w: 440, h: 190, r: -2, bg: 'white', color: 'red', fs: 44, torn: true, tape: 'tc', step: 1, anim: 'pop' });
    h.doo('arrow', { x: 970, y: 470, w: 130, h: 80, color: 'ink', sw: 9, step: 2 });
    h.photo('harang_timetable.webp', { x: 1120, y: 190, w: 640, h: 560, r: 2, contain: true, cap: '하랑이가 만든 그림 시간표', capfs: 42, caph: 80, tape: 'tc', step: 2, snd: 'pop', anim: 'drop' });
    h.paper('할머니도, 처음 온 사람도 기차를 타요', { x: 1000, y: 790, w: 860, h: 110, r: 1, bg: 'mint', color: 'green', fs: 44, torn: true, step: 3, anim: 'pop' });
    h.paper('하랑이가 잘하는 것으로 마을을 바꿨어요', { x: 260, y: 930, w: 1400, h: 110, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 3, snd: 'chime', anim: 'pop' });
  });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 3, '모두를 위한 디자인');
    h.paper('처음부터 누구나 쓰기 편하게 만드는 것을<br><b>유니버설 디자인</b>이라고 해요', { x: 200, y: 190, w: 1520, h: 210, r: -1, bg: 'cream', fs: 56, torn: true, tape: 'tl tr', step: 1, snd: 'pop', anim: 'pop' });
    [['acc_ramp.png', '경사로'], ['acc_guide7.png', '그림 안내판'], ['acc_snail.png', '넉넉한 신호등']].forEach(([im, lb], i) => h.photo(im, { x: 200 + i * 520, y: 450, w: 440, h: 400, r: [-2, 1.5, -1][i], contain: true, pixel: DECK.px(im), cap: lb, capfs: 44, tape: 'tc', step: 1, anim: 'rise' }));
    h.paper('우리 주변에는 또 무엇이 있을까요?', { x: 360, y: 910, w: 1200, h: 120, r: 1, bg: 'butter', fs: 54, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/3 선생님: 활동 1 정리로 우리 주변 유니버설 디자인 예시(그림은 제미나이, 그림원본_1203/)
  T.slide('kraft', h => {
    T.head(h, 3, C.SP ? '우리 주변에도 있어요' : '우리 주변 유니버설 디자인', { tfs: 56 });
    [['ud_bus.webp', '낮은 버스와 발판'], ['ud_door.webp', '턱 없는 자동문'], ['ud_lever.webp', '누르는 문손잡이'], ['ud_elev.webp', '점자와 소리 단추'], ['ud_toilet.webp', '그림 표지'], ['ud_tap.webp', '저절로 나오는 물']].forEach(([im, lb], i) => {
      const row = Math.floor(i / 3), col = i % 3;
      h.photo(im, { x: 170 + col * 540, y: 170 + row * 390, w: 460, h: 360, r: [-2, 1.5, -1, 1, -1.5, 2][i], contain: true, cap: lb, capfs: 42, caph: 70, tape: 'tc', step: row + 1, snd: col === 0 ? 'pop' : undefined, anim: 'rise' });
    });
    h.paper('처음부터 여러 사람이 쓰기 편하게 만들어요', { x: 360, y: 950, w: 1200, h: 110, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 3, snd: 'chime', anim: 'pop' });
  });
  // 12/6 생각할 거리(일반): 한 사람만 쓴다면? → 편의는 친절이 아니라 약속(권리). 정리에 있던 권리 장을 여기로
  if (!C.SP) C.tpick(T, 3, '한 사람만 쓴다면?', { pt: 'pt_nuri.webp', text: '이 가게에 휠체어를 타는 사람이 누리 한 명뿐이에요. 경사로가 없어도 될까요?' }, [['o_nuri_left_out.webp', '한 명뿐이니 그냥 둬요'], ['o_build_ramp.webp', '한 명이라도 막히면 바꿔요']], 1, { after: '누리도 가게에 들어갈 권리가 있어요' });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 3, '함께 참여할 권리가 있어요');
    h.stk('card_together.webp', { x: 140, y: 230, w: 520, h: 520, step: 0 });
    h.paper('누구나 함께 참여할 수 있게<br>필요한 방법을 마련해요', { x: 760, y: 220, w: 1040, h: 230, r: -1, bg: 'cream', fs: 62, torn: true, tape: 'tl', step: 1, snd: 'pop', anim: 'pop' });
    h.paper('우리나라에는 「장애인차별금지법」이 있어요', { x: 760, y: 520, w: 1040, h: 140, r: 1, bg: 'white', color: 'red', fs: 50, torn: true, step: 1, anim: 'pop' });
    h.paper('정당한 이유 없이 필요한 편의를 거부하면 차별이 될 수 있어요', { x: 260, y: 860, w: 1400, h: 130, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 12/5 평가 개선 6: 특수학교 판 권리 한 장(법 이름 없이 쉬운 말, 「필요해요」 말하기)
  if (C.SP) T.slide('kraft', h => {
    T.head(h, 3, '함께 참여할 권리가 있어요');
    h.stk('card_together.webp', { x: 140, y: 230, w: 520, h: 520, step: 0 });
    h.paper('나도 함께할 권리가 있어요.<br>필요한 방법을 요청할 수 있어요.', { x: 720, y: 220, w: 1100, h: 230, r: -1, bg: 'cream', fs: 56, torn: true, tape: 'tl', step: 1, snd: 'pop', anim: 'pop' });
    h.say('나는 그림 안내가 필요해요.', { x: 760, y: 540, w: 900, h: 170, fs: 58, dir: 'l', color: 'blue', step: 2, anim: 'pop', vo: 'need_pic' });
    h.paper('말이나 그림, 몸짓으로 알려도 좋아요', { x: 360, y: 880, w: 1200, h: 120, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 활동 2: 누리 놀이(경사로 길이를 직접 바꾸고 누리가 올라감) → 게임 퀴즈
  T.section(4, '누리와 마을 길 바꾸기', 'pt_nuri.webp');
  C.game(T, 4, 'n4', '누리의 경사로');
  C.round(T, 4, 1, C.SP ? [6, 7] : [6, 7, 8], C.SP ? '초록불은 넉넉하게, 안내는 그림으로 바꿨어요' : '신호를 늘리고 그림을 더했어요. 뱃길은 나루가 안내했어요.');

  // 활동 3: 우리 학교에서 찾고 바꾸기(실생활 일반화)
  T.section(5, '우리 학교를 바꿔요', 'sch_ramp.webp');
  T.slide('kraft', h => {
    T.head(h, 5, '우리 학교에도 있을까요?');
    const ph = [['sch_ramp.webp', '경사로'], ['sch_block.webp', '점자블록'], ['sch_door.webp', '그림 안내판'], ['sch_elev.webp', '엘리베이터']].map(([im, lb], i) =>
      h.photo(im, { x: 120 + i * 430, y: 200, w: 390, h: 540, r: [-3, 2, -2, 3][i], cap: lb, capfs: 54, caph: 96, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper('본 적 있는 곳을 가리켜도 좋아요', { x: 460, y: 850, w: 1000, h: 140, r: -1, bg: 'mint', color: 'green', fs: 64, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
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
  C.game(T, 5, 'n9', '우리 교실 바꾸기');
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 5, '우리 학교에 무엇이 있으면 좋을까요?', { tfs: 58 });
    h.paper(null, { x: 100, y: 200, w: 560, h: 700, r: -2, bg: 'pink', tape: 'tc', step: 1, snd: 'pop', anim: 'rise' });
    h.stk('card_ask.webp', { x: 150, y: 240, w: 460, h: 460, step: 1, anim: 'pop' });
    h.text('그 친구에게 먼저 물어봐요', { x: 100, y: 760, w: 560, h: 90, fs: 46, color: 'red', step: 1 });
    ['어디가 막혔나요?', '왜 바꿔야 하나요?'].forEach((t, i) => {
      h.paper('?', { x: 740 + i * 560, y: 308, w: 500, h: 430, r: [2, -2][i], bg: 'white', color: '#d8cdb6', fs: 260, lined: true, tape: 'tc', step: 1, anim: 'drop' });
      h.paper(t, { x: 770 + i * 560, y: 180, w: 440, h: 90, r: [-2, 2][i], bg: ['sky', 'pink'][i], fs: 44, torn: true, step: 1, anim: 'pop' });
    });
    h.paper('장소와 바꿀 방법, 까닭을 글이나 그림으로 알려요', { x: 780, y: 810, w: 980, h: 140, r: 1, bg: 'butter', fs: 54, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });

  // 정리: 목표 확인 → 정리 → 다시 생각해요(생각 열기와 같은 물음) → 칭찬·다음 시간
  T.section(6, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 6, GOAL);
  T.slide('kraft', h => {
    T.head(h, 6, C.SP ? '마을을 바꿔요' : '사람이 아니라 마을을 바꿔요');
    [['guide_stairs.webp', 'guide_ramp.webp'], ['i7_guide_longtext.webp', 'i7_guide_arrows.webp'], ['guide_drum.webp', 'guide_rest.webp'], ['guide_run.webp', 'guide_snail.webp']].forEach(([a, b], i) => {
      const x = 110 + (i % 2) * 870, y = 190 + Math.floor(i / 2) * 330, st = 1;
      h.paper(null, { x, y, w: 820, h: 300, r: [-1.5, 1, 1, -1.5][i], tape: 'tc', step: st, snd: i === 0 ? 'pop' : undefined, anim: 'drop' });
      h.stk(a, { x: x + 40, y: y + 25, w: 280, h: 250, step: st, anim: 'pop' });
      h.doo('arrow', { x: x + 340, y: y + 110, w: 140, h: 80, color: 'green', sw: 10, step: st });
      h.stk(b, { x: x + 500, y: y + 25, w: 280, h: 250, step: st, anim: 'pop' });
    });
    h.paper(C.SP ? '바꾸면 모두 함께할 수 있어요' : '참여를 막는 환경을 함께 바꿔요', { x: 300, y: 880, w: 1320, h: 140, r: -1, bg: 'butter', fs: C.SP ? 64 : 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  C.tpick(T,6,'다시 생각해요',MENU_Q,[MENU_O[2],MENU_O[0],MENU_O[1]],2,{
    retry:'하랑이가 가리킬 빵 그림을 찾아봐요.',
    result:'o_picture_menu.webp',resultAlt:'하랑이가 그림 메뉴판에서 먹고 싶은 것을 직접 가리켜요.',
    after:'하랑이는 그림을 가리켜 골랐어요.<br>소리로 듣고 싶은 사람에게는 소리 메뉴도 필요해요.'});
  C.question(T,6,'처음 가는 도서관',{pt:'pt_daon.webp',text:'책을 빌리는 방법이 긴 글로만 적혀 있어요.<br>다온이는 순서를 그림으로 보고 싶어요. 무엇을 바꿀까요?'},
    [['i7_guide_longtext.webp','긴 글을 더 붙여요'],['guide_turnboard.webp','그림으로 순서를 보여 줘요']],1,
    {after:'그림으로 순서를 보여 주면 누가 무엇을 할 수 있나요? 동작으로 보여 줘도 좋아요.'});
  C.praise(T, 'card_together.webp', '모두가 편한 마을을 만들었어요', '마을을 바꿨어요', false, C.SP ? '나에게 편한 방법을 말해요' : '서로의 방법을 묻고 존중해요');
  DECK.run();
})();
