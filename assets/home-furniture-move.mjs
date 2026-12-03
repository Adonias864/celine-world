// Dedicated keys, separate from the older numerical furniture list and the pantry.
const pieces={
 wardrobe:[".room-cabinet","Guarda-roupa"],
 fridge:['[data-kitchen-unit="fridge"]',"Geladeira"],
 coffeeTable:[".cut-coffee-table","Mesinha de centro"],
 stove:['[data-kitchen-unit="stove"]',"Fogão"],
 sink:[".cut-sink","Pia"],
 cupboards:[".cut-cupboards","Armário da cozinha"],
 pantry:['[data-kitchen-unit="pantry"]',"Despensa"],
 dining:[".home-dining","Mesa e cadeiras"],
 bed:[".room-bed","Cama"],
 sofa:[".room-sofa","Sofá"],
 dresser:[".room-nightstand","Cômoda"],
 rug:[".room-rug","Tapete"],
 plant:[".room-plant","Planta"],
 desk:[".friend-desk","Escrivaninha"],
 toyBox:[".toy-box","Caixa de brinquedos"],
 catBed:[".cat-bed","Caminha do gato"],
 entryCabinet:[".hm-ground-hall","Armário da entrada"],
 upperSofa:[".hm-upper-seat","Sofá do andar de cima"],
 upperBookcase:[".hm-upper-books","Estante do andar de cima"],
 upperRug:[".hm-upper-runner","Tapete do andar de cima"],
 wallShelf:[".cut-shelf","Prateleira"],
 wallPicture:[".hm-signature","Decoração da casa"],
 upperPicture:[".hm-upper-shelf","Quadro do andar de cima"]
};
export const furnitureOffset=value=>Array.isArray(value)&&value.length===2&&
 value.every(n=>typeof n==="number"&&Number.isFinite(n)&&Math.abs(n)<=1)?value:[0,0];
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
const readPosition=node=>{
 const values=node.dataset.homeFurniture==="dining"?
  ["--cw-dining-x","--cw-dining-y"].map(key=>node.style.getPropertyValue(key)):
  node.style.translate.split(/\s+/);
 return [parseFloat(values[0])||0,parseFloat(values[1])||0];
};
const measure=(scene,node)=>{
 const room=scene.getBoundingClientRect(),box=node.getBoundingClientRect();
 if(!box.width||!box.height||!room.width||!room.height)return null;
 const sx=room.width/Math.max(1,scene.clientWidth),sy=room.height/Math.max(1,scene.clientHeight);
 const previous=readPosition(node);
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
function doorOverlap(scene,node){
 if(["rug","upperRug"].includes(node.dataset.homeFurniture))return 0;
 const a=node.getBoundingClientRect();
 return [...scene.querySelectorAll(":scope > .cw-street-door,:scope > .cw-hygiene-entry,:scope > .hm-stairway > .hm-stair")].reduce((area,door)=>{
   const r=door.getBoundingClientRect();
   if(!r.width||!r.height)return area;
   return area+Math.max(0,Math.min(a.right,r.right-6)-Math.max(a.left,r.left+6))*
     Math.max(0,Math.min(a.bottom,r.bottom-6)-Math.max(a.top,r.top+6));
 },0);
}
export function bindMovableFurnishings(scene,{canMove,read,readLegacy=()=>undefined,write,status,dragPointer,onMove=()=>{},onDiscard=()=>false,extraEntries=[]}){
 for(const selector of [".cut-coffee-table",".cut-cupboards",".cut-shelf"]){
  const piece=scene.querySelector(selector);
  if(piece)scene.append(piece); // Give each piece its own stacking/hit area.
 }
 const entries=Object.entries(pieces).flatMap(([key,[selector,name]])=>{
   const node=scene.querySelector(selector);if(!node)return [];
   node.dataset.homeFurniture=key;
   node.dataset.furnitureName=name;
   return [{node,key,name}];
 });
 const existing=new Set(entries.map(entry=>entry.node));
 for(const entry of extraEntries){
   if(!entry?.node||existing.has(entry.node)||!entry.key||!scene.contains(entry.node))continue;
   entry.node.dataset.homeFurniture=entry.key;
   entry.node.dataset.furnitureName=entry.name;
   existing.add(entry.node);entries.push(entry);
 }
 const releases=[];
 const render=(node,key,x,y)=>{
   const [oldX,oldY]=readPosition(node);
   position(node,x,y);
   onMove(key,x-oldX,y-oldY,node);
 };
 for(const {node,key,name} of entries){
   let state=null;
   function stop(restore){
     if(!state)return;
     if(restore)render(node,key,...state.previous);
     node.classList.remove("cw-furniture-dragging");state=null;
   }
   releases.push(dragPointer(node,{
     edgePan:true,
     start:event=>{
       if(!canMove()||event.target.closest("[data-home-furniture]")!==node)return false;
       const m=measure(scene,node);if(!m)return false;
       state={...m,x:event.clientX,y:event.clientY,current:m.previous,moved:false,doorOverlap:doorOverlap(scene,node)};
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
       render(node,key,...state.current);
     },
     end:event=>{
       if(!state)return;
       if(!state.moved||!canMove()){stop(true);return;}
       if(onDiscard(node,event)){stop(false);return;}
       if(doorOverlap(scene,node)>state.doorOverlap+8){stop(true);status("Deixe a passagem livre para colocar este móvel.");return;}
       const [x,y]=state.current;
       write(key,[limit(x/Math.max(1,scene.clientWidth),-1,1),limit(y/Math.max(1,scene.clientHeight),-1,1)],node);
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
       const [x,y]=furnitureOffset(offsets[key]??readLegacy(node));
       const next=[limit(x*scene.clientWidth,...m.bounds[0]),limit(y*scene.clientHeight,...m.bounds[1])];
       if(Math.abs(next[0]-m.previous[0])>.02||Math.abs(next[1]-m.previous[1])>.02){
         render(node,key,...next);
         if(key==="wardrobe"&&node.dataset.bedroomFloor==="upper"&&doorOverlap(scene,node)>8)render(node,key,0,0);
       }
     }
   },
   dispose(){for(const release of releases)release();}
 };
}
