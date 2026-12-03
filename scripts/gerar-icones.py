"""Gera os ícones do app (logo 🔥 do IgnisMind) renderizando HTML no Edge."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)

GRAD = "linear-gradient(135deg,#4f46e5,#7c3aed)"

def html(size, radius, emoji_ratio):
    return f"""<html><body style="margin:0;background:transparent">
<div style="width:{size}px;height:{size}px;border-radius:{radius}px;background:{GRAD};
display:grid;place-items:center;font-size:{int(size*emoji_ratio)}px;
font-family:'Segoe UI Emoji','Noto Color Emoji','Apple Color Emoji',sans-serif">🔥</div></body></html>"""

ICONES = [
    ("icon-192.png", 192, 42, 0.62),
    ("icon-512.png", 512, 112, 0.62),
    ("icon-maskable-512.png", 512, 0, 0.46),  # sem cantos: o sistema recorta
    ("apple-touch-icon.png", 180, 0, 0.6),
    ("logo-1024.png", 1024, 224, 0.62),
]

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge")
    for nome, size, radius, ratio in ICONES:
        pg = b.new_page(viewport={"width": size, "height": size})
        pg.set_content(html(size, radius, ratio))
        pg.locator("div").screenshot(path=str(out / nome), omit_background=True)
        pg.close()
        print("ok", nome)
    b.close()

(out / "favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>'
    '<rect width="64" height="64" rx="14" fill="url(#g)"/>'
    '<text x="32" y="44" font-size="38" text-anchor="middle">🔥</text></svg>',
    encoding="utf-8",
)
print("ok favicon.svg")
