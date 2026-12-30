"""Prépare l'essai du troisième acte dans un dossier : la page devient index.html et s'ouvre directement sur le tronçon.
Usage : python scripts/essai-acte3.py <dossier de sortie>"""
import re, shutil, sys
from pathlib import Path
root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
s = (root / 'aventure.html').read_text(encoding='utf-8')
s = s.replace("<title>La Nuit des sapins, l'aventure</title>", '<title>Le monde écroulé</title>')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Essai jouable du troisième acte de La Nuit des sapins : six tronçons de tir en couloir où le sol s’écroule derrière une troupe de lutins, avec un allié à choisir à chaque feu.">', s)
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', s)
s = s.replace('<script src="diag.js"></script>', '<script>window.ACTE3_DIRECT = true;</script>\n<script src="diag.js"></script>')
files = set(re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css))"', s)) | {'assets/elves-firs.png', 'assets/winter-village.png', 'assets/route-panoramas.png', 'assets/adventure-map.png'}
files |= {str(p.relative_to(root)) for d in ('assets/noel', 'assets/acte1', 'assets/acte2', 'assets/acte3') for p in (root / d).glob('*.*')}
# l'essai n'ouvre pas l'acte 2 : on n'emporte que les bordures et les sols repris par l'acte 3
ligne = (root / 'route-noel.js').read_text(encoding='utf-8').split('const ACTE3 = [')[1].split('];')[0]
mots = set(re.findall(r"'([a-z-]+)'", ligne)); mots |= {m + '-poteau' for m in mots}
files = {f for f in files if not (f.startswith('assets/acte2/') and Path(f).stem not in mots) and not re.search(r'heros-acte(1|2-[0-3])\.', f)}
for f in sorted(files):
    (out / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(root / f, out / f)
(out / 'index.html').write_text(s, encoding='utf-8')
print('\n'.join(['index.html'] + sorted(files)))
