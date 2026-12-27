"""Prépare l'essai du troisième acte dans un dossier : la page devient index.html et s'ouvre directement sur le tronçon.
Usage : python scripts/essai-acte3.py <dossier de sortie>"""
import re, shutil, sys
from pathlib import Path
root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
s = (root / 'aventure.html').read_text(encoding='utf-8')
s = s.replace("<title>La Nuit des sapins, l'aventure</title>", '<title>Le monde écroulé, tronçon 1</title>')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Essai jouable du premier tronçon du troisième acte de La Nuit des sapins : une course de tir en couloir où le sol s’écroule derrière une troupe de lutins, sur une rue de verglas, avec un allié qui apprend à lancer une cognée.">', s)
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', s)
s = s.replace('<script src="diag.js"></script>', '<script>window.ACTE3_DIRECT = true;</script>\n<script src="diag.js"></script>')
files = set(re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css))"', s)) | {'assets/elves-firs.png', 'assets/winter-village.png', 'assets/route-panoramas.png', 'assets/adventure-map.png'}
for f in sorted(files):
    (out / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(root / f, out / f)
(out / 'index.html').write_text(s, encoding='utf-8')
print('\n'.join(['index.html'] + sorted(files)))
