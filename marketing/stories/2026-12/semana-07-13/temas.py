# Fundos temáticos da semana 07–13/12 (feitos por código, sem IA). Uso: python3 -I temas.py <tema> <W> <H> <saida.png>
# Temas: chuva · festas · urgente · natal · sextou · lojas · energia. Topo e base mais escuros pra leitura do texto.
import sys, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
TEMA, W, H, OUT = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
rng = np.random.default_rng({"chuva": 1, "festas": 2, "urgente": 3, "natal": 4, "sextou": 5, "lojas": 6, "energia": 7}[TEMA] * 101 + H)

def grad(stops):  # gradiente vertical [(pos, (r,g,b))]
    y = np.linspace(0, 1, H)[:, None]; out = np.zeros((H, 1, 3))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        t = np.clip((y - p0) / (p1 - p0), 0, 1); m = (y >= p0) & (y <= p1)
        out = np.where(m[..., None], np.array(c0)[None, None] * (1 - t[..., None]) + np.array(c1)[None, None] * t[..., None], out)
    return np.repeat(out, W, axis=1) / 255
def camada(fn, blur=0):
    im = Image.new("RGB", (W, H), (0, 0, 0)); fn(ImageDraw.Draw(im))
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(im).astype(np.float32) / 255
def tela(a, b): return 1 - (1 - a) * (1 - b)          # "screen": soma de luz
def bokeh(n, cores, rmin, rmax, y0=0, y1=1, alfa=(.25, .6)):
    def f(d):
        for _ in range(n):
            r = rng.uniform(rmin, rmax); x = rng.uniform(-r, W + r); y = rng.uniform(H * y0, H * y1)
            c = cores[rng.integers(len(cores))]; a = rng.uniform(*alfa)
            d.ellipse((x - r, y - r, x + r, y + r), fill=tuple(int(v * a) for v in c))
    return f
def estrelas(n, cor, y0, y1, tam=(6, 18)):
    def f(d):
        for _ in range(n):
            x, y, s = rng.uniform(0, W), rng.uniform(H * y0, H * y1), rng.uniform(*tam)
            d.line((x - s, y, x + s, y), fill=cor, width=2); d.line((x, y - s, x, y + s), fill=cor, width=2)
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=cor)
    return f
def varal(y_base, flecha, cores, n=16, raio=9):
    def f(d):
        pts = [(x, y_base + flecha * (1 - ((x - W / 2) / (W / 2)) ** 2) * -1 + flecha) for x in np.linspace(-40, W + 40, 60)]
        d.line(pts, fill=(60, 60, 70), width=3)
        for i, x in enumerate(np.linspace(30, W - 30, n)):
            y = y_base + flecha * ((x - W / 2) / (W / 2)) ** 2 * -1 + flecha
            c = cores[i % len(cores)]; d.ellipse((x - raio, y + 6, x + raio, y + 6 + raio * 2.2), fill=c)
    return f
def vinheta(img, topo=.52, base=.45):
    y = np.linspace(0, 1, H)[:, None, None]
    escurece = np.clip(1 - y / topo, 0, 1) ** 1.1 * .88 + np.clip((y - (1 - base)) / base, 0, 1) ** 1.6 * .72
    return img * (1 - escurece) + np.array([.02, .07, .16]) * escurece

if TEMA == "chuva":
    img = grad([(0, (8, 20, 42)), (.5, (20, 44, 74)), (1, (6, 16, 34))])
    img = tela(img, camada(bokeh(26, [(150, 190, 255), (255, 255, 255)], 30, 110, .25, .9, (.08, .22)), 28) * .9)
    def chuva(d):
        for _ in range(int(W * H / 900)):
            x, y, l = rng.uniform(-200, W), rng.uniform(-100, H), rng.uniform(40, 140)
            a = int(rng.uniform(40, 140)); d.line((x, y, x + l * .28, y + l), fill=(a, a + 10, a + 25), width=int(rng.choice([1, 1, 2])))
    img = tela(img, camada(chuva, .6))
    def gotas(d):
        for _ in range(int(W * H / 9000)):
            x, y, r = rng.uniform(0, W), rng.uniform(H * .2, H), rng.uniform(4, 16)
            d.ellipse((x - r, y - r * 1.15, x + r, y + r * 1.15), outline=(120, 160, 210), width=2)
            d.ellipse((x - r * .45, y - r * .7, x - r * .05, y - r * .3), fill=(230, 240, 255))
    img = tela(img, camada(gotas, .4) * .8)
    img = tela(img, camada(lambda d: d.ellipse((W * .55, -H * .25, W * 1.3, H * .2), fill=(70, 110, 190)), 160) * .6)   # clarão
elif TEMA == "festas":
    img = grad([(0, (10, 14, 46)), (.6, (30, 18, 70)), (1, (8, 12, 38))])
    quente = [(255, 196, 70), (255, 150, 60), (255, 230, 170), (120, 170, 255), (255, 120, 170)]
    img = tela(img, camada(bokeh(40, quente, 40, 130, .3, .95, (.18, .45)), 22))
    img = tela(img, camada(bokeh(60, quente, 10, 30, .35, .95, (.3, .7)), 6))
    luzes = [(255, 210, 90), (255, 140, 60), (120, 190, 255), (255, 110, 160), (140, 255, 170)]
    v = camada(varal(H * .47, H * .035, luzes, 18, W / 110)); img = tela(img, v + camada(lambda d: None) ); img = tela(img, np.asarray(Image.fromarray((v * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(np.float32) / 255 * 1.6)
    img = tela(img, camada(estrelas(40, (255, 230, 160), .4, .95), .8))
elif TEMA == "urgente":
    img = grad([(0, (6, 12, 28)), (.65, (14, 22, 44)), (1, (4, 8, 18))])
    vx, vy = W * .5, H * .52
    def rastros(d):
        for i in range(34):
            lado = rng.choice([-1, 1]); y0 = H * rng.uniform(.6, 1.15); x0 = vx + lado * W * rng.uniform(.3, 1.1)
            cor = [(255, 70, 60), (255, 190, 60), (255, 245, 220), (90, 160, 255)][rng.integers(4)]
            pts = [(x0 + (vx - x0) * t + lado * 40 * math.sin(t * 3), y0 + (vy - y0) * t) for t in np.linspace(0, .97, 40)]
            d.line(pts, fill=cor, width=int(rng.uniform(3, 9)))
    r = camada(rastros); img = tela(img, r); img = tela(img, np.asarray(Image.fromarray((r * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(18))).astype(np.float32) / 255 * 1.4)
    img = tela(img, camada(lambda d: d.ellipse((vx - 260, vy - 120, vx + 260, vy + 120), fill=(255, 170, 70)), 90) * .55)
elif TEMA == "natal":
    img = grad([(0, (6, 26, 24)), (.55, (10, 40, 34)), (1, (5, 18, 18))])
    cores = [(230, 50, 50), (255, 200, 80), (60, 200, 110), (255, 240, 210)]
    img = tela(img, camada(bokeh(46, cores, 40, 140, .3, .95, (.18, .45)), 24))
    img = tela(img, camada(bokeh(70, cores, 8, 26, .32, .95, (.35, .75)), 5))
    def neve(d):
        for _ in range(int(W * H / 4500)):
            x, y, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(1.5, 5)
            d.ellipse((x - r, y - r, x + r, y + r), fill=(235, 240, 255))
    img = tela(img, camada(neve, 1.2) * .7)
    img = tela(img, camada(estrelas(36, (255, 225, 150), .35, .95), .8))
elif TEMA == "sextou":
    img = grad([(0, (8, 18, 52)), (.42, (40, 40, 110)), (.62, (230, 110, 70)), (.72, (255, 180, 80)), (.80, (120, 50, 70)), (1, (12, 12, 32))])
    img = tela(img, camada(lambda d: d.ellipse((W * .5 - W * .2, H * .6, W * .5 + W * .2, H * .6 + W * .4), fill=(255, 220, 140)), 40))
    def raios(d):
        cx, cy = W * .5, H * .7
        for k in range(28):
            a = -math.pi + k * math.pi / 27; l = W * 1.4
            d.polygon([(cx, cy), (cx + l * math.cos(a - .025), cy + l * math.sin(a - .025)), (cx + l * math.cos(a + .025), cy + l * math.sin(a + .025))], fill=(90, 60, 40))
    img = tela(img, camada(raios, 18) * .7)
    img = tela(img, camada(bokeh(26, [(255, 200, 120), (255, 150, 100)], 20, 70, .5, .9, (.15, .35)), 16))
elif TEMA == "lojas":
    img = grad([(0, (6, 16, 40)), (.6, (12, 32, 70)), (1, (6, 14, 34))])
    def ruas(d):
        for k in range(-30, 40):
            off = k * 90 + rng.uniform(-20, 20)
            d.line((off, 0, off + H * .35, H), fill=(40, 70, 120), width=int(rng.choice([2, 2, 5])))
            d.line((0, off + 600, W, off + 600 - W * .5), fill=(40, 70, 120), width=int(rng.choice([2, 2, 4])))
    img = tela(img, camada(ruas, .7) * .9)
    def pinos(d):
        for (px, py) in [(.08, .40), (.92, .44), (.07, .62), (.93, .67), (.09, .86), (.91, .89)]:
            x, y = W * px, H * py
            d.ellipse((x - 26, y - 26, x + 26, y + 26), fill=(255, 193, 7)); d.polygon([(x - 18, y + 14), (x + 18, y + 14), (x, y + 50)], fill=(255, 193, 7))
            d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=(7, 22, 52))
    p = camada(pinos); img = np.maximum(img, p); img = tela(img, np.asarray(Image.fromarray((p * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(26))).astype(np.float32) / 255 * .9)
elif TEMA == "energia":
    img = grad([(0, (8, 22, 54)), (.6, (18, 44, 90)), (1, (8, 18, 44))])
    def feixes(d):
        for k in range(6):
            x = W * (-.1 + k * .22); w = W * rng.uniform(.06, .12)
            d.polygon([(x, 0), (x + w, 0), (x + w + W * .55, H), (x + W * .55, H)], fill=(255, 170, 60))
    img = tela(img, camada(feixes, 40) * .38)
    img = tela(img, camada(lambda d: d.ellipse((-W * .4, -H * .25, W * .6, H * .25), fill=(255, 220, 150)), 140) * .55)
    img = tela(img, camada(bokeh(90, [(255, 235, 190)], 2, 6, .1, .95, (.4, .9)), 1.2))   # poeira na luz
img = vinheta(np.clip(img, 0, 1))
Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(OUT, optimize=True); print("ok", OUT)
