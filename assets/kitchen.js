import {cutSink} from "./house-cutaway.js?v=209";
import {marketName,marketItemArt} from "./market.js?v=226";
const svg=(view,body,cls="")=>`<svg class="${cls}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
const fridge=svg("8 6 78 137",`
<ellipse cx="47" cy="137" rx="43" ry="5" fill="#5e665e33"/>
<rect x="12" y="10" width="70" height="124" rx="14" fill="#a4cbb8" stroke="#6c988c" stroke-width="3"/>
<path d="M16 47h62" stroke="#6c988c" stroke-width="3"/>
<path d="M20 22q0-6 8-6h40m-48 39h56" stroke="#d9ecd1" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M25 30v9m0 22v22" stroke="#5d8c83" stroke-width="5" stroke-linecap="round"/>
<path d="M49 63l19 4-4 21-19-3z" fill="#fff2b9" stroke="#aeb186" stroke-width="1.5"/>
<path d="M54 73h8m-9 5h7" stroke="#ae876f" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="51" cy="65" r="3.3" fill="#d985a7"/><path d="M52 29c3-7 10-2 7 2 5-1 7 5 1 8-4 4-9 0-11-3-2-3 0-6 3-7Z" fill="#f3df9c"/>
`);
const pantry=svg("4 10 90 133",`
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
const stove=svg("5 6 100 120",`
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
const diningArt=svg("0 0 224 124",`
<ellipse cx="112" cy="105" rx="103" ry="12" fill="#83575d25"/>
<path d="M41 69v38m142-38v38" stroke="#a97766" stroke-width="11" stroke-linecap="round"/>
<path d="M36 68h152v12q0 7-10 7H46q-10 0-10-7Z" fill="#d39e7e" stroke="#aa7c6d" stroke-width="3"/>
<path d="M55 14h114q14 0 19 9l23 42q5 10-13 10H26q-18 0-13-10l23-42q5-9 19-9Z" fill="#f1c7a1" stroke="#ac8075" stroke-width="3.1"/>
<path d="M56 20h112q10 0 16 9l21 38q1 3-7 3H26q-8 0-7-3l21-38q6-9 16-9Z" fill="#fadab4"/>
<path d="M63 23h98l21 43H42Z" fill="#d7b5ce"/>
<path d="M64 27h96l18 35H46Z" fill="#ead2dd"/>
<path d="M65 28h93m-108 31h124" stroke="#c598b4" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 3"/>
<path d="M29 79h166" stroke="#ebb799" stroke-width="2.5" stroke-linecap="round"/>
`,"home-dining-art");

export const diningSeats=Object.freeze(["1","2","3"]);
const diningChair=middle=>svg("0 0 55 52",`
<ellipse cx="27" cy="49" rx="24" ry="3" fill="#85667b35"/>
<path d="M9 31v16m36-16v16" stroke="#8b645e" stroke-width="5" stroke-linecap="round"/>
${middle?'<path class="cw-middle-chair-back" d="M7 30V-11Q7-22 18-22H37Q48-22 48-11v41Z" fill="#c7a8dd" stroke="#8f749d" stroke-width="2.6"/><path d="M18-11h19m-19 8h19M18 5h19" stroke="#f2dff6" stroke-width="3" stroke-linecap="round"/>':'<path d="M8 30V11q0-8 8-8h22q8 0 8 8v19Z" fill="#c7a8dd" stroke="#8f749d" stroke-width="2.6"/><path d="M17 13h21m-19 7h16" stroke="#e8d0ed" stroke-width="3" stroke-linecap="round"/>'}
<rect x="2" y="25" width="51" height="15" rx="7" fill="#efd4ea" stroke="#977aa0" stroke-width="2.6"/>
<path d="M12 30h31" stroke="#fff1f7" stroke-width="2" stroke-linecap="round"/>
<circle cx="27.5" cy="30.5" r="0.5" class="cw-dining-pin" opacity="0"/>
`);
export const diningScene=`<div class="home-dining" role="group" aria-label="Mesa de jantar">
${diningArt}<div class="home-dining-places"></div>
<div class="home-dining-chairs">${diningSeats.map(seat=>`<button type="button" class="home-dining-chair" data-dining-seat="${seat}" aria-label="Sentar no lugar ${seat} da mesa">${diningChair(seat==="2")}<span aria-hidden="true">${seat}</span></button>`).join("")}</div>
</div>`;
export const kitchenScene=`
<div class="home-kitchen-units">
 <button type="button" data-kitchen-unit="fridge" aria-label="Geladeira" title="Geladeira">${fridge}</button>
 <button type="button" data-kitchen-unit="stove" aria-label="Fogão" title="Fogão" aria-pressed="false">${stove}</button>
 <div class="cut-sink" aria-hidden="true">${cutSink}</div>
 <button type="button" data-kitchen-unit="pantry" aria-label="Despensa" title="Despensa">${pantry}</button>
</div>`;
export const kitchenCatalog={
 apple:["🍎","fridge"],banana:["🍌","pantry"],berry:["🍓","fridge"],grape:["🍇","fridge"],
 orange:["🍊","pantry"],carrot:["🥕","fridge"],tomato:["🍅","fridge"],bread:["🍞","pantry"],
 cheese:["🧀","fridge"],cookie:["🍪","pantry"],milk:["🥛","fridge"],juice:["🧃","fridge"],
 steak:["🥩","fridge"],chicken:["🍗","fridge"],sausage:["🌭","fridge"]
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
// Slots share the same private stock record: serving atomically moves a
// unit rather than turning it into an unsaved prop or consuming it early.
export const kitchenTableSlots=Object.freeze(["s0","s1","s2","s3","s4","s5"]);
export function readKitchenState(value){
 const state=readKitchenStock(value),table={},tableTickets={};
 for(const slot of kitchenTableSlots){
  const id=value?.table?.[slot];
  if(typeof id==="string"&&Object.hasOwn(kitchenCatalog,id)){
   table[slot]=id;
   const ticket=value?.tableTickets?.[slot];
   if(typeof ticket==="string"&&/^[a-z0-9-]{8,45}$/i.test(ticket))tableTickets[slot]=ticket;
  }
 }
 if(Object.keys(table).length)state.table=table;
 if(Object.keys(tableTickets).length)state.tableTickets=tableTickets;
 return state;
}
export function updatePantryWithTable(value,delta){
 const next=changeKitchenStock(value,delta),{table,tableTickets}=readKitchenState(value);
 if(next&&table)next.table=table;
 if(next&&tableTickets)next.tableTickets=tableTickets;
 return next;
}
export function serveKitchenUnit(value,id,ticket){
 const state=readKitchenState(value),table=state.table||{};
 const slot=kitchenTableSlots.find(k=>!table[k]);
 if(!slot||!Object.hasOwn(kitchenCatalog,id)||!state[id])return null;
 if(--state[id]===0)delete state[id];
 state.table={...table,[slot]:id};
 if(ticket)state.tableTickets={...state.tableTickets,[slot]:ticket};
 return state;
}
export function kitchenServingTicket(value,slot){return value?.tableTickets?.[slot]||"legacy";}
export function finishKitchenServing(value,slot,id,ticket){
 const state=readKitchenState(value);
 if(!kitchenTableSlots.includes(slot)||state.table?.[slot]!==id||!id||(ticket!==undefined&&kitchenServingTicket(state,slot)!==ticket))return null;
 delete state.table[slot];if(!Object.keys(state.table).length)delete state.table;
 if(state.tableTickets){delete state.tableTickets[slot];if(!Object.keys(state.tableTickets).length)delete state.tableTickets;}
 return state;
}
export function paintStockList(container,stock,section,onUse,bind){
 const list=Object.entries(kitchenCatalog).filter(([key,[,where]])=>where===section&&stock[key]>0);
 if(!list.length){const empty=document.createElement("p");empty.className="kitchen-empty";empty.textContent="Vazio por enquanto. Traga compras do Mercadinho.";container.replaceChildren(empty);return;}
 container.replaceChildren(...list.map(([key,[token]])=>{
   const button=document.createElement("button");button.type="button";button.className="kitchen-food";
   const count=stock[key];button.setAttribute("aria-label","Colocar "+marketName(token)+" na mesa. "+count+" "+(count===1?"porção no estoque":"porções no estoque"));
   button.innerHTML=marketItemArt(token)+`<b>${marketName(token)}</b><span>× ${count}</span>`;
   bind(button,()=>onUse(key,token));return button;
 }));
}
