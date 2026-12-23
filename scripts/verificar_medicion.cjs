'use strict';
const fs=require('node:fs'); const path=require('node:path');
function probarMedicion(source){
 const listeners=[],events=[],debug=[];
 const doc={addEventListener:(n,f)=>{if(n==='click')listeners.push(f)},dispatchEvent:e=>debug.push(e.detail),querySelector:()=>null,baseURI:'https://guanaprints.com/buscar/'};
 const win={dataLayer:events,GP_MEDICION:{enabled:true,consent:true,provider:'dataLayer',debug:true}};
 class CustomEvent{constructor(type,options){this.type=type;this.detail=options.detail}}
 const run=new Function('window','document','location','URL','CustomEvent',source);
 const location={pathname:'/buscar/',href:'https://guanaprints.com/buscar/?q=NombrePrivado'};
 run(win,doc,location,URL,CustomEvent);run(win,doc,location,URL,CustomEvent);
 const click=(href,where,sku='')=>{const a={href,dataset:{code:sku,name:'NombrePrivado'},id:where==='flotante'?'gp-whatsapp-fixed':'',closest:s=>where==='tarjeta'&&s.includes('.card')?{dataset:{category:'barberia'},querySelector:()=>null}:where==='menu'&&s.includes('header')?{}:null,matches:s=>where==='flotante'&&s.includes('#gp-whatsapp-fixed')};for(const f of listeners)f({target:{closest:()=>a}})};
 const assert=(ok,msg)=>{if(!ok)throw new Error(msg)};
 click('https://wa.me/50372892625?text=NombrePrivado','tarjeta','BAR-002');
 assert(events.length===1,'Un clic debe producir exactamente un evento');
 assert(events[0].gp_tipo==='producto'&&events[0].gp_ubicacion==='tarjeta'&&events[0].gp_sku==='BAR-002','Clasificacion de tarjeta y SKU');
 assert(!JSON.stringify(events).includes('NombrePrivado'),'Sin consulta, nombres ni mensaje');
 click('https://wa.me/50372892625','flotante');assert(events.length===2&&events[1].gp_ubicacion==='flotante','Boton flotante');
 click('https://wa.me/50372892625','menu');assert(events.length===3&&events[2].gp_ubicacion==='menu','Menu');
 click('https://wa.me/123','menu');assert(events.length===3,'No medir otros numeros');
 click('https://example.com/','menu');assert(events.length===3,'No medir otros sitios');
 win.GP_MEDICION.consent=false;click('https://wa.me/50372892625','menu');assert(events.length===3,'No transmitir sin consentimiento');
 assert(debug.length===4,'Modo diagnostico local funciona');
 win.GP_MEDICION={};click('https://wa.me/50372892625','menu');assert(events.length===3&&debug.length===4,'Inactivo por defecto');
 return '9 comprobaciones aprobadas';
}
console.log(probarMedicion(fs.readFileSync(path.join(__dirname,'../assets/medicion.js'),'utf8')));
