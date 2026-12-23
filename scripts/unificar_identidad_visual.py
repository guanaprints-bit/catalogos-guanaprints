#!/usr/bin/env python3
"""Aplica la identidad visual y el menú móvil a las entradas de catálogo."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["index.html","relojes/index.html","bodas/index.html","15-anos/index.html","invitaciones/index.html","bar-y-restaurante/index.html","religiosos/index.html","navidad/index.html","navidad/esferas/index.html","navidad/renos-personalizados/index.html","buscar/index.html","relojes-con-foto/index.html","relojes-con-logo/index.html","invitaciones/aniversarios/index.html","invitaciones/primera-comunion/index.html","invitaciones/baby-shower/index.html","invitaciones/cumpleanos/index.html","relojes/barberia/index.html","relojes/peliculas/index.html","relojes/el-salvador/index.html","relojes/musica/index.html","relojes/colegios/index.html","relojes/deportes/index.html","relojes/religiosos/index.html","relojes/universidades/index.html","relojes/para-tu-bar/index.html"]
LEGACY = set(["bar-y-restaurante/index.html","religiosos/index.html","navidad/index.html","navidad/esferas/index.html","navidad/renos-personalizados/index.html"])
FONT = "<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap\">"
STYLE = "<link rel=\"stylesheet\" href=\"/assets/identidad-visual.css?v=20261223-1\">"
MOBILE = "<link rel=\"stylesheet\" href=\"/assets/navegacion-movil.css?v=20261223\">"
LINKS = [["/","Inicio"],["/buscar/","Buscar diseños"],["/relojes/","Relojes"],["/relojes-con-foto/","Relojes con foto"],["/relojes-con-logo/","Relojes con logo"],["/bodas/","Bodas"],["/15-anos/","15 años"],["/invitaciones/","Otras invitaciones"],["/bar-y-restaurante/","Bar y restaurante"],["/religiosos/","Religiosos"],["/navidad/","Navidad"],["/navidad/esferas/","Esferas"],["/navidad/renos-personalizados/","Renos"],["https://wa.me/50372892625","WhatsApp"]]

def transform(s, page):
    current = "/" + page.removesuffix("index.html")
    classes = ["gp-visual"] + (["gp-visual-home"] if page == "index.html" else ["gp-visual-legacy"] if page in LEGACY else [])
    def body(match):
        values = list(dict.fromkeys((match[1] or "").split() + classes))
        return '<body class="' + " ".join(values) + '">'
    s = re.sub(r'<body(?: class="([^"]*)")?>', body, s, count=1)
    anchors = "".join('<a href="' + url + '"' + (' aria-current="page"' if url == current else '') + '>' + label + '</a>' for url, label in LINKS)
    if page == "index.html" or 'class="gp-mobile-menu"' in s:
        classname = "mobile-menu-links" if page == "index.html" else "gp-mobile-links"
        s, n = re.subn(r'(<div class="' + classname + r'" role="navigation" aria-label="Navegación móvil">)[\s\S]*?</div>', lambda m: m[1] + anchors + "</div>", s, count=1)
        if n != 1:
            raise ValueError("Menú no encontrado: " + page)
    else:
        menu = '<details class="gp-mobile-menu"><summary>Menú</summary><div class="gp-mobile-links" role="navigation" aria-label="Navegación móvil">' + anchors + '</div></details>'
        if '</nav></div></header>' not in s:
            raise ValueError("Encabezado no reconocido: " + page)
        s = s.replace('class="site-header"', 'class="site-header gp-nav-mobile"', 1).replace('</nav></div></header>', '</nav>' + menu + '</div></header>', 1)
    match = re.search(r'<link\b[^>]*href="[^"]*catalogo-mobile\.css[^"]*"[^>]*>', s)
    if not match:
        raise ValueError("Falta CSS móvil: " + page)
    s = re.sub(r'<link\b[^>]*href="[^"]*identidad-visual\.css[^"]*"[^>]*>', '', s)
    s = s.replace(match[0], '', 1)
    extra = (FONT if "fonts.googleapis.com/css2?family=Fraunces" not in s else "") + (MOBILE if page != "index.html" and "/assets/navegacion-movil.css" not in s else "")
    return s.replace("</head>", extra + STYLE + match[0] + "</head>", 1)

if __name__ == "__main__":
    for page in PAGES:
        path = ROOT / page
        source = path.read_text(encoding="utf-8")
        result = transform(source, page)
        if result != transform(result, page):
            raise ValueError("Transformación no idempotente: " + page)
        if source != result:
            path.write_text(result, encoding="utf-8")
    print(f"Identidad visual: {len(PAGES)} páginas")
