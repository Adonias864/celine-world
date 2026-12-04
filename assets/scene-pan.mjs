// Background/scene gestures wait for horizontal intent before taking the
// pointer. A stationary tap still belongs to the original scenery control.
export function bindScenePan(viewport,{canStart=()=>true,context=()=>viewport}={}){
 const controller=new AbortController(),signal=controller.signal;
 const on=(target,name,handler)=>target.addEventListener(name,handler,{capture:true,signal});
 const consume=e=>{e.preventDefault();e.stopImmediatePropagation();};
 let press=null,suppressClick=false,tap=null;
 viewport.classList.add("cw-scene-pan");
 const reset=()=>{
   const old=press;press=null;
   if(old?.active&&viewport.hasPointerCapture(old.id)){
     try{viewport.releasePointerCapture(old.id);}catch{}
   }
 };
 function step(e,p){
   const dx=e.clientX-p.x,dy=e.clientY-p.y;
   if(!p.active){
     if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*.85)return false;
     p.active=true;suppressClick=true;
     if(e.type==="pointermove"){try{viewport.setPointerCapture(p.id);}catch{}}
   }
   viewport.scrollTo({left:p.left-dx*p.ratio,behavior:"instant"});
   return true;
 }
 // A scene can open/close on another control's release. Do not send the
 // generated click to a building or prop now underneath that same finger.
 on(window,"pointerdown",e=>{if(e.isPrimary!==false)tap=null;});
 on(viewport,"pointerdown",e=>{
   if(press||e.button!==0||e.isPrimary===false)return;
   suppressClick=false;tap={context:context()};
   if(viewport.scrollWidth<=viewport.clientWidth+1||!canStart(e))return;
   const rect=viewport.getBoundingClientRect();
   press={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,
     ratio:viewport.clientWidth/Math.max(rect.width,1),active:false};
 });
 on(viewport,"pointermove",e=>{if(press?.id===e.pointerId&&step(e,press))consume(e);});
 on(viewport,"pointerup",e=>{
   if(press?.id!==e.pointerId)return;
   if(step(e,press))consume(e);
   reset();
 });
 on(viewport,"pointercancel",e=>{if(press?.id===e.pointerId)reset();});
 on(viewport,"lostpointercapture",e=>{if(e.target===viewport&&press?.id===e.pointerId)reset();});
 on(viewport,"click",e=>{
   if(e.detail===0)return;
   const start=tap;tap=null;
   if(suppressClick||!start||start.context!==context())consume(e);
   suppressClick=false;
 });
 on(window,"pointerup",e=>{if(press?.id===e.pointerId&&!viewport.contains(e.target))reset();});
 on(window,"blur",e=>{if(e.target===window){tap=null;reset();}});
 return ()=>{reset();controller.abort();viewport.classList.remove("cw-scene-pan");};
}
