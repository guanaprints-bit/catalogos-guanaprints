/* SEO específico del catálogo Bar y restaurante. Fuente: ItemList existente. */
function escape(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function transform(html,item){
 const name=String(item.name||'').trim(),url=item.url;
 if(!name||!/^https:\/\/guanaprints\.com\/bar-y-restaurante\/modelos\/[a-z0-9-]+\/$/.test(url))throw Error('Registro no válido');
 const sku=url.match(/bar-(\d+)\/$/)?.[0].slice(0,-1).toUpperCase();
 if(!sku)throw Error('SKU no válido: '+url);
 if(!html.includes('rel="canonical" href="'+url+'"'))throw Error('Canonical no coincide: '+url);
 const title=name+' | Guanaprints';
 const desc='Modelo '+sku+': '+name+'. Consulta las opciones de personalización y cotiza por WhatsApp en El Salvador.';
 const image=html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
 if(!image||!image.startsWith('https://guanaprints.com/assets/bar-y-restaurante/'))throw Error('Imagen no válida '+url);
 let out=html.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+escape(title)+'</title>')
 .replace(/(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/,(_,open,close)=>open+escape(name)+close);
 function meta(attr,key,value,alreadyEscaped=false){
   const re=new RegExp('<meta\\b[^>]*'+attr+'="'+key+'"[^>]*>','g');
   const tag='<meta '+attr+'="'+key+'" content="'+(alreadyEscaped?value:escape(value))+'">';
   if(re.test(out))out=out.replace(re,()=>tag);else out=out.replace('</head>',tag+'\n</head>');
 }
 meta('name','description',desc);
 meta('property','og:title',title);
 meta('property','og:description',desc);
 meta('property','og:image:alt',name);
 meta('name','twitter:card','summary_large_image');
 meta('name','twitter:title',title);
 meta('name','twitter:description',desc);
 meta('name','twitter:image',image,true);
 meta('name','twitter:image:alt',name);
 let products=0;
 out=out.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g,(_,open,raw,close)=>{
   const json=JSON.parse(raw);
   for(const node of json['@graph']||[json]){
     if(node['@type']==='Product'&&node.url===url){node.name=name;products++}
   }
   return open+JSON.stringify(json).replace(/</g,'\\u003c')+close;
 });
 if(products!==1)throw Error('Schema Product no único '+url);
 return out;
}
if(typeof module==='object')module.exports={transform};
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
 const catalog=fs.readFileSync(path.join(root,'bar-y-restaurante/index.html'),'utf8');
 const scripts=[...catalog.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>{const d=JSON.parse(m[1]);return d['@graph']||[d]});
 const entries=scripts.find(x=>x['@type']==='CollectionPage').mainEntity.itemListElement;
 if(entries.length!==161||new Set(entries.map(x=>x.name)).size!==entries.length)throw Error('Inventario o nombres no únicos');
 const changes=entries.map(item=>{const file=path.join(root,item.url.replace('https://guanaprints.com/',''),'index.html');return {file,content:transform(fs.readFileSync(file,'utf8'),item)}});
 for(const {file,content} of changes)fs.writeFileSync(file,content,'utf8');
 console.log(changes.length+' fichas verificadas y sincronizadas');
}
