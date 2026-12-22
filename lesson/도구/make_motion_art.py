# 12/22 모션 장면 재료: 이미 있는 그림(img/pop)에서 떼어 냄. 새로 그리지 않음
#  img/mo/vil.webp 표지 마을에서 그려진 별 셋만 지운 것 · vil_off.webp 창 불이 꺼진 밤 · b_*.webp 게시판과 붙는 조각 넷
#  사용: python3 make_motion_art.py   (pillow, numpy, opencv-python-headless)
import os, numpy as np, cv2
from PIL import Image, ImageDraw
I = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../img/'); O = I + 'mo/'; os.makedirs(O, exist_ok=True)
a = np.asarray(Image.open(I + 'pop/bg_cover.webp').convert('RGB'))[:, :, ::-1].copy()
m = np.zeros(a.shape[:2], 'uint8')
for x, y in ((1268, 178), (1423, 110), (1782, 226)): cv2.circle(m, (x, y), 34, 255, -1)
b = a.copy(); H = a.shape[0]
b[190:262, 1746:1820] = cv2.inpaint(a, m, 5, cv2.INPAINT_TELEA)[190:262, 1746:1820]
for x, y in ((1268, 178), (1423, 110)):      # 옆 하늘 종이 결을 그대로 덮음
    p = a[y - 40:y + 40, x - 140:x - 60]
    k = np.zeros((80, 80), 'float32'); cv2.circle(k, (40, 40), 32, 1, -1); k = cv2.GaussianBlur(k, (0, 0), 4)[..., None]
    b[y - 40:y + 40, x - 40:x + 40] = (p * k + b[y - 40:y + 40, x - 40:x + 40] * (1 - k)).astype('uint8')
Image.fromarray(b[:, :, ::-1]).save(O + 'vil.webp', quality=86, method=6)
rgb = b[:, :, ::-1].astype('float32'); hsv = cv2.cvtColor(b, cv2.COLOR_BGR2HSV)
W = [(190,677,230,727),(249,677,291,727),(369,600,405,652),(331,670,353,722),(413,670,435,714),(525,556,551,586),(456,600,482,632),(496,598,516,630),(552,598,572,630),(977,540,999,572),(1010,540,1032,572),(1083,490,1106,524),(1185,446,1210,482),(1164,503,1188,540),(1212,500,1235,538),(1267,500,1296,540),(1313,503,1342,538),(1425,315,1455,355),(1404,378,1430,420),(1453,371,1480,410),(1509,366,1534,410),(1543,364,1565,409),(1597,231,1632,285),(1666,233,1695,285),(1523,505,1563,560),(1484,592,1514,642),(1588,594,1613,642),(1656,596,1694,656),(1713,598,1748,656)]   # 창 자리
box = np.zeros(a.shape[:2], bool)
for x0, y0, x1, y1 in W: box[y0:y1, x0:x1] = True
win = (box & (hsv[..., 0] > 12) & (hsv[..., 0] < 34) & (hsv[..., 1] > 60) & (hsv[..., 2] > 214)).astype('uint8')
win = cv2.GaussianBlur(cv2.dilate(win, np.ones((3, 3))).astype('float32'), (0, 0), 1.6)[..., None]
n = rgb * np.array([.40, .46, .66]) * .92; g = n.mean(2, keepdims=True); n = n * .8 + g * .2
n = n * (1 - win) + np.array([26, 34, 60]) * win
Image.fromarray(np.clip(n, 0, 255).astype('uint8')).save(O + 'vil_off.webp', quality=82, method=6)
s = Image.open(I + 'pop/board_after.webp').convert('RGBA'); base = np.asarray(s).copy()
P = {'pic': ((104, 68, 309, 188), 'r'), 'dot': ((94, 200, 242, 255), 'n'), 'spk': ((247, 189, 325, 269), 'c'), 'blk': ((62, 281, 346, 325), 'r')}
for k, ((x0, y0, x1, y1), sh) in P.items():
    c = s.crop((x0, y0, x1, y1)); q = Image.new('L', c.size, 0); d = ImageDraw.Draw(q); w, h = c.size
    if sh == 'r': d.rounded_rectangle((1, 1, w - 2, h - 2), 7 if k == 'pic' else 3, fill=255)
    elif sh == 'c': d.ellipse((1, 1, w - 2, h - 2), fill=255)
    else: q = Image.fromarray(255 - 0 * np.asarray(q))
    c.putalpha(q); c.save(O + 'b_' + k + '.webp', quality=90, method=6)
paper = base[100:180, 91:102].reshape(-1, 4).mean(0)
rng = np.random.default_rng(2)
def fill(x0, y0, x1, y1, col):
    base[y0:y1, x0:x1, :3] = np.clip(col[:3] + rng.normal(0, 1.6, (y1 - y0, x1 - x0, 1)), 0, 255)
fill(103, 62, 308, 190, paper); fill(91, 84, 322, 256, paper); fill(105, 256, 308, 272, paper); fill(300, 240, 324, 268, paper)
wood = base[270:280, 72:84].reshape(-1, 4).mean(0); fill(62, 281, 346, 326, wood)
Image.fromarray(base).save(O + 'b_base.webp', quality=90, method=6)
for f in sorted(os.listdir(O)): print(f, os.path.getsize(O + f), Image.open(O + f).size)
