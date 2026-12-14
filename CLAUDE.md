@AGENTS.md

## Dossiers pays : règles permanentes

- **Pas de grands blancs.** Aucune page d'un dossier ou d'un résumé ne laisse plus d'un quart de sa hauteur en blanc (la couverture exceptée). S'il y a trop de blanc, on le comble avec des photos : villes, paysages, oasis, cultures du pays, pour que ses habitants en soient fiers. On ne modifie pas le texte pour cela.
- Photos libres de droits uniquement (CC BY, CC BY-SA, CC0, domaine public, ou documents de Green Solutions), avec l'auteur et la licence sous chaque photo et une ligne dans l'annexe des crédits.
- Vérifier chaque PDF avant de le publier : `python3 scripts/dossiers/blancs.py public/documents/countries/dossiers/<pays>-*.pdf public/documents/countries/resumes/<pays>-*.pdf` doit répondre « aucune page trop blanche » partout.
- Toujours remettre aussi les fichiers Word (.docx) des dossiers et des résumés à l'utilisateur.
