"""Reaplica el menú móvil nativo de las entradas principales después de regenerar."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
PAGES=["index.html","relojes/index.html","relojes-con-foto/index.html","bodas/index.html","15-anos/index.html","invitaciones/index.html","bar-y-restaurante/index.html","religiosos/index.html","navidad/index.html","navidad/esferas/index.html","navidad/renos-personalizados/index.html","buscar/index.html"]
LINKS=[("/", "Inicio"),("/buscar/","Buscar diseños"),("/relojes/","Relojes"),("/relojes-con-foto/","Relojes con foto"),("/bodas/","Bodas"),("/15-anos/","15 años"),("/invitaciones/","Otras invitaciones"),("/bar-y-restaurante/","Bar y restaurante"),("/religiosos/","Religiosos"),("/navidad/","Navidad"),("/navidad/esferas/","Esferas"),("/navidad/renos-personalizados/","Renos"),("https://wa.me/50372892625","WhatsApp")]
for page in PAGES:
    path=ROOT/page
    s=path.read_text(encoding='utf-8')
    url='/' + page.removesuffix('index.html')
    links=''.join('<a href="'+href+'"'+(' aria-current="page"' if href==url else '')+'>'+label+'</a>' for href,label in LINKS)
    if page=='index.html':
        s,count=re.subn(r'(<div class="mobile-menu-links" role="navigation" aria-label="Navegación móvil">)[\s\S]*?</div>',lambda m:m[1]+links+'</div>',s,count=1)
        if not count: raise SystemExit('Revisar menú de portada')
    elif 'class="gp-mobile-menu"' not in s:
        menu='<details class="gp-mobile-menu"><summary>Menú</summary><div class="gp-mobile-links" role="navigation" aria-label="Navegación móvil">'+links+'</div></details>'
        def header(m):
            value=m[0]
            if 'class="topbar"' in value:
                return value.replace('</nav></div></header>','</nav>'+menu+'</div></header>').replace('class="site-header"','class="site-header gp-nav-mobile"')
            return value.replace('<header>','<header class="gp-nav-mobile">').replace('</nav></header>',menu+'</nav></header>')
        s=re.sub(r'<header\b[^>]*>[\s\S]*?</header>',header,s,count=1)
        if 'class="gp-mobile-menu"' not in s: raise SystemExit('Revisar encabezado: '+page)
        if '/assets/navegacion-movil.css' not in s:
            s=s.replace('</head>','<link rel="stylesheet" href="/assets/navegacion-movil.css?v=20261223"></head>')
    # La regla móvil compartida debe conservar la última posición.
    mobile=re.findall(r'<link\b[^>]*href="[^"]*catalogo-mobile\.css[^"]*"[^>]*>',s)
    for tag in mobile: s=s.replace(tag,'')
    s=s.replace('</head>',(mobile[0] if mobile else '<link rel="stylesheet" href="/assets/catalogo-mobile.css">')+'</head>')
    path.write_text(s,encoding='utf-8')
