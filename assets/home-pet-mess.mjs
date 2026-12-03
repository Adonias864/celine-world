export const PET_MESS_INTERVAL=20*60*1000;
export const PET_MESS_TICK=1000;
const floors=["ground","upper"];
const levelOf=value=>value==="upper"?"upper":"ground";
const number=(n,hi)=>Number.isFinite(n)?Math.max(0,Math.min(hi,n)):0;
const list=value=>Array.isArray(value)?value:value&&typeof value==="object"?Object.values(value):[];
export function readPetMess(value){
 const ids=new Set();
 const rows=(items,bag)=>list(items).flatMap(row=>{
  if(!row||!Number.isSafeInteger(row.id)||row.id<1||ids.has(row.id))return [];
  if(!bag&&(!Number.isFinite(row.x)||!Number.isFinite(row.y)))return [];
  ids.add(row.id);
  return [{id:row.id,level:levelOf(row.level),...(bag?{actor:Number.isSafeInteger(row.actor)?row.actor:0}:{x:number(row.x,1),y:number(row.y,1)})}];
 });
 const messes=rows(value?.messes,false),bags=rows(value?.bags,true);
 return {
  progress:number(value?.progress,PET_MESS_INTERVAL-1),
  serial:Math.max(0,Number.isSafeInteger(value?.serial)?value.serial:0,...ids),
  updated:Math.floor(number(value?.updated,Number.MAX_SAFE_INTEGER)),
  pending:Object.fromEntries(floors.map(level=>[level,Math.floor(number(value?.pending?.[level],1e7))])),
  messes,bags
 };
}
export function accruePetMess(state,elapsed,level){
 if(!floors.includes(level)||!Number.isFinite(elapsed)||elapsed<=0)return 0;
 const total=state.progress+elapsed,count=Math.floor(total/PET_MESS_INTERVAL);
 state.progress=total%PET_MESS_INTERVAL;
 state.pending[level]+=count;
 return count;
}
// All measurements are in rendered pixels, independent of the saved scene scale.
const margin=22;
const boxAt=(x,y)=>({left:x-margin,right:x+margin,top:y-24,bottom:y+12});
const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
export function safePetMessPoint(x,y,{w,h,ground,obstacles=[],used=[]}){
 if(x<margin+3||x>w-margin-3||y-13<ground+3||y>h-18)return false;
 const area=boxAt(x,y);
 return !obstacles.some(rect=>overlaps(area,rect))&&!used.some(other=>Math.abs(x-other.x)<44&&Math.abs(y-other.y)<30);
}
export function choosePetMessPoint(measure,seed=0,origin=null){
 const {w,h,ground,view=[0,w],crowd=[]}=measure;
 const spaces=[];
 // Include the very front strip even on short landscape phones. The finer
 // grid finds narrow gaps without letting two marks share the same space.
 const rows=[h-20];
 for(let y=ground+22;y<h-25;y+=20)rows.push(y);
 for(const y of rows)for(let x=margin+7;x<=w-margin-3;x+=28){
  if(!safePetMessPoint(x,y,measure))continue;
  const visible=x>=view[0]+margin&&x<=view[1]-margin;
  const crowded=crowd.some(rect=>overlaps(boxAt(x,y),rect));
  const score=origin?Math.hypot(origin.x-x,origin.y-y):
    (visible?0:10000)+(crowded?1200:0)+((x*83+y*61+seed*173)%997);
  spaces.push({x,y,score});
 }
 spaces.sort((a,b)=>a.score-b.score);
 return spaces[0]||null;
}

const fly=(x,y,kind)=>`<g class="cw-mess-fly fly-${kind}" transform="translate(${x} ${y})"><ellipse cx="-2" cy="-1.5" rx="2.4" ry="1.6" fill="#f7f4de" stroke="#83747b" stroke-width=".8"/><ellipse cx="2" cy="-1.5" rx="2.4" ry="1.6" fill="#f7f4de" stroke="#83747b" stroke-width=".8"/><ellipse rx="1.6" ry="1.9" fill="#765c71"/></g>`;
const smell=`<g class="cw-mess-smell" fill="none" stroke="#a0bb76" stroke-width="2.1" stroke-linecap="round"><path d="M15 23q-4-5 0-9t1-7m11 17q4-5 0-9t1-9"/></g>`;
export const petMessArt=`<svg viewBox="0 0 44 43" aria-hidden="true">${smell}${fly(8,14,1)}${fly(35,11,2)}
<ellipse cx="22" cy="38" rx="15" ry="3.1" fill="#926f7440"/><path d="M13 29q-1-5 4-6l3-2q3-2 2-5 6 2 6 8 5 0 5 5 6 1 6 5 0 4-8 4H13q-8 0-8-4 0-4 8-5Z" fill="#c68965" stroke="#8d5f52" stroke-width="1.7"/><path d="M14 29q6 2 15 0m-12-6q5 1 10 0" fill="none" stroke="#a76d55" stroke-width="1.3"/><path d="M10 34q4-2 8-1" fill="none" stroke="#e4af80" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
export const petWasteBagArt=`<svg viewBox="0 0 44 45" aria-hidden="true">${smell}${fly(7,14,1)}${fly(37,10,2)}
<path d="M18 22q-8-8 1-7l5 4q5-7 9-3l-5 7q8 7 8 13 0 6-14 6-13 0-13-6 0-6 9-14Z" fill="#acb78a" stroke="#657f68" stroke-width="1.8"/><path d="M15 25q6 2 15 0" fill="none" stroke="#697e62" stroke-width="2.2" stroke-linecap="round"/><path d="M14 35q0-4 4-7" fill="none" stroke="#dee3ae" stroke-width="2" stroke-linecap="round"/><path d="M22 33q-4-4-6 0-1 3 6 6 7-3 6-6-2-4-6 0Z" fill="#fff0c9"/>
</svg>`;

const blocking=[
 "[data-home-furniture]",".room-bed",".room-sofa",".room-nightstand",".room-plant",
 ".room-cabinet",".luna-table-lamp",".friend-desk",".toy-box",".cat-bed",
 ".garden-table",".garden-chair",".home-dining-chair",".cw-trash-bin",
 ".hm-upper-seat",".hm-upper-books",".hm-stairway",".cw-street-door",".cw-bath-door",
 ".portable-ground"
].join(",");
export function bindHomePetMess(scene,{initial,readRemote,canRun,petLevels,roomLevel,carry,restoreBags,save}){
 const state=readPetMess(initial),nodes=new Map();
 let stamp=performance.now(),lastSave=stamp,dirty=false,disposed=false,placedOnLevel=null;
 function write(cloud=true){
   if(!dirty||readRemote)return;
   state.updated=Date.now();dirty=false;lastSave=performance.now();
   save(state,cloud);
 }
 function measure(){
   const b=scene.getBoundingClientRect(),p=scene.closest(".place-panel")?.getBoundingClientRect();
   const seam=parseFloat(getComputedStyle(scene).getPropertyValue("--cut-seam"))||64;
   const rects=items=>[...items].flatMap(node=>{
     const r=node.getBoundingClientRect();
     return r.width&&r.height?[{left:r.left-b.left-3,right:r.right-b.left+3,top:r.top-b.top-2,bottom:r.bottom-b.top+2}]:[];
   });
   const hud=rects(document.querySelectorAll("#place-overlay > .cw-home-navigation button, #place-overlay > .cw-decor-toggle, #world-screen .cw-speech-button"));
   return {w:b.width,h:b.height,ground:b.height*seam/100,obstacles:[...rects(scene.querySelectorAll(blocking)),...hud],
     view:p?[p.left-b.left,p.right-b.left]:[0,b.width],
     crowd:rects(scene.querySelectorAll(".room-avatar,.cw-follow-pet"))};
 }
 function putBack(id,actor){
   const row=state.bags.find(r=>r.id===id&&r.actor===actor);
   if(!row)return false;
   state.bags=state.bags.filter(r=>r!==row);dirty=true;write();
   return true;
 }
 function paint(source){
   const level=roomLevel(),m=measure(),used=[],shown=new Set();
   if(!m.w||!m.h||scene.querySelector(".cw-bathroom")){
     for(const node of nodes.values())node.remove();nodes.clear();return;
   }
   function add(row,point){
     shown.add(row.id);used.push(point);
     let node=nodes.get(row.id);
     if(!node){
       node=document.createElement("button");node.type="button";node.className="cw-pet-mess";
       node.dataset.messId=String(row.id);node.innerHTML=petMessArt;
       node.setAttribute("aria-label",readRemote?"Cocozinho do pet":"Recolher cocozinho do pet");
       if(readRemote){node.tabIndex=-1;node.setAttribute("aria-disabled","true");}
       else node.addEventListener("click",()=>{
         const picked=state.messes.find(r=>r.id===row.id&&r.level===roomLevel());
         if(!picked||!node.isConnected)return;
         const actor=carry(picked);
         if(actor===null)return;
         state.messes=state.messes.filter(r=>r!==picked);
         state.bags.push({id:picked.id,level:picked.level,actor});
         dirty=true;write();node.remove();nodes.delete(row.id);
       });
       scene.append(node);nodes.set(row.id,node);
     }
     node.style.left=point.x/m.w*100+"%";node.style.top=point.y/m.h*100+"%";
   }
   for(const row of source.messes){
     if(row.level!==level)continue;
     const point={x:row.x*m.w,y:row.y*m.h},geometry={...m,used};
     const next=safePetMessPoint(point.x,point.y,geometry)?point:choosePetMessPoint(geometry,row.id,point);
     if(next){
       add(row,next);
       if(!readRemote&&next!==point){row.x=next.x/m.w;row.y=next.y/m.h;dirty=true;}
     }
   }
   let newCount=0;
   if(!readRemote&&canRun()&&petLevels().includes(level)){
     while(state.pending[level]>0){
       const id=state.serial+1,point=choosePetMessPoint({...m,used},id);
       if(!point)break; // It stays pending until there is a visible spot on the floor.
       const row={id,level,x:point.x/m.w,y:point.y/m.h};state.serial=id;
       state.messes.push(row);state.pending[level]--;newCount++;add(row,point);
     }
   }
   for(const [id,node] of nodes)if(!shown.has(id)){node.remove();nodes.delete(id);}
   if(newCount){dirty=true;write();}
   placedOnLevel=level;
 }
 function tick(){
   if(disposed||!scene.isConnected)return;
   const now=performance.now(),elapsed=Math.min(PET_MESS_TICK*3,now-stamp);stamp=now;
   if(readRemote){paint(readPetMess(readRemote()));return;}
   const active=canRun()&&!document.hidden;
   if(active){
     const levels=petLevels(),current=roomLevel(),level=levels.includes(current)?current:levels[0];
     if(level&&elapsed>0){
       const accrued=accruePetMess(state,elapsed,level);
       dirty=true;if(accrued)write();
     }
   }
   paint(state);restoreBags?.(state.bags,putBack);
   if(now-lastSave>=30000&&dirty)write(false);
 }
 function visibility(){stamp=performance.now();if(document.hidden&&!readRemote){
   // Flush the latest even when it was only checkpointed locally.
   if(state.progress||state.messes.length||state.bags.length){dirty=true;write();}
 }}
 let job=setInterval(tick,PET_MESS_TICK);
 document.addEventListener("visibilitychange",visibility);
 return {
   dispose(){
     disposed=true;clearInterval(job);document.removeEventListener("visibilitychange",visibility);
     if(!readRemote&&(dirty||state.progress)){dirty=true;write();}
     for(const node of nodes.values())node.remove();nodes.clear();
   },
   refresh(){
     if(placedOnLevel!==roomLevel())stamp=performance.now();
     paint(readRemote?readPetMess(readRemote()):state);
     if(!readRemote)restoreBags?.(state.bags,putBack);
   },
   trash:putBack
 };
}
