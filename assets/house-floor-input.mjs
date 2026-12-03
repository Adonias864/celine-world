/*
 * A floor change replaces all the hit targets under the finger. Some touch
 * browsers can still send a delayed compatibility click to the new floor.
 * Accept the next pointer click only if its press began on that same control
 * after the transition. Keyboard and assistive activation need no press.
 */
const controlAt=target=>target?.closest?.('button, a, input, select, textarea, [role="button"]')||target;
export function bindHouseFloorInput(scene){
 let armed=false,pressed=null;
 function start(event){
   if(armed&&event.button===0&&event.isPrimary!==false)pressed=controlAt(event.target);
 }
 function cancel(){pressed=null;}
 function click(event){
   if(!armed)return;
   if(event.detail===0&&!event.pointerType&&!event.sourceCapabilities?.firesTouchEvents)return;
   if(pressed&&pressed===controlAt(event.target)){
     armed=false;pressed=null;
     return;
   }
   event.preventDefault();
   event.stopImmediatePropagation();
 }
 scene.addEventListener("pointerdown",start,true);
 scene.addEventListener("pointercancel",cancel,true);
 scene.addEventListener("click",click,true);
 return {
   floorChanged(){armed=true;pressed=null;},
   dispose(){
     scene.removeEventListener("pointerdown",start,true);
     scene.removeEventListener("pointercancel",cancel,true);
     scene.removeEventListener("click",click,true);
   }
 };
}
