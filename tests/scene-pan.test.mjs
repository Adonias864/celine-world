import test from "node:test";
import assert from "node:assert/strict";
import {bindScenePan} from "../assets/scene-pan.mjs";

function fixture(canStart=()=>true,context){
 const win=new EventTarget();
 globalThis.window=win;
 const view=new EventTarget(),classes=new Set();
 Object.assign(view,{
   clientWidth:400,scrollWidth:1000,scrollLeft:100,owner:null,
   classList:classes,
   getBoundingClientRect:()=>({width:400}),
   scrollTo({left}){this.scrollLeft=Math.min(600,Math.max(0,left));},
   setPointerCapture(id){this.owner=id;},
   hasPointerCapture(id){return this.owner===id;},
   releasePointerCapture(){this.owner=null;}
 });
 classes.remove=classes.delete;
 const send=(name,x=200,y=100,props={})=>{
   const e=new Event(name,{cancelable:true});
   Object.assign(e,{pointerId:4,button:0,clientX:x,clientY:y,detail:1,...props});
   view.dispatchEvent(e);
   return e.defaultPrevented;
 };
 return {view,send,dispose:bindScenePan(view,{canStart,context})};
}

test("scene swipes capture only after horizontal intent and never tap a control",()=>{
 const {view,send,dispose}=fixture();
 assert.equal(send("pointerdown"),false);
 assert.equal(send("pointermove",197,98),false);
 assert.equal(send("pointermove",175,151),false);
 assert.equal(view.scrollLeft,100);
 assert.equal(send("pointermove",130,103),true);
 assert.equal(view.owner,4);
 assert.equal(view.scrollLeft,170);
 assert.equal(send("pointerup",116,104),true);
 assert.equal(view.scrollLeft,184);
 assert.equal(view.owner,null);
 assert.equal(send("click",116,104,{detail:0}),false);
 assert.equal(send("click",116,104),true);
 assert.equal(send("pointerdown"),false);
 assert.equal(send("pointerup",198,99),false);
 assert.equal(send("click"),false);
 dispose();
 assert.equal(view.classList.has("cw-scene-pan"),false);
});
test("an actor drag is not intercepted and a cancelled swipe does not poison the next tap",()=>{
 const {view,send,dispose}=fixture(e=>e.blockPan!==true);
 send("pointerdown",200,100,{blockPan:true});
 assert.equal(send("pointermove",100,100),false);
 assert.equal(view.scrollLeft,100);
 send("pointerup",100);
 send("pointerdown");
 assert.equal(send("pointermove",150),true);
 send("pointercancel");
 assert.equal(view.owner,null);
 send("pointerdown");
 assert.equal(send("pointerup"),false);
 assert.equal(send("click"),false);
 dispose();
});

test("a tap does not leak through when the floor or scene changes beneath it",()=>{
 let room="ground";
 const {send,dispose}=fixture(()=>true,()=>room);
 assert.equal(send("click"),true);
 send("pointerdown");
 assert.equal(send("pointerup"),false);
 room="upper";
 assert.equal(send("click"),true);
 send("pointerdown");
 assert.equal(send("pointerup"),false);
 assert.equal(send("click"),false);
 dispose();
});
