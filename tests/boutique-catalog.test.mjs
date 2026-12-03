import test from 'node:test';
import assert from 'node:assert/strict';
import {boutiqueClothing} from '../assets/boutique-clothing.mjs';
import {boutiqueShoes} from '../assets/boutique-shoes.mjs';
import {boutiqueGloves} from '../assets/boutique-gloves.mjs';

test('each collection has 30 distinct clothes and 30 complete shoe and glove pairs',()=>{
 const all=[...boutiqueClothing,...boutiqueShoes,...boutiqueGloves];
 assert.equal(new Set(all.map(v=>v.id)).size,all.length);
 for(const variants of [boutiqueClothing,boutiqueShoes,boutiqueGloves])for(const male of [true,false]){
   const byName=new Map();
   for(const v of variants.filter(v=>v.id.startsWith('mens1_')===male)){
     assert(v.boutiqueOnly&&v.geometry.w>0&&v.geometry.h>0&&v.occasion);
     assert.match(v.image,/^data:image\/svg\+xml/);
     const parts=byName.get(v.name)||new Set();parts.add(v.part);byName.set(v.name,parts);
   }
   assert.equal(byName.size,30);
   for(const parts of byName.values()){
     if(variants===boutiqueClothing)assert(parts.has('camisa')||parts.has('vestido'));
     if(variants===boutiqueShoes)assert(parts.has('sapato_esquerdo')&&parts.has('sapato_direito'));
     if(variants===boutiqueGloves)assert(parts.has('luva_esquerdo')&&parts.has('luva_direito'));
   }
 }
});
