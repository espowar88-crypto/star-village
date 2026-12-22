// 12/22 선생님 「추천대로」: 움직이는 장면(모션). 그림은 이미 있는 것을 움직이고(img/mo 는 도구/make_motion_art.py), 새 타이머·반복은 두지 않음
//  규칙: 처음 모습(CSS 바탕값) = 움직임이 끝난 모습. 장 넘김은 애니메이션을 끈 복사본을 쓰므로 이것을 지켜야 넘어갈 때 튀지 않음
(function (C) {
  const mo = n => 'img/mo/' + n + '.webp' + (window.DV ? '?v=' + window.DV : '');
  const star = (fill = '#f6cf4a') => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l8.4 17.6 19.4 2.6-14.2 13.4 3.6 19.2L32 47.4 14.8 56.8l3.6-19.2L4.2 24.2l19.4-2.6z" fill="#c98f22" transform="translate(0 3)"/><path d="M32 4l8.4 17.6 19.4 2.6-14.2 13.4 3.6 19.2L32 47.4 14.8 56.8l3.6-19.2L4.2 24.2l19.4-2.6z" fill="${fill}" stroke="#fff6d6" stroke-width="3" stroke-linejoin="round"/></svg>`;
  // 별 아홉 자리와 떨어지는 곳(표지 그림 1920x1080 좌표)
  const SKY = [[820, 265], [870, 165], [960, 95], [1060, 150], [1130, 245], [1200, 125], [1290, 200], [1365, 95], [1480, 150]];
  const LAND = [[230, 760], [420, 700], [640, 830], [800, 640], [1010, 760], [1140, 640], [1300, 780], [1520, 740], [1700, 830]];
  const HOUSE = [[310, 640, 190], [520, 575, 110], [1050, 530, 130], [1255, 480, 150], [1540, 330, 210], [1620, 580, 220]];
  const SMOKE = [[285, 500], [1222, 372], [1650, 400]];
  const MO = { n: 1, star };

  // 종이 마을 한 폭. mode: night(별이 떨어지고 불이 꺼짐) / day n(차시마다 별 셋이 돌아옴)
  MO.village = (h, mode) => {
    const e = h.text('', { x: 24, y: 21, w: 1872, h: 1028, step: 0, cls: 'vil ' + mode }), done = (MO.n - 1) * 3, all = MO.n * 3;
    e.setAttribute('aria-hidden', 'true');
    e.innerHTML = `<div class="vin"><img src="${mo('vil_off')}" alt=""><img class="vlit" src="${mo('vil')}" alt="">`
      + HOUSE.map(([x, y, r], i) => `<i class="vh${mode === 'praise' && i >= MO.n * 2 ? ' off' : ''}" style="--i:${i};left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;background:url(${mo('vil')}) ${r - x}px ${r - y}px / 1920px 1080px"></i>`).join('')
      + SMOKE.map(([x, y], i) => `<i class="vsm" style="left:${x}px;top:${y}px;--i:${i}"><b></b><b></b><b></b></i>`).join('')
      + SKY.map(([x, y], i) => { const t = mode === 'praise' ? [1142, 660] : LAND[i], c = mode !== 'praise' ? '' : i >= all ? ' dim' : i >= done ? ' new' : '';
        return `<i class="vs${c}" style="left:${x - 34}px;top:${y - 34}px;--i:${mode === 'praise' ? i - done : i};--fx:${t[0] - x}px;--fy:${t[1] - y}px">${star()}</i>`; }).join('') + '</div>';
    return e;
  };

  // 1차시: 별이 하나씩 떨어지고 마을 불이 꺼지는 밤 (사진 두 장 → 한 장면)
  C.night = (T, sec) => {
    const s = C.rowSlide(T, ['별 이야기 보기', '루미 말 듣기'], h => {
      MO.village(h, 'night');
      T.head(h, sec, '어느 밤, 별이 떨어졌어요');
      h.paper('별이 빛나던 마을', { x: 110, y: 890, w: 560, h: 116, bg: 'cream', fs: 56, cls: 'onlyFirst' });
      h.paper('그런데 어느 밤,<br>별이 하나둘 떨어졌어요', { x: 110, y: 846, w: 580, h: 160, bg: 'cream', fs: 50, step: 1, vo: 'S01_nar_07' });
      h.stk('pt_lumi.webp', { x: 120, y: 200, w: 250, h: 260, step: 2 });
      h.say('별이 하던 일을 알아내면,<br>별을 다시 올릴 수 있을 거야', { x: 430, y: 205, w: 790, h: 210, fs: 54, dir: 'l', step: 2, vo: 'S01_rumi_08' });
      h.paper('친구에게 편한 방법을 찾으면<br>별이 다시 빛나요', { x: 730, y: 846, w: 1070, h: 160, bg: 'butter', fs: 54, step: 2, snd: 'chime' });
    });
    s.classList.add('vilPage', 'nightPage');
    return s;
  };

  // 차시 끝: 별 셋이 받침대에서 하늘로 돌아가고 집마다 불이 켜짐
  C.praise = (T, pic, line, title, link, next) => {
    const s = T.slide('paper', h => {
      MO.village(h, 'praise');
      const t = title || '참 잘했어요';
      h.ransom(t, { x: 120, y: 96, w: 720, fs: Math.min(112, Math.floor(640 / t.replace(/\s/g, '').length)), anim: 'fade' });
      h.paper(MO.n === 3 ? '별 아홉 개가 모두 돌아왔어요' : `별 ${MO.n * 3 === 3 ? '세' : '여섯'} 개가 다시 빛나요`, { x: 130, y: 268, w: 600, h: 92, bg: 'butter', fs: 46, snd: 'yay' });
      h.stk(pic, { x: 110, y: 420, w: 440, h: 560 });
      h.paper(line, { x: 590, y: 838, w: 1170, h: 96, bg: 'cream', fs: 52 });
      if (next) h.paper('다음 시간: ' + next, { x: 590, y: 948, w: 1170, h: 76, bg: 'white', fs: 42 });
    });
    s.classList.add('vilPage');
    s._onshow = () => { try { localStorage.setItem('sv_done_' + MO.n, '1'); } catch (e) { } };   // 첫 화면 밤하늘에 쌓임
    return s;
  };

  const cover0 = C.cover;
  C.cover = (T, o) => {
    MO.n = +(/(\d)차시/.exec(o.kicker) || [0, 1])[1];
    const s = cover0(T, o);
    if (s && s.classList.contains('bg-cover')) {
      const e = document.createElement('div'); e.className = 'covLife'; e.setAttribute('aria-hidden', 'true');
      e.innerHTML = SMOKE.map(([x, y], i) => `<i class="vsm" style="left:${x}px;top:${y}px;--i:${i}"><b></b><b></b><b></b></i>`).join('');
      s.prepend(e);
    }
    return s;
  };

  // 활동 표지: 마을의 다른 곳으로 옮겨 가고, 루미가 앞 활동에서 이번 활동 이름표로 뜀
  const SPOT = [[300, 600], [560, 640], [800, 620], [1050, 470], [1255, 470], [1480, 330], [1560, 610]];
  MO.section = (h, idx, n, slot) => {
    const at = i => { const [x, y] = SPOT[Math.round(i * 6 / (n - 1))], k = 1.5; return [Math.max(1872 - 1920 * k, Math.min(0, 936 - x * k)), Math.max(329 - 1080 * k, Math.min(0, 175 - y * k))]; };
    const [x, y] = at(idx), [px, py] = at(Math.max(0, idx - 1));
    const e = h.text('', { x: 24, y: 21, w: 1872, h: 329, step: 0, cls: 'vpan' }); e.dataset.pl = 'fix'; e.setAttribute('aria-hidden', 'true');
    e.innerHTML = `<img src="${mo('vil')}" alt="" style="transform:translate(${x}px,${y}px);--from:translate(${px}px,${py}px)">`;
    const l = h.text('', { x: 110 + (idx + .5) * slot - 52, y: 770, w: 104, h: 108, step: 0, z: 9, cls: 'vhop' }); l.dataset.pl = 'fix'; l.setAttribute('aria-hidden', 'true');
    l.style.setProperty('--from', (idx ? -slot : 0) + 'px'); l.innerHTML = `<div><img src="${DECK.img('pt_lumi.webp')}" alt=""></div>`;
  };

  // 친구가 자기 방법을 쓰는 모습. 사진 틀(.photo) 안 그림을 움직이는 그림으로 바꿈
  const pic = (n, st = '', c = '') => `<img class="${c}" src="${DECK.img(n)}" alt="" style="${st}">`;
  const DEMO = {
    haesol: ['428/387', () => pic('board_after.webp', 'inset:0;width:100%;height:100%') + '<i class="dRead" style="left:23%;top:52.6%"></i><i class="dRead b" style="left:23%;top:59.6%"></i><i class="dRing"></i><i class="dRing b"></i>' + pic('hand_point.webp', '', 'dFinger')],
    miru: ['560/464', () => pic('guide_rest.webp', 'left:0;top:6%;width:78%;height:94%')
      + '<svg class="dNoise" viewBox="0 0 200 130" aria-hidden="true"><path d="M4 30l18-22 18 44 18-46 18 44 18-38 18 34 18-30 18 26"/><path d="M4 92l18-26 18 48 18-50 18 48 18-42 18 38 18-34 18 28"/></svg>'
      + '<svg class="dCalm" viewBox="0 0 200 60" aria-hidden="true"><path d="M4 30q24-20 48 0t48 0 48 0 48 0"/></svg>' + pic('g_item_headphones.webp', '', 'dPhones')],
    harang: ['560/464', () => pic('card_harang_hand.webp', 'left:0;top:0;width:58%;height:100%') + `<b class="dCard a">${pic('g_card_bread.webp')}</b><b class="dCard b">${pic('g_card_tea.webp')}</b>`],
    nuri: ['438/420', () => pic('o_shop_ramp.webp', 'inset:0;width:100%;height:100%', 'dAfter') + pic('o_shop_stairs.webp', 'inset:0;width:100%;height:100%', 'dBefore')],
  };
  MO.demo = (photo, k) => {
    const d = DEMO[k], box = photo.querySelector('.img'); if (!d) return photo;
    box.style.backgroundImage = 'none'; photo.classList.add('demo', 'd-' + k);
    box.innerHTML = `<div class="dbox" style="aspect-ratio:${d[0]}">${d[1]()}</div>`; return photo;
  };
  // 2차시 「무엇이 달라졌을까요?」: 빈 게시판에 네 가지가 하나씩 붙음
  MO.board = photo => {
    const box = photo.querySelector('.img'); box.style.backgroundImage = 'none'; photo.classList.add('demo', 'd-board');
    const at = (n, x, y, w, i) => `<img class="bp" src="${mo(n)}" alt="" style="left:${x / 4.28}%;top:${y / 3.87}%;width:${w / 4.28}%;--i:${i}">`;
    const tag = (t, side, top, i) => `<span class="btag" style="${side}:0;top:${top}%;--i:${i}">${t}</span>`;
    box.innerHTML = `<div class="dbox" style="aspect-ratio:428/387"><img src="${mo('b_base')}" alt="" style="inset:0;width:100%;height:100%">` + at('b_pic', 104, 68, 205, 0) + at('b_dot', 94, 200, 148, 1) + at('b_spk', 247, 189, 78, 2) + at('b_blk', 62, 281, 284, 3) + '</div>'
      + tag('그림', 'left', 24, 0) + tag('점자', 'left', 54, 1) + tag('소리', 'right', 54, 2) + tag('점자블록', 'right', 74, 3);
    return photo;
  };

  // 맞혔을 때: 고른 그림이 통통 뛰고 종이 별이 흩어지고, 물어본 친구가 그 그림 앞으로 뛰어옴. 모두 한 번만 하고 지워짐
  MO.yes = (sl, card) => {
    if (DECK.still() || !card.animate) return;
    const k = parseFloat(getComputedStyle(card).rotate) || 0; void k;
    card.animate([{ translate: '0 0', scale: 1 }, { translate: '0 -26px', scale: 1.05, offset: .3 }, { translate: '0 0', scale: .985, offset: .55 }, { translate: '0 -10px', scale: 1.015, offset: .75 }, { translate: '0 0', scale: 1 }], { duration: 760, easing: 'ease-out' });
    const cx = card.offsetLeft + card.offsetWidth / 2, cy = card.offsetTop + card.offsetHeight * .4;
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('i'), a = i / 14 * Math.PI * 2 + .2, r = 230 + (i * 97 % 130), z = 34 + i % 3 * 14; s.className = 'pstar'; s.setAttribute('aria-hidden', 'true');
      s.innerHTML = star(['#f6cf4a', '#fff1b8', '#f0a868'][i % 3]); s.style.cssText = `left:${cx - z / 2}px;top:${cy - z / 2}px;width:${z}px;height:${z}px`; sl.appendChild(s);
      const x = Math.cos(a) * r * 1.35, y = Math.sin(a) * r;
      s.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${x}px,${y - 60}px) rotate(${i % 2 ? 150 : -150}deg)`, opacity: 1, offset: .55, easing: 'ease-in' }, { transform: `translate(${x * 1.08}px,${y + 150}px) rotate(${i % 2 ? 230 : -230}deg)`, opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => s.remove();
    }
    const who = [...sl.children].find(e => e !== card && e.matches('.it.show') && e.querySelector(':scope>img.stk[src*="pt_"]')); if (!who) return;
    const sc = Math.min(.8, 230 / who.offsetHeight), dx = card.offsetLeft + 6 - who.offsetLeft - who.offsetWidth * (1 - sc) / 2, dy = card.offsetTop + card.offsetHeight - 104 - (who.offsetTop + who.offsetHeight), up = Math.min(dy, 0) - 90;
    who.style.zIndex = 30;
    sl._hop = who.animate([{ translate: '0 0', scale: 1 }, { translate: `${dx * .5}px ${up}px`, scale: (1 + sc) / 2, offset: .5, easing: 'ease-in' }, { translate: `${dx}px ${dy}px`, scale: sc, offset: .86 }, { translate: `${dx}px ${dy}px`, scale: `${sc} ${sc * 1.03}` }], { duration: 900, delay: 180, easing: 'ease-out', fill: 'forwards' });
    sl._hopWho = who;
  };
  MO.reset = sl => { if (sl._hop) { sl._hop.cancel(); sl._hopWho.style.zIndex = ''; sl._hop = sl._hopWho = null; } sl.querySelectorAll('.pstar').forEach(e => e.remove()); };
  window.MO = MO;
})(COMMON);
