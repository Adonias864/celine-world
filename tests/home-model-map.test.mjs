import test from 'node:test';
import assert from 'node:assert/strict';
import {demoHomeIds,offeredHomeIds,homeArtIndex,homeCollections,maxHomeModelId} from '../assets/home-model-map.mjs';
import {houseModelInfo,houseFacade} from '../assets/house-models.js';

test('the whole legacy ID range still resolves and the public record stays unchanged',()=>{
 const legacyMapping=[0,4,1,3,2,5,4,1,5,0];
 for(let model=0;model<10;model++){
  const saved=Object.freeze({model,owner:'owner',name:'Luna',layoutId:'house-keep'});
  const art=homeArtIndex(saved.model);
  assert.equal(art,legacyMapping[model]);
  assert.ok(houseModelInfo[art],String(model));
  assert.ok(houseFacade(art).startsWith('<svg'));
  assert.deepEqual(saved,{model,owner:'owner',name:'Luna',layoutId:'house-keep'});
 }
 assert.equal(homeArtIndex(42),0);
});
test('original six and ten new designs have unique art and categories',()=>{
 const set=offeredHomeIds.map(homeArtIndex);
 assert.equal(new Set(set).size,16);
 assert.equal(maxHomeModelId,19);
 assert.deepEqual(homeCollections.map(s=>s.ids.length),[6,5,5]);
 assert.equal(houseModelInfo.length,16);
 assert.equal(new Set(set.map(houseFacade)).size,16);
 for(const art of set){const svg=houseFacade(art);assert.match(svg,/hm-glass/);assert.doesNotMatch(svg,/undefined|NaN/);}
 assert.deepEqual(set.sort((a,b)=>a-b),Array.from({length:16},(_,i)=>i));
 assert.ok(houseModelInfo.some(m=>m.floors===2&&!m.porch));
 assert.ok(houseModelInfo.some(m=>m.floors===2&&m.porch));
 assert.ok(houseModelInfo.some(m=>m.theme==='forest'));
 assert.ok(houseModelInfo.some(m=>m.theme==='beach'));
 assert.equal(new Set(Object.values(demoHomeIds).map(homeArtIndex)).size,3);
});
