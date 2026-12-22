# 12/22 걷기 그림 바로잡기: 뒤 네 칸(5~8)에서 지팡이·가방·얼굴이 달라지던 것을 앞 네 칸 윗몸 + 제 칸 다리로 다시 엮음
#  받는 것: walk_<id>.png(9칸 x 4줄, 점 하나=2칸)와 있으면 walk_<id>_live.png(사이 칸 다리)
#  내는 것: 9칸 그림(같은 이름, 그대로 바꿔 끼움)과 16칸 부드러운 그림 walk16_<id>.png(0~15 걷기, 16 서기, 17 숨, 점 하나=1칸)
#  사용: python3 fix_walk.py <받는 폴더> <내는 폴더> <live 폴더> [인물...]  (저장소 맨 위에서)
import sys, os
import numpy as np
from PIL import Image
W, H, FOOT = 100, 130, 125
BOB = [0, 0, 1, 1, 1, 1, 0, 0]   # 반 걸음(8칸)마다 윗몸이 한 점 오르내림
# 인물: 허리선(윗몸/다리 가르는 줄) [앞모습, 뒷모습], 줄마다 윗몸으로 쓸 칸
CFG = {
 'haesol': dict(cut=(97, 101), up=([0, 1, 2, 3], [3, 3, 3, 3]), hold='cane', wipe=([(range(16), (68, 97, 100, 130))], [(range(16), (0, 95, 27, 130))])),
 'daon':   dict(legs={10: 12, 11: 12}, cut=(84, 86), hold=8, up=([0, 1, 1, 0], [0, 1, 3, 0]), stand=0, wipe=([((6, 7), (65, 80, 100, 105)), ],
                  [((4, 5), (58, 80, 100, 103))])),
 'miru':   dict(hold=0, cut=(97, 99), up=([0, 1, 2, 3], [0, 1, 2, 3])),
 'miru_hs': dict(hold=0, cut=(97, 99), up=([0, 1, 2, 3], [0, 1, 2, 3]), src='class/art/walk_miru_hs.png'),   # 헤드폰 쓴 미루
 'maru':   dict(cut=(97, 90), up=([0, 1, 2, 3], [0, 1, 2, 3])),
 'naru':   dict(cut=(87, 88), up=([0, 1, 2, 3], [0, 1, 2, 3])),
 'harang': dict(hold=0, cut=(88, 88), up=([0, 1, 2, 3], [0, 1, 2, 3])),
 'nuri':   dict(wheel=1),
 'garam':  dict(cut=(86, 90), up=([0, 1, 2, 3], [4, 5, 6, 7])),
 'hero': dict(keep=1), 'seoyeon6': dict(keep=1), 'seoyeon': dict(keep=1), 'chaei': dict(keep=1), 'v3': dict(keep=1), 'v4': dict(keep=1), 'v7': dict(keep=1), 'v8': dict(keep=1), 'moa': dict(keep=1),   # 이미 고른 그림: 발바닥 줄만 맞춤
}
def cells(path, n):
    a = np.array(Image.open(path).convert('RGBA'))
    s = a.shape[0] // (4 * H); a = a[::s, ::s]
    return [[a[r*H:(r+1)*H, c*W:(c+1)*W].copy() for c in range(n)] for r in range(4)]
def ys(d): return np.nonzero((d[..., 3] > 0).any(1))[0]
def shift(d, dx, dy):
    o = np.zeros_like(d); y0, y1 = max(0, dy), min(H, H+dy); x0, x1 = max(0, dx), min(W, W+dx)
    o[y0:y1, x0:x1] = d[y0-dy:y1-dy, x0-dx:x1-dx]; return o
def midx(d, y):   # 허리선 둘레 몸통 가운데
    m = (d[y-3:y+1, :, 3] > 0).sum(0); x = np.arange(W); return (m*x).sum() / max(1, m.sum())
def headx(d):
    y = ys(d)[0]; m = (d[y:y+22, :, 3] > 0).sum(0); return (m*np.arange(W)).sum() / m.sum()
def ground(d):    # 발바닥을 한 줄에
    return shift(d, 0, FOOT - ys(d)[-1])
def cane(d, cut, src):   # 허리선 아래로 내려온 지팡이: 밝은 회색 점(다리보다 밝고 색기 없음)과 그 둘레 어두운 테두리 한 점
    c = d.astype(int); mx, mn = c[..., :3].max(-1), c[..., :3].min(-1)
    m = (d[..., 3] > 0) & (mx > 118) & (mx - mn < 60); m[:cut] = False
    g = m.copy()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1): g |= np.roll(np.roll(m, dy, 0), dx, 1)
    side = np.zeros_like(g); side[:, :34] = side[:, 62:] = True   # 몸 바깥쪽(지팡이가 있는 곳)만
    g &= (d[..., 3] > 0) & side; g[:cut] = False
    return g
def skin(d):
    c = d.astype(int); r, g, b = c[..., 0], c[..., 1], c[..., 2]
    return (d[..., 3] > 0) & (r > 140) & (r > g + 14) & (g >= b - 2) & (r - b > 30) | (d[..., 3] > 0) & (r > 205) & (r > g + 5) & (r - b > 14)
def grow(m):
    g = m.copy()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1): g |= np.roll(np.roll(m, dy, 0), dx, 1)
    return g
def nohand(d, a, b):   # 다리 칸에 남은 손을 옆 옷감 색으로 메움(옆이 비었으면 비움)
    o = d.copy(); m = skin(d); m[:a] = m[b:] = False; m = grow(m); m[:a] = m[b:] = False; m &= d[..., 3] > 0
    for y in range(a, b):
        xs = np.nonzero(m[y])[0]
        if not len(xs): continue
        ok = (d[y, :, 3] > 0) & ~m[y]; good = np.nonzero(ok)[0]
        for x in xs:
            l, r = good[good < x], good[good > x]
            o[y, x] = d[y, l[-1]] if len(l) and len(r) and r[0] - l[-1] < 15 else 0
    return o
def compose(up, legs, cut, bob, hold):
    u = shift(up, 0, 0); out = legs.copy(); out[:cut - 2] = 0
    dx = 0
    dx = int(round(midx(legs, cut + 2) - midx(up, cut + 2)))
    dx = max(-2, min(2, dx))
    top = u.copy(); 
    keep = np.zeros((H, W), bool); keep[:cut] = True
    if hold == 'cane': keep |= cane(u, cut, legs)
    elif hold != 0:
        n = hold or 10; h = skin(u); h[:cut] = h[cut + n:] = False; keep |= grow(h) & (u[..., 3] > 0)
        out = nohand(out, cut - 3, cut + n)
    top[~keep] = 0
    out = shift(out, -dx, 0)   # 머리·몸통은 제자리, 다리를 맞춤
    body = top.copy(); body[cut:] = 0
    b = shift(body, 0, -bob); m = b[..., 3] > 0; 
    if bob: out[cut-1:cut] = np.where(body[cut-1:cut, :, 3:] > 0, body[cut-1:cut], out[cut-1:cut])
    out[m] = b[m]
    low = top.copy(); low[:cut] = 0; m = low[..., 3] > 0; out[m] = low[m]
    return out
def tidy(d, spare, cut):
    # 위아래가 빈 한 줄짜리 자국 지움, 그다음 떨어진 부스러기 (잘린 손 등) 지움. 지팡이는 남김
    m = d[..., 3] > 0
    if not spare:
        for y in range(cut - 1, FOOT - 6):
            e = m[y] & ~m[y-1] & ~m[y+1]; d[y, e] = 0
        m = d[..., 3] > 0
    seen = np.zeros_like(m); parts = []
    for y, x in zip(*np.nonzero(m)):
        if seen[y, x]: continue
        q = [(y, x)]; seen[y, x] = True
        for a, b in q:
            for i in (-1, 0, 1):
                for j in (-1, 0, 1):
                    p, t = a+i, b+j
                    if 0 <= p < H and 0 <= t < W and m[p, t] and not seen[p, t]: seen[p, t] = True; q.append((p, t))
        parts.append(q)
    parts.sort(key=len)
    for q in parts[:-1]:
        if spare and len(q) > 14: continue
        for a, b in q: d[a, b] = 0
    return d
def wipe(d, box, r):   # 다리 칸에만 남은 가방·지팡이 지움. 왼쪽을 보는 줄(1)과 오른쪽 뒤(3)는 좌우 뒤집힌 자리
    x0, y0, x1, y1 = box
    if r in (1, 3): x0, x1 = W - x1, W - x0
    d = d.copy(); d[y0:y1, x0:x1] = 0; return d
def make(cid, src, dst, live):
    c = CFG[cid]; sp = CFG[cid].get('src') or f'{src}/walk_{cid}.png'
    F = cells(sp if os.path.exists(sp) else f'{live}/walk_{cid}.webp', 9); lp = f'{live}/walk_{cid}_live.png'
    L = cells(lp, 16) if os.path.exists(lp) else None
    big = np.zeros((4*H, 18*W, 4), np.uint8); old = np.zeros((4*H, 9*W, 4), np.uint8)
    for r in range(4):
        fr = [ground(x) for x in F[r]]; lg = [ground(x) for x in L[r]] if L else [fr[k//2] for k in range(16)]
        st = fr[8]
        for a, b in c.get('legs', {}).items():
            if r >= 2: lg[a] = lg[b]
        for ks, box in c.get('wipe', ((), ()))[r >= 2]: lg = [wipe(x, box, r) if k in ks else x for k, x in enumerate(lg)]
        if c.get('keep'):
            seq = [fr[k//2] for k in range(16)]; br = st
        elif c.get('wheel'):
            seq = [fr[(k//2) % 4] for k in range(16)]; br = st
        else:
            cut = c['cut'][r >= 2]; up = c['up'][r >= 2]; hx = headx(fr[up[0]])
            U = [shift(fr[k], int(round(hx - headx(fr[k]))), 0) for k in up]
            seq = [tidy(compose(U[(k % 8)//2], lg[k], cut, BOB[k % 8], c.get('hold')), c.get('hold') == 'cane', cut) for k in range(16)]
            if 'stand' in c: st = fr[c['stand']]
            dx = int(round(hx - headx(st))); st = shift(st, dx, 0)
            br = st.copy(); br[:cut-1] = st[1:cut]
        for k, f in enumerate(seq + [st, br]): big[r*H:(r+1)*H, k*W:(k+1)*W] = f
        for k in range(9): old[r*H:(r+1)*H, k*W:(k+1)*W] = seq[k*2] if k < 8 else st
    Image.fromarray(big).save(f'{dst}/walk16_{cid}.png'); Image.fromarray(big).save(f'{dst}/walk16_{cid}.webp', lossless=True, method=6)
    Image.fromarray(np.repeat(np.repeat(old, 2, 0), 2, 1)).save(f'{dst}/walk_{cid}.png')
if __name__ == '__main__':
    for cid in sys.argv[4:] or CFG: make(cid, sys.argv[1], sys.argv[2], sys.argv[3]); print(cid)
