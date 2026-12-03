// All anchors are ground points. Movement uses normalized stage coordinates,
// not screen coordinates, so camera pans and smaller phones do not move a summit.
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const inside=(e,r)=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
const instructions={water:"A água está fresquinha! Toque em Sair da água quando quiser.", "hill-a":"Chegou ao topo do primeiro morrinho!", "hill-b":"Que vista bonita do morrinho mais alto!"};

export function setupCampTrail(scene,{overlay,tap,getActor,selectActor,say,stopRoast}){
 const panel=scene.closest(".place-panel");
 const controls=[...scene.querySelectorAll("[data-camp-terrain]")];
 const jobs=new Map();
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 const current=()=>getActor?.();
 let restoring=false;
 function halt(actor){
   if(!actor)return;
   const job=jobs.get(actor);
   if(job)cancelAnimationFrame(job.frame);
   jobs.delete(actor);actor.classList.remove("camp-trail-walking","room-walking");
 }
 function clear(actor){
   if(!actor)return;
   halt(actor);
   actor.classList.remove("camp-water-actor","cw-actor-bathing");
   delete actor.dataset.campTerrain;
   refresh();
 }
 function stand(actor){
   clear(actor);
   actor.classList.remove("room-sitting","room-sleeping");
   delete actor.dataset.campSpot;
   actor._sleepEffect?.remove();actor._sleepEffect=null;
   actor.style.transform="translateX(-50%) scale(.78)";
 }
 function point(node){
   if(!node)return null;
   const b=scene.getBoundingClientRect(),r=node.getBoundingClientRect();
   return {x:clamp((r.left+r.width/2-b.left)/Math.max(1,b.width),.04,.96),y:clamp((r.top+r.height/2-b.top)/Math.max(1,b.height),.15,.98)};
 }
 function locate(actor){
   const q=actor.getBoundingClientRect(),b=scene.getBoundingClientRect();
   return {x:clamp((q.left+q.width/2-b.left)/Math.max(1,b.width),0,1),y:clamp((q.bottom-b.top)/Math.max(1,b.height),0,1)};
 }
 function set(actor,p,submersion=0){
   actor.style.setProperty("left",(p.x*100)+"%","important");
   actor.style.setProperty("bottom",((1-p.y-submersion)*100)+"%","important");
 }
 function walk(actor,to,{kind="",linear=false,arrive}={}){
   const from=locate(actor);
   stand(actor);
   actor.dataset.facing=to.x<from.x?"left":"right";
   if(reduced.matches){set(actor,to);arrive?.();return;}
   actor.classList.add("room-walking","camp-trail-walking");
   const start=performance.now(),job={frame:0};
   const duration=kind.startsWith("hill")?760:kind==="water"?520:420;
   function frame(now){
     if(!actor.isConnected||jobs.get(actor)!==job)return;
     const t=clamp((now-start)/duration,0,1);
     const k=linear?t:t*t*(3-2*t);
     const climb=kind.startsWith("hill");
     const x=from.x+(to.x-from.x)*k;
     const elevation=climb?Math.pow(k,1.38):k;
     const y=from.y+(to.y-from.y)*elevation;
     set(actor,{x,y});
     if(t===1){halt(actor);arrive?.();return;}
     job.frame=requestAnimationFrame(frame);
   }
   jobs.set(actor,job);job.frame=requestAnimationFrame(frame);
 }
 const pin=(k)=>point(scene.querySelector('[data-camp-pin="'+k+'"]'));
 function refresh(){
   if(restoring)return;
   const actor=current();
   for(const b of controls){
     const k=b.dataset.campTerrain,active=actor?.dataset.campTerrain===k;
     b.setAttribute("aria-pressed",String(active));
     const label=k==="water"?(active?"Sair da água":"Tomar banho na cachoeira"):
       active?(k==="hill-a"?"Descer do primeiro morrinho":"Descer do segundo morrinho"):
       (k==="hill-a"?"Subir o primeiro morrinho":"Subir o segundo morrinho");
     b.setAttribute("aria-label",label);
     const text=b.querySelector("[data-camp-terrain-label],span");
     if(text)text.textContent=k==="water"?(active?"Sair da água":"Tomar banho"):active?"Descer":k==="hill-a"?"Subir morrinho":"Subir mirante";
   }
 }
 function activate(k,actor=current(),toggle=true){
   if(!actor||actor.matches(".cw-online-actor")||!actor.getClientRects().length){
     say("Traga um personagem para explorar a trilha.");return false;
   }
   const destination=pin(k);
   if(!destination)return false;
   stopRoast?.();
   selectActor?.(actor);
   const leave=toggle&&actor.dataset.campTerrain===k;
   const base=pin(k+"-base")||{x:clamp(destination.x+(k==="hill-b"?.04:-.055),.54,.92),y:.935};
   if(leave){
     walk(actor,base,{kind:k,arrive:()=>{
       say(k==="water"?"De volta à margem da cachoeira.":"De volta à trilha.");
       refresh();
     }});return true;
   }
   walk(actor,destination,{kind:k,arrive:()=>{
     actor.dataset.campTerrain=k;
     if(k==="water"){
       actor.classList.add("camp-water-actor","cw-actor-bathing");
       set(actor,destination,.046);
     }
     say(instructions[k]);refresh();
   }});
   return true;
 }
 for(const b of controls)tap(b,()=>activate(b.dataset.campTerrain));
 const nav=document.createElement("nav");
 nav.className="camp-trail-nav";nav.setAttribute("aria-label","Percorrer o acampamento");
 const buttons=["Fogueira","Cachoeira e trilha"].map((label,i)=>{
   const b=document.createElement("button");b.type="button";
   b.textContent=i?label+" ›":"‹ "+label;
   tap(b,()=>route(i));nav.append(b);return b;
 });
 overlay.append(nav);
 const status=document.createElement("p");
 status.className="camp-trail-status";status.setAttribute("role","status");status.hidden=true;
 nav.before(status);
 function message(t){
   status.textContent=t;
   status.hidden=panel.scrollLeft<panel.clientWidth*.52;
 }
 function route(i){
   const actor=current();
   if(actor&&actor.getClientRects().length){
     stopRoast?.();
     const here=locate(actor);
     if(i?here.x<.51:here.x>.49){
       walk(actor,{x:i?.67:.18,y:.935},{arrive:refresh});
     }
   }
   say(i?"Toque nos morrinhos para subir ou entre na cachoeira.":"De volta à clareira das barracas.");
   panel.scrollTo({left:i?scene.clientWidth-panel.clientWidth:0,behavior:reduced.matches?"instant":"smooth"});
 }
 function onScroll(){
   const right=panel.scrollLeft>=panel.clientWidth*.52;
   buttons.forEach((b,i)=>b.setAttribute("aria-current",String(i===Number(right))));
   status.hidden=!right||!status.textContent;
 }
 panel.addEventListener("scroll",onScroll,{passive:true});onScroll();
 let pan=null;
 const listeners=new AbortController(),listen=(event,handler)=>scene.addEventListener(event,handler,{signal:listeners.signal});
 listen("pointerdown",e=>{
   if(pan||e.button!==0||e.target.closest("button,[role=button],.world-player,.cw-follow-pet,.portable-ground"))return;
   pan={id:e.pointerId,x:e.clientX,left:panel.scrollLeft};
   e.preventDefault();try{scene.setPointerCapture(e.pointerId);}catch{}
 });
 listen("pointermove",e=>{if(pan?.id===e.pointerId)panel.scrollLeft=pan.left+pan.x-e.clientX;});
 const end=e=>{if(pan?.id===e.pointerId)pan=null;};
 for(const event of ["pointerup","pointercancel","lostpointercapture"])listen(event,end);
 const observer=new ResizeObserver(()=>{
   if(!scene.clientWidth||!scene.clientHeight)return;
   for(const a of scene.querySelectorAll(":scope > [data-camp-terrain]")){
     const p=pin(a.dataset.campTerrain);
     if(p&&!jobs.has(a)&&!a.classList.contains("cw-grabbed"))set(a,p,a.dataset.campTerrain==="water"?.046:0);
   }
   onScroll();
 });
 observer.observe(scene);
 refresh();
 return {
   message, refresh, stand,
   restore(actor,key){
     if(!Object.hasOwn(instructions,key)||!pin(key))return;
     actor.dataset.campTerrain=key;
     if(key==="water")actor.classList.add("camp-water-actor","cw-actor-bathing");
     set(actor,pin(key),key==="water"?.046:0);refresh();
   },
   drop(actor,e){
     const zone=[...scene.querySelectorAll("[data-camp-zone]")].find(n=>inside(e,n.getBoundingClientRect()));
     const control=controls.find(b=>inside(e,b.getBoundingClientRect()));
     const k=control?.dataset.campTerrain||zone?.dataset.campZone;
     return k?activate(k,actor,false):false;
   },
   clear,
   dispose(){
     restoring=true;
     for(const a of jobs.keys())halt(a);
     observer.disconnect();listeners.abort();panel.removeEventListener("scroll",onScroll);nav.remove();status.remove();
   }
 };
}
