import test from "node:test";
import assert from "node:assert/strict";
import {depthLayer,visiblePetLayer} from "../assets/world-depth.mjs";

test("depth follows ground contact regardless of viewport size or position",()=>{
 assert.ok(depthLayer(340,100,300)>depthLayer(270,100,300));
 assert.equal(depthLayer(190,50,200),depthLayer(420,0,600));
});
test("seat and foreground artwork share the furniture anchor",()=>{
 const depth=offset=>depthLayer(200,0,300,offset);
 assert.ok(depth(0)<depth(1)&&depth(1)<depth(2)&&depth(2)<depth(3));
 assert.ok(depth(4)<depthLayer(206,0,300,0));
});

test("loose pets render in front only when scenery would cover them",()=>{
 const pet={left:25,right:40,top:40,bottom:55};
 const sofa={left:20,right:60,top:20,bottom:70};
 const shelf={left:4,right:24,top:20,bottom:70};
 assert.equal(visiblePetLayer(pet,220,[[sofa,430],[shelf,530]]),431);
 assert.equal(visiblePetLayer(pet,500,[[sofa,430],[shelf,530]]),500);
 assert.equal(visiblePetLayer(pet,220,[[shelf,530]]),220);
 assert.equal(visiblePetLayer(pet,220,[[sofa,430],[sofa,440]]),441);
});
