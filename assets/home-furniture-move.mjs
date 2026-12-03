// Dedicated keys, separate from the older numerical furniture list and the pantry.
const pieces={
 wardrobe:[".room-cabinet","Guarda-roupa"],
 fridge:['[data-kitchen-unit="fridge"]',"Geladeira"],
 coffeeTable:[".cut-coffee-table","Mesinha de centro"],
 stove:['[data-kitchen-unit="stove"]',"Fogão"],
 sink:[".cut-sink","Pia"],
 cupboards:[".cut-cupboards","Armário da cozinha"],
 pantry:['[data-kitchen-unit="pantry"]',"Despensa"],
 dining:[".home-dining","Mesa e cadeiras"]
};
export const furnitureOffset=value=>Array.isArray(value)&&value.length===2&&
 value.every(n=>typeof n==="number"&&Number.isFinite(n)&&Math.abs(n)<=1)?value:[0,0];
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
const measure=(scene,node)=>{
 const room=scene.getBoundingClientRect(),box=node.getBoundingClientRect();
 if(!box.width||!box.height||!room.width||!room.height)return null;
 const sx=room.width/Math.max(1,scene.clientWidth),sy=room.height/Math.max(1,scene.clientHeight);
 const [x,y]=(node.dataset.homeFurniture==="dining"?
  ["--cw-dining-x","--cw-dining-y"].map(key=>node.style.getPropertyValue(key)):
  node.style.translate.split(/\s+/)).map(v=>parseFloat(v)||0);
 const previous=[x||0,y||0];
 const bounds=[
  [previous[0]+(room.left-box.left+3)/sx,previous[0]+(room.right-box.right-3)/sx],
  [previous[1]+(room.top-box.top+3)/sy,previous[1]+(room.bottom-box.bottom-3)/sy]
 ];
 return {room,previous,sx,sy,bounds};
};
function position(node,x,y){
 if(node.dataset.homeFurniture==="dining"){
  // Keep the group in its original stacking order: chairs behind the
  // characters, tabletop in front and food hit targets above both.
  node.style.setProperty("--cw-dining-x",x+"px");
  node.style.setProperty("--cw-dining-y",y+"px");
 }else node.style.translate=`${x}px ${y}px`;
}
function overlapsDoor(scene,node){
 const a=node.getBoundingClientRect();
 return [...scene.querySelectorAll(":scope > .cw-street-door,:scope > .cw-hygiene-entry,:scope > .hm-stairway > .hm-stair")].some(door=>{
   const r=door.getBoundingClientRect();
   return r.width>0&&r.height>0&&a.left<r.right-7&&a.right>r.left+7&&a.top<r.bottom-7&&a.bottom>r.top+7;
 });
}
export function bindMovableFurnishings(scene,{canMove,read,write,status,dragPointer,onMove=()=>{}}){
 for(const selector of [".cut-coffee-table",".cut-cupboards"]){
  const piece=scene.querySelector(selector);
  if(piece)scene.append(piece); // Give each piece its own stacking/hit area.
 }
 const entries=Object.entries(pieces).flatMap(([key,[selector,name]])=>{
   const node=scene.querySelector(selector);if(!node)return [];
   node.dataset.homeFurniture=key;
   return [{node,key,name}];
 });
 const releases=[];
 for(const {node,key,name} of entries){
   let state=null;
   function stop(restore){
     if(!state)return;
     if(restore){position(node,...state.previous);onMove(key);}
     node.classList.remove("cw-furniture-dragging");state=null;
   }
   releases.push(dragPointer(node,{
     edgePan:true,
     start:event=>{
       if(!canMove())return false;
       const m=measure(scene,node);if(!m)return false;
       state={...m,x:event.clientX,y:event.clientY,current:m.previous,moved:false};
       node.classList.add("cw-furniture-dragging");
     },
     move:event=>{
       if(!state||!canMove())return;
       const room=scene.getBoundingClientRect();
       const dx=(event.clientX-state.x+state.room.left-room.left)/state.sx;
       const dy=(event.clientY-state.y+state.room.top-room.top)/state.sy;
       if(!state.moved&&Math.hypot(dx,dy)<5)return;
       state.moved=true;
       const {bounds,previous}=state;
       state.current=[limit(previous[0]+dx,...bounds[0]),limit(previous[1]+dy,...bounds[1])];
       position(node,...state.current);onMove(key);
     },
     end:()=>{
       if(!state)return;
       if(!state.moved||!canMove()){stop(true);return;}
       if(overlapsDoor(scene,node)){stop(true);status("Deixe a passagem livre para colocar este móvel.");return;}
       const [x,y]=state.current;
       write(key,[limit(x/Math.max(1,scene.clientWidth),-1,1),limit(y/Math.max(1,scene.clientHeight),-1,1)]);
       stop(false);status(name+": posição salva!");
     },
     cancel:()=>stop(true)
   }));
 }
 return {
   restore(){
     const offsets=read()||{};
     for(const {node,key} of entries){
       if(node.classList.contains("cw-furniture-dragging"))continue;
       const m=measure(scene,node);if(!m)continue;
       const [x,y]=furnitureOffset(offsets[key]);
       const next=[limit(x*scene.clientWidth,...m.bounds[0]),limit(y*scene.clientHeight,...m.bounds[1])];
       if(Math.abs(next[0]-m.previous[0])>.02||Math.abs(next[1]-m.previous[1])>.02){
         position(node,...next);
         if(key==="wardrobe"&&node.dataset.bedroomFloor==="upper"&&overlapsDoor(scene,node))position(node,0,0);
         onMove(key);
       }
     }
   },
   dispose(){for(const release of releases)release();}
 };
}
