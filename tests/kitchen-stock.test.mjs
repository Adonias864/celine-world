import test from "node:test";
import assert from "node:assert/strict";
import {changeKitchenStock,kitchenKeyFor,readKitchenStock,kitchenCatalog} from "../assets/kitchen.js";

test("fresh and dry goods have a known compartment",()=>{
 assert.equal(kitchenCatalog[kitchenKeyFor("🥛")][1],"fridge");
 assert.equal(kitchenCatalog[kitchenKeyFor("🍞")][1],"pantry");
 assert.equal(kitchenKeyFor("🧸"),undefined);
});
test("purchased portions accumulate and the last serving removes the entry",()=>{
 const from=Object.freeze({milk:1});
 assert.deepEqual(changeKitchenStock(from,{milk:2,bread:1}),{milk:3,bread:1});
 assert.deepEqual(changeKitchenStock({milk:3,bread:1},{milk:-1,bread:-1}),{milk:2});
 assert.deepEqual(changeKitchenStock({milk:1},{milk:-1}),{});
 assert.deepEqual(from,{milk:1});
});
test("rejects unavailable portions, corrupted amounts, and unsupported keys",()=>{
 assert.equal(changeKitchenStock({},{bread:-1}),null);
 assert.equal(changeKitchenStock({bread:999},{bread:1}),null);
 assert.equal(changeKitchenStock({},{bread:1.5}),null);
 assert.equal(changeKitchenStock({},JSON.parse('{"__proto__":1}')),null);
 assert.deepEqual(readKitchenStock({apple:3,bogus:9,bread:-1,milk:0,orange:1.5}),{apple:3});
});

import {serveKitchenUnit,finishKitchenServing,readKitchenState,updatePantryWithTable} from "../assets/kitchen.js";

test("one press moves exactly one portion from stock to the first slot",()=>{
 const previous=Object.freeze({banana:2,juice:1});
 const one=serveKitchenUnit(previous,"banana");
 assert.deepEqual(one,{banana:1,juice:1,table:{s0:"banana"}});
 assert.deepEqual(serveKitchenUnit(one,"banana"),{juice:1,table:{s0:"banana",s1:"banana"}});
 assert.deepEqual(previous,{banana:2,juice:1});
});
test("full table keeps the remaining food in its stock compartment",()=>{
 let state={banana:7};
 for(let i=0;i<6;i++)state=serveKitchenUnit(state,"banana");
 assert.equal(state.banana,1);
 assert.equal(serveKitchenUnit(state,"banana"),null);
 const withJuice=updatePantryWithTable(state,{juice:1});
 assert.deepEqual(withJuice.table,state.table);
});
test("eating from the table removes only its serving, not pantry stock",()=>{
 const input={banana:2,table:{s0:"banana",s2:"juice",s20:"apple",s4:"unknown"}};
 assert.deepEqual(readKitchenState(input),{banana:2,table:{s0:"banana",s2:"juice"}});
 assert.equal(finishKitchenServing(input,"s2","banana"),null);
 assert.deepEqual(finishKitchenServing(input,"s2","juice"),{banana:2,table:{s0:"banana"}});
 assert.deepEqual(finishKitchenServing({table:{s0:"juice"}},"s0","juice"),{});
});

test("a visitor cannot eat a replacement serving using a stale plate ticket",()=>{
 const initial={juice:2,berry:7};
 const first=serveKitchenUnit(initial,"juice","first-ticket");
 assert.deepEqual(first,{juice:1,berry:7,table:{s0:"juice"},tableTickets:{s0:"first-ticket"}});
 const taken=finishKitchenServing(first,"s0","juice","first-ticket");
 assert.deepEqual(taken,{juice:1,berry:7});
 const refilled=serveKitchenUnit(taken,"juice","second-ticket");
 assert.equal(finishKitchenServing(refilled,"s0","juice","first-ticket"),null);
 assert.deepEqual(updatePantryWithTable(refilled,{apple:3}).tableTickets,{s0:"second-ticket"});
 assert.deepEqual(finishKitchenServing(refilled,"s0","juice","second-ticket"),{berry:7});
});

test("meats enter the fridge and preserve their product identity when served", () => {
  const meats=[["🥩","steak"],["🍗","chicken"],["🌭","sausage"]];
  const stock=updatePantryWithTable({}, {steak:2,chicken:1,sausage:1});
  for(const [token,id] of meats){
    assert.equal(kitchenKeyFor(token),id);
    assert.deepEqual(kitchenCatalog[id],[token,"fridge"]);
  }
  assert.equal(readKitchenState(stock).steak,2);
  const served=serveKitchenUnit(stock,"steak");
  assert.deepEqual(readKitchenState(served),{steak:1,chicken:1,sausage:1,table:{s0:"steak"}});
});
