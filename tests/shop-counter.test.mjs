import test from "node:test";
import assert from "node:assert/strict";
import {shopCounter} from "../assets/shop-counter.mjs";
test("each shop has its own glass counter and only the market has an animated scanner",()=>{
 const styles=["boutique","market","bemol","pets"];
 const counters=styles.map(shopCounter);
 assert.equal(new Set(counters).size,styles.length);
 for(const [i,art] of counters.entries()){
  assert.match(art,new RegExp('id="cw-counter-'+styles[i]+'-glass"'));
  assert.match(art,/aria-hidden="true"/);
  assert.equal(art.includes("market-laser"),styles[i]==="market");
 }
 assert.equal(shopCounter("__proto__"),"");
});
