"""Empaqueta los recursos locales y un corte en un HTML de uso interno."""
from pathlib import Path
import argparse
import base64
import json
import re
from hashlib import sha256

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("corte", type=Path, help="Ruta al corte privado JSON")
parser.add_argument("destino", type=Path, help="Ruta al HTML fuera del repositorio")
args = parser.parse_args()
if args.destino.resolve().is_relative_to(root) or args.destino.suffix.lower() != ".html":
    parser.error("Selecciona un destino .html fuera del repositorio.")
if args.destino.exists():
    parser.error("El destino ya existe. Usa otro nombre para conservar el archivo anterior.")


def inline_image(name, mime):
    payload = base64.b64encode((root / name).read_bytes()).decode("ascii")
    return f"data:{mime};base64,{payload}"


snapshot = json.loads(args.corte.read_text(encoding="utf-8"))
if snapshot.get("version") != 1:
    parser.error("El corte debe usar el formato de Q Echegaray v1.")
payload = json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
html = (root / "index.html").read_text(encoding="utf-8")
css = (root / "q.css").read_text(encoding="utf-8")
script = (root / "app.js").read_text(encoding="utf-8")
logo = inline_image("q.svg", "image/svg+xml")
script = script.replace("q.svg", logo)
digest = base64.b64encode(sha256(script.encode("utf-8")).digest()).decode()
html = html.replace("script-src 'self'", f"script-src 'sha256-{digest}'")
html = html.replace("q.svg", logo).replace("icon.png", inline_image("icon.png", "image/png"))
html = html.replace('<link rel="stylesheet" href="q.css" />', f"<style>{css}</style>")
html = re.sub(r'(<script type="application/json" id="snapshot">)\s*null\s*</script>',
              lambda m: m[1] + payload + "</script>", html)
html = html.replace('<script src="app.js"></script>', f"<script>{script}</script>")
args.destino.write_text(html, encoding="utf-8")
