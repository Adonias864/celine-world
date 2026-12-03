import test from "node:test";
import assert from "node:assert/strict";
import {furnitureOffset} from "../assets/home-furniture-move.mjs";
test("saved furniture uses bounded relative coordinates",()=>{
 assert.deepEqual(furnitureOffset([-.69,.22]),[-.69,.22]);
 for(const bad of [null,{},[.1],[".2",.1],[Infinity,0],[0,NaN],[1.1,-1],[.1,.2,.3]])assert.deepEqual(furnitureOffset(bad),[0,0]);
});
