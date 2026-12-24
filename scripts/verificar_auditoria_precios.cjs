const assert = require('node:assert/strict');
const {auditSample}=require('./auditar_precios.cjs');
const item={url:'/invitaciones/baby-shower/modelos/bod-17/',category:'baby-shower'};
const html='<main><p>Envío gratis nacional</p></main><script type="application/ld+json">{"@type":"Product","offers":{"@type":"Offer","price":"1.50"}}</script>';
const r=auditSample(item.url,html,item.category);
assert.equal(r.claims,true);assert.equal(r.priceMissing,true);
const ok=auditSample('/relojes/modelos/example','<main><p>$20 USD</p></main><script type="application/ld+json">{"@type":"Product","offers":{"price":"20.00"}}</script>','barberia');
assert.equal(ok.priceMissing,false);assert.equal(ok.fixed[0],20);
console.log('4 comprobaciones de auditoría aprobadas');
