import {marketName,marketItemArt} from "./market.js?v=204";
const svg=(view,body)=>`<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
const icons={
 bedroom:svg("0 0 36 28",'<path d="M5 24V5m26 19V14H5m0 7h26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M7 13V9h9v4m2 0V8h8q5 0 5 5" fill="none" stroke="currentColor" stroke-width="2"/>'),
 living:svg("0 0 36 28",'<path d="M7 13V9q0-4 4-4h14q4 0 4 4v4m-19 7v-7q0-5-5-4-3 1-3 5v8h32v-8q0-4-3-5-5-1-5 4v7m-18 2v4m20-4v4M10 16h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 kitchen:svg("0 0 36 28",'<path d="M5 12h26v6q0 6-6 6H11q-6 0-6-6zm0 3H2m29 0h3M7 8h22m-15-1V4h8v3" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>')
};
const fridge=svg("0 0 94 144",`
<ellipse cx="47" cy="137" rx="43" ry="5" fill="#5e665e33"/>
<rect x="12" y="10" width="70" height="124" rx="14" fill="#a4cbb8" stroke="#6c988c" stroke-width="3"/>
<path d="M16 47h62" stroke="#6c988c" stroke-width="3"/>
<path d="M20 22q0-6 8-6h40m-48 39h56" stroke="#d9ecd1" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M25 30v9m0 22v22" stroke="#5d8c83" stroke-width="5" stroke-linecap="round"/>
<path d="M49 63l19 4-4 21-19-3z" fill="#fff2b9" stroke="#aeb186" stroke-width="1.5"/>
<path d="M54 73h8m-9 5h7" stroke="#ae876f" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="51" cy="65" r="3.3" fill="#d985a7"/><path d="M52 29c3-7 10-2 7 2 5-1 7 5 1 8-4 4-9 0-11-3-2-3 0-6 3-7Z" fill="#f3df9c"/>
`);
const pantry=svg("0 0 98 144",`
<ellipse cx="49" cy="137" rx="45" ry="5" fill="#5e665e33"/>
<path d="M22 124v11m54-11v11" stroke="#a47768" stroke-width="7" stroke-linecap="round"/>
<rect x="10" y="19" width="78" height="110" rx="9" fill="#d9ad86" stroke="#ad805f" stroke-width="3"/>
<rect x="16" y="26" width="66" height="53" rx="5" fill="#ffedd2" stroke="#b58a6d" stroke-width="2"/>
<path d="M17 73h64" stroke="#c39b75" stroke-width="5"/>
<rect x="23" y="48" width="13" height="22" rx="3" fill="#f0c97f" stroke="#bd8d5e" stroke-width="1.5"/><rect x="23" y="46" width="13" height="5" rx="2" fill="#b48aa7"/>
<rect x="42" y="39" width="14" height="31" rx="3" fill="#b9ccab" stroke="#88a58f" stroke-width="1.5"/><rect x="42" y="37" width="14" height="5" rx="2" fill="#b48aa7"/>
<rect x="61" y="52" width="13" height="18" rx="3" fill="#e8a8b7" stroke="#ba8396" stroke-width="1.5"/>
<path d="M15 86h68v32H15Z" fill="#efcdab" stroke="#b78b6f" stroke-width="2"/>
<path d="M49 87v30m-10-16v6m18-6v6" stroke="#a97c67" stroke-width="2.5" stroke-linecap="round"/>
<rect x="7" y="16" width="84" height="8" rx="4" fill="#edc39d" stroke="#af8366" stroke-width="2"/>
`);
const stove=svg("0 0 110 126",`
<ellipse cx="55" cy="120" rx="51" ry="5" fill="#5e665e33"/>
<path d="M18 108v10m74-10v10" stroke="#877b9b" stroke-width="5" stroke-linecap="round"/>
<rect x="9" y="39" width="92" height="74" rx="12" fill="#d6c0e2" stroke="#9882aa" stroke-width="3"/>
<path d="M9 48l8-22h77l7 22z" fill="#ebe4ed" stroke="#9882aa" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="34" cy="35" rx="12" ry="4.5" fill="#a98bac"/><ellipse cx="76" cy="35" rx="12" ry="4.5" fill="#a98bac"/>
<rect x="20" y="68" width="70" height="36" rx="8" fill="#836f93" stroke="#a78daf" stroke-width="2"/>
<rect x="26" y="75" width="58" height="22" rx="4" fill="#a6b4cb"/>
<path d="M34 77h42m-33 15 20-13" stroke="#eeeafa" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<g fill="#fff1d8" stroke="#9880a6" stroke-width="1.5"><circle cx="30" cy="57" r="4.6"/><circle cx="46" cy="57" r="4.6"/><circle cx="64" cy="57" r="4.6"/><circle cx="80" cy="57" r="4.6"/></g>
<g class="kitchen-pot" stroke="#a47891" stroke-width="2"><path d="M20 19h30l-4 13H24z" fill="#ecadc4"/><path d="M18 18h35m-25-2q8-8 14 0" fill="none" stroke-linecap="round"/></g>
<g class="kitchen-steam" fill="none" stroke="#fff9e4" stroke-width="2.8" stroke-linecap="round"><path d="M30 13q5-4 0-8m11 8q5-4 0-9"/><path d="M68 24q4-5 0-10m10 10q4-5 0-10"/></g>
`);
export const kitchenScene=`
<div class="home-zones" aria-hidden="true">
 <div class="home-zone home-zone-bedroom"><b>${icons.bedroom}Quarto</b></div>
 <div class="home-zone home-zone-living"><b>${icons.living}Sala</b></div>
 <div class="home-zone home-zone-kitchen"><b>${icons.kitchen}Cozinha</b></div>
 <div class="home-zone home-zone-entry"></div>
</div>
<div class="home-kitchen-units">
 <button type="button" data-kitchen-unit="fridge">${fridge}<b>Geladeira</b></button>
 <button type="button" data-kitchen-unit="stove" aria-pressed="false">${stove}<b>Fogão</b></button>
 <button type="button" data-kitchen-unit="pantry">${pantry}<b>Despensa</b></button>
</div>`;
export const kitchenCatalog={
 apple:["🍎","fridge"],banana:["🍌","pantry"],berry:["🍓","fridge"],grape:["🍇","fridge"],
 orange:["🍊","pantry"],carrot:["🥕","fridge"],tomato:["🍅","fridge"],bread:["🍞","pantry"],
 cheese:["🧀","fridge"],cookie:["🍪","pantry"],milk:["🥛","fridge"],juice:["🧃","fridge"]
};
const tokenKeys=new Map(Object.entries(kitchenCatalog).map(([key,[token]])=>[token,key]));
export const kitchenKeyFor=token=>tokenKeys.get(token);
export function readKitchenStock(value){
 const stock={};
 for(const key of Object.keys(kitchenCatalog)){
  const n=value?.[key];if(Number.isSafeInteger(n)&&n>0)stock[key]=Math.min(n,999);
 }
 return stock;
}
export function changeKitchenStock(current,delta){
 const next=readKitchenStock(current);
 for(const [id,count] of Object.entries(delta)){
  if(!Object.hasOwn(kitchenCatalog,id)||!Number.isSafeInteger(count))return null;
  const n=(next[id]||0)+count;if(n<0||n>999)return null;
  if(n)next[id]=n;else delete next[id];
 }
 return next;
}
export function paintStockList(container,stock,section,onUse,bind){
 const list=Object.entries(kitchenCatalog).filter(([key,[,where]])=>where===section&&stock[key]>0);
 if(!list.length){const empty=document.createElement("p");empty.className="kitchen-empty";empty.textContent="Vazio por enquanto. Traga compras do Mercadinho.";container.replaceChildren(empty);return;}
 container.replaceChildren(...list.map(([key,[token]])=>{
   const button=document.createElement("button");button.type="button";button.className="kitchen-food";
   const drink=key==="milk"||key==="juice",count=stock[key];button.setAttribute("aria-label",(drink?"Beber ":"Comer ")+marketName(token)+", "+count+" "+(count===1?"porção":"porções"));
   button.innerHTML=marketItemArt(token)+`<b>${marketName(token)}</b><span>× ${count}</span>`;
   bind(button,()=>onUse(key,token));return button;
 }));
}
