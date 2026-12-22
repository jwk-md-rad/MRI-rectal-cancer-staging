#!/usr/bin/env python3
"""Bouwt index.html (één zelfstandig bestand) uit src/. Gebruik: python3 build.py"""
import base64, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
MIME = {".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2"}


def data_uri(path):
    return f"data:{MIME[path.suffix]};base64,{base64.b64encode(path.read_bytes()).decode()}"


def font(family, file, weight):
    uri = data_uri(SRC / "fonts" / file)
    return f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;src:url({uri}) format("woff2")}}'


data = (SRC / "data.js").read_text(encoding="utf-8")
images = {p.stem: p for p in sorted((SRC / "img").iterdir())}

# Elk beeld dat een stap gebruikt moet een bestand en een onderschrift hebben, en omgekeerd.
block = data.split("const FIGS={", 1)[1].split("\n};", 1)[0]
captions = set(re.findall(r"^ (\w+):\[", block, re.M))
used = {i for m in re.findall(r"figs:\[([^\]]*)\]", data) for i in re.findall(r'"(\w+)"', m)} - {"refs"}
if not captions == used == set(images):
    raise SystemExit(f"Beelden kloppen niet: {sorted((captions | used | set(images)) - (captions & used & set(images)))}")

parts = {
    "FONTS": "\n".join([
        font("Atkinson Hyperlegible", "atkinson-hyperlegible-latin-400-normal.woff2", 400),
        font("Atkinson Hyperlegible", "atkinson-hyperlegible-latin-700-normal.woff2", 700),
        font("Sora Variable", "sora-latin-wght-normal.woff2", "100 800"),
    ]),
    "CSS": (SRC / "style.css").read_text(encoding="utf-8"),
    "DATA": data,
    "FIG": json.dumps({k: data_uri(p) for k, p in images.items()}),
    "APP": (SRC / "app.js").read_text(encoding="utf-8"),
}
html = re.sub(r"@@(\w+)@@", lambda m: parts[m[1]], (SRC / "template.html").read_text(encoding="utf-8"))
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html: {len(html.encode()) / 1e6:.1f} MB, {len(images)} beelden")
