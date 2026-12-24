"""Añade la medición propia a las páginas navegables, sin activar etiquetas externas."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
TAG='<script defer src="/assets/medicion.js?v=20261223"></script>'
for path in ROOT.rglob('*.html'):
    if 'bodas-optimizado' in path.parts:
        continue
    s=path.read_text(encoding='utf-8')
    if not '</head>' in s or re.search(r'<meta[^>]*http-equiv=["\']refresh',s,re.I):
        continue
    s=re.sub(r'(?:https://guanaprints\.com)?/assets/(wa-producto|guardados)\.js\?v=[^"]+',lambda m:'/assets/'+m[1]+'.js?v=20261223-medicion',s)
    if '/assets/medicion.js' not in s:
        s=s.replace('</head>',TAG+'</head>',1)
    path.write_text(s,encoding='utf-8')
