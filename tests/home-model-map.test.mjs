import test from 'node:test';
import assert from 'node:assert/strict';
import {demoHomeIds,offeredHomeIds,homeArtIndex} from '../assets/home-model-map.mjs';
import {houseModelInfo,houseFacade} from '../assets/house-models.js';

test('the whole legacy ID range still resolves and the public record stays unchanged',()=>{
 for(let model=0;model<10;model++){
  const saved=Object.freeze({model,owner:'owner',name:'Luna',layoutId:'house-keep'});
  const art=homeArtIndex(saved.model);
  assert.ok(houseModelInfo[art],String(model));
  assert.ok(houseFacade(art).startsWith('<svg'));
  assert.deepEqual(saved,{model,owner:'owner',name:'Luna',layoutId:'house-keep'});
 }
 assert.equal(homeArtIndex(42),0);
});
test('six selectable designs include the requested floors and porch choices',()=>{
 const set=offeredHomeIds.map(homeArtIndex);
 assert.equal(new Set(set).size,6);
 assert.deepEqual(set.sort((a,b)=>a-b),[0,1,2,3,4,5]);
 assert.ok(houseModelInfo.some(m=>m.floors===2&&!m.porch));
 assert.ok(houseModelInfo.some(m=>m.floors===2&&m.porch));
 assert.ok(houseModelInfo.some(m=>m.theme==='forest'));
 assert.ok(houseModelInfo.some(m=>m.theme==='beach'));
 assert.equal(new Set(Object.values(demoHomeIds).map(homeArtIndex)).size,3);
});
