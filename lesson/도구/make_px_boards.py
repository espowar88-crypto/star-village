# 12/22 선생님 「추천대로」: 수업 게임 1·2·7번 판 배경을 다른 게임(3~6번)과 같은 픽셀 그림으로 맞춤
#  길·칸 자리는 원래 그림(assets)의 좌표를 그대로 지킴. 점 하나 = 원래 그림 4칸. 원래 그림은 건드리지 않고 lesson/pixel/art/ 에만 씀
#  사용: python3 make_px_boards.py <star-village-source의 별이사라진마을/게임 폴더>   (pillow, numpy, opencv-python-headless)
import sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
SITE = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
G = sys.argv[1].rstrip('/') + '/'
N = G + '도구/월드/새방식/'
OUT = SITE + 'lesson/pixel/art/'; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
INK = (58, 38, 26)

def pix(im, w, h):
    """줄이되 어두운 윤곽 점은 살림"""
    A = np.asarray(im.convert('RGB').resize((w * 4, h * 4), Image.LANCZOS)).astype(int)
    B = A.sum(2).reshape(h, 4, w, 4).transpose(0, 2, 1, 3).reshape(h, w, 16)
    C = A.reshape(h, 4, w, 4, 3).transpose(0, 2, 1, 3, 4).reshape(h, w, 16, 3)
    s = np.argsort(B, 2); m = np.take_along_axis(B, s, 2)
    p = np.take_along_axis(s, np.where(m[:, :, 8] - m[:, :, 3] > 110, 2, 8)[:, :, None], 2)[:, :, 0]
    return Image.fromarray(C[np.arange(h)[:, None], np.arange(w)[None], p].astype('uint8'))

def spr(path, w=None, h=None, flip=False, bright=1.12):
    im = Image.open(path).convert('RGBA'); im = im.crop(im.getchannel('A').getbbox())
    s = w / im.width if w else h / im.height
    a = np.asarray(im).astype(float); a[..., :3] *= a[..., 3:] / 255      # 투명한 곳 색이 번지지 않게
    im = Image.fromarray(a.astype('uint8'), 'RGBA').resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.BOX)
    a = np.asarray(im).astype(float); al = np.maximum(a[..., 3:], 1); a[..., :3] = np.minimum(255, a[..., :3] * 255 / al * bright); a[..., 3] = np.where(a[..., 3] > 110, 255, 0)
    im = Image.fromarray(a.astype('uint8'), 'RGBA')
    return im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im

def cut(src, box, w, h, sat=1.25, it=7):
    """원래 판 그림에서 물건 하나만 오려 픽셀로 (box = 원래 그림 좌표)"""
    big = src.convert('RGB').crop(box); a = np.asarray(big)[:, :, ::-1].copy(); m = np.zeros(a.shape[:2], 'uint8')
    cv2.setRNGSeed(3); cv2.grabCut(a, m, (4, 4, a.shape[1] - 8, a.shape[0] - 8), np.zeros((1, 65)), np.zeros((1, 65)), it, cv2.GC_INIT_WITH_RECT)
    m = np.where((m == 1) | (m == 3), 255, 0).astype('uint8'); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    for i in range(1, n):
        if st[i, 4] < 500: m[lab == i] = 0
    p = ImageEnhance.Color(pix(big, w, h)).enhance(sat).convert('RGBA'); p.putalpha(Image.fromarray(m).resize((w, h), Image.BOX).point(lambda v: 255 if v > 120 else 0))
    return p

def put(im, s, cx, by, shadow=True):
    """바닥 가운데(cx, by)에 세우고 밑에 점 그림자"""
    if shadow:
        r = max(3, int(s.width * .46)); sh = Image.new('L', im.size, 0); ImageDraw.Draw(sh).ellipse((cx - r + 2, by - max(2, r // 4), cx + r + 3, by + max(1, r // 5)), fill=88)
        im.paste(Image.new('RGB', im.size, (34, 48, 30)), (0, 0), sh)
    im.paste(s, (int(cx - s.width / 2), int(by - s.height)), s)

def grass(w, h):
    """cross_bg·ramp_bg2와 같은 따뜻한 풀빛 + 풀 포기·꽃 점"""
    base = np.array([(100, 142, 60), (105, 148, 63), (110, 153, 66), (115, 158, 69)])
    n = np.asarray(Image.fromarray(rng.integers(0, 255, (h // 14 + 2, w // 14 + 2), 'uint8')).resize((w, h), Image.BICUBIC)).astype(int)
    a = base[np.clip((n - 70) // 40, 0, 3)].astype('uint8'); im = Image.fromarray(a); d = ImageDraw.Draw(im)
    for _ in range(w * h // 95):
        x, y = int(rng.integers(0, w)), int(rng.integers(0, h)); c = [(78, 116, 46), (136, 178, 82)][int(rng.integers(0, 2))]
        d.point([(x, y), (x + 1, y - 1), (x + 2, y)], fill=c)
    for _ in range(w * h // 1500):
        x, y = int(rng.integers(0, w)), int(rng.integers(0, h)); c = [(244, 214, 96), (240, 238, 224), (214, 130, 160)][int(rng.integers(0, 3))]
        d.point([(x, y), (x + 1, y), (x, y + 1), (x + 1, y + 1)], fill=c); d.point((x, y + 2), fill=(70, 104, 42))
    return im

def road(im, mask, tex):
    """길: 판석 결 + 밝은 턱 + 어두운 윤곽 + 풀밭에 지는 그늘"""
    m = np.asarray(mask) > 0; k = np.ones((3, 3), 'uint8'); u = m.astype('uint8')
    a = np.asarray(im).copy(); t = np.asarray(tex)
    out = cv2.dilate(u, k) > 0; sh = np.roll(out, 2, 0) & ~out; a[sh] = (a[sh] * .72).astype('uint8')
    a[m] = t[m]; edge = m & (cv2.erode(u, k) == 0); a[edge] = np.minimum(255, a[edge] * .55 + np.array([252, 232, 190]) * .45).astype('uint8'); a[out & ~m] = INK
    return Image.fromarray(a)

def tile(path, w, h, s):
    t = Image.open(path).convert('RGB'); t = t.resize((round(t.width * s), round(t.height * s)), Image.BOX); im = Image.new('RGB', (w, h))
    for y in range(0, h, t.height):
        for x in range(0, w, t.width): im.paste(t, (x, y))
    return im

def save(im, name, colors=120):
    # 색 수를 줄여 점 그림답게, 화면에서는 image-rendering: pixelated 로 키움
    (im.quantize(colors, method=Image.MEDIANCUT, dither=0) if im.mode == 'RGB' else im).save(OUT + name, optimize=True); print(name, im.size, os.path.getsize(OUT + name))

pave = N + '구역/마을/바닥결/pave_tile.png'; pub = N + '공용물건/'; s7 = N + 's7iso/web/a/'; pz = N + '광장iso/web/a/'
tree = lambda w: spr(pub + 'tree_big.png', w=w); bush = lambda w=20: spr(pub + 'bush_a.png', w=w); lamp = lambda: spr(s7 + 'o_lamp.png', h=40, bright=1.35); fence = lambda w=34: spr(pub + 'fence.png', w=w, bright=1.3)

# ---- 1번 점자 블록 길 (tiles_bg 1384x848 → 346x212)
W, H = 346, 212; src = Image.open(SITE + 'assets/ui/art/tiles_bg.webp'); im = grass(W, H)
m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m); d.ellipse((-52, -15, 74, 111), fill=255); d.rectangle((40, 32, 236, 72), fill=255); d.rectangle((197, 32, 236, 176), fill=255)
im = road(im, m, tile(pave, W, H, .3)); d = ImageDraw.Draw(im)
for r in (47, 60): d.arc((11 - r, 48 - r, 11 + r, 48 + r), 0, 360, fill=(150, 104, 66))
f = spr(pz + 'o_fountain0.png', w=78); put(im, f, 14, 84)
door = ImageEnhance.Color(pix(src, W, H)).enhance(1.5).crop((174, 166, 264, 212)); dm = Image.new('L', door.size, 0); ImageDraw.Draw(dm).polygon([(20, 0), (66, 0), (70, 21), (89, 46), (0, 46), (17, 21)], fill=255); im.paste(door, (174, 166), dm)
for x, y in ((262, 104), (180, 152), (92, 108)): put(im, lamp(), x, y)
for x, y, w in ((290, 66, 58), (322, 128, 62), (300, 196, 58)): put(im, tree(w), x, y)
for x, y, w in ((262, 26, 20), (276, 150, 22), (166, 204, 20), (40, 196, 24), (150, 24, 20), (118, 22, 18)): put(im, bush(w), x, y)
for x, y in ((96, 200), (130, 200)): put(im, fence(), x, y, False)
put(im, spr(pz + 'o_flower17.png', w=46), 62, 150); save(im, 'tiles_bg.png')

# ---- 2번 미루의 조용한 길 (bell_bg 1376x768 → 344x192)
W, H = 344, 192; src = Image.open(SITE + 'assets/ui/art/bell_bg.webp'); im = grass(W, H); m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m); k = .3822
def pl(p, w):
    q = [(x * k, y * k) for x, y in p]; d.line(q, fill=255, width=w)
    for x, y in q[1:-1]: d.ellipse((x - w / 2, y - w / 2, x + w / 2 - 1, y + w / 2 - 1), fill=255)
pl([(-20, 484), (80, 452), (160, 392), (205, 330), (232, 280), (290, 257), (360, 251), (590, 251), (640, 225), (815, 92)], 19); pl([(153, 214), (232, 280)], 17); pl([(361, 132), (361, 251)], 17); pl([(561, 251), (561, 362)], 17)
im = road(im, m, tile(pave, W, H, .26))
for x, y, w in ((40, 24, 40), (212, 50, 50), (312, 176, 54), (262, 40, 36)): put(im, tree(w), x, y)
for x, y, w in ((120, 176, 22), (296, 112, 20), (182, 30, 18), (164, 178, 18), (10, 74, 20)): put(im, bush(w), x, y)
put(im, spr(N + 's2iso/web/a/o_pavilion_full.png', w=44, bright=1.25), 26, 156)
C = lambda b, sat=1.4, it=7: cut(src, b, round((b[2] - b[0]) / 4), round((b[3] - b[1]) / 4), sat, it)
O = [('spk', (128, 205, 238, 392)), ('roller', (448, 40, 612, 200)), ('stall', (836, 490, 1000, 672))]
for n_, b in O:
    s = C(b, 1.6 if n_ == 'roller' else 1.35); bb = s.getchannel('A').getbbox(); s = s.crop(bb); put(im, s, b[0] / 4 + (bb[0] + bb[2]) / 2, b[1] / 4 + bb[3])
def cone(x, y):
    d = ImageDraw.Draw(im); d.polygon([(x, y - 8), (x - 3, y), (x + 3, y)], fill=(226, 110, 44), outline=INK); d.line((x - 2, y - 3, x + 2, y - 3), fill=(250, 236, 214)); d.line((x - 4, y + 1, x + 4, y + 1), fill=INK)
for x, y in ((108, 44), (158, 44), (120, 56), (152, 57), (200, 160), (246, 168)): cone(x, y)
for x, y in ((92, 84), (154, 80), (106, 122), (194, 120), (232, 120)): put(im, spr(s7 + 'o_lamp.png', h=26, bright=1.4), x, y)
g = ImageEnhance.Color(pix(src, W, H)).enhance(1.35); gm = Image.new('L', (W, H), 0); ImageDraw.Draw(gm).polygon([(k * x, k * y) for x, y in [(680, 0), (905, 0), (905, 238), (832, 165), (800, 128), (752, 70)]], fill=255); im.paste(g, (0, 0), gm)
save(im, 'bell_bg.png')

# ---- 7번 다온 지도 (tab 1600x893 → 400x223). 색으로 풀·길·물을 갈라 결을 입히고, 그려진 물건은 픽셀로
W, H = 400, 223; src = Image.open(SITE + 'assets/pz/ped7/tab.webp').convert('RGBA'); p = pix(Image.alpha_composite(Image.new('RGBA', src.size, 'white'), src), W, H); a = np.asarray(p).astype(int)
near = lambda c, t: np.abs(a - np.array(c)).sum(2) < t
gr, sand, wat = near((147, 186, 117), 60), near((254, 216, 154), 55), near((116, 177, 220), 60)
o = a.astype('uint8').copy(); o[gr] = np.asarray(grass(W, H))[gr]
rn = np.asarray(Image.fromarray(rng.integers(0, 255, (H // 5, W // 5), 'uint8')).resize((W, H), Image.NEAREST)); sd = np.array([(226, 190, 128), (218, 180, 118), (234, 200, 140)])[rn // 86]; o[sand] = sd[sand]
yy, xx = np.mgrid[:H, :W]; rip = ((yy + (np.sin(xx / 3.) * 2).astype(int)) % 9 == 0) & ((xx // 4 + yy // 9) % 2 == 0); o[wat] = (74, 142, 196); o[wat & rip] = (164, 212, 238)
im = Image.fromarray(o)
def clear(x0, y0, x1, y1): im.paste(grass(x1 - x0, y1 - y0), (x0, y0))
save_im = im
clear(292, 20, 368, 70); hs = spr(pub + 'cottage.png', w=66, bright=1.3); put(im, hs, 330, 74)
clear(34, 118, 90, 186); o2 = np.asarray(im).copy(); o2[168:184, 62:92] = sd[168:184, 62:92]; im = Image.fromarray(o2); mill = spr(s7 + 'o_b1_windmill.png', h=74, bright=1.55); put(im, mill, 62, 187); sl = spr(s7 + 'o_mill_sails.png', h=50, bright=1.3); im.paste(sl, (62 - sl.width // 2, 124), sl)
for x, y, w in ((52, 62, 44), (86, 96, 38), (200, 60, 34), (270, 160, 36), (276, 58, 30)): put(im, tree(w), x, y)
for x, y in ((112, 52), (112, 158), (256, 88), (368, 92), (132, 204), (202, 160), (330, 204)): put(im, bush(17), x, y)
wh = near((255, 255, 255), 60).astype('uint8'); _, lab = cv2.connectedComponents(wh, connectivity=4); al = np.where((lab == lab[1, 1]) | (lab == lab[-2, -2]) | (lab == lab[1, -2]) | (lab == lab[-2, 1]), 0, 255); im = im.convert('RGBA'); im.putalpha(Image.fromarray(al.astype('uint8'))); save(im, 'map_tab.png')   # 돌 테두리 바깥 흰 칸은 비워 나무 틀이 보이게

# ---- 판 위 물건: 누르고 끄는 물건도 같은 픽셀로 (원래 그림의 투명한 가장자리 그대로)
def item(path, name, w, colors=48, sat=1.12):
    s = Image.open(path).convert('RGBA'); h = round(s.height * w / s.width); b = Image.new('RGBA', s.size, (90, 62, 40, 255)); b.alpha_composite(s)
    p = ImageEnhance.Color(pix(b, w, h)).enhance(sat).quantize(colors, method=Image.MEDIANCUT, dither=0).convert('RGBA'); p.putalpha(s.getchannel('A').resize((w, h), Image.BOX).point(lambda v: 255 if v > 118 else 0)); p.save(OUT + name, optimize=True)
U = SITE + 'assets/ui/art/'
for f, w in (('tiles_bike', 92), ('block_line_top', 45), ('block_dot_top', 45)): item(U + f + '.webp' if os.path.exists(U + f + '.webp') else U + f + '.png', f + '.png', w)
spr(pub + 'pot.png', w=52, bright=1.25).save(OUT + 'tiles_pot.png', optimize=True)
item(SITE + 'class/art/bell_headset.png', 'headset.png', 72); item(SITE + 'class/art/bell_sign.png', 'work_sign.png', 110); item(U + 'noise_sign.webp', 'quiet_sign.png', 66)
for f in ('arw_back', 'arw_bridge', 'arw_left', 'arw_right', 'arw_straight'): item(SITE + 'assets/pz/ped7/' + f + '.webp', f + '.png', 75, 16)
item(SITE + 'assets/pz/ped7/cart.webp', 'cart.png', 78)
spr(N + '쿼터뷰시험/library_0.png', w=60, bright=1.2).save(OUT + 'library.png', optimize=True)
spr(s7 + 'o_lamp.png', h=60, bright=1.4).save(OUT + 'pole.png', optimize=True)
