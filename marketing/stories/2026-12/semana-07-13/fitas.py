# Fitas brilhantes (cetim/tinta) feitas por código, com dobra e brilho — fundo das peças da semana 07–13/12/2026.
# Uso: python3 -I fitas.py <W> <H> <saida.png> <semente> <faixa_y0> <faixa_y1>
import sys, numpy as np
from PIL import Image
W, H, OUT, SEED = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], int(sys.argv[4])
Y0, Y1 = float(sys.argv[5]), float(sys.argv[6])           # faixa vertical (0–1) onde as fitas passam
rng = np.random.default_rng(SEED); S = 2
w, h = W * S, H * S
y, x = np.mgrid[0:h, 0:w].astype(np.float32)
rgb = np.zeros((h, w, 3), np.float32); al = np.zeros((h, w), np.float32)
CORES = [(255, 193, 7), (13, 71, 161), (255, 224, 130), (25, 118, 210), (255, 255, 255), (255, 160, 0)]
n = 6
for i in range(n):
    c = np.array(CORES[i % len(CORES)], np.float32) / 255
    yc0 = h * (Y0 + (Y1 - Y0) * (i + .5) / n) + rng.uniform(-.04, .04) * h
    slope = rng.uniform(-.16, -.05)
    lam = w * rng.uniform(.55, 1.1); ph = rng.uniform(0, 6.28); A = h * rng.uniform(.018, .04)
    yc = yc0 + slope * (x - w / 2) + A * np.sin(2 * np.pi * x / lam + ph)
    lam2 = w * rng.uniform(.7, 1.4); ph2 = rng.uniform(0, 6.28)
    th = 2 * np.pi * x / lam2 + ph2
    wd = w * rng.uniform(.018, .04) * (.25 + .75 * np.abs(np.cos(th)))
    v = (y - yc) / wd
    dentro = np.clip((1 - np.abs(v)) * wd / 1.5, 0, 1)
    frente = np.cos(th) > 0
    luz = .45 + .55 * np.abs(np.cos(th))
    brilho = np.exp(-((v - .35 * np.sin(th)) / .18) ** 2) * (.55 + .45 * np.abs(np.sin(th)))
    borda = np.exp(-((np.abs(v) - .92) / .08) ** 2) * .25
    col = c[None, None, :] * (luz * np.where(frente, 1, .72))[..., None] + (brilho * .75 + borda)[..., None]
    a = dentro * (.92 if i % 2 else 1)
    rgb = rgb * (1 - a[..., None]) + np.clip(col, 0, 1) * a[..., None]; al = al + a * (1 - al)
def red(z): return z.reshape(H, S, W, S, *z.shape[2:]).mean(axis=(1, 3))
rgb, al = red(rgb), red(al)
out = np.dstack([np.clip(rgb / np.maximum(al, 1e-6)[..., None], 0, 1) * 255, al * 255]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(OUT, optimize=True); print("ok", OUT)
