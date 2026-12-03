// Replace the art, not the furniture itself: existing controls, stock, sleep
// pillows, seat pins and saved brush coordinates all keep their identity.
const placements={
 sofa:{target:".room-sofa",at:[35,57,120,55]},
 bed:{target:".room-bed",at:[10,58,112,55],up:[34,58,112,55]},
 wardrobe:{target:".room-cabinet",at:[24,42,55,100],up:[52,42,55,100]},
 dresser:{target:".room-nightstand",at:[20,60,44,54],up:[48,60,44,54]},
 coffeeTable:{target:".cut-coffee-table",at:[44,64,70,43]},
 diningTable:{target:".home-dining",at:[67,60,120,63]},
 fridge:{target:'[data-kitchen-unit="fridge"]',at:[54,37,50,94]},
 stove:{target:'[data-kitchen-unit="stove"]',at:[61,54,44,68]},
 lamp:{target:".luna-table-lamp",at:[19,42,36,45],up:[48,42,36,45]},
 tv:{at:[44,39,96,50],on:true},
 speaker:{at:[31,49,30,41],on:true},
 radio:{at:[41,29,42,32],on:true},
 soundbar:{at:[44,55,64,20],on:true},
 microwave:{at:[54.4,22,55,37],on:true},
 blender:{at:[61,37,27,45],on:true},
 mixer:{at:[66,37,34,38],on:true},
 airfryer:{at:[71,37,37,44],on:true},
 toaster:{at:[78,24,35,32],on:true},
 coffee:{at:[81.7,47,31,43],on:true},
 waterfilter:{at:[80,33,30,48],on:true},
 fan:{at:[10,56,50,74],on:true},
 alarm:{at:[18,41,27,28],up:[48,42,27,28],on:true},
 sideboard:{at:[6,62,104,68]},
 shelf:{target:".cut-shelf",at:[38,25,83,38]},
 desk:{target:".friend-desk",at:[24,62,86,55],up:[82,61,86,55]},
 chair:{at:[9,65,52,60]},
 rug:{target:".room-rug",at:[41,73,112,45]},
 buffet:{at:[8,60,96,61]},
 kettle:{at:[55,27,29,31],on:true},
 juicer:{at:[66,27,29,34],on:true},
 oven:{at:[75,50,48,45],on:true},
 dishwasher:{at:[76,56,47,56],on:true},
 washer:{at:[77,56,49,59],on:true},
 iron:{at:[23,26,35,23],up:[52,32,35,23],on:true},
 vacuum:{at:[7,57,38,58],on:true},
 monitor:{at:[31,39,56,40],up:[80,40,56,40],on:true},
 floorlamp:{at:[27,50,39,79],on:true},
};
const aliases={dining:"diningTable",coffeetable:"coffeeTable",coffeemaker:"coffee",coffeeMaker:"coffee",
 waterFilter:"waterfilter",airFryer:"airfryer",bookcase:"shelf",nightstand:"dresser",floorLamp:"floorlamp",
 washingMachine:"washer",dishWasher:"dishwasher",television:"tv",waterDispenser:"waterfilter",
 wardrobeCabinet:"wardrobe",dining_table:"diningTable",coffee_table:"coffeeTable"};
const originalChild={
 sofa:":scope > i, :scope > b",
 bed:":scope > .bed-pillow, :scope > .bed-blanket",
 wardrobe:":scope > svg",
 fridge:":scope > svg",
 stove:":scope > svg", // original steam is preserved independently by CSS
 lamp:":scope > span",
 shelf:":scope > svg, :scope > i",
 coffeeTable:":scope > svg",
 diningTable:":scope > .home-dining-art",
 dresser:":scope > svg",
 desk:":scope > b, :scope > i, :scope > svg",
};
// The store places every appliance on the same square thumbnail. Use the
// visible silhouette at home so tall products fill their physical footprint.
const homeCrops={fridge:"30 4 67 96",stove:"25 14 78 87",lamp:"33 25 62 73",
 microwave:"16 26 96 73",blender:"36 12 64 89",mixer:"28 25 72 74",
 airfryer:"31 21 66 79",toaster:"22 28 84 72",coffee:"25 19 78 80",
 waterfilter:"34 20 60 80",speaker:"35 15 58 85",radio:"18 12 93 88",
 fan:"33 20 62 80",alarm:"28 19 72 81"};
const originalTitle=new WeakMap();
const safeSlot=value=>/^[a-z][a-zA-Z0-9_-]{0,35}$/.test(value);
function artMarkup(product){
 const raw=typeof product?.art==="function"?product.art():product?.art;
 if(typeof raw!=="string")return "";
 if(/^\s*<svg[\s>]/i.test(raw))return raw;
 if(/^data:image\/(?:svg\+xml|webp|png|jpeg)(?:[,;])/i.test(raw))
  return '<img alt="" draggable="false" src="'+raw.replaceAll('&','&amp;').replaceAll('"','&quot;')+'">';
 return "";
}
function setArtwork(node,product,slot,replacement){
 let art=node.querySelector(":scope > .cw-bemol-home-art");
 if(!art){
  art=node.ownerDocument.createElement("span");art.className="cw-bemol-home-art";art.setAttribute("aria-hidden","true");
  node.append(art);
 }
 const changed=node.dataset.bemolProduct!==product.id;
 if(changed||!art.firstChild){
  art.innerHTML=artMarkup(product);node.dataset.bemolProduct=product.id;
  const svg=art.querySelector(":scope > svg");
  if(svg&&homeCrops[slot]&&svg.getAttribute("viewBox")==="0 0 128 108")
   svg.setAttribute("viewBox",homeCrops[slot]);
 }
 node.dataset.bemolHomeSlot=slot;node.dataset.bemolSlot=slot;
 if(replacement){
  if(!originalTitle.has(node))originalTitle.set(node,node.getAttribute("title"));
  node.dataset.bemolReplacement=slot;
  if(originalChild[slot])node.querySelectorAll(originalChild[slot]).forEach(child=>child.classList.add("cw-bemol-original-art"));
 }
 node.title=product.name;
}
function clearReplacement(node){
 node.querySelector(":scope > .cw-bemol-home-art")?.remove();
 node.querySelectorAll(".cw-bemol-original-art").forEach(child=>child.classList.remove("cw-bemol-original-art"));
 const title=originalTitle.get(node);
 if(title===null)node.removeAttribute("title");else if(title!==undefined)node.title=title;
 originalTitle.delete(node);
 delete node.dataset.bemolProduct;delete node.dataset.bemolHomeSlot;delete node.dataset.bemolSlot;delete node.dataset.bemolReplacement;
}
function newProduct(scene,slot,product,placement,upper){
 const interactive=!!placement.on;
 const node=scene.ownerDocument.createElement(interactive?"button":"div");
 if(interactive){
  node.type="button";node.setAttribute("aria-pressed","false");
  node.addEventListener("click",()=>{
   if(scene.classList.contains("cw-decorating"))return;
   node.setAttribute("aria-pressed",String(node.getAttribute("aria-pressed")!=="true"));
  });
 }else node.setAttribute("role","img");
 node.className="cw-bemol-home-new";node.dataset.bemolMovable="true";
 node.dataset.homeFurniture="bemol_"+slot;
 node.setAttribute("aria-label",product.name);
 if(upper&&placement.up)node.dataset.bedroomFloor="upper";
 const [x,y]=upper&&placement.up?placement.up:placement.at;
 node.style.setProperty("--bemol-home-x",x+"%");
 node.style.setProperty("--bemol-home-y",y+"%");
 scene.append(node);
 return node;
}
function sizeProduct(node,placement,product,upper){
 const [,,rawW,rawH]=upper&&placement.up?placement.up:placement.at;
 const size=Number.isFinite(product.size)?Math.min(1.4,Math.max(.68,product.size)):1;
 const w=rawW*size,h=rawH*size;
 // Keep the same home coordinate when switching to a larger TV; only its
 // measured bounding box changes, so the brush can still clamp it safely.
 node.style.setProperty("--bemol-home-w",w+"px");
 node.style.setProperty("--bemol-home-h",h+"px");
 node.style.setProperty("--bemol-home-vw",(w/3.05).toFixed(2)+"dvh");
 node.style.setProperty("--bemol-home-vh",(h/3.05).toFixed(2)+"dvh");
}
// Idempotent for reopening a room and updating artwork for a different SKU.
// Call before binding furniture controls; returned entries supply extra brush targets.
export function mountBemolHome(scene,deliveries,lookupProduct,{upper=false}={}){
 const entries=[],used=new Set();
 if(!scene||typeof lookupProduct!=="function")return entries;
 for(const [requested,id] of Object.entries(deliveries||{})){
  if(typeof id!=="string"||!safeSlot(requested))continue;
  const product=lookupProduct(id);
  if(!product?.name||!artMarkup(product))continue;
  const slot=aliases[requested]||requested;
  const placement=Object.hasOwn(placements,slot)?placements[slot]:null;
  // A stale/unknown catalog key stays in storage but never blocks a doorway.
  if(!placement||used.has(slot)||(aliases[product.slot]||product.slot)!==slot)continue;
  used.add(slot);
  const original=placement.target&&scene.querySelector(placement.target);
  if(original){
   setArtwork(original,product,slot,true);
   continue;
  }
  const old=scene.querySelector(':scope > [data-bemol-home-slot="'+slot+'"][data-bemol-movable]');
  const node=old||newProduct(scene,slot,product,placement,upper);
  sizeProduct(node,placement,product,upper);
  node.setAttribute("aria-label",product.name);node.dataset.furnitureName=product.name;
  setArtwork(node,product,slot,false);
  entries.push({node,key:node.dataset.homeFurniture,name:product.name});
 }
 for(const node of scene.querySelectorAll("[data-bemol-home-slot]")){
  if(used.has(node.dataset.bemolHomeSlot))continue;
  if(node.hasAttribute("data-bemol-movable"))node.remove();
  else clearReplacement(node);
 }
 return entries;
}
