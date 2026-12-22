// 3차시(마지막 차시) 자기옹호: 특수학교 = 나에게 편한 방법을 말해요 / 일반학교 = 서로의 편한 방법을 묻고 존중해요
// 12/6 다시 짬: 지난 시간 → 동기유발 → 오늘 공부(목표) → 활동 1·2·3 → 정리(목표 확인·배운 말·엔딩·모두 별의 아이)
//  특수: 활동 1 나에게 편한 방법(고르기 판 → 문장 틀) / 활동 2 도와줘(모델 → 장애 친구 본보기 → 친구도 나를 도와줘요) / 활동 3 괜찮아도 내 말·나루 놀이·내가 알려 줘요
//  일반: 생각 열기(무거운 짐) → 활동 1 묻는 말·세 약속·역할놀이 / 활동 2 대답 존중·때마다 다름·당사자와 함께 정하기 / 활동 3 나루 놀이·서로 알려 주기 → 끝에서 생각 열기 다시(전후 비교)
//  1차시에 있던 「도와줄까? 역할놀이·원하는 만큼만 함께해요·친구도 나를 도와줘요」, 2차시 정리에 있던 「전하는 말·엔딩 영상·별의 아이」를 이 차시로 옮김
(function () {
  const C = COMMON, SP = C.SP;
  const T = DECK.start([['지난 시간', '#8e7cf0'], ['동기유발', '#ff9f43'], ['오늘 공부', '#f0a500'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
  C.cover(T, SP ? { kicker: '장애이해교육  |  별의 스펙트럼  |  3차시', t1: '나에게 편한', t2: '방법을 말해요', t2fs: 100, sub: '도와줘, 괜찮아도 내 말이에요', pic: 'pt_hero.webp' }
    : { kicker: '장애이해교육  |  별의 스펙트럼  |  3차시', t1: '서로의 방법을', t2: '묻고 존중해요', t2fs: 100, sub: '묻고, 듣고, 그 말대로 해요', pic: 'pt_hero.webp' });
  const GOAL = SP ? '나에게 편한 방법을 말해요<br><b style="color:#d64545">도와줘</b>, <b style="color:#2e9a58">괜찮아</b>도 내 말이에요'
    : '서로의 편한 방법을 묻고<br><b style="color:#d64545">대답대로</b> 해요';

  // 편한 방법 고르기 판 (모두 맞는 답: 누르면 O)
  const WAYS = [['board_picture.webp', '그림으로 보면'], ['board_after.webp', '소리로 들으면'], ['card_rest.webp', '조용한 곳이면'], ['card_slow.webp', '천천히 하면'], ['card_together.webp', '같이 하면'], ['hand_point.webp', '가리켜서 말하면']];
  const waysBoard=(sec,title,foot)=>C.preferences(T,sec,title,WAYS.map(([im,t])=>[im,t+' 편해요']),foot.replace('말해요:','말해요.'));
  // 장애 친구가 나를 도와요(다온, 지적장애 당사자. 게임 생각의 별 대사 그대로): 누구나 돕고 누구나 도움을 받아요
  const friendHelps = sec => C.rowSlide(T,['부탁 듣기','대답 듣기'], h => {
    T.head(h, sec, '친구도 나를 도와줘요');
    h.photo('pt_hero.webp', { x: 120, y: 200, w: 340, h: 520, r: -2, contain: true, cap: '나', capfs: 52, caph: 80, tape: 'tc', step: 1, snd: 'pop' });
    h.say('다온아, 도와줘.<br>글이 너무 길어.', { x: 500, y: 210, w: 620, h: 230, fs: 54, dir: 'l', step: 1, anim: 'pop', vo: 'IA02_hero_02' });
    h.photo('pt_daon.webp', { x: 1460, y: 200, w: 340, h: 520, r: 2, contain: true, cap: '다온', capfs: 52, caph: 80, capColor: 'green', tape: 'tc', step: 2, snd: 'pop', anim: 'slideR' });
    h.say('나도 긴 글은 어려워.<br>그래서 그림으로 나눠 봐.', { x: 760, y: 470, w: 660, h: 230, fs: 50, dir: 'r', color: 'green', step: 2, anim: 'pop', vo: 'IA02_daon_01' });
    h.stk('i7_guide_arrows.webp', { x: 500, y: 500, w: 240, h: 220, step: 2, anim: 'pop' });
    h.paper('누구나 도울 수 있고, 누구나 도움을 받을 수 있어요', { x: 260, y: 880, w: 1400, h: 120, r: -1, bg: 'mint', color: 'green', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });
  // 누리: 도와줄까? → 괜찮아(특수는 내가 말하는 쪽, 일반은 듣고 기다리는 쪽)
  const nuriOk = (sec, title, last) => C.rowSlide(T,['대화 보기','대답 보기'], h => {
    T.head(h, sec, title);
    h.photo('pt_nuri.webp', { x: 130, y: 190, w: 480, h: 680, r: -3, contain: true, cap: '누리', capfs: 56, caph: 90, tape: 'tc' });
    h.say('도와줄까?', { x: 700, y: 200, w: 480, h: 170, fs: 60, dir: 'r', color: 'red', step: 1, snd: 'pop', anim: 'pop', vo: 'ask' });
    h.say('괜찮아,<br>내가 갈 수 있어!', { x: 700, y: 430, w: 620, h: 230, fs: 58, dir: 'l', color: 'purple', step: 1, anim: 'pop', vo: 'nuri_ok' });
    if (SP) h.stk('card_okay.webp', { x: 1420, y: 260, w: 380, h: 420, step: 2, anim: 'pop' });
    else h.say('그래, 기다릴게.', { x: 1300, y: 230, w: 520, h: 170, fs: 54, dir: 'r', color: 'green', step: 2, anim: 'pop', vo: 'wait' });
    h.paper(last, { x: 330, y: 900, w: 1260, h: 130, r: -1, bg: 'butter', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 지난 시간
  T.section(0, '지난 시간에 바꾼 마을', 'acc_lamp.png');
  T.slide('kraft', h => {
    T.head(h, 0, '마을이 바뀌어서 친구들이 할 수 있었어요');
    h.photo('sc_ramp_nuri.webp', { x: 140, y: 200, w: 780, h: 540, r: -2, contain: true, cap: '경사로로 올라가요', capfs: 48, caph: 86, tape: 'tc', step: 1, snd: 'pop' });
    h.photo('sc_cross_maru.webp', { x: 1000, y: 200, w: 780, h: 540, r: 2, contain: true, cap: '넉넉한 초록불로 건너요', capfs: 48, caph: 86, tape: 'tc', step: 1, anim: 'slideR' });
    h.paper(SP ? '오늘은 내가 말하는 방법을 배워요' : '이번에는 사람 사이에서 무엇을 할까요?', { x: 260, y: 820, w: 1400, h: 150, r: -1, bg: 'butter', fs: SP ? 62 : 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop', vo: SP ? 'last3_sp' : 'last3_gen' });
  });

  // 동기유발
  T.section(1, SP ? '친구들은 자기 방법을 말해요' : '어떻게 할까요?', 'card_friend.webp');
  const BAG_Q = { pt: 'pt_nuri.webp', vo: 'q_bag', text: '누리가 무릎에 큰 짐을 올리고 휠체어를 밀고 가요. 어떻게 할까요?' };
  const BAG_O = [['o_bag_grab.webp', '바로 짐을 들어 줘요'], ['o_bag_ask.webp', '먼저 물어봐요'], ['o_bag_ignore.webp', '못 본 척 지나가요']];
  if (SP) T.slide('kraft', h => {
    T.head(h, 1, '친구들은 자기 방법을 말해요');
    C.FRIENDS.forEach(([k, nm, , , how, c], i) => h.photo('pt_' + k + '.webp', { x: 130 + i * 425, y: 190, w: 380, h: 560, r: [-3, 2, -2, 3][i], contain: true, cap: nm + ': ' + how.replace('|', '와 '), capfs: how.length > 6 ? 34 : 40, caph: 90, capColor: c, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper('나에게 편한 방법도 말할 수 있어요', { x: 360, y: 860, w: 1200, h: 130, r: -1, bg: 'butter', fs: 60, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });
  else C.poll(T, 1, '생각 열기', BAG_Q, BAG_O);   // 끝(정리)에서 같은 물음을 다시 물어 전후를 견줌

  // 오늘 공부
  T.slide('kraft', h => {
    T.head(h, 2, '오늘은 이것을 공부해요');
    h.paper(GOAL, { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, SP ? [['나에게 편한 방법', 'card_me.webp', 'blue', 'sky'], ['도와줘 하고 말해요', 'card_ask.webp', 'red', 'pink'], ['괜찮아도 내 말', 'card_okay.webp', 'green', 'mint']]
      : [['묻는 말과 세 약속', 'card_ask.webp', 'blue', 'sky'], ['대답대로 해요', 'card_wait.webp', 'orange', 'butter'], ['서로 알려 줘요', 'card_you.webp', 'green', 'mint']], { y: 460, h: 520, step: 2 });
  });
  if (SP) C.answerWays(T, 2, '해솔!', 'a_haesol');

  if (SP) {
    // 활동 1: 나는 이렇게 하면 편해요 (고르기 판 → 문장 틀로 말하기)
    T.section(3, '나에게 편한 방법', 'card_me.webp');
    waysBoard(3, '나는 어떻게 하면 편할까요?', '골라서 말해요: 나는 (   ) 하면 편해요');
    T.slide('kraft', h => {
      T.head(h, 3, '친구에게 말해 봐요');
      h.stk('pt_hero.webp', { x: 160, y: 200, w: 380, h: 760, step: 1, snd: 'pop', anim: 'slideL' });
      h.paper('나는', { x: 640, y: 240, w: 300, h: 160, r: -2, bg: 'cream', fs: 80, torn: true, tape: 'tc', step: 1, anim: 'pop' });
      h.paper('?', { x: 980, y: 210, w: 420, h: 260, r: 1.5, bg: 'white', color: '#d8cdb6', fs: 180, lined: true, tape: 'tc', step: 1, anim: 'drop' });
      h.paper('하면 편해요', { x: 1440, y: 240, w: 380, h: 160, r: 2, bg: 'cream', fs: 70, torn: true, tape: 'tc', step: 1, anim: 'pop' });
      h.paper('말, 손짓, 시선, 카드 모두 좋아요', { x: 640, y: 620, w: 1180, h: 140, r: -1, bg: 'mint', color: 'green', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });

    // 활동 2: 도와줘 하고 말해요 (본보기 → 장애 친구가 직접 → 친구도 나를 도와요)
    T.section(4, '도와줘 하고 말해요', 'card_ask.webp');
    T.slide('kraft', h => {
      T.head(h, 4, '필요할 땐 도와줘');
      h.stk('pt_gil.webp', { x: 160, y: 220, w: 360, h: 360, step: 1, snd: 'pop', anim: 'pop' });
      h.say('모를 땐 이렇게 말해도 돼.<br>도와줘.', { x: 560, y: 230, w: 760, h: 260, fs: 60, dir: 'l', step: 1, anim: 'pop', vo: 'HM02_gil_10' });
      h.paper('필요한 도움을 알려요. 말 대신 가리켜도 돼요.', { x: 400, y: 700, w: 1120, h: 160, r: -1, bg: 'butter', fs: 66, torn: true, tape: 'tl tr', step: 2, snd: 'chime', anim: 'pop' });
    });
    const help = (title, pic, prob, line, vo, who) => T.slide('kraft', h => {
      T.head(h, 4, title);
      h.photo(pic, { x: 130, y: 190, w: 640, h: 520, r: -2, contain: true, cap: prob, capfs: 50, caph: 96, tape: 'tc' });
      h.paper('뭐라고 말할까요?', { x: 860, y: 220, w: 860, h: 150, r: 1.5, bg: 'cream', fs: 64, torn: true, tape: 'tc', nudge: 1 });
      h.stk(who, { x: 860, y: 460, w: 280, h: 520, step: 1, anim: 'slideL' });
      h.say(line, { x: 1170, y: 470, w: 700, h: 300, fs: 50, dir: 'l', step: 1, snd: 'pop', anim: 'pop', vo });
      h.paper('잘했어요. 도움을 말했어요', { x: 1170, y: 820, w: 680, h: 120, r: -1, bg: 'mint', color: 'green', fs: 48, torn: true, step: 2, snd: 'chime', anim: 'pop' });
    });
    help('미루: 상자가 잠겼어요', 'st_restbox.webp', '쉼터 물건이 상자 안에', '혹시 나를 좀 도와줄래?<br>쉼터 물건이<br>상자에 잠겨 있어.', 'SD04_miru_05', 'pt_miru.webp');
    help('누리: 아래가 안 보여요', 'st_scope.webp', '난간에 가려 안 보여요', '내 자리에서는 난간에 가려서<br>저 아래가 안 보여.<br>같이 찾아 줄래?', 'TD04_nuri_20', 'pt_nuri.webp');
    friendHelps(4);

    // 활동 3: 괜찮아도 내 말 → 나루 놀이 → 내가 알려 줘요
    T.section(5, '괜찮아도 내 말', 'card_okay.webp');
    nuriOk(5, '혼자 하고 싶을 때', '"괜찮아, 내가 할게"도 말할 수 있어요');
    C.tpick(T,5,'하랑이가 답해요',{pt:'pt_harang.webp',text:'다온이가 “도와줄까?” 하고 물어요.<br>하랑이는 혼자 해 보고 싶어요. 어떤 카드를 고를까요?'},
      [['card_me.webp','지금은 내가 해 볼래'],['card_ask.webp','같이 해 줘']],0,
      {after:'다온이는 “알겠어. 필요하면 알려 줘.” 하고 손을 멈춰요.',retry:'지금 하랑이가 원하는 건 무엇일까요?'});
  } else {
    // 활동 1: 묻는 말과 세 약속 (1차시에서 옮김)
    T.section(3, '묻는 말과 세 약속', 'card_ask.webp');
    T.slide('kraft', h => {
      T.head(h, 3, '이렇게 물어봐요');
      [['도와줄까?', 'ask', 'pink'], ['어떻게 하면 편해?', null, 'butter'], ['어떻게 하면 돼?', 'how', 'mint']].forEach(([t, vo, bg], i) => {
        h.paper(null, { x: 120 + i * 590, y: 200, w: 540, h: 560, r: [-2, 1.5, -1][i], bg, tape: 'tc', step: i < 2 ? 1 : 2, snd: i !== 1 ? 'pop' : undefined, anim: 'rise' });
        h.stk(['card_ask.webp', 'card_you.webp', 'card_together.webp'][i], { x: 200 + i * 590, y: 230, w: 380, h: 330, step: i < 2 ? 1 : 2, anim: 'pop' });
        h.say(t, { x: 140 + i * 590, y: 590, w: 500, h: 150, fs: t.length > 8 ? 44 : 54, dir: 'br', step: i < 2 ? 1 : 2, anim: 'pop', vo: vo || undefined });
      });
      h.paper('세 약속: 먼저 묻기, 대답 기다리기, 그 사람 방법으로', { x: 260, y: 860, w: 1400, h: 130, r: -1, bg: 'cream', color: 'red', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    const role = (title, steps, end) => T.slide('kraft', h => {
      T.head(h, 3, title);
      const xs = [110, 700, 1290], bgs = ['pink', 'lilac', 'mint'];
      steps.forEach(([im, line, c, vo], i) => {
        const st = i < 2 ? 1 : 2;
        h.paper(null, { x: xs[i], y: 200, w: 520, h: 600, r: [-2, 1.5, -1][i], bg: bgs[i], tape: 'tc', step: st, snd: i !== 1 ? 'pop' : undefined, anim: 'rise' });
        h.stk(im, { x: xs[i] + 80, y: 230, w: 360, h: 330, step: st, anim: 'pop' });
        h.say(line, { x: xs[i] + 20, y: 600, w: 480, h: 170, fs: line.length > 10 ? 44 : 54, color: c, step: st, anim: 'pop', dir: 'br', vo });
        if (i < 2) h.doo('arrow', { x: xs[i] + 500, y: 420, w: 110, h: 70, color: 'ink', sw: 8, step: i === 0 ? 1 : 2 });
      });
      h.paper(end, { x: 260, y: 870, w: 1400, h: 140, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    T.slide('kraft', h => {
      T.head(h, 3, '누리가 언덕길 앞에 있어요');
      h.photo('sc_ask_nuri.webp', { x: 170, y: 170, w: 800, h: 860, r: -2.5, tape: 'tl tr', cap: '', caph: 50, snd: 'pop', anim: 'drop' });
      h.say('뭐라고 물어볼까요?', { x: 1060, y: 330, w: 720, h: 260, fs: 72, color: 'red', step: 1, anim: 'pop', dir: 'bl', vo: 'q_ask' });
      h.paper('친구 이름을 부르고 말해요', { x: 1050, y: 720, w: 760, h: 140, r: 1, bg: 'butter', fs: 56, torn: true, tape: 'tc', step: 2, snd: 'chime', anim: 'pop' });
    });
    role('짝과 해 봐요: 누리', [['card_ask.webp', '도와줄까?', 'red', 'ask'], ['pt_nuri.webp', '괜찮아,<br>내가 갈 수 있어!', 'purple', 'nuri_ok'], ['card_wait.webp', '그래, 기다릴게.', 'green', 'wait']], '거절하면 멈춰요. 필요할 때 다시 요청할 수 있어요.');
    role('짝과 해 봐요: 하랑', [['card_ask.webp', '도와줄까?', 'red', 'ask'], ['card_yes.webp', '(카드로) 응!', 'purple'], ['card_together.webp', '어떻게 하면 돼?', 'green', 'how']], '좋다고 하면 그 친구 방법을 물어요');
    C.rowSlide(T,['대화 보기','더 보기'],h=>{
      T.head(h, 3, '원하는 만큼만 함께해요');
      h.stk('pt_lumi.webp', { x: 140, y: 230, w: 300, h: 300, step: 1, snd: 'pop', anim: 'pop' });
      h.say('나는 늘 마음이 급해.<br>혼자 먼저 해 버려', { x: 470, y: 220, w: 640, h: 250, fs: 50, dir: 'l', step: 1, anim: 'pop', vo: 'WD04_rumi_30' });
      h.photo('pt_harang.webp', { x: 1250, y: 200, w: 480, h: 620, r: 2.5, contain: true, cap: '하랑', capfs: 52, caph: 86, tape: 'tc', step: 2, snd: 'pop', anim: 'rise' });
      h.say('하랑이가 혼자 해 보고 싶대.<br>기다려 볼까?', { x: 470, y: 560, w: 700, h: 250, fs: 50, dir: 'l', step: 2, anim: 'pop', vo: 'lumi_wait' });
      h.paper('친구의 대답을 듣고 원하는 만큼만 도와요', { x: 300, y: 880, w: 1320, h: 130, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });

    // 활동 2: 대답대로 해요 (생각할 거리: 때마다 다름, 당사자 없이 정하지 않기)
    T.section(4, '대답대로 해요', 'card_wait.webp');
    C.tpick(T, 4, '어떻게 할까요?', { pt: 'pt_harang.webp', vo: 'q_harang_slow', text: '하랑이가 카드로 "혼자 할게"라고 했어요. 그런데 오래 걸려요.' },
      [['o_harang_takeover.webp', '빨리 대신 해 줘요'], ['o_ask_teacher.webp', '선생님께 대신 물어요'], ['o_harang_wait.webp', '알겠어. 필요하면 알려 줘']], 2, { after: '손을 멈춰요. 하랑이가 도움을 청하면 그때 어떻게 도울지 물어요.' });
    T.slide('kraft', h => {
      T.head(h, 4, '같은 친구도 때마다 달라요');
      h.photo('pt_nuri.webp', { x: 120, y: 200, w: 420, h: 640, r: -1, contain: true, cap: '누리', capfs: 52, caph: 86, tape: 'tc' });
      h.paper('어떤 날', { x: 640, y: 190, w: 260, h: 80, bg: 'white', fs: 44, torn: true, step: 1, anim: 'pop' });
      h.say('내 자리에서는 난간에 가려서<br>저 아래가 안 보여.<br>같이 찾아 줄래?', { x: 640, y: 290, w: 560, h: 280, fs: 46, dir: 'bl', step: 1, snd: 'pop', anim: 'pop', vo: 'TD04_nuri_20' });
      h.paper('다른 날', { x: 1260, y: 190, w: 260, h: 80, bg: 'white', fs: 44, torn: true, step: 2, anim: 'pop' });
      h.say('괜찮아,<br>내가 갈 수 있어!', { x: 1260, y: 290, w: 560, h: 280, fs: 52, dir: 'bl', color: 'purple', step: 2, snd: 'pop', anim: 'pop', vo: 'nuri_ok' });
      h.paper('원하는 방법은 달라질 수 있어요. 지금의 대답을 존중해요.', { x: 420, y: 860, w: 1300, h: 130, r: -1, bg: 'butter', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    T.slide('kraft', h => {   // 12/6 새로: 당사자 없이 정하지 않아요(「우리 없이 우리에 대해 정하지 마세요」를 학생 눈높이로)
      T.head(h, 4, '생각해 봐요');
      h.photo('pt_daon.webp', { x: 120, y: 190, w: 380, h: 600, r: -2, contain: true, cap: '다온', capfs: 52, caph: 86, capColor: 'green', tape: 'tc' });
      h.paper('반 친구들이 다온이를 위해 쉬운 놀이를 정했어요.<br>다온이에게는 아무도 묻지 않았어요.', { x: 560, y: 200, w: 1260, h: 220, r: -1, bg: 'cream', fs: 50, torn: true, tape: 'tl', nudge: 1 });
      h.say('나도 같이 정하고 싶었어.<br>근데 아무도 안 물어봤어.', { x: 560, y: 470, w: 900, h: 230, fs: 52, dir: 'l', color: 'green', step: 1, snd: 'pop', anim: 'pop', vo: 'daon_noask' });
      h.paper('무엇을 바꾸면 좋았을까요? 짝과 이야기해요', { x: 560, y: 740, w: 1200, h: 110, r: 1, bg: 'white', fs: 48, torn: true, step: 1, anim: 'pop' });
      h.paper('그 친구 일은 그 친구와 함께 정해요', { x: 400, y: 900, w: 1120, h: 120, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
  }

  // 활동 3: 나루 놀이(청각장애 나루가 수어 인사를 알려 줌) → 이제 내가 알려 줘요(도움 받는 사람도 알려 주는 사람)
  if (!SP) T.section(5, '서로 알려 줘요', 'card_you.webp');
  C.game(T, 5, 'n7', '나루와 손으로 인사해요');
  T.slide('kraft', h => {
    T.head(h, 5, '이제 내가 알려 줘요');
    T.three(h, [['내 방법을 하나 골라요', 'card_me.webp', 'blue', 'sky'], ['친구에게 보여 줘요', 'card_harang_hand.webp', 'orange', 'butter'], ['함께 해 볼지 물어요', 'card_together.webp', 'green', 'mint']], { steps: [1, 2, 3] });
    h.paper('우리는 서로 방법을 알려 주고 배워요', { x: 260, y: 966, w: 1400, h: 100, r: -1, bg: 'butter', fs: 48, torn: true, tape: 'tl', step: 4, snd: 'chime', anim: 'pop' });
  });
  if (!SP) {
    C.rowSlide(T,['대화 보기','더 보기'],h=>{
      T.head(h, 5, '도와 달라고 말해도 좋아요');
      h.stk('pt_gil.webp', { x: 160, y: 220, w: 320, h: 320, step: 1, snd: 'pop', anim: 'pop' });
      h.say('모를 땐 이렇게 말해도 돼.<br>도와줘.', { x: 520, y: 230, w: 720, h: 240, fs: 56, dir: 'l', step: 1, anim: 'pop', vo: 'HM02_gil_10' });
      h.stk('pt_hero.webp', { x: 1420, y: 160, w: 300, h: 440, step: 2, anim: 'slideR' });
      h.paper('필요한 것을 말하는 것도 내 권리예요', { x: 330, y: 620, w: 1260, h: 130, r: 1, bg: 'cream', fs: 56, torn: true, tape: 'tc', step: 2, snd: 'pop', anim: 'pop' });
    });
    friendHelps(5);
  }
  waysBoard(5, SP ? '짝은 어떻게 하면 편할까요?' : '나는? 짝은? 서로 물어봐요', SP ? '짝에게 "어떻게 하면 편해?" 물어봐요' : '"너는 어떻게 하면 편해?" 묻고 대답대로 해요');
  C.preferences(T,5,'짝과 역할을 바꿔요',[
    ['card_me.webp','지금은 내가 해 볼래'],['card_ask.webp','같이 해 줘']
  ],'색종이를 나눠요. 짝이 “도와줄까?” 묻고 기다려요. 나는 어떻게 답할까요?',{
    cue:'내가 고르면 짝은 대답대로 해요. 역할을 바꿔 한 번 더 해 봐요.',
    responses:['짝은 “알겠어.” 하고 손을 멈춰요. 이번엔 역할을 바꿔요.','짝은 “어떤 걸 도울까?” 묻고 원하는 만큼만 도와요. 역할을 바꿔요.']
  });

  // 정리
  T.section(6, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 6, GOAL);
  if (!SP) C.tpick(T, 6, '다시 생각해요', BAG_Q, [BAG_O[1], BAG_O[2], BAG_O[0]], 0, { after: '처음 생각과 같나요? 달라졌나요?' });
  T.slide('kraft', h => {
    T.head(h, 6, '오늘 배운 말');
    T.three(h, SP ? [['나는 (   ) 하면 편해요', 'card_me.webp', 'blue', 'sky'], ['도와줘', 'card_ask.webp', 'red', 'pink'], ['괜찮아, 내가 할게', 'card_okay.webp', 'green', 'mint']]
      : [['어떻게 하면 편해?', 'card_you.webp', 'blue', 'sky'], ['기다리고, 대답대로 해요', 'card_wait.webp', 'orange', 'butter'], ['나도 도움을 요청해요', 'card_ask.webp', 'green', 'mint']], { steps: [1, 2, 3] });
  });
  if (!SP) T.slide('kraft', h => {
    T.head(h, 6, '별의 스펙트럼이 전하는 말');
    [['사람마다 편한 방법이 달라요', 'cream'], ['마을을 바꾸면 모두 함께해요', 'butter'], ['도와줄까? 묻고, 대답을 기다려요', 'cream'], ['거절하면 멈추고, 원하면 함께해요', 'butter'], ['나도 도와줘, 괜찮아 하고 말해요', 'cream']].forEach(([t, bg], i) => {
      h.num(i + 1, { x: 300, y: 200 + i * 162, step: i < 3 ? 1 : 2, bg: 'ink', anim: 'pop' });
      h.paper(t, { x: 410, y: 186 + i * 162, w: 1200, h: 116, r: [-1, 1, -0.5, 1, -1][i], bg, fs: 56, torn: true, align: 'left', pad: 40, step: i < 3 ? 1 : 2, snd: i === 0 || i === 3 ? 'pop' : undefined, anim: 'slideR' });
    });
  });
  T.slide('kraft', h => {
    T.head(h, 6, '마지막 이야기');
    h.video('video/ending.mp4', { x: 250, y: 190, w: 1420, h: 820, r: 0, live: true, subs: [   // 12/22 말이 없는 영상이라 장면을 글로 알림(화면 읽기로도 들림)
      [.6, 3, '루미가 마을 집의 창가를 비춰요.'], [3.4, 8, '별빛이 분수가 있는 광장을 지나가요.'], [8.6, 11.4, '정자에 있는 미루에게도 별빛이 와요.'], [11.8, 14.4, '별빛이 물가를 따라 흘러가요.'], [15, 19.8, '언덕 위 천문대에서 누리와 할머니가 별을 만나요.'],
      [20.4, 23.4, '놀이터에도 별빛이 와요.'], [24, 29, '별빛이 풍차 옆 다온이를 비춰요.'], [29.6, 32, '두 마을을 잇는 다리에도 별빛이 와요.'], [32.6, 37.6, '마을 사람들이 모두 모였어요. 빛이 하늘로 올라가요.'], [38, 41, '루미가 웃으며 밤하늘로 날아올라요.'],
      [41.6, 49.6, '별 아홉 개가 밤하늘에 모여 춤을 춰요.'], [50, 56, '별들이 이어져 별자리가 되었어요.'], [56.6, 59.6, '별빛 아래 마을이 다시 보여요.'], [60, 68, '한 아이가 창가에서 별 아홉 개를 바라봐요.'], [68.6, 73, '그 밤이 사진이 되어 책 속에 담겼어요. 끝.']] });
  });
  T.slide('cork', h => {   // 12/6: 주인공만 서 있던 장 → 마을 친구 모두 한 줄
    T.head(h, 6, '우리는 모두 별의 아이');
    C.lineup(h, ['hero', 'haesol', 'miru', 'harang', 'nuri', 'daon', 'naru'], 190, 1);
    h.paper('묻는 사람도, 도와줘 하는 사람도, 내가 할게 하는 사람도', { x: 210, y: 580, w: 1500, h: 130, r: -1, bg: 'lilac', fs: 52, torn: true, tape: 'tl tr', step: 1, anim: 'slideR' });
    h.ransom('모두 별의 아이예요', { x: 440, y: 790, w: 1040, fs: 82, step: 2, snd: 'chime' });
  });
  C.praise(T, SP ? 'card_okay.webp' : 'card_together.webp', SP ? '나에게 편한 방법을 말했어요' : '서로의 방법을 묻고 대답대로 했어요', SP ? '내 방법을 말했어요' : '서로 물어봤어요');
  DECK.run();
})();
