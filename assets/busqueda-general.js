/* Búsqueda accesible. El catálogo sigue disponible cuando JavaScript no carga. */
(async()=>{
 'use strict';
 const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const box=document.querySelector('[data-product-search]');if(!box)return;
 const input=box.querySelector('input[type="search"]'),select=box.querySelector('select');
 const list=document.querySelector('[data-product-list]'),feedback=document.querySelector('[data-search-feedback]');
 const more=document.querySelector('[data-load-more]'),empty=document.querySelector('[data-search-empty]');
 if(!input||!list||!feedback||!more)return;

 // Burbuja de ayuda cuando la búsqueda no tiene resultados.
 const emptyContainer=empty||document.createElement('div');
 if(!empty){emptyContainer.setAttribute('data-search-empty','');emptyContainer.hidden=true;box.insertAdjacentElement('afterend',emptyContainer);}
 const help=emptyContainer.querySelector('a[href^="https://wa.me/"]')||document.createElement('a');
 help.className='search-whatsapp-bubble';
 help.target='_blank';help.rel='noopener noreferrer';
 help.setAttribute('aria-label','¿No encuentras lo que buscas? Escríbenos para que nosotros lo hagamos para ti. Abrir WhatsApp');
 const question=document.createElement('strong');question.textContent='¿No encuentras lo que buscas?';
 const invitation=document.createElement('span');invitation.textContent='Escríbenos, nosotros te lo hacemos';
 help.replaceChildren(question,invitation);
 emptyContainer.replaceChildren(help);emptyContainer.classList.remove('empty');
 const bubbleStyle=document.createElement('style');
 bubbleStyle.textContent=`
 .search-whatsapp-bubble{position:fixed;right:24px;bottom:94px;z-index:2147483646;box-sizing:border-box;display:flex;flex-direction:column;gap:7px;width:340px;max-width:calc(100vw - 32px);min-height:64px;padding:20px 22px;border-radius:24px 24px 6px 24px;background:#075e54;color:#fff!important;text-decoration:none!important;box-shadow:0 8px 28px rgba(0,0,0,.22);font-family:inherit;font-size:16px;line-height:1.5;text-align:left;overflow-wrap:anywhere}
 [data-search-empty][hidden]{display:none!important}\n .search-whatsapp-bubble strong{font-size:20px;line-height:1.3;color:inherit}
 .search-whatsapp-bubble:hover{background:#064c44}
 .search-whatsapp-bubble:focus-visible{outline:3px solid #1d1b19;outline-offset:4px}
 @media(max-width:767px){.search-whatsapp-bubble{right:16px;bottom:calc(86px + env(safe-area-inset-bottom,0px));padding:18px 20px}}
 `;
 document.head.append(bubbleStyle);

 const pageSize=12;let limit=pageSize,items;
 try {
   const response=await fetch('/contenido/indice-catalogo.json',{credentials:'same-origin'});
   if(!response.ok)throw new Error('Índice no disponible');
   items=await response.json();
   if(!Array.isArray(items)||!items.length)throw new Error('Índice vacío');
 } catch(error) {feedback.textContent='No se pudo cargar la búsqueda completa. Puedes consultar los catálogos por categoría.';return;}
 const skuCounts=new Map();
 for(const item of items){if(item.sku)skuCounts.set(item.sku,(skuCounts.get(item.sku)||0)+1);}
 const categoryLabels=new Map([...(select?.options||[])].map(option=>[option.value,option.textContent.trim()]));
 function card(r){
   const element=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
   const a=element('article','card');a.id=r.id;a.dataset.category=r.category;a.dataset.search=r.search;
   const link=element('a','product-link');link.href=r.url;
   const img=element('img');img.src=r.image;img.alt=r.alt;img.width=r.w;img.height=r.h;img.loading='lazy';img.decoding='async';
   const title=element('div','card-content');if(r.sku)title.append(element('span','code',r.sku));title.append(element('h2','',r.name));
   if(r.sku&&skuCounts.get(r.sku)>1)title.append(element('p','summary-copy',categoryLabels.get(r.category)||r.category));link.append(img,title);
   const content=element('div','card-content');if(r.desc)content.append(element('p','summary-copy',r.desc));
   const detail=element('a','secondary','Ver diseño');detail.href=r.url;
   const wa=element('a','button','Cotizar por WhatsApp');wa.href='https://wa.me/50372892625?text='+encodeURIComponent('Hola Guanaprints, quiero consultar '+r.name+(r.sku?' ('+r.sku+')':'')+'. Diseño: https://guanaprints.com'+r.url+'\nEnvío nacional: $2.50');wa.target='_blank';wa.rel='noopener noreferrer';content.append(detail,wa);a.append(link,content);return a;
 }
 // Filtros rápidos por intención; complementan el selector de categoría existente.
 const pageCategory=box.dataset.catalogScope||((location.pathname.replace(/\/+$/,'')==='/bodas')?'bodas':(location.pathname.replace(/\/+$/,'')==='/15-anos')?'15-anos':'');
 const shortcuts=pageCategory
  ? [['Todos','']]
  : [['Todos',''],['Relojes','relojes'],['Bodas','bodas'],['15 años','15-anos'],['Música','musica'],['Deportes','deportes'],['El Salvador','el-salvador'],['Artículos religiosos','articulos-religiosos'],['Bar y restaurante','bar-y-restaurante'],['Esferas','esferas'],['Renos','renos']].filter(([,value])=>!value||value==='relojes'||[...(select?.options||[])].some(option=>option.value===value));
 const quick=document.createElement('div');
 quick.className='gp-quick-filters';
 quick.setAttribute('role','group');
 quick.setAttribute('aria-label','Filtros rápidos del catálogo');
 shortcuts.forEach(([label,value])=>{
  const button=document.createElement('button');
  button.type='button';button.className='gp-quick-filter';button.textContent=label;
  button.dataset.quick=value;button.setAttribute('aria-pressed','false');
  quick.appendChild(button);
 });
 if(!pageCategory)box.appendChild(quick);
 let quickValue='';
 function syncQuick(){
  quick.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.quick===quickValue)));
 }
 quick.addEventListener('click',event=>{
  const button=event.target.closest('button[data-quick]');if(!button)return;
  quickValue=button.dataset.quick;
  if(select)select.value=[...select.options].some(option=>option.value===quickValue)?quickValue:'';
  clearTopic();input.value='';limit=pageSize;syncQuick();render();saveSearch();
 });
 // El catálogo utiliza categorías explícitas: únicamente bodas y 15 años no son relojes.
 const CLOCK_CATEGORIES=new Set(['barberia','colegios','deportes','el-salvador','musica','para-tu-bar','peliculas','religiosos','universidades']);
 // Sinónimos útiles para pedidos por ocasión, sin mover productos entre categorías.
 const SEARCH_ALIASES={
  '15-anos':'quince quinceañera quinceañero quinceañeras quince años fiesta de quince quinceañero',
  'bodas':'matrimonio casamiento boda nupcias',
  'baby-shower':'baby shower bienvenida bebé nacimiento',
  'primera-comunion':'primera comunión eucaristía religiosa',
  'cumpleanos':'cumpleaños cumple infantil',
  'aniversarios':'aniversario celebración de pareja',
  'articulos-religiosos':'religioso religiosa iglesia fe oración devoción mdf decoración', 'esferas':'navidad adornos esferas mdf', 'renos':'navidad reno renos adornos mdf'
 };
 // Indexar los textos una sola vez: las tarjetas no se vuelven a normalizar
 // en cada pulsación de teclado en teléfonos de recursos limitados.
 const searchIndex=new Map(items.map(item=>{
  const haystack=normalize(item.search+' '+(SEARCH_ALIASES[item.category]||''));
  return [item,{haystack,tokens:new Set(haystack.split(/[^a-z0-9]+/).filter(Boolean))}];
 }));
 const matches=(item,words)=>{
  const {haystack,tokens}=searchIndex.get(item);
  return words.every(w=>w.length<=3?tokens.has(w):haystack.includes(w))&&(!select||!select.value||item.category===select.value)&&(quickValue!=='relojes'||CLOCK_CATEGORIES.has(item.category));
 };
 function render(){
  const words=normalize(input.value).split(/[^a-z0-9]+/).filter(Boolean);
  const code=normalize(input.value).replace(/[^a-z0-9]/g,'');const exact=code&&items.some(item=>normalize(item.sku).replace(/[^a-z0-9]/g,'')===code);
  const found=items.filter(item=>matches(item,exact?[]:words)&&(!exact||normalize(item.sku).replace(/[^a-z0-9]/g,'')===code)&&(!topic||normalize(item.search).split(/\s+/).includes(topic)));
  list.replaceChildren(...found.slice(0,limit).map(card));
  feedback.textContent=`${found.length} ${found.length===1?'diseño encontrado':'diseños encontrados'}. Mostrando ${Math.min(found.length,limit)}.`;
  emptyContainer.hidden=found.length!==0;more.hidden=found.length<=limit;
  const query=input.value.trim();
  const category=quickValue==='relojes'?'Relojes':select?.selectedOptions[0]?.textContent?.trim();
  const message='Hola Guanaprints, no encontré lo que busco en el catálogo.'+
   (query?' Busqué: '+query+'.':'')+
   ((select?.value||quickValue==='relojes')?' Categoría: '+category+'.':'')+
   ' ¿Me pueden hacer un diseño personalizado?';
  help.href='https://wa.me/50372892625?text='+encodeURIComponent(message);
 }
 box.addEventListener('submit',e=>e.preventDefault());
 function saveSearch(){
  const url=new URL(location.href);
  const q=input.value.trim();
  if(q)url.searchParams.set('q',q);else url.searchParams.delete('q');
  if(select&&select.value)url.searchParams.set('categoria',select.value);else url.searchParams.delete('categoria');
  if(quickValue==='relojes')url.searchParams.set('tipo','relojes');else url.searchParams.delete('tipo');
  if(topic)url.searchParams.set('tema',topic);else url.searchParams.delete('tema');
  url.hash='';
  history.replaceState(null,'',url.pathname+url.search);
 }
 input.addEventListener('input',()=>{limit=pageSize;render();saveSearch();});
 function clearTopic(){topic='';document.querySelectorAll('[data-clock-topic][aria-current]').forEach(link=>link.removeAttribute('aria-current'));}
 if(select)select.addEventListener('change',()=>{clearTopic();quickValue=select.value;syncQuick();limit=pageSize;render();saveSearch();});
 box.querySelector('[data-clear-search]')?.addEventListener('click',()=>{clearTopic();input.value='';if(select)select.value='';quickValue='';syncQuick();limit=pageSize;render();saveSearch();input.focus();});
 more.addEventListener('click',()=>{limit+=pageSize;render();});
 const params=new URLSearchParams(location.search);const requestedTopic=params.get('tema');const topicLink=[...document.querySelectorAll('[data-clock-topic]')].find(link=>link.dataset.clockTopic===requestedTopic);let topic=topicLink?.dataset.clockTopic||'';if(topicLink)topicLink.setAttribute('aria-current','true');input.value=params.get('q')||'';
 if(select&&[...select.options].some(o=>o.value===params.get('categoria')))select.value=params.get('categoria');quickValue=pageCategory?'':(params.get('tipo')==='relojes'?'relojes':(select?.value||''));syncQuick();
 let hash='';try{hash=decodeURIComponent(location.hash.slice(1));}catch{hash=location.hash.slice(1);}const index=items.findIndex(i=>i.id===hash);
 if(index>=0)limit=Math.max(limit,index+1);
 render();if(index>=0)document.getElementById(hash)?.scrollIntoView();
})();
