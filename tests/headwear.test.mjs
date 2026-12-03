import test from "node:test";
import assert from "node:assert/strict";
import {hatVariants} from "../assets/wardrobe-hats.mjs";

test("headwear includes exactly five original designs per selector",()=>{
 const masculine=hatVariants.filter(v=>v.id.startsWith("mens1_"));
 const feminine=hatVariants.filter(v=>v.id.startsWith("celine_"));
 assert.equal(masculine.length,5);
 assert.equal(feminine.length,5);
 assert.equal(new Set(hatVariants.map(v=>v.image)).size,10);
 for(const hat of hatVariants){
  assert.equal(hat.part,"chapeu");
  assert.equal(hat.geometry.x+hat.geometry.w/2,260);
  assert.ok(hat.geometry.y>=0&&hat.geometry.y+hat.geometry.h<150);
  assert.match(decodeURIComponent(hat.image),/^data:image\/svg\+xml,<svg /);
 }
});
