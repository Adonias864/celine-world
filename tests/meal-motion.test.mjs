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
