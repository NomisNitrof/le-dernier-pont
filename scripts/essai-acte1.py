"""Prépare l'essai de la nouvelle esthétique (acte 1, habillage Noël) dans un dossier : la page devient index.html.
Usage : python scripts/essai-acte1.py <dossier de sortie>"""
import re, shutil, sys
from pathlib import Path
root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
s = (root / 'aventure.html').read_text(encoding='utf-8')
s = s.replace("<title>La Nuit des sapins, l'aventure</title>", '<title>La Nuit des sapins, nouvel acte 1</title>')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Essai jouable de la nouvelle esthétique de La Nuit des sapins : personnages adultes, route et bordures illustrées, sur les quatre parcours du premier acte.">', s)
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', s)
files = set(re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css))"', s)) | {'assets/' + n for n in ('winter-village.png', 'route-panoramas.png', 'adventure-map.png', 'survivors-infected.png', 'nightfall.png')}
files |= {p.relative_to(root).as_posix() for d in ('assets/noel', 'assets/acte1') for p in (root / d).glob('*.*')}
for f in sorted(files):
    (out / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(root / f, out / f)
(out / 'index.html').write_text(s, encoding='utf-8')
print('\n'.join(['index.html'] + sorted(files)))
