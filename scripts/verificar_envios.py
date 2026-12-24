#!/usr/bin/env python3
"""Verifica la política de envío en las páginas activas y fuentes públicas."""
import json, re
from pathlib import Path
from urllib.parse import urlparse, unquote
ROOT = Path(__file__).resolve().parents[1]
bad = re.compile(r'\bgratis\b|\bgratuit[oa]s?\b', re.I)
explicit = re.compile(r'\$2\.50\s+de envío|env[ií]os?[^<.\n]{0,100}\$2\.50|envío nacional:\s*\$2\.50', re.I)
routes = {urlparse(s.strip()).path for s in (ROOT / 'sitemap.txt').read_text().splitlines() if s.strip()}
routes.add('/buscar/')
issues = []
for route in sorted(routes):
    rel = route.lstrip('/')
    path = ROOT / (rel+'index.html' if route.endswith('/') else rel+'.html')
    if not path.is_file():
        issues.append(f'{route}: falta archivo')
        continue
    html = path.read_text(encoding='utf-8')
    body = re.search(r'<body\b[\s\S]*</body>', html, re.I)
    if bad.search(unquote(html)):
        issues.append(f'{route}: texto de gratuidad')
    if not body or not explicit.search(body.group()):
        issues.append(f'{route}: falta aviso visible de envío adicional')
policy = json.loads((ROOT/'contenido/politicas-comerciales.json').read_text())
assert policy['envio_general']['tipo'] == 'costo_adicional' and policy['envio_general']['tarifa'] == 2.5
assert all(c['envio']['tipo'] == 'costo_adicional' and c['envio']['tarifa'] == 2.5 for c in policy['categorias'].values())
if issues:
    raise SystemExit('\n'.join(issues))
print(f'{len(routes)} páginas activas con tarifa de envío de $2.50 y sin promesas de gratuidad.')
