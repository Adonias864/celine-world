// Opt-in rendering experiment. No changes to coordinates, saves or multiplayer data.
const STREET_PROPS=".town-house,.town-shop,.cw-town-extra,.cw-town-school,.cw-town-bemol,.cw-city-bench,.cw-city-lamp,.town-tree,.cw-residential-lot";
const GROUND_PROPS=".room-bed,.room-nightstand,.room-cabinet,.room-sofa,.room-plant,.friend-desk,.toy-box,.cat-bed,.garden-table,.garden-chair,.cut-coffee-table,.hm-ground-hall,.hm-upper-seat,.hm-upper-books,[data-kitchen-unit],.cut-sink,.cw-trash-bin,.cw-bemol-home-new,.portable-ground,.cw-pet-mess,.market-shelves,.market-register,.cb-showcase,.cb-cash,.cb-plant,.salon-wash,.salon-style,.salon-bench,.cw-exp-swing,.cw-exp-slide,.cw-exp-seesaw,.cw-exp-sandbox,.cw-park-trampoline,.cw-park-tree,.cw-school-books";
const css=`
#world-screen.cw-depth-on .world-sky {isolation:isolate}
#world-screen.cw-depth-on .world-sky > :is(.world-town,.cw-residential-plots),
#world-screen.cw-depth-on #place-scene > :is(.home-kitchen-units,.hm-upper) {z-index:auto!important}
#world-screen.cw-depth-on #place-scene .home-dining:has(> [data-cw-depth-layer]) {z-index:auto!important}
#world-screen.cw-depth-on .world-sky .cw-pet-menu,
#world-screen.cw-depth-on #place-scene > :is(.cw-pet-menu,.cw-cb-basket,.cw-dining-note,.salon-fx,.salon-client,.market-actions,.market-scan,.bm-cabinets,.cw-exp-petcare,.cw-exp-petpens,.cw-sleep-zzz) {z-index:9000!important}
#world-screen.cw-depth-on #place-scene:has(> .cw-bathroom) > .cw-bathroom {z-index:9100!important}
#world-screen.cw-depth-on.cw-world-night #place-scene.cw-wide-house::after,
#world-screen.cw-depth-on #place-scene.cw-wide-house.cw-lights-off::after {z-index:9200!important}
#world-screen .cw-depth-toggle {position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);translate:-50% 0;z-index:26;padding:4px 9px;min-height:28px;border:1px solid #ae8cb9;border-radius:999px;background:#fff7f1;color:#684570;box-shadow:0 2px 5px #51345736;font:750 10px system-ui;touch-action:manipulation}
#world-screen .cw-depth-toggle[aria-pressed="true"] {background:#e4f2e9;color:#285c4e;border-color:#8fbaab}
#world-screen:has(#place-overlay:not(.hidden)) .cw-depth-toggle {z-index:50}
`;

export function depthLayer(y, top, height, order=0) {
 const d=Math.max(0,Math.min(200,Math.round((y-top)*200/Math.max(1,height))));
 return 100+8*d+order;
}

// Pets are small enough to disappear completely behind tall props. Keep the
// ordinary ground order unless nearby scenery would cover a loose pet.
export function visiblePetLayer(rect, groundLayer, props) {
 let z=groundLayer;
 for(const [box,layer] of props) {
   if(layer>=z&&rect.left<box.right&&rect.right>box.left&&
      rect.top<box.bottom&&rect.bottom>box.top)z=layer+1;
 }
 return z;
}

export function mountWorldDepth() {
 const world=document.getElementById("world-screen");
 const sky=world?.querySelector(".world-sky"), room=world?.querySelector("#place-scene"), overlay=world?.querySelector("#place-overlay");
 if(!sky||!room||!overlay||world.querySelector(".cw-depth-toggle"))return;
 const sheet=document.createElement("style"),layers=document.createElement("style");
 sheet.textContent=css;
 document.head.append(sheet,layers);
 const toggle=document.createElement("button");
 toggle.className="cw-depth-toggle";toggle.type="button";
 world.append(toggle);
 let enabled=true,painted=new Set(),ruleKey="",frame=0,last=-Infinity;
 const setMode=()=>{
   toggle.setAttribute("aria-pressed",String(enabled));
   toggle.textContent="Profundidade: "+(enabled?"ligada":"desligada");
   world.classList.toggle("cw-depth-on",enabled);
   if(!enabled) {
     cancelAnimationFrame(frame);frame=0;
     for(const node of painted)delete node.dataset.cwDepthLayer;
     painted.clear();
   } else if(!frame)frame=requestAnimationFrame(tick);
 };
 toggle.onclick=()=>{enabled=!enabled;setMode();};

 function draw(host) {
   const bounds=host.getBoundingClientRect();
   if(!bounds.width||!bounds.height)return;
   const next=new Map(),boxes=new Map();
   const box=node=>{
     if(!node)return null;
     if(!boxes.has(node)) {
       const r=node.getBoundingClientRect();boxes.set(node,r.width&&r.height?r:null);
     }
     return boxes.get(node);
   };
   const layer=(r,order)=>depthLayer(r.bottom,bounds.top,bounds.height,order);
   const home=host!==sky&&host.classList.contains("cw-home-zoned");
   const features=host===sky?STREET_PROPS:GROUND_PROPS;
   for(const n of host.querySelectorAll(features)) {
     const b=box(n);if(!b)continue;
     next.set(n,n.classList.contains("cw-furniture-dragging")?8500:layer(b,0));
   }
   const nightstand=host.querySelector(".room-nightstand"),lamp=host.querySelector(".luna-table-lamp");
   if(box(nightstand)&&box(lamp))next.set(lamp,next.get(nightstand)+1);

   // Render separated chair/back/front pieces at the same ground point as their furniture.
   const table=home?host.querySelector(".home-dining"):null;
   const tabletop=table?.querySelector(".home-dining-art"), tableBox=box(tabletop||table);
   const tableLayer=tableBox?layer(tableBox,0):null;
   if(tableLayer!==null) {
     const z=table.classList.contains("cw-furniture-dragging")?8500:tableLayer;
     for(const [sel,offset] of [[".home-dining-chairs",0],[".home-dining-art",2],[".home-dining-places",3]]) {
       const n=table.querySelector(sel);if(n)next.set(n,z+offset);
     }
   }
   const desks=new Map();
   for(const desk of host.querySelectorAll("[data-school-desk]")){
     const r=box(desk);if(!r)continue;
     const key=desk.dataset.schoolDesk,z=layer(r,0);
     desks.set(key,z);next.set(desk,z);
     const front=desk.nextElementSibling,seat=front?.nextElementSibling;
     if(front?.classList.contains("cw-school-desk-front"))next.set(front,z+2);
     if(seat?.dataset.schoolSeat===key)next.set(seat,z+3);
   }

   const props=[...next].map(([node,z])=>[box(node),z]).filter(([b])=>b);
   const actors=[...host.querySelectorAll(":scope > .world-player")].filter(box);
   const beds=[...host.querySelectorAll(".room-bed")].filter(box);
   const sofas=[...host.querySelectorAll(".room-sofa")];
   const near=(nodes,r)=>nodes.reduce((best,n)=>{
     const b=box(n);if(!b)return best;
     const d=Math.abs((b.left+b.right-r.left-r.right)*.5);
     return !best||d<best.d?{n,d}:best;
   },null)?.n;
   for(const a of actors) {
     const r=box(a),d=a.dataset;
     // The sprite box has transparent padding. Use the shoes, not the head or name.
     const sprite=box(a.querySelector(".cw-modular-canvas"));
     const shoes=sprite?{bottom:sprite.top+sprite.height*.925}:r;
     const ride=d.parkRide||d.remoteRide;
     let z=layer(shoes,4),anchor;
     if(ride)anchor=host.querySelector(ride==="trampoline"?".cw-park-trampoline":ride==="sand"?".cw-exp-sandbox":".cw-exp-"+ride);
     if(a.classList.contains("room-sleeping"))anchor=near(beds,r);
     if(a.classList.contains("room-sitting")){
       if(d.diningSeat&&tableLayer!==null)z=tableLayer+1;
       else if(desks.has(d.schoolSeat))z=desks.get(d.schoolSeat)+1;
       else if(d.cityBench)anchor=document.getElementById(d.cityBench);
       else if(d.sofaIndex!==undefined)anchor=sofas[Number(d.sofaIndex)];
       else if(d.salonSeat)anchor=host.querySelector(".salon-"+d.salonSeat);
       else if(home&&host.dataset.houseLevel==="upper")anchor=host.querySelector(".hm-upper-seat");
     }
     if(box(anchor))z=layer(box(anchor),4);
     next.set(a,z);
   }
   for(const pet of host.querySelectorAll(":scope > :is(.cw-follow-pet,.cw-online-pet)")){
     const r=box(pet);if(!r)continue;
     const carrier=pet.classList.contains("pet-in-arms")?(pet.dataset.carrierKey?near(actors.filter(a=>a.classList.contains("cw-online-actor")),r):
       actors.find(a=>a.dataset.characterIndex===pet.dataset.owner)):null;
     next.set(pet,carrier?next.get(carrier)+1:visiblePetLayer(r,layer(r,3),props));
   }

   const values=[...new Set(next.values())].sort((a,b)=>a-b);
   const key=values.join();
   if(key!==ruleKey) {
     ruleKey=key;
     layers.textContent=values.map(z=>`#world-screen#world-screen.cw-depth-on :is(.world-sky,#place-scene) [data-cw-depth-layer="${z}"]{z-index:${z}!important}`).join("\n");
   }
   for(const node of painted)if(!next.has(node))delete node.dataset.cwDepthLayer;
   for(const [node,z] of next)if(node.dataset.cwDepthLayer!==String(z))node.dataset.cwDepthLayer=String(z);
   painted=new Set(next.keys());
 }
 // Only sample the visible scene and keep layout reads separate from style writes.
 function tick(t){
   frame=0;if(!enabled)return;
   if(!world.classList.contains("hidden")&&t-last>=33) {
     last=t;
     draw(overlay.classList.contains("hidden")?sky:room);
   }
   frame=requestAnimationFrame(tick);
 }
 setMode();
}
