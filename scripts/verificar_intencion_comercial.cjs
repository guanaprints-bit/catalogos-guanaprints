#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const url='https://guanaprints.com/relojes-con-logo/',page=read('relojes-con-logo/index.html');
assert(page.includes('<link rel="canonical" href="'+url+'">'));
assert.equal((page.match(/<h1>/g)||[]).length,1);
assert(page.includes('id="gp-whatsapp-fixed"')&&page.includes('Cantidad%3A'));
assert(page.includes('catalogo-mobile.css')&&page.includes('fonts.googleapis.com/css2?family=Fraunces'));
const schema=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(schema['@graph'][0].url,url);
assert(fs.existsSync(path.join(root,'assets/relojes-personalizados/ejemplo-negocio.webp')));
for(const p of ['index.html','relojes/index.html','relojes-con-foto/index.html','guias/index.html'])assert(read(p).includes('href="/relojes-con-logo/"'),p);
assert.equal(read('sitemap.xml').split('<loc>'+url+'</loc>').length,2);
assert.equal(read('sitemap.txt').split(/\r?\n/).filter(x=>x===url).length,1);
console.log('Intención comercial: OK');
