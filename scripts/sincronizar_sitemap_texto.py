#!/usr/bin/env python3
"""Sincroniza sitemap.txt desde sitemap.xml sin tocar imágenes ni canonical."""
from pathlib import Path
import argparse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}

def sitemap_text(root):
    entries = ET.parse(root / "sitemap.xml").findall("s:url/s:loc", NS)
    urls = [e.text for e in entries]
    if not urls or any(not u or not u.startswith("https://guanaprints.com/") for u in urls):
        raise ValueError("Sitemap vacío o con rutas no canónicas")
    if len(set(urls)) != len(urls):
        raise ValueError("Hay URLs duplicadas en sitemap.xml")
    return "\n".join(sorted(urls)) + "\n"

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verificar sin escribir")
    args = parser.parse_args()
    expected = sitemap_text(ROOT)
    target = ROOT / "sitemap.txt"
    if args.check:
        if not target.exists() or target.read_text(encoding="utf-8") != expected:
            raise SystemExit("sitemap.txt no coincide con sitemap.xml")
    else:
        target.write_text(expected, encoding="utf-8")
    print(f"Mapas sincronizados: {len(expected.splitlines())} URLs")

if __name__ == "__main__":
    main()
