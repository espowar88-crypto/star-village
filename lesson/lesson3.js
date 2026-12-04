// 자기옹호 차시 (12/1 선생님): 특수학교 = 나에게 편한 방법을 말해요 / 일반학교 = 서로의 편한 방법을 묻고 존중해요
(function () {
  const C = COMMON, SP = C.SP;
  const T = DECK.start([['시작', '#ff9f43'], ['활동 1', '#3a74c9'], ['활동 2', '#0f8f80'], ['활동 3', '#2e9a58'], ['정리', '#d9487a']]);
  C.cover(T, SP ? { kicker: '장애이해교육  |  별의 스펙트럼  |  자기옹호', t1: '나에게 편한', t2: '방법을 말해요', t2fs: 100, sub: '도와줘, 괜찮아도 내 말이에요', pic: 'pt_hero.webp' }
    : { kicker: '장애이해교육  |  별의 스펙트럼  |  자기옹호', t1: '서로의 방법을', t2: '묻고 존중해요', t2fs: 100, sub: '묻고, 듣고, 기다려요', pic: 'pt_hero.webp' });

  // 편한 방법 고르기 판 (모두 맞는 답: 누르면 O)
  const WAYS = [['board_picture.webp', '그림으로 보면'], ['board_after.webp', '소리로 들으면'], ['card_rest.webp', '조용한 곳이면'], ['card_slow.webp', '천천히 하면'], ['card_together.webp', '같이 하면'], ['hand_point.webp', '가리켜서 말하면']];
  const waysBoard = (sec, title, foot) => T.slide('kraft', h => {
    T.head(h, sec, title);
    WAYS.forEach(([im, lb], i) => { const x = 150 + (i % 3) * 560, y = 180 + Math.floor(i / 3) * 360;
      h.pick(h.photo(im, { x, y, w: 480, h: 330, r: [-2, 1.5, -1, 2, -1.5, 1][i], contain: true, cap: lb + ' 편해요', capfs: 40, caph: 80, tape: 'tc', snd: i === 0 ? 'pop' : undefined, anim: 'drop' }), true); });
    h.paper(foot, { x: 300, y: 920, w: 1320, h: 120, r: -1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 1, snd: 'chime', anim: 'pop' });
  });

  // 시작: 친구들은 자기 방법을 알아요
  T.section(0, '사람마다 달라요', 'card_friend.webp');
  T.slide('kraft', h => {
    T.head(h, 0, SP ? '친구들은 자기 방법을 말해요' : '사람마다 편한 방법이 달라요');
    C.FRIENDS.forEach(([k, nm, , , how, c], i) => h.photo('pt_' + k + '.webp', { x: 130 + i * 425, y: 190, w: 380, h: 560, r: [-3, 2, -2, 3][i], contain: true, cap: nm + ': ' + how.replace('|', '와 '), capfs: how.length > 6 ? 34 : 40, caph: 90, capColor: c, tape: 'tc', step: 1, snd: i === 0 ? 'pop' : undefined }));
    h.paper(SP ? '나에게 편한 방법도 말할 수 있어요' : '모르면 물어봐야 알 수 있어요', { x: 360, y: 860, w: 1200, h: 130, r: -1, bg: 'butter', fs: 60, torn: true, step: 2, snd: 'chime', anim: 'pop' });
  });

  // 12/5 평가: 3차시에도 목표 장(1·2차시와 같은 틀, 끝의 목표 확인 장과 같은 글)
  T.slide('kraft', h => {
    T.head(h, 0, '오늘은 이것을 공부해요');
    h.paper(SP ? '나에게 편한 방법을 말해요<br>도와줘, 괜찮아도 내 말이에요' : '서로의 편한 방법을 묻고<br>대답을 존중해요', { x: 260, y: 190, w: 1400, h: 200, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl tr', step: 1, snd: 'chime', anim: 'pop' });
    T.three(h, SP ? [['나에게 편한 방법', 'card_me.webp', 'blue', 'sky'], ['도와줘 하고 말해요', 'card_ask.webp', 'red', 'pink'], ['괜찮아도 내 말', 'card_okay.webp', 'green', 'mint']]
      : [['물어보는 말', 'card_ask.webp', 'blue', 'sky'], ['대답을 존중해요', 'card_wait.webp', 'orange', 'butter'], ['서로 물어봐요', 'card_you.webp', 'green', 'mint']], { y: 460, h: 520, step: 2 });
  });

  if (SP) {
    // 활동 1: 나는 이렇게 하면 편해요
    T.section(1, '나에게 편한 방법', 'card_me.webp');
    C.answerWays(T, 1, '해솔!', 'a_haesol');
    waysBoard(1, '나는 어떻게 하면 편할까요?', '골라서 말해요: 나는 (   ) 하면 편해요');
    T.slide('kraft', h => {
      T.head(h, 1, '친구에게 말해 봐요');
      h.stk('pt_hero.webp', { x: 160, y: 200, w: 380, h: 760, step: 1, snd: 'pop', anim: 'slideL' });
      h.paper('나는', { x: 640, y: 240, w: 300, h: 160, r: -2, bg: 'cream', fs: 80, torn: true, tape: 'tc', step: 1, anim: 'pop' });
      h.paper('?', { x: 980, y: 210, w: 420, h: 260, r: 1.5, bg: 'white', color: '#d8cdb6', fs: 180, lined: true, tape: 'tc', step: 1, anim: 'drop' });
      h.paper('하면 편해요', { x: 1440, y: 240, w: 380, h: 160, r: 2, bg: 'cream', fs: 70, torn: true, tape: 'tc', step: 1, anim: 'pop' });
      h.paper('말로, 손가락으로, 카드로 모두 좋아요', { x: 640, y: 620, w: 1180, h: 140, r: -1, bg: 'mint', color: 'green', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });

    // 활동 2: 도와줘 하고 말해요
    T.section(2, '도와줘 하고 말해요', 'card_ask.webp');
    T.slide('kraft', h => {
      T.head(h, 2, '모를 땐 도와줘');
      h.stk('pt_gil.webp', { x: 160, y: 220, w: 360, h: 360, step: 1, snd: 'pop', anim: 'pop' });
      h.say('모를 땐 이렇게 말해도 돼.<br>도와줘.', { x: 560, y: 230, w: 760, h: 260, fs: 60, dir: 'l', step: 1, anim: 'pop', vo: 'HM02_gil_10' });
      h.paper('도와줘 + 무엇이 어려운지', { x: 400, y: 700, w: 1120, h: 160, r: -1, bg: 'butter', fs: 66, torn: true, tape: 'tl tr', step: 2, snd: 'chime', anim: 'pop' });
    });
    const help = (title, pic, prob, line, vo, who) => T.slide('kraft', h => {
      T.head(h, 2, title);
      h.photo(pic, { x: 130, y: 190, w: 640, h: 520, r: -2, contain: true, cap: prob, capfs: 50, caph: 96, tape: 'tc' });
      h.paper('뭐라고 말할까요?', { x: 860, y: 220, w: 860, h: 150, r: 1.5, bg: 'cream', fs: 64, torn: true, tape: 'tc', nudge: 1 });
      h.stk(who, { x: 860, y: 460, w: 280, h: 520, step: 1, anim: 'slideL' });
      h.say(line, { x: 1170, y: 470, w: 700, h: 300, fs: 50, dir: 'l', step: 1, snd: 'pop', anim: 'pop', vo });
      h.paper('잘했어요. 도움을 말했어요', { x: 1170, y: 820, w: 680, h: 120, r: -1, bg: 'mint', color: 'green', fs: 48, torn: true, step: 2, snd: 'chime', anim: 'pop' });
    });
    help('미루: 상자가 잠겼어요', 'st_restbox.webp', '쉼터 물건이 상자 안에', '혹시 나를 좀 도와줄래?<br>쉼터 물건이<br>상자에 잠겨 있어.', 'SD04_miru_05', 'pt_miru.webp');
    help('누리: 아래가 안 보여요', 'st_scope.webp', '난간에 가려 안 보여요', '내 자리에서는 난간에 가려서<br>저 아래가 안 보여.<br>같이 찾아 줄래?', 'TD04_nuri_20', 'pt_nuri.webp');

    // 활동 3: 괜찮아도 말할 수 있어요
    T.section(3, '괜찮아도 내 말', 'card_okay.webp');
    T.slide('kraft', h => {
      T.head(h, 3, '혼자 하고 싶을 때');
      h.photo('pt_nuri.webp', { x: 130, y: 190, w: 480, h: 680, r: -3, contain: true, cap: '누리', capfs: 56, caph: 90, tape: 'tc' });
      h.say('도와줄까?', { x: 700, y: 200, w: 480, h: 170, fs: 60, dir: 'r', color: 'red', step: 1, snd: 'pop', anim: 'pop', vo: 'ask' });
      h.say('괜찮아,<br>내가 갈 수 있어!', { x: 700, y: 430, w: 620, h: 230, fs: 58, dir: 'l', color: 'purple', step: 1, anim: 'pop', vo: 'nuri_ok' });
      h.stk('card_okay.webp', { x: 1420, y: 260, w: 380, h: 420, step: 2, anim: 'pop' });
      h.paper('"괜찮아, 내가 할게"도 말할 수 있어요', { x: 330, y: 900, w: 1260, h: 130, r: -1, bg: 'butter', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    C.tpick(T, 3, '뭐라고 말할까요?', { pt: 'pt_hero.webp', text: '친구가 "도와줄까?" 물어요. 나는 혼자 해 보고 싶어요.' }, ['괜찮아, 내가 할게', '아무 말 없이 가 버려요'], 0, { after: '내 마음을 말로, 카드로 알려요' });
  } else {
    // 활동 1: 물어보는 말
    T.section(1, '물어보는 말', 'card_ask.webp');
    T.slide('kraft', h => {
      T.head(h, 1, '이렇게 물어봐요');
      [['도와줄까?', 'ask', 'pink'], ['어떻게 하면 편해?', null, 'butter'], ['어떻게 하면 돼?', 'how', 'mint']].forEach(([t, vo, bg], i) => {
        h.paper(null, { x: 120 + i * 590, y: 200, w: 540, h: 560, r: [-2, 1.5, -1][i], bg, tape: 'tc', step: i < 2 ? 1 : 2, snd: i !== 1 ? 'pop' : undefined, anim: 'rise' });
        h.stk(['card_ask.webp', 'card_you.webp', 'card_together.webp'][i], { x: 200 + i * 590, y: 230, w: 380, h: 330, step: i < 2 ? 1 : 2, anim: 'pop' });
        h.say(t, { x: 140 + i * 590, y: 590, w: 500, h: 150, fs: t.length > 8 ? 44 : 54, dir: 'br', step: i < 2 ? 1 : 2, anim: 'pop', vo: vo || undefined });
      });
      h.paper('묻기 전에 대신 하지 않아요', { x: 360, y: 860, w: 1200, h: 130, r: -1, bg: 'cream', color: 'red', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    T.slide('kraft', h => {
      T.head(h, 1, '대신 해 주지 않아요');
      h.stk('pt_lumi.webp', { x: 140, y: 230, w: 300, h: 300, step: 1, snd: 'pop', anim: 'pop' });
      h.say('나는 늘 마음이 급해.<br>혼자 먼저 해 버려', { x: 470, y: 220, w: 640, h: 250, fs: 50, dir: 'l', step: 1, anim: 'pop', vo: 'WD04_rumi_30' });
      h.photo('pt_harang.webp', { x: 1250, y: 200, w: 480, h: 620, r: 2.5, contain: true, cap: '하랑', capfs: 52, caph: 86, tape: 'tc', step: 2, snd: 'pop', anim: 'rise' });
      h.say('하랑이가 혼자 해 보고 싶대.<br>기다려 볼까?', { x: 470, y: 560, w: 700, h: 250, fs: 50, dir: 'l', step: 2, anim: 'pop', vo: 'lumi_wait' });
      h.paper('친구가 직접 할 수 있게 기다려요', { x: 300, y: 880, w: 1320, h: 130, r: -1, bg: 'butter', fs: 58, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });

    // 활동 2: 대답을 존중해요
    T.section(2, '대답을 존중해요', 'card_wait.webp');
    T.slide('kraft', h => {
      T.head(h, 2, '괜찮다고 하면');
      h.photo('pt_nuri.webp', { x: 130, y: 190, w: 480, h: 680, r: -3, contain: true, cap: '누리', capfs: 56, caph: 90, tape: 'tc' });
      h.say('도와줄까?', { x: 700, y: 200, w: 480, h: 170, fs: 60, dir: 'r', color: 'red', step: 1, snd: 'pop', anim: 'pop', vo: 'ask' });
      h.say('괜찮아,<br>내가 갈 수 있어!', { x: 700, y: 430, w: 620, h: 230, fs: 58, dir: 'l', color: 'purple', step: 1, anim: 'pop', vo: 'nuri_ok' });
      h.say('그래, 기다릴게.', { x: 1300, y: 230, w: 520, h: 170, fs: 54, dir: 'r', color: 'green', step: 2, anim: 'pop', vo: 'wait' });
      h.paper('싫다고 해도 괜찮아요. 그 말대로 해요', { x: 330, y: 900, w: 1260, h: 130, r: -1, bg: 'butter', fs: 56, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
    C.tpick(T, 2, '어떻게 할까요?', { pt: 'pt_harang.webp', text: '하랑이가 카드로 "혼자 할게"라고 했어요.' }, ['그래도 빨리 대신 해 줘요', '기다리고, 필요하면 다시 물어요'], 1, { after: '친구가 한 말대로 해요' });
  }

  // 12/3 E8: 같은 친구도 때마다 달라요(누리의 두 말, 둘 다 게임 대사)
  T.slide('kraft', h => {
    T.head(h, SP ? 3 : 2, '같은 친구도 때마다 달라요');
    h.photo('pt_nuri.webp', { x: 120, y: 200, w: 420, h: 640, r: -1, contain: true, cap: '누리', capfs: 52, caph: 86, tape: 'tc' });
    h.paper('어떤 날', { x: 640, y: 190, w: 260, h: 80, bg: 'white', fs: 44, torn: true, step: 1, anim: 'pop' });
    h.say('내 자리에서는 난간에 가려서<br>저 아래가 안 보여.<br>같이 찾아 줄래?', { x: 640, y: 290, w: 560, h: 280, fs: 46, dir: 'bl', step: 1, snd: 'pop', anim: 'pop', vo: 'TD04_nuri_20' });
    h.paper('다른 날', { x: 1260, y: 190, w: 260, h: 80, bg: 'white', fs: 44, torn: true, step: 2, anim: 'pop' });
    h.say('괜찮아,<br>내가 갈 수 있어!', { x: 1260, y: 290, w: 560, h: 280, fs: 52, dir: 'bl', color: 'purple', step: 2, snd: 'pop', anim: 'pop', vo: 'nuri_ok' });
    h.paper('그래서 늘 먼저 물어봐요', { x: 620, y: 860, w: 1000, h: 130, r: -1, bg: 'butter', fs: 60, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
  });

  // 12/5 선생님 「할 수 있는 것」: 청각장애 나루가 수어 인사를 가르치고, 이어서 학생이 자기 방법을 알려 주는 사람이 됨(도움 받는 사람이 이끄는 활동)
  T.slide('kraft', h => {
    T.head(h, SP ? 3 : 2, '나루가 알려 줘요');
    h.photo('pt_naru.webp', { x: 110, y: 190, w: 380, h: 560, r: -1, contain: true, cap: '나루', capfs: 50, caph: 84, tape: 'tc', snd: 'pop' });
    h.say('안녕. 나는 나루야.', { x: 300, y: 790, w: 560, h: 150, fs: 50, dir: 'tl', color: 'teal', anim: 'pop', vo: 'TG01_naru_01_n' });
    h.paper('나루는 손으로 말해요(수어)', { x: 560, y: 190, w: 700, h: 100, r: -1, bg: 'white', fs: 46, torn: true, tape: 'tl', step: 1, anim: 'pop' });
    [['g_sign_hello.webp', '안녕'], ['g_sign_thanks.webp', '고마워']].forEach(([im, lb], i) => h.photo(im, { x: 600 + i * 620, y: 320, w: 560, h: 480, r: i ? 2 : -2, contain: true, cap: lb, capfs: 52, caph: 86, tape: 'tc', step: 1 + i, snd: 'pop', anim: 'rise' }));
    h.paper('나루를 따라 손으로 인사해 봐요', { x: 900, y: 880, w: 900, h: 120, r: 1, bg: 'butter', fs: 54, torn: true, tape: 'tl', step: 3, snd: 'chime', anim: 'pop' });
  });
  T.slide('kraft', h => {
    T.head(h, SP ? 3 : 2, '이제 내가 알려 줘요');
    T.three(h, [['내 방법을 하나 골라요', 'card_me.webp', 'blue', 'sky'], ['친구에게 보여 줘요', 'card_harang_hand.webp', 'orange', 'butter'], ['친구가 따라 해요', 'card_together.webp', 'green', 'mint']], { steps: [1, 2, 3] });
    h.paper('도움을 받는 사람도 방법을 알려 주는 사람이에요', { x: 260, y: 966, w: 1400, h: 100, r: -1, bg: 'butter', fs: 48, torn: true, tape: 'tl', step: 4, snd: 'chime', anim: 'pop' });
  });

  // 활동 3(일반)·마지막 활동(특수): 짝과 서로 묻기
  T.section(SP ? 3 : 3, SP ? '짝에게 물어봐요' : '서로 물어봐요', 'card_you.webp');
  if (!SP) {
    T.slide('kraft', h => {
      T.head(h, 3, '도와 달라고 말해도 좋아요');
      h.stk('pt_gil.webp', { x: 160, y: 220, w: 320, h: 320, step: 1, snd: 'pop', anim: 'pop' });
      h.say('모를 땐 이렇게 말해도 돼.<br>도와줘.', { x: 520, y: 230, w: 720, h: 240, fs: 56, dir: 'l', step: 1, anim: 'pop', vo: 'HM02_gil_10' });
      h.stk('pt_hero.webp', { x: 1360, y: 200, w: 300, h: 560, step: 2, anim: 'slideR' });
      h.say('다온아, 도와줘.<br>글이 너무 길어.', { x: 640, y: 560, w: 680, h: 230, fs: 52, dir: 'r', step: 2, snd: 'pop', anim: 'pop', vo: 'IA02_hero_02' });
      h.paper('누구나 도울 수 있고, 누구나 도움을 받을 수 있어요', { x: 330, y: 900, w: 1260, h: 120, r: -1, bg: 'mint', color: 'green', fs: 54, torn: true, tape: 'tl', step: 2, snd: 'chime', anim: 'pop' });
    });
  }
  waysBoard(3, SP ? '짝은 어떻게 하면 편할까요?' : '나는? 짝은? 서로 물어봐요', SP ? '짝에게 "어떻게 하면 편해?" 물어봐요' : '"너는 어떻게 하면 편해?" 묻고 대답을 들어요');

  // 정리
  T.section(4, '오늘 배운 것', 'card_together.webp');
  C.goalCheck(T, 4, SP ? '나에게 편한 방법을 말해요<br>도와줘, 괜찮아도 내 말이에요' : '서로의 편한 방법을 묻고<br>대답을 존중해요');   // 12/5 평가 개선 7
  T.slide('kraft', h => {
    T.head(h, 4, '오늘 배운 말');
    T.three(h, SP ? [['나는 (   ) 하면 편해요', 'card_me.webp', 'blue', 'sky'], ['도와줘', 'card_ask.webp', 'red', 'pink'], ['괜찮아, 내가 할게', 'card_okay.webp', 'green', 'mint']]
      : [['어떻게 하면 편해?', 'card_you.webp', 'blue', 'sky'], ['대답을 기다리고, 그 말대로 해요', 'card_wait.webp', 'orange', 'butter'], ['나도 도와줘 말해요', 'card_ask.webp', 'green', 'mint']], { steps: [1, 2, 3] });
  });
  T.slide('cork', h => {
    T.head(h, 4, '우리는 모두 별의 아이');
    h.stk('pt_hero.webp', { x: 150, y: 200, w: 420, h: 820, step: 1, snd: 'pop', anim: 'slideL' });
    h.stk('pt_lumi.webp', { x: 560, y: 220, w: 260, h: 240, step: 1, anim: 'pop' });
    h.paper('묻는 사람도, 도와줘 하는 사람도,<br>내가 할게 하는 사람도', { x: 860, y: 220, w: 960, h: 270, r: -1, bg: 'lilac', fs: 56, torn: true, tape: 'tl tr', step: 1, anim: 'slideR' });   // 12/3 E5
    h.ransom('모두 별의 아이예요', { x: 860, y: 600, w: 1040, fs: 82, step: 2, snd: 'chime' });
  });
  C.praise(T, SP ? 'card_me.webp' : 'card_together.webp', SP ? '나에게 편한 방법을 말했어요' : '서로의 방법을 묻고 존중했어요', SP ? '내 방법을 말했어요' : '서로 물어봤어요');
  DECK.run();
})();
