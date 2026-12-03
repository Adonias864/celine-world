import test from "node:test";
import assert from "node:assert/strict";
import {depthLayer} from "../assets/world-depth.mjs";

test("depth follows ground contact regardless of viewport size or position",()=>{
 assert.ok(depthLayer(340,100,300)>depthLayer(270,100,300));
 assert.equal(depthLayer(190,50,200),depthLayer(420,0,600));
});
test("seat and foreground artwork share the furniture anchor",()=>{
 const depth=offset=>depthLayer(200,0,300,offset);
 assert.ok(depth(0)<depth(1)&&depth(1)<depth(2)&&depth(2)<depth(3));
 assert.ok(depth(4)<depthLayer(206,0,300,0));
});
