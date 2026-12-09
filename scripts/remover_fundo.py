"""Remove o fundo branco da logo, mantendo apenas o selo circular.

Uso: python scripts/remover_fundo.py <entrada.jpg> <saida.png>
"""
import sys

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

src, dst = sys.argv[1], sys.argv[2]
img = Image.open(src).convert("RGB")
rgb = np.asarray(img).astype(np.int16)

# Pixels "quase brancos": claros e pouco saturados (fundo e creme interno).
mx, mn = rgb.max(axis=2), rgb.min(axis=2)
claro = (mn > 225) & ((mx - mn) < 22)

# Fundo = região clara conectada às bordas da imagem (a borda dourada isola o interior).
rotulos, _ = ndimage.label(claro)
bordas = np.unique(np.concatenate([rotulos[0], rotulos[-1], rotulos[:, 0], rotulos[:, -1]]))
bordas = bordas[bordas != 0]
fundo = np.isin(rotulos, bordas)

# Logo = tudo que não é fundo, com buracos preenchidos; mantém só o maior componente.
logo = ndimage.binary_fill_holes(~fundo)
lab, n = ndimage.label(logo)
if n > 1:
    tamanhos = ndimage.sum(logo, lab, range(1, n + 1))
    logo = lab == (np.argmax(tamanhos) + 1)

# Borda suave (anti-aliasing) para não ficar serrilhado.
alpha = Image.fromarray((logo * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
out = img.convert("RGBA")
out.putalpha(alpha)

# Recorta ao redor do selo com uma pequena margem e deixa quadrado.
x0, y0, x1, y1 = Image.fromarray((logo * 255).astype(np.uint8)).getbbox()
m = 6
lado = max(x1 - x0, y1 - y0) + 2 * m
cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
quadro = Image.new("RGBA", (lado, lado), (0, 0, 0, 0))
recorte = out.crop((cx - lado // 2, cy - lado // 2, cx - lado // 2 + lado, cy - lado // 2 + lado))
quadro.alpha_composite(recorte)
quadro.save(dst, optimize=True)
print(f"salvo {dst} ({lado}x{lado})")
