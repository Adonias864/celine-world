import test from 'node:test';
import assert from 'node:assert/strict';
import {boutiqueKey,boutiqueInventory,boutiqueHas,readBoutiqueBag,toggleBoutiqueItem,placeBoutiqueBag,storeBoutiqueBag,removeBoutiquePiece,keepBoutiqueInventoryOnDelete} from '../assets/boutique-stock.mjs';
const data=(name,sex='F')=>boutiqueKey(sex,'Camisas',name);
test('a single touch toggles a choice and caps the bag at five',()=>{
 const bag=new Set();
 for(let i=0;i<5;i++)assert.equal(toggleBoutiqueItem(bag,data('look '+i),true),'added');
 assert.equal(toggleBoutiqueItem(bag,data('six'),true),'full');
 assert.equal(toggleBoutiqueItem(bag,data('look 0'),true),'removed');
 assert.equal(toggleBoutiqueItem(bag,data('six'),false),'unavailable');
 assert.equal(toggleBoutiqueItem(bag,data('six'),true),'added');
});
test('payment, storage and removal are scoped to the character data supplied',()=>{
 const first=[{name:'A'},{name:'B'}],other=[{name:'C'}],key=data('New');
 let next=placeBoutiqueBag(first,0,[key],false,'left');
 assert.equal(readBoutiqueBag(next[1]),null);
 assert.equal(storeBoutiqueBag(next,0),null);
 next=placeBoutiqueBag(next,0,[key],true,'left');
 assert(boutiqueInventory(next).inTransit.has(key));
 assert(!boutiqueHas(boutiqueInventory(next),key,true));
 next=storeBoutiqueBag(next,0);
 assert(!readBoutiqueBag(next[0]));
 assert(boutiqueHas(boutiqueInventory(next),key,true));
 assert(!boutiqueHas(boutiqueInventory(other),key,true));
 assert(boutiqueHas(boutiqueInventory(keepBoutiqueInventoryOnDelete(next,0)),key,true));
 next=removeBoutiquePiece(next,1,key);
 assert(!boutiqueHas(boutiqueInventory(next),key,true));
});
test('standard sets start available, can be deleted and are restored after repurchase',()=>{
 const key=data('Padrão'),start=[{}];
 assert(boutiqueHas(boutiqueInventory(start),key));
 let next=removeBoutiquePiece(start,0,key);
 assert(!boutiqueHas(boutiqueInventory(next),key));
 next=storeBoutiqueBag(placeBoutiqueBag(next,0,[key],true,'right'),0);
 assert(boutiqueHas(boutiqueInventory(next),key));
 assert(boutiqueHas(boutiqueInventory(start),key));
});
