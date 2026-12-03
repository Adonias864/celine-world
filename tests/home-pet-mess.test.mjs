import test from "node:test";
import assert from "node:assert/strict";
import {readPetMess,accruePetMess,choosePetMessPoint,safePetMessPoint,PET_MESS_INTERVAL} from "../assets/home-pet-mess.mjs";

test("each full 20 active minutes queues another mess only for a pet's floor",()=>{
 const state=readPetMess(null);
 assert.equal(PET_MESS_INTERVAL,1200000);
 assert.equal(accruePetMess(state,PET_MESS_INTERVAL-1,"ground"),0);
 assert.equal(accruePetMess(state,PET_MESS_INTERVAL,"street"),0);
 assert.equal(accruePetMess(state,1,"ground"),1);
 assert.equal(accruePetMess(state,PET_MESS_INTERVAL,"upper"),1);
 assert.deepEqual(state.pending,{ground:1,upper:1});
 assert.equal(state.progress,0);
});
test("new points are separate, clear of furniture, and truly on the ground",()=>{
 const measure={w:920,h:288,ground:184,obstacles:[{left:0,right:145,top:175,bottom:272},{left:360,right:560,top:170,bottom:244}],view:[0,512]};
 const a=choosePetMessPoint(measure,1),used=[a],b=choosePetMessPoint({...measure,used},2);
 assert.ok(a&&b);
 assert.ok(safePetMessPoint(a.x,a.y,measure));
 assert.ok(safePetMessPoint(b.x,b.y,{...measure,used}));
 assert.equal(safePetMessPoint(a.x,a.y,{...measure,used}),false);
 assert.equal(safePetMessPoint(95,235,measure),false);
 assert.equal(safePetMessPoint(180,176,measure),false);
 assert.equal(choosePetMessPoint({...measure,obstacles:[{left:0,top:0,right:920,bottom:288}]},3),null);
});
test("the house retains leftovers and already collected sacks after loading",()=>{
 const src={messes:{0:{id:8,x:.2,y:.9,level:"ground"}},bags:[{id:9,level:"upper",actor:1}],progress:17000,pending:{ground:1}};
 const state=readPetMess(src);
 assert.equal(state.serial,9);
 assert.equal(state.progress,17000);
 assert.equal(state.pending.ground,1);
 assert.deepEqual(state.messes,[src.messes[0]]);
 assert.deepEqual(state.bags,src.bags);
});
