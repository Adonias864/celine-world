import test from "node:test";
import assert from "node:assert/strict";
import {bindHouseFloorInput} from "../assets/house-floor-input.mjs";

const fixture=()=>{
 const listeners=new Map();
 const scene={
  addEventListener:(name,fn,capture)=>{assert.equal(capture,true);listeners.set(name,fn);},
  removeEventListener:(name,fn,capture)=>{assert.equal(capture,true);assert.equal(listeners.get(name),fn);listeners.delete(name);}
 };
 return {listeners,gate:bindHouseFloorInput(scene)};
};
const input=(listeners,name,props)=>{
 const event={detail:1,pointerType:"touch",button:0,isPrimary:true,
   preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},
   ...props};
 listeners.get(name)(event);
 return !!(event.prevented&&event.stopped);
};
test("a delayed touch click is blocked until the new floor receives a matching press",()=>{
 const {listeners,gate}=fixture();
 const stairs={}, fridge={}, pantry={};
 input(listeners,"pointerdown",{target:stairs});
 gate.floorChanged();
 assert.equal(input(listeners,"click",{target:fridge}),true);
 input(listeners,"pointerdown",{target:pantry});
 assert.equal(input(listeners,"click",{target:fridge}),true);
 assert.equal(input(listeners,"click",{target:pantry}),false);
});
test("keyboard activation and cleanup do not disable the fresh-touch requirement",()=>{
 const {listeners,gate}=fixture(), fridge={};
 gate.floorChanged();
 assert.equal(input(listeners,"click",{target:fridge,detail:0,pointerType:""}),false);
 assert.equal(input(listeners,"click",{target:fridge,detail:0,pointerType:"",sourceCapabilities:{firesTouchEvents:true}}),true);
 input(listeners,"pointerdown",{target:fridge});
 input(listeners,"pointercancel",{target:fridge});
 assert.equal(input(listeners,"click",{target:fridge}),true);
 input(listeners,"pointerdown",{target:fridge});
 assert.equal(input(listeners,"click",{target:fridge}),false);
 gate.dispose();
 assert.equal(listeners.size,0);
});
