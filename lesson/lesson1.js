// 1차시: 사람마다 편한 방법이 달라요 (40분)
// 12/6 선생님 「수업 목표 → 그에 따른 활동 → 정리, 한 차시 흐름. 특수학교 판은 특수교육학적으로, 일반학교 판은 생각할 거리를 더」
//  흐름: 동기유발(별 이야기) → 오늘 공부(목표·대답 방법) → 활동 1 친구 만나기(단서 강→중→약) → 활동 2 미루 놀이와 게임 퀴즈(직접 해 보기)
//        → 활동 3 나에게 편한 방법(특수) / + 불편은 어디서 생길까·공평(일반) → 정리(목표 확인·형성평가·칭찬·다음 시간)
//  「도와줄까? 세 약속·역할놀이·대신 해 주지 않아요」는 3차시(묻고 존중해요)로 옮김: 1차시가 「장애 친구 = 도움 받는 사람」으로 시작하지 않게
(function () {
  const C = COMMON;
  const T = DECK.start([['동기유발', '#ff9f43'], ['오늘 공부', '#f0a500'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
  C.cover(T, { kicker: '장애이해교육  |  별의 스펙트럼  |  1차시', t1: '사람마다', t2: '편한 방법이 달라요', t2fs: 80, sub: '마을 친구들을 만나요', pic: 'pt_hero.webp' });

  // 시작 (12/3 결정판 D5: 표지 다음 구간 장은 빼서 장 수를 줄임)
  // 12/1 18시 선생님: 왜 별이 사라졌는지 짧은 이야기(게임 인트로 영상 + 설명 세 장)
  T.slide('kraft', h => {
    T.head(h, 0, '별의 스펙트럼 첫 이야기');
    h.video('video/intro.mp4', { x: 250, y: 190, w: 1420, h: 820, r: 0, subs: C.SP ? C.INTRO_SUBS.filter((x, i) => i !== 2 && i !== 4) : C.INTRO_SUBS });
  });
  T.slide('kraft', h => {
    T.head(h, 0, '어느 밤, 별이 떨어졌어요');
    h.photo('st_party.webp', { x: 110, y: 190, w: 560, h: 330, r: -2, cap: '별이 빛나던 마을', capfs: 42, tape: 'tl', step: 1, snd: 'pop' });
    h.doo('arrow', { x: 690, y: 330, w: 130, h: 80, color: 'ink', sw: 9, step: 1 });
    h.photo('st_grey.webp', { x: 840, y: 190, w: 560, h: 330, r: 2, cap: '빛을 잃은 마을', capfs: 42, tape: 'tc', step: 1, anim: 'rise' });
    h.paper('그런데 어느 밤,<br>별이 하나둘 떨어졌어요', { x: 1440, y: 230, w: 420, h: 260, r: 2, bg: 'cream', color: 'red', fs: 42, torn: true, tape: 'tc', step: 1, anim: 'slideR', vo: 'S01_nar_07' });
    h.stk('pt_lumi.webp', { x: 130, y: 640, w: 240, h: 240, step: 2, anim: 'pop' });
    h.say('별이 하던 일을 알아내면,<br>별을 다시 올릴 수 있을 거야', { x: 400, y: 620, w: 700, h: 250, fs: 48, dir: 'l', step: 2, anim: 'pop', vo: 'S01_rumi_08' });
    h.paper('친구에게 편한 방법을 찾으면<br>별이 다시 빛나요', { x: 1180, y: 680, w: 640, h: 230, r: -2, bg: 'butter', fs: 50, torn: true, tape: 'tc', step: 2, snd: 'chime', anim: 'pop' });
  });
  if (!C.SP) T.slide('kraft', h => {   // 12/5 평가 개선 3: 특수학교 판은 활동 1에서 한 명씩 만나므로 뺌
    T.head(h, 0, '이 마을에 사는 친구들');
    C.FRIENDS.forEach(([k, nm, , , , c], i) => h.photo('pt_' + k + '.webp', { x: 130 + i * 425, y: 210, w: 380, h: 560, r: [-3, 2, -2, 3][i], contain: true, cap: nm, capfs: 56, caph: 90, capColor: c, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper('모두 자기에게 편한 방법이 있어요', { x: 360, y: 860, w: 1200, h: 130, r: -1, bg: 'butter', fs: 60, torn: true, step: 2, snd: 'chime', anim: 'pop' });
    // 12/3 「손으로 인사해요」 장을 여기로 합침: 손 흔들기도, "안녕"도 인사(보지 못하는 친구·닿기 싫은 친구도 생각)
    h.stk('hand_wave.webp', { x: 1240, y: 40, w: 120, h: 120, step: 1, anim: 'pop' });
    h.paper('손을 흔들거나 "안녕" 해요', { x: 1370, y: 52, w: 500, h: 96, r: 1, bg: 'cream', fs: 38, torn: true, step: 1, anim: 'pop' });
  });

  const GOAL = C.SP ? '친구마다 편한 방법이 달라요<br><b style="color:#d64545">나도 편한 방법</b>이 있어요'
    : '사람마다 편한 방법이 다른 것을 알고<br><b style="color:#d64545">불편이 어디서 생기는지</b> 생각해요';

  // 오늘 공부
  T.slide('kraft', h => {
    T.head(h, 1, '오늘은 이것을 공부해요');
    h.paper(GOAL, { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: C.SP ? 62 : 56, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, [['마을 친구 만나기', 'card_friend.webp', 'blue', 'sky'], ['미루 놀이와 퀴즈', 'pt_miru.webp', 'teal', 'mint'], [C.SP ? '나에게 편한 방법' : '불편은 어디서?', 'card_me.webp', 'green', 'cream']], { y: 460, h: 520, step: 2 });
  });
  C.answerWays(T, 1, '해솔!', 'a_haesol');

  // 활동 1: 친구 만나기 (방법을 하나씩 → 누구에게 편할까 단서 강→중→약)
  T.section(2, '마을 친구를 만나요', 'card_friend.webp');
  C.FRIENDS.forEach(([k, nm, say, im, how, c, good], i) => T.slide('kraft', h => {
    T.head(h, 2, C.josa(nm, '이를', '를') + ' 만나요');
    h.photo('pt_' + k + '.webp', { x: 130, y: 190, w: 480, h: 640, r: -3, contain: true, cap: nm, capfs: 60, caph: 96, capColor: c, tape: 'tc' });
    // 12/3 E4: 하랑이도 자기 방법(그림 카드)으로 스스로 소개(카드 말풍선, 목소리 대신 종이 소리)
    if (k === 'harang') h.say('<img src="' + DECK.img('card_harang_hand.webp') + '" alt="그림 카드" style="height:150px;vertical-align:middle;margin-right:18px">나는 그림 카드로 말해', { x: 720, y: 200, w: 1080, h: 230, fs: 60, dir: 'l', bg: 'cream', step: 1, snd: 'paper', anim: 'pop' });
    else h.say(say, { x: 720, y: 200, w: 1080, h: 230, fs: 68, dir: 'l', step: 1, snd: 'pop', anim: 'pop', vo: k === 'miru' ? 'f_miru2' : 'f_' + k });
    h.photo(im, { x: 760, y: 500, w: 560, h: 480, r: 2.5, contain: true, tape: 'tl', step: 2, snd: 'pop', anim: 'rise' });
    h.paper('잘하는 것<br>' + good, { x: 120, y: 860, w: 500, h: 150, r: 1, bg: 'cream', fs: 40, torn: true, tape: 'tc', step: 1, anim: 'pop' });
    if (how.includes('|')) how.split('|').forEach((t, j) => h.paper(t, { x: 1360 + j * 240, y: 560 + j * 20, w: 220, h: 150, r: j ? 3 : -3, bg: 'white', color: c, fs: 60, torn: true, step: 2, anim: 'slideR' }));
    else h.paper(how, { x: 1360, y: 540, w: 460, h: 200, r: -2, bg: 'white', color: c, fs: 56, torn: true, step: 2, anim: 'slideR' });
    h.paper('이렇게 하면 편해요', { x: 1380, y: 800, w: 430, h: 110, r: 1.5, bg: 'mint', color: 'green', fs: 46, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  }));
  // 12/3 결정판 D4: 일반학교 판에만 장애 이름 한 장. 12/6: 하랑이는 진단 이름이 정해져 있지 않아 이름 없이 방법으로만(주석과 본문이 달랐던 것 고침)
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 2, '장애 이름도 알아 두어요');
    [['haesol', '해솔', '시각장애', '손으로 점자를 읽고,<br>귀로 들어요'], ['miru', '미루', '자폐성장애', '소리에 예민한 사람이<br>많아요. 미루도 그래요'], ['nuri', '누리', '지체장애', '휠체어를 타고<br>다녀요'], ['daon', '다온', '지적장애', '긴 글보다<br>그림이 쉬워요'], ['naru', '나루', '청각장애', '손으로 말하는<br>수어를 써요']].forEach(([k, nm, d, how], i) => {
      const x = 130 + i * 340;
      h.photo('pt_' + k + '.webp', { x, y: 190, w: 300, h: 400, r: [-1, 1, -1, 1, -1][i], contain: true, cap: nm, capfs: 46, caph: 76, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined });
      h.paper(d, { x, y: 620, w: 300, h: 100, bg: 'white', color: 'red', fs: d.length > 5 ? 36 : 42, torn: true, step: 1, anim: 'pop' });
      h.text(how, { x: x - 10, y: 735, w: 320, h: 120, fs: 34, color: '#2a2925', step: 1 });
    });
    h.paper('이름이 같아도 편한 방법은 사람마다 달라요. 그래서 그 사람에게 물어요', { x: 210, y: 890, w: 1500, h: 120, r: -1, bg: 'butter', fs: 48, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_haesol.webp', vo: 'q_haesol', text: '해솔이가 읽기 편한 게시판은?' }, [['board_before.webp', '종이 글만 있어요'], ['board_after.webp', '점자와 소리가 있어요']], 1, 'strong', 'ok_haesol');
  C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_miru.webp', vo: 'q_miru', text: '미루가 쉬고 싶을 때 좋은 곳은?' }, [['guide_rest.webp', '조용히 쉬는 자리'], ['guide_drum.webp', '북소리가 큰 곳']], 0, 'mid', 'ok_miru');
  C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_harang.webp', vo: 'q_harang', text: '하랑이와 이야기할 때 좋은 것은?' }, [['card_harang_hand.webp', '그림 카드'], ['i7_guide_longtext.webp', '긴 글 쪽지']], 0, 'light', 'ok_harang');

  // 활동 2: 미루 놀이(직접 해 보기) → 게임 퀴즈. 놀이는 「미루에게 물어야 미루가 고른 방법을 안다」(사람마다 다름)를 손으로 함
  T.section(3, '미루 놀이와 게임 퀴즈', 'pt_miru.webp');
  C.game(T, 3, 'n2', '미루의 조용한 무대');
  if (!C.SP) C.gameHow(T, 3);
  C.round(T, 3, 1, [1, 2], '해솔이는 발로 느끼는 길, 미루는 조용한 곳이 편해요', C.LV, '어떤 방법이 편했나요?');
  // 12/6 40분 맞춤: 일반판 퀴즈 2회차(3·4번)는 뺌. 놀이를 붙여 시간이 넘침

  // 활동 3: 나에게 편한 방법(특수학교 학생 = 당사자, 모두 맞는 답) / 일반: 불편은 어디서 생길까, 똑같이 = 공평?
  T.section(4, C.SP ? '나에게 편한 방법' : '불편은 어디서 생길까요?', C.SP ? 'card_me.webp' : 'guide_stairs.webp');
  T.slide('kraft', h => {
    T.head(h, 4, '나는 어떻게 하면 편할까요?');
    h.stk('pt_hero.webp', { x: 120, y: 200, w: 300, h: 640, anim: 'slideL' });
    [['board_picture.webp', '그림으로 보면'], ['card_rest.webp', '조용한 곳이면'], ['card_slow.webp', '천천히 하면']].forEach(([im, lb], i) =>
      h.pick(h.photo(im, { x: 480 + i * 470, y: 220, w: 420, h: 520, r: [-2, 1.5, -1][i], contain: true, cap: lb + '<br>편해요', capfs: 42, caph: 120, tape: 'tc', snd: i === 0 ? 'pop' : undefined, anim: 'drop' }), true));
    h.paper('나에게 맞는 것을 가리켜요. 모두 좋은 답이에요', { x: 460, y: 860, w: 1360, h: 120, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 1, snd: 'chime', anim: 'pop', vo: 'me_ways' });
  });
  if (!C.SP) {
    T.slide('kraft', h => {
      T.head(h, 4, '생각해 봐요');
      h.stk('pt_haesol.webp', { x: 120, y: 200, w: 260, h: 460, anim: 'slideL' });
      h.paper('해솔이에게 "그냥 눈으로 읽어 봐"라고 하면<br>어떨까요?', { x: 430, y: 210, w: 1360, h: 220, r: -1, bg: 'cream', fs: 54, torn: true, tape: 'tl' });
      h.paper('해솔이는 못 읽는 게 아니라 다른 방법으로 읽어요', { x: 430, y: 520, w: 1300, h: 140, r: 1, bg: 'cream', color: 'red', fs: 52, torn: true, step: 1, snd: 'pop', anim: 'pop' });
      h.paper('그 사람에게 맞는 방법을 찾아요', { x: 560, y: 720, w: 1100, h: 140, r: -1, bg: 'mint', color: 'green', fs: 56, torn: true, step: 2, snd: 'chime', anim: 'pop' });
    });
    // 12/6 생각할 거리: 불편은 사람이 아니라 막힌 곳에서(사회적 모델). 2차시 「마을을 바꿔요」로 이어짐
    C.tpick(T, 4, '불편은 어디서 생길까요?', { pt: 'pt_nuri.webp', vo: 'q_shop', text: '누리가 가게에 들어가지 못했어요. 왜 그럴까요?' }, [['o_nuri_wheel.webp', '누리가 휠체어를 타서'], ['o_shop_stairs.webp', '가게 앞에 계단만 있어서']], 1, { after: '경사로가 있으면 누리는 혼자 들어가요. 막힌 곳이 문제예요' });
    // 12/6 생각할 거리: 똑같이 = 공평일까(같은 것 주기와 모두 할 수 있게 하기)
    T.slide('kraft', h => {
      T.head(h, 4, '똑같이 하면 공평할까요?');
      h.photo('guide_stairs.webp', { x: 120, y: 190, w: 560, h: 520, r: -2, contain: true, cap: '모두에게 같은 계단', capfs: 44, caph: 86, tape: 'tc' });
      h.paper('모두에게 똑같이 계단을 주면<br>공평할까요?', { x: 760, y: 200, w: 1040, h: 220, r: 1, bg: 'cream', fs: 58, torn: true, tape: 'tl' });
      h.paper('짝과 이야기해 봐요', { x: 760, y: 450, w: 560, h: 100, r: -1, bg: 'white', fs: 44, torn: true });
      h.photo('guide_ramp.webp', { x: 1380, y: 450, w: 420, h: 330, r: 2, contain: true, cap: '경사로도 있는 길', capfs: 38, caph: 70, tape: 'tc', step: 1, snd: 'pop', anim: 'rise' });
      h.paper('같은 것을 주는 것보다<br>모두가 할 수 있게 하는 것이 공평해요', { x: 220, y: 830, w: 1480, h: 180, r: -1, bg: 'mint', color: 'green', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
  }

  // 정리: 목표 확인 → 정리 → 형성평가 → 칭찬·다음 시간
  T.section(5, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 5, GOAL);
  T.slide('kraft', h => {
    T.head(h, 5, '친구마다 편한 방법이 달라요');
    C.FRIENDS.forEach(([k, nm, , im, , c], i) => {
      const x = 120 + i * 430;
      h.paper(null, { x, y: 200, w: 390, h: 470, r: [-2, 2, -1, 2.5][i], tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'rise' });
      h.stk('pt_' + k + '.webp', { x: x + 10, y: 220, w: 190, h: 360, step: 1, anim: 'pop' });
      h.stk(im, { x: x + 190, y: 300, w: 190, h: 220, step: 1, anim: 'pop' });
      h.text(nm, { x, y: 590, w: 390, h: 70, fs: 52, color: c, step: 1 });
    });
    h.paper(C.SP ? '나도 편한 방법이 있어요' : '방법이 맞지 않으면 불편해져요. 그러면 방법을 바꿔요', { x: 260, y: 790, w: 1400, h: 150, r: -1, bg: 'butter', fs: C.SP ? 64 : 52, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 형성평가(활동과 다른 친구·다른 물음으로 일반화 확인)
  if (C.SP) C.tpick(T, 5, '누구에게 편할까요?', { pt: 'pt_nuri.webp', vo: 'q_bakery', text: '누리가 빵집에 가요. 무엇이 편할까요?' }, [['o_shop_stairs.webp', '계단'], ['o_shop_ramp.webp', '경사로']], 1, { after: '누리는 경사로가 편해요' });
  else C.tpick(T, 5, '어떻게 생각해요?', { pt: 'pt_haesol.webp', vo: 'q_haesol_who', text: '해솔이는 눈으로 글을 읽지 않아요. 해솔이는 어떤 사람일까요?' }, [['o_haesol_print.webp', '읽지 못하는 사람'], ['o_haesol_braille.webp', '다른 방법으로 읽는 사람']], 1, { after: '방법이 다를 뿐이에요' });
  C.praise(T, 'card_friend.webp', C.SP ? '친구 방법과 내 방법을 알았어요' : '편한 방법이 다른 까닭을 생각했어요', '친구 방법을 알았어요', false, '마을을 바꾸어 모두가 할 수 있게 해요');
  DECK.run();
})();
