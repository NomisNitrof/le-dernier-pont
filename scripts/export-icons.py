"""Export technique des illustrations originales, sans retouche de leur contenu."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "assets" / "icons"
with Image.open(ROOT / "icon-master.png") as source:
    source = source.convert("RGB")
    assert source.width == source.height, "L'icône source doit être carrée"
    for size in (32, 64, 180, 192, 512, 1024):
        source.resize((size, size), Image.Resampling.LANCZOS).save(ROOT / f"icon-{size}.png", optimize=True)
    source.save(ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
with Image.open(ROOT / "maskable-master.png") as source:
    source.convert("RGB").resize((512, 512), Image.Resampling.LANCZOS).save(ROOT / "maskable-512.png", optimize=True)
print("Icônes PNG 32/64/180/192/512/1024, favicon et variante maskable exportées.")
