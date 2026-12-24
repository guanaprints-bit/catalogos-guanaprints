const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const items=JSON.parse(fs.readFileSync(__dirname+'/../contenido/indice-catalogo.json','utf8'));
const source=fs.readFileSync(__dirname+'/../assets/busqueda-general.js','utf8');
class El{
 constructor(tag=''){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.handlers={};this.value='';this.hidden=false;this.classList={remove(){}};this.textContent='';}
 appendChild(x){this.children.push(x);return x}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){this.handlers[k]=f}querySelector(){return null}
 querySelectorAll(sel){return sel==='button'?this.children.filter(x=>x.tag==='button'):[]}
 get selectedOptions(){return this.options.filter(x=>x.value===this.value)}
 focus(){} get text(){return [this.textContent,...this.children.map(x=>x.text)].join(' ')}
}
(async()=>{let checks=0;for(const code of ['BAR-001','BAR-002']){
const box=new El(),input=new El(),select=new El(),list=new El(),feedback=new El(),more=new El(),empty=new El(),clear=new El();
select.options=[{value:'',textContent:'Todas las categorías'},...[...new Set(items.map(i=>i.category))].map(value=>({value,textContent:({'barberia':'Barbería','bar-y-restaurante':'Bar y restaurante'})[value]||value}))];
box.querySelector=s=>s.includes('input')?input:s==='select'?select:s.includes('clear')?clear:null;
const doc={querySelector:s=>({'[data-product-search]':box,'[data-product-list]':list,'[data-search-feedback]':feedback,'[data-load-more]':more,'[data-search-empty]':empty})[s],createElement:t=>new El(t),head:new El(),querySelectorAll:()=>[],getElementById:()=>null};
await vm.runInNewContext(source,{document:doc,fetch:async()=>({ok:true,json:async()=>items}),URL,URLSearchParams,location:{href:'https://guanaprints.com/buscar/',pathname:'/buscar/',search:'',hash:''},history:{replaceState(){}}});
assert.equal(list.children.length,12);assert.match(feedback.textContent,/649/);checks+=2;
more.handlers.click();assert.equal(list.children.length,24);checks++;
input.value=code;input.handlers.input();assert.equal(list.children.length,2);assert.ok(list.children.some(c=>c.text.includes('Barbería')));assert.ok(list.children.some(c=>c.text.includes('Bar y restaurante')));checks+=3;
select.value='bar-y-restaurante';select.handlers.change();assert.equal(list.children.length,1);assert.match(list.children[0].text,/Bar y restaurante/);checks+=2;
clear.handlers.click();assert.equal(list.children.length,12);checks++;
input.value='xxsinresultados241226';input.handlers.input();assert.equal(list.children.length,0);assert.equal(empty.hidden,false);checks+=2;
}console.log(checks+' comprobaciones funcionales de búsqueda aprobadas (DOM simulado, índice real).')})().catch(e=>{console.error(e);process.exit(1)});
