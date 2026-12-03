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
test("only the glass tilts, and drinks lower the container after sipping",()=>{
 const glass=mealMotion("glass",900),carton=mealMotion("carton",900);
 assert.ok(glass.tilt<-30);
 assert.equal(glass.mouth,"sip");
 assert.equal(carton.tilt,0);
 assert.ok(glass.drip<1);
 assert.equal(mealMotion("glass",1700).mouth,"idle");
 assert.equal(mealMotion("glass",mealDuration).alpha,0);
 assert.equal(mealMotion("carton",900,true).grip,1);
});
