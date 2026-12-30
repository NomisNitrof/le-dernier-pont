"""Prépare l'essai de la nouvelle esthétique (acte 1, habillage Noël) dans un dossier : la page devient index.html.
Usage : python scripts/essai-acte1.py <dossier de sortie> [acte2]
Avec « acte2 », la partie commence avec les quatre nouveaux mondes ouverts et une troupe à leur mesure."""
import re, shutil, sys
from pathlib import Path
root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
s = (root / 'aventure.html').read_text(encoding='utf-8')
s = s.replace("<title>La Nuit des sapins, l'aventure</title>", '<title>La Nuit des sapins, nouvel acte 1</title>')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Essai jouable de la nouvelle esthétique de La Nuit des sapins : personnages adultes, route et bordures illustrées, sur les quatre parcours du premier acte.">', s)
if sys.argv[2:] == ['acte2']:
    s = s.replace('nouvel acte 1</title>', 'nouvel acte 2</title>').replace('sur les quatre parcours du premier acte.', 'et les douze routes, monstres et obstacles repeints du deuxième acte, ouverts dès le départ.')
    a = "  if (saved && saved.v === 1"
    assert s.count(a) == 1
    s = s.replace(a, """  if (!local) {   // essai de l'acte 2 : premier acte terminé, troupe équipée
    for (const r of ROUTES) if (!r.world) SAVE.stage[r.id] = STAGES;
    for (const k in SAVE.keys) SAVE.keys[k] = 2; for (const k in SAVE.gear) SAVE.gear[k] = 6; for (const k in SAVE.res) SAVE.res[k] = 400;
    for (const k in SAVE.weapons) SAVE.weapons[k] = 1; for (const k in SAVE.use) SAVE.use[k] = MAST[k].base * 10; SAVE.lvl = 14; SAVE.w2 = 1; addEventListener('load', () => { selWorld = 'foret'; selRoute = 'foret1'; renderMeta(); });
  }
""" + a)
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', '', s)
files = set(re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css))"', s)) | {'assets/' + n for n in ('winter-village.png', 'route-panoramas.png', 'adventure-map.png', 'survivors-infected.png', 'nightfall.png')}
files |= {p.relative_to(root).as_posix() for d in ('assets/noel', 'assets/acte1', 'assets/acte2') for p in (root / d).glob('*.*')}
for f in sorted(files):
    (out / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(root / f, out / f)
(out / 'index.html').write_text(s, encoding='utf-8')
print('\n'.join(['index.html'] + sorted(files)))
