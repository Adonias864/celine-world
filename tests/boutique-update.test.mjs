import test from 'node:test';
import assert from 'node:assert/strict';
import {boutiqueClothing} from '../assets/boutique-clothing.mjs';
import {boutiquePajamas} from '../assets/boutique-pajamas.mjs';
import {boutiqueExtras} from '../assets/boutique-extras.mjs';
import {boutiqueBottoms} from '../assets/boutique-bottoms.mjs';
import {boutiqueKey} from '../assets/boutique-stock.mjs';
const collection=(variants,sex)=>variants.filter(v=>v.id.startsWith('mens1_')===(sex==='M'));
const groups=(variants,part)=>new Set(variants.filter(v=>v.part===part).map(v=>v.name));
test('four matching pajamas per collection are independently stocked as shirts and pants',()=>{
 for(const sex of ['M','F']){
   const matching=collection(boutiquePajamas,sex);
   const tops=groups(matching,'camisa'),bottoms=groups(matching,'calca_cintura');
   assert.equal(tops.size,4);
   assert.deepEqual(tops,bottoms);
   for(const name of tops){
     assert.notEqual(boutiqueKey(sex,'Camisas',name),boutiqueKey(sex,'Calças',name));
     const set=matching.filter(v=>v.name===name);
     for(const part of ['camisa','manga_esquerda','manga_direita','calca_cintura','calca_perna_esquerda','calca_perna_direita'])
       assert(set.some(v=>v.part===part),name+' missing '+part);
   }
   assert(matching.every(v=>v.boutiqueOnly&&v.sleepwear));
 }
});
test('adds thirty options to underfilled categories in each collection',()=>{
 for(const sex of ['M','F']){
   const accessories=collection(boutiqueExtras,sex),bottoms=collection(boutiqueBottoms,sex);
   assert.equal(groups(accessories,'flor').size,10);
   assert.equal(groups(accessories,'chapeu').size,10);
   assert.equal(groups(bottoms,'calca_cintura').size,sex==='M'?10:5);
   assert.equal(groups(bottoms,'saia').size,sex==='M'?0:5);
   for(const name of groups(bottoms,'calca_cintura')){
     assert(bottoms.some(v=>v.name===name&&v.part==='calca_perna_esquerda'));
     assert(bottoms.some(v=>v.name===name&&v.part==='calca_perna_direita'));
   }
   assert([...accessories,...bottoms].every(v=>v.boutiqueOnly&&v.geometry.w>0&&v.geometry.h>0));
 }
});
test('the renamed masculine shirt retains saved item identity and has a sleeve on each side',()=>{
 const shirt=boutiqueClothing.find(v=>v.name==='Regata verão elétrico'&&v.part==='camisa');
 assert(shirt);
 assert.equal(shirt.displayName,'Camiseta verão elétrico');
 for(const side of ['esquerda','direita']){
   const id=shirt.id.replace(/_camisa$/,'_manga_'+side);
   assert(boutiqueClothing.some(v=>v.id===id),id);
 }
});
