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
