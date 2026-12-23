"""Regenera el índice desde las tarjetas activas. Ejecutar después de actualizar_catalogo.py."""
import json
import re
from pathlib import Path
from html import unescape
ROOT=Path(__file__).resolve().parents[1]
def attr(s,k):
    m=re.search(r'\b'+k+r'="([^"]*)"',s)
    return unescape(m[1]) if m else ''
def plain(s): return unescape(re.sub(r'<[^>]*>','',s).strip())
def cards(s): return re.findall(r'<article\b[\s\S]*?</article>',s)
def parse(s,kind=''):
    out=[]
    for card in cards(s):
        tag=re.match(r'<article[^>]*>',card)[0]
        im=re.search(r'<img[^>]*>',card)[0]
        name=plain(re.search(r'<h2>([\s\S]*?)</h2>',card)[1])
        url=attr(re.search(r'<a\b[^>]*>',card)[0],'href').removeprefix('https://guanaprints.com')
        code=re.search(r'<span class="code">([^<]*)</span>',card)
        sku=plain(code[1]) if code else ''
        if kind and not sku:
            match=re.search(r'bar-\d+',url,re.I) or re.search(r'\bEN-\d+',attr(tag,'data-search'))
            sku=match[0].upper() if match else ''
        desc=next((plain(m) for m in re.findall(r'<p(?: class="summary-copy")?>[\s\S]*?</p>',card)), '')
        if kind=='esferas': desc='Esfera navideña de MDF · '+attr(tag,'data-group')
        urlwa=re.search(r'href="(https://wa.me/[^"]*)"',card)
        out.append(dict(id=kind+'-'+sku.lower() if kind else attr(tag,'id'),sku=sku,category=kind or attr(tag,'data-category'),name=name,url=url,image=re.sub(r'^\.\./','/',attr(im,'src')),alt=attr(im,'alt'),w=int(attr(im,'width')),h=int(attr(im,'height')),search=attr(tag,'data-search') or ' '.join([name,sku,desc,url]),desc=desc,wa=unescape(urlwa[1]) if urlwa else ''))
    return out
def main():
    search=ROOT/'buscar/index.html'
    markup=search.read_text(encoding='utf-8')
    initial=cards(markup)
    # No regenerar desde una muestra de 12 tarjetas, ni perder categorías.
    if len(initial)!=450: raise SystemExit('La fuente del buscador debe contener las 450 fichas de relojes, invitaciones y religiosos antes de integrar los otros catálogos.')
    records=parse(markup)+parse((ROOT/'bar-y-restaurante/index.html').read_text(encoding='utf-8'),'bar-y-restaurante')+parse((ROOT/'navidad/esferas/index.html').read_text(encoding='utf-8'),'esferas')
    reno=json.loads((ROOT/'contenido/indice-catalogo.json').read_text(encoding='utf-8'))
    records.append(next(r for r in reno if r['category']=='renos'))
    if len(records)!=649 or len({r['url'] for r in records})!=649: raise SystemExit('Revisar inventario y rutas antes de guardar.')
    template=(ROOT/'contenido/plantilla-busqueda.txt').read_text(encoding='utf-8')
    (ROOT/'contenido/indice-catalogo.json').write_text(json.dumps(records,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    search.write_text(template.replace('%%TARJETAS%%',''.join(initial[:12])),encoding='utf-8')
if __name__=='__main__': main()
