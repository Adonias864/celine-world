import test from "node:test";
import assert from "node:assert/strict";
import {mealDuration,mealMotion} from "../assets/meal-motion.mjs";
test("the food is picked up before the first bite and shrinks only by bites",()=>{
 assert.equal(mealMotion("bite",200).grip,0);
 assert.equal(mealMotion("bite",700).grip,1);
 assert.equal(mealMotion("bite",735).mouth,"bite");
 assert.equal(mealMotion("bite",1005).mouth,"closed");
 assert.ok(mealMotion("bite",940).portion<mealMotion("bite",734).portion);
 assert.equal(mealMotion("bite",mealDuration).portion,0);
});
test("the milk carton tilts, the juice drinks through a straw, and both lower after sipping",()=>{
 const milk=mealMotion("spout",900),carton=mealMotion("carton",900);
 assert.ok(milk.tilt<-30);
 assert.equal(milk.mouth,"sip");
 assert.equal(carton.tilt,0);
 assert.equal(mealMotion("spout",1700).mouth,"idle");
 assert.equal(mealMotion("spout",mealDuration).alpha,0);
 assert.equal(mealMotion("carton",900,true).grip,1);
});

import {mealArm} from "../assets/meal-motion.mjs";
test("the two arm segments stay the same length even at the farthest plate",()=>{
 const shoulder={x:100,y:120},upper=11,lower=10;
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 for(const target of [{x:400,y:230},{x:60,y:90},{x:100,y:120},{x:108,y:130},{x:104,y:104}]){
  const {elbow,hand}=mealArm(shoulder,target,upper,lower);
  assert.ok(Math.abs(distance(shoulder,elbow)-upper)<1e-8);
  assert.ok(Math.abs(distance(elbow,hand)-lower)<1e-8);
  assert.ok(distance(shoulder,hand)<upper+lower);
 }
});
