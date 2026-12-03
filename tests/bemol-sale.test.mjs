import test from 'node:test';
import assert from 'node:assert/strict';
import {bemolProducts,bemolProduct} from '../assets/bemol-products.mjs';
import {bemolDeliveries,putBemolDelivery,keepBemolDeliveries} from '../assets/bemol-sale.mjs';

test('the catalog has selectable TVs, kitchen appliances, furniture and room electronics',()=>{
 assert.equal(bemolProducts.length,38);
 assert.equal(new Set(bemolProducts.map(row=>row.id)).size,bemolProducts.length);
 const tvs=bemolProducts.filter(row=>row.slot==='tv');
 assert.equal(tvs.length,6);
 assert.equal(new Set(tvs.map(row=>row.size)).size,6);
 for(const row of bemolProducts){
   assert.equal(bemolProduct(row.id),row);
   assert.match(row.art,/^<svg/);
   assert.deepEqual(putBemolDelivery({},row).bemolDeliveries,{[row.slot]:row.id});
 }
});
test('one delivery replaces its equivalent without moving anything else or touching other houses',()=>{
 const before={movableFurniture:{bemol_tv:[.07,.04],fridge:[.01,-.03]},petMess:{updated:10},bemolDeliveries:{sofa:'sofa-lagoa'}};
 const other={bemolDeliveries:{tv:'tv-retro'}};
 const first=putBemolDelivery(before,bemolProduct('tv'));
 const last=putBemolDelivery(first,bemolProduct('tv-cinema'));
 assert.deepEqual(last.bemolDeliveries,{sofa:'sofa-lagoa',tv:'tv-cinema'});
 assert.deepEqual(last.movableFurniture,before.movableFurniture);
 assert.deepEqual(last.petMess,before.petMess);
 assert.deepEqual(before.bemolDeliveries,{sofa:'sofa-lagoa'});
 assert.deepEqual(other.bemolDeliveries,{tv:'tv-retro'});
});
test('an older decoration save does not erase a newer purchase',()=>{
 const stale={bemolDeliveries:{tv:'tv-retro'},movableFurniture:{bemol_tv:[.2,.1]}};
 const cloud={bemolDeliveries:{tv:'tv-cinema',fridge:'fridge-retro'}};
 assert.deepEqual(keepBemolDeliveries(cloud,stale),{bemolDeliveries:cloud.bemolDeliveries,movableFurniture:stale.movableFurniture});
 assert.deepEqual(bemolDeliveries({tv:'tv',sofa:['sofa'], bad:null}),{tv:'tv'});
});
