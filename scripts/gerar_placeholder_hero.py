"""Gera public/img/hero.webp: ilustração provisória de um bolo gelado de coco
embrulhado no papel alumínio, visto de cima. Substitua pela foto real depois
(mesmo nome de arquivo, formato quadrado).

Uso: python scripts/gerar_placeholder_hero.py public/img/hero.webp
"""
import random
import sys

from PIL import Image, ImageDraw, ImageFilter

random.seed(7)
S = 1800  # desenha grande e reduz no fim (bordas mais suaves)
img = Image.new("RGB", (S, S))
d = ImageDraw.Draw(img)

# fundo: rosa-claro para creme, como uma toalha de festa
for y in range(S):
    t = y / S
    c = tuple(int(a + (b - a) * t) for a, b in zip((251, 227, 223), (253, 246, 236)))
    d.line([(0, y), (S, y)], fill=c)

# confetes nas cores da logo
cores = [(233, 104, 119), (162, 211, 215), (215, 173, 109), (252, 217, 213)]
for _ in range(140):
    x, y = random.randrange(S), random.randrange(S)
    r = random.randrange(8, 20)
    d.ellipse([x - r, y - r, x + r, y + r], fill=random.choice(cores))

# sombra da embalagem
sombra = Image.new("L", (S, S), 0)
ImageDraw.Draw(sombra).rounded_rectangle([430, 500, 1430, 1480], 80, fill=120)
sombra = sombra.filter(ImageFilter.GaussianBlur(50))
img.paste((150, 100, 80), (0, 0), sombra)

# papel alumínio: base prateada com vincos claros e escuros
foil = Image.new("RGB", (S, S), (196, 200, 206))
fd = ImageDraw.Draw(foil)
for _ in range(900):
    x, y = random.randrange(300, 1500), random.randrange(300, 1500)
    pts = [(x + random.randint(-90, 90), y + random.randint(-90, 90)) for _ in range(3)]
    v = random.randint(165, 245)
    fd.polygon(pts, fill=(v, v + 2 if v < 250 else v, min(255, v + 6)))
foil = foil.filter(ImageFilter.GaussianBlur(3))
mascara = Image.new("L", (S, S), 0)
md = ImageDraw.Draw(mascara)
# bordas amassadas
borda = []
cx0, cy0, cx1, cy1 = 380, 380, 1420, 1420
for i in range(60):
    t = i / 60
    borda.append((cx0 + (cx1 - cx0) * t, cy0 + random.randint(-25, 25)))
for i in range(60):
    t = i / 60
    borda.append((cx1 + random.randint(-25, 25), cy0 + (cy1 - cy0) * t))
for i in range(60):
    t = i / 60
    borda.append((cx1 - (cx1 - cx0) * t, cy1 + random.randint(-25, 25)))
for i in range(60):
    t = i / 60
    borda.append((cx0 + random.randint(-25, 25), cy1 - (cy1 - cy0) * t))
md.polygon(borda, fill=255)
img.paste(foil, (0, 0), mascara)

# bolo: topo cremoso com coco ralado
bolo = [560, 560, 1240, 1240]
d.rounded_rectangle([bolo[0] - 14, bolo[1] - 14, bolo[2] + 14, bolo[3] + 14], 40, fill=(150, 154, 160))
d.rounded_rectangle(bolo, 34, fill=(250, 244, 226))
for _ in range(1400):
    x = random.randint(bolo[0] + 20, bolo[2] - 20)
    y = random.randint(bolo[1] + 20, bolo[3] - 20)
    ang = random.uniform(-1, 1)
    comp = random.randint(10, 26)
    tom = random.choice([(255, 255, 255), (247, 240, 222), (238, 228, 205)])
    d.line([(x, y), (x + comp, y + comp * ang)], fill=tom, width=random.randint(3, 6))

img = img.resize((900, 900), Image.LANCZOS)
img.save(sys.argv[1], "WEBP", quality=84)
print("salvo", sys.argv[1])
