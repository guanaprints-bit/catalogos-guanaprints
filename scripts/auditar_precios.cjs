function auditSample(p, html, category) {
 const match=html.match(/<main\b[\s\S]*?<\/main>/i);
 const main=(match?match[0]:html).replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ');
 const claims=/env[ií]o(?:s)?\s+gratis/i.test(main);
 const prices=Array.from(new Set([...main.matchAll(/\$\s*(\d+(?:\.\d{1,2})?)/g)].map(m=>Number(m[1]))));
 const offers=[]; for(const m of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)){try{let obj=JSON.parse(m[1]);const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(x['@type']==='Product'&&x.offers)offers.push(x.offers);for(const v of Object.values(x))if(typeof v==='object')walk(v)}};walk(obj)}catch{}}
 const fixed=offers.flatMap(o=>Array.isArray(o)?o:[o]).filter(o=>o.price!=null).map(o=>Number(o.price));
 return {path:p,category,claims,prices,fixed,priceMissing:fixed.length>0&&!fixed.some(f=>prices.includes(f))};
}
if (require.main === module) {
 const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
 const index=JSON.parse(fs.readFileSync(path.join(root,'contenido/indice-catalogo.json'),'utf8'));
 const rows=[], missing=[];
 const invitations=new Set(['bodas','15-anos','baby-shower','primera-comunion','cumpleanos','aniversarios']);
 for(const item of index){
  const url=item.url;
  if(!/^\/[a-z0-9/_\-.]+$/i.test(url)||url.includes('..')){missing.push(url);continue}
  const relative=url.replace(/^\//,'');
  const options=[path.join(root,relative,'index.html'),path.join(root,relative+'.html'),path.join(root,relative)];
  const file=options.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
  if(!file){missing.push(url);continue}
  rows.push(auditSample(url,fs.readFileSync(file,'utf8'),item.category));
 }
 const summary={total:index.length,leidas:rows.length,sinArchivo:missing,precioSchemaSinCoincidencia:rows.filter(r=>r.priceMissing),promesaGratisInvitaciones:rows.filter(r=>invitations.has(r.category)&&r.claims),detalle:rows};
 console.log(JSON.stringify(summary,null,2));
 if(missing.length)process.exitCode=1;
}
module.exports={auditSample};
