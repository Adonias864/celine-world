import {ericaRoom,ericaExit,ericaBagArt,ericaProduct,mountErica} from "./assets/erica.mjs?v=266";
import {jewelryState,isEricaJewelry,applyClassicJewelry} from "./assets/erica-jewelry.mjs?v=265";
import {campFacade,campRoom,campExit} from "./assets/camp.mjs?v=249";
import {campWaterfall} from "./assets/camp-waterfall.mjs?v=249";
import {setupCampTrail} from "./assets/camp-trail.mjs?v=253";
import {bindScenePan} from "./assets/scene-pan.mjs?v=253";
import {startCampRoast} from "./assets/camp-roast.mjs?v=249";
import {bemolRoom} from "./assets/bemol-interior.mjs?v=267";
import {bemolProducts,bemolProduct} from "./assets/bemol-products.mjs?v=244";
import {setupBemolStore,bemolHomeRecord,bemolDeliveries,putBemolDelivery,keepBemolDeliveries} from "./assets/bemol-sale.mjs?v=244";
import {mountBemolHome} from "./assets/bemol-home.mjs?v=244";
import {bemolFacade,bemolDoorPosition} from "./assets/bemol-facade.mjs?v=243";
import {bemolExitDoor} from "./assets/bemol-demo.mjs?v=243";
import {boutiqueLimit,boutiqueKey,readBoutiqueKey,boutiqueInventory,boutiqueHas,readBoutiqueBag,toggleBoutiqueItem,placeBoutiqueBag,storeBoutiqueBag,removeBoutiquePiece,keepBoutiqueInventoryOnDelete} from "./assets/boutique-stock.mjs?v=241";
import {boutiqueFacade,boutiqueRoom,boutiqueDoor} from "./assets/boutique.mjs?v=267";
import {bindHomePetMess,petWasteBagArt} from "./assets/home-pet-mess.mjs?v=237";
import {bindHouseFloorInput} from "./assets/house-floor-input.mjs?v=235";
import {bindMovableFurnishings} from "./assets/home-furniture-move.mjs?v=244";
import {houseFacade,houseModelInfo} from "./assets/house-models.js?v=215";
import {demoHomeIds,homeArtIndex,homeCollections,offeredHomeIds} from "./assets/home-model-map.mjs?v=215";
import {homeSignature,upperHouse} from "./assets/house-interiors.js?v=228";
import {houseCutaway,houseInteriorDoor,houseWardrobe} from "./assets/house-cutaway.js?v=222";
import {kitchenScene,diningScene,kitchenCatalog,kitchenKeyFor,kitchenTableSlots,readKitchenState,updatePantryWithTable,serveKitchenUnit,finishKitchenServing,kitchenServingTicket,diningSeats,paintStockList} from "./assets/kitchen.js?v=226";
import {renderFoodEffect,mealDuration} from "./assets/food-effects.js?v=226";
import {marketFacade,marketRoom,marketDoor,marketName,marketItemArt,marketScan} from "./assets/market.js?v=267";
import {salonFacade,salonRoom,salonDoor,salonColors,salonEffect,salonTap as tapSceneControl} from "./assets/salon.js?v=221";
import {playPetCare,stopPetCare} from "./assets/petshop-care.js?v=202";
import {petFacade,petRoom,setupPetShop} from "./assets/petshop.js?v=267";
import {leaseStatus,restorationSource,claimUpdate,layoutKey as leaseLayoutKey,leasePath} from "./assets/home-lease.mjs?v=199";
import {masculineLooks} from "./assets/masculine-atelier.js?v=195";
import {schoolName,schoolFacade,schoolRoom,schoolDoor} from "./assets/school.js?v=193";
import {wardrobe,wardrobeReady,wardrobeForSex,chosenVariant} from './assets/wardrobe.js?v=242';
import {mountModular,paintAtelierThumbnail} from "./assets/modular-renderer-v35.js?v=265";
// O jogo inicia mesmo se o celular não conseguir carregar o Firebase.
let initializeApp, getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect;
let getRedirectResult, signInWithEmailAndPassword, createUserWithEmailAndPassword;
let onAuthStateChanged, signOut, getDatabase, ref, get, set, update, onValue, onDisconnect, serverTimestamp, runTransaction;

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "celine-world-demo-v1";
const defaults = { skin:"#f4c49e", hair:"Longo", hairColor:"#76503f", outfit:"Casual", name:"Luna", age:"Criança" };
const ageProfiles={"Bebê":{key:"baby",height:92},"Criança":{key:"child",height:145},"Adolescente":{key:"teen",height:158},"Adulto":{key:"adult",height:175},"Idoso":{key:"elder",height:166}};
function ageProfile(character){if(character.customV1)return ageProfiles["Criança"];return ageProfiles[character.age]||ageProfiles["Criança"];}
const palettes = {
  skin:["#f4c49e","#e7ad83","#c9825f","#8f563e","#f7d6bd","#6f4438"],
  hair:["#76503f","#302637","#d99a42","#e6c5a0","#c65c67","#8c78bd"],
  outfit:{Casual:"#f18ab9",Festa:"#9d8be8",Aventura:"#73b9a5",Verão:"#f3b75e"}
};
let characters=[], selected=0, current={...defaults}, creating=false, authMode="login";
let auth=null, db=null, currentUser=null, firebaseReady=false, demoMode=false;

function message(text){ $("auth-message").textContent=text; }
function updateAccountButton(){
  const button=$("account-button");
  if(currentUser){
    button.textContent="Minha conta · Sair";
    button.title="Conta conectada: "+(currentUser.email||"Google")+". Clique para sair.";
  }else{
    button.textContent="Entrar / Criar conta";
    button.title="Entrar ou criar uma conta";
  }
}
function loadDemo(){ try{characters=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");}catch{characters=[];} if(!Array.isArray(characters))characters=[]; }
function cwPrimaryIndex(){
  const chosen=characters.findIndex(c=>c?.primary===true);
  return chosen>=0?chosen:0;
}
function cwPrimaryName(){return String(characters[cwPrimaryIndex()]?.name||"").trim().slice(0,40)||"";}
function cwHouseTitle(name){return name?"Casa de "+name:"Minha casa";}
let cwPrimarySaving=false;
async function saveCharacters(syncHome=false){
  if(currentUser && db){
    await set(ref(db, `users/${currentUser.uid}/characters`), characters);
    $("save-status").textContent="● Sincronizado na nuvem";
  }else{
    localStorage.setItem(STORAGE_KEY,JSON.stringify(characters));
    $("save-status").textContent=demoMode?"● Modo demonstração":"● Salvo neste dispositivo";
  }
  if(syncHome){
    cwRefreshHomeIdentity();
    cwSyncOwnedPlotName().catch(error=>console.error("Nome da casa:",error));
  }
}
function normalizeCharacters(value){
  if(Array.isArray(value)) return value.filter(Boolean);
  if(value && typeof value==="object") return Object.keys(value).sort((a,b)=>Number(a)-Number(b)).map(k=>value[k]).filter(Boolean);
  return [];
}
async function loadCloudCharacters(user){
  const snapshot=await get(ref(db,`users/${user.uid}/characters`));
  characters=normalizeCharacters(snapshot.val());
  $("save-status").textContent="● Conta conectada";
  showStudio();
  cwLoadLeaseSettings(user.uid).catch(console.error);
}
function showStudio(){
  $("welcome-screen").classList.add("hidden"); $("studio-screen").classList.remove("hidden");
  renderSlots();
  if(!characters.length)newCharacter(); else selectCharacter(cwPrimaryIndex());
}
function showWelcome(){ $("studio-screen").classList.add("hidden"); $("welcome-screen").classList.remove("hidden"); }
const cwSexDrafts=new Map();
function newCharacter(){
  if(characters.length>=5)return gameAlert("Você já criou os 5 personagens disponíveis!");
  cwSexDrafts.clear();creating=true; selected=characters.length; current={...defaults,model:"modular-v2",sex:"F",eyeStyle:"Original",customV1:true,age:"Criança",name:"Personagem "+(characters.length+1)};
  $("editor-heading").textContent="Novo personagem"; fillEditor(); renderSlots();
}
function selectCharacter(index){
  if(!characters[index])return;
  cwSexDrafts.clear();selected=index; creating=false; current={...characters[index]};
  $("editor-heading").textContent="Personalizar personagem"; fillEditor(); renderSlots();
}
const wardrobePanel=document.createElement("section");
wardrobePanel.className="custom-group";wardrobePanel.id="modular-wardrobe";wardrobePanel.style.cssText="padding:12px;border:1px solid #efdde9;border-radius:14px;max-height:320px;overflow:auto";
$("outfit-options").parentElement.after(wardrobePanel);
const cwClothingGroups=[["Camisas",["camisa"]],["Calças",["calca_cintura","calca_perna_esquerda","calca_perna_direita"]],["Sapatos",["sapato_esquerdo","sapato_direito"]],["Cabelo",["cabelo_tras","cabelo_frente"]],["Acessórios",["flor"]],["Vestidos",["vestido"]],["Saias",["saia"]],["Luvas",["luva_esquerdo","luva_direito"]],["Chapéus",["chapeu"]]];
function cwGroupOptions(c,keys){
  const catalog=wardrobe.filter(v=>wardrobeForSex(v,c.sex));
  return [...new Set(catalog.filter(v=>v.part===keys[0]).map(v=>v.name))]
    .filter(name=>keys.every(k=>catalog.some(v=>v.part===k&&v.name===name)));
}
function cwGroupPick(c,keys,name){
  if(name&&!cwGroupOptions(c,keys).includes(name))return;
  c.wardrobe={...c.wardrobe};
  if(keys.includes("vestido")&&name)delete c.wardrobe.saia;
  if(keys.includes("saia")&&name)delete c.wardrobe.vestido;
  if(keys.includes("camisa"))delete c.wardrobe.vestido;
  if(keys.includes("calca_cintura")){delete c.wardrobe.vestido;delete c.wardrobe.saia;}
  for(const k of keys){
    const v=wardrobe.find(v=>v.part===k&&v.name===name&&wardrobeForSex(v,c.sex));
    if(v)c.wardrobe[k]=v.id;else delete c.wardrobe[k];
  }
}
function cwGroupValue(c,keys){
  if(!keys.some(k=>c.wardrobe?.[k]))return "";
  return cwGroupOptions(c,keys).find(name=>keys.every(k=>wardrobe.some(v=>v.part===k&&v.name===name&&v.id===c.wardrobe?.[k])))??null;
}
const cwEyeStyles=["Original","Redondos","Ovais","Pequenos","Amendoados"];
const cwHairKeys=cwClothingGroups[3][1];
// Keep the live hairstyle and dye when saving a look outside the salon.
function preserveSalonHair(target,original){
  if(!original)return target;
  for(const key of ["hair","hairColor","salonHairTint"]){
    if(Object.hasOwn(original,key))target[key]=original[key];else delete target[key];
  }
  if(target.wardrobe||original.wardrobe){
    target.wardrobe={...target.wardrobe};
    for(const part of cwHairKeys){
      if(Object.hasOwn(original.wardrobe||{},part))target.wardrobe[part]=original.wardrobe[part];
      else delete target.wardrobe[part];
    }
  }
  return target;
}
function preserveStudioHair(target){
  if(creating||!characters[selected])return target;
  const original=characters[selected];
  preserveSalonHair(target,original);
  for(const key of ["model","customV1"]){
    if(Object.hasOwn(original,key))target[key]=original[key];else delete target[key];
  }
  return target;
}
const cwOutfitKinds={Camisas:"shirts",Vestidos:"dresses",Saias:"skirts",Calças:"pants",Sapatos:"shoes",Luvas:"gloves",Chapéus:"hats",Acessórios:"accessories"};
const cwAtelierGroups=Object.keys(cwOutfitKinds).map(title=>cwClothingGroups.find(([name])=>name===title));
const cwHatKeys=["chapeu"];
const cwClassicHats=document.createElement("div");
cwClassicHats.className="custom-group";
cwClassicHats.innerHTML='<span class="field-label">Chapéus</span><div role="group" aria-label="Chapéus"></div>';
wardrobePanel.before(cwClassicHats);
const cwEmptyPiece={hats:"Sem chapéu",dresses:"Sem vestido",skirts:"Sem saia",gloves:"Sem luvas",accessories:"Flor original"};
let cwBoutiqueIndexLength=-1,cwBoutiqueIndex=new Map();
function cwBoutiqueVariant(sex,group,name){
  if(cwBoutiqueIndexLength!==wardrobe.length){
    cwBoutiqueIndexLength=wardrobe.length;cwBoutiqueIndex=new Map();
    for(const v of wardrobe){
      if(!v.boutiqueOnly&&!v.displayName)continue;
      const caption=cwAtelierGroups.find(([,keys])=>v.part===keys[0])?.[0];
      if(caption)cwBoutiqueIndex.set(boutiqueKey(wardrobeForSex(v,"M")?"M":"F",caption,v.name),v);
    }
  }
  return cwBoutiqueIndex.get(boutiqueKey(sex,group,name));
}
function cwBoutiqueExclusive(sex,group,name){return cwBoutiqueVariant(sex,group,name)?.boutiqueOnly===true;}
function cwBoutiqueLabel(sex,group,name){return cwBoutiqueVariant(sex,group,name)?.displayName||name;}
function cwPieceOptions(c,kind,parts,all=false){
  const group=Object.keys(cwOutfitKinds).find(key=>cwOutfitKinds[key]===kind);
  const stock=all?null:boutiqueInventory(characters);
  const pieces=cwGroupOptions(c,parts).filter(name=>all||boutiqueHas(stock,boutiqueKey(c.sex,group,name),cwBoutiqueExclusive(c.sex,group,name))).map(v=>[v,cwBoutiqueLabel(c.sex,group,v)]);
  if(!pieces.length)return [];
  // The original shirt, pants and shoes belong to the legacy girl outfit.
  return c.sex==="M"&&["shirts","pants","shoes"].includes(kind)?pieces:[["",cwEmptyPiece[kind]||"Original"],...pieces];
}
function cwHairOptions(c){
  const basic=c.sex==="M"?[["Sem cabelo","Sem cabelo"]]:[["Longo","Cabelo longo"]];
  return [...basic,...cwGroupOptions(c,cwHairKeys).map(v=>["style:"+v,v])];
}
function cwActiveHair(c){
  const picked=cwGroupValue(c,cwHairKeys);
  return c.hair==="Sem cabelo"?"Sem cabelo":picked?"style:"+picked:picked===null?null:c.hair==="Curto"?"Curto":"Longo";
}
function cwClassicHair(c){return c.sex==="M"?["Curto"]:["Longo","Coque","Cacheado"];}
const visualPickers=new WeakMap();
function cwVisualPicker(root,kind,options,active,variant,onPick){
  const signature=JSON.stringify([kind,options]);
  let picker=visualPickers.get(root);
  if(picker?.signature!==signature){
    const cards=options.map(([value,label])=>{
      const b=document.createElement("button");b.type="button";b.className="cw-piece-card";b.title=label;b.setAttribute("aria-label",label);
      const image=document.createElement("canvas");image.width=144;image.height=kind==="models"?175:112;image.setAttribute("aria-hidden","true");b.append(image);
      if(kind==="models"||kind==="hats"||(kind==="hair"&&root.classList.contains("salon-picks"))){const caption=document.createElement("span");caption.className="salon-hair-caption";caption.textContent=label;caption.setAttribute("aria-hidden","true");b.append(caption);}
      b.addEventListener("click",()=>visualPickers.get(root)?.onPick(value));
      return {value,b,image};
    });
    root.classList.add("cw-piece-grid");root.replaceChildren(...cards.map(({b})=>b));
    picker={signature,cards};visualPickers.set(root,picker);
  }
  picker.onPick=onPick;
  for(const card of picker.cards){
    card.b.setAttribute("aria-pressed",String(card.value===active));
    const look=variant(card.value),key=JSON.stringify([look.model,look.hair,look.hairColor,look.skin,look.sex,look.eyeStyle,look.customV1,look.salonHairTint,look.wardrobe]);
    if(card.key!==key){card.key=key;paintAtelierThumbnail(card.image,kind,look);}
  }
}
function cwSetHairLook(c,value){
  if(value.startsWith("style:")){
    c.hair="Longo";cwGroupPick(c,cwHairKeys,value.slice(6));
  }else{
    c.hair=value;cwGroupPick(c,cwHairKeys,"");
  }
}
function cwGuessMaleLook(c){
  return masculineLooks.find(({look})=>look.skin===c.skin&&look.hairColor===c.hairColor&&look.eyeStyle===c.eyeStyle&&look.hair===c.hair
    &&Object.keys(c.wardrobe||{}).filter(part=>part!=="chapeu").length===Object.keys(look.wardrobe).length
    &&Object.entries(look.wardrobe).every(([part,id])=>c.wardrobe?.[part]===id))?.key;
}
function cwApplyMaleLook(key){
  if(!creating)return;
  const preset=masculineLooks.find(p=>p.key===key);
  if(preset){const hat=current.wardrobe?.chapeu;current={...current,...preset.look,wardrobe:{...preset.look.wardrobe,...(hat?{chapeu:hat}:{})}};fillEditor();}
}
function cwFitCatalog(look,sex){
  const fitted={...look,wardrobe:Object.fromEntries(Object.entries(look.wardrobe||{})
    .filter(([,id])=>typeof id==="string"&&wardrobeForSex({id},sex)))};
  if(fitted.model==="modular-v2"){
    if(sex==="M"){
      for(const [title,parts] of cwClothingGroups){
        if(!["Camisas","Calças","Sapatos","Cabelo"].includes(title))continue;
        if(title==="Cabelo"&&fitted.hair==="Sem cabelo")continue;
        if(parts.some(part=>!fitted.wardrobe[part])){
          for(const part of parts)fitted.wardrobe[part]=masculineLooks[0].look.wardrobe[part];
          if(title==="Cabelo")fitted.hair="Longo";
        }
      }
    }else if(!cwHairKeys.every(part=>fitted.wardrobe[part])){
      for(const part of cwHairKeys)delete fitted.wardrobe[part];
      fitted.hair="Longo";
    }
  }
  return fitted;
}
function cwRenderSex(){
  const root=$("sex-options");
  root.replaceChildren(...[["F","Feminino"],["M","Masculino"]].map(([value,label])=>{
    const b=document.createElement("button");b.type="button";b.className="choice-chip";b.textContent=label;
    const active=(current.sex||"F")===value;
    b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));
    b.onclick=()=>{
      const currentSex=current.sex||"F";
      if(currentSex===value)return;
      const {model,customV1,hair,hairColor,skin,eyeStyle,outfit,wardrobe}=current;
      cwSexDrafts.set(currentSex,{model,customV1,hair,hairColor,skin,eyeStyle,outfit,wardrobe:{...wardrobe}});
      const saved=cwSexDrafts.get(value);
      const fallback=model==="modular-v2"&&value==="M"
        ?masculineLooks[0].look
        :{hair:value==="M"?"Curto":"Longo",wardrobe:{},customV1:true};
      const look=cwFitCatalog(saved||{model,...fallback},value);
      current=preserveStudioHair({...current,...look,sex:value});
      fillEditor();
    };
    return b;
  }));
}
const cwStudioHairTab=document.querySelector('.cw-editor-tabs [aria-controls="cw-editor-hair"]');
const cwStudioHairNote=document.createElement("small");
cwStudioHairNote.className="custom-group";
cwStudioHairNote.textContent="Para mudar penteado ou cor do cabelo, vá ao Salão de beleza.";
cwStudioHairNote.hidden=true;
cwStudioHairTab.parentElement.after(cwStudioHairNote);
function cwSyncStudioHair(){
  if(!creating&&cwStudioHairTab.getAttribute("aria-pressed")==="true"){
    cwStudioHairTab.parentElement.querySelector('[aria-controls="cw-editor-look"]').click();
  }
  cwStudioHairTab.hidden=!creating;cwStudioHairTab.disabled=!creating;
  cwStudioHairNote.hidden=creating;
  cwStudioHairTab.parentElement.style.gridTemplateColumns=creating?"":"repeat(2,minmax(0,1fr))";
  if(!creating)$("cw-editor-hair").classList.add("hidden");
}
function cwRenderAtelier(){
  cwSyncStudioHair();
  const modular=current.model==="modular-v2";
  wardrobePanel.hidden=!modular;$("outfit-options").parentElement.hidden=modular;
  cwClassicHats.hidden=modular;
  if(!modular)cwVisualPicker(cwClassicHats.lastElementChild,"hats",cwPieceOptions(current,"hats",cwHatKeys),
    cwGroupValue(current,cwHatKeys),v=>{const draft={...current};cwGroupPick(draft,cwHatKeys,v);return draft;},
    v=>{cwGroupPick(current,cwHatKeys,v);updatePreview();});
  const models=$("cw-masculine-models"),showModels=creating&&modular&&current.sex==="M";
  models.parentElement.hidden=!showModels;
  if(showModels)cwVisualPicker(models,"models",masculineLooks.map(({key,label})=>[key,label]),cwGuessMaleLook(current),
    key=>masculineLooks.find(p=>p.key===key).look,cwApplyMaleLook);
  const eyes=$("eye-options"),hair=$("hair-options");
  if(!creating){visualPickers.delete(hair);hair.classList.remove("cw-piece-grid");hair.replaceChildren();}
  if(!modular){
    for(const root of [eyes,hair]){visualPickers.delete(root);root.classList.remove("cw-piece-grid");}
    renderChoices("eye-options",cwEyeStyles,current.eyeStyle||"Original",v=>{current.eyeStyle=v;if(creating)current.customV1=true;updatePreview();});
    if(creating)renderChoices("hair-options",cwClassicHair(current),current.hair,v=>{if(creating){current.hair=v;updatePreview();}});
    return;
  }
  cwVisualPicker(eyes,"eyes",cwEyeStyles.map(v=>[v,"Olhos: "+v]),current.eyeStyle||"Original",v=>({...current,eyeStyle:v}),v=>{current.eyeStyle=v;if(creating)current.customV1=true;updatePreview();});
  if(creating)cwVisualPicker(hair,"hair",cwHairOptions(current),cwActiveHair(current),v=>{const draft={...current};cwSetHairLook(draft,v);return draft;},v=>{if(creating){cwSetHairLook(current,v);updatePreview();}});
  for(const [title,parts] of cwAtelierGroups){
    const kind=cwOutfitKinds[title];if(!kind)continue;
    let group=wardrobePanel.querySelector('[data-piece-group="'+kind+'"]');
    if(!group){
      group=document.createElement("div");group.dataset.pieceGroup=kind;
      group.className="custom-group";group.innerHTML='<span class="field-label"></span><div role="group"></div>';
      group.firstElementChild.textContent=title;group.lastElementChild.setAttribute("aria-label",title);wardrobePanel.append(group);
    }
    const options=cwPieceOptions(current,kind,parts);
    group.hidden=!options.length;
    if(!options.length){visualPickers.delete(group.lastElementChild);group.lastElementChild.replaceChildren();continue;}
    const covered=kind==="shirts"&&current.wardrobe?.vestido||kind==="pants"&&(current.wardrobe?.vestido||current.wardrobe?.saia);
    cwVisualPicker(group.lastElementChild,kind,options,covered?null:cwGroupValue(current,parts),v=>{const draft={...current};cwGroupPick(draft,parts,v);return draft;},v=>{cwGroupPick(current,parts,v);updatePreview();});
  }
}
wardrobeReady.then(()=>cwRenderAtelier());
function fillEditor(){
  $("character-name").value=current.name||"";
  cwRenderSex();
  if(creating)renderChoices("model-options",["Clássico","Modular"],current.model==="modular-v2"?"Modular":"Clássico",v=>{if(creating){current.model=v==="Modular"?"modular-v2":"classic";updatePreview();}});
  else $("model-options").replaceChildren();
  $("model-options").parentElement.hidden=!creating||!!current.customV1;$("outfit-options").parentElement.hidden=current.model==="modular-v2";
  renderSwatches("skin-options",palettes.skin,current.skin,v=>{current.skin=v;updatePreview();});
  if(creating)renderSwatches("hair-color-options",palettes.hair,current.hairColor,v=>{if(creating){current.hairColor=v;updatePreview();}});
  else $("hair-color-options").replaceChildren();
  renderChoices("outfit-options",Object.keys(palettes.outfit),current.outfit,v=>{current.outfit=v;updatePreview();});
  updatePreview();
}
function renderSwatches(id,values,active,onPick){
  const root=$(id);root.innerHTML="";
  values.forEach(color=>{const b=document.createElement("button");b.className="swatch"+(color===active?" selected":"");b.style.background=color;b.title=color;b.setAttribute("aria-label","Selecionar cor "+color);b.addEventListener("click",()=>{onPick(color);renderSwatches(id,values,color,onPick);});root.append(b);});
}
function renderChoices(id,values,active,onPick){
  const root=$(id);root.innerHTML="";
  values.forEach(value=>{const b=document.createElement("button");b.className="choice-chip"+(value===active?" selected":"");b.textContent=value;b.addEventListener("click",()=>{onPick(value);renderChoices(id,values,value,onPick);});root.append(b);});
}
function updatePreview(){
  cwRenderAtelier();
  const avatar=$("avatar-preview");avatar.dataset.age=ageProfile(current).key;mountModular(avatar,current);avatar.style.setProperty("--skin",current.skin);avatar.style.setProperty("--hair",current.hairColor);avatar.style.setProperty("--outfit",palettes.outfit[current.outfit]||palettes.outfit.Casual);
  const hair=avatar.querySelector(".preview-hair");
  hair.style.borderRadius=current.hair==="Curto"?"75% 75% 45% 25%":current.hair==="Coque"?"70% 70% 25% 25%":current.hair==="Cacheado"?"48% 48% 35% 35%":"75% 75% 25% 25%";
  hair.style.height=current.hair==="Curto"?"65px":current.hair==="Coque"?"95px":"85px";
}
async function cwChoosePrimary(index){
  if(cwPrimarySaving||!characters[index]||cwPrimaryIndex()===index)return;
  const previous=characters,uid=currentUser?.uid;
  const next=characters.map((character,i)=>{
    const copy={...character};delete copy.primary;if(i===index)copy.primary=true;return copy;
  });
  cwPrimarySaving=true;characters=next;renderSlots();
  try{await saveCharacters(true);}
  catch(error){
    console.error(error);
    if(characters===next)characters=previous;
    if(currentUser?.uid===uid)gameAlert("Não foi possível salvar o personagem principal. Tente novamente.");
  }finally{
    cwPrimarySaving=false;
    if(currentUser?.uid===uid){
      renderSlots();
      if(!$("studio-screen").classList.contains("hidden"))
        $("character-slots").querySelector('[data-primary-index="'+index+'"]')?.focus({preventScroll:true});
    }
  }
}
const cwRosterPortraits=new Map();
function cwRosterPortrait(host,character){
  host.setAttribute("aria-hidden","true");
  if(character.model==="modular-v2"){
    const portrait=document.createElement("canvas");portrait.width=128;portrait.height=144;
    host.append(portrait);
    const {sex,hair,hairColor,skin,eyeStyle,outfit,customV1,salonHairTint,wardrobe}=character;
    const key=JSON.stringify([sex,hair,hairColor,skin,eyeStyle,outfit,customV1,salonHairTint,wardrobe]);
    let thumb=cwRosterPortraits.get(key);
    if(!thumb){
      const canvas=document.createElement("canvas");canvas.width=portrait.width;canvas.height=portrait.height;
      thumb=paintAtelierThumbnail(canvas,"models",{...defaults,...character}).then(()=>canvas);
      if(cwRosterPortraits.size>=28)cwRosterPortraits.delete(cwRosterPortraits.keys().next().value);
      cwRosterPortraits.set(key,thumb);
      thumb.catch(()=>{if(cwRosterPortraits.get(key)===thumb)cwRosterPortraits.delete(key);});
    }
    thumb.then(canvas=>{
      if(!portrait.isConnected)return;
      portrait.getContext("2d").drawImage(canvas,0,0);portrait.dataset.painted="true";
    }).catch(()=>{if(portrait.isConnected)cwClassicRosterPortrait(host,character);});
  }else cwClassicRosterPortrait(host,character);
}
function cwClassicRosterPortrait(host,character){
  const hex=(value,alt)=>typeof value==="string"&&/^#[0-9a-f]{6}$/i.test(value)?value:alt;
  const skin=hex(character.skin,defaults.skin),hair=hex(character.hairColor,defaults.hairColor);
  const cloth=hex(palettes.outfit[character.outfit],palettes.outfit.Casual);
  const length=character.hair==="Curto"?56:80;
  const bun=character.hair==="Coque"?`<circle cx="57" cy="21" r="14" fill="${hair}" stroke="#635269" stroke-width="2"/>`:"";
  const hat=chosenVariant(character,"chapeu");
  host.innerHTML=`<svg aria-hidden="true" viewBox="0 -8 110 146" focusable="false"><ellipse cx="55" cy="127" rx="37" ry="6" fill="#715c7c2b"/>
  <path d="M40 106v15m29-15v15" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
  <path d="M33 121q8-6 14 0m16 0q8-6 14 0" stroke="#75648d" stroke-width="7" stroke-linecap="round"/>
  <path d="m38 89-12 13m47-13 11 13" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
  <path d="M39 84h32l6 12-6 3 4 11H35l4-11-6-3Z" fill="${cloth}" stroke="#927691" stroke-width="2" stroke-linejoin="round"/>
  ${bun}<path d="M17 ${length}V56q0-33 37-34 39 1 39 34v${length-56}q-28 19-76 0Z" fill="${hair}" stroke="#635269" stroke-width="2"/>
  <path d="M23 59q15-4 29-20 14 16 35 16v10q0 24-32 24T23 65Z" fill="${skin}" stroke="#a47a78" stroke-width="1.8"/>
  <path d="M41 63h.1m28 0h.1" stroke="#574359" stroke-width="5.7" stroke-linecap="round"/>
  <ellipse cx="33" cy="72" rx="5" ry="2.8" fill="#e18f9a"/><ellipse cx="77" cy="72" rx="5" ry="2.8" fill="#e18f9a"/>
  <path d="M50 73q5 6 10 0" fill="none" stroke="#9b6477" stroke-width="2" stroke-linecap="round"/>
  ${hat?`<image href="${hat.image}" x="7" y="-6" width="96" height="51"/>`:""}</svg>`;
}
function renderSlots(){
  const root=$("character-slots");root.innerHTML="";
  const studio=$("studio-screen"),count=$("cw-roster-count"),description=studio.querySelector(".cw-hub-description");
  studio.dataset.account=currentUser?"online":"local";
  studio.dataset.count=String(characters.length);
  const label=characters.length+" de 5";
  if(count.textContent!==label)count.textContent=label;
  description.textContent=characters.length?"Crie personagens e volte ao seu mundo.":"Crie seu primeiro personagem para explorar o mundo.";
  const primaryIndex=cwPrimaryIndex();
  characters.forEach((character,index)=>{
    const b=document.createElement("button");b.className="character-slot"+(!creating&&selected===index?" active":"");
    b.type="button";
    b.innerHTML='<span class="slot-avatar"><span class="cw-slot-scene"></span></span><span class="cw-slot-copy"><span class="slot-name"></span><span class="slot-sub">Editar personagem</span></span>';
    b.querySelector(".slot-name").textContent=character.name||"Sem nome";
    cwRosterPortrait(b.querySelector(".cw-slot-scene"),character);
    if(index===primaryIndex){
      const badge=document.createElement("b");badge.className="cw-slot-main-badge";badge.textContent="★ Principal";
      b.querySelector(".slot-avatar").append(badge);
    }
    b.addEventListener("click",()=>selectCharacter(index));
    const row=document.createElement("div");row.className="cw-slot-row";row.classList.toggle("cw-primary-row",index===primaryIndex);
    const star=document.createElement("button");star.type="button";star.className="cw-primary-character";star.dataset.primaryIndex=String(index);
    const isPrimary=index===primaryIndex,name=character.name||"Personagem "+(index+1);
    star.textContent=isPrimary?"★":"☆";star.disabled=cwPrimarySaving;
    star.setAttribute("aria-pressed",String(isPrimary));
    star.setAttribute("aria-label","Definir "+name+" como personagem principal");
    star.title=isPrimary?"Personagem principal: "+name:"Definir "+name+" como principal";
    star.onclick=()=>cwChoosePrimary(index);
    const remove=document.createElement("button");remove.type="button";remove.disabled=cwPrimarySaving;remove.className="cw-delete-character";remove.title="Excluir personagem";remove.setAttribute("aria-label","Excluir "+(character.name||"personagem"));remove.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14m-9 0V4h4v3M7 7l1 13h8l1-13M10 10v7m4-7v7"/></svg>';remove.onclick=async()=>{if(!await new Promise(resolve=>{const dialog=document.createElement("dialog");dialog.className="cw-delete-dialog";const title=document.createElement("h3");title.textContent="Excluir personagem?";const msg=document.createElement("p");msg.textContent="Você realmente deseja excluir "+(character.name||"este personagem")+"? Seus animais também serão excluídos. Esta ação não pode ser desfeita.";const actions=document.createElement("div");actions.className="cw-delete-actions";const cancel=document.createElement("button");cancel.type="button";cancel.textContent="Cancelar";const yes=document.createElement("button");yes.type="button";yes.textContent="Excluir";yes.className="cw-confirm-delete";actions.append(cancel,yes);dialog.append(title,msg,actions);document.body.append(dialog);cancel.onclick=()=>dialog.close("no");yes.onclick=()=>dialog.close("yes");dialog.addEventListener("close",()=>{const ok=dialog.returnValue==="yes";dialog.remove();resolve(ok);},{once:true});dialog.showModal();cancel.focus();}))return;remove.disabled=true;const oldPrimary=cwPrimaryName(),before=characters.slice();const prefix="cw-pet-"+(currentUser?.uid||"demo")+"-";const next=keepBoutiqueInventoryOnDelete(before,index).map(c=>({...c}));next.forEach((c,i)=>{const oldIndex=i>=index?i+1:i;if(!Array.isArray(c.pets)){const old=c.pet||localStorage.getItem(prefix+oldIndex);c.pets=old?[{id:"legacy-"+oldIndex,breed:petBreed(old),...(c.petStay?{stay:c.petStay}:{})}]:[];delete c.pet;delete c.petStay;}});characters=next;try{await saveCharacters(cwPrimaryName()!==oldPrimary);for(let i=0;i<before.length;i++)localStorage.removeItem(prefix+i);cityPets.forEach(p=>p.remove());cityPets.clear();if(characters.length)selectCharacter(Math.min(index,characters.length-1));else newCharacter();renderSlots();}catch(error){characters=before;remove.disabled=false;console.error(error);gameAlert("Não foi possível excluir. Tente novamente.");}};row.append(b,star,remove);root.append(row);
  });
  if(characters.length<5){
    const b=document.createElement("button");b.type="button";b.className="character-slot add-slot";
    b.innerHTML='<span class="slot-avatar" aria-hidden="true"><span class="cw-slot-plus">+</span></span><span class="cw-slot-copy"><span class="slot-name">Criar personagem</span><span class="slot-sub">Um novo amigo para o seu mundo</span></span>';
    b.addEventListener("click",newCharacter);root.append(b);
  }
}
function openAuth(){message("");$("auth-dialog").showModal();}
$("character-name").addEventListener("input",e=>{current.name=e.target.value;});
$("save-character").addEventListener("click",async()=>{
  current.name=$("character-name").value.trim()||"Meu personagem";
  if(!ageProfiles[current.age])current.age="Criança";
  if(cwPrimarySaving)return;
  const oldPrimary=cwPrimaryName(),before=characters,wasCreating=creating,oldSelected=selected;
  const entry=preserveStudioHair({...current});delete entry.primary;
  if(creating){
    if(characters.length>=5)return gameAlert("Limite de 5 personagens atingido.");
    if(!characters.length)entry.primary=true;
    characters=[...characters,entry];selected=characters.length-1;creating=false;
  }else{
    if(characters[selected]?.primary===true)entry.primary=true;
    characters=characters.map((c,i)=>i===selected?entry:c);
  }
  const pending=characters;
  try{await saveCharacters(cwPrimaryName()!==oldPrimary);$("editor-heading").textContent="Personalizar personagem";current={...entry};fillEditor();renderSlots();gameAlert("Personagem salvo! ♡");}
  catch(error){
    if(characters===pending){characters=before;creating=wasCreating;selected=oldSelected;}
    console.error(error);gameAlert("Não foi possível salvar na nuvem. Verifique sua conexão e as regras do Firebase.");
  }
});
$("start-button").addEventListener("click",()=>{if(!currentUser){loadDemo();demoMode=true;$("save-status").textContent="● Modo demonstração";}showStudio();});
$("back-home").addEventListener("click",showWelcome);
$("account-button").addEventListener("click",async()=>{
  if(currentUser && auth){
    if(await gameConfirm("Deseja sair da sua conta do CELINE WORLD?")){
      try{await signOut(auth);}catch(error){message(authError(error));}
    }
  }else openAuth();
});
$("welcome-login").addEventListener("click",openAuth);
$("toggle-auth").addEventListener("click",()=>{
  authMode=authMode==="login"?"signup":"login";
  $("auth-title").textContent=authMode==="login"?"Sua aventura começa aqui!":"Crie sua conta!";
  $("auth-description").textContent=authMode==="login"?"Entre para guardar seus personagens na nuvem.":"Cadastre-se para levar seus personagens com você.";
  $("auth-submit").textContent=authMode==="login"?"Entrar":"Criar minha conta";
  $("toggle-auth").textContent=authMode==="login"?"Ainda não tenho conta. Criar agora":"Já tenho uma conta. Entrar";
});
$("demo-button").addEventListener("click",()=>{$("auth-dialog").close();currentUser=null;demoMode=true;loadDemo();updateAccountButton();$("save-status").textContent="● Modo demonstração";showStudio();});
$("auth-form").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!firebaseReady)return message("Falta configurar o arquivo firebase-config.js com os dados do app Web do Firebase.");
  const email=$("auth-email").value.trim(),password=$("auth-password").value;
  try{
    const credential=authMode==="login"?await signInWithEmailAndPassword(auth,email,password):await createUserWithEmailAndPassword(auth,email,password);
    currentUser=credential.user;updateAccountButton();await loadCloudCharacters(credential.user);$("auth-dialog").close();
  }catch(error){message(authError(error));}
});
$("google-login").addEventListener("click",async()=>{
  if(!firebaseReady)return message("Falta configurar o arquivo firebase-config.js com os dados do app Web do Firebase.");
  const provider=new GoogleAuthProvider();
  try{const result=await signInWithPopup(auth,provider);currentUser=result.user;updateAccountButton();await loadCloudCharacters(result.user);$("auth-dialog").close();}
  catch(error){
    if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(error.code)){
      try{await signInWithRedirect(auth,provider);}catch(redirectError){message(authError(redirectError));}
    }else message(authError(error));
  }
});
function authError(error){
  const messages={
    "auth/invalid-email":"Esse e-mail não parece válido.",
    "auth/user-not-found":"Não encontramos uma conta com esse e-mail.",
    "auth/wrong-password":"Senha incorreta.",
    "auth/invalid-credential":"E-mail ou senha incorretos.",
    "auth/email-already-in-use":"Esse e-mail já está cadastrado. Tente entrar.",
    "auth/weak-password":"A senha precisa ter pelo menos 6 caracteres.",
    "auth/popup-closed-by-user":"A janela de login foi fechada antes de concluir.",
    "auth/unauthorized-domain":"Adicione o domínio do site em Authentication → Settings → Authorized domains.",
    "auth/network-request-failed":"Falha de conexão. Verifique sua internet."
  };
  return messages[error.code]||("Não foi possível entrar: "+(error.message||error.code));
}
async function initializeFirebase(){
  try{
    const [appSdk,authSdk,databaseSdk]=await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js")
    ]);
    ({initializeApp}=appSdk);
    ({getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,
      signInWithEmailAndPassword,createUserWithEmailAndPassword,onAuthStateChanged,signOut}=authSdk);
    ({getDatabase,ref,get,set,update,onValue,onDisconnect,serverTimestamp,runTransaction}=databaseSdk);
    const {firebaseConfig}=await import("./firebase-config.js");
    if(!firebaseConfig || !firebaseConfig.apiKey || firebaseConfig.apiKey==="SUA_API_KEY")throw new Error("Firebase config ainda não preenchida");
    const app=initializeApp(firebaseConfig);auth=getAuth(app);db=getDatabase(app);firebaseReady=true;
    await getRedirectResult(auth).catch(error=>message(authError(error)));
    onAuthStateChanged(auth,async user=>{
      currentUser=user||null;updateAccountButton();
      if(user){
        try{await loadCloudCharacters(user);$("auth-dialog").close();}
        catch(error){console.error(error);message("Login concluído, mas não foi possível carregar os personagens. Confira as regras do Realtime Database.");}
      }else{
        cwResetLeaseSettings();
        $("save-status").textContent=demoMode?"● Modo demonstração":"● Não conectado";
        if(!demoMode){characters=[];showWelcome();}
      }
    });
  }catch(error){
    firebaseReady=false;updateAccountButton();
    $("save-status").textContent="● Modo demonstração";
    console.info("Firebase ainda não configurado:",error.message);
  }
}
loadDemo();
updateAccountButton();
initializeFirebase();


// Exploração inicial da cidade lateral
let worldX=180, worldDirection=1, worldMoveTimer=null;
function refreshStreetActors(){sky.querySelectorAll(".world-player[data-character-index]").forEach(a=>{a.style.display=characters[Number(a.dataset.characterIndex)]?.location?.place?"none":"";});const picker=$("world-character");Array.from(picker.options).forEach(o=>{if(o.value==="")return;const c=characters[Number(o.value)];if(c)o.textContent=(c.name||"Personagem")+(c.location?.place?" • "+(placeData[c.location.place]?.title||"Interior"):" • Rua");});}
function marketStreetSpawn(x,actor,streetBounds){
 const own=actor.getBoundingClientRect(),visualWidth=own.width||actor.offsetWidth,step=Math.max(58,visualWidth+13);
 const max=Math.max(0,sky.clientWidth-actor.offsetWidth);
 const center=value=>value+actor.offsetWidth/2;
 const neighbors=[...sky.querySelectorAll(".world-player")].filter(other=>other!==actor&&other.getClientRects().length).map(other=>{
   const r=other.getBoundingClientRect();
   return {center:r.left+r.width/2-streetBounds.left,width:r.width};
 });
 for(const offset of [0,-step,step,-step*2,step*2]){
   const candidate=clamp(x+offset,0,max);
   if(neighbors.every(other=>Math.abs(center(candidate)-other.center)>(visualWidth+other.width)/2+8))return candidate;
 }
 return x;
}
function streetGroundBottom(){const road=sky.querySelector(".road");if(!road)return 15;const b=sky.getBoundingClientRect(),r=road.getBoundingClientRect();return Math.max(0,b.bottom-r.top-r.height*.45);}
function alignStreetSpawn(){sky.querySelectorAll(".world-player[data-character-index]").forEach(actor=>{if(!actor.classList.contains("room-sitting"))actor.style.setProperty("bottom",streetGroundBottom()+"px");});syncCityPets();}
function renderWorldCharacter(preferred){
  const picker=$("world-character");
  document.querySelectorAll(".cw-locate-self .cw-locate-label").forEach(label=>{label.textContent=characters.length>1?"Personagens":"Onde estou?";});
  if(Number.isInteger(preferred))picker.dataset.lastIndex=String(preferred);
  else if(picker.value!=="")picker.dataset.lastIndex=picker.value;
  picker.replaceChildren();
  characters.forEach((character,index)=>{
    const option=document.createElement("option");
    option.value=String(index);option.textContent=(character.name||("Personagem "+(index+1)))+(character.location?.place?" • "+(placeData[character.location.place]?.title||"Interior"):" • Rua");picker.append(option);
  });
  picker.value=String(Math.max(0,Math.min(characters.length-1,Number(picker.dataset.lastIndex)||0)));
  const character=characters[0]||{...defaults};
  applyWorldCharacter(character);
  cityPlayer.dataset.characterIndex="0";updateEmotion(cityPlayer);
  sky.querySelectorAll(".city-companion").forEach(el=>el.remove());
  characters.slice(1).forEach((c,i)=>{
    const el=cityPlayer.cloneNode(true);el.removeAttribute("id");el.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));
    el.classList.add("city-companion");el.dataset.characterIndex=String(i+1);
    el.style.left=(65+(i%2)*75+Math.floor(i/2)*75)+"px";el.style.bottom=streetGroundBottom()+"px";
    applyWorldCharacter(c,el);updateEmotion(el);sky.append(el);bindCityCompanion(el,i+1);
  });refreshStreetActors();sky.querySelectorAll(".world-player[data-character-index]").forEach(renderPortableHand);
}
function applyWorldCharacter(character,player=$("world-player")){
  player.dataset.age=ageProfile(character).key;mountModular(player,character);applyClassicJewelry(player,character);
  player.style.setProperty("--p-skin",character.skin||defaults.skin);
  player.style.setProperty("--p-hair",character.hairColor||defaults.hairColor);
  player.style.setProperty("--p-outfit",palettes.outfit[character.outfit]||palettes.outfit.Casual);
  const name=player.querySelector(".world-player-name");if(name)name.textContent=character.name||"Meu personagem";
  const hair=player.querySelector(".player-hair");
  if(character.model==="modular-v2")delete player.dataset.classicHair;
  else player.dataset.classicHair=({Longo:"long",Coque:"bun",Cacheado:"curly",Curto:"short"})[character.hair]||"";
  hair.style.height=character.hair==="Curto"?"27px":character.hair==="Coque"?"43px":character.hair==="Cacheado"?"40px":"36px";
  hair.style.borderRadius=character.hair==="Cacheado"?"48% 48% 35% 35%":"70% 70% 30% 30%";
}
function enterWorld(online=false){
  if(!characters.length){
    if(currentUser){newCharacter();gameAlert("Crie e salve pelo menos um personagem antes de explorar a cidade.");return;}
    loadDemo();demoMode=true;
    if(!characters.length)characters=[{...defaults}];
  }
  // A previous room or plot dialog must never survive a new world entry.
  if(!$("place-overlay").classList.contains("hidden"))closePlace();
  if(plotDialog.open)plotDialog.close();
  $("studio-screen").classList.add("hidden");
  $("welcome-screen").classList.add("hidden");
  $("world-screen").classList.remove("hidden");
  worldX=180;standCityActor(cityPlayer);
  $("world-player").style.left=worldX+"px";$("world-player").style.bottom=streetGroundBottom()+"px";
  closeEmotionMenu();emotionStates.clear();resetPortableItems();sky.querySelectorAll(".portable-ground").forEach(el=>el.remove());
  const recoveryKey="cw-location-recovery-v83-"+(currentUser?.uid||"demo");if(!localStorage.getItem(recoveryKey)){characters.forEach(c=>{delete c.location;});localStorage.setItem(recoveryKey,"1");saveCharacters().catch(console.error);}cwRefreshHomeIdentity();renderWorldCharacter(cwPrimaryIndex());restorePortable(sky);
  if(online&&district!=="home")travelDistrict("home");
  requestAnimationFrame(()=>{alignStreetSpawn();$("world-viewport").scrollLeft=0;$("world-viewport").focus();});
}
let worldWalkVisual=null,worldWalkingActor=null;
function moveWorld(direction, distance=7){
  const pick=$("world-character").value;
  const index=pick===""?cwPrimaryIndex():Number(pick);
  const player=sky.querySelector('[data-character-index="'+index+'"]');
  if(!player||characters[index]?.location?.place)return;
  if(worldWalkingActor!==player)worldWalkingActor?.classList.remove("world-walking");
  worldWalkingActor=player;
  standCityActor(player);player.classList.add("world-walking");player.style.setProperty("--walk-direction",direction);
  clearTimeout(worldWalkVisual);worldWalkVisual=setTimeout(()=>player.classList.remove("world-walking"),160);
  worldDirection=direction;
  const x=Math.max(25,Math.min(sky.clientWidth-90,(parseFloat(player.style.left)||player.offsetLeft)+direction*distance));
  if(player===cityPlayer)worldX=x;
  player.style.left=x+"px";
  const viewport=$("world-viewport");
  viewport.scrollLeft=Math.max(0,Math.min(sky.clientWidth-viewport.clientWidth,x-viewport.clientWidth*.42));
}
function startWorldMove(direction){
  stopWorldMove();moveWorld(direction);
  let last=null;
  const frame=now=>{if(last!==null)moveWorld(direction,Math.min(32,now-last)*.20);last=now;worldMoveTimer=requestAnimationFrame(frame);};
  worldMoveTimer=requestAnimationFrame(frame);
}
function stopWorldMove(){if(worldMoveTimer){cancelAnimationFrame(worldMoveTimer);worldMoveTimer=null;}clearTimeout(worldWalkVisual);worldWalkingActor?.classList.remove("world-walking");worldWalkingActor=null;}
// Entrada no mundo: pointerup responde de forma confiável ao toque em celulares.

const immersiveWorld=$("world-screen");
const immersiveStyle=document.createElement("style");
immersiveStyle.textContent=`
html.cw-playing,body.cw-playing{overflow:hidden!important;overscroll-behavior:none}
#world-screen:not(.hidden){position:fixed;inset:0;z-index:1000;width:100%;height:100vh;height:100dvh;max-width:none;box-sizing:border-box;padding:0!important;background:#fff4fa;display:flex;flex-direction:column;gap:0;overflow:hidden}
#world-screen:fullscreen{width:100%;height:100%;background:#fff4fa}
#world-screen .world-topline{flex:0 0 auto;flex-direction:row;align-items:center;justify-content:space-between;margin:0;padding:6px 12px;gap:8px}
#world-screen .world-topline h2{font-size:clamp(16px,2.5vw,25px);margin:0}
#world-screen .world-topline .eyebrow{display:none}
#world-screen .world-actions{width:auto;display:flex;align-items:center;gap:6px}
#world-screen .world-actions .button{white-space:nowrap;padding:7px 10px;font-size:12px}
#world-screen .world-actions select{padding:6px;max-width:120px}
#world-screen .world-viewport{flex:1 1 0;min-height:0!important;height:auto!important;border:0;border-radius:0;width:100%;box-sizing:border-box}
#world-screen .world-bottom{flex:0 0 auto;flex-wrap:nowrap;padding:5px 12px;gap:8px}
#world-screen .world-bottom p{width:auto;text-align:left}
#world-screen .world-bottom .button{padding:7px 12px}
#world-screen .place-overlay:not(.hidden){position:absolute;inset:0;display:flex;padding:0;background:#fffafd;overflow:hidden}
#world-screen .place-panel{display:flex;flex-direction:column;width:100%;max-width:none;height:100%;max-height:none;border:0;border-radius:0;padding:8px 12px;box-sizing:border-box;overflow:auto;gap:4px}
#world-screen .place-heading{flex-shrink:0}
#world-screen .place-heading h2{font-size:clamp(16px,2.5vw,24px);margin:0}
#world-screen .place-description,#world-screen .place-prompt,#world-screen .place-feedback{margin:2px 0;font-size:11px}
#world-screen .place-scene{flex:1 0 160px;min-height:160px!important;height:auto!important}
#world-screen .place-items{flex-shrink:0}
/* A personagem acompanha a altura disponível sem mudar suas proporções. */
#world-screen .world-viewport,#world-screen .place-scene{container-type:size}
#world-screen .world-viewport .world-player{scale:clamp(1,calc(100cqh / 340px),1.65);transform-origin:bottom center}
#world-screen .place-scene .world-player{scale:clamp(1.15,calc(100cqh / 260px),1.9);transform-origin:bottom center}
@supports not (scale:calc(100px / 100px)){
 #world-screen .world-viewport .world-player{scale:1.25}
 #world-screen .place-scene .world-player{scale:1.45}
 @media(max-height:500px){#world-screen .world-viewport .world-player{scale:1}#world-screen .place-scene .world-player{scale:1.15}}
}

/* Escala comum para mobília, objetos e personagens dos interiores. */
#world-screen .place-scene > :is(.room-window,.room-wall-art,.room-shelf,.shop-sign,.shop-shelf,.shop-rack,.room-lamp){scale:var(--room-scale,1);transform-origin:top center}
#world-screen .place-scene > :is(.room-bed,.room-nightstand,.room-sofa,.room-plant,.shop-counter,.shop-stool,.friend-desk,.toy-box,.garden-table,.garden-chair,.room-cat,.cat-bed,.room-cabinet,.portable-ground){scale:var(--room-scale,1);transform-origin:bottom center}
#world-screen .place-scene > .world-player{scale:var(--room-actor-scale,1.15);transform-origin:bottom center}
#world-screen .place-scene > .room-rug{height:calc(35px * var(--room-scale,1))}
#cw-rotate-notice{display:none;position:absolute;inset:0;z-index:100;background:#fff4fa;color:#59466a;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:24px;gap:12px}
@media (orientation:portrait) and (pointer:coarse) and (max-width:900px){#world-screen:not(.hidden) #cw-rotate-notice{display:flex}}
@media (max-height:500px){#world-screen .world-character-label,#world-screen .world-bottom p,#world-screen .place-heading .eyebrow,#world-screen .place-description,#world-screen .place-prompt{display:none}#world-screen .place-panel{padding:4px 8px}#world-screen .place-heading .button{padding:5px 9px;font-size:11px}}
`;
immersiveStyle.textContent += `
@media (max-height:480px) and (orientation:landscape){
 #world-screen .world-topline{padding:3px 6px;gap:4px}
 #world-screen .world-actions{gap:3px;min-width:0;flex-wrap:wrap;justify-content:flex-end}
 #world-screen .world-actions .button,#world-screen .world-actions select{font-size:10px;padding:4px 6px;min-height:26px}
 #world-screen .world-topline h2{font-size:14px}
 #world-screen .world-bottom{padding:3px 6px;gap:4px}
 #world-screen .place-shortcuts{display:flex;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;min-width:0;width:auto;flex:1;margin:0;gap:4px}
 #world-screen .place-shortcut{flex:none;min-height:28px;padding:4px 8px;font-size:10px;white-space:nowrap}
 #world-screen .world-bottom .button{padding:4px 8px;font-size:11px}
 #world-screen .cw-district-label{display:none}
 #world-screen .world-town{bottom:78px}
 #world-screen .world-ground{height:86px}
 #world-screen .sidewalk{height:30px}
 #world-screen .road{height:56px}
 #world-screen .road-mark{top:27px}
 #world-screen .world-town .town-house,#world-screen .world-town .town-shop,#world-screen .world-town .cw-town-extra{scale:.65;transform-origin:bottom left}
 #world-screen .world-viewport .world-player{scale:.72;transform-origin:bottom center;max-height:none}
 #world-screen .place-scene{flex:1 1 0;min-height:0!important}
 #world-screen .place-items{display:flex;flex-wrap:nowrap;overflow-x:auto;max-height:32px}
 #world-screen .place-items button{flex:none;font-size:10px;padding:3px 6px}
 #world-screen .place-feedback{font-size:10px;margin:0}
}
`;
immersiveStyle.textContent += `
#world-screen .world-bottom,#world-screen .place-description,#world-screen .place-prompt,#world-screen .place-feedback,#world-screen .place-items,#world-screen .room-walk-controls,#world-screen .place-heading .eyebrow{display:none!important}
#world-screen .place-panel{padding:0!important;gap:0!important;position:relative}
#world-screen .place-heading{position:absolute;top:0;left:0;right:0;z-index:20;pointer-events:none;padding:6px 10px;box-sizing:border-box}
#world-screen .place-heading>div{display:none}
#world-screen .place-heading #close-place{pointer-events:auto;margin-left:auto}
#world-screen .place-scene{flex:1 0 0!important;min-height:0!important;border:0!important;border-radius:0!important;margin:0!important;width:100%}
#world-screen .place-scene[data-place="park"]{width:135%!important;min-width:720px;max-width:none!important}
#world-screen .world-topline{position:absolute;top:0;left:0;right:0;z-index:20;background:transparent;pointer-events:none}
#world-screen .world-topline .world-actions,#world-screen .world-topline button,#world-screen .world-topline select{pointer-events:auto}
#world-screen .world-viewport{flex:1 1 100%;height:100%!important}
`;
immersiveStyle.textContent += `#world-screen .world-viewport{min-width:0!important;max-width:100%!important;overflow-x:auto!important;scroll-behavior:auto!important}#world-screen .place-panel:has(.place-scene[data-place="park"]){min-width:0!important;max-width:100%!important;overflow-x:auto!important;scroll-behavior:auto!important}#world-screen .place-scene[data-place="park"]{align-self:flex-start;flex-shrink:0!important}`;
immersiveStyle.textContent += `#world-screen .world-viewport .world-player{scale:clamp(.7,calc(70cqh / 340px),1.155)}@media(max-height:480px) and (orientation:landscape){#world-screen .world-viewport .world-player{scale:.504}}@supports not (scale:calc(100px / 100px)){#world-screen .world-viewport .world-player{scale:.875}@media(max-height:500px){#world-screen .world-viewport .world-player{scale:.7}}}`;
immersiveStyle.textContent += `
#world-screen #world-character,#world-screen .world-character-label,#world-screen .world-topline h2{display:none!important}
#world-screen .cw-locate-self{pointer-events:auto;display:inline-flex;align-items:center;gap:6px;border:1px solid #ffffffb0;border-radius:18px;padding:7px 12px;background:#fff9eddb;color:#665579;box-shadow:0 2px 8px #59466a22;font:600 12px inherit;font-size:12px;cursor:pointer;white-space:nowrap}
#world-screen .cw-locate-self svg{width:16px;height:16px;flex:none}
#world-screen .place-heading .cw-locate-self{margin-right:auto}
`;
immersiveStyle.textContent += `
#world-screen #world-viewport{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;overflow-y:hidden!important}
#world-screen #world-viewport .world-sky{height:100%!important;min-height:0!important}
#world-screen #world-viewport .world-player{scale:var(--cw-street-scale,1.12)!important;transform-origin:bottom center}
#world-screen #world-viewport .cw-follow-pet{scale:var(--cw-street-scale,1.12);transform-origin:bottom center}
#world-screen .place-scene[data-place="park"] .room-avatar:is([data-park-ride="swing"],[data-remote-ride="swing"]){transition:none!important}
`;
immersiveStyle.textContent += `
#world-screen .cw-scene-pan{touch-action:none!important;overscroll-behavior-x:contain}
#world-screen .cw-scene-pan > .place-scene{touch-action:none!important}
`;
document.head.append(immersiveStyle);
const cwStreetViewport=$("world-viewport");
function cwFitStreet(){const h=cwStreetViewport.clientHeight;if(!h)return;cwStreetViewport.style.setProperty("--cw-street-scale",String(Math.max(.48,Math.min(1.12,h/340))));requestAnimationFrame(()=>sky.querySelectorAll(".world-player[data-city-bench]").forEach(a=>{const bench=document.getElementById(a.dataset.cityBench);if(bench)cwAlignStreetBench(a,bench,Number(a.dataset.benchSlot));}));}
if(typeof ResizeObserver==="function")new ResizeObserver(cwFitStreet).observe(cwStreetViewport);
window.addEventListener("resize",cwFitStreet);cwFitStreet();

const cwCastDialog=document.createElement("dialog");
cwCastDialog.className="cw-cast-dialog";
cwCastDialog.setAttribute("aria-labelledby","cw-cast-title");
cwCastDialog.innerHTML='<header><h2 id="cw-cast-title">Meus personagens</h2><button type="button" aria-label="Fechar personagens">×</button></header><div class="cw-cast-list"></div>';
$("world-screen").append(cwCastDialog);
cwCastDialog.querySelector("header button").onclick=()=>cwCastDialog.close();
function cwOpenCast(){
  const scene=$("place-scene"),inside=!$("place-overlay").classList.contains("hidden");
  const list=cwCastDialog.querySelector(".cw-cast-list");
  const selected=cwSelectedWorldIndex();
  list.replaceChildren();
  characters.forEach((c,index)=>{
    const loc=c.location,actor=inside&&scene.querySelector(':scope > .room-avatar[data-character-index="'+index+'"]');
    const canBring=inside&&!loc?.place&&scene._bringHouseActor&&!scene.querySelector(".cw-bathroom");
    const name=c.name||"Personagem "+(index+1);
    const row=document.createElement("div");
    const details=document.createElement("div"),title=document.createElement("strong"),status=document.createElement("small");
    title.textContent=name;
    const floor=actor?.dataset?.houseLevel??loc?.level??(loc?.pose==="sleep"?"upper":"ground");
    const twoFloors=actor?scene.hasAttribute("data-upper-bedroom"):(floor==="upper"||modelInfo(Object.hasOwn(demoHomeIds,loc?.place)?demoHomeIds[loc.place]:residentialPlots[Number(loc?.place?.slice(3))]?.model)?.floors===2);
    const venue=loc?.place&&(placeData[loc.place]?.title||(loc.place.startsWith("lot")?"Casa":"Interior"));
    status.textContent=(venue?(venue+(twoFloors?" · "+(floor==="upper"?"Andar de cima":"Térreo"):"")):"Na rua")+(index===selected?" · Selecionado":"");
    details.append(title,status);
    const button=document.createElement("button");button.type="button";button.textContent=canBring?"Trazer para cá":"Localizar";
    button.setAttribute("aria-label",button.textContent+": "+name);
    button.onclick=()=>{cwCastDialog.close();if(canBring)scene._bringHouseActor?.(index);else locateCharacter(index);};
    row.append(details,button);list.append(row);
  });
  if(!cwCastDialog.open)cwCastDialog.showModal();
}
function cwLocateButton(){
  const b=document.createElement("button");b.type="button";b.className="cw-locate-self";
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span class="cw-locate-label">Onde estou?</span>';
  b.onclick=()=>{if(characters.length>1)cwOpenCast();else locateCharacter(cwSelectedWorldIndex());};return b;
}
document.querySelector(".world-topline").prepend(cwLocateButton());document.querySelector(".place-heading").prepend(cwLocateButton());
const scaledRoom=$("place-scene");
function resizeRoomContents(){
 const w=scaledRoom.clientWidth,h=scaledRoom.clientHeight;
 if(!w||!h)return;
 const scale=Math.max(.45,Math.min(2.7,w/540,h/250));
 scaledRoom.style.setProperty("--room-scale",String(scale));
 scaledRoom.style.setProperty("--room-actor-scale",String(scale*1.22*.7));
 scaledRoom._syncTableLamp?.();
 scaledRoom._syncHomeFurniture?.();
 if(scaledRoom.dataset.place==="pets")cwFitPetShopActors(scaledRoom);
 if(scaledRoom.dataset.place==="market")cwFitMarketActors(scaledRoom);
 if(["shop","bemol"].includes(scaledRoom.dataset.place))cwFitBoutiqueActors(scaledRoom);
 scaledRoom.querySelectorAll(".world-player:has(> .cw-shopping-bag)").forEach(alignShoppingBags);
}
if(typeof ResizeObserver==="function")new ResizeObserver(resizeRoomContents).observe(scaledRoom);
window.addEventListener("resize",resizeRoomContents);

const fullButton=document.createElement("button");fullButton.type="button";fullButton.className="button button-light";fullButton.textContent="⛶ Tela cheia";fullButton.setAttribute("aria-label","Alternar tela cheia");
$("leave-world").before(fullButton);
const rotateNotice=document.createElement("div");rotateNotice.id="cw-rotate-notice";
rotateNotice.innerHTML='<span style="font-size:48px">↻ 📱</span><strong>Vire o celular na horizontal</strong><span>Assim você aproveita todo o mundo!</span><button type="button" class="button button-primary">Tela cheia</button><button type="button" class="button button-light cw-rotate-exit">Voltar</button>';
immersiveWorld.append(rotateNotice);
const fullscreenRoot=document.documentElement;
const currentFullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function startImmersive(){
 if(immersiveWorld.classList.contains("hidden"))return;
 document.documentElement.classList.add("cw-playing");document.body.classList.add("cw-playing");
 try{
  const request=fullscreenRoot.requestFullscreen||fullscreenRoot.webkitRequestFullscreen;
  if(!currentFullscreen()&&request)await request.call(fullscreenRoot);
 }catch(error){console.warn("Tela cheia indisponível",error);}
 if(matchMedia("(pointer:coarse)").matches&&currentFullscreen()){
  try{await screen.orientation?.lock?.("landscape");}catch(_){}
 }
 refreshFullscreen();
}
function exitImmersiveFullscreen(){
 try{screen.orientation?.unlock?.();}catch(_){}
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 if(currentFullscreen()&&exit){try{Promise.resolve(exit.call(document)).catch(()=>{});}catch(_){}}
}
function endImmersive(){
 document.documentElement.classList.remove("cw-playing");document.body.classList.remove("cw-playing");
 exitImmersiveFullscreen();
}
function refreshFullscreen(){fullButton.textContent=currentFullscreen()?"⛶ Sair da tela cheia":"⛶ Tela cheia";}
fullButton.addEventListener("click",()=>{if(currentFullscreen())exitImmersiveFullscreen();else startImmersive();});
rotateNotice.querySelector(".button-primary").addEventListener("click",startImmersive);
rotateNotice.querySelector(".cw-rotate-exit").addEventListener("click",()=>$("leave-world").click());
document.addEventListener("fullscreenchange",refreshFullscreen);
document.addEventListener("webkitfullscreenchange",refreshFullscreen);
$("leave-world").addEventListener("click",endImmersive);
const enterWorldButton=$("enter-world");
enterWorldButton.addEventListener("click",()=>{
 try{enterWorld();startImmersive();}catch(error){console.error("Falha ao entrar no mundo:",error);gameAlert("Não foi possível abrir o mundo. Atualize a página e tente novamente.");}
});
$("leave-world").addEventListener("click",()=>{stopWorldMove();$("world-screen").classList.add("hidden");$("studio-screen").classList.remove("hidden");});
function locateCharacter(idx){
 const ch=characters[idx];if(!ch)return; $("world-character").value=String(idx);$("world-character").dataset.lastIndex=String(idx);
 const openScene=$("place-scene");
 if(!$("place-overlay").classList.contains("hidden")&&ch.location?.place===openScene.dataset.place&&openScene._focusHouseResident?.(idx))return;
 if(!$("place-overlay").classList.contains("hidden"))closePlace();
 const loc=ch.location;
 if(loc?.place&&loc.district&&districts[loc.district]&&district!==loc.district)travelDistrict(loc.district);
 if(loc?.place&&/^lot[0-9]$/.test(loc.place)){
   if(!onlineSession){gameAlert("Este personagem está numa casa online. Entre no modo online para encontrá-lo.");return;}
   if(district!=="home")travelDistrict("home");
   enterPrivateHome(Number(loc.place.slice(3)));
   return;
 }
 if(loc?.place&&placeData[loc.place]){
   if(loc.district&&districts[loc.district]&&district!==loc.district)travelDistrict(loc.district);
   openPlace(loc.place,null,idx);return;
 }
 const el=sky.querySelector('[data-character-index="'+idx+'"]');if(!el)return;
 city.scrollLeft=clamp(el.offsetLeft-city.clientWidth/2,0,Math.max(0,sky.clientWidth-city.clientWidth));
 el.animate?.([{filter:"brightness(1)"},{filter:"brightness(1.35)"},{filter:"brightness(1)"}],{duration:500});
}
$("world-character").addEventListener("change",e=>{if(e.target.value!=="")locateCharacter(Number(e.target.value));});


function bindHold(button,direction,start,stop,step){
  let active=null;
  const release=e=>{if(active===null || (e.pointerId!==undefined && e.pointerId!==active))return;active=null;stop();};
  button.addEventListener("pointerdown",e=>{
    if(e.button!==0 || active!==null)return;
    e.preventDefault();active=e.pointerId;
    try{button.setPointerCapture(e.pointerId);}catch(_){}
    start(direction);
  });
  for(const type of ["pointerup","pointercancel","lostpointercapture"])button.addEventListener(type,release);
  button.addEventListener("click",e=>{if(e.detail===0 && active===null)step(direction);});
  return release;
}
const worldReleases=[];
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const hit=(x,y,r)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
const cwActorDragStarts=new WeakMap();
function dragPointer(el,{start,move,end,cancel,onTap,edgePan=false}){
  let id=null,walkTimer=null,lastX=0,lastY=0,edgeFrame=null,edgeLast=null,edgeEvent=null;
  const isActor=el.classList.contains("world-player");
  let tapX=0,tapY=0,tapMoved=false,moveX=0,moveY=0,alternateTap=null;
  const stopWalk=()=>{clearTimeout(walkTimer);el.classList.remove("cw-drag-walking");};
  const animateWalk=()=>{el.classList.add("cw-drag-walking");clearTimeout(walkTimer);walkTimer=setTimeout(stopWalk,180);};
  const stopEdge=()=>{if(edgeFrame!==null)cancelAnimationFrame(edgeFrame);edgeFrame=null;edgeLast=null;edgeEvent=null;};
  const edgeTick=now=>{
    edgeFrame=null;if(id===null||!edgeEvent||!el.isConnected)return;
    const street=el.closest("#world-viewport"),park=el.closest(':is(.place-scene[data-place="park"],.place-scene[data-place="camp"],.place-scene.cw-wide-house)');const viewport=street||park?.closest(".place-panel");
    if(!viewport||(street&&!$("place-overlay").classList.contains("hidden"))||$("world-screen").classList.contains("hidden"))return;
    const r=viewport.getBoundingClientRect(),zone=Math.min(85,r.width*.25),x=edgeEvent.clientX;
    const strength=x<r.left+zone?-clamp((r.left+zone-x)/zone,0,1):x>r.right-zone?clamp((x-r.right+zone)/zone,0,1):0;
    const dt=edgeLast===null?16:Math.min(32,now-edgeLast);edgeLast=now;
    if(strength){
      const before=viewport.scrollLeft;
      viewport.scrollLeft=before+Math.sign(strength)*Math.max(1,Math.pow(Math.abs(strength),1.5)*.85*dt);
      if(viewport.scrollLeft!==before){move(edgeEvent);if(isActor)animateWalk();}
    }
    edgeFrame=requestAnimationFrame(edgeTick);
  };
  const begin=(e,tap=null)=>{
    if(id!==null||e.button!==0||start(e)===false)return false;
    alternateTap=tap;
    id=e.pointerId;moveX=tapX=e.clientX;moveY=tapY=e.clientY;tapMoved=false;if(isActor)closeEmotionMenu();lastX=e.clientX;lastY=e.clientY;stopWalk();stopEdge();e.preventDefault();e.stopPropagation();try{el.setPointerCapture(id);}catch(_){}
    return true;
  };
  el.addEventListener("pointerdown",e=>begin(e));
  if(isActor)cwActorDragStarts.set(el,begin);
  el.addEventListener("pointermove",e=>{
    if(e.pointerId!==id)return;
    e.preventDefault();if(Math.hypot(e.clientX-tapX,e.clientY-tapY)>6)tapMoved=true;if(isActor&&!tapMoved)return;moveX=e.clientX;moveY=e.clientY;move(e);
    if((isActor||edgePan)&&el.closest('#world-viewport,:is(.place-scene[data-place="park"],.place-scene[data-place="camp"],.place-scene.cw-wide-house)')){edgeEvent=e;if(edgeFrame===null)edgeFrame=requestAnimationFrame(edgeTick);}
    if(isActor&&Math.hypot(e.clientX-lastX,e.clientY-lastY)>=2){
      lastX=e.clientX;lastY=e.clientY;el.classList.add("cw-drag-walking");
      clearTimeout(walkTimer);walkTimer=setTimeout(stopWalk,180);
    }
  });
  for(const type of ["pointerup","pointercancel","lostpointercapture"])el.addEventListener(type,e=>{
    if(e.pointerId!==id)return;id=null;stopWalk();stopEdge();
    const tap=alternateTap;alternateTap=null;
    if(type!=="pointerup"){cancel?.(e);return;}
    if(isActor){
      // A quick touch can finish beyond the last delivered move sample.
      const dragged=tapMoved||Math.hypot(e.clientX-tapX,e.clientY-tapY)>6;
      if(!dragged){cancel?.(e);if(tap)tap(e);else if(!onTap?.(e))openEmotionMenu(el);return;}
      if(e.clientX!==moveX||e.clientY!==moveY)move(e);
    }
    end?.(e);
  });
  return ()=>{stopWalk();stopEdge();if(id!==null){const old=id;id=null;alternateTap=null;cancel?.();try{el.releasePointerCapture(old);}catch(_){}}};
}
const city=$("world-viewport"),cityPlayer=$("world-player"),sky=city.querySelector(".world-sky");
sky.querySelector(".world-town").insertAdjacentHTML("beforeend",schoolFacade);
let cityGrabX=0,cityGrabY=0,cityMoved=false,cityStartX=0,cityStartY=0;
function cwConfinePetShopActor(actor,scene,desiredBottom){
 if(scene.dataset.place!=="pets"||!actor.getClientRects().length)return;
 const panel=scene.querySelector(".ps-care"),b=scene.getBoundingClientRect();
 if(!panel||!b.height||!scene.clientHeight)return;
 const canvas=actor.classList.contains("cw-modular")?actor.querySelector(".cw-modular-canvas"):null;
 const art=(canvas||actor).getBoundingClientRect();
 const sy=b.height/scene.clientHeight;
 const safeTop=panel.getBoundingClientRect().bottom+3;
 const current=parseFloat(actor.style.bottom)||0;
 const rendered=parseFloat(getComputedStyle(actor).bottom)||0;
 // Preserve the sender's normalized position when it fits. A narrower viewer,
 // an old saved position, or a drag into the panels stays on the visible floor.
 const maxBottom=Math.max(2,rendered+(art.top-safeTop)/sy);
 const target=clamp(desiredBottom??current,2,maxBottom);
 if(Math.abs(target-current)>.1)actor.style.setProperty("bottom",target+"px","important");
}
function cwFitPetShopActors(scene){
 scene.querySelectorAll(":scope > .room-avatar").forEach(actor=>cwConfinePetShopActor(actor,scene));
}
function cwConfineMarketActor(actor,scene,desiredBottom){
 const shelves=scene.querySelector(".market-shelves");
 if(!shelves||!actor.getClientRects().length||!scene.clientHeight)return;
 // The viewer's rendered avatar height sets the top of the walking lane.
 // A saved or remote position from a taller phone cannot move it behind a shelf.
 const bounds=scene.getBoundingClientRect(),sy=bounds.height/scene.clientHeight;
 if(!sy)return;
 const art=actor.classList.contains("cw-modular")?actor.querySelector(".cw-modular-canvas")||actor:actor;
 const current=parseFloat(getComputedStyle(actor).bottom)||0;
 const safeTop=shelves.getBoundingClientRect().bottom+3;
 const priorScale=parseFloat(getComputedStyle(actor).scale)||1;
 const naturalHeight=art.getBoundingClientRect().height/priorScale;
 const preferred=matchMedia("(max-height:500px)").matches?1.14:1.08;
 const fit=clamp((bounds.bottom-safeTop-2*sy)/Math.max(1,naturalHeight),.48,preferred);
 if(Math.abs(fit-priorScale)>.002)actor.style.setProperty("--cw-market-actor-fit",fit.toFixed(4));
 const maxBottom=Math.max(2,current+(art.getBoundingClientRect().top-safeTop)/sy);
 const bottom=clamp(desiredBottom??current,2,maxBottom);
 const inline=parseFloat(actor.style.bottom);
 if(!Number.isFinite(inline)||Math.abs(inline-bottom)>.1||!actor.style.bottom.endsWith("px"))actor.style.setProperty("bottom",bottom+"px","important");
}
function cwFitMarketActors(scene){
 if(scene.dataset.place!=="market")return;
 scene.querySelectorAll(":scope > .room-avatar").forEach(actor=>cwConfineMarketActor(actor,scene));
}
function cwConfineBoutiqueActor(actor,scene,desiredBottom){
 if(!actor.getClientRects().length||!scene.clientHeight)return;
 const bounds=scene.getBoundingClientRect(),sy=bounds.height/scene.clientHeight;
 if(!sy)return;
 const shelves=scene.querySelector(".cb-clothes,.bm-cabinets");
 if(!shelves)return;
 const safeTop=shelves.getBoundingClientRect().bottom+4;
 const art=actor.classList.contains("cw-modular")?actor.querySelector(".cw-modular-canvas")||actor:actor;
 const current=parseFloat(getComputedStyle(actor).bottom)||0;
 const scale=parseFloat(getComputedStyle(actor).scale)||1;
 const naturalHeight=art.getBoundingClientRect().height/scale;
 const fit=clamp((bounds.bottom-safeTop-5*sy)/Math.max(1,naturalHeight),.45,1.16);
 if(Math.abs(fit-scale)>.003)actor.style.setProperty("--cb-avatar-fit",fit.toFixed(4));
 const end=Math.max(4,current+(art.getBoundingClientRect().top-safeTop)/sy);
 const next=clamp(desiredBottom??current,4,end);
 if(Math.abs((parseFloat(actor.style.bottom)||0)-next)>.13||!actor.style.bottom.endsWith("px"))actor.style.setProperty("bottom",next+"px","important");
}
function cwFitBoutiqueActors(scene){scene.querySelectorAll(":scope > .room-avatar").forEach(actor=>cwConfineBoutiqueActor(actor,scene));}
function dragActorTo(actor,container,left,top,percent=false){
 const r=actor.getBoundingClientRect(),b=container.getBoundingClientRect();
 const dx=left-r.left,dy=top-r.top;
 const maxX=Math.max(0,b.width-r.width),maxY=Math.max(0,b.height-r.height);
 const correctedX=clamp(left-b.left,0,maxX)-(r.left-b.left);
 const correctedY=clamp(top-b.top,0,maxY)-(r.top-b.top);
 const nextLeft=actor.offsetLeft+correctedX;
 const nextBottom=container.clientHeight-actor.offsetTop-actor.offsetHeight-correctedY;
 actor.style.setProperty("left",percent?(nextLeft/Math.max(1,container.clientWidth)*100)+"%":nextLeft+"px",percent?"important":"");
 actor.style.setProperty("bottom",nextBottom+"px",percent?"important":"");
 if(percent&&container.dataset.place==="pets")cwConfinePetShopActor(actor,container);
 if(percent&&container.dataset.place==="market")cwConfineMarketActor(actor,container,nextBottom);
 if(percent&&["shop","bemol"].includes(container.dataset.place))cwConfineBoutiqueActor(actor,container,nextBottom);
 if(percent&&container.dataset.place==="salon")actor.style.setProperty("bottom",clamp(nextBottom,4,container.clientHeight*.15)+"px","important");
 return nextLeft;
}
function cwAlignStreetBench(actor,bench,slot){
 const b=sky.getBoundingClientRect(),r=bench.getBoundingClientRect(),sx=b.width/Math.max(1,sky.clientWidth),sy=b.height/Math.max(1,sky.clientHeight);
 const canvas=actor.querySelector(".cw-modular-canvas"),q=(canvas||actor).getBoundingClientRect();
 const hip=canvas&&actor.classList.contains("cw-modular")?q.top+q.height*478/640:(actor.querySelector(".player-body")?.getBoundingClientRect().bottom??q.top+q.height*.72);
 const seat=r.bottom-14*r.height/48;
 actor.style.setProperty("transition","none","important");
 actor.style.setProperty("left",(actor.offsetLeft+(r.left+r.width*(slot===0?.25:.75)-q.left-q.width/2)/Math.max(.01,sx))+"px","important");
 actor.style.setProperty("bottom",((parseFloat(getComputedStyle(actor).bottom)||0)+(hip-seat)/Math.max(.01,sy))+"px","important");
}
function sitCityBench(actor,bench,preferredSlot){
 const occupied=[...sky.querySelectorAll('.world-player.room-sitting')].filter(a=>a!==actor&&a.dataset.cityBench===bench.id);
 if(occupied.length>=2){portableFeedback("Este banco está ocupado!");return false;}
 const r=bench.getBoundingClientRect(),b=sky.getBoundingClientRect();
 const slot=preferredSlot??[0,1].find(n=>!occupied.some(a=>Number(a.dataset.benchSlot)===n));
 if(slot===undefined||occupied.some(a=>Number(a.dataset.benchSlot)===slot)){portableFeedback('Este lugar está ocupado! Escolha o assento vazio.');return false;}
 const x=r.left-b.left+r.width*(slot===0?.25:.75)-actor.offsetWidth/2;
 actor.dataset.benchSlot=String(slot);
 actor.style.left=x+"px";actor.style.bottom=(b.bottom-r.bottom-8)+"px";
 actor.classList.add("room-sitting");actor.dataset.cityBench=bench.id;cwAlignStreetBench(actor,bench,slot);requestAnimationFrame(()=>{if(actor.dataset.cityBench===bench.id)cwAlignStreetBench(actor,bench,slot);});
 if(actor===cityPlayer)worldX=x;
 portableFeedback("Que gostoso descansar na praça!");return true;
}
function standCityActor(actor){actor.classList.remove("room-sitting");delete actor.dataset.cityBench;delete actor.dataset.benchSlot;}
function dropCityBench(actor,e){const bench=[...sky.querySelectorAll(".cw-city-bench")].find(b=>hit(e.clientX,e.clientY,b.getBoundingClientRect()));if(!bench)return false;const r=bench.getBoundingClientRect();sitCityBench(actor,bench,e.clientX<r.left+r.width/2?0:1);return true;}
sky.querySelectorAll(".cw-city-bench").forEach(bench=>bench.addEventListener("click",e=>{
 const actor=sky.querySelector('[data-character-index="'+Number($("world-character").value)+'"]')||cityPlayer;
 const r=bench.getBoundingClientRect();const slot=e.detail===0?undefined:(e.clientX<r.left+r.width/2?0:1);if(actor.dataset.cityBench===bench.id&&Number(actor.dataset.benchSlot)===slot){standCityActor(actor);return;}sitCityBench(actor,bench,slot);
}));
function bindCityCompanion(el,index){
 let gx=0,gy=0,sx=0,sy=0,moved=false;
 dragPointer(el,{
 start:e=>{standCityActor(el);const r=el.getBoundingClientRect();gx=e.clientX-r.left;gy=e.clientY-r.top;sx=e.clientX;sy=e.clientY;moved=false;$("world-character").value=String(index);el.classList.add("cw-grabbed");},
 move:e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>5||Math.abs(el.offsetLeft-(e.clientX-sky.getBoundingClientRect().left-gx))>2)moved=true;const r=sky.getBoundingClientRect();dragActorTo(el,sky,e.clientX-gx,e.clientY-gy);},
 end:e=>{el.classList.remove("cw-grabbed");if(!moved)return;if(dropCityBench(el,e))return;const door=buildings.filter(([sel])=>document.querySelector(sel).getClientRects().length).find(([sel])=>hit(e.clientX,e.clientY,sky.querySelector(sel).getBoundingClientRect()));if(door)openPlace(door[1],index);},
 cancel:()=>el.classList.remove("cw-grabbed")
 });
}
dragPointer(cityPlayer,{
  start:e=>{standCityActor(cityPlayer);stopWorldMove();$("world-character").value="0";const r=cityPlayer.getBoundingClientRect();cityGrabX=e.clientX-r.left;cityGrabY=e.clientY-r.top;cityStartX=e.clientX;cityStartY=e.clientY;cityMoved=false;cityPlayer.classList.add("cw-grabbed");},
  move:e=>{if(Math.hypot(e.clientX-cityStartX,e.clientY-cityStartY)>5||Math.abs(worldX-(e.clientX-sky.getBoundingClientRect().left-cityGrabX))>2)cityMoved=true;const r=sky.getBoundingClientRect();worldX=dragActorTo(cityPlayer,sky,e.clientX-cityGrabX,e.clientY-cityGrabY);},
  end:e=>{cityPlayer.classList.remove("cw-grabbed");if(!cityMoved)return;if(dropCityBench(cityPlayer,e))return;const door=buildings.filter(([sel])=>document.querySelector(sel).getClientRects().length).find(([sel])=>hit(e.clientX,e.clientY,sky.querySelector(sel).getBoundingClientRect()));if(door)openPlace(door[1],0);},
  cancel:()=>cityPlayer.classList.remove("cw-grabbed")
});
const panObjectSelector=".world-player[data-character-index],.cw-follow-pet:not(.cw-online-pet),.portable-ground,.room-pickable,.cw-pet-menu,[data-local-dining-guest],[data-pan-ignore],input,select,textarea,[contenteditable]";
bindScenePan(city,{canStart:e=>!e.target.closest(panObjectSelector)});
let cleanupRoom=()=>{};
window.addEventListener("pointerup",e=>worldReleases.forEach(fn=>fn(e)));
window.addEventListener("pointercancel",e=>worldReleases.forEach(fn=>fn(e)));
window.addEventListener("blur",()=>{worldReleases.forEach(fn=>fn({}));stopWorldMove();cleanupRoom();});
document.addEventListener("visibilitychange",()=>{if(document.hidden){worldReleases.forEach(fn=>fn({}));stopWorldMove();cleanupRoom();}});
window.addEventListener("keydown",e=>{
  if($("world-screen").classList.contains("hidden") || !$("place-overlay").classList.contains("hidden") || e.target.matches("input,select,textarea"))return;
  if(["ArrowLeft","a","A"].includes(e.key)){e.preventDefault();moveWorld(-1);}
  if(["ArrowRight","d","D"].includes(e.key)){e.preventDefault();moveWorld(1);}
});
// Inventário por personagem, preservado durante a exploração.
const pendingKitchenItems=new WeakSet();
let carriedItems=new Map(), placedItems=new Map(), marketBaskets=new Map(), itemSerial=0;
function resetPortableItems(){carriedItems=new Map();placedItems=new Map();marketBaskets.clear();itemSerial=0;}
function actorIndex(actor){return Number(actor.dataset.characterIndex)||0;}
const isShoppingBag=item=>item?.market===true&&item.text==="🛍️"&&Array.isArray(item.contents)&&item.contents.length>0;
const cwBoutiqueBagArt=(paid)=>`<svg viewBox="0 0 76 82" aria-hidden="true"><path d="M25 30V20a13 13 0 0 1 26 0v10" fill="none" stroke="#744d70" stroke-width="5" stroke-linecap="round"/><path d="M13 25h50l6 45q1 6-6 7H13q-7 0-6-7Z" fill="${paid?"#e7a4c2":"#efd2b4"}" stroke="#885a7a" stroke-width="4" stroke-linejoin="round"/><path d="M56 28h6l7 44-10 3Z" fill="#ae778d" opacity=".35"/><path d="M23 57l15-9 15 9H23Zm15-9v-4q0-3 3-3 4-4-1-6-4 0-5 3" fill="none" stroke="#fff4db" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>${paid?'<circle cx="57" cy="39" r="9" fill="#7baa94"/><path d="m53 39 3 3 5-6" fill="none" stroke="#fff8e5" stroke-width="2" stroke-linecap="round"/>':""}</svg>`;
const isLocalActor=actor=>actor?.classList.contains("world-player")&&actor.hasAttribute("data-character-index")&&!actor.classList.contains("cw-online-actor");
function shoppingBagMask(index){
 const carried=key=>{const item=carriedItems.get(key);return isShoppingBag(item)||!!item?.ericaBag;};
 return (carried(index)?1:0)|(carried(index+":left")?2:0);
}
function alignShoppingBags(actor){
 if(!actor.offsetWidth||!actor.offsetHeight)return;
 const canvas=actor.classList.contains("cw-modular")?actor.querySelector(".cw-modular-canvas"):null;
 for(const node of actor.querySelectorAll(":scope > .cw-shopping-bag")){
   const left=node.dataset.hand==="left";
   let x,y;
   if(canvas?.offsetWidth){
     x=canvas.offsetLeft+canvas.offsetWidth*((left?185:338)/520-.5);
     y=canvas.offsetTop+canvas.offsetHeight*(429+(actor.classList.contains("room-sitting")?48:0))/640;
   }else{
     const arm=actor.querySelector(left?".player-arm.arm-a":".player-arm.arm-b");
     if(!arm)continue;
     x=arm.offsetLeft+arm.offsetWidth*.5+(left?-2:2);
     y=arm.offsetTop+arm.offsetHeight-6;
   }
   node.style.setProperty("--cw-bag-x",x+"px");
   node.style.setProperty("--cw-bag-y",y+"px");
 }
}
function renderRemoteBags(actor,value,clothing){
 // Public presence carries two display bits, never cart contents or inventory.
 const mask=Number.isInteger(value)&&value>=1&&value<=3?value:0;
 const cb=clothing===1||clothing===2||clothing===3||clothing===4?clothing:0;
 const stamp=mask+":"+cb;
 if(actor._renderedBagMask!==stamp){
   actor._renderedBagMask=stamp;
   for(const node of actor.querySelectorAll(":scope > .cw-remote-shopping-bag"))node.remove();
   for(const [hand,bit] of [["right",1],["left",2]])if(mask&bit){
     const node=document.createElement("span");node.className="room-held market-portable cw-shopping-bag cw-remote-shopping-bag";
     node.dataset.hand=hand;node.setAttribute("aria-hidden","true");node.innerHTML=marketItemArt("🛍️");actor.append(node);
   }
   if(cb){
     const node=document.createElement("span");node.className="room-held cw-shopping-bag cw-remote-shopping-bag cw-boutique-hand";
     node.dataset.hand=cb%2?"right":"left";node.setAttribute("aria-hidden","true");node.innerHTML=cwBoutiqueBagArt(cb>=3);actor.append(node);
   }
 }
 if(mask||cb)alignShoppingBags(actor);
}
function setMarketPortable(node,item){
  const art=item?.market?marketItemArt(item.text):"";
  const bag=item?.ericaBag?ericaProduct(item.ericaBag):null;
  const gift=item?.ericaProduct?ericaProduct(item.ericaProduct):null;
  node.classList.toggle("market-portable",!!art);
  node.classList.toggle("er-portable",!!gift);
  node.classList.toggle("er-bag",!!bag);
  node.classList.toggle("cw-shopping-bag",node.classList.contains("room-held")&&(isShoppingBag(item)||!!bag));
  delete node.dataset.erGift;delete node.dataset.erBag;
  if(art){node.innerHTML=art;node.setAttribute("aria-label",item.text==="🛍️"?"Sacola de compras":marketName(item.text));}
  else if(bag){node.innerHTML=ericaBagArt;node.setAttribute("aria-label","Abrir sacola: "+bag.name);node.dataset.erBag=bag.id;}
  else if(gift){node.innerHTML=gift.art;node.setAttribute("aria-label",gift.name);node.dataset.erGift=gift.id;}
  else{node.textContent=item?.text||"";node.removeAttribute("aria-label");}
}
function takeEricaGift(actor,key,bag,gift){
  const host=actor.closest(".place-scene")||sky,r=host.getBoundingClientRect(),p=actor.getBoundingClientRect();
  carriedItems.delete(key);renderPortableHand(actor);
  const item={id:bag.id,text:gift.icon,classes:[],ericaProduct:gift.id,area:portableArea(host),
    x:clamp((p.right-r.left+12)/r.width,.04,.96),y:clamp((p.bottom-r.top-16)/r.height,.08,.93)};
  placedItems.set(item.id,item);renderPlacedItem(host,item);
  portableFeedback(gift.name+" fora da sacola. Arraste para pegar.");
}
function openEricaBag(actor,key,bag){
  const gift=ericaProduct(bag.ericaBag||bag.ericaProduct);if(!gift||document.querySelector(".er-bag-dialog"))return;
  const dialog=document.createElement("dialog");dialog.className="er-bag-dialog";
  const title=document.createElement("h2");title.textContent=bag.ericaBag?"Sacola da Érica":"Bijuteria";dialog.append(title);
  const art=document.createElement("div");art.className="er-bag-preview";art.innerHTML=gift.art;dialog.append(art);
  const label=document.createElement("p");label.textContent=gift.name;dialog.append(label);
  const add=(text,action)=>{
    const b=document.createElement("button");b.type="button";b.textContent=text;
    b.onclick=()=>{dialog.close();if(carriedItems.get(key)===bag&&actor.isConnected)action?.();};dialog.append(b);
  };
  if(isEricaJewelry(gift.id))add("Usar bijuteria",()=>{
    const c=characters[actorIndex(actor)];if(!c)return;
    c.ericaJewelry={...jewelryState(c.ericaJewelry),[gift.id]:gift.id};
    carriedItems.delete(key);
    const selector='.world-player[data-character-index="'+actorIndex(actor)+'"]';
    document.querySelectorAll(selector).forEach(a=>{if(isLocalActor(a)){applyWorldCharacter(c,a);renderPortableHand(a);}});
    saveCharacters().catch(()=>portableFeedback("A bijuteria foi colocada, mas não foi possível salvar."));
    portableFeedback(gift.name+" no personagem!");
  });
  if(bag.ericaBag)add("Tirar da sacola",()=>takeEricaGift(actor,key,bag,gift));
  add("Fechar");dialog.addEventListener("close",()=>dialog.remove(),{once:true});
  document.body.append(dialog);dialog.showModal();
}
function unpackShoppingBag(actor,key){
  const bag=carriedItems.get(key);
  if(bag?.ericaBag||isEricaJewelry(bag?.ericaProduct)){openEricaBag(actor,key,bag);return true;}
  if(bag?.text!=="🛍️"||!Array.isArray(bag.contents)||pendingKitchenItems.has(bag))return false;
  const host=actor.closest(".place-scene")||sky,r=host.getBoundingClientRect(),p=actor.getBoundingClientRect();
  carriedItems.delete(key);renderPortableHand(actor);
  // Spill beside the character, not under its drag target or name.
  const spread=Math.min(4,bag.contents.length)*32;
  const side=p.right+spread<=r.right?1:p.left-spread>=r.left?-1:(p.left+p.width*.5)<r.left+r.width*.5?1:-1;
  const start=(side>0?p.right:p.left)-r.left;
  bag.contents.forEach((food,i)=>{
    const item={id:"market-"+(++itemSerial),text:food,classes:[],market:!!bag.market,area:portableArea(host),
      x:clamp((start+side*(18+(i%4)*32))/r.width,.03,.97),
      y:clamp((p.bottom-r.top-12-Math.floor(i/4)*30)/r.height,.08,.94)};
    placedItems.set(item.id,item);renderPlacedItem(host,item);
  });
  portableFeedback("Arraste a comida ou a bebida até a boca do personagem.");return true;
}
function setPortableLook(node,item){
  node.className="room-held portable-hand";setMarketPortable(node,item);
  if(item?.classes?.length)node.classList.add("cw-prop",...item.classes);
  if(item?.petWaste){
    node.classList.add("cw-shopping-bag","cw-pet-waste-bag");
    node.innerHTML=petWasteBagArt;node.setAttribute("aria-label","Sacolinha de limpeza do pet");
  }
  node.hidden=!item;
}
function renderPortableHand(actor){if(!isLocalActor(actor))return;for(let hand=0;hand<2;hand++){
 const key=hand?actorIndex(actor)+":left":actorIndex(actor);
  let node=actor.querySelector(hand?".room-held[data-hand=\"left\"]":".room-held:not([data-hand=\"left\"])");
  if(!node){node=document.createElement("span");actor.append(node);}
  const local=carriedItems.get(key),clothing=readBoutiqueBag(characters[actorIndex(actor)]);
  setPortableLook(node,local);
  if(!local&&clothing?.hand===(hand?"left":"right")){
    node.classList.add("cw-shopping-bag","cw-boutique-hand");
    node.innerHTML=cwBoutiqueBagArt(clothing.paid);
    node.hidden=false;node.setAttribute("aria-label",clothing.paid?"Sacola de roupas paga":"Sacola de roupas a pagar");
  }
  node.dataset.hand=hand?"left":"right";
  if(local?.ericaBag||isEricaJewelry(local?.ericaProduct)){node.tabIndex=0;node.setAttribute("role","button");node.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();unpackShoppingBag(actor,key);}};}
  else{node.removeAttribute("tabindex");node.removeAttribute("role");node.onkeydown=null;}
  if(!node._portableBound){node._portableBound=true;bindPortableHand(node,actor,key);node.addEventListener("click",e=>{if(e.detail===0&&unpackShoppingBag(actor,key))e.stopPropagation();});}
}alignShoppingBags(actor);}
$("world-screen").addEventListener("cw-avatar-shape",e=>alignShoppingBags(e.target));
function clothingOutfit(text){return text==="👗"?"Festa":text==="👕"?"Aventura":null;}
function dressActor(actor,text){
  const outfit=clothingOutfit(text),idx=actorIndex(actor);
  if(!outfit||!characters[idx])return false;
  characters[idx].outfit=outfit;
  applyWorldCharacter(characters[idx],actor);
  const cityActor=sky.querySelector('[data-character-index="'+idx+'"]');
  if(cityActor&&cityActor!==actor)applyWorldCharacter(characters[idx],cityActor);
  if(!($("place-overlay").classList.contains("hidden"))){
    const roomActor=$("place-scene").querySelector('[data-character-index="'+idx+'"]');
    if(roomActor&&roomActor!==actor)applyWorldCharacter(characters[idx],roomActor);
  }
  actor.animate?.([{filter:"brightness(1)"},{filter:"brightness(1.35)"},{filter:"brightness(1)"}],{duration:450});
  portableFeedback("Roupa vestida! ♡");
  saveCharacters().catch(error=>{console.error(error);portableFeedback("Roupa vestida, mas não foi possível salvar.");});
  return true;
}
function clothingTarget(container,x,y){
  return [...container.querySelectorAll(".world-player")].reverse().find(a=>{
    const body=a.querySelector(".player-body");if(!body)return false;
    const r=body.getBoundingClientRect(),padding=12;
    return x>=r.left-padding&&x<=r.right+padding&&y>=r.top-padding&&y<=r.bottom+padding;
  });
}
const edibleItems=new Map(["🍎","🍌","🍓","🍇","🍊","🍞","🧀","🥕","🍪","🍅","🥩","🍗","🌭"].map(x=>[x,"eat"]).concat([["🥛","drink"],["🧃","drink"]]));
function mouthPoint(actor){
 const canvas=actor.querySelector(".cw-modular-canvas");
 if(canvas&&actor.classList.contains("cw-modular")){
  const r=canvas.getBoundingClientRect();
  return {x:r.left+r.width*.5,y:r.top+r.height*(actor.classList.contains("room-sitting")?296:248)/640,radius:Math.max(14,r.width*.16)};
 }
 const r=actor.querySelector(".player-mouth")?.getBoundingClientRect();
 return r?{x:r.left+r.width/2,y:r.top+r.height/2,radius:Math.max(14,r.width*1.7)}:null;
}
function foodTarget(container,text,x,y){
 if(!edibleItems.has(text))return null;
 return [...container.querySelectorAll(".world-player")].reverse().find(actor=>{
  if(actor.matches(".room-sleeping,.cw-eating,.cw-drinking")||!actor.getClientRects().length)return false;
  const p=mouthPoint(actor);
  return p&&Math.hypot(x-p.x,y-p.y)<=p.radius;
 });
}
function mealVisual(actor,text,{source,elapsed=0}={}){
 const drink=edibleItems.get(text)==="drink",cls=drink?"cw-drinking":"cw-eating";
 clearTimeout(actor._cwMealTimer);
 actor.classList.remove("cw-drinking","cw-eating");actor.classList.add(cls);
 const effect=renderFoodEffect(immersiveWorld,text,actor,()=>mouthPoint(actor),{drink,source,elapsed});
 actor._cwMealTimer=setTimeout(()=>{effect?.remove();actor.classList.remove(cls);},Math.max(0,mealDuration-elapsed));
}
function consumeFood(actor,text,id,source){
 if(!edibleItems.has(text)||actor.matches(".room-sleeping,.cw-eating,.cw-drinking"))return false;
 const drink=edibleItems.get(text)==="drink";
 mealVisual(actor,text,{source});
 portableFeedback(drink?"Glup, glup! "+text:"Nhac, nhac! "+text);
 setTimeout(()=>{
  if(actor.isConnected)portableFeedback(drink?"Que refrescante!":"Hummm, que delícia!");
  // A new serving becomes available only after this one has been consumed.
  const source=[...document.querySelectorAll("[data-source-item]")].find(el=>el.dataset.sourceItem===id);
  if(source&&!([...carriedItems.values(),...placedItems.values()].some(i=>i.id===id)))source.hidden=false;
 },mealDuration);
 return true;
}
function bindPortableHand(node,actor,key){
  let ghost=null,origin=null,sx=0,sy=0;
  const clear=()=>{ghost?.remove();ghost=null;node.style.opacity="";};
  dragPointer(node,{
    start:e=>{origin=carriedItems.get(key);if(!origin||pendingKitchenItems.has(origin))return false;sx=e.clientX;sy=e.clientY;ghost=node.cloneNode(true);ghost.classList.add("cw-drag-ghost");ghost.hidden=false;document.body.append(ghost);ghost.style.left=e.clientX-12+"px";ghost.style.top=e.clientY-12+"px";node.style.opacity=".3";},
    move:e=>{if(ghost){ghost.style.left=e.clientX-12+"px";ghost.style.top=e.clientY-12+"px";}},
    end:e=>{clear();if(!origin||carriedItems.get(key)!==origin)return;
      if(Math.hypot(e.clientX-sx,e.clientY-sy)<5){unpackShoppingBag(actor,key);return;}
      const container=actor.closest(".place-scene")||sky;
      if(origin.petWaste){
        if(!container._petWasteDrop?.(e,actor,key,origin))portableFeedback("Arraste a sacolinha até a lixeira da casa.");
        return;
      }
      if(container._kitchenDrop?.(e,origin,()=>{if(carriedItems.get(key)===origin){carriedItems.delete(key);if(actor.isConnected)renderPortableHand(actor);}}))return;
      if(!origin.classes?.includes("room-cat")&&container._trashDrop?.(e,"p-"+origin.id)){carriedItems.delete(key);renderPortableHand(actor);return;}
      const eater=foodTarget(container,origin.text,e.clientX,e.clientY);
      if(eater&&consumeFood(eater,origin.text,origin.id)){carriedItems.delete(key);renderPortableHand(actor);return;}
      const wearer=clothingOutfit(origin.text)&&clothingTarget(container,e.clientX,e.clientY);
      if(wearer&&dressActor(wearer,origin.text)){carriedItems.delete(key);renderPortableHand(actor);return;}
      if(hit(e.clientX,e.clientY,actor.getBoundingClientRect()))return;
      const target=[...container.querySelectorAll(".world-player")].reverse().find(el=>el!==actor&&isLocalActor(el)&&hit(e.clientX,e.clientY,el.getBoundingClientRect()));
      if(target){const next=freeHand(actorIndex(target));if(next===null){portableFeedback("As duas mãos estão ocupadas!");return;}carriedItems.delete(key);carriedItems.set(next,origin);renderPortableHand(actor);renderPortableHand(target);portableFeedback("Objeto entregue!");}
      else if(hit(e.clientX,e.clientY,container.getBoundingClientRect()))dropPortable(actor,container,e.clientX,e.clientY,key);
    },cancel:clear
  });
}
function portableFeedback(t){$("place-feedback").textContent=t;$("world-hint").textContent=t;if(!$("place-overlay").classList.contains("hidden")){const status=$("place-scene").querySelector(".market-status,.cb-status,.er-status");if(status)status.textContent=t;}}
function portableArea(container){return container===sky?"city":container.dataset.houseLevel==="upper"?"upper:"+container.dataset.place:container.dataset.place;}
function freeHand(idx){
 const bag=readBoutiqueBag(characters[idx]);
 return !carriedItems.has(idx)&&bag?.hand!=="right"?idx:!carriedItems.has(idx+":left")&&bag?.hand!=="left"?idx+":left":null;
}
function dropPortable(actor,container,x,y,key=actorIndex(actor)){
  const item=carriedItems.get(key);if(!item)return;
  const r=container.getBoundingClientRect();carriedItems.delete(key);
  item.area=portableArea(container);item.x=clamp((x-r.left)/Math.max(1,r.width),.02,.98);item.y=clamp((y-r.top)/Math.max(1,r.height),.08,.94);placedItems.set(item.id,item);
  renderPortableHand(actor);renderPlacedItem(container,item);portableFeedback("Objeto colocado no cenário.");
}
function renderPlacedItem(container,item){
  if(container.querySelector('[data-portable-id="'+item.id+'"]'))return;
  const el=document.createElement("span");el.className="portable-ground";el.dataset.portableId=item.id;setMarketPortable(el,item);
  if(item.classes.length)el.classList.add("cw-prop",...item.classes);
  el.style.left=item.x*100+"%";el.style.top=item.y*100+"%";container.append(el);
  let ghost=null;
  const clear=()=>{ghost?.remove();ghost=null;el.style.opacity="";};
  dragPointer(el,{
    start:e=>{if(pendingKitchenItems.has(item))return false;ghost=el.cloneNode(true);ghost.classList.add("cw-drag-ghost");document.body.append(ghost);ghost.style.left=e.clientX-12+"px";ghost.style.top=e.clientY-12+"px";el.style.opacity=".3";},
    move:e=>{if(ghost){ghost.style.left=e.clientX-12+"px";ghost.style.top=e.clientY-12+"px";}},
    end:e=>{clear();if(container._kitchenDrop?.(e,item,()=>{placedItems.delete(item.id);el.remove();}))return;if(!item.classes?.includes("room-cat")&&container._trashDrop?.(e,"p-"+item.id)){placedItems.delete(item.id);el.remove();return;}const eater=foodTarget(container,item.text,e.clientX,e.clientY);if(eater&&consumeFood(eater,item.text,item.id)){placedItems.delete(item.id);el.remove();return;}const wearer=clothingOutfit(item.text)&&clothingTarget(container,e.clientX,e.clientY);if(wearer&&dressActor(wearer,item.text)){placedItems.delete(item.id);el.remove();return;}const target=[...container.querySelectorAll(".world-player")].reverse().find(a=>isLocalActor(a)&&hit(e.clientX,e.clientY,a.getBoundingClientRect()));
      if(target){const idx=freeHand(actorIndex(target));if(idx===null){portableFeedback("As duas mãos estão ocupadas!");return;}placedItems.delete(item.id);carriedItems.set(idx,item);el.remove();renderPortableHand(target);portableFeedback("Objeto na mão!");}
      else if(hit(e.clientX,e.clientY,container.getBoundingClientRect())){const r=container.getBoundingClientRect();item.x=clamp((e.clientX-r.left)/r.width,.02,.98);item.y=clamp((e.clientY-r.top)/r.height,.08,.94);el.style.left=item.x*100+"%";el.style.top=item.y*100+"%";}
    },cancel:clear
  });
}
function restorePortable(container){
  container.querySelectorAll(".world-player[data-character-index]").forEach(renderPortableHand);
  for(const item of placedItems.values())if(item.area===portableArea(container))renderPlacedItem(container,item);
}
function takePortable(el,actor,place){
  const idx=actorIndex(actor);
  const id=el.dataset.sourceItem;
  if([...carriedItems.values(),...placedItems.values()].some(i=>i.id===id))return;
  const hand=freeHand(idx);if(hand===null){portableFeedback("As duas mãos estão ocupadas!");return;}
  const item={id,text:el.textContent,classes:[...el.classList].filter(c=>c.startsWith("cw-")&&c!=="cw-prop")};
  carriedItems.set(hand,item);el.hidden=true;renderPortableHand(actor);portableFeedback("Objeto na mão! Arraste-o para entregar ou soltar.");
}
const emotions=[["happy","😊","Feliz"],["laugh","😄","Rindo"],["sad","😢","Triste"],["angry","😠","Bravo"],["surprised","😮","Surpreso"],["love","😍","Carinhoso"],["sleepy","😴","Sonolento"],["neutral","🙂","Normal"]];
const emotionStates=new Map();
let emotionMenu=null;
function closeEmotionMenu(){emotionMenu?.remove();emotionMenu=null;}
function updateEmotion(actor){
  if(actor.classList.contains("cw-online-actor"))return;
  actor.dataset.emotion=emotionStates.get(actorIndex(actor))||"neutral";
}
function openEmotionMenu(actor){
  closeEmotionMenu();
  const panel=document.createElement("div");panel.className="emotion-menu";panel.setAttribute("role","group");panel.setAttribute("aria-label","Expressões do personagem");
  const title=document.createElement("span");title.className="emotion-title";title.textContent="Como estou me sentindo?";
  const options=document.createElement("div");options.className="emotion-options";
  emotions.forEach(([key,emoji,label])=>{
    const b=document.createElement("button");b.type="button";b.textContent=emoji;b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",String((emotionStates.get(actorIndex(actor))||"neutral")===key));
    const choose=()=>{
      emotionStates.set(actorIndex(actor),key);
      actor.dataset.emotion=key;
      document.querySelectorAll(".world-player").forEach(updateEmotion);
      portableFeedback((characters[actorIndex(actor)]?.name||"Personagem")+" · "+label);
      closeEmotionMenu();
    };b.addEventListener("click",choose);options.append(b);
  });
  panel.append(title,options);immersiveWorld.append(panel);panel.style.zIndex="10001";emotionMenu=panel;
  const r=actor.getBoundingClientRect(),p=panel.getBoundingClientRect();
  panel.style.left=Math.max(6,Math.min(window.innerWidth-p.width-6,r.left+r.width/2-p.width/2))+"px";
  panel.style.top=Math.max(6,Math.min(window.innerHeight-p.height-6,r.top-p.height-8))+"px";
}
document.addEventListener("pointerdown",e=>{if(emotionMenu&&!e.target.closest(".emotion-menu"))closeEmotionMenu();},true);
window.addEventListener("orientationchange",closeEmotionMenu);
const placeData={
 camp:{title:"Acampamento",description:"Barracas, fogueira e descanso na região de lazer.",items:[]},
 erica:{title:"Érica Bijuterias",description:"Bijuterias e presentes para levar ou entregar a um amigo.",items:[]},
 bemol:{title:"Bemol",description:"Eletrônicos, eletrodomésticos e móveis com entrega em casa.",items:[]},
 school:{title:schoolName,description:"Explore a sala de aula e o cantinho de leitura.",items:[]},
 park:{title:"Parque da Celine",description:"Brinque ao ar livre!",items:[]},
 market:{title:"Mercadinho",description:"Escolha frutas e lanches.",items:[]},
 salon:{title:"Salão de beleza",description:"Lave, seque e experimente um novo visual.",items:[]},
 pets:{title:"Pet shop",description:"Adote e cuide de um amiguinho.",items:[]},
  house1:{title:"Casa de Luna",description:"Uma casinha aconchegante para descansar e brincar.",items:[["🛋️","Sentar no sofá","Que sofá macio! Hora de relaxar. 🥰"],["🧸","Brincar","Que diversão! Seu personagem está feliz. 💖"],["🪴","Cuidar da plantinha","A plantinha agradece seu carinho! 🌱"]]},
  shop:{title:"Lojinha da Celine",description:"Escolha roupas e acessórios e experimente seu visual no provador.",items:[["🧸","Brinquedos","Uma prateleira cheia de brinquedos encantadores!"],["👗","Roupinhas","Que looks lindos! Experimente no provador."],["🎀","Acessórios","Laços, bolsas e muitos acessórios fofos!"]]},
  house2:{title:"Casa da Amizade",description:"Um cantinho perfeito para receber os amigos.",items:[["🛏️","Descansar","Um soninho gostoso para recuperar as energias. 😴"],["📚","Ler um livro","Era uma vez uma aventura maravilhosa... 📖"],["🎨","Pintar","Uma obra de arte está nascendo! 🎨"]]},
  house3:{title:"Casinha do Jardim",description:"Uma casa alegre pertinho das árvores.",items:[["🌼","Ver as flores","Que jardim colorido e cheiroso! 🌼"],["🐱","Fazer carinho","Miau! Você ganhou um novo amiguinho. 🐾"],["🍓","Fazer um lanche","Hummm, que delícia! 🍓"]]}
};
let roomWardrobeDialog=null,roomWardrobeStudioDirty=false;
$("leave-world").addEventListener("click",()=>{
 if(!roomWardrobeStudioDirty)return;
 roomWardrobeStudioDirty=false;updatePreview();
});
function closeRoomWardrobe(){roomWardrobeDialog?.remove();roomWardrobeDialog=null;}
const emptyWardrobeArt='<svg viewBox="0 0 76 60" aria-hidden="true"><path d="M38 17v-3c-4-1-5-6-2-8 3-2 7 0 7 3m-5 8-21 13c-3 2-2 6 2 6h38c4 0 5-4 2-6L38 17Z" fill="#f5ddd1" stroke="#a9819d" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><path d="m22 48 32-33" stroke="#89678d" stroke-width="3.3" stroke-linecap="round"/></svg>';
function classicWardrobeArt(outfit){
 const tone=palettes.outfit[outfit]||palettes.outfit.Casual;
 return `<svg viewBox="0 0 76 60" aria-hidden="true"><path d="M27 31h22l4 23H40l-2-9-2 9H23z" fill="#aebfdb" stroke="#798aaa" stroke-width="2.2" stroke-linejoin="round"/>
 <path d="m26 9 7-2q5 9 10 0l7 2 13 10-7 11-7-4v15H27V26l-7 4-7-11Z" fill="${tone}" stroke="#986d89" stroke-width="2.2" stroke-linejoin="round"/>
 <path d="M29 39h18m-10-25q-5 2-7-1m9 1q5 2 7-1" fill="none" stroke="#fff3e3" stroke-width="2" stroke-linecap="round"/>
 <path d="M37 22q-5-5-7-1-2 4 7 8 9-4 7-8-2-4-7 1Z" fill="#fff0d9"/></svg>`;
}
function roomWardrobeNotice(text){
 if($("world-screen").classList.contains("hidden"))return;
 portableFeedback(text);
 immersiveWorld.querySelector(".cw-look-notice")?.remove();
 const notice=document.createElement("div");
 notice.className="cw-look-notice";notice.setAttribute("role","status");notice.textContent=text;
 immersiveWorld.append(notice);setTimeout(()=>notice.remove(),5000);
}
let cwBoutiqueWrite=null;
function cwCanUseCloset(place){
 return place==="house1"||(/^lot[0-9]$/.test(place)&&!!currentUser&&residentialPlots[Number(place.slice(3))]?.owner===currentUser.uid);
}
function cwRefreshBoutiqueActors(){
 for(const actor of document.querySelectorAll(".world-player[data-character-index]")){
   if(!isLocalActor(actor))continue;
   renderPortableHand(actor);
 }
 if(!creating&&characters[selected]){
   for(const field of ["boutiqueBag","boutiqueItems","boutiqueRemoved"]){
     if(Object.hasOwn(characters[selected],field))current[field]=characters[selected][field];else delete current[field];
   }
 }
}
async function cwSaveBoutique(next){
 if(!next||cwBoutiqueWrite)return false;
 const old=characters,uid=currentUser?.uid,job={};cwBoutiqueWrite=job;
 characters=next;cwRefreshBoutiqueActors();
 try{await saveCharacters();return currentUser?.uid===uid;}
 catch(error){
   console.warn("Lojinha: gravação não confirmada",error);
   if(currentUser?.uid===uid){
     characters=characters.map((record,i)=>{
       if(next[i]===old[i]||record!==next[i]||!old[i])return record;
       const restored={...record};
       for(const field of ["boutiqueBag","boutiqueItems","boutiqueRemoved","wardrobe","outfit","model","sex","customV1"]){
         if(Object.hasOwn(old[i],field))restored[field]=old[i][field];else delete restored[field];
       }
       return restored;
     });cwRefreshBoutiqueActors();
   }
   roomWardrobeNotice("A conexão falhou. Tente de novo.");
   return false;
 }finally{if(cwBoutiqueWrite===job)cwBoutiqueWrite=null;}
}
function cwRedrawBoutiqueLook(index){
 if(!characters[index])return;
 document.querySelectorAll('.world-player[data-character-index="'+index+'"]').forEach(el=>{
   if(isLocalActor(el)){applyWorldCharacter(characters[index],el);renderPortableHand(el);}
 });
 if(!creating&&selected===index){current={...characters[index]};roomWardrobeStudioDirty=true;}
}
async function cwBoutiqueCheckout(actor,cash){
 if(!isLocalActor(actor)||!actor.getClientRects().length)return;
 const idx=actorIndex(actor),bag=readBoutiqueBag(characters[idx]);
 const say=roomWardrobeNotice;
 if(!bag)return say("Escolha as peças no provador antes de passar no caixa.");
 if(bag.paid)return say("A sacola já está paga. Leve ao guarda-roupa de casa.");
 if(cwBoutiqueWrite)return say("Aguarde a sacola ser salva.");
 const ar=actor.getBoundingClientRect(),cr=cash.getBoundingClientRect();
 if(Math.abs(ar.left+ar.width/2-cr.left-cr.width/2)>Math.max(cr.width*.60,ar.width*.67,32))return say("Leve o personagem até perto do caixa para pagar.");
 if(!await gameConfirm("Pagar "+bag.keys.length+" "+(bag.keys.length===1?"peça":"peças")+" no caixa? Não há cobrança em dinheiro real."))return;
 if(!actor.isConnected||actor.closest(".place-scene")?.dataset.place!=="shop"||$("place-overlay").classList.contains("hidden")||cwBoutiqueWrite)return;
 const currentBag=readBoutiqueBag(characters[idx]),stock=boutiqueInventory(characters);
 if(!currentBag||currentBag.paid)return;
 const keys=currentBag.keys.filter(key=>{
   const [sex,group,name]=readBoutiqueKey(key);
   return !boutiqueHas(stock,key,cwBoutiqueExclusive(sex,group,name))&&!stock.inTransit.has(key);
 });
 if(await cwSaveBoutique(placeBoutiqueBag(characters,idx,keys,true,currentBag.hand)))say(keys.length?"Compra paga! Leve a sacola ao guarda-roupa de casa.":"Essas peças já estão no guarda-roupa ou em outra sacola.");
}
function openRoomWardrobe(actor,place){
 if(!isLocalActor(actor))return;
 const index=actorIndex(actor),character=characters[index];if(!character)return;
 const shop=place==="shop",personal=!shop&&cwCanUseCloset(place),baseSex=character.sex==="M"?"M":"F";
 const initialBag=readBoutiqueBag(character);
 if(shop&&initialBag?.paid){roomWardrobeNotice("Guarde primeiro a sacola paga no guarda-roupa de casa.");return;}
 if(shop&&!initialBag&&freeHand(index)===null){roomWardrobeNotice("Deixe uma das mãos livre para carregar a sacola.");return;}
 if(cwBoutiqueWrite){roomWardrobeNotice("Aguarde a última alteração ser salva.");return;}
 closeRoomWardrobe();closeEmotionMenu();
 const dialog=document.createElement("dialog");dialog.className=shop?"cw-home-look cw-boutique-catalog":"cw-home-look cw-closet-stock";roomWardrobeDialog=dialog;
 dialog.setAttribute("aria-labelledby","cw-home-look-title");
 const modular=character.model==="modular-v2",classicPieces=Object.keys(palettes.outfit).map(name=>[name,name]);
 const cart=new Set(shop?initialBag?.keys:[]);
 let browseSex=baseSex,active=shop||modular?"Camisas":"Conjuntos",picked=null,dirty=false,busy=false,tryModular=false,recentKeys=[];
 const otherCollection=()=>!shop&&browseSex!==baseSex;
 const baseFor=sex=>sex===baseSex&&modular?{...character,wardrobe:{...character.wardrobe}}:
   {...defaults,...(sex==="M"?masculineLooks[0]?.look:{}),name:"",sex,model:"modular-v2",customV1:true,wardrobe:{...(sex==="M"?masculineLooks[0]?.look?.wardrobe:{})}};
 let draft=shop?baseFor(baseSex):{...character,wardrobe:{...character.wardrobe}},ownDraft=draft;
 dialog.innerHTML=`<header>
   <div><small>${shop?"LOJINHA DA CELINE":"CANTINHO DOS LOOKS"}</small><h2 id="cw-home-look-title"></h2></div>
   ${shop||personal?'<div class="cw-cb-sex" hidden role="group" aria-label="Coleção do provador"><button type="button" data-shop-sex="M">Masculino</button><button type="button" data-shop-sex="F">Feminino</button></div>':''}
   <button type="button" class="cw-look-close" aria-label="${shop?"Sair do provador":"Fechar guarda-roupa"}">${shop?"Sair":"×"}</button>
 </header>
 <div class="cw-look-body">
   <div class="cw-look-preview" aria-label="Prévia do personagem"><span></span></div>
   <div class="cw-look-choices"><div class="cw-look-tabs" role="group" aria-label="Tipos de peças"></div><div class="cw-look-grid" aria-label="Peças de roupa"></div></div>
 </div>
 <footer><p class="cw-look-message" role="status"></p><div class="cw-cb-actions">
   ${shop?'<button type="button" class="cw-cb-buy" aria-label="Ver sacola"></button>':
   `${personal?'<button type="button" class="cw-cb-store" hidden>Guardar sacola</button><button type="button" class="cw-cb-remove" hidden>Excluir peça</button>':''}<button type="button" class="cw-look-save">Vestir e salvar</button>`}
 </div></footer>
 ${shop?'<section class="cw-cb-basket" hidden aria-label="Sua sacola"><header><h3>Sua sacola</h3><button type="button" class="cw-cb-back">Voltar</button></header><div class="cw-cb-basket-list"></div><footer><span>Até 5 peças. Pague no caixa da loja.</span><button type="button" class="cw-cb-done">Sair do provador</button></footer></section>':''}`;
 const preview=dialog.querySelector(".cw-look-preview"),tabs=dialog.querySelector(".cw-look-tabs"),grid=dialog.querySelector(".cw-look-grid"),message=dialog.querySelector(".cw-look-message");
 const close=dialog.querySelector(".cw-look-close"),save=dialog.querySelector(".cw-look-save"),store=dialog.querySelector(".cw-cb-store"),remove=dialog.querySelector(".cw-cb-remove");
 const buy=dialog.querySelector(".cw-cb-buy"),basket=dialog.querySelector(".cw-cb-basket"),sexButtons=[...dialog.querySelectorAll("[data-shop-sex]")];
 const say=t=>{message.textContent=t;};
 dialog.querySelector("h2").textContent=shop?"Provador":"Guarda-roupa · "+(character.name||"Personagem");
 dialog.dataset.collection=browseSex;
 const collections=dialog.querySelector(".cw-cb-sex");
 const boughtIn=sex=>[...state().bought].some(key=>readBoutiqueKey(key)?.[0]===sex);
 const model=cityPlayer.cloneNode(true);model.className="world-player cw-look-model";
 model.removeAttribute("id");for(const attr of Array.from(model.attributes))if(attr.name.startsWith("data-"))model.removeAttribute(attr.name);
 model.querySelectorAll(".room-held,.cw-modular-canvas,.world-player-name").forEach(n=>n.remove());
 model.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));model.removeAttribute("style");model.setAttribute("aria-hidden","true");preview.append(model);
 const state=()=>boutiqueInventory(characters);
 const has=(value,group=active,sex=browseSex,stock=state())=>boutiqueHas(stock,boutiqueKey(sex,group,value),cwBoutiqueExclusive(sex,group,value));
 const kindOf=group=>group==="Conjuntos"?"classic":cwOutfitKinds[group];
 function list(group,keys){
   const kind=kindOf(group),options=kind==="classic"?
     classicPieces.filter(([value])=>has(value,group,baseSex)):cwPieceOptions(draft,kind,keys,shop);
   if(!shop){
     const stock=state(),id=name=>boutiqueKey(browseSex,group,name);
     if(otherCollection()&&kind==="classic")return [];
     const showStandard=!otherCollection()&&(modular||group==="Conjuntos"||group==="Chapéus");
     const rank=name=>{
       const i=recentKeys.indexOf(id(name));
       return i>=0?i:stock.bought.has(id(name))?boutiqueLimit:boutiqueLimit+1;
     };
     return options.filter(([name])=>showStandard||(name&&stock.bought.has(id(name)))).sort(([a],[b])=>rank(a)-rank(b));
   }
   const stock=state(),available=options.filter(([value])=>value);
   const score=value=>{
     const v=cwBoutiqueVariant(browseSex,group,value);
     return (has(value,group,browseSex,stock)?20:0)-(v?.sleepwear?2:v?.release===242?1:0);
   };
   return available.sort(([a],[b])=>score(a)-score(b));
 }
 function groups(){
   const base=shop||modular?cwAtelierGroups:[["Conjuntos",[]],["Chapéus",cwHatKeys],...cwAtelierGroups.filter(([group])=>group!=="Chapéus")];
   return base.filter(([group,keys])=>list(group,keys).length);
 }
 function refreshButtons(){
   if(buy)buy.textContent="Sacola · "+cart.size+"/"+boutiqueLimit;
   if(save){save.hidden=otherCollection();save.disabled=busy||!dirty||otherCollection();}
   if(collections)collections.hidden=!shop&&!boughtIn(baseSex==="M"?"F":"M");
   if(remove){remove.hidden=!picked?.value||picked.group==="Conjuntos";remove.disabled=busy;}
   if(store){const bag=readBoutiqueBag(characters[index]);store.hidden=!bag?.paid;store.disabled=busy;store.textContent=bag?.paid?"Guardar sacola · "+bag.keys.length:"Guardar sacola";}
   sexButtons.forEach(button=>{
     button.setAttribute("aria-pressed",String(button.dataset.shopSex===browseSex));
     button.disabled=busy||(!shop&&button.dataset.shopSex!==baseSex&&!boughtIn(button.dataset.shopSex));
   });
 }
 function paintPreview(){
   preview.querySelector("span").textContent=browseSex!==baseSex?"Modelo de prova":character.name||"Provador";
   applyWorldCharacter(draft,model);
 }
 function pick(value,group,keys){
   if(busy)return;
   if(!shop&&!modular&&!otherCollection()){
     const needsModular=group!=="Conjuntos"&&group!=="Chapéus";
     if(needsModular!==tryModular){
       draft=needsModular?baseFor(baseSex):{...characters[index],wardrobe:{...characters[index].wardrobe}};
       tryModular=needsModular;
     }
   }
   if(group==="Conjuntos")draft.outfit=value;else cwGroupPick(draft,keys,value);
   paintPreview();
   picked={value,group,keys};
   if(shop){
     const key=boutiqueKey(browseSex,group,value),stock=state();
     const result=toggleBoutiqueItem(cart,key,!has(value,group,browseSex,stock)&&!stock.inTransit.has(key));
     const pajama=cwBoutiqueVariant(browseSex,group,value)?.sleepwear;
     say(result==="full"?"Sacola cheia. Tire uma peça para colocar outra.":
       result==="added"?(pajama?(group==="Camisas"?"Na sacola! Procure a calça combinando em Calças.":"Na sacola! Procure a camisa combinando em Camisas."):"Na sacola. Toque novamente para tirar."):
       result==="removed"?"Peça retirada da sacola.":has(value,group,browseSex,stock)?"Esta peça já está no guarda-roupa.":"Esta peça já está em outra sacola paga.");
   }else if(otherCollection())say("Selecione um personagem desta coleção para vestir a peça.");
   else{ownDraft=draft;dirty=true;say(value?cwBoutiqueLabel(browseSex,group,value)+" na prévia.":"Visual atualizado na prévia.");}
   refreshCards();
 }
 function refreshCards(){
   const stock=state(),row=groups().find(([group])=>group===active),keys=row?.[1]||[];
   const equipped=active==="Conjuntos"?draft.outfit:keys.length?cwGroupValue(draft,keys):null;
   for(const card of grid.children){
     const name=card.dataset.lookValue,key=boutiqueKey(browseSex,active,name);
     const inBag=cart.has(key),own=shop&&has(name,active,browseSex,stock);
     card.setAttribute("aria-pressed",String(shop?inBag:equipped===name));
     if(shop)card.querySelector(".cw-cb-tag").textContent=own?"No armário":inBag?"Na sacola":stock.inTransit.has(key)?"A caminho":"";
   }
   refreshButtons();
 }
 function paintCards(){
   const row=groups().find(([group])=>group===active);
   const keys=row?.[1]||[],kind=kindOf(active),options=row?list(active,keys):[];
   const value=kind==="classic"?draft.outfit:keys.length?cwGroupValue(draft,keys):null;
   const stock=state(),scroll=grid.scrollTop;
   grid.replaceChildren(...options.map(([name,label])=>{
     const card=document.createElement("button");card.type="button";card.className="cw-look-card";
     const id=boutiqueKey(browseSex,active,name),already=shop&&has(name,active,browseSex,stock),inBag=shop&&cart.has(id);
     card.dataset.lookValue=name;card.setAttribute("aria-label",label);
     card.setAttribute("aria-pressed",String(shop?inBag:value===name));card.disabled=busy;
     const art=document.createElement("span");art.className="cw-look-piece";art.setAttribute("aria-hidden","true");
     if(kind==="classic")art.innerHTML=classicWardrobeArt(name);
     else if(!name&&["dresses","skirts","gloves","hats"].includes(kind))art.innerHTML=emptyWardrobeArt;
     else{
       const canvas=document.createElement("canvas");canvas.width=144;canvas.height=112;art.append(canvas);
       const look={...draft,wardrobe:{...draft.wardrobe}};cwGroupPick(look,keys,name);
       paintAtelierThumbnail(canvas,kind,look);
     }
     const caption=document.createElement("span");caption.textContent=label;caption.className="cw-look-caption";card.append(art,caption);
     const tag=already?"No armário":inBag?"Na sacola":shop&&stock.inTransit.has(id)?"A caminho":"";
     const variant=cwBoutiqueVariant(browseSex,active,name);
     if(variant?.sleepwear){
       card.dataset.boutiqueSleepwear="";
       const note=document.createElement("span");note.className="cw-cb-sleep-note";note.textContent="Pijama";note.setAttribute("aria-hidden","true");card.append(note);
     }
     if(shop){
       if(variant?.boutiqueOnly)card.dataset.boutiqueExclusive="";
       if(variant?.occasion)card.title=label+" · "+variant.occasion;
       const badge=document.createElement("span");badge.className="cw-cb-tag";badge.textContent=tag;card.append(badge);
     }
     card.onclick=()=>pick(name,active,keys);return card;
   }));
   grid.scrollTop=scroll;refreshButtons();
 }
 function paintPage(){
   const available=groups();
   if(!available.some(([group])=>group===active))active=available[0]?.[0]||"";
   tabs.replaceChildren(...available.map(([group])=>{
     const button=document.createElement("button");button.type="button";button.textContent=group;
     button.setAttribute("aria-pressed",String(group===active));button.disabled=busy;
     button.onclick=()=>{if(!busy&&active!==group){active=group;picked=null;paintPage();grid.scrollTop=0;}};
     return button;
   }));
   tabs.querySelector('[aria-pressed="true"]')?.scrollIntoView({behavior:"instant",block:"nearest",inline:"nearest"});
   paintCards();
 }
 function paintBasket(){
   basket.querySelector(".cw-cb-basket-list").replaceChildren(...[...cart].map(key=>{
     const [sex,group,name]=readBoutiqueKey(key),line=document.createElement("div"),label=document.createElement("span"),button=document.createElement("button");
     label.textContent=cwBoutiqueLabel(sex,group,name)+" · "+(sex==="M"?"Masculino":"Feminino");
     button.type="button";button.textContent="Tirar";button.setAttribute("aria-label","Tirar "+cwBoutiqueLabel(sex,group,name));
     button.onclick=()=>{cart.delete(key);paintBasket();refreshCards();};line.append(label,button);return line;
   }));
 }
 function showCollection(sex,group=active){
   browseSex=sex;dialog.dataset.collection=sex;active=group;
   draft=shop||otherCollection()?baseFor(sex):ownDraft;picked=null;
   paintPreview();paintPage();grid.scrollTop=0;
 }
 for(const button of sexButtons)button.onclick=()=>{
   if(busy||browseSex===button.dataset.shopSex)return;
   showCollection(button.dataset.shopSex);
   say(shop?"Toque para colocar na sacola. Toque de novo para tirar.":otherCollection()?
     "Peças guardadas. Selecione um personagem desta coleção para vestir.":"Escolha uma peça para experimentar.");
 };
 function dismiss(){
   if(roomWardrobeDialog!==dialog)return;
   if(shop&&!busy){
     const prior=readBoutiqueBag(characters[index]);
     if(cart.size||prior){
       const key=freeHand(index),hand=prior?.hand||(key===index?"right":"left");
       if(cart.size&&!prior&&key===null){say("Uma mão precisa estar livre para carregar a sacola.");return;}
       const next=placeBoutiqueBag(characters,index,cart,false,hand);
       closeRoomWardrobe();
       const pending=cwSaveBoutique(next);
       if(cart.size)roomWardrobeNotice("Sacola na mão! Leve o personagem até o caixa.");
       void pending;
       return;
     }
   }
   closeRoomWardrobe();
   if(busy)roomWardrobeNotice("Aguardando a conexão para salvar.");
 }
 close.onclick=dismiss;
 dialog.addEventListener("cancel",e=>{e.preventDefault();if(basket&&!basket.hidden){basket.hidden=true;buy.focus();}else dismiss();});
 if(basket){
   buy.onclick=()=>{basket.hidden=false;paintBasket();basket.querySelector(".cw-cb-back").focus();};
   basket.querySelector(".cw-cb-back").onclick=()=>{basket.hidden=true;buy.focus();};
   basket.querySelector(".cw-cb-done").onclick=dismiss;
 }
 if(store)store.onclick=async()=>{
   if(busy||!cwCanUseCloset(place))return;
   const bag=readBoutiqueBag(characters[index]),next=storeBoutiqueBag(characters,index);if(!next)return;
   busy=true;refreshButtons();say("Guardando as peças…");
   const ok=await cwSaveBoutique(next);busy=false;
   if(roomWardrobeDialog!==dialog)return;
   if(!ok){say("Não foi possível guardar. Tente novamente.");paintPage();return;}
   recentKeys=bag.keys;
   await wardrobeReady;
   if(roomWardrobeDialog!==dialog)return;
   const [sex,group]=readBoutiqueKey(recentKeys.find(key=>readBoutiqueKey(key)[0]===baseSex)||recentKeys[0]);
   showCollection(sex,group);
   const mixed=recentKeys.some(key=>readBoutiqueKey(key)[0]!==sex);
   say(mixed?"Peças guardadas nas duas coleções. Use as abas para ver cada uma.":otherCollection()?
     "Peças guardadas! Selecione um personagem desta coleção para vestir.":"Peças guardadas! As novas aparecem primeiro.");
 };
 if(remove)remove.onclick=async()=>{
   if(busy||!picked?.value||!cwCanUseCloset(place))return;
   const item=picked,sex=browseSex,key=boutiqueKey(sex,item.group,item.value);
   if(!has(item.value,item.group,sex))return;
   if(!await gameConfirm("Excluir "+cwBoutiqueLabel(sex,item.group,item.value)+" do seu guarda-roupa? Para usar de novo, volte à loja."))return;
   if(roomWardrobeDialog!==dialog||busy)return;
   const next=removeBoutiquePiece(characters,index,key);if(!next)return;
   for(let i=0;i<next.length;i++){
     const c=next[i];if((c.sex==="M"?"M":"F")!==sex)continue;
     if(item.group==="Conjuntos"&&c.outfit===item.value){
       const stock=boutiqueInventory(next);const instead=Object.keys(palettes.outfit).find(name=>boutiqueHas(stock,boutiqueKey(baseSex,"Conjuntos",name)));
       next[i]={...c,outfit:instead||"Casual"};
     }else if(item.keys.length&&cwGroupValue(c,item.keys)===item.value){
       next[i]={...c,wardrobe:{...c.wardrobe}};
       for(const key of item.keys)delete next[i].wardrobe[key];
     }
   }
   busy=true;refreshButtons();say("Removendo do guarda-roupa…");
   const ok=await cwSaveBoutique(next);busy=false;
   if(ok){for(let i=0;i<next.length;i++)cwRedrawBoutiqueLook(i);ownDraft={...characters[index],wardrobe:{...characters[index].wardrobe}};draft=otherCollection()?baseFor(browseSex):ownDraft;dirty=false;tryModular=false;picked=null;if(otherCollection()&&!boughtIn(browseSex))showCollection(baseSex);}
   if(roomWardrobeDialog===dialog){say(ok?"Peça excluída só do seu guarda-roupa.":"Não foi possível excluir. Tente novamente.");paintPreview();paintPage();}
 };
 if(save)save.onclick=async()=>{
   if(busy||!dirty||otherCollection()||!characters[index])return;
   if(tryModular&&!await gameConfirm("Esta peça usa o modelo modular. Trocar para esse modelo e vestir a peça?"))return;
   if(roomWardrobeDialog!==dialog||!characters[index])return;
   const previous=characters[index],next=characters.slice();
   next[index]=tryModular?preserveSalonHair({...previous,model:"modular-v2",customV1:true,sex:baseSex,wardrobe:{...draft.wardrobe}},previous):modular?preserveSalonHair({...previous,wardrobe:{...draft.wardrobe}},previous):{...previous,outfit:draft.outfit,wardrobe:{...draft.wardrobe}};
   busy=true;refreshButtons();say("Salvando o visual…");
   const wait=setTimeout(()=>{if(roomWardrobeDialog===dialog)dismiss();},4500);
   const ok=await cwSaveBoutique(next);clearTimeout(wait);busy=false;
   if(ok){cwRedrawBoutiqueLook(index);if(roomWardrobeDialog===dialog)closeRoomWardrobe();roomWardrobeNotice("Visual salvo! ♡");}
   else if(roomWardrobeDialog===dialog){say("Não foi possível salvar o visual. Tente novamente.");refreshButtons();}
 };
 say(shop?"Toque na peça para pôr na sacola. Toque de novo para tirar.":initialBag?.paid&&personal?"Você trouxe uma sacola paga. Toque em Guardar sacola.":"Escolha uma peça para experimentar.");
 immersiveWorld.append(dialog);dialog.showModal();paintPreview();paintPage();
 wardrobeReady.then(()=>{if(roomWardrobeDialog===dialog&&!busy)paintPage();});
}
function openSalonLook(actor,index,onSaved){
 closeRoomWardrobe();closeEmotionMenu();
 const character=characters[index];if(!character)return;
 const dialog=document.createElement("dialog");dialog.className="salon-dialog";dialog.setAttribute("aria-labelledby","salon-dialog-title");roomWardrobeDialog=dialog;
 dialog.innerHTML='<header><h2 id="salon-dialog-title"></h2><button type="button" class="salon-cancel">Cancelar</button></header><div class="salon-body"><div class="salon-look-preview" aria-label="Prévia do personagem"></div><div class="salon-options"><div class="salon-tabs" role="group" aria-label="Opções de visual"><button type="button" data-look-tab="hair">Penteados</button><button type="button" data-look-tab="color">Cores</button></div><div class="salon-pick-host salon-picks"></div></div></div><p role="status"></p><footer><button type="button" class="salon-save">Salvar visual</button></footer>';
 dialog.querySelector("h2").textContent="Novo visual · "+(character.name||"Personagem");
 const model=actor.cloneNode(true);model.className="world-player";model.removeAttribute("style");for(const key of Object.keys(model.dataset))delete model.dataset[key];
 model.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));model.querySelectorAll(".room-held,.room-character-label,.cw-modular-canvas").forEach(n=>n.remove());
 dialog.querySelector(".salon-look-preview").append(model);
 const holder=dialog.querySelector(".salon-pick-host"),msg=dialog.querySelector("p"),save=dialog.querySelector(".salon-save"),cancel=dialog.querySelector(".salon-cancel"),tabs=[...dialog.querySelectorAll("[data-look-tab]")];
 const draft={...character,wardrobe:{...character.wardrobe}};
 let tab="hair",busy=false,colorChanged=false,hairChanged=false;
 const classicCards=new Map();
 const pickHair=(target,value)=>{if(target.model==="modular-v2")cwSetHairLook(target,value);else target.hair=value;};
 const render=(reset=false)=>{
   applyWorldCharacter(draft,model);
   tabs.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lookTab===tab)));
   if(reset)holder.scrollTop=0;
   msg.textContent=tab==="color"&&draft.hair==="Sem cabelo"?"Escolha um penteado primeiro para ver a cor.":"Veja no espelho antes de salvar.";
   if(tab==="hair"){
     holder.classList.remove("salon-swatches");
     const selectHair=v=>{if(busy)return;pickHair(draft,v);hairChanged=true;render();};
     if(draft.model==="modular-v2"){
       cwVisualPicker(holder,"hair",cwHairOptions(draft),cwActiveHair(draft),v=>{const look={...draft};pickHair(look,v);return look;},selectHair);
     }else{
       // A classic avatar should preview its own hair, not the modular base.
       holder.classList.add("cw-piece-grid");
       const choices=cwClassicHair(draft);
       if(!classicCards.size){
         for(const value of choices){
           const b=document.createElement("button");b.type="button";b.className="cw-piece-card salon-classic-card";b.setAttribute("aria-label",value);
           const portrait=document.createElement("span");portrait.className="salon-classic-portrait";portrait.setAttribute("aria-hidden","true");
           const figure=model.cloneNode(true);figure.removeAttribute("style");
           const caption=document.createElement("span");caption.className="salon-hair-caption";caption.textContent=value;caption.setAttribute("aria-hidden","true");
           portrait.append(figure);b.append(portrait,caption);
           tapSceneControl(b,()=>selectHair(value));classicCards.set(value,{b,figure});
         }
       }
       if(holder.firstChild!==classicCards.get(choices[0]).b)holder.replaceChildren(...choices.map(v=>classicCards.get(v).b));
       for(const [value,{b,figure}] of classicCards){
         b.setAttribute("aria-pressed",String(draft.hair===value));applyWorldCharacter({...draft,hair:value},figure);
       }
     }
   }else{
     holder.classList.remove("cw-piece-grid");holder.classList.add("salon-swatches");
     visualPickers.delete(holder);
     holder.replaceChildren(...salonColors.map(([value,label])=>{
       const b=document.createElement("button");b.type="button";b.className="salon-swatch";b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",String(value===(draft.hairColor||defaults.hairColor)));
       const swatch=document.createElement("span");swatch.style.setProperty("--salon-swatch",value);b.append(swatch);
       b.onclick=()=>{if(busy)return;draft.hairColor=value;draft.salonHairTint=true;colorChanged=true;applyWorldCharacter(draft,model);holder.querySelectorAll("button").forEach(n=>n.setAttribute("aria-pressed",String(n===b)));};
       return b;
     }));
   }
 };
 tabs.forEach(b=>b.onclick=()=>{if(!busy&&tab!==b.dataset.lookTab){tab=b.dataset.lookTab;render(true);}});
 cancel.onclick=()=>{if(!busy)closeRoomWardrobe();};
 dialog.addEventListener("cancel",e=>{e.preventDefault();if(!busy)closeRoomWardrobe();});
 save.onclick=async()=>{
   if(busy)return;
   if(!hairChanged&&!colorChanged){closeRoomWardrobe();return;}
   const previous=characters[index];if(!previous||previous!==character){msg.textContent="O personagem mudou. Abra o espelho de novo.";return;}
   busy=true;save.disabled=true;cancel.disabled=true;msg.textContent="Salvando visual…";
   const next={...previous,...(hairChanged?{hair:draft.hair,wardrobe:{...draft.wardrobe}}:{}),...(colorChanged?{hairColor:draft.hairColor,salonHairTint:true}:{})};characters[index]=next;
   try{await saveCharacters();}
   catch(error){if(characters[index]===next)characters[index]=previous;msg.textContent="Não foi possível salvar. Tente de novo.";busy=false;save.disabled=false;cancel.disabled=false;return;}
   document.querySelectorAll('.world-player[data-character-index="'+index+'"]').forEach(el=>applyWorldCharacter(next,el));
   if(!creating&&selected===index){current={...next};updatePreview();}
   if(roomWardrobeDialog===dialog){closeRoomWardrobe();onSaved();}
 };
 immersiveWorld.append(dialog);dialog.showModal();render();wardrobeReady.then(()=>{if(roomWardrobeDialog===dialog&&tab==="hair"&&!busy)render();});
}
function mountHomeKitchen(scene,{storagePlace,canAccess,getActor,sitActor,standActor,feedback}){
 const uid=currentUser?.uid||"demo",database=currentUser?db:null;
 const memoryKey="cw-kitchen-v1-"+uid+"-"+storagePlace;
 const place=scene.dataset.place,visit=cwVisit?.entered&&cwVisit.place===place&&cwVisit.owner!==uid?cwVisit:null;
 const session=onlineSession;
 const mealNonce=()=>typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
 const results=new Map();
 let pending=null,stopStock=null,guestState={};
 const visitActive=()=>!!visit&&live()&&cwVisit===visit&&onlineSession===session&&
   session?.snapshot?.[visit.owner]?.actors?.home?.grants?.[uid]===visit.token;
 const atTable=actor=>actor?.parentElement===scene&&actor.hasAttribute("data-character-index")&&
   actor.getClientRects().length>0&&scene.dataset.houseLevel!=="upper"&&!scene.querySelector(".cw-bathroom");
 // Pantry counts are private, separate from the shared home layout for visitors.
 const cloudPath=database?ref(database,"users/"+uid+"/kitchenStock/"+storagePlace):null;
 let stock={},section="fridge",dialog=null,busy=false,disposed=false,stoveTimer,tableSignature="";
 const table=scene.querySelector(".home-dining"),tablePlaces=table.querySelector(".home-dining-places");
 const tableReleases=[];
 const diningNote=document.createElement("div");
 diningNote.className="cw-dining-note";diningNote.hidden=true;diningNote.setAttribute("role","status");
 $("place-overlay").append(diningNote);
 let noteTimer;
 const localRead=()=>{try{return readKitchenState(JSON.parse(localStorage.getItem(memoryKey)||"{}"));}catch(_){return {};}};
 const allowed=()=>!disposed&&canAccess()&&(currentUser?.uid||"demo")===uid;
 const live=()=>!disposed&&scene.dataset.place&& !$("place-overlay").classList.contains("hidden");
 const notice=text=>{
   if(!live())return;
   feedback(text);
   if(dialog||!text)return;
   clearTimeout(noteTimer);diningNote.hidden=false;diningNote.textContent=text;
   noteTimer=setTimeout(()=>{diningNote.hidden=true;},2600);
 };
 const read=async()=>{
   if(!allowed())throw Error("Cozinha indisponível");
   return cloudPath?readKitchenState((await get(cloudPath)).val()):localRead();
 };
 const updateStock=async change=>{
   if(!allowed())throw Error("Cozinha indisponível");
   if(cloudPath){
     // Firebase may initially propose null before comparing at the server.
     // Do not abort that probe or display its null snapshot as empty stock.
     let applied=false;
     const result=await runTransaction(cloudPath,current=>{
       applied=false;
       if(!allowed())return undefined;
       const next=change(current);
       if(next===null)return current===null?null:undefined;
       applied=true;
       return Object.keys(next).length?next:null;
     },{applyLocally:false});
     if(result.committed)stock=readKitchenState(result.snapshot.val());
     else if(allowed())stock=await read();
     return result.committed&&applied;
   }
   const next=change(localRead());
   if(next===null)return false;
   if(Object.keys(next).length)localStorage.setItem(memoryKey,JSON.stringify(next));
   else localStorage.removeItem(memoryKey);
   stock=next;return true;
 };
 const supplies=item=>{
   if(!item?.market||pendingKitchenItems.has(item))return [];
   const values=item.text==="🛍️"&&Array.isArray(item.contents)?item.contents:[item.text];
   return values.map(kitchenKeyFor).filter(Boolean);
 };
 const carried=actor=>{
   if(!actor)return [];
   const idx=actorIndex(actor);
   return [idx,idx+":left"].flatMap(key=>{
     const item=carriedItems.get(key);if(!supplies(item).length)return [];
     return [{item,remove:()=>{if(carriedItems.get(key)===item){carriedItems.delete(key);if(actor.isConnected)renderPortableHand(actor);}}}];
   });
 };
 const tell=text=>{notice(text);if(dialog)dialog.querySelector(".kitchen-status").textContent=text;};
 const deposit=async entries=>{
   if(!allowed()){tell("Só o dono pode usar este estoque.");return;}
   if(busy){tell("Espere o estoque terminar de atualizar.");return;}
   const delta={};
   for(const {item} of entries)for(const key of supplies(item))delta[key]=(delta[key]||0)+1;
   if(!Object.keys(delta).length){tell("Traga a sacola ou um produto comprado no Mercadinho.");return;}
   entries.forEach(({item})=>pendingKitchenItems.add(item));
   busy=true;syncControls();tell("Guardando as compras…");
   try{
     if(!await updateStock(value=>updatePantryWithTable(value,delta))){tell("O estoque atingiu o limite para um dos produtos.");return;}
     entries.forEach(({remove})=>remove());
     const total=Object.values(delta).reduce((a,b)=>a+b,0);
     tell(total===1?"Uma porção guardada.":"Compras guardadas na geladeira e na despensa!");
     paint();
   }catch(error){tell("Não foi possível guardar. As compras continuam com você.");}
   finally{busy=false;entries.forEach(({item})=>pendingKitchenItems.delete(item));syncControls();}
 };
 const serve=async (id,token)=>{
   if(busy||!allowed())return;
   busy=true;syncControls();
   try{
     const ticket=mealNonce();
     if(!await updateStock(value=>serveKitchenUnit(value,id,ticket))){
       paint();
       tell(kitchenTableSlots.every(slot=>stock.table?.[slot])?
         "A mesa está cheia. Consuma um item antes de servir mais.":
         "Esse produto acabou. Compre mais no Mercadinho.");
       return;
     }
     paint();tell(marketName(token)+" na mesa. Mais "+(stock[id]||0)+" no estoque.");
   }catch(error){console.warn("Servir:",error?.code||error?.message);tell("Não foi possível colocar na mesa. Tente de novo.");}
   finally{busy=false;syncControls();}
 };
 const canEat=actor=>atTable(actor)&&!actor.matches(".room-sleeping,.cw-eating,.cw-drinking");
 const eatFromTable=async(slot,id,ticket,actor=getActor())=>{
   if(busy||scene.classList.contains("cw-decorating")||(!allowed()&&!visitActive()))return;
   if(!canEat(actor)){tell("Escolha um personagem e espere ele ficar livre.");return;}
   if(visit){
     if(!actor.dataset.diningSeat||!actor.classList.contains("room-sitting")){tell("Sente em um dos três lugares para comer.");return;}
     if(pending){tell("Aguarde a porção anterior.");return;}
     const request={nonce:mealNonce(),slot,id,ticket,index:String(actorIndex(actor)),sent:Date.now()};
     pending={request,actor,timer:setTimeout(()=>{
       if(pending?.request===request){pending=null;tell("Não deu para confirmar a porção. Veja se ela continua na mesa.");}
     },12000)};
     tell("Pegando a porção da mesa…");
     return;
   }
   busy=true;syncControls();
   try{
     if(!await updateStock(value=>finishKitchenServing(value,slot,id,ticket))){paint();tell("Essa porção já saiu da mesa.");return;}
     paint();
     const [food]=kitchenCatalog[id];
     if(live()&&actor.isConnected)cwPlayTableFood(actor,food,slot);
   }catch(error){tell("Não foi possível consumir. Confira a mesa.");}
   finally{busy=false;syncControls();}
 };
 const chairButtons=[...table.querySelectorAll("[data-dining-seat]")];
 const rows=(seat)=>{
   const items=[...scene.querySelectorAll(".world-player[data-character-index].room-sitting")].filter(a=>
     atTable(a)&&a.dataset.diningSeat===seat).map(actor=>({key:uid+":"+actorIndex(actor),actor}));
   if(session&&onlineSession===session&&/^lot[0-9]$/.test(place)){
     const owner=residentialPlots[Number(place.slice(3))]?.owner;
     const grants=visit?session.snapshot?.[owner]?.actors?.home?.grants:cwGrants;
     for(const [other,record] of Object.entries(session.snapshot||{})){
       if(other===uid||record?.district!=="home"||Date.now()-Number(record.updated)>30000)continue;
       if(other!==owner&&(record.actors?.visit?.owner!==owner||record.actors.visit.place!==place||!grants?.[other]||grants[other]!==record.actors.visit.token))continue;
       for(const [i,c] of Object.entries(record.actors||{})){
         if(/^[0-4]$/.test(i)&&c?.place===place&&c.pose==="sit"&&!c.bathroom&&c.houseLevel!=="upper"&&c.diningSeat===seat)items.push({key:other+":"+i});
       }
     }
   }
   return items.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
 };
 function reconcile(){
   if(!live())return;
   for(const chair of chairButtons){
     const [first,...others]=rows(chair.dataset.diningSeat);
     for(const {actor} of others)if(actor){standActor(actor);tell("Esse lugar ficou ocupado. Escolha outra cadeira.");}
     if(first?.actor)cwAlignDiningSeat(first.actor,chair,scene);
     chair.dataset.occupied=String(!!first);
     chair.toggleAttribute("data-local-dining-guest",!!first?.actor);
     chair.setAttribute("aria-pressed",String(!!first?.actor&&first.actor===getActor()));
   }
 }
 function chooseSeat(chair,actor=getActor(),toggle=true){
   if(scene.classList.contains("cw-decorating")||!atTable(actor)||(!allowed()&&!visitActive()))return false;
   const seat=chair.dataset.diningSeat;
   if(actor.dataset.diningSeat===seat&&actor.classList.contains("room-sitting")){
     if(toggle){standActor(actor);reconcile();tell("Você se levantou.");}
     return true;
   }
   if(rows(seat).length){tell("Esse lugar já está ocupado.");return true;}
   sitActor(chair,actor);actor.dataset.diningSeat=seat;cwAlignDiningSeat(actor,chair,scene);
   reconcile();tell("Lugar "+seat+" da mesa. Toque numa porção para comer.");
   return true;
 }
 // The movement threshold is handled by dragPointer. A simple tap must not unseat anyone.
 const liftedDuringDrag=new WeakMap();
 let ignoreChairClickUntil=0;
 chairButtons.forEach(chair=>{
   let usedAt=-Infinity;
   chair.addEventListener("pointerdown",event=>{
     if(scene.classList.contains("cw-decorating")||(!allowed()&&!visitActive()))return;
     const actor=rows(chair.dataset.diningSeat)[0]?.actor;
     if(!actor)return; // Never grab another player's remote avatar.
     if(cwActorDragStarts.get(actor)?.(event,()=>chooseSeat(chair,actor))){
       usedAt=performance.now();
     }
   });
   chair.onclick=event=>{
     if((!event.detail&&!event.pointerType||performance.now()-usedAt>700)&&performance.now()>=ignoreChairClickUntil)chooseSeat(chair);
   };
 });
 function shareTable(){
   const tableData={};
   for(const slot of kitchenTableSlots)if(stock.table?.[slot])tableData[slot]={id:stock.table[slot],ticket:kitchenServingTicket(stock,slot)};
   return {table:tableData,answers:Object.fromEntries(results)};
 }
 function syncVisit(home){
   if(!visitActive())return;
   const table={},tableTickets={};
   for(const slot of kitchenTableSlots){
     const item=home?.dining?.table?.[slot];
     if(item?.id&&Object.hasOwn(kitchenCatalog,item.id)){
       table[slot]=item.id;tableTickets[slot]=item.ticket;
     }
   }
   guestState=readKitchenState({table,tableTickets});paintTable();reconcile();
   const answer=home?.dining?.answers?.[uid];
   if(!pending||answer?.nonce!==pending.request.nonce)return;
   const {request,actor,timer}=pending;
   clearTimeout(timer);pending=null;
   if(answer.ok===true){
     if(canEat(actor))cwPlayTableFood(actor,kitchenCatalog[request.id][0],request.slot);
     else tell("A porção foi compartilhada.");
   }else tell("Essa porção já saiu da mesa ou seu lugar mudou.");
 }
 async function serveGuests(grants){
   if(!allowed()||!session||session!==onlineSession||!/^lot[0-9]$/.test(place)||cwOwnHome()!==place)return;
   for(const key of results.keys())if(!grants[key])results.delete(key);
   if(busy)return;
   for(const [id,record] of Object.entries(session.snapshot||{})){
     const visitRecord=record?.actors?.visit,req=visitRecord?.meal;
     if(id===uid||record?.district!=="home"||Date.now()-Number(record.updated)>30000||
       visitRecord?.owner!==uid||visitRecord.place!==place||!grants[id]||grants[id]!==visitRecord.token||
       !req||typeof req.nonce!=="string"||!/^[a-z0-9-]{8,45}$/i.test(req.nonce)||
       !Number.isFinite(req.sent)||Math.abs(Date.now()-req.sent)>20000||results.get(id)?.nonce===req.nonce)continue;
     const actor=/^[0-4]$/.test(req.index)?record.actors?.[req.index]:null;
     if(actor?.place!==place||actor.bathroom||actor.houseLevel==="upper"||actor.pose!=="sit"||
       !diningSeats.includes(actor.diningSeat)||rows(actor.diningSeat)[0]?.key!==id+":"+req.index||
       !kitchenTableSlots.includes(req.slot)||typeof req.id!=="string"||!Object.hasOwn(kitchenCatalog,req.id)||
       typeof req.ticket!=="string"||req.ticket.length>45){
       results.set(id,{nonce:req.nonce,ok:false});continue;
     }
     busy=true;syncControls();
     let ok=false;
     try{ok=await updateStock(value=>finishKitchenServing(value,req.slot,req.id,req.ticket));}
     catch(error){console.warn("Mesa:",error?.code||error?.message);}
     finally{busy=false;results.set(id,{nonce:req.nonce,ok});paint();}
     break;
   }
 }
 function paintTable(){
   const state=visit?guestState:stock;
   const signature=JSON.stringify([state.table,state.tableTickets]);
   if(signature===tableSignature)return;
   tableSignature=signature;
   tableReleases.splice(0).forEach(release=>release());
   tablePlaces.replaceChildren(...kitchenTableSlots.map(slot=>{
     const cell=document.createElement("div");cell.className="home-dining-slot";
     const id=state.table?.[slot];if(!id)return cell;
     const ticket=kitchenServingTicket(state,slot);
     const [token]=kitchenCatalog[id],label=marketName(token);
     const button=document.createElement("button");button.type="button";button.className="home-dining-food";button.dataset.serving=slot;
     button.setAttribute("aria-label",(edibleItems.get(token)==="drink"?"Beber ":"Comer ")+label+" da mesa");
     button.innerHTML=marketItemArt(token);cell.append(button);
     let start=null,ghost=null,dragged=false;
     const clear=()=>{ghost?.remove();ghost=null;button.style.opacity="";};
     tableReleases.push(dragPointer(button,{
       start:e=>{if(busy||(!allowed()&&!visitActive()))return false;dragged=false;start={x:e.clientX,y:e.clientY};},
       move:e=>{
         if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<5&&!ghost)return;
         if(!ghost){ghost=document.createElement("div");ghost.className="home-dining-ghost";ghost.innerHTML=marketItemArt(token);immersiveWorld.append(ghost);button.style.opacity=".35";}
         ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
       },
       end:e=>{
         dragged=Math.hypot(e.clientX-start.x,e.clientY-start.y)>=5;clear();
         if(!dragged)return;
         ignoreChairClickUntil=performance.now()+220;
         const actor=foodTarget(scene,token,e.clientX,e.clientY);
         if(actor?.hasAttribute("data-character-index"))eatFromTable(slot,id,ticket,actor);
       },
       cancel:clear
     }));
     // For a tap, wait for click so the native event cannot land on a chair
     // behind the just-removed serving.
     button.addEventListener("click",e=>{if(e.detail===0||!dragged)eatFromTable(slot,id,ticket);});
     return cell;
   }));
 }
 const showTable=()=>{
   close();
   const panel=scene.closest(".place-panel"),d=table.getBoundingClientRect(),p=panel.getBoundingClientRect();
   panel.scrollLeft+=(d.left+d.width*.5-p.left-p.width*.54)*panel.clientWidth/Math.max(1,p.width);
 };
 function syncControls(){
   if(!dialog)return;
   dialog.querySelectorAll("button").forEach(b=>{b.disabled=busy&&!b.classList.contains("kitchen-close");});
   const store=dialog.querySelector(".kitchen-store");
   store.disabled=busy||carried(getActor()).length===0;
 }
 function paint(){
   paintTable();
   if(!dialog)return;
   dialog.querySelector("h2").textContent=section==="fridge"?"Geladeira":"Despensa";
   dialog.querySelectorAll("[data-kitchen-section]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.kitchenSection===section)));
   paintStockList(dialog.querySelector(".kitchen-stock-list"),stock,section,serve,(button,action)=>{button.onclick=action;});
   syncControls();
 }
 function close(){dialog?.remove();dialog=null;}
 const open=async sectionName=>{
   if(!allowed()){notice("O estoque é particular do dono desta casa.");return;}
   if(busy)return;
   close();closeRoomWardrobe();closeEmotionMenu();
   section=sectionName;
   const d=document.createElement("dialog");d.className="kitchen-dialog";d.setAttribute("aria-labelledby","kitchen-heading");dialog=d;
   d.innerHTML='<header><h2 id="kitchen-heading"></h2><button type="button" class="kitchen-close">Fechar</button></header><div class="kitchen-nav" role="group" aria-label="Onde guardar"><button type="button" data-kitchen-section="fridge">Geladeira</button><button type="button" data-kitchen-section="pantry">Despensa</button></div><p class="kitchen-hint">Toque num produto para servir uma unidade na mesa.</p><div class="kitchen-stock-list"></div><p class="kitchen-status" role="status"></p><div class="kitchen-actions"><button type="button" class="kitchen-see-table">Ver mesa</button><button type="button" class="kitchen-store">Guardar compras da mão</button></div>';
   d.querySelectorAll("[data-kitchen-section]").forEach(b=>{b.onclick=()=>{section=b.dataset.kitchenSection;paint();};});
   d.querySelector(".kitchen-close").onclick=close;
   d.querySelector(".kitchen-see-table").onclick=()=>{if(!busy)showTable();};
   d.addEventListener("cancel",e=>{e.preventDefault();close();});
   d.querySelector(".kitchen-store").onclick=()=>deposit(carried(getActor()));
   immersiveWorld.append(d);d.showModal();busy=true;diningNote.hidden=true;paint();tell("Carregando estoque…");
   try{stock=await read();if(dialog===d)tell("");}
   catch(error){if(dialog===d)tell("Não consegui carregar o estoque. Confira sua conexão.");}
   finally{busy=false;if(dialog===d)paint();}
 };
 const buttons=[...scene.querySelectorAll("[data-kitchen-unit]")];
 const stove=scene.querySelector('[data-kitchen-unit="stove"]');
 // Opening on pointer-up can retarget the same tap onto a product in the new dialog.
 buttons.forEach(b=>{b.onclick=()=>{
   if(scene.classList.contains("cw-decorating")&&b.dataset.homeFurniture)return;
   if(b!==stove){open(b.dataset.kitchenUnit);return;}
   clearTimeout(stoveTimer);
   const on=stove.getAttribute("aria-pressed")!=="true";
   stove.setAttribute("aria-pressed",String(on));notice(on?"A panelinha está quentinha!":"Fogão desligado.");
   if(on)stoveTimer=setTimeout(()=>stove.setAttribute("aria-pressed","false"),4000);
 };});
 paintTable();
 if(allowed()&&cloudPath)stopStock=onValue(cloudPath,snapshot=>{if(allowed()){stock=readKitchenState(snapshot.val());paint();}},()=>{});
 else if(allowed()){stock=localRead();paint();}
 const updateSeats=new ResizeObserver(reconcile);updateSeats.observe(scene);
 const alignNewSprite=e=>{
   const actor=e.target,seat=actor.dataset?.diningSeat;
   if(actor.parentElement!==scene||!diningSeats.includes(seat)||!actor.classList.contains("room-sitting"))return;
   cwAlignDiningSeat(actor,chairButtons[diningSeats.indexOf(seat)],scene);
 };
 scene.addEventListener("cw-avatar-shape",alignNewSprite);
 return {
   reconcile,shareTable,syncVisit,serveGuests,
   mealRequest:()=>pending?.request,
   liftForDrag(actor){
     if(!actor.dataset.diningSeat||!actor.classList.contains("room-sitting"))return;
     const chair=chairButtons[diningSeats.indexOf(actor.dataset.diningSeat)];
     liftedDuringDrag.set(actor,chair);
     delete actor.dataset.diningSeat;actor.classList.remove("room-sitting");
     actor.style.setProperty("transform","translateX(-50%) scale(.78)");
     reconcile();
   },
   endActorDrag(actor){liftedDuringDrag.delete(actor);},
   seatDrop(e,actor){
     const chair=chairButtons.find(b=>b.getClientRects().length&&hit(e.clientX,e.clientY,b.getBoundingClientRect()));
     if(liftedDuringDrag.has(actor)){
       const tableRect=table.getBoundingClientRect(),avatarRect=actor.getBoundingClientRect(),b=scene.getBoundingClientRect();
       const x=avatarRect.left+avatarRect.width*.5,feet=avatarRect.bottom-5;
       // If a short pull ends over the table, land visibly beside it, never in the chair.
       if(chair||hit(e.clientX,e.clientY,tableRect)||hit(x,feet,tableRect)){
         const origin=liftedDuringDrag.get(actor)?.getBoundingClientRect();
         const preference=origin?e.clientX-origin.left-origin.width*.5:0;
         const roomMin=b.left+avatarRect.width*.5+5,roomMax=b.right-avatarRect.width*.5-5;
         const left=tableRect.left-avatarRect.width*.55-8,right=tableRect.right+avatarRect.width*.55+8;
         const preferLeft=Math.abs(preference)>9?preference<0:x<tableRect.left+tableRect.width*.5;
         const candidates=(preferLeft?[left,right]:[right,left]).filter(n=>n>=roomMin&&n<=roomMax);
         const others=[...scene.querySelectorAll(":scope > .room-avatar[data-character-index]")].filter(a=>a!==actor&&a.getClientRects().length);
         const landing=candidates.find(n=>others.every(a=>{const r=a.getBoundingClientRect();return Math.abs(n-r.left-r.width*.5)>=Math.min(34,r.width*.6);}))??candidates[0];
         if(landing!==undefined)actor.style.setProperty("left",clamp((actor.offsetLeft+(landing-x)*scene.clientWidth/Math.max(1,b.width))/Math.max(1,scene.clientWidth)*100,0,100)+"%","important");
         actor.style.setProperty("bottom","8px","important");
         return true;
       }
       return false;
     }
     return chair?chooseSeat(chair,actor,false):false;
   },
   drop(e,item,remove){
     if(!buttons.some(b=>b!==stove&&hit(e.clientX,e.clientY,b.getBoundingClientRect())))return false;
     if(!supplies(item).length){tell("Guarde aqui os alimentos comprados no Mercadinho.");return false;}
     deposit([{item,remove}]);return true;
   },
   dispose(){
     disposed=true;stopStock?.();updateSeats.disconnect();scene.removeEventListener("cw-avatar-shape",alignNewSprite);clearTimeout(pending?.timer);pending=null;
     clearTimeout(noteTimer);diningNote.remove();close();
     scene.querySelectorAll(".world-player[data-character-index][data-dining-seat]").forEach(standActor);
     tableReleases.splice(0).forEach(release=>release());clearTimeout(stoveTimer);
   }
 };
}
function setupMarket(scene,getActor){
 const label=scene.querySelector(".market-status"),basket=scene.querySelector('[data-market-action="basket"]'),taste=scene.querySelector('[data-market-action="taste"]'),checkout=scene.querySelector('[data-market-action="checkout"]');
 let tasteFor=null,stopScan=null,basketDialog=null;
 const say=t=>{label.textContent=t;};
 const refresh=()=>{
   const actor=getActor(),idx=actor?actorIndex(actor):null;
   if(idx!==tasteFor)tasteFor=null;
   const contents=marketBaskets.get(idx)||[],total=contents.length;
   for(const product of scene.querySelectorAll("[data-market-food]")){
     const count=contents.filter(token=>token===product.dataset.marketFood).length;
     if(count)product.dataset.marketQty=String(count);else delete product.dataset.marketQty;
   }
   basket.querySelector("b").textContent="Cesta "+total+"/8";
   taste.setAttribute("aria-pressed",String(idx!==null&&tasteFor===idx));
 };
 const requireActor=()=>{
   const actor=getActor();
   if(!actor)say("Traga um personagem para fazer compras.");
   return actor;
 };
 const closeBasket=()=>{basketDialog?.remove();basketDialog=null;};
 const showBasket=()=>{
   const actor=requireActor();if(!actor)return;
   const idx=actorIndex(actor);
   closeBasket();closeEmotionMenu();
   const d=document.createElement("dialog");d.className="market-basket-dialog";d.setAttribute("aria-label","Sua cesta");basketDialog=d;
   d.innerHTML='<header><h2>Sua cesta</h2><button type="button">Fechar</button></header><p></p><div class="market-basket-grid"></div>';
   const list=d.querySelector(".market-basket-grid"),hint=d.querySelector("p");
   const paint=()=>{
     const items=marketBaskets.get(idx)||[];
     hint.textContent=items.length?"Toque em um produto para retirar da cesta.":"Sua cesta está vazia. Escolha os produtos na prateleira.";
     list.replaceChildren(...items.map((token,i)=>{
       const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Retirar "+marketName(token)+" da cesta");
       b.innerHTML=marketItemArt(token)+"<span>"+marketName(token)+'</span><i aria-hidden="true">×</i>';
       tapSceneControl(b,()=>{items.splice(i,1);refresh();say(marketName(token)+" saiu da cesta.");paint();(list.children[Math.min(i,list.children.length-1)]||d.querySelector("header button")).focus();});
       return b;
     }));
   };
   tapSceneControl(d.querySelector("header button"),closeBasket);d.addEventListener("cancel",e=>{e.preventDefault();closeBasket();});
   immersiveWorld.append(d);paint();d.showModal();
 };
 tapSceneControl(basket,showBasket);
 tapSceneControl(taste,()=>{
   const actor=requireActor();if(!actor)return;
   const idx=actorIndex(actor),enabled=tasteFor!==idx;tasteFor=enabled?idx:null;
   refresh();say(enabled?"Escolha um produto para provar sem tirar da cesta.":"Toque nos produtos para colocar na cesta.");
 });
 scene.querySelectorAll("[data-market-food]").forEach(button=>tapSceneControl(button,()=>{
   const actor=requireActor();if(!actor)return;
   const idx=actorIndex(actor),token=button.dataset.marketFood;
   if(tasteFor===idx){
     if(!consumeFood(actor,token,"market-sample")){say("Espere um pouquinho para provar de novo.");return;}
     tasteFor=null;refresh();say(marketName(token)+": prova feita!");return;
   }
   let items=marketBaskets.get(idx);if(!items){items=[];marketBaskets.set(idx,items);}
   if(items.length>=8){say("Cesta cheia! Passe no caixa ou retire um produto.");return;}
   items.push(token);refresh();say(marketName(token)+" na cesta!");
   if(!matchMedia("(prefers-reduced-motion: reduce)").matches)button.animate?.([{transform:"scale(1)"},{transform:"scale(.92)"},{transform:"scale(1)"}],{duration:230});
 }));
 checkout.onclick=()=>{
   const actor=requireActor();if(!actor)return;
   const idx=actorIndex(actor),items=marketBaskets.get(idx)||[];
   if(!items.length){say("Escolha os produtos antes de passar no caixa.");return;}
   const hand=freeHand(idx);
   if(hand===null){say("Libere uma mão para receber a sacola.");return;}
   carriedItems.set(hand,{id:"market-"+(++itemSerial),text:"🛍️",classes:[],contents:[...items],market:true});
   marketBaskets.delete(idx);tasteFor=null;renderPortableHand(actor);refresh();
   stopScan?.();stopScan=marketScan(scene,items);say("Sacola na mão. Leve as compras com você ou toque nela para abrir.");
 };
 refresh();
 return {say,refresh,dispose:()=>{closeBasket();stopScan?.();}};
}
const bedroomFurniture='<div class="room-nightstand"><button type="button" class="luna-table-lamp lit" aria-label="Acender ou apagar abajur" aria-pressed="true"><span class="lamp-shade"></span><span class="lamp-stem"></span><span class="lamp-base"></span></button></div>';
function cwReadHomeLayout(key){
 try{return bemolHomeRecord(JSON.parse(localStorage.getItem(key)||"{}"));}catch{return {};}
}
const cwHomeCacheKey=(uid,place)=>"celine-layout-v1-"+(uid||"demo")+"-"+place;
async function cwBemolDeliverToHome(product,active){
 const uid=currentUser?.uid||null,session=onlineSession;
 const same=()=>active()&&(currentUser?.uid||null)===uid&&onlineSession===session;
 if(!same())return {ok:false};
 if(!session){
   const key=cwHomeCacheKey(uid,"house1");
   const layout=putBemolDelivery(cwReadHomeLayout(key),product);
   if(!layout)return {ok:false,message:"Este item não pôde ser entregue."};
   localStorage.setItem(key,JSON.stringify(layout));
   return {ok:true,mode:"individual"};
 }
 if(!uid||session.uid!==uid||!db)return {ok:false,message:"Entre no mundo online para entregar na sua casa."};
 const plotsSnap=await get(ref(db,"residential/v1/plots"));
 if(!same())return {ok:false};
 const owned=Object.entries(plotsSnap.val()||{}).find(([id,plot])=>/^\d$/.test(id)&&plot?.owner===uid&&!cwIsPlotAvailable(plot));
 if(!owned)return {ok:false,message:"Você precisa ter uma casa no Bairro Residencial para receber a entrega."};
 const [slot,plot]=owned,storagePlace=leaseLayoutKey(plot,slot);
 const result=await runTransaction(ref(db,"users/"+uid+"/homeLayout/"+storagePlace),old=>{
   if(!same())return;
   return putBemolDelivery(old,product)||undefined;
 },{applyLocally:false});
 if(!result.committed)return {ok:false,message:"A entrega não foi confirmada. Tente novamente."};
 const key=cwHomeCacheKey(uid,storagePlace);
 const saved=bemolHomeRecord(result.snapshot.val());
 try{
   const cached=cwReadHomeLayout(key);
   localStorage.setItem(key,JSON.stringify({...saved,...cached,bemolDeliveries:bemolDeliveries(saved.bemolDeliveries)}));
 }catch{/* The private cloud save is already confirmed. */}
 return {ok:true,mode:"online"};
}
function openPlace(place,enterIndex=null,focusIndex=null){const privateHome=/^lot[0-9]$/.test(place);const visiting=privateHome&&residentialPlots[Number(place.slice(3))]?.owner!==currentUser?.uid;if(privateHome&&(!onlineSession||cwIsPlotAvailable(residentialPlots[Number(place.slice(3))])||(visiting&&(!cwVisit||cwVisit.place!==place||!cwHostPresent(cwVisit.owner,place)||onlineSession.snapshot[cwVisit.owner]?.actors?.home?.grants?.[onlineSession.uid]!==cwVisit.token))))return;const template=privateHome?"house1":place;closeRoomWardrobe();closeEmotionMenu();
  const data=placeData[place];if(!data)return;
  stopWorldMove();worldReleases.forEach(fn=>fn({}));$("place-scene")._disposeRoom?.();cleanupRoom();
  document.querySelectorAll(".room-walk-controls").forEach(el=>el.remove());
  $("place-title").textContent=data.title;
  $("place-overlay").classList.toggle("cw-personal-home",privateHome||place==="house1");
  $("place-description").textContent=data.description;
  const scene=$("place-scene");
  scene.dataset.place=place;
  const homeModel=privateHome?modelInfo(residentialPlots[Number(place.slice(3))]?.model):
    Object.hasOwn(demoHomeIds,place)?modelInfo(demoHomeIds[place]):null;
  delete scene.dataset.homeTheme;delete scene.dataset.houseLevel;
  const hasUpperBedroom=homeModel?.floors===2;
  scene.toggleAttribute("data-upper-bedroom",hasUpperBedroom);
  if(homeModel){scene.dataset.homeTheme=homeModel.theme;scene.dataset.houseLevel="ground";}
  const isHouse=privateHome||/^house[123]$/.test(place);scene.classList.toggle("cw-wide-house",isHouse);let decorating=!isHouse;
  scene.classList.remove("cw-lights-off");scene.className="place-scene "+(place==="shop"?"shop-interior":"house-interior");scene.classList.toggle("cw-wide-house",isHouse);
  const roomScenes={
 school:schoolRoom,
 park:`<div class="cw-exp-sky" aria-hidden="true"></div><div class="cw-park-hills"></div><div class="cw-exp-grass"></div><div class="cw-park-path"></div><div class="cw-park-tree tree-a"></div><div class="cw-park-tree tree-b"></div><div class="cw-park-flowers"></div><div class="cw-park-trampoline"><div class="cw-tramp-net"></div><button data-exp="trampoline" aria-label="Pular no pula-pula"></button><i></i><b></b></div><div class="cw-exp-swing"><div class="park-swing-rig"><i></i><button data-exp="swing" aria-label="Balançar"></button></div></div><div class="cw-exp-slide"><button data-exp="slide" aria-label="Escorregar">★</button></div><div class="cw-exp-seesaw"><div class="park-seesaw-beam"><button data-exp="seesaw" data-side="0" aria-label="Sentar à esquerda"></button><button data-exp="seesaw" data-side="1" aria-label="Sentar à direita"></button></div></div><button class="cw-exp-sandbox" data-exp="sand">🏖️</button>`,
 market:marketRoom,
 bemol:bemolRoom,
 erica:ericaRoom,
 camp:campRoom+campWaterfall,
 salon:salonRoom,
 pets:petRoom,
    house1:`<div class="room-wall"></div><div class="room-floor"></div><div class="room-window"></div><div class="room-wall-art art-heart">♡</div><div class="room-shelf"><i>📚</i><i>🧸</i><i>🌼</i></div><div class="room-bed"><div class="bed-pillow"></div><div class="bed-blanket"></div></div>${bedroomFurniture}<div class="room-rug"></div><div class="room-sofa"><i></i><b></b></div><div class="room-plant">🌿</div>`,
    shop:boutiqueRoom,
    house2:`<div class="room-wall wall-blue"></div><div class="room-floor floor-wood"></div><div class="room-window"></div><div class="room-wall-art art-rainbow">🌈</div><div class="room-shelf"><i>📚</i><i>📚</i><i>🏆</i></div><div class="friend-desk"><i>🎨</i><b></b></div><div class="room-sofa sofa-blue"><i></i><b></b></div><div class="room-rug rug-blue"></div><div class="toy-box">🧸</div><div class="room-plant">🪴</div>`,
    house3:`<div class="room-wall wall-green"></div><div class="room-floor floor-light"></div><div class="room-window window-garden"></div><div class="room-wall-art art-flower">🌼</div><div class="room-rug rug-green"></div><div class="room-plant plant-large">🌿</div><div class="room-cat" data-message="Miau! O gatinho adorou o carinho! 🐱">🐱</div><div class="cat-bed">♡</div>`
  };
  scene.innerHTML=roomScenes[template]||roomScenes.house1;
  if(isHouse){
    scene.classList.add("cw-home-zoned");
    scene.dataset.homeArt=template;
    scene.insertAdjacentHTML("beforeend",houseCutaway+kitchenScene+diningScene+homeSignature(homeModel.theme)+(hasUpperBedroom?upperHouse:""));
    if(!scene.querySelector(".room-bed"))scene.insertAdjacentHTML("beforeend",'<div class="room-bed"><div class="bed-pillow"></div><div class="bed-blanket"></div></div>');
    if(!scene.querySelector(".room-sofa"))scene.insertAdjacentHTML("beforeend",'<div class="room-sofa sofa-green"><i></i><b></b></div>');
  }
  if(isHouse)scene.insertAdjacentHTML("beforeend",`<div class="cw-hygiene-entry"><button type="button" class="cw-bath-door" aria-label="Abrir banheiro">${houseInteriorDoor("bath","BANHEIRO")}</button></div>`);
  scene._syncTableLamp=null;
  // The public homes that originally had no nightstand receive the same set.
  if(isHouse&&!scene.querySelector(".room-nightstand"))scene.insertAdjacentHTML("beforeend",bedroomFurniture);
  const tableLamp=scene.querySelector(".luna-table-lamp");
  if(tableLamp)scene.append(tableLamp);
  if(hasUpperBedroom){
    // Keep interactive pieces in their original DOM order so legacy furniture
    // positions still refer to the same objects when the player changes floors.
    scene.querySelectorAll(".room-bed,.room-nightstand,.luna-table-lamp,.friend-desk,.toy-box").forEach(piece=>{piece.dataset.bedroomFloor="upper";});
  }
  scene.querySelectorAll(".room-window").forEach(win=>{
    win.setAttribute("role","button");win.tabIndex=0;
    win.setAttribute("aria-label","Abrir ou fechar janela");win.setAttribute("aria-expanded","false");
    const view=document.createElement("span");view.className="cw-window-view";view.setAttribute("aria-hidden","true");win.append(view);
    const shutters=document.createElement("span");shutters.className="cw-window-panes";shutters.setAttribute("aria-hidden","true");shutters.innerHTML="<span></span><span></span>";win.append(shutters);
    const toggle=()=>{const opened=win.classList.toggle("window-open");win.setAttribute("aria-expanded",String(opened));$("place-feedback").textContent=opened?"Janela aberta! Que brisa gostosa!":"Janela fechada!";};
    win.addEventListener("click",e=>{e.stopPropagation();toggle();});
    win.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
  });
  // Detalhes decorativos sem interceptar os controles de toque.
  const decor=document.createElement("div");decor.className="room-decor";decor.setAttribute("aria-hidden","true");
  decor.innerHTML='<span class="decor-bunting"></span><span class="decor-baseboard"></span><span class="decor-light"></span>';
  scene.prepend(decor);
  const graphicTypes={"🧸":"bear","📚":"books","👗":"dress","👕":"shirt","🎁":"gift","🍓":"berry","🥛":"milk","🎀":"bow","🌼":"flower","🎨":"palette","🛍️":"bag"};
  scene.querySelectorAll(".room-shelf i,.shop-shelf i,.shop-rack i,.garden-table i,.garden-table b,.friend-desk i,.shop-counter b").forEach(el=>{
    const type=graphicTypes[el.textContent];if(type){el.classList.add("cw-prop","cw-"+type);if(!el.hasAttribute("aria-label"))el.setAttribute("aria-label",el.textContent);}
  });
  const residents=characters.map((c,i)=>c.location?.place===place?i:-1).filter(i=>i>=0);if(enterIndex!==null&&characters[enterIndex]&&!residents.includes(enterIndex)){characters[enterIndex].location={place,district};residents.push(enterIndex);saveCharacters().catch(console.error);}
  const requestedIndex=enterIndex??focusIndex??cwSelectedWorldIndex();
  const initialIndex=residents.includes(requestedIndex)?requestedIndex:isHouse?(residents[0]??-1):-1;
  const avatar=$("world-player").cloneNode(true);
  avatar.style.removeProperty("display");avatar.style.removeProperty("visibility");
  avatar.removeAttribute("id");
  avatar.classList.remove("world-walking","room-sitting");delete avatar.dataset.cityBench;delete avatar.dataset.benchSlot;
  avatar.classList.add("room-avatar");
  avatar.querySelector("#world-player-name")?.removeAttribute("id");
  avatar.querySelector(".world-player-name")?.remove();
  avatar.dataset.characterIndex=String(initialIndex);applyWorldCharacter(characters[initialIndex]||defaults,avatar);updateEmotion(avatar);
  avatar.style.left=place==="pets"?"78%":"52%";
  if(place==="pets")avatar.style.setProperty("left","78%","important");
  avatar.style.bottom="8px";
  avatar.style.top="auto";
  if(initialIndex>=0)scene.append(avatar);
  // Direcional próprio para caminhar dentro do cômodo.
  let roomX=place==="pets"?78:52, held=null;
  let psUI=null,salonStop=null,marketUI=null,kitchenUI=null,movable=null,petMess=null,bemolStop=null,ericaStop=null,campStop=null,campTrail=null,campRoastCancel=null;scene._dining=null;scene._syncHomeFurniture=null;
  const roomActors=new Map(initialIndex<0?[]:[[initialIndex,avatar]]);let activeActor=avatar;
  const stairs=scene.querySelector(".hm-stair");
  const floorInput=stairs?bindHouseFloorInput(scene):null;
  const houseLevelOf=actor=>actor?.dataset.houseLevel==="upper"?"upper":"ground";
  const otherHouseLevel=level=>level==="upper"?"ground":"upper";
  let houseFloorButton=null;
  const houseDrags=new Map(),stairDrops=new Set();
  const stairDragHot=new Set();
  function centerHouseView(target){
    const panel=scene.closest(".place-panel");if(!panel||!target)return;
    const v=panel.getBoundingClientRect(),r=target.getBoundingClientRect();
    panel.scrollLeft+=(r.left+r.width*.5-v.left-v.width*.5)*panel.clientWidth/Math.max(1,v.width);
  }
  const houseFloorsRestored=new Set();
  function frameHouseResidents(preferred){
    const panel=scene.closest(".place-panel");
    const visible=actorsOnHouseFloor(houseLevelOf(scene)).filter(a=>a.getClientRects().length);
    if(!panel||!visible.length)return;
    const view=panel.getBoundingClientRect(),rects=visible.map(a=>a.getBoundingClientRect());
    const left=Math.min(...rects.map(r=>r.left)),right=Math.max(...rects.map(r=>r.right));
    if(right-left+16<=view.width){
      const dx=(left+right-view.left-view.right)*.5;
      panel.scrollLeft+=dx*panel.clientWidth/Math.max(1,view.width);
    }else centerHouseView(preferred?.getClientRects().length?preferred:visible[0]);
  }
  function safeHouseSpot(actor,base,others){
    const width=Math.max(1,scene.clientWidth);
    const gap=clamp((actor.offsetWidth||65)*.85/width*100,5,16);
    const low=Math.max(5,gap*.55),high=100-low;
    const center=a=>a.offsetLeft/width*100;
    const offsets=[0,-1,1,-2,2,-3,3,-4,4,-5,5];
    const candidates=offsets.map(step=>clamp(base+step*gap,low,high));
    return candidates.find(x=>others.every(o=>Math.abs(x-center(o))>=gap*.90))??candidates[0];
  }
  function restoreHouseSpacing(){
    const level=houseLevelOf(scene);
    if(!isHouse||houseFloorsRestored.has(level)||!scene.clientWidth||$("place-overlay").classList.contains("hidden"))return;
    houseFloorsRestored.add(level);
    const width=scene.clientWidth;
    const visible=actorsOnHouseFloor(level).filter(a=>a.getClientRects().length);
    const settled=visible.filter(a=>a.matches(".room-sitting,.room-sleeping"));
    // Repair old overlapping door spawns, without moving normal saved positions.
    for(const actor of visible){
      if(settled.includes(actor))continue;
      const x=actor.offsetLeft/width*100;
      const close=settled.some(a=>Math.abs(a.offsetLeft-actor.offsetLeft)<=Math.max(8,actor.offsetWidth*.24)&&Math.abs(a.offsetTop-actor.offsetTop)<=16);
      if(close||x<2||x>98){
        actor.style.setProperty("left",safeHouseSpot(actor,x,visible.filter(a=>a!==actor))+"%","important");
      }
      settled.push(actor);
    }
  }
  function focusHouseResident(index){
    const actor=roomActors.get(index);
    if(!isHouse||!actor||houseDrags.size||scene.querySelector(".cw-bathroom")||!scene.contains(actor))return false;
    activeActor=actor;$("world-character").value=String(index);
    if(houseLevelOf(scene)!==houseLevelOf(actor))displayHouseLevel(houseLevelOf(actor));
    restoreHouseSpacing();frameHouseResidents(actor);
    syncCityPets();if(onlineSession)renderOnline();
    return true;
  }
  function viewHouseFloor(level){
    if(!stairs||houseDrags.size||scene.querySelector(".cw-bathroom"))return false;
    const actor=[...roomActors.values()].find(a=>houseLevelOf(a)===level);
    if(actor)return focusHouseResident(actorIndex(actor));
    displayHouseLevel(level);centerHouseView(stairs);
    syncCityPets();if(onlineSession)renderOnline();
    return true;
  }
  function actorsOnHouseFloor(level){
    return [...roomActors.values()].filter(actor=>scene.contains(actor)&&houseLevelOf(actor)===level);
  }
  function bindHouseCameraTap(button,action){
    let press=null,lastTouch=-Infinity;
    button.addEventListener("pointerdown",e=>{
      if((e.pointerType==="touch"||e.pointerType==="pen")&&e.isPrimary&&!houseDrags.size)press={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    button.addEventListener("pointercancel",e=>{if(press?.id===e.pointerId)press=null;});
    button.addEventListener("pointerup",e=>{
      if(press?.id!==e.pointerId)return;
      const old=press;press=null;
      if(Math.hypot(e.clientX-old.x,e.clientY-old.y)>10||!hit(e.clientX,e.clientY,button.getBoundingClientRect()))return;
      lastTouch=performance.now();e.stopPropagation();action();
    });
    button.addEventListener("click",e=>{
      e.stopPropagation();
      if(performance.now()-lastTouch<700&&(e.pointerType||e.detail>0||e.sourceCapabilities?.firesTouchEvents))return;
      action();
    });
  }
  function refreshHouseFloorControls(){
    if(!stairs)return;
    const level=houseLevelOf(scene),upstairs=level==="upper";
    for(const a of roomActors.values())a.toggleAttribute("data-cw-off-floor",houseLevelOf(a)!==level);
    const label=upstairs?"Ver térreo":"Ver quarto";
    stairs.querySelector("span").textContent=label;
    stairs.setAttribute("aria-label",label);
    stairs.title="Arraste um personagem até a escada para "+(upstairs?"descer":"subir");
  }
  scene._focusHouseResident=isHouse?focusHouseResident:null;
  function displayHouseLevel(level){
    if(!stairs)return;
    const upstairs=level==="upper",next=upstairs?"upper":"ground";
    if(houseLevelOf(scene)!==next)floorInput?.floorChanged();
    scene.dataset.houseLevel=next;
    if(houseFloorButton){
      houseFloorButton.textContent=upstairs?"↓ Ver térreo":"↑ Ver quarto";
      houseFloorButton.setAttribute("aria-label",upstairs?"Ver o térreo sem mover ninguém":"Ver o quarto sem mover ninguém");
    }
    refreshHouseFloorControls();
    scene.querySelectorAll(".portable-ground").forEach(n=>n.remove());
    if(!$("place-overlay").classList.contains("hidden"))restorePortable(scene);
    scene._syncTableLamp?.();scene._syncHomeFurniture?.();petMess?.refresh();
  }
  function useHouseStairs(moving){
    if(!stairs||scene.querySelector(".cw-bathroom"))return false;
    const level=houseLevelOf(scene);
    const actors=[...new Set(moving)].filter(a=>roomActors.get(actorIndex(a))===a&&scene.contains(a)&&houseLevelOf(a)===level);
    if(!actors.length)return false;
    const upstairs=level!=="upper",target=otherHouseLevel(level),width=Math.max(1,scene.clientWidth);
    const occupied=actorsOnHouseFloor(target).map(a=>{
      const v=a.style.left,n=parseFloat(v);
      return v.endsWith("%")?n:n/width*100;
    }).filter(Number.isFinite);
    const landings=upstairs?[48,58,38,68,28]:[30,40,50,60,70];
    const gap=Math.min(14,Math.max(7,68/width*100));
    for(const actor of actors){
      const landing=landings.find(x=>occupied.every(y=>Math.abs(x-y)>=gap))??landings.find(x=>!occupied.includes(x))??landings[0];
      occupied.push(landing);actor.dataset.houseLevel=target;
      actor.classList.remove("room-sitting","room-sleeping","room-walking","cw-grabbed");
      delete actor.dataset.sofaSeat;delete actor.dataset.sofaIndex;delete actor.dataset.diningSeat;
      actor._sleepEffect?.remove();
      actor.style.setProperty("left",landing+"%","important");
      actor.style.setProperty("bottom","8px","important");
      actor.style.setProperty("transform","translateX(-50%) scale(.78)");
      if(actor===avatar)roomX=landing;
    }
    activeActor=actors.at(-1);$("world-character").value=activeActor.dataset.characterIndex;
    displayHouseLevel(target);frameHouseResidents(activeActor);
    scene._saveResidents?.();syncCityPets();if(onlineSession)renderOnline();
    return true;
  }
  function houseSofaDrop(actor,event){
    if(!stairs||houseLevelOf(actor)!==houseLevelOf(scene))return null;
    const sofas=[...scene.querySelectorAll(":scope > .room-sofa")].filter(el=>el.getClientRects().length);
    const {clientX:x,clientY:y}=event;
    const direct=sofas.find(el=>hit(x,y,el.getBoundingClientRect()));
    if(direct)return direct;
    // A grab is often on the head. In the padded stair area, also respect
    // the actor's contact with the sofa, but keep direct stair-button drops.
    if(!overHouseStairs(actor,event)||hit(x,y,stairs.getBoundingClientRect()))return null;
    const r=actor.getBoundingClientRect();
    return sofas.find(el=>hit(r.left+r.width*.5,r.bottom-Math.min(15,r.height*.2),el.getBoundingClientRect()))||null;
  }
  function overHouseStairs(actor,event){
    if(!stairs||houseLevelOf(actor)!==houseLevelOf(scene))return false;
    const button=stairs.getBoundingClientRect(),area=stairs.closest(".hm-stairway").getBoundingClientRect();
    if(!button.width||!area.width)return false;
    const zone=houseLevelOf(scene)==="upper"
      ?{left:area.left-8,right:area.right+8,top:area.top-8,bottom:area.top+area.height*.55}
      :{left:area.left-8,right:area.right+8,top:area.top+area.height*.48,bottom:area.bottom+14};
    return hit(event.clientX,event.clientY,button)||hit(event.clientX,event.clientY,zone);
  }
  function updateStairDropHint(){stairs?.classList.toggle("cw-stair-drop-target",stairDragHot.size>0||stairDrops.size>0);}
  function finishHouseDrag(actor){
    houseDrags.delete(actor);stairDragHot.delete(actor);
    if(!houseDrags.size&&stairDrops.size){
      const moving=[...stairDrops];stairDrops.clear();
      useHouseStairs(moving);
    }
    updateStairDropHint();
  }
  function houseDragHandlers(actor,handlers){
    return {
      ...handlers,
      start(event){
        if(stairs&&(houseLevelOf(actor)!==houseLevelOf(scene)||stairDrops.has(actor)))return false;
        const result=handlers.start(event);
        if(stairs&&result!==false)houseDrags.set(actor,houseLevelOf(scene));
        return result;
      },
      move(event){
        kitchenUI?.liftForDrag(actor);
        handlers.move(event);
        if(!stairs)return;
        if(overHouseStairs(actor,event)&&!houseSofaDrop(actor,event))stairDragHot.add(actor);else stairDragHot.delete(actor);
        updateStairDropHint();
      },
      end(event){
        try{
          if(houseDrags.get(actor)===houseLevelOf(scene)){
            const sofa=houseSofaDrop(actor,event);
            if(sofa){
              actor.classList.remove("cw-grabbed");clearRoomExit();
              pose(sofa,false,actor);
              return;
            }
            if(overHouseStairs(actor,event)){
              actor.classList.remove("cw-grabbed");clearRoomExit();stairDrops.add(actor);
              return;
            }
          }
          handlers.end(event);
        }finally{if(stairs)finishHouseDrag(actor);kitchenUI?.endActorDrag(actor);}
      },
      cancel(event){try{handlers.cancel?.(event);}finally{if(stairs)finishHouseDrag(actor);kitchenUI?.endActorDrag(actor);}},
    };
  }
  const salonPicker=scene.querySelector(".salon-client select");
  let salonLoading=true;
  function refreshSalonClient(){
    if(!salonPicker||salonLoading)return;
    const idx=actorIndex(activeActor);
    const available=characters.flatMap((ch,i)=>roomActors.has(i)||!ch.location?.place?
      [[i,(ch.name||"Personagem "+(i+1))+(roomActors.has(i)?"":" · na rua")]]:[]);
    const signature=JSON.stringify(available);
    if(salonPicker.dataset.options!==signature){
      salonPicker.replaceChildren(...available.map(([i,name])=>new Option(name,i)));
      salonPicker.dataset.options=signature;
    }
    const valid=roomActors.get(idx)===activeActor;
    const placeholder=salonPicker.querySelector('option[value=""]');
    if(!valid&&!placeholder){const prompt=new Option("Escolher", "",true,true);prompt.disabled=true;salonPicker.prepend(prompt);}
    else if(valid)placeholder?.remove();
    salonPicker.value=valid?String(idx):"";
    salonPicker.disabled=!available.length;
    for(const a of roomActors.values())a.classList.toggle("cw-salon-client",a===activeActor);
    if(valid){const current=$("world-character");current.value=String(idx);current.dataset.lastIndex=String(idx);}
  }
  salonPicker?.addEventListener("change",()=>{
    if(salonPicker.value==="")return;
    addActor(Number(salonPicker.value));
    refreshSalonClient();
  });
  avatar.querySelectorAll(".room-held").forEach(n=>n.remove());const hand=document.createElement("span");hand.className="room-held";avatar.append(hand);renderPortableHand(avatar);
  const feedback=t=>{$("place-feedback").textContent=t;const schoolStatus=scene.querySelector(".cw-school-message");if(schoolStatus)schoolStatus.textContent=t;const salonStatus=scene.querySelector(".salon-status,.cb-status,.bm-status");if(salonStatus)salonStatus.textContent=t;marketUI?.say(t);psUI?.say(t);};
  const exitDoor=document.createElement("div");exitDoor.className="cw-street-door";exitDoor.innerHTML=place==="park"?'<i></i><span>SAÍDA</span><b class="park-gate-leaf left"></b><b class="park-gate-leaf right"></b><em class="park-gate-bush"></em>':"<i></i><span>RUA</span>";scene.append(exitDoor);
  const roomExitMat=scene.querySelector(".ps-exit-mat,.salon-mat,.market-exit-mat,.cb-exit-mat,.bm-exit-mat,.camp-exit-mat,.er-exit-mat"),exitReadyClass=place==="erica"?"erica-exit-ready":place==="camp"?"camp-exit-ready":place==="bemol"?"bemol-exit-ready":place==="shop"?"cb-exit-ready":place==="market"?"market-exit-ready":place==="salon"?"salon-exit-ready":"ps-exit-ready";
  const roomExitHit=(actor,e)=>{
    if(!roomExitMat||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return false;
    const mat=roomExitMat.getBoundingClientRect(),door=exitDoor.getBoundingClientRect();
    if(hit(e.clientX,e.clientY,mat)||hit(e.clientX,e.clientY,door))return true;
    const avatarRect=actor.getBoundingClientRect(),x=avatarRect.left+avatarRect.width/2;
    const nearMat=e.clientX>=mat.left-8&&e.clientX<=mat.right+8&&e.clientY>=door.top;
    // In the exit lane, a horizontal drag with the finger on the head/body
    // also works; the avatar does not have to jump behind the wall.
    return nearMat&&x>=mat.left+2&&x<=mat.right+2&&e.clientY<=scene.getBoundingClientRect().bottom;
  };
  const highlightRoomExit=(actor,e)=>{if(roomExitMat)scene.classList.toggle(exitReadyClass,roomExitHit(actor,e));};
  const clearRoomExit=()=>{if(roomExitMat)scene.classList.remove(exitReadyClass);};
  const exitActor=(actor,e)=>{if(scene.dataset.houseLevel==="upper")return false;const ar=actor.getBoundingClientRect(),dr=exitDoor.getBoundingClientRect();if(roomExitMat?!roomExitHit(actor,e):!hit(e.clientX,e.clientY,dr)&&!hit(ar.left+ar.width/2,ar.bottom-12,dr))return false;const idx=Number(actor.dataset.characterIndex);if(!characters[idx])return false;
    if(place==="shop"&&readBoutiqueBag(characters[idx])?.paid===false){roomWardrobeNotice("Passe no caixa antes de sair com a sacola.");return true;}
    delete characters[idx].location;roomActors.delete(idx);actor.style.display="none";if(actor!==avatar)actor.remove();activeActor=roomActors.values().next().value||avatar;saveCharacters().catch(console.error);refreshStreetActors();closePlace();const outside=sky.querySelector('.world-player[data-character-index="'+idx+'"]');const building=buildings.find(([,p])=>p===place);const venue=privateHome?plotLayer.querySelector('[data-lot="'+place.slice(3)+'"]'):building&&document.querySelector(building[0]);if(outside&&venue){standCityActor(outside);const door=venue.querySelector(".house-door,.hm-plot-door,.shop-door,.extra-door,.cw-school-entry")||venue;const r=door.getBoundingClientRect(),b=sky.getBoundingClientRect(),road=sky.querySelector(".road").getBoundingClientRect();const doorX=clamp(r.left-b.left+r.width*.5-outside.offsetWidth/2,0,sky.clientWidth-outside.offsetWidth);const x=place==="market"?marketStreetSpawn(doorX,outside,b):place==="camp"?clamp(doorX+outside.offsetWidth+28,0,sky.clientWidth-outside.offsetWidth):place==="park"?Math.max(0,doorX-outside.offsetWidth):doorX;outside.style.transition="none";outside.style.left=x+"px";outside.style.bottom=Math.max(0,b.bottom-(road.top+road.height*.45))+"px";void outside.offsetWidth;outside.style.removeProperty("transition");if(idx===0)worldX=x;renderPortableHand(outside);$("world-character").value=String(idx);$("world-viewport").scrollLeft=Math.max(0,x-$("world-viewport").clientWidth*.5);syncCityPets();}return true;};
  if(isHouse){
    exitDoor.innerHTML=houseInteriorDoor("street","RUA");
    exitDoor.setAttribute("role","button");exitDoor.tabIndex=0;exitDoor.setAttribute("aria-label","Sair da casa para a rua");
    const leave=()=>{const r=exitDoor.getBoundingClientRect();if(!exitActor(activeActor,{clientX:r.left+r.width/2,clientY:r.top+r.height/2}))closePlace();};
    exitDoor.addEventListener("click",leave);
    exitDoor.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();leave();}});
  }
  if(place==="shop"){
    exitDoor.innerHTML=boutiqueDoor;
    scene.querySelector("[data-boutique-fitting]").onclick=()=>{
      if(roomActors.get(actorIndex(activeActor))!==activeActor||!activeActor.getClientRects().length){feedback("Traga um personagem para experimentar as roupas.");return;}
      openRoomWardrobe(activeActor,place);
    };
    const cash=scene.querySelector("[data-boutique-cash]");
    tapSceneControl(cash,()=>cwBoutiqueCheckout(activeActor,scene.querySelector(".cw-boutique-counter")||cash));
  }
  if(place==="bemol"){
    exitDoor.innerHTML=bemolExitDoor;
    bemolStop=setupBemolStore(scene,{
      products:bemolProducts,
      confirm:item=>gameConfirm("Comprar "+item.name+"? A entrega vai para a sua casa. Se já houver um item desse tipo, ele será substituído."),
      deliver:cwBemolDeliverToHome,status:feedback,
      success:item=>gameAlert(item.name+" já foi entregue em casa! Ative o pincel para mover.")
    });
  }
  if(place==="erica"){
    exitDoor.innerHTML=ericaExit;
    ericaStop=mountErica(scene,{
      confirm:gameConfirm,
      buyer:()=>{
        const actor=activeActor,index=actorIndex(actor);
        if(roomActors.get(index)!==actor||!actor.getClientRects().length)return null;
        return {accept:item=>{
          if(roomActors.get(index)!==actor||!scene.contains(actor)||!actor.getClientRects().length)return false;
          const hand=freeHand(index);
          if(hand===null)return false;
          carriedItems.set(hand,{id:"erica-"+(++itemSerial),text:"🛍️",classes:[],ericaBag:item.id});
          renderPortableHand(actor);return true;
        }};
      }
    });
  }
  if(place==="camp")exitDoor.innerHTML=campExit;
  if(place==="salon")exitDoor.innerHTML=salonDoor;
  if(place==="market")exitDoor.innerHTML=marketDoor;
  if(roomExitMat){
    exitDoor.setAttribute("role","button");exitDoor.tabIndex=0;
    exitDoor.setAttribute("aria-label",place==="erica"?"Sair da Érica Bijuterias para a rua":place==="camp"?"Sair do acampamento para a rua":place==="bemol"?"Sair da Bemol para a rua":place==="shop"?"Sair da lojinha para a rua":place==="market"?"Sair do Mercadinho para a rua":place==="salon"?"Sair do salão para a rua":"Sair do Pet Shop para a rua");
    const leave=()=>{const r=exitDoor.getBoundingClientRect();if(!exitActor(activeActor,{clientX:r.left+r.width/2,clientY:r.top+r.height/2}))closePlace();};
    exitDoor.addEventListener("click",leave);
    exitDoor.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();leave();}});
  }
  if(place==="park"){
    exitDoor.setAttribute("role","button");exitDoor.tabIndex=0;
    exitDoor.setAttribute("aria-label","Sair do parque para a rua");
    exitDoor.addEventListener("click",()=>{
      const r=exitDoor.getBoundingClientRect();
      if(!exitActor(activeActor,{clientX:r.left+r.width/2,clientY:r.top+r.height/2}))closePlace();
    });
  }
  if(place==="school"){
    exitDoor.innerHTML=schoolDoor;
    exitDoor.setAttribute("role","button");exitDoor.tabIndex=0;exitDoor.setAttribute("aria-label","Sair da escola para a rua");
    const leave=()=>{const r=exitDoor.getBoundingClientRect();if(!exitActor(activeActor,{clientX:r.left+r.width/2,clientY:r.top+r.height/2}))closePlace();};
    exitDoor.addEventListener("click",leave);
    exitDoor.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();leave();}});
    const board=scene.querySelector('[data-school-activity="board"]');
    const notes=[["ABC","✦  1 + 2 = 3  ✦","Agora é hora de brincar com letras e números!"],["2 + 2","✦  = 4  ✦","O quadro trouxe uma continha de matemática!"],["A B C","✦  A de amizade  ✦","A de amizade, B de brincadeira e C de cuidado!"]];
    let lesson=0;
    board.addEventListener("click",()=>{lesson=(lesson+1)%notes.length;const [main,sub,tip]=notes[lesson];board.querySelector("strong").textContent=main;board.querySelector("small").textContent=sub;feedback(tip);});
    scene.querySelector('[data-school-activity="books"]').addEventListener("click",()=>feedback("Hora da leitura! Imagine uma aventura entre as páginas."));
  }
  const stand=()=>{delete avatar.dataset.diningSeat;delete avatar.dataset.schoolSeat;avatar.classList.remove("room-sitting","room-sleeping");avatar.style.removeProperty("bottom");avatar.style.transform="translateX(-50%) scale(.78)";};
  const pose=(object,sleep,actor=activeActor)=>{
    stopRoomWalk();
    delete actor.dataset.diningSeat;
    if(object.matches(".hm-upper-seat"))actor.dataset.upperLounge="1";else delete actor.dataset.upperLounge;
    actor._sleepEffect?.remove();actor._sleepEffect=null;
    actor.classList.remove("room-sitting","room-sleeping");
    const b=scene.getBoundingClientRect(),r=object.getBoundingClientRect();
    const schoolSeat=object.dataset.schoolSeat;
    const schoolPin=schoolSeat?scene.querySelector('[data-school-desk="'+schoolSeat+'"] .cw-school-seat-pin')?.getBoundingClientRect():null;
    const salonPin=object.dataset.salonPin?object.getBoundingClientRect():null;
    const pin=schoolPin||salonPin;
    let seatX=pin?pin.left+pin.width/2:r.left+r.width/2;
    if(schoolPin)actor.dataset.schoolSeat=schoolSeat;else delete actor.dataset.schoolSeat;
    delete actor.dataset.sofaSeat;delete actor.dataset.sofaIndex;
    if(!sleep&&object.matches(".room-sofa")){
      const index=[...scene.querySelectorAll(".room-sofa")].indexOf(object);
      const points=[r.left+r.width*.25,r.left+r.width*.75];
      const occupied=new Set([...scene.querySelectorAll(".world-player.room-sitting")].filter(n=>n!==actor&&n.dataset.sofaIndex===String(index)).map(n=>Number(n.dataset.sofaSeat)));
      const q=actor.getBoundingClientRect(),x=q.left+q.width/2;
      const free=[0,1].filter(n=>!occupied.has(n)).sort((a,d)=>Math.abs(points[a]-x)-Math.abs(points[d]-x));
      if(!free.length){feedback("Os dois lugares do sofá estão ocupados!");return;}
      actor.dataset.sofaIndex=String(index);actor.dataset.sofaSeat=String(free[0]);seatX=points[free[0]];
    }
    const center=clamp((seatX-b.left)/b.width*100,8,92);
    actor.style.setProperty("left",center+"%","important");
    actor.style.setProperty("bottom",Math.max(5,b.bottom-r.bottom+r.height*.2)+"px","important");
    actor.classList.add(sleep?"room-sleeping":"room-sitting");
    actor.style.transform=sleep?"translateX(-50%) scale(.65) rotate(-90deg)":"translateX(-50%) scale(.78)";
    if(!sleep){
      // Place the hips on the front edge of the cushion, not at the floor.
      const cushion=object.matches(".room-sofa")?object.querySelector("i"):null;
      const seatY=pin?pin.top:cushion?cushion.getBoundingClientRect().bottom:r.top+r.height*(object.matches(".camp-log")?.48:.60);
      const canvas=actor.querySelector(".cw-modular-canvas");
      let hipY;
      if(canvas&&actor.classList.contains("cw-modular")){
        const q=canvas.getBoundingClientRect();
        hipY=q.top+q.height*(430+48)/640;
      }else{
        const torso=actor.querySelector(".player-body")?.getBoundingClientRect();
        hipY=torso?torso.bottom:actor.getBoundingClientRect().top+actor.getBoundingClientRect().height*.72;
      }
      const bottom=scene.clientHeight-actor.offsetTop-actor.offsetHeight+hipY-seatY;
      actor.style.setProperty("bottom",bottom+"px","important");
      if(pin){
        const q=(canvas||actor).getBoundingClientRect(),sx=b.width/Math.max(1,scene.clientWidth);
        const left=actor.offsetLeft+(seatX-q.left-q.width/2)/Math.max(.01,sx);
        actor.style.setProperty("left",(left/Math.max(1,scene.clientWidth)*100)+"%","important");
      }
    }
    if(!sleep&&object.matches(".room-sofa"))cwAlignSofa(actor,object,Number(actor.dataset.sofaSeat),scene);
    if(sleep){
      // Align the rendered head with the pillow, including responsive scaling.
      const pillow=object.querySelector(".bed-pillow")?.getBoundingClientRect();
      const face=actor.querySelector(".player-face");
      const canvas=actor.querySelector(".cw-modular-canvas");
      let hx,hy;
      if(canvas&&actor.classList.contains("cw-modular")){
        const q=canvas.getBoundingClientRect();
        hx=q.left+q.width*177/640;
        hy=q.top+q.height*.5;
      }else if(face){const q=face.getBoundingClientRect();hx=q.left+q.width/2;hy=q.top+q.height/2;}
      else{const q=actor.getBoundingClientRect();hx=q.left+q.width*.25;hy=q.top+q.height/2;}
      const targetX=pillow?pillow.left+pillow.width/2:r.left+r.width*.2;
      const targetY=pillow?pillow.top+pillow.height/2:r.top+r.height*.45;
      const left=actor.offsetLeft+targetX-hx;
      const bottom=scene.clientHeight-actor.offsetTop-actor.offsetHeight-(targetY-hy);
      actor.style.setProperty("left",left/Math.max(1,scene.clientWidth)*100+"%","important");
      actor.style.setProperty("bottom",bottom+"px","important");
    }
    if(sleep){
      const z=document.createElement("span");z.className="cw-sleep-zzz";z.setAttribute("aria-hidden","true");z.innerHTML="<i>Z</i><i>z</i><i>z</i>";scene.append(z);actor._sleepEffect=z;
      const tick=()=>{
        if(!z.isConnected||!actor.isConnected||!actor.classList.contains("room-sleeping")){z.remove();return;}
        z.hidden=!actor.getClientRects().length;
        if(z.hidden){requestAnimationFrame(tick);return;}
        const b=scene.getBoundingClientRect(),q=actor.querySelector(".cw-modular-canvas")?.getBoundingClientRect()||actor.getBoundingClientRect();
        z.style.left=(q.left+q.width*.27-b.left)+"px";z.style.top=Math.max(0,q.top+q.height*.25-b.top-22)+"px";requestAnimationFrame(tick);
      };tick();
    }
    if(actor===avatar)roomX=actor.offsetLeft/Math.max(1,scene.clientWidth)*100;
  };
  const campSpots=place==="camp"?[...scene.querySelectorAll("[data-camp-spot]")]:[];
  const campSay=text=>{const status=scene.querySelector(".camp-status");if(status)status.textContent=text;campTrail?.message(text);};
  const campUse=(button,actor=activeActor,toggle=true)=>{
    if(!actor||roomActors.get(actorIndex(actor))!==actor||!actor.getClientRects().length){campSay("Escolha um personagem para acampar.");return false;}
    const spot=button.dataset.campSpot,sleep=spot.startsWith("tent");
    if(toggle&&actor.dataset.campSpot===spot&&actor.matches(".room-sitting,.room-sleeping")){
      actor.classList.remove("room-sitting","room-sleeping");delete actor.dataset.campSpot;
      actor._sleepEffect?.remove();actor.style.transform="translateX(-50%) scale(.78)";
      actor.style.setProperty("bottom","8px","important");
      campSay(sleep?"Hora de acordar!":"Hora de esticar as pernas!");return true;
    }
    const taken=[...scene.querySelectorAll(".room-avatar")].some(other=>{
      if(other===actor||!other.matches(sleep?".room-sleeping":".room-sitting"))return false;
      if(other.dataset.campSpot===spot)return true;
      if(!other.matches(".cw-online-actor"))return false;
      const r=button.getBoundingClientRect(),a=other.getBoundingClientRect();
      return Math.abs((a.left+a.right-r.left-r.right)/2)<r.width*.24;
    });
    if(taken){campSay(sleep?"Esta barraca já está ocupada.":"Este tronco já está ocupado.");return true;}
    campRoastCancel?.();campTrail?.clear(actor);activeActor=actor;actor.dataset.campSpot=spot;pose(button,sleep,actor);campTrail?.refresh();
    campSay(sleep?"Boa soneca! Toque ou arraste o personagem para sair.":"Um cantinho para conversar perto da fogueira.");
    return true;
  };
  const campWakeTap=actor=>{
    if(place!=="camp"||!actor.classList.contains("room-sleeping"))return false;
    const tent=campSpots.find(n=>n.dataset.campSpot===actor.dataset.campSpot);
    return !!tent&&campUse(tent,actor);
  };
  campSpots.forEach(button=>tapSceneControl(button,()=>campUse(button)));
  const dropCampSpot=(actor,e)=>{
    const spot=campSpots.find(button=>hit(e.clientX,e.clientY,button.getBoundingClientRect()));
    return spot?campUse(spot,actor,false):campTrail?.drop(actor,e)||false;
  };
  $("place-overlay").querySelector(":scope > .cw-camp-route")?.remove();
  if(place==="camp"||place==="park"){
    const route=document.createElement("button");route.type="button";route.className="cw-camp-route";
    const destination=place==="camp"?"park":"camp";
    route.textContent=place==="camp"?"‹ Parque":"Acampamento ›";
    route.addEventListener("click",()=>{
      if(scene.dataset.place!==place||$("place-overlay").classList.contains("hidden"))return;
      const idx=roomActors.get(actorIndex(activeActor))===activeActor?actorIndex(activeActor):null;
      closePlace();openPlace(destination,idx,idx);
    });
    $("place-overlay").append(route);
  }
  if(place==="camp"){
    const fire=scene.querySelector("[data-camp-fire]"),treat=scene.querySelector("[data-camp-treat]");
    let timer=0,stopVisual=null;
    const cancelRoast=()=>{
      clearTimeout(timer);timer=0;stopVisual?.();stopVisual=null;treat.disabled=false;
    };
    campRoastCancel=cancelRoast;
    campTrail=setupCampTrail(scene,{
      overlay:$("place-overlay"),tap:tapSceneControl,
      getActor:()=>roomActors.get(actorIndex(activeActor))===activeActor?activeActor:null,
      selectActor:actor=>{activeActor=actor;$("world-character").value=actor.dataset.characterIndex;},say:campSay,stopRoast:cancelRoast
    });
    tapSceneControl(fire,()=>{
      const burning=!scene.classList.contains("camp-burning");
      scene.classList.toggle("camp-burning",burning);
      fire.setAttribute("aria-pressed",String(burning));
      fire.setAttribute("aria-label",burning?"Apagar a fogueira":"Acender a fogueira");
      fire.querySelector("span").textContent=burning?"Apagar":"Acender";
      treat.hidden=!burning;
      if(!burning)cancelRoast();
      campSay(burning?"Fogueira acesa! Que tal assar um marshmallow?":"Fogueira apagada. Aproveite o acampamento!");
    });
    tapSceneControl(treat,()=>{
      if(timer||!scene.classList.contains("camp-burning"))return;
      const actor=activeActor,idx=actorIndex(actor);
      if(roomActors.get(idx)!==actor||!actor.getClientRects().length){campSay("Traga um personagem para a fogueira.");return;}
      const hand=freeHand(idx);
      if(hand===null){campSay("Libere uma mão para segurar o marshmallow.");return;}
      const side=hand===idx?"right":"left";
      campTrail.stand(actor);
      const b=scene.getBoundingClientRect(),f=fire.getBoundingClientRect(),r=actor.getBoundingClientRect();
      const radius=Math.max(8,r.width*.32);
      const x=side==="right"?f.left-radius:f.right+radius;
      actor.style.setProperty("left",(clamp((x-b.left)/b.width,.06,.94)*100)+"%","important");
      actor.style.setProperty("bottom",(clamp((b.bottom-f.bottom+f.height*.11)/b.height,.05,.24)*100)+"%","important");
      actor.dataset.facing=side;
      if(actor===avatar)roomX=actor.offsetLeft/Math.max(1,scene.clientWidth)*100;
      treat.disabled=true;stopVisual=startCampRoast(scene,actor,fire,side);
      campSay("Assando o marshmallow na fogueira…");
      timer=setTimeout(()=>{cancelRoast();campSay("Prontinho! Marshmallow douradinho.");},2600);
    });
    campStop=()=>{cancelRoast();campTrail?.dispose();scene.classList.remove("camp-burning");};
  }
  scene.querySelectorAll("[data-preview]").forEach(el=>el.innerHTML=petArt(el.dataset.preview));
  const parkMotions=new Map(),parkRiders=new Map();
  let parkFrame=0;
  const alignParkHip=(actor,x,y,centerSwing=false)=>{
    const b=scene.getBoundingClientRect();
    const canvas=actor.querySelector(".cw-modular-canvas");
    if(centerSwing){
      // Follow the rendered torso, not the box used to position the avatar.
      const body=actor.classList.contains("cw-modular")&&canvas?canvas:actor.querySelector(".player-body")||actor;
      const r=body.getBoundingClientRect(),sx=b.width/Math.max(1,scene.clientWidth);
      if(sx>0&&r.width){
        const left=actor.offsetLeft+(x-r.left-r.width/2)/sx;
        actor.style.setProperty("left",left+"px","important");
      }
    }else{
      actor.style.setProperty("left",((x-b.left)/b.width*100)+"%","important");
    }
    const q=canvas?.getBoundingClientRect()||actor.getBoundingClientRect();
    const hip=q.top+q.height*.747;
    actor.style.setProperty("bottom",(scene.clientHeight-actor.offsetTop-actor.offsetHeight+hip-y)+"px","important");
  };
  const parkTick=now=>{
    parkFrame=0;if(!scene.isConnected||scene.dataset.place!=="park"||$("place-overlay").classList.contains("hidden")){parkRiders.clear();return;}
    const swing=scene.querySelector(".park-swing-rig"),beam=scene.querySelector(".park-seesaw-beam");
    const entries=[...parkRiders.entries()].filter(([a])=>a.isConnected);for(const a of scene.querySelectorAll(".cw-online-actor[data-remote-ride]")){const action=a.dataset.remoteRide;if(action!=="swing"&&action!=="seesaw"&&action!=="trampoline")continue;const button=scene.querySelector(action==="trampoline"?'[data-exp="trampoline"]':action==="swing"?'[data-exp="swing"]':'[data-exp="seesaw"][data-side="'+(a.dataset.remoteSide==="1"?"1":"0")+'"]');if(button)entries.push([a,{button,action}]);}
    const swingOn=entries.some(([,v])=>v.action==="swing"),seeOn=entries.some(([,v])=>v.action==="seesaw");
    if(swing){const angle=swingOn?Math.sin(Date.now()/360)*13:0;const length=swing.clientHeight*.90;swing.style.setProperty("--park-swing-angle",angle+"deg");swing.style.setProperty("--park-swing-offset",(-Math.sin(angle*Math.PI/180)*length)+"px");}
    if(beam)beam.style.transform="rotate("+(seeOn?Math.sin(Date.now()/420)*13:0)+"deg)";
    for(const [actor,v] of entries){const q=v.button.getBoundingClientRect();alignParkHip(actor,q.left+q.width/2,q.top+q.height*.32-(v.action==="trampoline"?Math.abs(Math.sin(Date.now()/240))*scene.clientHeight*.23:0),v.action==="swing");if(v.action==="trampoline")actor.classList.remove("room-sitting");}
    if(entries.length||onlineSession)parkFrame=requestAnimationFrame(parkTick);
  };
  const stopParkMotion=actor=>{parkMotions.get(actor)?.cancel();parkMotions.delete(actor);parkRiders.delete(actor);delete actor.dataset.seesaw;delete actor.dataset.parkRide;};
  const playParkMotion=(actor,frames,options)=>{const motion=actor.animate?.(frames,options);if(motion)parkMotions.set(actor,motion);return motion;};
  if(place==="park")parkFrame=requestAnimationFrame(parkTick);
  const mountParkRide=(actor,button,action)=>{parkRiders.set(actor,{button,action});if(!parkFrame)parkFrame=requestAnimationFrame(parkTick);};
  const useExpansion=(button,actor=activeActor)=>{
    const action=button.dataset.exp;
    if(["swing","slide","seesaw","sand","trampoline"].includes(action)){
      stopParkMotion(actor);activeActor=actor;$("world-character").value=actor.dataset.characterIndex||"0";
      const seat=(target)=>{pose(target,false,actor);actor.dataset.parkRide=action;};
      if(action==="trampoline"){seat(button);actor.classList.remove("room-sitting");mountParkRide(actor,button,action);feedback("Vamos pular!");}
      if(action==="swing"){if([...roomActors.values()].some(a=>a!==actor&&a.dataset.parkRide==="swing")){feedback("Balanço ocupado!");return;}seat(button);mountParkRide(actor,button,action);feedback("Vamos balançar!");}
      if(action==="slide"){const r=button.parentElement.getBoundingClientRect(),b=scene.getBoundingClientRect();seat(button);alignParkHip(actor,r.left+r.width*.20,r.top+r.height*.15);const dx=r.width*.70,dy=r.height*.77;const motion=playParkMotion(actor,[{translate:"0 0"},{translate:dx+"px "+dy+"px"}],{duration:1050,easing:"ease-in"});motion?.finished.then(()=>{if(!actor.isConnected||parkMotions.get(actor)!==motion)return;stopParkMotion(actor);actor.classList.remove("room-sitting");actor.style.setProperty("left",clamp((r.left+r.width*.90-b.left)/b.width*100,8,92)+"%","important");actor.style.setProperty("bottom",Math.max(5,b.bottom-r.bottom-15)+"px","important");}).catch(()=>{});feedback("Uhuu!");}
      if(action==="seesaw"){const side=button.dataset.side,riders=[...roomActors.values()];if(riders.some(a=>a!==actor&&a.dataset.seesaw===side)){feedback("Lugar ocupado!");return;}seat(button);actor.dataset.seesaw=side;mountParkRide(actor,button,action);feedback("Vamos brincar na gangorra!");}
      if(action==="sand"){seat(button);const castle=document.createElement("span");castle.textContent="🏰";castle.style.cssText="position:absolute;left:45%;top:25%;font-size:clamp(18px,5vh,36px);pointer-events:none";button.querySelector("span")?.remove();button.append(castle);playParkMotion(actor,[{rotate:"0deg"},{rotate:"-5deg"},{rotate:"5deg"},{rotate:"0deg"}],{duration:700,iterations:2});feedback("Castelinho de areia!");}
      return;
    }

  };
  scene.querySelectorAll("[data-exp]").forEach(button=>button.addEventListener("click",()=>useExpansion(button)));
  const dropParkRide=(actor,e)=>{if(place!=="park")return false;const targets=[...scene.querySelectorAll("[data-exp]")];let target=targets.find(o=>hit(e.clientX,e.clientY,o.getBoundingClientRect()));if(!target){const ride=[...scene.querySelectorAll(".cw-exp-swing,.cw-exp-slide,.cw-exp-seesaw,.cw-park-trampoline")].find(o=>hit(e.clientX,e.clientY,o.getBoundingClientRect()));if(ride){const buttons=[...ride.querySelectorAll("[data-exp]")];target=buttons.sort((a,b)=>Math.abs(a.getBoundingClientRect().left+a.offsetWidth/2-e.clientX)-Math.abs(b.getBoundingClientRect().left+b.offsetWidth/2-e.clientX))[0];}}if(!target)return false;useExpansion(target,actor);return true;};
  function useSchoolDesk(button,actor=activeActor,toggle=false){
    if(!actor||!roomActors.has(actorIndex(actor))||!actor.getClientRects().length){feedback("Traga um personagem para a sala antes de sentar.");return;}
    const key=button.dataset.schoolSeat;
    if(toggle&&actor.classList.contains("room-sitting")&&actor.dataset.schoolSeat===key){
      actor.classList.remove("room-sitting");delete actor.dataset.schoolSeat;
      actor.style.setProperty("bottom","8px","important");feedback("Você se levantou da carteira.");return;
    }
    const occupied=[...scene.querySelectorAll(".world-player.room-sitting")].some(other=>{
      if(other===actor)return false;
      if(other.dataset.schoolSeat===key)return true;
      if(!other.classList.contains("cw-online-actor"))return false;
      const r=other.getBoundingClientRect(),d=button.getBoundingClientRect();
      return Math.abs(r.left+r.width/2-(d.left+d.width/2))<d.width*.26;
    });
    if(occupied){feedback("Esta carteira está ocupada.");return;}
    activeActor=actor;pose(button,false,actor);feedback("Você se sentou na carteira!");
  }
  function dropSchoolDesk(actor,e){
    if(place!=="school")return false;
    const desk=[...scene.querySelectorAll("[data-school-desk]")].find(el=>hit(e.clientX,e.clientY,el.getBoundingClientRect()));
    if(!desk)return false;
    const button=scene.querySelector('[data-school-seat="'+desk.dataset.schoolDesk+'"]');
    if(!button)return false;
    useSchoolDesk(button,actor);return true;
  }
  scene.querySelectorAll("[data-school-seat]").forEach(button=>button.addEventListener("click",()=>useSchoolDesk(button,activeActor,true)));
  const salonStation=(action,actor=activeActor)=>{
    const idx=actorIndex(actor),ch=characters[idx];
    if(!ch||roomActors.get(idx)!==actor||!actor.getClientRects().length){feedback("Traga um personagem para o salão primeiro.");return;}
    closeEmotionMenu();activeActor=actor;refreshSalonClient();
    const station=action==="dry"||action==="look"?"style":action;
    const pin=scene.querySelector('[data-salon-pin="'+station+'"]');
    const center=pin.getBoundingClientRect().left;
    const occupied=[...scene.querySelectorAll(".room-avatar.room-sitting")].some(other=>{
      if(other===actor)return false;
      if(other.dataset.salonSeat===station)return true;
      if(!other.classList.contains("cw-online-actor"))return false;
      const r=(other.querySelector(".cw-modular-canvas")||other).getBoundingClientRect();
      return Math.abs(center-r.left-r.width/2)<scene.clientWidth*.035;
    });
    if(occupied&&action!=="look"){feedback("Este assento já está ocupado.");return;}
    salonStop?.();
    if(action==="bench"&&actor.dataset.salonSeat==="bench"){
      delete actor.dataset.salonSeat;actor.classList.remove("room-sitting");actor.style.setProperty("bottom","8px","important");feedback("Você se levantou.");return;
    }
    if(!occupied){pose(pin,false,actor);actor.dataset.salonSeat=station;}
    if(action==="bench")feedback("Um cantinho macio para descansar!");
    if(action==="wash"||action==="dry"){
      salonStop=salonEffect(scene,actor,action);
      feedback(action==="wash"?"Shampoo, espuma e água morna!":"Um ventinho para secar o cabelo!");
    }
    if(action==="look")openSalonLook(actor,idx,()=>{
      salonStop?.();salonStop=salonEffect(scene,actor,"shine");feedback("Novo visual salvo! ♡");
    });
  };
  function dropSalonStation(actor,e){
    if(place!=="salon")return false;
    const targets=[["bench",".salon-bench"],["wash",".salon-wash"],["look",".salon-style"]];
    const chosen=targets.find(([,sel])=>hit(e.clientX,e.clientY,scene.querySelector(sel).getBoundingClientRect()));
    if(!chosen)return false;
    salonStation(chosen[0],actor);return true;
  }
  scene.querySelectorAll("[data-salon]").forEach(button=>tapSceneControl(button,()=>salonStation(button.dataset.salon)));
  const drop=()=>{const r=activeActor.getBoundingClientRect();dropPortable(activeActor,scene,r.right,r.bottom-12);};
  const pick=object=>takePortable(object,activeActor,place);
  const extraReleases=[];
  let homeNavigation=null;
  const panPanel=scene.closest(".place-panel");
  const releasePan=isHouse||place==="park"||place==="camp"?bindScenePan(panPanel,{
    context:()=>scene.querySelector(".cw-bathroom")||scene.dataset.houseLevel||scene,
    canStart:e=>{
      if(!scene.contains(e.target)||e.target.closest(panObjectSelector))return false;
      const bath=scene.querySelector(".cw-bathroom");
      if(bath){
        if(!bath.contains(e.target))return false;
        const actor=bath.querySelector(".world-player[data-character-index]");
        return !actor||e.target.closest(".cw-bath-actions,.cw-bath-exit")||!hit(e.clientX,e.clientY,actor.getBoundingClientRect());
      }
      return !decorating||!isHouse||!e.target.closest("[data-message],[data-home-furniture],.luna-table-lamp,.cw-trash-bin");
    }
  }):null;
  $("place-overlay").querySelector(":scope > .cw-home-navigation")?.remove();
  if(isHouse){
    const panel=scene.closest(".place-panel");
    homeNavigation=document.createElement("nav");homeNavigation.className="cw-home-navigation";
    homeNavigation.toggleAttribute("data-floor-camera",!!stairs);
    homeNavigation.setAttribute("aria-label","Mover a câmera dentro da casa");
    for(const [label,accessible,where] of [["‹ Quarto","Ver o quarto",0],["Cozinha ›","Ver a cozinha",1]]){
      const b=document.createElement("button");b.type="button";b.textContent=label;b.setAttribute("aria-label",accessible);
      if(stairs&&!where){
        houseFloorButton=b;
        bindHouseCameraTap(b,()=>viewHouseFloor(otherHouseLevel(houseLevelOf(scene))));
      }else b.onclick=()=>{
        if(stairs&&houseLevelOf(scene)==="upper"&&!viewHouseFloor("ground"))return;
        panel.scrollTo({left:where?panel.scrollWidth-panel.clientWidth:0,behavior:"instant"});
      };
      homeNavigation.append(b);
    }
    $("place-overlay").append(homeNavigation);
  }
  const roomRoster=document.createElement("div");roomRoster.className="room-roster";
  const addActor=(index,restoring=false,landing=null)=>{
    if(!characters[index])return;
    if(characters[index]?.location?.place&&characters[index].location.place!==place){feedback("Este personagem está em outro local.");return;}
    if(roomActors.has(index)){if(focusHouseResident(index))return;activeActor=roomActors.get(index);$("world-character").value=String(index);refreshSalonClient();marketUI?.refresh();feedback("Personagem selecionado!");return;}
    if(!restoring&&!characters[index].location?.place)characters[index].location={place,district};
    const actor=avatar.cloneNode(true);actor.style.display="";actor.classList.remove("room-sitting","room-sleeping","cw-grabbed","room-walking");delete actor.dataset.schoolSeat;delete actor.dataset.salonSeat;delete actor.dataset.houseLevel;delete actor.dataset.cwOffFloor;delete actor.dataset.diningSeat;actor.querySelector(".room-held")?.remove();
    actor.dataset.characterIndex=String(index);applyWorldCharacter(characters[index]||defaults,actor);updateEmotion(actor);
    actor.style.setProperty("left",(15+(Math.max(0,roomActors.size-1)*18)%72)+"%","important");actor.style.setProperty("bottom","5px","important");actor.style.transform="translateX(-50%) scale(.78)";
    const label=document.createElement("span");label.className="room-character-label";label.textContent=characters[index]?.name||"Personagem";actor.append(label);
    scene.append(actor);roomActors.set(index,actor);if(stairs)actor.dataset.houseLevel="ground";if(landing!==null)actor.style.setProperty("left",landing+"%","important");if(!restoring){activeActor=actor;$("world-character").value=String(index);if(stairs)focusHouseResident(index);refreshSalonClient();}renderPortableHand(actor);if(place==="market")cwConfineMarketActor(actor,scene);if(place==="shop"||place==="bemol")cwConfineBoutiqueActor(actor,scene);marketUI?.refresh();
    let gx=0,gy=0;
    extraReleases.push(dragPointer(actor,houseDragHandlers(actor,{
      start:e=>{stopParkMotion(actor);activeActor=actor;refreshHouseFloorControls();$("world-character").value=String(index);campTrail?.refresh();refreshSalonClient();psUI?.refresh();marketUI?.refresh();const r=actor.getBoundingClientRect();gx=e.clientX-r.left;gy=e.clientY-r.top;actor.classList.add("cw-grabbed");},
      move:e=>{stopParkMotion(actor);if(campTrail){campRoastCancel?.();if(actor.dataset.campTerrain||actor.classList.contains("camp-trail-walking"))campTrail.clear(actor);}delete actor.dataset.campSpot;if(actor.dataset.salonSeat){delete actor.dataset.salonSeat;salonStop?.();}if(actor.matches(".room-sitting,.room-sleeping")){delete actor.dataset.diningSeat;actor.classList.remove("room-sitting","room-sleeping");delete actor.dataset.seesaw;delete actor.dataset.schoolSeat;actor.style.transform="translateX(-50%) scale(.78)";}dragActorTo(actor,scene,e.clientX-gx,e.clientY-gy,true);highlightRoomExit(actor,e);},
      end:e=>{actor.classList.remove("cw-grabbed");clearRoomExit();const door=scene.querySelector(".cw-bath-door");const ar=actor.getBoundingClientRect();if(door&&(hit(e.clientX,e.clientY,door.getBoundingClientRect())||hit(ar.left+ar.width/2,ar.bottom-12,door.getBoundingClientRect()))){activeActor=actor;psUI?.refresh();door.click();return;}if(kitchenUI?.seatDrop(e,actor)||exitActor(actor,e)||dropParkRide(actor,e)||dropCampSpot(actor,e)||dropSchoolDesk(actor,e)||dropSalonStation(actor,e))return;const target=[...scene.querySelectorAll(".room-bed,.room-sofa,.garden-chair")].find(o=>hit(e.clientX,e.clientY,o.getBoundingClientRect()));if(target)pose(target,target.matches(".room-bed"),actor);},
      onTap:()=>campWakeTap(actor),
      cancel:()=>{actor.classList.remove("cw-grabbed");clearRoomExit();}
    })));
    if(!restoring){
      scene._saveResidents?.();
      refreshStreetActors();syncCityPets();if(onlineSession)renderOnline();
      feedback((characters[index]?.name||"Personagem")+" entrou no ambiente!");
    }
  };
  scene._bringHouseActor=isHouse&&!visiting?index=>{
    if($("place-overlay").classList.contains("hidden")||scene.querySelector(".cw-bathroom")||houseDrags.size||!characters[index]||characters[index].location?.place)return;
    const width=Math.max(1,scene.clientWidth);
    const ground=actorsOnHouseFloor("ground");
    const positions=ground.map(a=>a.offsetLeft/width*100);
    const base=positions[0]??15;
    const gap=clamp((ground[0]?.offsetWidth||65)/width*110,8,19);
    const candidates=[0,1,-1,2,-2,3,-3,4,-4].map(i=>base+i*gap).filter(x=>x>=8&&x<=92);
    const landing=candidates.find(x=>positions.every(y=>Math.abs(x-y)>=gap*.95))??candidates.at(-1)??15;
    addActor(index,false,landing);
    frameHouseResidents(roomActors.get(index));
  }:null;
  characters.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.textContent=(residents.includes(i)?"✓ ":"＋ ")+(c.name||"Personagem "+(i+1));b.addEventListener("click",()=>{addActor(i);if(roomActors.has(i))b.textContent="✓ "+(c.name||"Personagem "+(i+1));});roomRoster.append(b);});
  const roomControls=document.createElement("div");
  roomControls.className="room-walk-controls";
  roomControls.innerHTML='<span>ANDAR</span><button type="button" aria-label="Andar para a esquerda">◀</button><button type="button" aria-label="Andar para a direita">▶</button>';
  roomControls.innerHTML="";
  const dropButton=document.createElement("button");dropButton.type="button";dropButton.className="room-drop";dropButton.textContent="SOLTAR";dropButton.addEventListener("click",drop);const wardrobeButton=document.createElement('button');wardrobeButton.type='button';wardrobeButton.textContent=place==='shop'?'🛍️ Roupas':'👗 Guarda-roupa';wardrobeButton.className='room-drop';wardrobeButton.style.cssText='width:auto;padding:0 10px;white-space:nowrap';wardrobeButton.onclick=()=>openRoomWardrobe(activeActor,place);roomControls.append(dropButton,wardrobeButton,roomRoster);dropButton.hidden=true;wardrobeButton.hidden=true;
  let roomWalkVisual=null;
  const moveRoom=(direction,distance=2.8)=>{
    if(campTrail&&!avatar.classList.contains("room-walking")){
      campRoastCancel?.();campTrail.clear(avatar);
      roomX=avatar.offsetLeft/Math.max(1,scene.clientWidth)*100;
    }
    if(avatar.classList.contains("room-sitting")||avatar.classList.contains("room-sleeping"))stand();
    roomX=Math.max(8,Math.min(92,roomX+direction*distance));
    avatar.style.setProperty("left",roomX+"%","important");
    avatar.style.transform="translateX(-50%) scale(.78) scaleX("+ (direction<0?-1:1) +")";
    avatar.classList.add("room-walking");clearTimeout(roomWalkVisual);roomWalkVisual=setTimeout(()=>avatar.classList.remove("room-walking"),180);
  };
  let roomMoveTimer=null;
  const stopRoomWalk=()=>{
    if(roomMoveTimer){cancelAnimationFrame(roomMoveTimer);roomMoveTimer=null;}
    clearTimeout(roomWalkVisual);avatar.classList.remove("room-walking");
  };
  const startRoomWalk=direction=>{
    stopRoomWalk();moveRoom(direction);
    let last=null;
    const frame=now=>{if(last!==null)moveRoom(direction,Math.min(32,now-last)*.045);last=now;roomMoveTimer=requestAnimationFrame(frame);};
    roomMoveTimer=requestAnimationFrame(frame);
  };
  let grabX=0,grabY=0;
  if(stairs){
    // This control moves only the view. The floor input guard blocks stale clicks on furniture.
    bindHouseCameraTap(stairs,()=>viewHouseFloor(otherHouseLevel(houseLevelOf(scene))));
    const seat=scene.querySelector(".hm-upper-seat");
    tapSceneControl(seat,()=>{if(!decorating&&activeActor?.dataset.houseLevel==="upper"&&activeActor.getClientRects().length)pose(seat,false,activeActor);});
  }
  const releaseAvatar=dragPointer(avatar,houseDragHandlers(avatar,{
    start:e=>{stopParkMotion(avatar);activeActor=avatar;refreshHouseFloorControls();campTrail?.refresh();refreshSalonClient();psUI?.refresh();marketUI?.refresh();$("world-character").value=avatar.dataset.characterIndex||"0";stopRoomWalk();const r=avatar.getBoundingClientRect();grabX=e.clientX-r.left;grabY=e.clientY-r.top;avatar.classList.add("cw-grabbed");},
    move:e=>{stopParkMotion(avatar);if(campTrail){campRoastCancel?.();if(avatar.dataset.campTerrain||avatar.classList.contains("camp-trail-walking"))campTrail.clear(avatar);}delete avatar.dataset.campSpot;if(avatar.dataset.salonSeat){delete avatar.dataset.salonSeat;salonStop?.();}if(avatar.matches(".room-sitting,.room-sleeping")){delete avatar.dataset.diningSeat;avatar.classList.remove("room-sitting","room-sleeping");delete avatar.dataset.seesaw;delete avatar.dataset.schoolSeat;avatar.style.transform="translateX(-50%) scale(.78)";}roomX=dragActorTo(avatar,scene,e.clientX-grabX,e.clientY-grabY,true)/Math.max(1,scene.clientWidth)*100;highlightRoomExit(avatar,e);},
    end:e=>{avatar.classList.remove("cw-grabbed");clearRoomExit();if(kitchenUI?.seatDrop(e,avatar)||exitActor(avatar,e)||dropParkRide(avatar,e)||dropCampSpot(avatar,e)||dropSchoolDesk(avatar,e)||dropSalonStation(avatar,e))return;const b=avatar.getBoundingClientRect();const target=[...scene.querySelectorAll(".room-bed,.room-sofa,.garden-chair")].find(o=>{const r=o.getBoundingClientRect();return hit(b.left+b.width/2,b.bottom-15,r)||hit(e.clientX,e.clientY,r);});if(target)pose(target,target.matches(".room-bed"));},
    onTap:()=>campWakeTap(avatar),
    cancel:()=>{avatar.classList.remove("cw-grabbed");clearRoomExit();}
  }));
  const roomReleases=[];
  const releaseRoom=e=>roomReleases.forEach(fn=>fn(e));
  const roomKey=event=>{
    if($("place-overlay").classList.contains("hidden")||scene.querySelector(".cw-bathroom")||!roomActors.has(initialIndex)||(stairs&&houseLevelOf(avatar)!==houseLevelOf(scene)))return;
    if(["ArrowLeft","a","A"].includes(event.key)){event.preventDefault();moveRoom(-1);}
    if(["ArrowRight","d","D"].includes(event.key)){event.preventDefault();moveRoom(1);}
  };
  window.addEventListener("pointerup",releaseRoom);
  window.addEventListener("pointercancel",releaseRoom);
  window.addEventListener("keydown",roomKey);
  function alignRoomSeats(){
    if(!["salon","school","camp"].includes(place)||$("place-overlay").classList.contains("hidden")||scene.dataset.place!==place)return;
    for(const actor of roomActors.values()){
      if(place==="camp"){const spot=campSpots.find(n=>n.dataset.campSpot===actor.dataset.campSpot);if(spot&&actor.matches(".room-sitting,.room-sleeping"))pose(spot,actor.classList.contains("room-sleeping"),actor);continue;}
      if(place==="salon"){const pin=scene.querySelector('[data-salon-pin="'+actor.dataset.salonSeat+'"]');if(pin&&actor.classList.contains("room-sitting"))pose(pin,false,actor);continue;}
      if(!actor.classList.contains("room-sitting")||!actor.dataset.schoolSeat)continue;
      const seat=[...scene.querySelectorAll("[data-school-seat]")].find(el=>el.dataset.schoolSeat===actor.dataset.schoolSeat);
      if(seat)pose(seat,false,actor);
    }
  }
  const seatResize=["salon","school","camp"].includes(place)?new ResizeObserver(alignRoomSeats):null;
  seatResize?.observe(scene);
  const disposeRoom=()=>{
    stairDrops.clear();houseDrags.clear();stairDragHot.clear();
    floorInput?.dispose();
    scene._focusHouseResident=null;
    scene._bringHouseActor=null;
    releasePan?.();
    seatResize?.disconnect();
    extraReleases.forEach(fn=>fn());releaseAvatar();releaseRoom({});stopRoomWalk();
    window.removeEventListener("pointerup",releaseRoom);
    window.removeEventListener("pointercancel",releaseRoom);
    window.removeEventListener("keydown",roomKey);
    roomControls.remove();homeNavigation?.remove();
  };
  cleanupRoom=()=>{extraReleases.forEach(fn=>fn());releaseAvatar();releaseRoom({});stopRoomWalk();};
  scene._disposeRoom=()=>{scene._petShop=null;clearRoomExit();bemolStop?.();ericaStop?.();campStop?.();stopPetCare(scene);salonStop?.();marketUI?.dispose();kitchenUI?.dispose();movable?.dispose();petMess?.dispose();scene._petWasteDrop=null;scene._syncHomeFurniture=null;scene._kitchenDrop=null;scene._dining=null;if(place==="salon"){for(const a of roomActors.values()){if(!a.dataset.salonSeat)continue;delete a.dataset.salonSeat;a.classList.remove("room-sitting");a.style.setProperty("bottom","8px","important");}}disposeRoom();};
  scene.after(roomControls);
  residents.filter(i=>i!==initialIndex).forEach(i=>addActor(i,true));roomActors.forEach((actor,i)=>{const loc=characters[i]?.location;if(stairs)actor.dataset.houseLevel=loc?.level==="upper"||(!loc?.level&&loc?.pose==="sleep")?"upper":"ground";if(loc?.style){actor.style.cssText=loc.style;actor.style.removeProperty("display");actor.style.removeProperty("visibility");actor.classList.toggle("room-sitting",loc.pose==="sit");actor.classList.toggle("room-sleeping",loc.pose==="sleep");if(place==="camp"&&campSpots.some(n=>n.dataset.campSpot===loc.campSpot))actor.dataset.campSpot=loc.campSpot;if(place==="school"&&loc.pose==="sit"&&["left","right"].includes(loc.schoolSeat))actor.dataset.schoolSeat=loc.schoolSeat;}});if(enterIndex!==null&&roomActors.has(enterIndex)){const entering=roomActors.get(enterIndex);activeActor=entering;$("world-character").value=String(enterIndex);delete entering.dataset.houseLevel;$("place-overlay").classList.remove("hidden");const r=exitDoor.getBoundingClientRect(),b=scene.getBoundingClientRect();const avatarWidth=entering.getBoundingClientRect().width||entering.offsetWidth;const doorCenter=place==="erica"?b.left+b.width*.25:place==="camp"?b.left+b.width*.105:place==="park"?r.left-Math.max(46,avatarWidth*.58):place==="shop"||place==="bemol"?b.left+b.width*.74:["school","pets","salon","market"].includes(place)?r.left-avatarWidth/2-(["salon","market"].includes(place)?0:Math.max(12,b.width*(place==="pets"?.04:.018))):r.left+r.width/2;let spawnX=clamp((doorCenter-b.left)/Math.max(1,b.width)*100,8,92);if(isHouse)spawnX=safeHouseSpot(entering,spawnX,actorsOnHouseFloor("ground").filter(a=>a!==entering&&a.getClientRects().length));entering.style.setProperty("left",spawnX+"%","important");if(["pets","salon","market","shop","bemol","camp","erica"].includes(place)&&entering===avatar)roomX=spawnX;entering.style.setProperty("bottom",Math.max(5,Math.min(12,scene.clientHeight*.035))+"px","important");entering.style.transform="translateX(-50%) scale(.78)";entering.classList.remove("room-sitting","room-sleeping");delete entering.dataset.schoolSeat;}if(stairs)displayHouseLevel(houseLevelOf(activeActor));salonLoading=false;refreshSalonClient();requestAnimationFrame(()=>{if(scene.dataset.place!==place||$("place-overlay").classList.contains("hidden"))return;const actor=activeActor;if(roomActors.get(actorIndex(actor))!==actor||!scene.contains(actor))return;actor.style.removeProperty("display");actor.style.removeProperty("visibility");if(isHouse){restoreHouseSpacing();frameHouseResidents(actor);}else centerHouseView(actor);});scene._saveResidents=()=>{roomActors.forEach((actor,i)=>{if(characters[i])characters[i].location={place,district,style:actor.style.cssText,pose:actor.classList.contains("room-sleeping")?"sleep":actor.classList.contains("room-sitting")?"sit":"stand",...(stairs&&houseLevelOf(actor)==="upper"?{level:"upper"}:{}),...(place==="school"&&actor.classList.contains("room-sitting")&&actor.dataset.schoolSeat?{schoolSeat:actor.dataset.schoolSeat}:{}),...(place==="camp"&&actor.matches(".room-sleeping,.room-sitting")&&actor.dataset.campSpot?{campSpot:actor.dataset.campSpot}:{}),...(place==="camp"&&actor.dataset.campTerrain?{campTerrain:actor.dataset.campTerrain}:{})};});saveCharacters().catch(console.error);};refreshStreetActors();
  // Separate bathroom view, keeping the room and its existing furniture intact.
  const bathEntry=scene.querySelector(".cw-bath-door");
  if(bathEntry){
    let bath=null,bathTimer=null,bathFrame=null,bathActor=null,previous=null,bathWalkFrame=null,bathKey=null,toiletDirty=false,flushTimer=null;
    const stopHygiene=()=>{
      clearTimeout(bathTimer);bathTimer=null;cancelAnimationFrame(bathFrame);bathFrame=null;
      if(bath?.classList.contains("cw-toileting")){toiletDirty=true;bath.classList.add("cw-toilet-dirty");}
      bath?.classList.remove("cw-bathing","cw-brushing","cw-combing","cw-toileting");bathActor?.classList.remove("room-sitting","cw-actor-bathing");bathActor?.style.setProperty("bottom","12%","important");
      bath?.querySelector(".cw-bath-fx")?.replaceChildren();
    };
    const closeBath=()=>{
      cancelAnimationFrame(bathWalkFrame);bathWalkFrame=null;if(bathKey)window.removeEventListener("keydown",bathKey);bathKey=null;
      stopHygiene();
      if(bathActor&&previous){bathActor.style.cssText=previous.style;bathActor.className=previous.className;bathActor.dataset.emotion=previous.emotion;scene.append(bathActor);}
      const returning=bathActor;const wasOpen=!!bath;bath?._toiletObserver?.disconnect();bath?.remove();bath=null;bathActor=null;previous=null;if(onlineSession)renderOnline();
      if(wasOpen&&returning&&scene.contains(returning)){
        const placeReturning=()=>{
          if(!returning.isConnected||bath||$("place-overlay").classList.contains("hidden"))return;
          const panel=scene.closest(".place-panel"),b=scene.getBoundingClientRect(),d=bathEntry.getBoundingClientRect();
          returning.classList.remove("room-sitting","room-sleeping","room-walking","cw-grabbed");
          returning.style.setProperty("left",clamp((d.left+d.width/2-b.left)/Math.max(1,b.width)*100,5,95)+"%","important");
          returning.style.setProperty("bottom","8px","important");
          returning.style.setProperty("transform","translateX(-50%) scale(.78)","important");
          returning.style.removeProperty("display");returning.style.removeProperty("visibility");
          activeActor=returning;
          const p=panel.getBoundingClientRect(),r=returning.getBoundingClientRect();
          panel.scrollLeft+=(r.left+r.width/2-p.left-p.width/2)*panel.clientWidth/Math.max(1,p.width);
        };
        requestAnimationFrame(()=>{placeReturning();requestAnimationFrame(placeReturning);});
        setTimeout(placeReturning,100);
      }
    };
    const oldDispose=scene._disposeRoom;scene._disposeRoom=()=>{closeBath();oldDispose?.();};
    bathEntry.addEventListener("click",()=>{
      if(bath||roomActors.get(actorIndex(activeActor))!==activeActor)return;
      stopRoomWalk();closeEmotionMenu();bathActor=activeActor;
      previous={style:bathActor.style.cssText,className:bathActor.className,emotion:bathActor.dataset.emotion||"neutral"};
      bath=document.createElement("div");bath.className="cw-bathroom";
      bath.innerHTML='<div class="cw-bath-wall"></div><div class="cw-bath-floor"></div><button type="button" class="cw-bath-toilet" aria-label="Usar privada"><span class="cw-toilet-tank"><em></em></span><b></b><i></i><span class="cw-toilet-waste" aria-hidden="true"><svg viewBox="0 0 48 38"><path d="M8 34Q0 30 7 23Q4 16 15 14Q10 7 25 3Q22 10 32 12Q42 15 36 22Q48 25 42 34Z" fill="#a76a43" stroke="#805034" stroke-width="2" stroke-linejoin="round"/><path d="M13 24Q24 28 35 24M18 15Q25 18 32 16" fill="none" stroke="#d59b70" stroke-width="2.5" stroke-linecap="round"/></svg></span><span class="cw-toilet-swirl" aria-hidden="true"></span><span class="cw-toilet-smell" aria-hidden="true"><svg viewBox="0 0 40 80" class="cw-smell-wave wave-0"><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#9fbd62" stroke-width="8" stroke-linecap="round"/><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#dce9a5" stroke-width="3" stroke-linecap="round"/></svg><svg viewBox="0 0 40 80" class="cw-smell-wave wave-1"><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#9fbd62" stroke-width="8" stroke-linecap="round"/><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#dce9a5" stroke-width="3" stroke-linecap="round"/></svg><svg viewBox="0 0 40 80" class="cw-smell-wave wave-2"><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#9fbd62" stroke-width="8" stroke-linecap="round"/><path d="M20 72 C2 60 36 48 18 35 S8 13 24 5" fill="none" stroke="#dce9a5" stroke-width="3" stroke-linecap="round"/></svg><span class="cw-smell-puff"></span></span></button><div class="cw-bath-mirror"></div><button type="button" class="cw-bath-sink" aria-label="Escovar os dentes"><i></i><b></b></button><button type="button" class="cw-bath-shower" aria-label="Tomar banho"><span class="cw-shower-tiles"></span><span class="cw-shower-pipe"></span><span class="cw-shower-head"></span><span class="cw-shower-knob"></span><span class="cw-shower-shelf"><em></em><em></em></span><span class="cw-shower-glass"></span><span class="cw-shower-tray"></span><span class="cw-shower-stream"><span style="--drop-x:0%;--drop-delay:0s"></span><span style="--drop-x:17%;--drop-delay:-0.087s"></span><span style="--drop-x:34%;--drop-delay:-0.174s"></span><span style="--drop-x:51%;--drop-delay:-0.261s"></span><span style="--drop-x:68%;--drop-delay:-0.348s"></span><span style="--drop-x:85%;--drop-delay:-0.43499999999999994s"></span><span style="--drop-x:0%;--drop-delay:-0.522s"></span><span style="--drop-x:17%;--drop-delay:-0.609s"></span><span style="--drop-x:34%;--drop-delay:-0.696s"></span><span style="--drop-x:51%;--drop-delay:-0.7829999999999999s"></span><span style="--drop-x:68%;--drop-delay:-0.8699999999999999s"></span><span style="--drop-x:85%;--drop-delay:-0.957s"></span><span style="--drop-x:0%;--drop-delay:-1.044s"></span><span style="--drop-x:17%;--drop-delay:-1.131s"></span><span style="--drop-x:34%;--drop-delay:-1.218s"></span><span style="--drop-x:51%;--drop-delay:-1.305s"></span><span style="--drop-x:68%;--drop-delay:-1.392s"></span><span style="--drop-x:85%;--drop-delay:-1.4789999999999999s"></span></span></button><div class="cw-bath-towel"></div><button type="button" class="cw-bath-exit" aria-label="Voltar para casa"><span>CASA</span><i></i></button><div class="cw-bath-fx" aria-hidden="true"></div><div class="cw-bath-actions"><button type="button" data-hygiene="toilet">Usar privada</button><button type="button" data-hygiene="brush">Escovar dentes</button><button type="button" data-hygiene="shower">Tomar banho</button><button type="button" data-hygiene="comb">Pentear cabelo</button><button type="button" data-hygiene="back">Voltar</button></div>';
      bath.classList.toggle("cw-toilet-dirty",toiletDirty);scene.append(bath);bath.append(bathActor);if(onlineSession)renderOnline();const bathViewport=scene.closest(".place-panel");requestAnimationFrame(()=>{bathViewport.scrollLeft=bathViewport.scrollWidth-bathViewport.clientWidth;});
      delete bathActor.dataset.diningSeat;bathActor.classList.remove("room-sitting","room-sleeping","room-walking","cw-grabbed");
      bathActor.style.cssText="left:49%!important;bottom:12%!important;top:auto!important;transform:translateX(-50%) scale(.78)!important;pointer-events:none!important;z-index:5!important";
      const sizeToilet=()=>{if(!bath||!bathActor)return;const bounds=bath.getBoundingClientRect(),sy=bounds.height/Math.max(1,bath.clientHeight);const actorScale=parseFloat(getComputedStyle(bathActor).scale)||1;const standingHeight=bathActor.offsetHeight*.78*actorScale;const toilet=bath.querySelector(".cw-bath-toilet");if(!toilet||!standingHeight||!sy)return;const height=standingHeight*.62;toilet.style.setProperty("height",height+"px","important");toilet.style.setProperty("width",height*.78+"px","important");toilet.style.setProperty("max-width","none","important");};
      sizeToilet();requestAnimationFrame(sizeToilet);const toiletObserver=new ResizeObserver(sizeToilet);toiletObserver.observe(bath);toiletObserver.observe(bathActor);bath._toiletObserver=toiletObserver;
      const moveActor=x=>bathActor.style.setProperty("left",Math.max(5,Math.min(96,x))+"%","important");
      let bathDrag=null;
      bath.addEventListener("pointerdown",e=>{
        if(bathDrag||e.target.closest(".cw-bath-actions,.cw-bath-exit"))return;
        const p=bathActor.getBoundingClientRect();
        const onActor=e.clientX>=p.left&&e.clientX<=p.right&&e.clientY>=p.top&&e.clientY<=p.bottom;
        if(!onActor)return;
        const r=bath.getBoundingClientRect();
        e.preventDefault();e.stopPropagation();stopHygiene();cancelAnimationFrame(bathWalkFrame);
        bathDrag={id:e.pointerId};bath.setPointerCapture(e.pointerId);bathActor.classList.add("room-walking");
        moveActor((e.clientX-r.left)/r.width*100);
      },true);
      bath.addEventListener("pointermove",e=>{
        if(bathDrag?.id!==e.pointerId)return;e.preventDefault();e.stopPropagation();
        const r=bath.getBoundingClientRect();moveActor((e.clientX-r.left)/r.width*100);const edge=bathViewport.getBoundingClientRect();if(e.clientX>edge.right-45)bathViewport.scrollLeft+=18;else if(e.clientX<edge.left+45)bathViewport.scrollLeft-=18;
      });
      const finishBathDrag=e=>{if(bathDrag?.id!==e.pointerId)return;bathDrag=null;bathActor?.classList.remove("room-walking");if(e.type==="pointerup"){const door=bath.querySelector(".cw-bath-exit").getBoundingClientRect(),actor=bathActor.getBoundingClientRect();if(hit(e.clientX,e.clientY,door)||(actor.left+actor.width/2>=door.left&&actor.left+actor.width/2<=door.right)){closeBath();}}};
      bath.addEventListener("pointerup",finishBathDrag);bath.addEventListener("pointercancel",finishBathDrag);bath.addEventListener("lostpointercapture",finishBathDrag);
      const action=type=>{
        if(type==="back"){closeBath();return;}
        if(type==="toilet"){
          if(flushTimer||bath.classList.contains("cw-toileting"))return;
          if(toiletDirty){const flushing=bath;flushing.classList.add("cw-toilet-flushing");flushTimer=setTimeout(()=>{toiletDirty=false;flushTimer=null;flushing.classList.remove("cw-toilet-dirty","cw-toilet-flushing");bath?.classList.remove("cw-toilet-dirty","cw-toilet-flushing");},1150);return;}
        }
        cancelAnimationFrame(bathWalkFrame);bathWalkFrame=null;bathActor.classList.remove("room-walking");stopHygiene();const fx=bath.querySelector(".cw-bath-fx");
        if(type==="toilet"){bath.classList.add("cw-toileting");bathActor.classList.remove("cw-drag-walking","world-walking","room-walking");bathActor.classList.add("room-sitting");bathActor.dataset.facing="right";const alignSeat=()=>{if(!bath?.classList.contains("cw-toileting")||!bathActor)return;const seat=bath.querySelector(".cw-bath-toilet i").getBoundingClientRect();const body=bathActor.querySelector(".cw-modular-canvas")?.getBoundingClientRect()||bathActor.getBoundingClientRect();const bounds=bath.getBoundingClientRect();const sx=bounds.width/Math.max(1,bath.clientWidth),sy=bounds.height/Math.max(1,bath.clientHeight);const left=bathActor.offsetLeft+(seat.left+seat.width/2-body.left-body.width/2)/sx;const bottom=(parseFloat(getComputedStyle(bathActor).bottom)||0)+(body.top+body.height*478/640-seat.top-seat.height*.53)/sy;bathActor.style.setProperty("left",left+"px","important");bathActor.style.setProperty("bottom",bottom+"px","important");};alignSeat();bathFrame=requestAnimationFrame(()=>{alignSeat();bathFrame=requestAnimationFrame(alignSeat);});bathTimer=setTimeout(stopHygiene,6000);return;}
        const cls=type==="shower"?"cw-bathing":type==="brush"?"cw-brushing":"cw-combing";
        bath.classList.add(cls);bathActor.classList.toggle("cw-actor-bathing",type==="shower");moveActor(type==="shower"?64:38);
        if(type==="shower"){
          // Water is rendered inside the shower, directly beneath its head.
          feedback("Banho refrescante!");
        }else{
          const tool=document.createElement("i");tool.className=type==="brush"?"cw-brush-tool":"cw-comb-tool";fx.append(tool);
          const tick=()=>{
            if(!bath||!tool.isConnected)return;
            const b=bath.getBoundingClientRect(),p=mouthPoint(bathActor),r=bathActor.querySelector(".cw-modular-canvas")?.getBoundingClientRect()||bathActor.getBoundingClientRect();
            tool.style.left=(type==="brush"&&p?p.x-b.left+5:r.left+r.width*.72-b.left)+"px";
            tool.style.top=(type==="brush"&&p?p.y-b.top:r.top+r.height*.18-b.top)+"px";
            bathFrame=requestAnimationFrame(tick);
          };tick();feedback(type==="brush"?"Escovando os dentinhos!":"Penteando o cabelo!");
        }
        bathTimer=setTimeout(()=>{stopHygiene();feedback(type==="shower"?"Banho terminado!":type==="brush"?"Dentinhos limpos!":"Cabelo arrumadinho!");},type==="shower"?4500:3000);
      };
      const bathExit=bath.querySelector(".cw-bath-exit");bathExit.innerHTML=houseInteriorDoor("room","CASA");bathExit.setAttribute("aria-label","Voltar para dentro da casa");tapSceneControl(bathExit,closeBath);bath.querySelector(".cw-bath-toilet").onclick=()=>action("toilet");
      bath.querySelector(".cw-bath-sink").onclick=()=>action("brush");
      bath.querySelector(".cw-bath-shower").onclick=()=>action("shower");
      bath.querySelectorAll("[data-hygiene]").forEach(b=>b.onclick=()=>action(b.dataset.hygiene));
      feedback("Hora de cuidar da higiene!");
    });
  }
  const objectMessages={
    ".room-bed":"Você se jogou na cama fofinha. Hora de descansar! 😴",
    ".room-sofa":"Você sentou no sofá para relaxar. 🥰",
    ".room-nightstand":"A luminária deixou o quarto aconchegante! 💡",
    ".room-shelf":"Vamos escolher um livro ou brinquedo na prateleira! 📚",
    ".room-window":"Que vista linda pela janela! ☀️",
    ".shop-counter":"Bem-vindo ao caixa da lojinha! 🛍️",
    ".shop-rack":"Escolha uma roupinha bem bonita! 👗",
    ".shop-shelf":"Olha quantos brinquedos e presentes! 🎁",
    ".friend-desk":"Vamos criar uma obra de arte! 🎨",
    ".toy-box":"Você encontrou brinquedos para brincar! 🧸",
    ".garden-table":"Que lanchinho gostoso! 🍓",
    ".garden-chair":"Você sentou para apreciar o jardim. 🌷",
    ".room-plant":"As plantinhas estão lindas e verdinhas! 🌿",
    ".room-rug":"Que tapete macio e colorido! 💗",
    ".room-wall-art":"Que decoração bonita! ✨"
  };
  Object.entries(objectMessages).forEach(([selector,message])=>{
    scene.querySelectorAll(selector).forEach(object=>{
      object.dataset.message=message;
      object.classList.add("room-interactive");
    });
  });
  // Itens portáteis têm identidade própria e não duplicam entre ambientes.
  scene.querySelectorAll(".room-shelf i,.shop-shelf i,.shop-rack i,.garden-table i,.garden-table b,.friend-desk i,.shop-counter b,.room-nightstand i,.room-plant,.room-cat").forEach((el,index)=>{
    el.classList.add("room-pickable");el.classList.remove("room-interactive");el.setAttribute("role","button");el.tabIndex=0;el.dataset.sourceItem=place+"-"+index;
    if([...carriedItems.values(),...placedItems.values()].some(i=>i.id===el.dataset.sourceItem))el.hidden=true;
    const use=(actor,apply=false)=>{
      if(apply&&clothingOutfit(el.textContent)){
        dressActor(actor,el.textContent);
      }else if(apply&&edibleItems.has(el.textContent)){
        if(consumeFood(actor,el.textContent,el.dataset.sourceItem))el.hidden=true;else takePortable(el,actor,place);
      }else takePortable(el,actor,place);
    };
    let ghost=null,sx=0,sy=0,moved=false,oldX=0,oldY=0;
    const clear=()=>{ghost?.remove();ghost=null;el.style.opacity="";};
    extraReleases.push(dragPointer(el,{
      start:e=>{if(decorating&&isHouse&&el.closest("[data-home-furniture]"))return false;sx=e.clientX;sy=e.clientY;moved=false;oldX=Number(el.dataset.dragX)||0;oldY=Number(el.dataset.dragY)||0;},
      move:e=>{if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<5)return;if(!moved){moved=true;ghost=el.cloneNode(true);ghost.classList.add("cw-drag-ghost");document.body.append(ghost);el.style.opacity=".25";}ghost.style.left=e.clientX-12+"px";ghost.style.top=e.clientY-12+"px";},
      end:e=>{clear();if(!moved){use(activeActor);return;}if(!el.matches(".room-cat")&&scene._trashDrop?.(e,"p-"+el.dataset.sourceItem,el))return;const target=[...roomActors.values()].reverse().find(a=>hit(e.clientX,e.clientY,a.getBoundingClientRect()));if(target){activeActor=target;use(target,edibleItems.has(el.textContent)?foodTarget(scene,el.textContent,e.clientX,e.clientY)===target:!clothingOutfit(el.textContent)||clothingTarget(scene,e.clientX,e.clientY)===target);}else if(hit(e.clientX,e.clientY,scene.getBoundingClientRect())){const x=oldX+e.clientX-sx,y=oldY+e.clientY-sy;el.dataset.dragX=x;el.dataset.dragY=y;el.style.translate=x+"px "+y+"px";}},
      cancel:clear
    }));
    el.addEventListener("click",e=>{e.stopPropagation();if(e.detail===0&&!(isHouse&&decorating&&el.closest("[data-home-furniture]")))use(activeActor);});
    el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();use(activeActor);}});
  });
  if(isHouse){
    const cabinet=document.createElement("button");cabinet.type="button";cabinet.className="room-cabinet";
    cabinet.innerHTML=houseWardrobe;cabinet.setAttribute("aria-label","Abrir guarda-roupa");
    if(hasUpperBedroom)cabinet.dataset.bedroomFloor="upper";
    cabinet.addEventListener("click",()=>{if(!decorating)openRoomWardrobe(activeActor,place);});scene.append(cabinet);
  }
  $("place-overlay").querySelector(":scope > .cw-decor-toggle")?.remove();
  if(isHouse&&!visiting){const brush=document.createElement("button");brush.type="button";brush.className="cw-decor-toggle";brush.setAttribute("aria-label","Mover móveis");brush.setAttribute("aria-pressed","false");brush.title="Mover móveis";brush.innerHTML='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6 4-4 4 4-10 10-4-4z"/><path d="M8 12c-5 0-2 7-6 9 6 1 10-2 10-5"/></svg>';brush.onclick=()=>{decorating=!decorating;scene.classList.toggle("cw-decorating",decorating);brush.setAttribute("aria-pressed",String(decorating));brush.title=decorating?"Bloquear móveis":"Mover móveis";feedback(decorating?"Modo decoração: arraste os móveis!":"Móveis bloqueados!");};$("place-overlay").append(brush);}
  const storagePlace=privateHome?leaseLayoutKey(residentialPlots[Number(place.slice(3))],place.slice(3)):place;
  const layoutKey="celine-layout-v1-"+(currentUser?.uid||"demo")+"-"+storagePlace;
  if(isHouse){
    kitchenUI=mountHomeKitchen(scene,{
      storagePlace,
      canAccess:()=>!visiting&&(!privateHome||(residentialPlots[Number(place.slice(3))]?.owner===currentUser?.uid&&!cwIsPlotAvailable(residentialPlots[Number(place.slice(3))]))),
      getActor:()=>roomActors.get(actorIndex(activeActor))===activeActor&&activeActor.getClientRects().length?activeActor:null,
      sitActor:(chair,actor)=>pose(chair,false,actor),
      standActor:actor=>{
        delete actor.dataset.diningSeat;actor.classList.remove("room-sitting");
        actor.style.setProperty("bottom","8px","important");
        if(actor===avatar)roomX=actor.offsetLeft/Math.max(1,scene.clientWidth)*100;
      },
      feedback
    });
    scene._kitchenDrop=kitchenUI.drop;scene._dining=kitchenUI;
    if(visiting)kitchenUI.syncVisit(onlineSession.snapshot[cwVisit.owner]?.actors?.home);
  }
  let layout={};try{layout=visiting?JSON.parse(JSON.stringify(onlineSession.snapshot[cwVisit.owner]?.actors?.home?.layout||{})):JSON.parse(localStorage.getItem(layoutKey)||"{}")||{};}catch(_){}
  const saveLocalLayout=()=>{
    const snapshot=keepBemolDeliveries(cwReadHomeLayout(layoutKey),JSON.parse(JSON.stringify(layout)));
    try{localStorage.setItem(layoutKey,JSON.stringify(snapshot));}catch(_){}
    return snapshot;
  };
  const saveLayout=()=>{
    if(visiting)return;
    const snapshot=saveLocalLayout(),uid=currentUser?.uid,slot=Number(place.slice(3));
    const ownsHome=()=>privateHome&&!!uid&&currentUser?.uid===uid&&residentialPlots[slot]?.owner===uid&&!cwIsPlotAvailable(residentialPlots[slot]);
    if(!db||!ownsHome())return;
    const node=ref(db,"users/"+uid+"/homeLayout/"+storagePlace);
    runTransaction(node,old=>ownsHome()?keepBemolDeliveries(old,snapshot):undefined,{applyLocally:false})
      .then(result=>{
        if(!result.committed||!ownsHome())return;
        try{
          const cached=cwReadHomeLayout(layoutKey),latest=result.snapshot.val();
          localStorage.setItem(layoutKey,JSON.stringify(keepBemolDeliveries(latest,cached)));
        }catch(_){}
      })
      .catch(error=>{
        console.error(error);feedback("Decoração salva neste aparelho; falha ao sincronizar.");
      });
  };
  if(!layout||typeof layout!=="object"||Array.isArray(layout))layout={};
  if(isHouse){
    const visitHome=()=>onlineSession?.snapshot?.[cwVisit?.owner]?.actors?.home;
    scene.querySelectorAll("[data-message]").forEach((node,index)=>{node.dataset.legacyFurnitureIndex=String(index);});
    const extraEntries=mountBemolHome(scene,bemolDeliveries(layout.bemolDeliveries),bemolProduct,{upper:hasUpperBedroom});
    movable=bindMovableFurnishings(scene,{
      dragPointer,extraEntries,
      canMove:()=>decorating&&!visiting&&!scene.querySelector(".cw-bathroom"),
      read:()=>visiting?visitHome()?.layout?.movableFurniture:layout.movableFurniture,
      readLegacy:node=>{
        const i=node.dataset.legacyFurnitureIndex;
        if(i===undefined||node.matches(".room-plant"))return;
        const home=visiting?visitHome():null;
        return home?.positions?.[i]??(home?.layout||layout)[i];
      },
      write:(key,position,node)=>{
        layout.movableFurniture={...layout.movableFurniture,[key]:position};
        if(node.dataset.legacyFurnitureIndex!==undefined&&!node.matches(".room-plant"))layout[node.dataset.legacyFurnitureIndex]=position;
        saveLayout();
      },
      onDiscard:(node,event)=>node.dataset.legacyFurnitureIndex!==undefined&&!node.matches(".room-plant")&&
        scene._trashDrop?.(event,"f-"+node.dataset.legacyFurnitureIndex,node),
      status:feedback,
      onMove:(key,dx,dy,node)=>{
        if(key==="dining"){kitchenUI?.reconcile();return;}
        if(key==="dresser")scene._syncTableLamp?.();
        if((!dx&&!dy)||!node.classList.contains("cw-furniture-dragging"))return;
        for(const actor of roomActors.values()){
          if(!actor.getClientRects().length)continue;
          const resting=key==="bed"?actor.classList.contains("room-sleeping"):
            actor.classList.contains("room-sitting")&&(key==="sofa"?actor.dataset.sofaIndex==="0":key==="upperSofa"&&actor.dataset.upperLounge==="1");
          if(!resting)continue;
          actor.style.setProperty("left",(actor.offsetLeft+dx)+"px","important");
          actor.style.setProperty("bottom",((parseFloat(getComputedStyle(actor).bottom)||0)-dy)+"px","important");
        }
      }
    });
    scene._syncHomeFurniture=()=>movable.restore();
  }
  if(isHouse){
    const bin=document.createElement("div");bin.className="cw-trash-bin";bin.setAttribute("aria-label","Lixeira");bin.innerHTML='<div class="cw-trash-lid"></div><div class="cw-trash-body"><span>♡</span><i></i></div><div class="cw-trash-pedal"></div>';scene.append(bin);
    const positionBin=pos=>{if(Array.isArray(pos)){bin.style.left=(pos[0]*100)+"%";bin.style.top=(pos[1]*100)+"%";bin.style.right="auto";bin.style.bottom="auto";}};
    positionBin(layout.trashPosition);
    scene._syncTrashPosition=positionBin;
    const roomLevel=()=>scene.dataset.houseLevel==="upper"?"upper":"ground";
    const getPetLevels=()=>{
      const result=new Set();
      characters.forEach((character,index)=>{
        const actor=roomActors.get(index);
        for(const pet of ownedPets(character,index)){
          if(pet.stay){
            if(pet.stay.place===place&&pet.stay.district===district)result.add(pet.stay.level==="upper"?"upper":"ground");
          }else if(actor?.isConnected&&character.location?.place===place){
            result.add(actor.dataset.houseLevel==="upper"?"upper":"ground");
          }
        }
      });
      return [...result];
    };
    const canUsePetMess=()=>!visiting&&scene.dataset.place===place&&!$("world-screen").classList.contains("hidden")&&
      !$("place-overlay").classList.contains("hidden")&&!scene.querySelector(".cw-bathroom")&&!document.hidden;
    const wasteFor=row=>({id:"pet-waste-"+row.id,petWaste:true,home:layoutKey,messId:row.id,actor:row.actor,classes:[]});
    function putWaste(actor,row){
      const hand=freeHand(actorIndex(actor));
      if(hand===null)return false;
      carriedItems.set(hand,wasteFor(row));renderPortableHand(actor);return true;
    }
    const homeRead=visiting?()=>onlineSession?.snapshot?.[cwVisit?.owner]?.actors?.home?.layout?.petMess:null;
    petMess=bindHomePetMess(scene,{
      initial:layout.petMess,readRemote:homeRead,roomLevel,petLevels:getPetLevels,canRun:canUsePetMess,
      save:(state,cloud)=>{
        layout.petMess=JSON.parse(JSON.stringify(state));
        if(cloud)saveLayout();else saveLocalLayout();
      },
      carry:row=>{
        if(!canUsePetMess()||decorating)return null;
        const index=actorIndex(activeActor);
        if(roomActors.get(index)!==activeActor||!activeActor.getClientRects().length){
          feedback("Traga um personagem para recolher o cocozinho.");return null;
        }
        if(!putWaste(activeActor,{...row,actor:index})){
          feedback("Libere uma mão para pegar a sacolinha.");return null;
        }
        feedback("Leve a sacolinha até a lixeira"+(roomLevel()==="upper"?" do térreo.":" da casa."));
        return index;
      },
      restoreBags:bags=>{
        for(const row of bags){
          if([...carriedItems.values()].some(item=>item.petWaste&&item.home===layoutKey&&item.messId===row.id))continue;
          const actor=roomActors.get(row.actor)||(!characters[row.actor]?activeActor:null);
          if(actor?.isConnected&&actor.getClientRects().length&&roomActors.get(actorIndex(actor))===actor)putWaste(actor,row);
        }
      }
    });
    scene._petWasteDrop=(event,actor,key,item)=>{
      const r=bin.getBoundingClientRect();
      if(!canUsePetMess()||decorating||!r.width||item.home!==layoutKey||!hit(event.clientX,event.clientY,r)||!petMess.trash(item.messId,item.actor))return false;
      carriedItems.delete(key);renderPortableHand(actor);
      bin.classList.add("open");setTimeout(()=>bin.classList.remove("open"),550);
      feedback("Sacolinha na lixeira! ✨");
      return true;
    };
    // Entrar e sair não apaga a sacolinha: ela volta à mão pelo estoque da casa.
    extraReleases.push(()=>{
      for(const [key,item] of carriedItems)if(item.petWaste&&item.home===layoutKey)carriedItems.delete(key);
    });
    bin.setAttribute("role","button");bin.tabIndex=0;
    const useWasteBin=()=>{
      if(decorating||visiting||!activeActor?.getClientRects().length)return;
      const index=actorIndex(activeActor);
      const hand=[index,index+":left"].find(key=>carriedItems.get(key)?.petWaste&&carriedItems.get(key).home===layoutKey);
      if(hand===undefined)return;
      const r=bin.getBoundingClientRect(),a=activeActor.getBoundingClientRect();
      if(!r.width||Math.abs(r.left+r.width/2-a.left-a.width/2)>Math.max(66,a.width*.9)){
        feedback("Leve o personagem até a lixeira ou arraste a sacolinha para lá.");return;
      }
      scene._petWasteDrop({clientX:r.left+r.width/2,clientY:r.top+r.height/2},activeActor,hand,carriedItems.get(hand));
    };
    bin.addEventListener("click",useWasteBin);
    bin.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();useWasteBin();}});
    let binDrag=null;
    extraReleases.push(dragPointer(bin,{
      start:e=>{if(!decorating||visiting)return false;const r=bin.getBoundingClientRect();binDrag={x:e.clientX-r.left,y:e.clientY-r.top,previous:layout.trashPosition};},
      move:e=>{if(!binDrag)return;const r=scene.getBoundingClientRect(),b=bin.getBoundingClientRect();positionBin([clamp((e.clientX-binDrag.x-r.left)/Math.max(1,r.width),0,Math.max(0,1-b.width/r.width)),clamp((e.clientY-binDrag.y-r.top)/Math.max(1,r.height),0,Math.max(0,1-b.height/r.height))]);},
      end:()=>{if(!binDrag)return;const r=scene.getBoundingClientRect(),b=bin.getBoundingClientRect();layout.trashPosition=[(b.left-r.left)/Math.max(1,r.width),(b.top-r.top)/Math.max(1,r.height)];binDrag=null;saveLayout();feedback("Lixeira movida e salva!");},
      cancel:()=>{if(!binDrag)return;const p=binDrag.previous;binDrag=null;if(p)positionBin(p);else{bin.style.left="";bin.style.top="";bin.style.right="";bin.style.bottom="";}}
    }));
    const hide=o=>{o.hidden=true;o.style.setProperty("display","none","important");};
    scene._trashDrop=(e,key,o)=>{
      if(visiting||!key||!hit(e.clientX,e.clientY,bin.getBoundingClientRect())||o?.closest(".room-cat,.world-player,.cw-pet-art"))return false;
      layout.discarded={...(layout.discarded||{}),[key]:true};if(o)hide(o);
      scene.querySelectorAll("[data-source-item]").forEach(n=>{if("p-"+n.dataset.sourceItem===key)hide(n);});
      bin.classList.add("open");setTimeout(()=>bin.classList.remove("open"),450);saveLayout();feedback("Objeto descartado!");return true;
    };
    scene.querySelectorAll("[data-source-item]").forEach(o=>{if(layout.discarded?.["p-"+o.dataset.sourceItem]&&!o.matches(".room-cat"))hide(o);});
  }else scene._trashDrop=null;
  $("place-overlay").classList.remove("hidden");
  resizeRoomContents();
  if(tableLamp){
    const table=scene.querySelector(".room-nightstand");
    let dx=0,dy=0,sx=0,sy=0,moved=false;
    tableLamp.classList.toggle("lit",layout.lampLit!==false);tableLamp.setAttribute("aria-pressed",String(layout.lampLit!==false));scene.classList.toggle("cw-lights-off",layout.lampLit===false);let docked=layout.tableLampDocked===true||!Array.isArray(layout.tableLamp);
    const apply=()=>{tableLamp.style.translate=dx+"px "+dy+"px";};
    if(Array.isArray(layout.tableLamp)){dx=layout.tableLamp[0]*scene.clientWidth;dy=layout.tableLamp[1]*scene.clientHeight;apply();}
    const snap=()=>{const t=table.getBoundingClientRect(),l=tableLamp.getBoundingClientRect();dx+=(t.left+t.width/2)-(l.left+l.width/2);dy+=t.top-l.bottom+2;apply();};
    const nearTable=()=>{const t=table.getBoundingClientRect(),l=tableLamp.getBoundingClientRect();const center=l.left+l.width/2,tolerance=Math.max(12,t.height*.42);return center>=t.left-l.width*.25&&center<=t.right+l.width*.25&&l.bottom>=t.top-tolerance&&l.bottom<=t.bottom+tolerance;};
    const persist=()=>{layout.tableLampDocked=docked;layout.tableLamp=[dx/Math.max(1,scene.clientWidth),dy/Math.max(1,scene.clientHeight)];saveLayout();};
    scene._syncTableLamp=()=>{if(docked&&table.getClientRects().length&&tableLamp.getClientRects().length)snap();};
    const toggle=()=>{if(visiting){feedback("Somente o dono da casa pode controlar a luz.");return;}const lit=tableLamp.classList.toggle("lit");scene.classList.toggle("cw-lights-off",!lit);layout.lampLit=lit;saveLayout();tableLamp.setAttribute("aria-pressed",String(lit));feedback(lit?"Abajur aceso!":"Abajur apagado!");};
    let oldX=0,oldY=0,bounds;
    extraReleases.push(dragPointer(tableLamp,{
      start:e=>{if(visiting||(isHouse&&!decorating))return false;sx=e.clientX;sy=e.clientY;oldX=dx;oldY=dy;moved=false;const r=tableLamp.getBoundingClientRect(),b=scene.getBoundingClientRect();bounds={minX:oldX+b.left-r.left,maxX:oldX+b.right-r.right,minY:oldY+b.top-r.top,maxY:oldY+b.bottom-r.bottom};},
      move:e=>{if(!decorating)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)>5)moved=true;if(!moved)return;dx=clamp(oldX+e.clientX-sx,Math.min(oldX,bounds.minX),Math.max(oldX,bounds.maxX));dy=clamp(oldY+e.clientY-sy,Math.min(oldY,bounds.minY),Math.max(oldY,bounds.maxY));apply();},
      end:()=>{if(!moved){if(!isHouse||!decorating)toggle();}else{docked=nearTable();if(docked)snap();persist();feedback(docked?"Abajur encaixado na cômoda!":"Abajur movido!");}},
      cancel:()=>{dx=oldX;dy=oldY;apply();}
    }));
    tableLamp.addEventListener("click",e=>{if(e.detail===0||(isHouse&&!decorating))toggle();});
  }
  scene.querySelectorAll("[data-message]").forEach((object,index)=>{
    if(object.classList.contains("room-pickable")||object.matches(".room-window"))return;
    if(layout.discarded?.["f-"+index]){object.hidden=true;object.style.setProperty("display","none","important");return;}
    object.setAttribute("role","button");object.setAttribute("tabindex","0");
    if(object.matches(".room-bed"))object.setAttribute("aria-label","Deitar na cama");
    object.style.touchAction="none";
    let pointer=null,startX=0,startY=0,x=0,y=0,baseX=0,baseY=0,moved=false,bounds=null;
    const interact=()=>{
      if(decorating&&object.dataset.homeFurniture)return;
      if(object.matches(".room-bed"))pose(object,true);
      else if(object.matches(".room-sofa,.garden-chair"))pose(object,false);
      else if(object.matches(".toy-box")){const idx=actorIndex(activeActor);if(freeHand(idx)!==null){carriedItems.set(freeHand(idx),{id:"toy-"+(++itemSerial),text:"🧸",classes:["cw-bear"]});renderPortableHand(activeActor);feedback("Brinquedo na mão!");}return;}
      if(object.animate)object.animate([{filter:"brightness(1)"},{filter:"brightness(1.35) drop-shadow(0 0 8px white)"},{filter:"brightness(1)"}],{duration:450});
      $("place-feedback").textContent=object.dataset.message;$("world-hint").textContent=object.dataset.message;
    };
    const render=()=>{object.style.translate=x+"px "+y+"px";if(object.matches(".room-nightstand"))scene._syncTableLamp?.();};
    if(!object.dataset.homeFurniture&&Array.isArray(layout[index])){x=Number(layout[index][0])*scene.clientWidth||0;y=Number(layout[index][1])*scene.clientHeight||0;render();}
    object.addEventListener("pointerdown",event=>{
      if(pointer!==null || event.button!==0 || (isHouse&&!decorating) || (decorating&&object.dataset.homeFurniture))return;
      event.preventDefault();event.stopPropagation();
      pointer=event.pointerId;startX=event.clientX;startY=event.clientY;baseX=x;baseY=y;moved=false;
      const r=object.getBoundingClientRect(),b=scene.getBoundingClientRect();
      bounds={minX:baseX+b.left-r.left,maxX:baseX+b.right-r.right,minY:baseY+b.top-r.top,maxY:baseY+b.bottom-r.bottom};
      object.style.zIndex="15";object.classList.add("room-dragging");
      try{object.setPointerCapture(event.pointerId);}catch(_){}
    });
    object.addEventListener("pointermove",event=>{
      if(pointer!==event.pointerId||!decorating)return;
      event.preventDefault();
      const dx=event.clientX-startX,dy=event.clientY-startY;
      if(Math.abs(dx)+Math.abs(dy)>5)moved=true;
      if(!moved)return;
      x=Math.max(Math.min(baseX,bounds.minX),Math.min(Math.max(baseX,bounds.maxX),baseX+dx));
      y=Math.max(Math.min(baseY,bounds.minY),Math.min(Math.max(baseY,bounds.maxY),baseY+dy));
      render();
    });
    const endDrag=event=>{
      if(pointer!==event.pointerId)return;
      pointer=null;object.classList.remove("room-dragging");object.style.zIndex="";
      if(event.type==="pointerup"){if(!moved){if(!isHouse||!decorating)interact();}else {if(scene._trashDrop?.(event,"f-"+index,object))return;layout[index]=[x/Math.max(1,scene.clientWidth),y/Math.max(1,scene.clientHeight)];saveLayout();$("place-feedback").textContent="✨ Objeto movido e salvo neste aparelho!";}}
      else {x=baseX;y=baseY;render();}
    };
    for(const type of ["pointerup","pointercancel","lostpointercapture"])object.addEventListener(type,endDrag);
    object.addEventListener("click",event=>{if(event.detail===0||(isHouse&&!decorating))interact();});
    object.addEventListener("keydown",event=>{if(event.target!==object)return;if(event.key==="Enter"||event.key===" "){event.preventDefault();interact();}});
  });
  scene._syncHomeFurniture?.();
  // Old saves can contain a sleeping character anchored on the former ground-floor bed.
  // Realign sleepers to the one bed after furniture offsets have been loaded.
  if(isHouse){
    const bed=scene.querySelector(".room-bed");
    if(bed?.getClientRects().length){
      for(const actor of roomActors.values())if(actor.classList.contains("room-sleeping")&&actor.getClientRects().length)pose(bed,true,actor);
    }
  }
  $("place-feedback").textContent=place==="school"?"Toque numa carteira para sentar ou explore o quadro e a estante.":isHouse?"✨ Toque no pincel para mover os móveis!":"✨ Arraste o personagem ou os objetos para brincar!";
  const items=$("place-items");items.innerHTML="";
  data.items.forEach(([emoji,label,feedback])=>{
    const button=document.createElement("button");button.type="button";button.textContent=emoji+" "+label;
    button.addEventListener("click",()=>{
      if(label==="Sentar no sofá"){const o=scene.querySelector(".room-sofa");if(o){pose(o,false);}}
      if(label==="Descansar"){const o=[...scene.querySelectorAll(".room-bed")].find(n=>n.getClientRects().length);if(o){pose(o,true);}}
      $("place-feedback").textContent=feedback;$("world-hint").textContent=feedback;
    });
    items.append(button);
  });
  $("place-overlay").classList.remove("hidden");
  if(place==="pets"){
    if(enterIndex!==null&&roomActors.has(enterIndex))activeActor=roomActors.get(enterIndex);
    for(const [i,a] of roomActors){if(!characters[i]?.location?.style&&a!==avatar)a.style.setProperty("left",(71-((i+1)%4)*6)+"%","important");}
    const petList=i=>roomActors.has(i)&&characters[i]?ownedPets(characters[i],i):[];
    psUI=setupPetShop(scene,{
      breeds:petBreeds,art:petArt,
      owners:()=>Array.from(roomActors.keys(),idx=>({idx,name:characters[idx]?.name||"Personagem"})),
      active:()=>actorIndex(activeActor),
      setActive:i=>{if(roomActors.has(i)){activeActor=roomActors.get(i);$("world-character").value=String(i);}},
      pets:petList,
      giveBack:(i,id)=>returnPetToShop(i,id,scene),
      adopt:async(i,breed)=>{
        if(!roomActors.has(i)||!characters[i]||!Object.hasOwn(petBreeds,breed))return null;
        const list=petList(i);if(list.length>=3)return null;
        const p={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),breed};
        list.push(p);
        try{await saveCharacters();}catch(error){const at=list.indexOf(p);if(at>=0)list.splice(at,1);throw error;}
        syncCityPets();return p;
      },
      care:async(i,id,action)=>{
        const p=petList(i).find(x=>x.id===id);if(!p)return "Escolha um dos seus pets.";
        const key=i+":"+p.id;
        if(action==="walk"){
          const old=p.stay,held=p.inArms;delete p.stay;delete p.inArms;
          try{if(old||held)await saveCharacters();}catch(error){if(old)p.stay=old;if(held)p.inArms=held;throw error;}
          syncCityPets();
        }
        const token=cityPets.get(key);
        if(!token||token.parentElement!==scene||!scene._petShop)return "Esse pet ficou em outro lugar. Toque em Chamar.";
        playPetCare(scene,token,action);
        const name=petBreeds[petBreed(p.breed)].name;
        return {feed:name+" ganhou um lanchinho!",wash:name+" tomou banho!",play:name+" brincou com a bolinha!",walk:name+" está seguindo você."}[action];
      }
    });
    scene._petShop=psUI;cwFitPetShopActors(scene);syncCityPets();
  }
  if(place==="camp"){
    for(const [idx,a] of roomActors)campTrail?.restore(a,characters[idx]?.location?.campTerrain);
    campTrail?.refresh();
  }
  if(place==="market"){
    marketUI=setupMarket(scene,()=>roomActors.get(actorIndex(activeActor))===activeActor&&activeActor.getClientRects().length?activeActor:null);
    cwFitMarketActors(scene);
    requestAnimationFrame(()=>cwFitMarketActors(scene));
  }
  if(place==="shop"||place==="bemol"){cwFitBoutiqueActors(scene);requestAnimationFrame(()=>cwFitBoutiqueActors(scene));}
  // Restaura coordenadas somente após o cenário ficar visível.
  scene.querySelectorAll("[data-message]").forEach((o,i)=>{if(!o.dataset.homeFurniture&&!o.classList.contains("room-pickable")&&!o.matches(".room-window")&&Array.isArray(layout[i]))o.style.translate=(Number(layout[i][0])*scene.clientWidth||0)+"px "+(Number(layout[i][1])*scene.clientHeight||0)+"px";});
  scene._syncTableLamp?.();
  scene._syncHomeFurniture?.();
  restorePortable(scene);
  petMess?.refresh();
  $("close-place").focus();
}
function closePlace(){const leavingVisit=cwVisit?.entered&&$("place-scene").dataset.place===cwVisit.place?cwVisit:null;closeRoomWardrobe();closeEmotionMenu();$("place-scene")._disposeRoom?.();$("place-scene")._saveResidents?.();$("place-scene")._saveResidents=null;refreshStreetActors();restorePortable(sky);$("place-scene")._disposeRoom=null;cleanupRoom=()=>{};$("place-overlay").classList.add("hidden");if(leavingVisit){for(const c of characters)if(c.location?.place===leavingVisit.place)delete c.location;cwVisit=null;saveCharacters().catch(console.error);refreshStreetActors();}if(onlineSession){clearOnlineActors();if(district==="home")renderPlots();renderOnline();}$("world-viewport").focus();}
$("close-place").addEventListener("click",closePlace);
$("place-overlay").addEventListener("click",event=>{if(event.target===$("place-overlay"))closePlace();});
// Acesso direto aos locais: funciona mesmo quando o toque no desenho do prédio falha.
function cwSelectedWorldIndex(){
 const value=$("world-character").value;
 return value!==""&&characters[Number(value)]?Number(value):cwPrimaryIndex();
}
function cwOpenSelectedVenue(place,index=cwSelectedWorldIndex()){
 const ch=characters[index];
 const location=ch?.location?.place;
 // Browsing an interior is not a transfer. No other street actor is a fallback.
 return openPlace(place,ch&&!location?index:null,location===place?index:null);
}
function openCityVenue(place){return cwOpenSelectedVenue(place);}
const placeShortcuts=document.createElement("div");
placeShortcuts.className="place-shortcuts";
placeShortcuts.setAttribute("aria-label","Entrar nos locais da cidade");
[["🏡 Casa de Luna","house1"],["👗 Lojinha","shop"],["🏠 Casa da Amizade","house2"],["🌷 Casinha do Jardim","house3"],["🎠 Parque","park"],["🏕️ Acampamento","camp"],["🛒 Mercadinho","market"],["📺 Bemol","bemol"],["🎁 Érica Bijuterias","erica"],["🏫 Escola","school"],["✂️ Salão","salon"],["🐾 Pet shop","pets"]].forEach(([label,place])=>{
  const button=document.createElement("button");
  button.type="button";
  button.className="place-shortcut";button.dataset.destination=place;
  button.textContent=label;
  button.addEventListener("click",()=>openCityVenue(place));
  placeShortcuts.append(button);
});
document.querySelector(".world-bottom").prepend(placeShortcuts);
const boutiqueBuilding=document.querySelector(".town-shop");
boutiqueBuilding.classList.add("cb-town");
boutiqueBuilding.innerHTML=boutiqueFacade+'<span class="shop-door" aria-hidden="true"></span>';
document.querySelector(".cw-town-pets").innerHTML=petFacade+'<span class="extra-door" aria-hidden="true"></span>';
document.querySelector(".cw-town-salon").innerHTML=salonFacade+'<span class="extra-door" aria-hidden="true"></span>';
document.querySelector(".cw-town-market").innerHTML=marketFacade+'<span class="extra-door" aria-hidden="true"></span>';
const bemolBuilding=document.createElement("div");
bemolBuilding.className="cw-town-bemol";
bemolBuilding.dataset.venue="bemol";
bemolBuilding.innerHTML=bemolFacade+'<span class="extra-door" aria-hidden="true"></span>';
for(const key of ["left","top","width","height"]){
 const n=bemolDoorPosition[key];
 bemolBuilding.style.setProperty("--bm-door-"+key,typeof n==="number"?(n<=1?n*100:n)+"%":n);
}
const campBuilding=document.createElement("div");
campBuilding.className="cw-town-camp";
campBuilding.dataset.venue="camp";
campBuilding.innerHTML=campFacade+'<span class="extra-door" aria-hidden="true"></span>';
const ericaBuilding=document.createElement("div");
ericaBuilding.className="cw-town-erica";
ericaBuilding.dataset.venue="erica";
ericaBuilding.innerHTML='<img draggable="false" alt="" src="assets/erica-fachada.webp"><span class="extra-door" aria-hidden="true"></span>';
sky.querySelector(".world-town").append(bemolBuilding,ericaBuilding,campBuilding);
const buildings=[[".house-one","house1"],[".town-shop","shop"],[".house-two","house2"],[".house-three","house3"],[".cw-town-park","park"],[".cw-town-camp","camp"],[".cw-town-market","market"],[".cw-town-bemol","bemol"],[".cw-town-erica","erica"],[".cw-town-salon","salon"],[".cw-town-pets","pets"],[".cw-town-school","school"]];
for(const [selector,place] of buildings){
  if(!Object.hasOwn(demoHomeIds,place))continue;
  const element=document.querySelector(selector);
  element.classList.add("hm-town-house");element.dataset.homePlace=place;
  const nameplate=element.querySelector(".cw-home-nameplate");
  element.innerHTML=townHomeMarkup(demoHomeIds[place],"house-door");
  if(nameplate)element.append(nameplate);
}
buildings.forEach(([selector,place])=>{
  const building=document.querySelector(selector);
  building.setAttribute("role","button");
  building.tabIndex=0;
  building.setAttribute("aria-label","Entrar em "+placeData[place].title);
  if(place==="park")building.dataset.venue=place;
  building.addEventListener("click",()=>openCityVenue(place));
  building.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openCityVenue(place);}});
});
$("world-action").addEventListener("click",()=>{
  const spots=[{x:205,place:"house1"},{x:755,place:"shop"},{x:1145,place:"house2"},{x:1585,place:"house3"},{x:1920,place:"park"},{x:2180,place:"market"},{x:2440,place:"salon"},{x:2700,place:"pets"}];
  const nearest=spots.reduce((best,item)=>Math.abs(worldX-item.x)<Math.abs(worldX-best.x)?item:best);
  if(Math.abs(worldX-nearest.x)<150)openCityVenue(nearest.place);
  else $("world-hint").textContent="✨ Caminhe até uma casa ou à lojinha e toque no prédio para entrar!";
});

function cwUpdateTime(){const night=Math.floor(Date.now()/900000)%2===1;sky.classList.toggle("cw-night",night);immersiveWorld.classList.toggle("cw-world-night",night);document.documentElement.classList.toggle("cw-sky-night",night);}cwUpdateTime();setInterval(cwUpdateTime,10000);

/* Pets follow their owners, without intercepting character dragging. */


const petBreeds={"golden":{"name":"Golden Retriever","fur":"#e5b56d","ear":"#b77b43"},"pug":{"name":"Pug","fur":"#d9b58e","ear":"#66514a"},"beagle":{"name":"Beagle","fur":"#f6e5cf","ear":"#a96a40"},"poodle":{"name":"Poodle","fur":"#f1dfd0","ear":"#c8a78d"},"husky":{"name":"Husky","fur":"#b5c4d0","ear":"#65798c"},"dachshund":{"name":"Dachshund","fur":"#b77b50","ear":"#78462e"},"shih":{"name":"Shih-tzu","fur":"#f4e9d9","ear":"#ad8d75"},"cat":{"name":"Gatinho","fur":"#c4b4d5","ear":"#9784ad"},"cat-orange":{"name":"Gato laranja","fur":"#efb16b","ear":"#b86d36"},"cat-white":{"name":"Gato branco","fur":"#fffaf2","ear":"#c9bdb5"},"cat-black":{"name":"Gato preto","fur":"#53515d","ear":"#302d39"},"cat-gray":{"name":"Gato cinza","fur":"#b6bdc8","ear":"#747d8d"}};
function petBreed(value){return value==="🐶"?"golden":value==="🐱"?"cat":petBreeds[value]?value:"golden";}
function petArt(value){const k=petBreed(value),d=petBreeds[k];return '<span class="cw-pet-art" data-breed="'+k+'" style="--fur:'+d.fur+';--ear:'+d.ear+'"><i class="pet-tail"></i><i class="pet-body"></i><i class="pet-paws"></i><i class="pet-head"><b></b><b></b><em></em></i></span>';}
const cityPets=new Map();
const actorFacingPositions=new WeakMap();
function syncActorFacing(){document.querySelectorAll(".world-player[data-character-index],.room-avatar").forEach(actor=>{if(!actor.getClientRects().length)return;const x=actor.offsetLeft,old=actorFacingPositions.get(actor);if(old!==undefined&&Math.abs(x-old)>1)actor.dataset.facing=x<old?"left":"right";actorFacingPositions.set(actor,x);});}
setInterval(syncActorFacing,50);
function ownedPets(ch,idx){
 if(!ch)return [];
 if(!Array.isArray(ch.pets)){const old=ch.pet||localStorage.getItem("cw-pet-"+(currentUser?.uid||"demo")+"-"+idx);ch.pets=old?[{id:"legacy-"+idx,breed:petBreed(old),...(ch.petStay?{stay:ch.petStay}:{})}]:[];delete ch.pet;delete ch.petStay;}
 return ch.pets;
}
const returningPets=new Set();
async function returnPetToShop(i,id,scene){
 const ch=characters[i],list=ownedPets(ch,i),pet=list.find(p=>p.id===id),key=i+":"+id;
 if(!pet||returningPets.has(key)||scene.dataset.place!=="pets")return;
 returningPets.add(key);
 try{
   if(!await gameConfirm("Devolver "+petBreeds[petBreed(pet.breed)].name+" ao Pet Shop?"))return;
   if(characters[i]!==ch||scene.dataset.place!=="pets"||$("place-overlay").classList.contains("hidden"))return;
   const before=ownedPets(ch,i);if(!before.some(p=>p.id===id))return;
   ch.pets=before.filter(p=>p.id!==id);
   try{await saveCharacters();}
   catch(error){ch.pets=before;scene._petShop?.say("Não foi possível devolver. Tente de novo.");return;}
   localStorage.removeItem("cw-pet-"+(currentUser?.uid||"demo")+"-"+i);
   scene._petShop?.say("Pet devolvido ao Pet Shop.");
 }finally{returningPets.delete(key);scene._petShop?.refresh();syncCityPets();}
}
function syncCityPets(){
 if($("world-screen").classList.contains("hidden"))return;
 const inside=!$("place-overlay").classList.contains("hidden"),container=inside?$("place-scene"):sky,place=inside?container.dataset.place:"street";
 const active=new Set(),actors=[...container.querySelectorAll(".world-player[data-character-index]")].filter(a=>a.getClientRects().length);
 characters.forEach((ch,idx)=>ownedPets(ch,idx).forEach((record,slot)=>{
 const key=idx+":"+record.id,parked=record.stay,actor=actors.find(a=>actorIndex(a)===idx);
 if(parked?(parked.district!==district||(parked.place||"street")!==place||((parked.level==="upper")!==(container.dataset.houseLevel==="upper"))):!actor)return;
 active.add(key);let pet=cityPets.get(key);
 if(!pet){pet=document.createElement("div");pet.className="cw-follow-pet";pet.dataset.owner=idx;pet.innerHTML=petArt(record.breed);cityPets.set(key,pet);
 let drag=null;
 pet.addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:parseFloat(pet.style.left)||0,bottom:parseFloat(pet.style.bottom)||8,moved:false};pet.setPointerCapture(e.pointerId);});
 pet.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;if(!drag.moved)return;pet.dataset.dragging="1";const host=pet.parentElement;pet.style.left=Math.max(0,Math.min(host.clientWidth-48,drag.left+e.clientX-drag.x))+"px";pet.style.bottom=Math.max(0,Math.min(host.clientHeight-38,drag.bottom-e.clientY+drag.y))+"px";});
 const finish=async e=>{if(!drag)return;const moved=drag.moved;drag=null;delete pet.dataset.dragging;if(e.type==="pointercancel")return;const owner=characters[idx],list=ownedPets(owner,idx),rec=list.find(p=>p.id===record.id);if(!rec)return;const host=pet.parentElement,loc=host===$("place-scene")?host.dataset.place:"street";
 if(moved){const carrier=[...host.querySelectorAll(".world-player[data-character-index]")].find(a=>actorIndex(a)===idx&&hit(e.clientX,e.clientY,a.getBoundingClientRect()));if(carrier&&!list.some(p=>p!==rec&&p.inArms)){delete rec.stay;rec.inArms=true;saveCharacters().catch(console.error);syncCityPets();portableFeedback("Animal no colo!");return;}const target=loc==="pets"?host.querySelector("[data-pet-return]"):null;
 if(target&&hit(e.clientX,e.clientY,target.getBoundingClientRect())){await returnPetToShop(idx,rec.id,host);return;}
 delete rec.inArms;rec.stay={district,place:loc,...(host.dataset.houseLevel==="upper"?{level:"upper"}:{}),x:parseFloat(pet.style.left)||0,y:parseFloat(pet.style.bottom)||8};
 saveCharacters().catch(console.error);return;}

 document.querySelectorAll(".cw-pet-menu").forEach(n=>n.remove());const menu=document.createElement("div");menu.className="cw-pet-menu";menu.style.left=pet.style.left;menu.style.bottom=(parseFloat(pet.style.bottom)+45)+"px";const button=document.createElement("button");button.type="button";button.textContent=rec.stay?"Me seguir":"Ficar aqui";button.onclick=ev=>{ev.stopPropagation();if(rec.stay)delete rec.stay;else rec.stay={district,place:loc,...(host.dataset.houseLevel==="upper"?{level:"upper"}:{}),x:parseFloat(pet.style.left)||0,y:parseFloat(pet.style.bottom)||8};saveCharacters().catch(console.error);menu.remove();};menu.append(button);const hold=document.createElement("button");hold.textContent=rec.inArms?"Colocar no chão":"Pegar no colo";hold.onclick=ev=>{ev.stopPropagation();if(rec.inArms)delete rec.inArms;else{if(list.some(p=>p!==rec&&p.inArms)){portableFeedback("Já tem um animal no colo!");return;}delete rec.stay;rec.inArms=true;}saveCharacters().catch(console.error);menu.remove();syncCityPets();};menu.append(hold);host.append(menu);setTimeout(()=>menu.remove(),7000);};
 pet.addEventListener("pointerup",finish);pet.addEventListener("pointercancel",finish);pet.addEventListener("click",e=>e.stopPropagation());
 }
 const arriving=pet.parentElement!==container||pet.dataset.scene!==district+":"+place;if(arriving){pet.style.transition="none";container.append(pet);pet.dataset.scene=district+":"+place;}if(pet.dataset.dragging)return;
 const breed=petBreed(record.breed);pet.dataset.kind=breed.startsWith("cat")?"cat":"dog";
 const b=container.getBoundingClientRect(),r=actor?.getBoundingClientRect(),left=actor?.dataset.facing==="left";
 const holding=!!record.inArms&&!!actor&&!parked;pet.classList.toggle("pet-in-arms",holding);
 const x=Math.max(0,Math.min(container.clientWidth-48,holding?r.left-b.left+r.width*.48-20:parked?parked.x:left?r.right-b.left+5+slot*43:r.left-b.left-40-slot*43)),y=holding?b.bottom-r.top-r.height*.77:parked?(parked.y??96):Math.max(8,b.bottom-r.bottom+4+slot*8);
 const prev=Number(pet.dataset.x);if(!parked&&actor?.dataset.facing)pet.dataset.facing=actor.dataset.facing;pet.classList.toggle("pet-moving",!holding&&!arriving&&Number.isFinite(prev)&&Math.abs(prev-x)>2);pet.dataset.x=String(x);pet.style.left=x+"px";pet.style.bottom=y+"px";if(arriving){void pet.offsetWidth;pet.style.removeProperty("transition");}
 }));
 for(const [key,pet] of cityPets)if(!active.has(key)){pet.remove();cityPets.delete(key);}
}
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".cw-pet-menu"))document.querySelectorAll(".cw-pet-menu").forEach(menu=>menu.remove());},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".cw-pet-menu").forEach(menu=>menu.remove());});
setInterval(syncCityPets,90);
function cwAnchorLapPet(pet,actor,host){
 const b=host.getBoundingClientRect(),canvas=actor.querySelector(".cw-modular-canvas"),r=(canvas||actor).getBoundingClientRect(),sx=b.width/Math.max(1,host.clientWidth),sy=b.height/Math.max(1,host.clientHeight);if(!sx||!sy||!r.height)return;
 const modular=canvas&&actor.classList.contains("cw-modular"),body=actor.querySelector(".player-body")?.getBoundingClientRect(),sitting=actor.classList.contains("room-sitting");
 const x=modular?r.left+r.width*.50:body?body.left+body.width*.5:r.left+r.width*.5;
 const y=modular?r.top+r.height*(sitting?.65:.57):body?body.top+body.height*.55:r.top+r.height*.57;
 pet.style.left=((x-b.left)/sx-pet.offsetWidth/2)+"px";
 pet.style.bottom=((b.bottom-y)/sy-pet.offsetHeight/2)+"px";
 
}
function trackLapPets(){
 for(const pet of cityPets.values()){
  if(!pet.classList.contains("pet-in-arms")||pet.dataset.dragging)continue;
  const host=pet.parentElement;if(!host)continue;
  const actor=host.querySelector('.world-player[data-character-index="'+pet.dataset.owner+'"]');
  if(!actor||!actor.getClientRects().length)continue;
  cwAnchorLapPet(pet,actor,host);
 }
 for(const pet of onlineActors.values()){if(!pet.classList.contains("cw-online-pet")||!pet.classList.contains("pet-in-arms"))continue;const actor=onlineActors.get(pet.dataset.carrierKey);if(actor?.parentElement===pet.parentElement)cwAnchorLapPet(pet,actor,pet.parentElement);}
 requestAnimationFrame(trackLapPets);
}
requestAnimationFrame(trackLapPets);



const districts={
 home:{name:"Bairro residencial",places:["house1","house2","house3"],width:1800},
 commerce:{name:"Centro comercial",places:["shop","market","bemol","erica","school"],width:2470},
 leisure:{name:"Parque e lazer",places:["park","camp"],width:1100},
 services:{name:"Bairro de serviços",places:["salon","pets"],width:1000}
};
let district="home";
const mapDialog=document.createElement("dialog");mapDialog.className="cw-district-map";mapDialog.innerHTML='<header><strong>Mapa da cidade</strong><button type="button" aria-label="Fechar mapa">×</button></header><div class="cw-map-grid"></div>';
document.body.append(mapDialog);mapDialog.querySelector("header button").onclick=()=>mapDialog.close();
const mapButton=document.createElement("button");mapButton.type="button";mapButton.className="button button-light";mapButton.textContent="🗺️ Mapa";(document.querySelector(".world-actions")||document.querySelector(".world-bottom")).append(mapButton);
const districtLabel=document.createElement("span");districtLabel.className="cw-district-label";document.querySelector(".world-bottom").prepend(districtLabel);
function travelDistrict(key){
 sky.querySelector(".cw-pet-menu")?.remove();district=key;const d=districts[key];sky.dataset.district=key;sky.style.width=d.width+"px";districtLabel.textContent=d.name;
 buildings.forEach(([sel,place])=>{document.querySelector(sel).style.display=d.places.includes(place)?"":"none";});
 placeShortcuts.querySelectorAll("button").forEach(b=>b.hidden=!d.places.includes(b.dataset.destination));
 const viewport=$("world-viewport");
 const selected=$("world-character").value;
 const first=selected===""?cwPrimaryIndex():Number(selected);
 let center=null;
 if(key==="leisure"){
   const skyRect=sky.getBoundingClientRect();
   const park=sky.querySelector(".cw-town-park").getBoundingClientRect();
   const camp=sky.querySelector(".cw-town-camp").getBoundingClientRect();
   center=(park.right+camp.left)/2-skyRect.left;
 }
 sky.querySelectorAll(".world-player[data-character-index]").forEach((actor,i)=>{
   standCityActor(actor);
   const offset=Number(actor.dataset.characterIndex)-first;
   const x=center===null?100+i*85:clamp(center-actor.offsetWidth/2+offset*50,0,sky.clientWidth-actor.offsetWidth);
   actor.style.left=x+"px";actor.style.bottom=streetGroundBottom()+"px";
   if(actor===cityPlayer)worldX=x;
 });
 mapDialog.close();
 viewport.scrollLeft=center===null?0:Math.max(0,center-viewport.clientWidth/2);
 viewport.focus({preventScroll:true});
}
for(const [key,d] of Object.entries(districts)){const b=document.createElement("button");b.type="button";b.className="cw-map-tile map-"+key;b.innerHTML='<div class="cw-map-art"><i></i><i></i><i></i></div><strong>'+d.name+'</strong>';b.onclick=()=>travelDistrict(key);mapDialog.querySelector(".cw-map-grid").append(b);}
mapButton.onclick=()=>{mapDialog.querySelectorAll(".cw-map-tile").forEach(b=>b.classList.toggle("current",b.classList.contains("map-"+district)));mapDialog.showModal();};
sky.dataset.district="home";sky.style.width="1800px";districtLabel.textContent=districts.home.name;buildings.forEach(([sel,place])=>{document.querySelector(sel).style.display=districts.home.places.includes(place)?"":"none";});placeShortcuts.querySelectorAll("button").forEach(b=>b.hidden=!districts.home.places.includes(b.dataset.destination));


/* Illustrated rotating island */
const planetGrid=mapDialog.querySelector(".cw-map-grid");
planetGrid.classList.add("cw-planet","cw-art-island");
planetGrid.innerHTML='<div class="cw-island-rotor"><img draggable="false" alt="Mapa ilustrado de Celine World" src="https://i.imgur.com/4VOzAcc.png"><div class="cw-island-water"></div><div class="cw-island-spark spark-one"></div><div class="cw-island-spark spark-two"></div></div><div class="cw-island-cloud cloud-one"></div><div class="cw-island-cloud cloud-two"></div>';
const rotor=planetGrid.querySelector(".cw-island-rotor");
for(const [key,d] of Object.entries(districts)){const b=document.createElement("button");b.type="button";b.className="cw-island-zone zone-"+key;b.setAttribute("aria-label",d.name);b.title=d.name;b.onclick=()=>travelDistrict(key);rotor.append(b);}

const planetControls=document.createElement("div");planetControls.className="cw-planet-controls";planetControls.textContent="Toque no bairro que deseja visitar";mapDialog.append(planetControls);
mapButton.addEventListener("click",()=>{planetGrid.classList.toggle("planet-night",sky.classList.contains("cw-night"));rotor.querySelectorAll(".cw-island-zone").forEach(b=>b.classList.toggle("current",b.classList.contains("zone-"+district)));});

/* v113: isolated public street presence, authenticated players only */
let onlineSession=null;
const onlineActors=new Map();
const onlineButton=document.createElement("button");onlineButton.id="enter-online-world";onlineButton.type="button";onlineButton.className="button button-primary";
onlineButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4c5 4.7 5 12.5 0 17.2-5-4.7-5-12.5 0-17.2Z"/></svg><span>Mundo online</span>';
$("enter-world").before(onlineButton);
const onlineStatus=document.createElement("span");onlineStatus.className="cw-online-status";onlineStatus.hidden=true;onlineStatus.setAttribute("role","status");document.querySelector(".world-topline").append(onlineStatus);
const reconnectNotice=document.createElement("div");
reconnectNotice.className="cw-online-reconnect";reconnectNotice.hidden=true;reconnectNotice.setAttribute("role","status");
reconnectNotice.textContent="Reconectando ao mundo online…";
$("world-screen").append(reconnectNotice);
function cwShowOnlineStatus(session,count){
 const active=session.connected&&session.reading&&session.published;
 const label=active?"🌐 "+count+" online":session.hadConnection?"🌐 Reconectando…":"🌐 Conectando…";
 if(onlineStatus.textContent!==label)onlineStatus.textContent=label;
 reconnectNotice.hidden=active||!session.hadConnection;
}
function clearOnlineActors(){for(const actor of onlineActors.values()){actor._remoteSleepEffect?.remove();actor.remove();}onlineActors.clear();}
function stopOnline(){if(cwVisit?.entered)closePlace();cwVisit=null;cwGrants={};cwHomePlace="";const session=onlineSession;onlineSession=null;onlineStatus.hidden=true;reconnectNotice.hidden=true;clearOnlineActors();if(!session)return;clearInterval(session.timer);session.unsubscribe?.();session.connection?.();if(session.disconnect||session.published)set(session.node,null).then(()=>session.disconnect?.cancel()).catch(console.error);}
function publicAppearance(c){const out={};const jewels=jewelryState(c.ericaJewelry);if(Object.keys(jewels).length)out.ericaJewelry=jewels;for(const key of ["name","age","skin","hair","hairColor","outfit","model","sex","eyeStyle"])if(typeof c[key]==="string")out[key]=c[key].slice(0,40);if(c.customV1)out.customV1=true;if(c.salonHairTint===true)out.salonHairTint=true;if(c.wardrobe&&typeof c.wardrobe==="object")out.wardrobe=Object.fromEntries(Object.entries(c.wardrobe).filter(([k,v])=>typeof v==="string").slice(0,30));return out;}
function cwAlignSofa(actor,sofa,slot,host){
 const b=host.getBoundingClientRect(),r=sofa.getBoundingClientRect(),sx=b.width/Math.max(1,host.clientWidth),sy=b.height/Math.max(1,host.clientHeight);
 const x=r.left+r.width*(slot===0?.25:.75),y=sofa.querySelector("i")?.getBoundingClientRect().bottom??(r.top+r.height*.6);
 actor.style.setProperty("transition","none","important");
 if(!actor.style.left)actor.style.setProperty("left",((x-b.left)/Math.max(1,b.width)*100)+"%","important");
 const q=actor.getBoundingClientRect(),canvas=actor.querySelector(".cw-modular-canvas"),torso=actor.querySelector(".player-body"),c=canvas?.getBoundingClientRect();
 const hip=c&&actor.classList.contains("cw-modular")?c.top+c.height*478/640:torso?.getBoundingClientRect().bottom??(q.top+q.height*.72);
 actor.style.setProperty("left",(actor.offsetLeft+(x-q.left-q.width/2)/Math.max(.01,sx))+"px","important");
 const bottom=(parseFloat(getComputedStyle(actor).bottom)||0)+(hip-y)/Math.max(.01,sy);if(Math.abs((parseFloat(actor.style.bottom)||0)-bottom)>.5)actor.style.setProperty("bottom",bottom+"px","important");
}

function cwAlignDiningSeat(actor,chair,scene){
 const b=scene.getBoundingClientRect(),r=chair.getBoundingClientRect();
 if(!r.width||!b.width)return;
 actor.style.setProperty("transition","none","important");
 const pin=chair.querySelector(".cw-dining-pin")?.getBoundingClientRect();
 const center=pin?pin.left+pin.width/2:r.left+r.width/2;
 actor.style.setProperty("left",((center-b.left)/b.width*100)+"%","important");
 const q=actor.getBoundingClientRect(),canvas=actor.querySelector(".cw-modular-canvas")?.getBoundingClientRect();
 const actorCenter=q.left+q.width/2;
 const left=(parseFloat(getComputedStyle(actor).left)||actor.offsetLeft)+(center-actorCenter)*scene.clientWidth/b.width;
 actor.style.setProperty("left",left+"px","important");
 const torso=actor.querySelector(".player-body")?.getBoundingClientRect();
 const hip=actor.classList.contains("cw-modular")&&canvas?canvas.top+canvas.height*478/640:torso?.bottom??(q.top+q.height*.72);
 const target=pin?pin.top+pin.height/2:r.top+r.height*.35;
 const bottom=(parseFloat(getComputedStyle(actor).bottom)||0)+(hip-target)*scene.clientHeight/Math.max(1,b.height);
 actor.style.setProperty("bottom",bottom+"px","important");
}
function cwPlatePoint(scene,slot){
 const i=kitchenTableSlots.indexOf(slot);
 if(i<0)return null;
 return ()=>{
   const plate=scene.querySelectorAll(".home-dining-slot")[i];
   const r=plate?.getBoundingClientRect();
   return r?.width?{x:r.left+r.width/2,y:r.top+r.height*.58}:null;
 };
}
function cwPlayTableFood(actor,text,slot){
 if(consumeFood(actor,text,"table-"+slot,cwPlatePoint(actor.parentElement,slot))){
   actor._tableFood={text,slot,until:Date.now()+mealDuration};
 }
}

const cwSpeechMessages=new Map();
function cwSpeechBubble(actor,msg){
 const until=Number(msg?.until),now=Date.now();
 const bubbles=[...actor.querySelectorAll(".cw-speech-bubble")];
 if(!msg||typeof msg.text!=="string"||!Number.isFinite(until)||until<=now||until>now+20000){bubbles.forEach(n=>n.remove());clearTimeout(actor._cwSpeechTimer);actor._cwSpeech=null;actor._cwSpeechUntil=0;return;}
 let bubble=bubbles.shift();bubbles.forEach(n=>n.remove());
 if(!bubble){bubble=document.createElement("span");bubble.className="cw-speech-bubble";actor.append(bubble);}
 actor._cwSpeech=bubble;
 const value=Array.from(msg.text).slice(0,60).join("");if(bubble.textContent!==value)bubble.textContent=value;
 if(actor._cwSpeechUntil!==until){clearTimeout(actor._cwSpeechTimer);actor._cwSpeechUntil=until;actor._cwSpeechTimer=setTimeout(()=>{if(actor._cwSpeechUntil===until)cwSpeechBubble(actor,null);},Math.max(0,until-now));}
}
function cwInitSpeech(){
 const world=$("world-screen");if(!world||world.querySelector(".cw-speech-button"))return;
 const btn=document.createElement("button");btn.type="button";btn.className="cw-speech-button";btn.setAttribute("aria-label","Conversar");btn.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 5h22v17H15l-7 6v-6H5z" fill="#fff" stroke="#75649c" stroke-width="2.5" stroke-linejoin="round"/><circle cx="11" cy="13" r="1.6" fill="#75649c"/><circle cx="16" cy="13" r="1.6" fill="#75649c"/><circle cx="21" cy="13" r="1.6" fill="#75649c"/></svg>';
 const form=document.createElement("form");form.className="cw-speech-form";form.hidden=true;form.innerHTML='<input type="text" maxlength="60" placeholder="Digite uma mensagem..." aria-label="Mensagem curta" autocomplete="off"><button type="submit">Enviar</button><button type="button" aria-label="Fechar">×</button>';
 world.append(btn,form);const input=form.querySelector("input");let target=null;
 btn.onclick=()=>{const inside=!$("place-overlay").classList.contains("hidden"),room=inside?$("place-scene"):sky,host=inside?(room.querySelector(".cw-bathroom")||room):room;const index=$("world-character").value;const actors=[...host.querySelectorAll(".world-player[data-character-index]")].filter(a=>a.getClientRects().length&&getComputedStyle(a).display!=="none");target=actors.find(a=>a.dataset.characterIndex===index)||actors[0];if(!target){feedback("Selecione um personagem!");return;}form.hidden=false;input.focus();};
 form.querySelector('button[type="button"]').onclick=()=>{form.hidden=true;input.blur();};
 form.addEventListener("submit",e=>{e.preventDefault();const value=input.value.trim();if(!value||!target?.isConnected)return;const msg={text:value.slice(0,60),until:Date.now()+6500};const index=target.dataset.characterIndex;cwSpeechMessages.set(index,msg);cwSpeechBubble(target,msg);setTimeout(()=>{if(cwSpeechMessages.get(index)===msg)cwSpeechMessages.delete(index);},6600);input.value="";form.hidden=true;input.blur();});
 setInterval(()=>{world.querySelectorAll(".world-player[data-character-index]").forEach(a=>cwSpeechBubble(a,cwSpeechMessages.get(a.dataset.characterIndex)));if(world.classList.contains("hidden"))form.hidden=true;},250);
}
function cwRemoteStreetBottom(actor,host,ground,offset){
 // Use the sender's full ground offset. Only clip where the avatar actually
 // reaches the viewer's scene boundary, not at a fixed distance from the road.
 return clamp(ground+(Number(offset)||0),0,Math.max(0,host.clientHeight-actor.getBoundingClientRect().height));
}
function renderOnline(){const session=onlineSession;if(!session)return;const inside=!$("place-overlay").classList.contains("hidden"),room=inside?$("place-scene"):sky,bathView=inside?room.querySelector(".cw-bathroom"):null,host=bathView||room,place=inside?room.dataset.place:"street";const seen=new Set();let count=1;const ground=inside?0:streetGroundBottom();
for(const [uid,record] of Object.entries(session.snapshot||{})){if(uid===session.uid||!record||Date.now()-Number(record.updated)>30000)continue;count++;if(record.district!==district)continue;
for(const [i,c] of Object.entries(record.actors||{}).filter(([k])=>/^\d+$/.test(k)).slice(0,5)){if(!c||!c.look||!Number.isFinite(c.x)||(c.place||"street")!==place||Boolean(c.bathroom)!==Boolean(bathView)||inside&&((c.houseLevel==="upper")!==(room.dataset.houseLevel==="upper")))continue;const key=uid+":"+i;seen.add(key);let actor=onlineActors.get(key);if(!actor){actor=cityPlayer.cloneNode(true);actor.removeAttribute("id");actor.removeAttribute("data-character-index");for(const attr of Array.from(actor.attributes))if(attr.name.startsWith("data-"))actor.removeAttribute(attr.name);actor.className="world-player cw-online-actor";actor.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));actor.querySelectorAll(".room-held,.cw-speech-bubble").forEach(n=>n.remove());actor.style.cssText="";onlineActors.set(key,actor);}const sceneKey=district+":"+place+(bathView?":bathroom":"");const snapPosition=actor.parentElement!==host||actor.dataset.onlineScene!==sceneKey; if(snapPosition){actor._sofaSeatKey=null;actor.style.setProperty("transition","none","important");actor.dataset.onlineScene=sceneKey;}if(actor.parentElement!==host)host.append(actor);actor.classList.toggle("room-avatar",inside);if(inside&&c.houseLevel==="upper")actor.dataset.houseLevel="upper";else delete actor.dataset.houseLevel;if(inside&&place==="pets"){actor.style.removeProperty("scale");actor.style.removeProperty("transform");actor.style.setProperty("top","auto","important");}else if(inside){const local=host.querySelector(".room-avatar[data-character-index]");const transform=local?getComputedStyle(local).transform:"none";let scale=.78;try{if(transform!=="none"){const m=new DOMMatrixReadOnly(transform);scale=Math.hypot(m.a,m.b)||.78;}}catch{}actor.style.setProperty("transform","translateX(-50%) scale("+(c.pose==="sleep"?.65:scale)+")"+(c.pose==="sleep"?" rotate(-90deg)":""),"important");if(place==="market"||place==="shop"||place==="bemol")actor.style.removeProperty("scale");else actor.style.setProperty("scale",local?getComputedStyle(local).scale:"none","important");actor.style.setProperty("top","auto","important");}else{actor.style.removeProperty("transform");actor.style.removeProperty("scale");actor.style.removeProperty("top");}const look=JSON.stringify(c.look);if(actor.dataset.look!==look){applyWorldCharacter(c.look,actor);actor.dataset.look=look;}if(place==="park"&&(c.ride==="swing"||c.ride==="seesaw"||c.ride==="trampoline")){actor.dataset.remoteRide=c.ride;actor.dataset.remoteSide=String(c.rideSide||0);}else{delete actor.dataset.remoteRide;delete actor.dataset.remoteSide;}if(!actor.dataset.remoteRide&&!(!inside&&c.pose==="sit"&&c.bench&&document.getElementById(c.bench))&&!(inside&&c.pose==="sit"&&Number.isInteger(c.sofaIndex)&&c.sofaIndex>=0&&host.querySelectorAll(".room-sofa")[c.sofaIndex]))actor.style.setProperty("left",Math.max(0,Math.min(host.clientWidth-40,c.x*(!inside&&district==="home"?2900:host.clientWidth)))+"px","important");if(!actor.dataset.remoteRide&&!(!inside&&c.pose==="sit"&&c.bench&&document.getElementById(c.bench))&&!(inside&&c.pose==="sit"&&Number.isInteger(c.sofaIndex)&&c.sofaIndex>=0&&host.querySelectorAll(".room-sofa")[c.sofaIndex])){const bottom=inside?Math.max(0,Math.min(host.clientHeight*.8,(Number(c.y)||0)*host.clientHeight)):cwRemoteStreetBottom(actor,host,ground,c.y);if(place==="pets")cwConfinePetShopActor(actor,host,bottom);else if(place==="market"&&inside)cwConfineMarketActor(actor,host,bottom);else if((place==="shop"||place==="bemol")&&inside)cwConfineBoutiqueActor(actor,host,bottom);else actor.style.setProperty("bottom",bottom+"px","important");}const previousX=Number(actor.dataset.remoteX),previousY=Number(actor.dataset.remoteY);const moved=!snapPosition&&Number.isFinite(previousX)&&(Math.abs(c.x-previousX)*host.clientWidth>1||Math.abs((Number(c.y)||0)-previousY)*(inside?host.clientHeight:1)>1);actor.dataset.remoteX=String(c.x);actor.dataset.remoteY=String(Number(c.y)||0);if(snapPosition||c.pose==="sit"||c.pose==="sleep"){clearTimeout(actor._remoteWalkTimer);actor.classList.remove("cw-drag-walking");}else if(moved){actor.classList.add("cw-drag-walking");clearTimeout(actor._remoteWalkTimer);actor._remoteWalkTimer=setTimeout(()=>actor.classList.remove("cw-drag-walking"),240);}actor.classList.toggle("cw-actor-bathing",!!bathView&&c.bathing===true);actor.classList.toggle("camp-water-actor",place==="camp"&&c.bathing===true);cwSpeechBubble(actor,c.speech);actor.dataset.emotion=emotions.some(([key])=>key===c.emotion)?c.emotion:"neutral";actor.dataset.facing=c.facing==="left"?"left":"right";actor.classList.toggle("room-sitting",c.pose==="sit");actor.classList.toggle("room-sleeping",c.pose==="sleep");if(place==="school"&&c.pose==="sit"){const q=(actor.querySelector(".cw-modular-canvas")||actor).getBoundingClientRect();const center=q.left+q.width/2;let chosenDesk=null;for(const desk of host.querySelectorAll("[data-school-desk]")){const d=desk.getBoundingClientRect();if(Math.abs(center-d.left-d.width/2)<d.width*.24){chosenDesk=desk.dataset.schoolDesk;break;}}if(chosenDesk)actor.dataset.schoolSeat=chosenDesk;else delete actor.dataset.schoolSeat;}else delete actor.dataset.schoolSeat;if(inside&&c.pose==="sit"&&Number.isInteger(c.sofaIndex)&&c.sofaIndex>=0){const sofa=host.querySelectorAll(".room-sofa")[c.sofaIndex];if(sofa){actor.dataset.sofaIndex=String(c.sofaIndex);actor.dataset.sofaSeat=String(c.sofaSeat);const sr=sofa.getBoundingClientRect(),hr=host.getBoundingClientRect();const seatKey=[c.sofaIndex,c.sofaSeat,host.clientWidth,host.clientHeight,Math.round(sr.left-hr.left),Math.round(sr.top-hr.top),Math.round(sr.width),Math.round(sr.height),actor.dataset.look].join("|");actor.style.setProperty("transition","none","important");actor.style.setProperty("animation","none","important");actor.style.setProperty("transform","translateX(-50%) scale(.78)","important");actor.style.removeProperty("scale");if(actor._sofaSeatKey!==seatKey){cwAlignSofa(actor,sofa,c.sofaSeat,host);actor._sofaSeatKey=seatKey;}}}else{delete actor.dataset.sofaIndex;delete actor.dataset.sofaSeat;actor._sofaSeatKey=null;actor.style.removeProperty("animation");}
if(inside&&c.pose==="sleep"){
actor.style.setProperty("transition","none","important");actor.style.removeProperty("scale");actor.style.setProperty("transform","translateX(-50%) scale(.78) rotate(-90deg)","important");
const b=host.getBoundingClientRect(),sx=b.width/Math.max(1,host.clientWidth),sy=b.height/Math.max(1,host.clientHeight);
const beds=[...host.querySelectorAll(".room-bed,.camp-tent")].filter(n=>n.getClientRects().length);
const bed=beds.sort((a,d)=>Math.abs(a.getBoundingClientRect().left+a.getBoundingClientRect().width/2-b.left-c.x*b.width)-Math.abs(d.getBoundingClientRect().left+d.getBoundingClientRect().width/2-b.left-c.x*b.width))[0];
if(bed){const p=bed.querySelector(".bed-pillow")?.getBoundingClientRect(),r=bed.getBoundingClientRect(),canvas=actor.querySelector(".cw-modular-canvas"),face=actor.querySelector(".player-face");const q=(canvas&&actor.classList.contains("cw-modular")?canvas:face||actor).getBoundingClientRect();const hx=q.left+q.width*(canvas&&actor.classList.contains("cw-modular")?177/640:.5),hy=q.top+q.height*.5;const tx=p?p.left+p.width/2:r.left+r.width*.2,ty=p?p.top+p.height/2:r.top+r.height*.45;actor.style.setProperty("left",(actor.offsetLeft+(tx-hx)/Math.max(.01,sx))+"px","important");actor.style.setProperty("bottom",((parseFloat(actor.style.bottom)||0)+(hy-ty)/Math.max(.01,sy))+"px","important");}
else{const r=actor.getBoundingClientRect();actor.style.setProperty("bottom",((parseFloat(actor.style.bottom)||0)+(r.bottom-(b.bottom-(Number(c.y)||0)*b.height))/Math.max(.01,sy))+"px","important");}
}else if(!snapPosition&&!(inside&&c.pose==="sit"&&Number.isInteger(c.sofaIndex)&&c.sofaIndex>=0))actor.style.removeProperty("transition");if(!inside&&c.pose==="sit"&&c.bench){const bench=document.getElementById(c.bench);if(bench&&sky.contains(bench)){actor.dataset.cityBench=c.bench;actor.dataset.benchSlot=String(c.slot);actor.style.setProperty("transition","none","important");actor.style.setProperty("animation","none","important");cwAlignStreetBench(actor,bench,Number(c.slot));if(!actor._benchFrame)actor._benchFrame=requestAnimationFrame(()=>{actor._benchFrame=null;if(actor.isConnected&&actor.dataset.cityBench===bench.id&&actor.classList.contains("room-sitting"))cwAlignStreetBench(actor,bench,Number(actor.dataset.benchSlot));});}}else{delete actor.dataset.cityBench;delete actor.dataset.benchSlot;}if(inside&&c.pose==="sleep"){
let z=actor._remoteSleepEffect;
if(!z||!z.isConnected||z.parentElement!==host){z?.remove();z=document.createElement("span");z.className="cw-sleep-zzz";z.setAttribute("aria-hidden","true");z.innerHTML="<i>Z</i><i>z</i><i>z</i>";host.append(z);actor._remoteSleepEffect=z;}
const b=host.getBoundingClientRect(),q=actor.querySelector(".cw-modular-canvas")?.getBoundingClientRect()||actor.getBoundingClientRect();
z.style.left=((q.left+q.width*.27-b.left)*host.clientWidth/Math.max(1,b.width))+"px";z.style.top=Math.max(0,(q.top+q.height*.25-b.top)*host.clientHeight/Math.max(1,b.height)-22)+"px";
}else{actor._remoteSleepEffect?.remove();actor._remoteSleepEffect=null;}
const chair=inside&&!bathView&&c.pose==="sit"&&diningSeats.includes(c.diningSeat)?host.querySelector('[data-dining-seat="'+c.diningSeat+'"]'):null;
if(chair){actor.dataset.diningSeat=c.diningSeat;cwAlignDiningSeat(actor,chair,host);}else delete actor.dataset.diningSeat;
if(inside&&c.mealEffect?.until>Date.now()&&c.mealEffect.until<Date.now()+5000&&actor._lastMeal!==c.mealEffect.until&&edibleItems.has(c.mealEffect.text)){
 actor._lastMeal=c.mealEffect.until;
 if(!bathView)mealVisual(actor,c.mealEffect.text,{source:cwPlatePoint(host,c.mealEffect.slot),elapsed:Math.max(0,mealDuration-(c.mealEffect.until-Date.now()))});
}
renderRemoteBags(actor,c.shoppingBags,c.clothingBag);
if(snapPosition){void actor.offsetWidth;if(c.pose!=="sleep"&&!(!inside&&c.pose==="sit"&&c.bench)&&!(inside&&c.pose==="sit"&&Number.isInteger(c.sofaIndex)&&c.sofaIndex>=0))actor.style.removeProperty("transition");}}
for(const [i,p] of Object.entries(record.actors?.pets?.list||{}).slice(0,25)){if(!p||!Number.isFinite(p.x)||(p.place||"street")!==place||bathView||inside&&((p.houseLevel==="upper")!==(room.dataset.houseLevel==="upper")))continue;const key=uid+":pet:"+i;seen.add(key);let pet=onlineActors.get(key);if(!pet){pet=document.createElement("div");pet.className="cw-follow-pet cw-online-pet";onlineActors.set(key,pet);}if(pet.parentElement!==host)host.append(pet);const breed=petBreed(p.breed);if(pet.dataset.breed!==breed){pet.innerHTML=petArt(breed);pet.dataset.breed=breed;pet.dataset.kind=breed.startsWith("cat")?"cat":"dog";}pet.style.left=Math.max(0,Math.min(host.clientWidth-48,p.x*host.clientWidth))+"px";pet.style.bottom=Math.max(0,Math.min(host.clientHeight-20,(Number(p.y)||0)*host.clientHeight))+"px";pet.dataset.facing=p.facing==="left"?"left":"right";pet.classList.toggle("pet-in-arms",!!p.holding);pet.dataset.carrierKey=uid+":"+String(p.owner??0);if(!inside&&!p.holding&&Number.isFinite(p.groundY))pet.style.bottom=(streetGroundBottom()+p.groundY)+"px";if(p.holding){const carrier=onlineActors.get(pet.dataset.carrierKey);if(carrier?.parentElement===host)cwAnchorLapPet(pet,carrier,host);}pet.classList.toggle("pet-moving",!!p.moving);}
}
for(const [key,actor] of onlineActors)if(!seen.has(key)){actor._remoteSleepEffect?.remove();actor.remove();onlineActors.delete(key);}cwShowOnlineStatus(session,count);}
function collectPublicActors(room,inside){
 const actors={};
 const sources=inside?[[sky,false],[room,true]]:[[sky,false]];
 for(const [root,inRoom] of sources)for(const actor of root.querySelectorAll(".world-player[data-character-index]")){
   const i=actor.dataset.characterIndex,character=characters[Number(i)];
   if(!character||!actor.getClientRects().length||getComputedStyle(actor).display==="none"||
      (!inRoom&&character.location?.place))continue;
   const place=inRoom?room.dataset.place:"street",actorBath=inRoom?actor.closest(".cw-bathroom"):null;
   const host=actorBath||root,b=host.getBoundingClientRect(),r=actor.getBoundingClientRect();
   const bags=shoppingBagMask(Number(i)),cb=readBoutiqueBag(character);
   const clothingBag=cb?(cb.hand==="left"?2:1)+(cb.paid?2:0):0;
   actors[i]={...(bags?{shoppingBags:bags}:{}),...(clothingBag?{clothingBag}:{}),speech:cwSpeechMessages.get(i)?.until>Date.now()?cwSpeechMessages.get(i):null,look:publicAppearance(character),emotion:actor.dataset.emotion||"neutral",place,...(inRoom&&actor.dataset.houseLevel==="upper"?{houseLevel:"upper"}:{}),bathroom:!!actorBath,...(inRoom&&actor.dataset.diningSeat&&actor.classList.contains("room-sitting")?{diningSeat:actor.dataset.diningSeat}:{}),...(inRoom&&actor._tableFood?.until>Date.now()?{mealEffect:actor._tableFood}:{}),bathing:(!!actorBath&&actor.classList.contains("cw-actor-bathing"))||(place==="camp"&&actor.classList.contains("camp-water-actor")),sofaIndex:actor.classList.contains("room-sitting")&&actor.dataset.sofaIndex!==undefined?Number(actor.dataset.sofaIndex):-1,sofaSeat:Number(actor.dataset.sofaSeat)||0,x:inRoom?(r.left+r.width/2-b.left)/Math.max(1,b.width):actor.offsetLeft/(district==="home"?2900:Math.max(1,host.clientWidth)),y:inRoom?(b.bottom-r.bottom)/Math.max(1,b.height):(parseFloat(actor.style.bottom)||0)-streetGroundBottom(),facing:actor.dataset.facing||"right",pose:actor.classList.contains("room-sleeping")?"sleep":actor.classList.contains("room-sitting")?"sit":"stand",ride:actor.dataset.parkRide||"",rideSide:Number(actor.dataset.seesaw)||0,bench:actor.dataset.cityBench||"",slot:Number(actor.dataset.benchSlot)||0};
 }
 return actors;
}
function startOnline(){
 if(!currentUser||!db||!onValue){gameAlert("Entre na sua conta para jogar online.");return;}
 stopOnline();
 const uid=currentUser.uid,node=ref(db,"publicWorld/v1/"+uid);
 const session={uid,node,snapshot:{},connected:false,ready:false,reading:false,published:false,hadConnection:false,last:"",sent:0,readAt:0,writeAt:0,readDelay:1000,writeDelay:1000,epoch:0};
 onlineSession=session;session.homeArrivalPending=true;onlineStatus.hidden=false;cwShowOnlineStatus(session,0);
 const live=()=>onlineSession===session&&currentUser?.uid===uid;
 // Transport errors must never switch the player to the individual map or dispose the open home.
 const delay=(channel,error)=>{
   const key=channel+"Delay";session[channel+"At"]=Date.now()+session[key];
   session[key]=Math.min(15000,session[key]*2);
   session.hadConnection=true;cwShowOnlineStatus(session,0);
   console.warn("Mundo online ("+channel+"):",error);
 };
 function watchPresence(){
   let failed=false;
   const unsubscribe=onValue(ref(db,"publicWorld/v1"),snap=>{
     if(!live())return;
     session.reading=true;session.readDelay=1000;session.snapshot=snap.val()||{};
     renderOnline();if(!session.connected)return;
     $("place-scene")._dining?.reconcile();cwCheckVisits();cwSyncVisitLayout();cwApplyLampRequests();
   },error=>{
     if(!live())return;
     failed=true;session.unsubscribe=null;session.reading=false;delay("read",error);
   });
   if(!failed)session.unsubscribe=unsubscribe;
 }
 function watchConnection(){
   session.connection=onValue(ref(db,".info/connected"),snap=>{
     if(!live())return;
     const connected=!!snap.val();
     if(session.connected===connected)return;
     session.connected=connected;session.epoch++;
     session.ready=false;session.published=false;session.hadConnection=true;
     session.writeAt=0;session.writeDelay=1000;
     cwShowOnlineStatus(session,0);
   },error=>{
     if(!live())return;
     session.connection=null;session.connected=false;session.epoch++;
     session.ready=false;session.published=false;
     session.connectAt=Date.now()+5000;
     session.hadConnection=true;cwShowOnlineStatus(session,0);
     console.warn("Conexão com o mundo online:",error);
   });
 }
 watchConnection();watchPresence();
 session.timer=setInterval(async()=>{
   if(onlineSession!==session)return;
   if(!live()||$("world-screen").classList.contains("hidden")){stopOnline();return;}
   if(!session.connection&&Date.now()>=(session.connectAt||0))watchConnection();
   if(!session.unsubscribe&&Date.now()>=session.readAt)watchPresence();
   renderOnline();
   if(!session.connected||session.busy||Date.now()<session.writeAt)return;
   const epoch=session.epoch;
   session.busy=true;
   try{
     if(!session.ready){
       const disconnect=onDisconnect(node);
       session.disconnect=disconnect;
       await disconnect.remove();
       if(!live()||session.epoch!==epoch)return;
       session.ready=true;session.last="";
     }
     const inside=!$("place-overlay").classList.contains("hidden"),room=$("place-scene"),host=inside?room:sky,place=inside?room.dataset.place:"street";const actors=collectPublicActors(room,inside);const pets={};let pi=0;for(const pet of cityPets.values()){if(pet.parentElement!==host||!pet.getClientRects().length)continue;const breed=pet.querySelector(".cw-pet-art")?.dataset.breed;if(!breed)continue;pets[pi++]={breed,place,...(inside&&room.dataset.houseLevel==="upper"?{houseLevel:"upper"}:{}),owner:Number(pet.dataset.owner)||0,groundY:(parseFloat(pet.style.bottom)||0)-streetGroundBottom(),x:(parseFloat(pet.style.left)||0)/Math.max(1,host.clientWidth),y:(parseFloat(pet.style.bottom)||0)/Math.max(1,host.clientHeight),facing:pet.dataset.facing||"right",holding:pet.classList.contains("pet-in-arms"),moving:pet.classList.contains("pet-moving")};}if(pi)actors.pets={list:pets};cwVisitPayload(actors,place,inside);const payload={district,actors};const hash=JSON.stringify(payload);if(hash===session.last&&Date.now()-session.sent<10000)return;
     await set(node,{...payload,updated:serverTimestamp()});
     if(!live()||session.epoch!==epoch)return;
     session.last=hash;session.sent=Date.now();session.published=true;session.writeDelay=1000;
   }catch(error){
     if(live()&&session.epoch===epoch){session.published=false;delay("write",error);}
   }finally{session.busy=false;}
 },100);
}
onlineButton.addEventListener("click",()=>{if(!currentUser){gameAlert("Entre na sua conta para jogar online.");return;}if(!characters.length){gameAlert("Crie um personagem primeiro.");return;}enterWorld(true);startImmersive();startOnline();cwLoadLeaseSettings(currentUser.uid).catch(console.error);});
$("enter-world").addEventListener("click",stopOnline);$("leave-world").addEventListener("click",stopOnline);
function cwCancelHomeArrival(){if(onlineSession)onlineSession.homeArrivalPending=false;}
$("world-screen").addEventListener("pointerdown",cwCancelHomeArrival,true);
$("world-screen").addEventListener("keydown",cwCancelHomeArrival,true);

/* v118 residential foundation: ten persistent plots, one claim per account */

let residentialPlots={},residentialUnsub=null,residentialUid=null;
let cwLeaseEpoch=0,cwLeaseOffset=null,cwLeaseArchive=null,cwLeaseArchiveUnsub=null,cwLeaseOffsetUnsub=null,cwLeaseSetFor=null,cwLeaseJob=null;
let cwLeaseTouchAt=0,cwLeaseTouchBusy=false;
function cwLeaseClock(){return cwLeaseOffset===null?null:Date.now()+cwLeaseOffset;}
function cwLeaseState(rec){return leaseStatus(rec,cwLeaseEpoch,cwLeaseClock());}
function cwIsPlotAvailable(rec){return !rec||cwLeaseState(rec).available;}
function cwResetLeaseSettings(){
 cwLeaseArchiveUnsub?.();cwLeaseOffsetUnsub?.();
 cwLeaseArchiveUnsub=null;cwLeaseOffsetUnsub=null;cwLeaseEpoch=0;cwLeaseOffset=null;cwLeaseArchive=null;cwLeaseSetFor=null;cwLeaseJob=null;cwLeaseTouchAt=0;
 const note=$("cw-lease-notice");if(note)note.hidden=true;
}
function cwLeaseDate(value){return new Intl.DateTimeFormat("pt-BR",{dateStyle:"long",timeStyle:"short"}).format(value);}
function cwLeaseNotice(plots){
 const note=$("cw-lease-notice");
 if(!note)return;
 const own=Object.values(plots||{}).find(row=>row?.owner===currentUser?.uid);
 const state=cwLeaseState(own);
 let text="";
 if(cwLeaseEpoch&&(state.warning||state.available&&own||cwLeaseArchive)){
  if(state.warning)text="Seu terreno fica disponível em "+cwLeaseDate(state.expires)+" se você não entrar no Mundo online. Entrar renova o prazo.";
  else text="Sua casa e a decoração estão guardadas. No Mundo online, escolha um terreno livre para restaurá-las.";
 }
 note.textContent=text;note.hidden=!text;
}
async function cwLoadLeaseSettings(uid){
 if(!db||!uid||currentUser?.uid!==uid)return;
 if(cwLeaseSetFor!==uid){cwResetLeaseSettings();cwLeaseSetFor=uid;}
 if(cwLeaseJob)return cwLeaseJob;
 const job=(async()=>{
  const allowed=async path=>{try{return (await get(ref(db,path))).val();}catch{return null;}};
  const enabled=await allowed(leasePath+"/leaseEnabled");
  if(currentUser?.uid!==uid||enabled!==true)return;
  const epochRef=ref(db,leasePath+"/leaseEpoch");
  const original=await allowed(leasePath+"/leaseEpoch");
  const epoch=original||(await runTransaction(epochRef,old=>old===null?serverTimestamp():undefined)).snapshot.val();
  if(currentUser?.uid!==uid||!Number.isFinite(epoch)||epoch<=0)return;
  cwLeaseEpoch=epoch;
  const [offset,archive,plots]=await Promise.all([allowed(".info/serverTimeOffset"),allowed(leasePath+"/restores/"+uid),allowed(leasePath+"/plots")]);
  if(currentUser?.uid!==uid)return;
  if(typeof offset==="number")cwLeaseOffset=offset;
  cwLeaseArchive=archive;
  if(!cwLeaseOffsetUnsub)cwLeaseOffsetUnsub=onValue(ref(db,".info/serverTimeOffset"),snap=>{if(currentUser?.uid===uid&&typeof snap.val()==="number"){cwLeaseOffset=snap.val();cwLeaseNotice(onlineSession?residentialPlots:plots);}});
  if(!cwLeaseArchiveUnsub)cwLeaseArchiveUnsub=onValue(ref(db,leasePath+"/restores/"+uid),snap=>{
    if(currentUser?.uid!==uid)return;cwLeaseArchive=snap.val();if(onlineSession)cwLeaseNotice(residentialPlots);
  });
  cwLeaseNotice(plots);
  if(onlineSession){renderPlots();cwRenewPlotIfOnline();}
 })();
 cwLeaseJob=job;try{await job;}finally{if(cwLeaseJob===job)cwLeaseJob=null;}
}
function cwRenewPlotIfOnline(){
 const session=onlineSession,uid=session?.uid,now=cwLeaseClock();
 if(!session?.ready||!uid||!cwLeaseEpoch||now===null||document.visibilityState!=="visible"||cwLeaseTouchBusy||now<cwLeaseTouchAt)return;
 const owned=Object.entries(residentialPlots).find(([,rec])=>rec?.owner===uid);
 if(!owned||cwIsPlotAvailable(owned[1]))return;
 cwLeaseTouchAt=now+5*60_000;
 cwLeaseTouchBusy=true;
 runTransaction(ref(db,leasePath+"/plots/"+owned[0]),old=>{
   if(old?.owner!==uid||onlineSession!==session||cwIsPlotAvailable(old))return;
   return {...old,lastActive:serverTimestamp()};
 },{applyLocally:false}).catch(e=>console.error("Renovar terreno:",e)).finally(()=>cwLeaseTouchBusy=false);
}
function cwRestorePlot(){
 const uid=currentUser?.uid;
 return restorationSource(residentialPlots,cwLeaseArchive,uid,cwLeaseEpoch,cwLeaseClock());
}
async function cwClaimLeasePlot(i,model){
 const uid=currentUser?.uid;
 if(!uid||!onlineSession||cwLeaseClock()===null)return false;
 const [plotsSnap,archiveSnap]=await Promise.all([get(ref(db,leasePath+"/plots")),get(ref(db,leasePath+"/restores/"+uid))]);
 if(currentUser?.uid!==uid||!onlineSession)return false;
 const plots=plotsSnap.val()||{},archive=archiveSnap.val();
 const restore=restorationSource(plots,archive,uid,cwLeaseEpoch,cwLeaseClock());
 const patch=claimUpdate({plots,archive,uid,index:i,model,name:cwPrimaryName(),epoch:cwLeaseEpoch,now:cwLeaseClock(),stamp:serverTimestamp()});
 if(!patch)return false;
 await update(ref(db,leasePath),patch);
 if(restore&&currentUser?.uid===uid){
   const oldPlace="lot"+restore.plot;
   for(const c of characters){
     if(c.location?.place===oldPlace)delete c.location;
     for(const pet of c.pets||[])if(pet.stay?.place===oldPlace)pet.stay.place="lot"+i;
   }
   refreshStreetActors();saveCharacters().catch(console.error);
 }
 return true;
}

const plotLayer=document.createElement("div");plotLayer.className="cw-residential-plots";sky.append(plotLayer);
const plotDialog=document.createElement("dialog");plotDialog.className="cw-plot-dialog hm-house-dialog";document.body.append(plotDialog);
function cwPlotTitle(plot){
 const name=plot?.owner&&plot.owner===currentUser?.uid?cwPrimaryName()||plot.name:plot?.name;
 return cwHouseTitle(name);
}
function cwRefreshHomeIdentity(){
 const title=cwHouseTitle(cwPrimaryName());
 placeData.house1.title=title;
 const demoHouse=sky.querySelector(".house-one");
 demoHouse.setAttribute("aria-label","Entrar em "+title);
 demoHouse.querySelector(".cw-home-nameplate").textContent=title;
 const shortcut=placeShortcuts.querySelector('[data-destination="house1"]');
 if(shortcut)shortcut.textContent="🏡 "+title;
 const opened=$("place-scene").dataset.place;
 for(const [i,plot] of Object.entries(residentialPlots)){
   if(!plot?.owner)continue;
   placeData["lot"+i]={...placeData.house1,title:cwPlotTitle(plot),description:"Seu cantinho particular."};
 }
 if(opened==="house1"||/^lot[0-9]$/.test(opened||"")){
   const data=placeData[opened];if(data)$("place-title").textContent=data.title;
 }
}
const cwPendingPlotNames=new Map();
async function cwSyncOwnedPlotName(knownPlots){
 const uid=currentUser?.uid,name=cwPrimaryName();
 if(!uid||!db||!name)return;
 if(knownPlots&&!Object.values(knownPlots).some(p=>p?.owner===uid&&p.name!==name))return;
 const key=JSON.stringify([uid,name]);
 if(cwPendingPlotNames.has(key))return cwPendingPlotNames.get(key);
 const work=(async()=>{
   const records=knownPlots??(await get(ref(db,"residential/v1/plots"))).val()??{};
   if(currentUser?.uid!==uid||cwPrimaryName()!==name)return;
   const owned=Object.entries(records).find(([i,plot])=>/^\d$/.test(i)&&plot?.owner===uid);
   if(!owned||owned[1].name===name)return;
   await runTransaction(ref(db,"residential/v1/plots/"+owned[0]),old=>{
     if(!old||old.owner!==uid||old.name===name||currentUser?.uid!==uid||cwPrimaryName()!==name)return;
     return {...old,name};
   },{applyLocally:false});
 })();
 cwPendingPlotNames.set(key,work);
 try{await work;}finally{cwPendingPlotNames.delete(key);}
}

function houseGraphic(savedId){return houseFacade(homeArtIndex(savedId));}
function modelInfo(savedId){return houseModelInfo[homeArtIndex(savedId)];}
function homeCatalog(currentArt=-1){
 const tabs=document.createElement("div");tabs.className="hm-collections";
 tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Coleções de casas");
 const grid=document.createElement("div");grid.className="cw-house-models";
 const tabButtons=homeCollections.map(collection=>{
   const b=document.createElement("button");b.type="button";b.textContent=collection.name;
   tapSceneControl(b,()=>show(collection));tabs.append(b);return b;
 });
 let active=homeCollections.find(group=>group.ids.some(id=>homeArtIndex(id)===currentArt))||homeCollections[0];
 function show(collection){
   active=collection;grid.scrollTop=0;
   const ids=new Set(collection.ids);
   for(const b of grid.children)b.hidden=!ids.has(Number(b.dataset.homeModel));
   tabButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(homeCollections[i]===collection)));
 }
 function add(id,b){b.dataset.homeModel=id;b.hidden=!active.ids.includes(id);grid.append(b);}
 function lock(locked){tabButtons.forEach(b=>{b.disabled=locked;});}
 show(active);
 return {tabs,grid,add,lock};
}

function townHomeMarkup(savedId,doorClass){
 const door=modelInfo(savedId).door;
 const measures=[["x",door.left],["y",door.top],["w",door.width],["h",door.height]]
   .map(([axis,value])=>"--hm-door-"+axis+":"+value+"%").join(";");
 return `<span class="hm-facade-wrap" style="${measures}">${houseGraphic(savedId)}<span class="${doorClass}" aria-hidden="true"></span></span>`;
}

async function enterPrivateHome(i){const uid=currentUser?.uid,session=onlineSession,place="lot"+i,chosen=cwSelectedWorldIndex();if(!uid||!session||residentialPlots[i]?.owner!==uid||cwIsPlotAvailable(residentialPlots[i]))return;const storagePlace=leaseLayoutKey(residentialPlots[i],i);placeData[place]={...placeData.house1,title:cwPlotTitle(residentialPlots[i]),description:"Seu cantinho particular. Use o pincel para decorar."};try{const snap=await get(ref(db,"users/"+uid+"/homeLayout/"+storagePlace));if(snap.exists()){
 const key="celine-layout-v1-"+uid+"-"+storagePlace,cloud=snap.val();
 let local=null;try{local=JSON.parse(localStorage.getItem(key));}catch(_){}
 if(cloud&&typeof cloud==="object"&&local?.petMess?.updated>(cloud.petMess?.updated||0))cloud.petMess=local.petMess;
 localStorage.setItem(key,JSON.stringify(cloud));
}}catch(e){console.error(e);}if(currentUser?.uid!==uid||onlineSession!==session||residentialPlots[i]?.owner!==uid||cwIsPlotAvailable(residentialPlots[i])||chosen!==cwSelectedWorldIndex()||district!=="home")return;cwOpenSelectedVenue(place,chosen);}
function renderPlots(){const enabled=!!onlineSession&&district==="home";plotLayer.hidden=!enabled;for(const [selector,place] of buildings)if(/^house[123]$/.test(place))document.querySelector(selector).style.display=enabled?"none":district==="home"?"":"none";if(!enabled)return;sky.style.width="2900px";plotLayer.replaceChildren();for(let i=0;i<10;i++){const rec=cwIsPlotAvailable(residentialPlots[i])?null:residentialPlots[i],b=document.createElement("button");b.type="button";b.className="cw-residential-lot";b.dataset.lot=String(i);b.style.left=(35+i*280)+"px";b.classList.toggle("hm-owned-plot",!!rec);b.innerHTML=rec?townHomeMarkup(rec.model,"hm-plot-door"):vacantLotArt(i);const label=document.createElement("strong");label.textContent=rec?cwPlotTitle(rec):"Terreno "+(i+1);if(rec){label.className="cw-owner-tag";if(rec.owner===currentUser?.uid){label.classList.add("cw-owner-self");label.title=cwPlotTitle(rec);}}b.append(label);b.onclick=()=>choosePlot(i);plotLayer.append(b);}}
let cwOwnHomeOpening=null;
function choosePlot(i){
 if((cwOwnHomeOpening&&cwOwnHomeOpening.session===onlineSession)||!$("place-overlay").classList.contains("hidden"))return;
 const rec=cwIsPlotAvailable(residentialPlots[i])?null:residentialPlots[i];if(rec){if(rec.owner!==currentUser?.uid){cwRingDoor(i,rec);return;}showOwnedHome(i);return;}if(Object.values(residentialPlots).some(p=>p?.owner===currentUser?.uid&&!cwIsPlotAvailable(p))){gameAlert("Você já possui um terreno.");return;}const restore=cwLeaseEpoch&&cwRestorePlot();if(restore){
  plotDialog.replaceChildren();
  const title=document.createElement("h2");title.textContent="Restaurar sua casa";
  const detail=document.createElement("p");detail.textContent="Terreno "+(i+1)+". O modelo e a decoração que você guardou serão recuperados.";
  const preview=document.createElement("div");preview.innerHTML=houseGraphic(restore.model);
  const use=document.createElement("button");use.textContent="Restaurar neste terreno";
  const cancel=document.createElement("button");cancel.textContent="Voltar";cancel.onclick=()=>plotDialog.close();
  use.onclick=async()=>{use.disabled=true;try{
    if(await cwClaimLeasePlot(i,restore.model)){plotDialog.close();gameAlert("Casa restaurada neste terreno!");}
    else gameAlert("Este terreno não está mais disponível.");
  }catch(error){console.error(error);gameAlert("Não foi possível restaurar a casa. Atualize o mapa e tente novamente.");}finally{use.disabled=false;}};
  plotDialog.append(title,detail,preview,use,cancel);plotDialog.showModal();return;
 }plotDialog.replaceChildren();const heading=document.createElement("h2");heading.textContent="Escolha sua casa • Terreno "+(i+1);plotDialog.append(heading);const catalog=homeCatalog(),{grid}=catalog;offeredHomeIds.forEach(index=>{const m=modelInfo(index),b=document.createElement("button");b.innerHTML=houseGraphic(index);const t=document.createElement("strong");t.textContent=m.name;const tag=document.createElement("small");tag.textContent=(m.floors===2?"2 andares":"Térrea")+" · "+(m.porch?"Com varanda":"Sem varanda");b.title=m.description;b.append(t,tag);b.onclick=async()=>{if(!await gameConfirm("Construir "+m.name+" neste terreno gratuitamente?"))return;const uid=currentUser?.uid;if(!uid||!onlineSession)return;catalog.lock(true);grid.querySelectorAll("button").forEach(n=>n.disabled=true);try{if(cwLeaseEpoch){if(await cwClaimLeasePlot(i,index))plotDialog.close();else gameAlert("Terreno indisponível ou você já possui uma casa.");return;}const result=await runTransaction(ref(db,"residential/v1/plots/"+i),old=>{if(old!==null)return;return {owner:uid,model:index,name:cwPrimaryName()||"Morador"};});if(!result.committed)gameAlert("Terreno indisponível ou você já possui uma casa.");else plotDialog.close();}catch(e){console.error(e);gameAlert("Não foi possível reservar. Confira as regras do Firebase.");}finally{catalog.lock(false);grid.querySelectorAll("button").forEach(n=>n.disabled=false);}};catalog.add(index,b);});plotDialog.append(catalog.tabs,grid);const close=document.createElement("button");close.textContent="Voltar";close.onclick=()=>plotDialog.close();plotDialog.append(close);plotDialog.showModal();}
function cwCheckResidentialLocations(session){
 const uid=session.uid,scene=$("place-scene");
 const accessible=place=>{
   if(!/^lot[0-9]$/.test(place||""))return true;
   const plot=residentialPlots[Number(place.slice(3))];
   if(plot?.owner===uid)return true;
   const visit=cwVisit;
   return !!(plot?.owner&&visit?.entered&&visit.owner===plot.owner&&visit.place===place&&cwHostPresent(visit.owner,place)&&session.snapshot[visit.owner]?.actors?.home?.grants?.[uid]===visit.token);
 };
 const ejected=!$("place-overlay").classList.contains("hidden")&&!accessible(scene.dataset.place);
 if(ejected)closePlace();
 let changed=false;
 for(const c of characters)if(!accessible(c.location?.place)){delete c.location;changed=true;}
 if(changed){refreshStreetActors();syncCityPets();saveCharacters().catch(console.error);}
}
function cwFrameOnlineArrival(session){
 if(!session.homeArrivalPending)return;
 session.homeArrivalPending=false;
 if(district!=="home"||!$("place-overlay").classList.contains("hidden")||$("world-screen").classList.contains("hidden"))return;
 const yourLot=plotLayer.querySelector(".cw-owner-self")?.closest("[data-lot]");
 if(!yourLot)return; // No house: keep the regular public street spawn.
 const door=yourLot.querySelector(".hm-plot-door")||yourLot;
 const b=sky.getBoundingClientRect(),r=door.getBoundingClientRect();
 if(!b.width||!r.width)return;
 const center=(r.left+r.width*.5-b.left)*sky.clientWidth/b.width;
 const street=[...sky.querySelectorAll(".world-player[data-character-index]")].filter(a=>a.getClientRects().length);
 street.forEach((actor,i)=>{
   const spread=(i-(street.length-1)*.5)*Math.max(55,actor.offsetWidth*.82);
   const left=clamp(center-actor.offsetWidth*.5+spread,0,Math.max(0,sky.clientWidth-actor.offsetWidth));
   actor.style.left=left+"px";
   if(actor===cityPlayer)worldX=left;
 });
 city.scrollLeft=clamp(center-city.clientWidth*.5,0,Math.max(0,sky.clientWidth-city.clientWidth));
 syncCityPets();
}
setInterval(()=>{
 const uid=onlineSession?.uid||null;
 if(uid!==residentialUid){
   residentialUnsub?.();residentialUnsub=null;residentialUid=uid;residentialPlots={};cwLeaseTouchAt=0;
   if(uid)residentialUnsub=onValue(ref(db,"residential/v1/plots"),snap=>{
     const session=onlineSession;
     if(session?.uid!==uid||currentUser?.uid!==uid)return;
     residentialPlots=snap.val()||{};
     cwCheckResidentialLocations(session);cwRefreshHomeIdentity();renderPlots();cwFrameOnlineArrival(session);
     cwLeaseNotice(residentialPlots);cwRenewPlotIfOnline();cwSyncOwnedPlotName(residentialPlots).catch(error=>console.error("Nome da casa:",error));
   },e=>console.error("Terrenos:",e));
 }
 const enabled=!!uid&&district==="home";
 if(plotLayer.hidden===enabled||enabled&&sky.style.width!=="2900px")renderPlots();
 if(uid)cwRenewPlotIfOnline();
},250);
setInterval(()=>{if(cwLeaseEpoch&&onlineSession){renderPlots();cwLeaseNotice(residentialPlots);}},60_000);
plotLayer.hidden=true;

/* v122 owner-controlled release of residential property */
function showOwnedHomeStyle(i){
 const old=residentialPlots[i],uid=currentUser?.uid,session=onlineSession;
 if(!session||!uid||old?.owner!==uid||cwIsPlotAvailable(old))return;
 const shape=leaseLayoutKey(old,i),oldArt=homeArtIndex(old.model);
 plotDialog.replaceChildren();
 const title=document.createElement("h2");title.textContent="Trocar estilo da casa";
 const summary=document.createElement("p");summary.className="hm-style-summary";
 summary.textContent=offeredHomeIds.length+" estilos. Seu terreno, sua decoração e seu estoque ficam como estão.";
 const catalog=homeCatalog(oldArt);
 const status=document.createElement("p");status.className="hm-style-status";status.setAttribute("role","status");
 const row=document.createElement("div");row.className="hm-style-actions";
 const back=document.createElement("button");back.type="button";back.textContent="Cancelar";back.className="button button-light";
 const apply=document.createElement("button");apply.type="button";apply.textContent="Aplicar estilo";apply.className="button button-primary";
 let selectedModel=null,busy=false;
 const cards=offeredHomeIds.map(id=>{
   const model=modelInfo(id),same=homeArtIndex(id)===oldArt;
   const b=document.createElement("button");b.type="button";
   b.setAttribute("aria-label",model.name+(same?", estilo atual":""));
   const strong=document.createElement("strong");strong.textContent=model.name;
   const meta=document.createElement("small");meta.textContent=(model.floors===2?"2 andares":"Térrea")+" · "+(model.porch?"Com varanda":"Sem varanda");
   b.innerHTML=houseGraphic(id);b.append(strong,meta);
   if(same){const current=document.createElement("small");current.className="hm-style-current";current.textContent=" • Atual";meta.append(current);}
   tapSceneControl(b,()=>{if(busy)return;selectedModel=id;status.textContent=same?"Este já é o estilo da sua casa.":model.name+" · "+model.description;refresh();});
   catalog.add(id,b);return {id,b,same};
 });
 function refresh(){
   const isCurrent=selectedModel!==null&&homeArtIndex(selectedModel)===oldArt;
   for(const {id,b,same} of cards){b.disabled=busy;b.setAttribute("aria-pressed",String(selectedModel===null?same:id===selectedModel));}
   apply.disabled=busy||selectedModel===null||isCurrent;back.disabled=busy;catalog.lock(busy);
 }
 tapSceneControl(back,()=>{if(!busy)showOwnedHome(i);});
 tapSceneControl(apply,async()=>{
   if(busy||!offeredHomeIds.includes(selectedModel)||homeArtIndex(selectedModel)===oldArt)return;
   if(onlineSession!==session||currentUser?.uid!==uid){status.textContent="Entre no Mundo online de novo para salvar.";return;}
   const choice=selectedModel;
   busy=true;refresh();status.textContent="Salvando o novo estilo…";
   try{
     const result=await runTransaction(ref(db,leasePath+"/plots/"+i),saved=>{
       if(!saved||currentUser?.uid!==uid||onlineSession!==session||saved.owner!==uid||cwIsPlotAvailable(saved)||
          saved.model!==old.model||leaseLayoutKey(saved,i)!==shape)return;
       // Only the public model changes; do not touch the private save paths.
       return {...saved,model:choice};
     },{applyLocally:false});
     if(!result.committed){status.textContent="A casa mudou em outro lugar. Volte e abra o terreno de novo.";return;}
     if(currentUser?.uid!==uid||onlineSession!==session)return;
     residentialPlots={...residentialPlots,[i]:result.snapshot.val()};
     renderPlots();if(plotDialog.open&&plotDialog.contains(status))showOwnedHome(i,"Estilo atualizado! Sua decoração e seu estoque continuam no mesmo lugar.");
   }catch(error){
     status.textContent=String(error?.code||"").toLowerCase().includes("permission")?
       "A troca ainda não foi liberada neste servidor. Sua casa não mudou.":
       "Não foi possível confirmar a troca. Confira a conexão e abra o terreno de novo.";
   }finally{busy=false;refresh();}
 });
 const header=document.createElement("header");header.className="hm-catalog-heading";header.append(title,summary);
 row.append(status,back,apply);plotDialog.append(header,catalog.tabs,catalog.grid,row);plotDialog.scrollTop=0;refresh();
 if(!plotDialog.open)plotDialog.showModal();
}
function showOwnedHome(i,success=""){const rec=residentialPlots[i];if(!rec||rec.owner!==currentUser?.uid||cwIsPlotAvailable(rec))return;plotDialog.replaceChildren();const title=document.createElement("h2");title.textContent="🏡 "+cwPlotTitle(rec);plotDialog.append(title);const art=document.createElement("div");art.innerHTML=houseGraphic(rec.model);const subtitle=document.createElement("p");subtitle.textContent=modelInfo(rec.model).name+" · "+modelInfo(rec.model).description;plotDialog.append(art,subtitle);if(success){const note=document.createElement("p");note.className="hm-style-summary";note.setAttribute("role","status");note.textContent=success;plotDialog.append(note);}const enter=document.createElement("button");enter.textContent="Entrar na casa";enter.className="button button-primary";// Closing on pointerup lets the browser's click fall on a different plot
 // behind this dialog while the owner's layout is still loading.
 enter.addEventListener("click",async event=>{
   event.stopPropagation();
   if(!onlineSession||cwOwnHomeOpening?.session===onlineSession)return;
   const opening={session:onlineSession};cwOwnHomeOpening=opening;
   plotDialog.close();
   try{await enterPrivateHome(i);}
   finally{if(cwOwnHomeOpening===opening)cwOwnHomeOpening=null;}
 });const release=document.createElement("button");release.textContent="Liberar terreno";release.className="cw-release-home";tapSceneControl(release,async()=>{if(!await gameConfirm("Excluir sua casa e liberar este terreno para outro jogador? A decoração e o estoque da cozinha serão perdidos. Seus personagens e animais serão preservados."))return;const uid=currentUser?.uid,place="lot"+i;if(!uid||residentialPlots[i]?.owner!==uid)return;release.disabled=true;enter.disabled=true;try{const result=await runTransaction(ref(db,"residential/v1/plots/"+i),old=>old?.owner===uid?null:undefined);if(!result.committed){gameAlert("Não foi possível liberar este terreno.");return;}if(currentUser?.uid!==uid)return;if($("place-scene").dataset.place===place&&!$("place-overlay").classList.contains("hidden"))closePlace();for(const c of characters){if(c.location?.place===place)delete c.location;if(Array.isArray(c.pets))for(const p of c.pets)if(p.stay?.place===place)delete p.stay;}const storagePlace=leaseLayoutKey(rec,i);localStorage.removeItem("celine-layout-v1-"+uid+"-"+storagePlace);delete placeData[place];refreshStreetActors();plotDialog.close();const cleanup=await Promise.allSettled([set(ref(db,"users/"+uid+"/homeLayout/"+storagePlace),null),set(ref(db,"users/"+uid+"/kitchenStock/"+storagePlace),null),saveCharacters()]);if(cleanup.some(x=>x.status==="rejected"))gameAlert("Terreno liberado, mas parte da limpeza não foi sincronizada.");else gameAlert("Terreno liberado! Agora outro jogador pode adquiri-lo.");}catch(e){console.error(e);gameAlert("Não foi possível liberar o terreno. Confira as regras do Firebase.");}finally{release.disabled=false;enter.disabled=false;}});const close=document.createElement("button");close.textContent="Voltar";tapSceneControl(close,()=>plotDialog.close());const actions=document.createElement("div");actions.className="cw-home-actions";const restyle=document.createElement("button");restyle.type="button";restyle.className="hm-restyle-btn";restyle.textContent="Trocar estilo";tapSceneControl(restyle,()=>showOwnedHomeStyle(i));actions.append(enter,restyle,release,close);plotDialog.append(actions);if(!plotDialog.open)plotDialog.showModal();}

/* v123 in-game modal queue, no browser alert/confirm */
let gameNoticeQueue=[],gameNoticeActive=false;
function gameAlert(message){return enqueueGameNotice(message,false);}
function gameConfirm(message){return enqueueGameNotice(message,true);}
function enqueueGameNotice(message,confirming){return new Promise(resolve=>{gameNoticeQueue.push({message,confirming,resolve});showGameNotice();});}
function showGameNotice(){if(gameNoticeActive||!gameNoticeQueue.length)return;gameNoticeActive=true;const item=gameNoticeQueue.shift();const d=document.createElement("dialog");d.className="cw-game-notice";const title=document.createElement("h2");title.textContent=item.confirming?"♡ Confirmação":"✿ CELINE WORLD";const p=document.createElement("p");p.textContent=String(item.message);const actions=document.createElement("div");actions.className="cw-game-notice-actions";const ok=document.createElement("button");ok.textContent=item.confirming?"Confirmar":"OK";ok.className="cw-notice-ok";let finished=false;const finish=value=>{if(finished)return;finished=true;d.close();d.remove();gameNoticeActive=false;item.resolve(value);showGameNotice();};ok.onclick=()=>finish(true);if(item.confirming){const cancel=document.createElement("button");cancel.textContent="Cancelar";cancel.onclick=()=>finish(false);actions.append(cancel);}actions.append(ok);d.append(title,p,actions);d.addEventListener("cancel",e=>{e.preventDefault();finish(false);});(document.fullscreenElement||document.webkitFullscreenElement||document.body).append(d);d.showModal();}

function vacantLotArt(i){return '<svg class="cw-vacant-art" viewBox="0 0 240 147" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="120" cy="139" rx="111" ry="13" fill="#759c6a" opacity=".22"/><path d="M16 79 Q16 69 29 69 H211 Q224 69 224 79 L236 135 Q237 146 222 146 H18 Q3 146 4 135Z" fill="#a7d98c" stroke="#679d72" stroke-width="2.5"/><path d="M19 85 H221 L230 134 Q230 140 220 140 H20 Q10 140 11 134Z" fill="#c5e8a5"/><path d="M103 145 L110 97 H130 L148 145Z" fill="#e8c9a2" stroke="#c5a37e" stroke-width="1.5"/><g fill="#f6e4ca" stroke="#c7ac8e" stroke-width="1.2"><rect x="110" y="104" width="22" height="8" rx="4"/><rect x="108" y="116" width="29" height="9" rx="4"/><rect x="105" y="130" width="36" height="10" rx="5"/></g><g stroke="#bda58e" stroke-width="1.5" fill="#fff4dc"><path d="M15 81 H98 V88 H15Z M142 81 H225 V88 H142Z"/>'+[17,36,55,74,93,143,162,181,200,219].map(x=>'<path d="M'+x+' 94 V74 l5 -6 5 6 v20Z"/>').join('')+'</g><g fill="#79b778" stroke="#548f65" stroke-width="1.6"><path d="M12 116 Q3 102 16 98 Q15 84 30 88 Q43 84 47 100 Q58 102 50 116Z"/><path d="M190 116 Q181 102 194 98 Q193 84 208 88 Q221 84 225 100 Q236 102 228 116Z"/></g><g stroke="#7ca268" stroke-width="2">'+[25,46,191,214].map((x,k)=>'<path d="M'+x+' 132 v-13"/><circle cx="'+x+'" cy="118" r="5" fill="'+(k%2?'#f9d67b':'#f5a9c4')+'" stroke="#fff0dc"/><circle cx="'+x+'" cy="118" r="1.8" fill="#e2a35e" stroke="none"/>').join('')+'</g><g stroke="#9d775c" stroke-width="2.2" stroke-linejoin="round"><rect x="114" y="49" width="12" height="55" rx="3" fill="#c99b70"/><rect x="66" y="20" width="108" height="48" rx="10" fill="#fff2d9"/><rect x="71" y="25" width="98" height="38" rx="7" fill="#f9d9a3" stroke="#e4b981"/><path d="M110 20 l10 -10 10 10" fill="#f5a9c4"/></g><text x="120" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="15" fill="#805b54">À VENDA</text><text x="120" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="8" fill="#9b7560">SEU NOVO LAR</text><g fill="#82b977"><ellipse cx="66" cy="120" rx="7" ry="2"/><ellipse cx="174" cy="129" rx="8" ry="2"/><ellipse cx="83" cy="100" rx="5" ry="2"/></g></svg>';}

/* Keep display awake only while the world is visible. */
let cwWakeLock=null,cwWakePending=false;
async function cwSyncWakeLock(){const active= document.visibilityState==="visible"&&!$("world-screen").classList.contains("hidden");if(!active){const lock=cwWakeLock;cwWakeLock=null;if(lock&&!lock.released)await lock.release().catch(()=>{});return;}if(!navigator.wakeLock||cwWakePending||(cwWakeLock&&!cwWakeLock.released))return;cwWakePending=true;try{const lock=await navigator.wakeLock.request("screen");cwWakeLock=lock;lock.addEventListener("release",()=>{if(cwWakeLock===lock)cwWakeLock=null;});if(document.visibilityState!=="visible"||$("world-screen").classList.contains("hidden"))await lock.release();}catch(e){console.debug("Screen wake lock unavailable",e.name);}finally{cwWakePending=false;}}
new MutationObserver(cwSyncWakeLock).observe($("world-screen"),{attributes:true,attributeFilter:["class"]});document.addEventListener("visibilitychange",cwSyncWakeLock);document.addEventListener("pointerup",cwSyncWakeLock,{passive:true});cwSyncWakeLock();

/* v144 visits: handshake carried in each account's own public presence. */
let cwVisit=null,cwGrants={},cwHomePlace="",cwDoorBusy=false;
const cwSeenRequests=new Set();
function cwHostPresent(uid,place){const rec=onlineSession?.snapshot?.[uid];return !!rec&&Date.now()-Number(rec.updated)<30000&&rec.district==="home"&&Object.entries(rec.actors||{}).some(([k,v])=>/^\d+$/.test(k)&&v?.place===place);}
function cwOwnHome(){const place=$("place-scene").dataset.place;return onlineSession&&!$("place-overlay").classList.contains("hidden")&&/^lot[0-9]$/.test(place)&&residentialPlots[Number(place.slice(3))]?.owner===onlineSession.uid&&!cwIsPlotAvailable(residentialPlots[Number(place.slice(3))])&&$("place-scene").querySelector('.world-player[data-character-index]:not([style*="display: none"])')?place:"";}
function cwVisitPayload(actors,place,inside){const own=cwOwnHome();if(own!==cwHomePlace){cwHomePlace=own;cwGrants={};}if(own){let layout={};const storagePlace=leaseLayoutKey(residentialPlots[Number(own.slice(3))],own.slice(3));try{layout=JSON.parse(localStorage.getItem("celine-layout-v1-"+onlineSession.uid+"-"+storagePlace)||"{}");}catch(_){}if(layout?.petMess){const messes=layout.petMess.messes;delete layout.petMess;if(Array.isArray(messes)&&messes.length)layout.petMess={messes};}const scene=$("place-scene");const positions={};scene.querySelectorAll("[data-message]").forEach((o,i)=>{const p=(o.style.translate||"").match(/-?[\d.]+/g);if(p?.length>=2)positions[i]=[Number(p[0])/Math.max(1,scene.clientWidth),Number(p[1])/Math.max(1,scene.clientHeight)];});const lamp=scene.querySelector(".luna-table-lamp");actors.home={place:own,grants:cwGrants,layout,positions,lampLit:layout.lampLit!==false,...(scene._dining?{dining:scene._dining.shareTable()}:{} )};}if(cwVisit)actors.visit={owner:cwVisit.owner,place:cwVisit.place,token:cwVisit.token,...($("place-scene")._dining?.mealRequest()?{meal:$("place-scene")._dining.mealRequest()}:{}),...(cwVisit.lampRequest?{lampRequest:cwVisit.lampRequest}:{})};}
async function cwRingDoor(i,rec){if(onlineSession?.connected===false||onlineSession?.reading===false){gameAlert("Ainda estamos reconectando. Tente tocar a campainha daqui a pouco.");return;}const place="lot"+i;if(!cwHostPresent(rec.owner,place)){gameAlert("O morador não está em casa.");return;}if(cwVisit){gameAlert("Você já tem uma visita em andamento.");return;}const idx=cwSelectedWorldIndex();if(!characters[idx]||characters[idx].location?.place){gameAlert("Leve o personagem selecionado para a rua antes de visitar.");return;}if(!await gameConfirm("Tocar a campainha de "+(rec.name||"Morador")+"?"))return;if(!onlineSession||!cwHostPresent(rec.owner,place))return;cwVisit={owner:rec.owner,place,idx,token:Date.now().toString(36)+Math.random().toString(36).slice(2,8),time:Date.now(),entered:false};gameAlert("Campainha tocada! Aguarde a resposta.");}
async function cwCheckVisits(){const session=onlineSession;if(!session||session.connected===false||session.reading===false)return;const own=cwOwnHome();if(own!==cwHomePlace){cwHomePlace=own;cwGrants={};}if(cwVisit){const v=cwVisit,grant=session.snapshot[v.owner]?.actors?.home?.grants?.[session.uid];if(!cwHostPresent(v.owner,v.place)||grant==="no:"+v.token||(!v.entered&&Date.now()-v.time>60000)||(v.entered&&grant!==v.token)){if(v.entered){cwVisit=null;try{if(!$("place-overlay").classList.contains("hidden")&&$("place-scene").dataset.place===v.place)closePlace();}finally{for(const c of characters)if(c.location?.place===v.place)delete c.location;saveCharacters().catch(console.error);refreshStreetActors();cwVisitEndedToast();}}else{cwVisit=null;gameAlert(grant==="no:"+v.token?"O morador não aceitou a visita.":"O morador não está disponível.");}}else if(!v.entered&&grant===v.token){v.entered=true;placeData[v.place]={...placeData.house1,title:cwPlotTitle(residentialPlots[Number(v.place.slice(3))])};const idx=v.idx;if(idx!==cwSelectedWorldIndex()||!characters[idx]||characters[idx].location?.place||district!=="home"||!$("place-overlay").classList.contains("hidden")){cwVisit=null;gameAlert("A visita foi aceita. Com o mesmo personagem na rua, toque na campainha de novo para entrar.");return;}openPlace(v.place,idx,idx);}}
if(own)$("place-scene")._dining?.serveGuests(cwGrants);
if(!own||cwDoorBusy)return;for(const [uid,record] of Object.entries(session.snapshot||{})){const req=record?.actors?.visit;if(uid===session.uid||!req||req.owner!==session.uid||req.place!==own||typeof req.token!=="string"||Date.now()-Number(record.updated)>30000)continue;const key=uid+":"+req.token;if(cwSeenRequests.has(key))continue;cwSeenRequests.add(key);cwDoorBusy=true;const name=Object.values(record.actors).find(v=>v?.look)?.look?.name||"Um jogador";try{const ok=await gameConfirm(name+" tocou a campainha. Aceitar visita?");if(onlineSession===session&&cwOwnHome()===own)cwGrants[uid]=ok?req.token:"no:"+req.token;}finally{cwDoorBusy=false;}break;}}
setInterval(()=>{if(onlineSession)cwCheckVisits();},1000);

function cwSyncVisitLayout(){if(!cwVisit?.entered||$("place-overlay").classList.contains("hidden"))return;const scene=$("place-scene");if(scene.dataset.place!==cwVisit.place)return;const home=onlineSession?.snapshot?.[cwVisit.owner]?.actors?.home;if(!home)return;scene._dining?.syncVisit(home);const layout=home.positions||home.layout||{};scene.querySelectorAll("[data-message]").forEach((o,i)=>{if(home.layout?.discarded?.["f-"+i]){o.hidden=true;o.style.setProperty("display","none","important");return;}if(o.dataset.homeFurniture)return;const p=layout[i];o.style.translate=Array.isArray(p)?(Number(p[0])*scene.clientWidth||0)+"px "+(Number(p[1])*scene.clientHeight||0)+"px":"";});scene._syncTableLamp?.();scene._syncHomeFurniture?.();scene._syncTrashPosition?.(home.layout?.trashPosition);const lamp=scene.querySelector(".luna-table-lamp");if(typeof home.lampLit==="boolean")scene.classList.toggle("cw-lights-off",!home.lampLit);if(lamp&&typeof home.lampLit==="boolean"){lamp.classList.toggle("lit",home.lampLit);lamp.setAttribute("aria-pressed",String(home.lampLit));}}
function cwApplyLampRequests(){/* Visitors cannot change the owner lighting. */}

function cwVisitEndedToast(){const root=document.fullscreenElement||document.webkitFullscreenElement||$("world-screen");root.querySelector(".cw-visit-ended-toast")?.remove();const note=document.createElement("div");note.className="cw-visit-ended-toast";note.setAttribute("role","status");note.textContent="A visita terminou. Você voltou à rua.";note.style.cssText="position:fixed;top:65px;left:50%;transform:translateX(-50%);z-index:99999;background:#fff6e7;color:#665579;border:2px solid white;border-radius:18px;padding:12px 20px;box-shadow:0 4px 18px #0002;font-size:14px;text-align:center;pointer-events:none;max-width:85vw";root.append(note);setTimeout(()=>note.remove(),3500);}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",cwInitSpeech);else cwInitSpeech();
