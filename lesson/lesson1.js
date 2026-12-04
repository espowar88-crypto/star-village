// 1차시: 사람마다 편한 방법이 달라요 (초등 지적장애, 40분)
(function () {
  const C = COMMON;
  const T = DECK.start([['시작', '#ff9f43'], ['오늘 공부', '#f0a500'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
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

  // 12/5 평가 개선 8: 생각 열기(답은 아직 알려 주지 않음). 2차시 끝에 같은 물음
  C.poll(T, 0, '생각 열기', { pt: 'pt_harang.webp', text: '하랑이가 식당에서 메뉴를 고르기 어려워요.', vo: 'think_menu' }, [['i7_guide_longtext.webp', '하랑이가 글을 더 공부해요'], ['acc_menu.png', '그림 메뉴판을 놓아요']]);

  // 오늘 공부 (12/5: 구간 장은 빼고 목표 장으로 바로)
  T.slide('kraft', h => {
    T.head(h, 1, '오늘은 이것을 공부해요');
    h.paper('친구마다 편한 방법을 알고<br><b style="color:#d64545">도와줄까?</b> 하고 물어요', { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: 62, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, [['마을 친구 만나기', 'card_friend.webp', 'blue', 'sky'], ['게임 퀴즈 풀기', 'pt_gil.webp', 'teal', 'mint'], ['도와줄까? 연습', 'card_ask.webp', 'green', 'cream']], { y: 460, h: 520, step: 2 });
  });
  C.answerWays(T, 1, '해솔!', 'a_haesol');
  T.slide('kraft', h => {
    T.head(h, 1, '도와줄 때 세 가지 약속');
    T.three(h, [['도와줄까? 물어요', 'card_ask.webp', 'red', 'pink'], ['대답을 기다려요', 'card_wait.webp', 'orange', 'butter'], ['친구 방법으로 해요', 'card_together.webp', 'green', 'mint']], { steps: [1, 2, 3] });
  });

  // 활동 1: 친구 만나기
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
  // 12/3 결정판 D4: 일반학교 판에만 장애 이름 한 장(게임 기획안 v2.1의 인물 설정 그대로. 하랑이는 진단 이름이 정해져 있지 않아 방법으로만)
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 2, '장애 이름도 알아 두어요');
    // 12/5 평가 개선 9·10: 다온(지적장애, 게임 기획안 v2.2 생각의 별 당사자)을 더하고, 미루는 한 특성을 장애 전체로 말하지 않게
    [['haesol', '해솔', '시각장애', '손으로 점자를 읽고,<br>귀로 들어요'], ['miru', '미루', '자폐성장애', '소리에 예민한 사람이<br>많아요. 미루도 그래요'], ['harang', '하랑', '의사소통장애', '그림 카드로<br>말해요'], ['nuri', '누리', '지체장애', '휠체어를 타고<br>다녀요'], ['daon', '다온', '지적장애', '긴 글보다<br>그림이 쉬워요'], ['naru', '나루', '청각장애', '손으로 말하는<br>수어를 써요']].forEach(([k, nm, d, how], i) => {   // 12/5 선생님 「할 수 있는 것」: 나루(청각장애, 게임 함께의 별)
      const x = 66 + i * 302;
      h.photo('pt_' + k + '.webp', { x, y: 190, w: 280, h: 400, r: [-1, 1, -1, 1, -1, 1][i], contain: true, cap: nm, capfs: 46, caph: 76, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined });
      h.paper(d, { x, y: 620, w: 280, h: 100, bg: 'white', color: 'red', fs: d.length > 5 ? 34 : 42, torn: true, step: 1, anim: 'pop' });
      h.text(how, { x: x - 10, y: 735, w: 300, h: 120, fs: 34, color: '#2a2925', step: 1 });
    });
    h.paper('이름이 같아도 편한 방법은 사람마다 달라요', { x: 310, y: 900, w: 1300, h: 120, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_haesol.webp', vo: 'q_haesol', text: '해솔이가 읽기 편한 게시판은?' }, [['board_before.webp', '종이 글만 있어요'], ['board_after.webp', '점자와 소리가 있어요']], 1, 'strong', 'ok_haesol');
  C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_miru.webp', vo: 'q_miru', text: '미루가 쉬고 싶을 때 좋은 곳은?' }, [['guide_rest.webp', '조용히 쉬는 자리'], ['guide_drum.webp', '북소리가 큰 곳']], 0, 'mid', 'ok_miru');
  if (!C.SP) C.choose(T, 2, '누구에게 편할까요?', { pt: 'pt_harang.webp', vo: 'q_harang', text: '하랑이와 이야기할 때 좋은 것은?' }, [['card_harang_hand.webp', '그림 카드'], ['i7_guide_longtext.webp', '긴 글 쪽지']], 0, 'light', 'ok_harang');

  // 12/5 평가 개선 2: 친구들처럼 나도 편한 방법이 있어요(특수학교 학생 = 당사자, 모두 맞는 답)
  T.slide('kraft', h => {
    T.head(h, 2, '나는 어떻게 하면 편할까요?');
    h.stk('pt_hero.webp', { x: 120, y: 200, w: 300, h: 640, anim: 'slideL' });
    [['board_picture.webp', '그림으로 보면'], ['card_rest.webp', '조용한 곳이면'], ['card_slow.webp', '천천히 하면']].forEach(([im, lb], i) =>
      h.pick(h.photo(im, { x: 480 + i * 470, y: 220, w: 420, h: 520, r: [-2, 1.5, -1][i], contain: true, cap: lb + '<br>편해요', capfs: 42, caph: 120, tape: 'tc', snd: i === 0 ? 'pop' : undefined, anim: 'drop' }), true));
    h.paper('나에게 맞는 것을 가리켜요. 모두 좋은 답이에요', { x: 460, y: 860, w: 1360, h: 120, r: -1, bg: 'butter', fs: 52, torn: true, tape: 'tl', step: 1, snd: 'chime', anim: 'pop', vo: 'me_ways' });
  });
  if (!C.SP) T.slide('kraft', h => {
    T.head(h, 2, '생각해 봐요');
    h.stk('pt_haesol.webp', { x: 120, y: 200, w: 260, h: 460, anim: 'slideL' });
    h.paper('해솔이에게 "그냥 눈으로 읽어 봐"라고 하면<br>어떨까요?', { x: 430, y: 210, w: 1360, h: 220, r: -1, bg: 'cream', fs: 54, torn: true, tape: 'tl' });
    h.paper('해솔이는 해솔이 방법으로 읽어요', { x: 430, y: 520, w: 1100, h: 140, r: 1, bg: 'cream', color: 'red', fs: 56, torn: true, step: 1, snd: 'pop', anim: 'pop' });
    h.paper('그 사람에게 맞는 방법을 찾아요', { x: 560, y: 720, w: 1100, h: 140, r: -1, bg: 'mint', color: 'green', fs: 56, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });

  // 활동 2: 게임 퀴즈 수업판
  T.section(3, '게임 퀴즈 함께 풀기', 'pt_gil.webp');
  if (!C.SP) C.gameHow(T, 3);   // 12/5 평가 개선 3: 특수학교 판은 장 수를 줄임(교사가 말로 안내)
  // 1~3문제씩 풀고 바로 정리(12/1 선생님)
  C.round(T, 3, 1, [1, 2], '해솔이는 발로 느끼는 길, 미루는 조용한 곳이 편해요');
  C.round(T, 3, 2, [3, 4], '하랑이는 그림으로 말하고, 누리는 경사로로 올라가요');
  if (!C.SP) C.round(T, 3, 3, [5], '하랑이는 그림 카드로 하고 싶은 말을 전해요');   // 12/3 선생님: 누리 미끄럼 지도 대신 하랑 그림 카드(퀴즈 수업판 5번)

  // 활동 3: 도와줄까? 연습
  T.section(4, '도와줄까? 연습', 'card_ask.webp');
  const role = (title, steps, end) => T.slide('kraft', h => {
    T.head(h, 4, title);
    const xs = [110, 700, 1290], bgs = ['pink', 'lilac', 'mint'];
    steps.forEach(([im, line, c], i) => {
      const st = i < 2 ? 1 : 2;
      h.paper(null, { x: xs[i], y: 200, w: 520, h: 600, r: [-2, 1.5, -1][i], bg: bgs[i], tape: 'tc', step: st, snd: i !== 1 ? 'pop' : undefined, anim: 'rise' });
      h.stk(im, { x: xs[i] + 80, y: 230, w: 360, h: 330, step: st, anim: 'pop' });
      h.say(line, { x: xs[i] + 20, y: 600, w: 480, h: 170, fs: line.length > 10 ? 44 : 54, color: c, step: st, anim: 'pop', dir: 'br', vo: steps[i][3] });
      if (i < 2) h.doo('arrow', { x: xs[i] + 500, y: 420, w: 110, h: 70, color: 'ink', sw: 8, step: i === 0 ? 1 : 2 });
    });
    h.paper(end, { x: 260, y: 870, w: 1400, h: 140, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 장면 그림 한 장 + 물음 (Gemini 그림)
  const scene = (title, pic, q, c) => T.slide('kraft', h => {
    T.head(h, 4, title);
    h.photo(pic, { x: 170, y: 170, w: 800, h: 860, r: -2.5, tape: 'tl tr', cap: '', caph: 50, snd: 'pop', anim: 'drop' });
    h.say(q, { x: 1060, y: 330, w: 720, h: 260, fs: 72, color: c, step: 1, anim: 'pop', dir: 'bl', vo: 'q_ask' });
    h.paper('친구 이름을 부르고 말해요', { x: 1050, y: 720, w: 760, h: 140, r: 1, bg: 'butter', fs: 56, torn: true, tape: 'tc', step: 2, snd: 'chime', anim: 'pop' });   // 12/3 E1: 눈 맞춤 대신 이름 부르기
  });
  scene('누리가 언덕길 앞에 있어요', 'sc_ask_nuri.webp', '뭐라고 물어볼까요?', 'red');
  role('누리가 언덕길 앞에 있어요', [['card_ask.webp', '도와줄까?', 'red', 'ask'], ['pt_nuri.webp', '괜찮아,<br>내가 갈 수 있어!', 'purple', 'nuri_ok'], ['card_wait.webp', '그래, 기다릴게.', 'green', 'wait']], '괜찮다고 하면 기다려요. 그것도 돕는 거예요');
  role('하랑이 카드를 떨어뜨렸어요', [['card_ask.webp', '도와줄까?', 'red', 'ask'], ['card_yes.webp', '(카드로) 응!', 'purple'], ['card_together.webp', '어떻게 하면 돼?', 'green', 'how']], '좋다고 하면 친구 방법을 물어요');
  // 12/1 선생님: 게임이 전하려던 말 모두. 도움은 대신 해 주는 것이 아니에요(루미 이야기)
  T.slide('kraft', h => {
    T.head(h, 4, C.SP ? '친구가 하게 기다려요' : '대신 해 주지 않아요');   // 12/5 평가 개선 4: 특수학교 판은 긍정문
    h.stk('pt_lumi.webp', { x: 140, y: 230, w: 300, h: 300, step: 1, snd: 'pop', anim: 'pop' });
    h.say('나는 늘 마음이 급해.<br>혼자 먼저 해 버려', { x: 470, y: 220, w: 640, h: 250, fs: 50, dir: 'l', step: 1, anim: 'pop', vo: 'WD04_rumi_30' });
    h.photo('pt_harang.webp', { x: 1250, y: 200, w: 480, h: 620, r: 2.5, contain: true, cap: '하랑', capfs: 52, caph: 86, tape: 'tc', step: 2, snd: 'pop', anim: 'rise' });
    h.say('하랑이가 혼자 해 보고 싶대.<br>기다려 볼까?', { x: 470, y: 560, w: 700, h: 250, fs: 50, dir: 'l', step: 2, anim: 'pop', vo: 'lumi_wait' });
    h.paper('친구가 직접 할 수 있게 기다려요', { x: 300, y: 880, w: 1320, h: 130, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 12/5 평가 개선 1·9: 장애 친구가 나를 도와요(다온, 지적장애 당사자. 게임 생각의 별 대사 그대로)
  T.slide('kraft', h => {
    T.head(h, 4, '친구도 나를 도와줘요');
    h.photo('pt_hero.webp', { x: 120, y: 200, w: 340, h: 520, r: -2, contain: true, cap: '나', capfs: 52, caph: 80, tape: 'tc', step: 1, snd: 'pop' });
    h.say('다온아, 도와줘.<br>글이 너무 길어.', { x: 500, y: 210, w: 620, h: 230, fs: 54, dir: 'l', step: 1, anim: 'pop', vo: 'IA02_hero_02' });
    h.photo('pt_daon.webp', { x: 1460, y: 200, w: 340, h: 520, r: 2, contain: true, cap: '다온', capfs: 52, caph: 80, capColor: 'green', tape: 'tc', step: 2, snd: 'pop', anim: 'slideR' });
    h.say('나도 긴 글은 어려워.<br>그래서 그림으로 나눠 봐.', { x: 760, y: 470, w: 660, h: 230, fs: 50, dir: 'r', color: 'green', step: 2, anim: 'pop', vo: 'IA02_daon_01' });
    h.stk('i7_guide_arrows.webp', { x: 500, y: 500, w: 240, h: 220, step: 2, anim: 'pop' });
    h.paper('누구나 도울 수 있고, 누구나 도움을 받을 수 있어요', { x: 260, y: 880, w: 1400, h: 120, r: -1, bg: 'mint', color: 'green', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 정리
  // 12/1 평가: 끝에 이해 확인 (형성평가)
  C.tpick(T, 4, '어떻게 할까요?', { pt: 'pt_nuri.webp', text: '누리가 "괜찮아, 내가 할게" 했어요.' }, ['그래도 대신 해 줘요', '기다려요'], 1, { after: '괜찮다고 하면 기다려요' });
  C.tpick(T, 4, '어떻게 할까요?', { pt: 'pt_harang.webp', text: '하랑이가 카드를 떨어뜨렸어요.' }, ['말없이 주워서 정리해 줘요', '"도와줄까?" 하고 먼저 물어요'], 1, { after: '먼저 묻고, 친구 방법으로 해요' });
  T.section(5, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 5, '친구마다 편한 방법을 알고<br><b style="color:#d64545">도와줄까?</b> 하고 물어요');   // 12/5 평가 개선 7: 목표 장과 같은 글
  T.slide('kraft', h => {
    T.head(h, 5, '친구마다 편한 방법이 달라요');
    C.FRIENDS.forEach(([k, nm, , im, , c], i) => {
      const x = 120 + i * 430;
      h.paper(null, { x, y: 200, w: 390, h: 470, r: [-2, 2, -1, 2.5][i], tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined, anim: 'rise' });
      h.stk('pt_' + k + '.webp', { x: x + 10, y: 220, w: 190, h: 360, step: 1, anim: 'pop' });
      h.stk(im, { x: x + 190, y: 300, w: 190, h: 220, step: 1, anim: 'pop' });
      h.text(nm, { x, y: 590, w: 390, h: 70, fs: 52, color: c, step: 1 });
    });
    [['도와줄까?', 'red', 'pink'], ['기다려요', 'orange', 'butter'], ['친구 방법으로', 'green', 'mint']].forEach(([t, c, bg], i) =>
      h.paper(t, { x: 150 + i * 560, y: 780, w: 500, h: 160, r: [-2, 1, -1][i], bg, color: c, fs: 62, torn: true, tape: 'tc', step: 2, snd: i === 0 ? 'chime' : undefined, anim: 'pop' }));
  });
  C.praise(T, 'card_friend.webp', '묻고, 기다리고, 친구 방법으로 했어요', '먼저 물어봤어요', false, '마을을 바꾸어 모두가 할 수 있게 해요');
  DECK.run();
})();
