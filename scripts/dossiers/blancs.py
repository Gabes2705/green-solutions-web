"""Signale les pages d'un dossier PDF qui laissent trop de blanc.

Règle de la maison : pas plus d'un quart de page blanc. S'il y a trop de blanc,
on comble avec des photos (villes, paysages, cultures du pays), sans toucher au texte.

Usage: python blancs.py <fichier.pdf> [...] [--seuil 0.25]
Code de sortie 1 si une page (hors couverture) dépasse le seuil.
"""

import sys

import numpy as np
import pymupdf

CM = 28.3465
MARGE_HAUT = 1.8 * CM


def blanc_par_page(chemin):
    doc = pymupdf.open(chemin)
    res = []
    for page in doc:
        h = page.rect.height
        pied = h - 1.8 * CM
        # Le pied de page « Green Solutions · ... » marque le bas de la zone de texte.
        ys = [b[1] for b in page.get_text("blocks") if "Green Solutions ·" in b[4] and b[1] > h * 0.85]
        if ys:
            pied = min(pied, max(ys))
        pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=pymupdf.Rect(0, MARGE_HAUT, page.rect.width, pied - 2))
        a = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.h, pix.w, pix.n)[:, :, :3]
        lignes = np.where((a.min(axis=2) < 240).any(axis=1))[0]
        bas = MARGE_HAUT + (lignes[-1] + 1) / 2 if len(lignes) else MARGE_HAUT
        res.append((pied - bas) / (pied - MARGE_HAUT))
    return res


if __name__ == "__main__":
    args = sys.argv[1:]
    seuil = 0.25
    if "--seuil" in args:
        i = args.index("--seuil")
        seuil = float(args[i + 1])
        del args[i:i + 2]
    mauvais = False
    for f in args:
        pages = blanc_par_page(f)
        trop = [(i + 1, round(b * 100)) for i, b in enumerate(pages) if i > 0 and b > seuil]
        mauvais |= bool(trop)
        print(f"{f}: {len(pages)} pages, " + (", ".join(f"p.{p} {b} % blanc" for p, b in trop) if trop else "aucune page trop blanche"))
    sys.exit(1 if mauvais else 0)
