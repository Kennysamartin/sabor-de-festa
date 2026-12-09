---
name: remover-fundo
description: Remover fundo branco/claro de imagens (logo, selos, fotos de produto em fundo branco) e gerar PNG transparente recortado para o site Sabor de Festa.
---

# Remover fundo de imagem

Script: `scripts/remover_fundo.py` (precisa de `pillow`, `numpy`, `scipy`, já instalados).

```
python scripts/remover_fundo.py <entrada> public/<saida>.png
```

Como funciona: marca como fundo os pixels claros e pouco saturados **conectados à borda da imagem**, preenche os buracos do objeto (assim o creme de dentro da logo fica), mantém só o maior objeto, suaviza a borda e recorta num quadrado com margem.

Limitações:
- Só funciona quando o objeto tem um contorno que o separa do fundo claro (como a borda dourada da logo).
- Se o objeto encostar na borda da imagem ou tiver contorno muito claro, ajuste os limiares `mn > 225` e `(mx - mn) < 22` no script.

Sempre confira o resultado compondo sobre um fundo colorido (ex.: verde) e olhando a imagem antes de usar no site.
