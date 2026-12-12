import test from 'node:test';
import assert from 'node:assert/strict';
import {ericaStock,ericaProduct,ericaRoom,mountErica} from '../assets/erica.mjs';

test('Érica has eight illustrated products and an in-room exit mat',()=>{
 const stock=Object.values(ericaStock).flat();
 assert.equal(stock.length,8);
 assert.equal(new Set(stock.map(p=>p.id)).size,8);
 for(const p of stock){assert.equal(ericaProduct(p.id),p);assert.match(p.art,/<svg /);}
 assert.equal(ericaProduct('__proto__'),undefined);
 assert.match(ericaRoom,/Érica Bijuterias/);
 assert.match(ericaRoom,/er-exit-mat/);
});
test('checkout hands over only after confirmation and keeps a busy purchase unique',async()=>{
 const original=globalThis.document;
 const button=()=>({dataset:{},setAttribute(k,v){this[k]=v;},append(){}});
 globalThis.document={createElement:button};
 try{
  const tabs=['jewelry','gifts'].map(erCat=>Object.assign(button(),{dataset:{erCat}}));
  const grid={children:[],replaceChildren(...children){this.children=children;}};
  const buy=button(),status={};
  const scene={querySelector(s){return {'.er-products':grid,'.er-buy':buy,'.er-status':status}[s];},querySelectorAll(){return tabs;}};
  const bought=[];
  let person=null, allowed=false, confirms=0, resolve;
  const dispose=mountErica(scene,{buyer:()=>person,confirm:()=>{confirms++;return new Promise(r=>{resolve=r;});}});
  assert.equal(buy.disabled,true);
  tabs[1].onclick();
  grid.children[0].onclick();
  await buy.onclick();assert.match(status.textContent,/Traga/);
  person={accept(item){if(allowed)bought.push(item.id);return allowed;}};
  let pending=buy.onclick();
  await buy.onclick();assert.equal(confirms,1);
  resolve(false);await pending;assert.deepEqual(bought,[]);
  pending=buy.onclick();resolve(true);await pending;assert.match(status.textContent,/Libere uma mão/);
  allowed=true;pending=buy.onclick();resolve(true);await pending;
  assert.deepEqual(bought,['teddy']);assert.equal(buy.disabled,true);
  grid.children[1].onclick();pending=buy.onclick();dispose();resolve(true);await pending;
  assert.deepEqual(bought,['teddy']);
 }finally{globalThis.document=original;}
});
