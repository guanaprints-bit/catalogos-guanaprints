/* Catálogos de categorías: 12 resultados por vez, sin ocultar enlaces si falla JS. */
(function(){
 'use strict';
 const PAGE_SIZE=12;
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 function select(items,query,group,limit){
  const q=normalize(query),code=q.replace(/\s+/g,'');
  const exact=code&&items.some(item=>item.code===code);
  const words=q.split(/\s+/).filter(Boolean);
  const matches=items.filter(item=>(!group||item.group===group)&&(exact?item.code===code:words.every(word=>item.text.includes(word))));
  return {total:matches.length,visible:matches.slice(0,limit)};
 }
 if(typeof module==='object'&&module.exports)module.exports={normalize,select,PAGE_SIZE};
 if(typeof document==='undefined')return;
 const search=document.querySelector('#search'),group=document.querySelector('#group'),count=document.querySelector('#count');
 const cards=[...document.querySelectorAll('article.card[data-group]')];
 if(!search||!group||!count||!cards.length)return;
 const grid=cards[0].parentElement;
 const items=cards.map(card=>{
  const href=card.querySelector('a[href]')?.getAttribute('href')||'';
  const text=normalize([card.dataset.search,card.querySelector('h2')?.textContent,card.querySelector('p')?.textContent,href.replace(/[-/]/g,' ')].join(' '));
  const code=(normalize(card.dataset.search)+' '+normalize(href)).match(/\b(?:bar|en)-\d+\b/)?.[0]||'';
  return {card,text:text+' '+code,code,group:card.dataset.group};
 });
 grid.id=grid.id||'gp-catalogo-resultados';
 grid.classList.add('gp-paginado');
 const more=document.createElement('button');
 more.type='button';more.className='gp-catalogo-mas';more.textContent='Ver más diseños';more.setAttribute('aria-controls',grid.id);more.hidden=true;
 grid.insertAdjacentElement('afterend',more);
 const filter=document.querySelector('#filter');if(filter)filter.hidden=false;
 let limit=PAGE_SIZE;
 function render(){
  const result=select(items,search.value,group.value,limit);
  const visible=new Set(result.visible);
  items.forEach(item=>{item.card.hidden=!visible.has(item)});
  count.textContent=result.total===0?'No encontramos diseños. Prueba otro nombre o código.':result.total+(result.total===1?' diseño':' diseños')+'. Mostrando '+result.visible.length+'.';
  more.hidden=result.total<=limit;
  return result;
 }
 function reset(){limit=PAGE_SIZE;render()}
 search.addEventListener('input',reset);group.addEventListener('change',reset);
 more.addEventListener('click',()=>{const prev=limit;limit+=PAGE_SIZE;const r=render();r.visible[prev]?.card.querySelector('a[href]')?.focus();});
 render();
})();
