import {drawEricaJewelry} from "./erica-jewelry.mjs?v=265";
import {chosenVariant} from './wardrobe.js?v=242';
import {assets,parts as baseParts} from './modular-v2.js';
// Coordenadas exportadas pelo editor celine-montagem-v2.json.
const editorOverrides={"sapato_esquerdo":{"x":188},"braco_esquerdo":{"x":157,"y":324,"w":58,"h":112},"braco_direito":{"x":303,"y":317,"w":63,"h":115,"px":10},"sobrancelhas":{"x":208,"y":152,"w":109,"h":14},"olhos":{"x":203,"y":189,"w":111,"h":32},"boca":{"y":236}};
const parts=Object.fromEntries(Object.entries(baseParts).map(([k,p])=>[k,{...p,...editorOverrides[k]}]));
const imgs=Object.fromEntries(Object.entries(assets).map(([k,v])=>{const i=new Image();i.src=v;return [k,i]}));
const ready=Promise.all(Object.values(imgs).map(i=>i.decode())).then(()=>true).catch(()=>false);
const sprites=new Map();
const variantImages=new Map();
function variantImage(v){if(!variantImages.has(v.image)){const i=new Image();i.src=v.image;variantImages.set(v.image,i);}return variantImages.get(v.image);}
function geometry(k,state){return chosenVariant(state.character,k)?.geometry||parts[k];}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const approach=(a,b,dt)=>a+(b-a)*(1-Math.exp(-dt/85));
// Each expression has independent eyes, eyebrows and mouth.
function expression(ctx,k,state,t,p){
 const e=state.sleep?'sleepy':state.emotion||'neutral';
 if(e==='neutral'&&!state.blink&&k!=='boca'&&!(k==='olhos'&&state.character.eyeStyle&&state.character.eyeStyle!=='Original'))return false;
 const w=p.w,h=p.h;ctx.save();ctx.translate(-w*p.px/100,-h*p.py/100);
 ctx.strokeStyle='#62413b';ctx.fillStyle='#62413b';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=3.6;
 const stroke=(x,y,cx,cy,x2,y2)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,x2,y2);ctx.stroke();};
 const ellipse=(x,y,rx,ry,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();};
 if(k==='sobrancelhas'&&e!=='neutral'){
  for(const sign of [-1,1]){
   const x=w/2+sign*w*.27;
   if(e==='angry')stroke(x-14,sign<0?1:12,x,7,x+14,sign<0?12:1);
   else if(e==='sad')stroke(x-14,sign<0?12:1,x,5,x+14,sign<0?1:12);
   else if(e==='surprised')stroke(x-14,0,x,-12,x+14,0);
   else if(e==='sleepy')stroke(x-13,8,x,3,x+13,8);
   else stroke(x-14,8,x,-1,x+14,8);
  }
  ctx.restore();return true;
 }
 if(k==='olhos'&&(e!=='neutral'||state.blink||state.character.eyeStyle&&state.character.eyeStyle!=='Original')){
  for(const sign of [-1,1]){
   const x=w/2+sign*w*.27,y=h*.48;
   if(e==='sleepy'||(state.blink&&e==='neutral')){stroke(x-15,y-3,x,y+11,x+15,y-3);continue;}
   if(e==='laugh'){stroke(x-15,y+5,x,y-19,x+15,y+5);continue;}
   if(e==='love'){
    ctx.fillStyle='#dc527e';ctx.beginPath();ctx.moveTo(x,y+12);ctx.bezierCurveTo(x-31,y-6,x-11,y-25,x,y-9);ctx.bezierCurveTo(x+11,y-25,x+31,y-6,x,y+12);ctx.fill();continue;
   }
   if(e==='neutral'){const style=state.character.eyeStyle;
    if(style==='Amendoados'){
     ctx.save();ctx.translate(x,y+1);ctx.scale(sign,1);
     // Match the original's ink and sparkle, with a soft raised outer corner.
     ctx.fillStyle='#423134';ctx.beginPath();ctx.moveTo(-10,1);
     ctx.bezierCurveTo(-6,-5,1,-8,11,-5);ctx.bezierCurveTo(8,-1,8,5,2,7);
     ctx.bezierCurveTo(-3,8,-8,5,-10,1);ctx.fill();
     ellipse(-1,-2,2.6,2.3,'#fffaf3');ctx.restore();continue;
    }
    const rx=style==='Pequenos'?6:style==='Redondos'?12:9,ry=style==='Pequenos'?8:style==='Redondos'?12:15;ellipse(x,y,rx,ry,'#493337');ellipse(x-3,y-4,2.8,3,'#fff');continue;}
   if(e==='happy'){ellipse(x,y,10,13,'#493337');ellipse(x-3,y-5,3,3,'#fff');continue;}
   if(e==='surprised'){ellipse(x,y,15,17,'#fff8ee');ellipse(x,y,9,13,'#493337');ellipse(x-3,y-5,3,4,'#fff');continue;}
   if(e==='sad'){ellipse(x,y+1,11,13,'#493337');ellipse(x-3,y-4,4,4,'#fff');ctx.fillStyle='#82c9ed';ctx.beginPath();ctx.moveTo(x+sign*10,y+10);ctx.quadraticCurveTo(x+sign*19,y+24,x+sign*10,y+25);ctx.quadraticCurveTo(x+sign*2,y+24,x+sign*10,y+10);ctx.fill();continue;}
   if(e==='angry'){ellipse(x,y+2,10,10,'#493337');stroke(x-14,y+(sign<0?-10:0),x,y-4,x+14,y+(sign<0?0:-10));continue;}
  }
  ctx.restore();return true;
 }
 if(k==='boca'){
  const x=w/2,y=h*.48;
  ctx.strokeStyle='#934f4c';ctx.lineWidth=3.6;
  if(!state.sleep&&state.mealMouth==="bite"){ellipse(x,y,8.4,6.8,'#8c534f');}
  else if(!state.sleep&&state.mealMouth==="sip"){ellipse(x,y,4.7,3.5,'#8c534f');}
  else if(!state.sleep&&state.mealMouth==="closed"){stroke(x-8,y+1,x,y+4,x+8,y+1);}
  else if(e==='neutral')stroke(x-10,y-1,x,y+9,x+10,y-1);
  else if(e==='sleepy')ellipse(x,y,5.5,4+(reducedMotion.matches?0:Math.sin(t/850)*1.2),'#8c534f');
  else if(e==='surprised'){ellipse(x,y,10,12,'#743e41');ellipse(x,y+5,5,3,'#e89394');}
  else if(e==='sad')stroke(x-15,y+7,x,y-14,x+15,y+7);
  else if(e==='angry')stroke(x-13,y+2,x,y-2,x+13,y+2);
  else if(e==='love'){stroke(x-11,y-2,x-5,y+11,x,y+2);stroke(x,y+2,x+5,y+11,x+11,y-2);}
  else if(e==='happy'){stroke(x-16,y-5,x,y+18,x+16,y-5);}
  else if(e==='laugh'){
   ctx.fillStyle='#743b45';ctx.beginPath();ctx.moveTo(x-19,y-8);ctx.quadraticCurveTo(x,y-2,x+19,y-8);ctx.quadraticCurveTo(x+15,y+21,x,y+19);ctx.quadraticCurveTo(x-15,y+21,x-19,y-8);ctx.fill();
   ctx.fillStyle='#fff4ed';ctx.beginPath();ctx.moveTo(x-16,y-6);ctx.quadraticCurveTo(x,y-1,x+16,y-6);ctx.lineTo(x+13,y+1);ctx.quadraticCurveTo(x,y+4,x-13,y+1);ctx.closePath();ctx.fill();ellipse(x,y+12,8,4,'#e38e94');
  }
  ctx.restore();return true;
 }
 ctx.restore();return false;
}
const tinted=new Map();
function tintPart(i,k,color){const key=k+":"+color;if(tinted.has(key))return tinted.get(key);const c=document.createElement("canvas");c.width=i.naturalWidth||i.width;c.height=i.naturalHeight||i.height;const g=c.getContext("2d");g.drawImage(i,0,0);g.globalCompositeOperation="color";g.fillStyle=color;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="multiply";g.globalAlpha=.28;g.fillStyle=color;g.fillRect(0,0,c.width,c.height);g.globalAlpha=1;g.globalCompositeOperation="destination-in";g.drawImage(i,0,0);tinted.set(key,c);return c;}
function draw(ctx,k,state,t,grouped=false){
 const v=chosenVariant(state.character,k),p=geometry(k,state);
 if(!p||v&&p.visible===false)return;
 if(state.swim&&/^(camisa|calca_|sapato_|saia|vestido|luva_|chapeu)/.test(k))return;
 if(!grouped&&state.dress&&(k==='camisa'||k.startsWith('calca_')))return;
 if(!grouped&&state.skirt&&k.startsWith('calca_'))return;
 if((k.startsWith('cabelo')||k==='flor')&&state.hair==='Sem cabelo')return;if(state.character.customV1&&state.hair==='Curto'&&k==='cabelo_tras')return;if(k==='flor'&&!v&&chosenVariant(state.character,'chapeu'))return;if(k==='flor'&&!v&&((state.character.customV1&&state.character.sex==='M')||chosenVariant(state.character,'cabelo_frente')?.hideBaseFlower))return;
 const x=p.w*p.px/100,y=p.h*p.py/100;
 ctx.save();ctx.translate(p.x+x,p.y+y);
 if(!grouped&&k.startsWith('braco'))ctx.rotate(-state.stride*(k.endsWith('esquerdo')?1:-1)*.18);
 if(expression(ctx,k,state,t,p)){ctx.restore();return;}
 const candidate=v&&variantImage(v);let i=candidate?.naturalWidth?candidate:imgs[k];const salonTint=state.character.salonHairTint===true&&k.startsWith('cabelo');if(i?.naturalWidth&&(salonTint||(state.character.customV1&&(!v||v.tint==='hair')))){const color=/^(cabeca|tronco|braco_|perna_)/.test(k)?state.character.skin:k.startsWith('cabelo')?state.character.hairColor:null;if(/^#[0-9a-f]{6}$/i.test(color||''))i=tintPart(i,candidate?.naturalWidth?v.id:k,color);}
 if(i&&(i.naturalWidth||i.width)){if(v&&!salonTint&&Number.isFinite(v.hue))ctx.filter='hue-rotate('+v.hue+'deg)';ctx.drawImage(i,-x,-y,p.w,p.h);}
 ctx.restore();
}
function legLayers(side,state){
 const pants='calca_perna_'+side,p=geometry(pants,state);
 const suffix=side==='esquerda'?'esquerdo':'direito',shoe='sapato_'+suffix;
 const fitted=chosenVariant(state.character,pants);
 // The original and all other trousers are long. Keep bermudas separate.
 const short=fitted?.short===true||fitted?.id?.startsWith('atelier_bermuda_')||fitted?.id?.startsWith('mens1_reef_');
 const x=p.x+p.w*p.px/100,y=p.y+p.h*p.py/100,sign=side==='esquerda'?-1:1;
 return {side,pants,shoe,short,x,y,sign};
}
function drawLegLayer(ctx,leg,key,state,t,isShoe=false){
 const {x,y,sign}=leg,sit=state.sit,fold=state.dining ? .67 : .52;
 ctx.save();ctx.translate(x+sign*(state.dining?13:9)*sit,y);
 ctx.rotate(-state.stride*sign*.17);
 if(!isShoe)ctx.scale(1,1-fold*sit);
 ctx.translate(-x,-y);
 if(isShoe){
  const shoe=geometry(key,state);
  const lift=-((shoe.y+shoe.h*.3-y)*fold)*sit;
  ctx.translate(0,lift);
 }
 draw(ctx,key,state,t,true);
 ctx.restore();
}
function drawLegs(ctx,state,t){
 const legs=['esquerda','direita'].map(side=>legLayers(side,state));
 const pantsVisible=!state.dress&&!state.skirt&&!state.swim;
 for(const leg of legs)drawLegLayer(ctx,leg,'perna_'+leg.side,state,t);
 if(pantsVisible)for(const leg of legs)if(leg.short)drawLegLayer(ctx,leg,leg.pants,state,t);
 for(const leg of legs)drawLegLayer(ctx,leg,leg.shoe,state,t,true);
 // Both cuffs are above both shoes even when the moving legs overlap.
 if(pantsVisible)for(const leg of legs)if(!leg.short)drawLegLayer(ctx,leg,leg.pants,state,t);
}
function drawDressedArm(ctx,side,state,t){
 const k='braco_'+side,p=geometry(k,state),x=p.x+p.w*p.px/100,y=p.y+p.h*p.py/100;
 const roasting=state.campRoast?.side===side;
 const rotation=roasting?state.campRoast.angle:-state.stride*(side==='esquerdo'?1:-1)*.18;
 if(roasting){
  // Palm center in the lower, opaque area of the arm cutout.
  const dx=p.x+p.w*(side==='esquerdo'?.45:.59)-x,dy=p.y+p.h*.88-y;
  const cos=Math.cos(rotation),sin=Math.sin(rotation);
  state.campRoast.hand={x:x+dx*cos-dy*sin,y:y+dx*sin+dy*cos+state.campRoast.bob};
 }
 ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.translate(-x,-y);
 draw(ctx,k,state,t,true);
 if(!state.dress&&!state.swim)draw(ctx,side==='esquerdo'?'manga_esquerda':'manga_direita',state,t,true);
 draw(ctx,'luva_'+side,state,t,true);
 if(side==='esquerdo')drawEricaJewelry(ctx,'bracelet',state,p.x+p.w*.45,p.y+p.h*.77,p.w*.57);
 else drawEricaJewelry(ctx,'ring',state,p.x+p.w*.59,p.y+p.h*.90);
 ctx.restore();
}
function drawAvatar(ctx,state,t){
  draw(ctx,'cabelo_tras',state,t);drawLegs(ctx,state,t);
  for(const k of ['tronco','braco_esquerdo','braco_direito','calca_cintura','saia','camisa','vestido','cabeca','sobrancelhas','olhos','boca','cabelo_frente','flor','chapeu']){
   if(k==='cabeca'&&state.swim){
    ctx.save();ctx.fillStyle='#73c9d2';ctx.strokeStyle='#439aa9';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(205,276);ctx.lineTo(235,276);ctx.quadraticCurveTo(260,300,285,276);ctx.lineTo(315,276);ctx.lineTo(330,427);ctx.lineTo(329,484);ctx.lineTo(266,484);ctx.lineTo(260,451);ctx.lineTo(254,484);ctx.lineTo(191,484);ctx.lineTo(190,427);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff4df';for(let y=315;y<475;y+=27)for(let x=211;x<320;x+=25){ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fill();}ctx.restore();
   }
   if(k==='braco_esquerdo'||k==='braco_direito'){
    if(k==='braco_direito'&&state.mealReach){
     if(!state.dress&&!state.swim)draw(ctx,'manga_direita',state,t,true);
    }else drawDressedArm(ctx,k.slice(6),state,t);
    continue;
   }
   if(k==='saia'&&state.dress)continue;
   if(k==='vestido'||k==='saia'){
    if(state.sit){ctx.save();ctx.translate(0,381);ctx.scale(1,1-.16*state.sit);ctx.translate(0,-381);draw(ctx,k,state,t);ctx.restore();}
    else draw(ctx,k,state,t);
    continue;
   }
   if(k==='cabeca')drawEricaJewelry(ctx,'necklace',state);
   draw(ctx,k,state,t);
   if(k==='cabelo_frente')drawEricaJewelry(ctx,'earrings',state);
  }
}
function frame(t){
 for(const [host,record] of sprites){
  if(!host.isConnected){sprites.delete(host);continue;}
  if(!host.getClientRects().length)continue;
  const {canvas,character}=record,ctx=canvas.getContext('2d');
  const sleep=host.classList.contains('room-sleeping'),sitting=host.classList.contains('room-sitting'),dining=sitting&&!!host.dataset.diningSeat;
  const walk=!sleep&&!sitting&&!reducedMotion.matches&&host.matches('.cw-drag-walking,.room-walking,.world-walking');
  const dt=Math.min(50,Math.max(0,t-(record.last??t)));record.last=t;
  record.walk=approach(record.walk??0,walk?1:0,dt);
  record.sit=(dining||host.closest('.cw-toileting'))?1:approach(record.sit??0,sitting?1:0,dt);
  record.phase=(record.phase??0)+dt/145;
  const blinkTime=(t+(record.offset??0))%4300;
  const state={character,dress:!!chosenVariant(character,'vestido'),skirt:!!chosenVariant(character,'saia'),swim:host.classList.contains('cw-actor-bathing'),hair:character.hair,sleep,dining,mealReach:host.classList.contains('cw-meal-reach'),mealMouth:host.dataset.mealMouth,emotion:sleep?'sleepy':host.dataset.emotion,stride:Math.sin(record.phase)*record.walk,sit:record.sit,blink:!reducedMotion.matches&&blinkTime>4150};
  const bob=-Math.abs(Math.sin(record.phase))*3*record.walk+48*record.sit;
  if(host.classList.contains('cw-camp-roasting')){
   const side=host.dataset.campRoastSide==='left'?'esquerdo':'direito';
   state.campRoast={side,angle:(side==='esquerdo'?1:-1)*.58,bob};
  }
  ctx.clearRect(0,0,520,640);ctx.save();ctx.translate(0,bob);
  drawAvatar(ctx,state,t);
  ctx.restore();
  if(state.campRoast?.hand){
   canvas.dataset.campGripX=String(state.campRoast.hand.x/520);
   canvas.dataset.campGripY=String(state.campRoast.hand.y/640);
  }else if(canvas.dataset.campGripX){
   delete canvas.dataset.campGripX;delete canvas.dataset.campGripY;
  }
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export function mountModular(host,character){
 host.dataset.faceRenderer='37';
 const enabled=character.model==='modular-v2';
 const currentHat=host.querySelector('.cw-classic-hat'),hair=host.querySelector('.preview-hair,.player-hair');
 const selectedHat=chosenVariant(character,'chapeu');
 host.classList.toggle("cw-has-hat",!!selectedHat);
 const hat=enabled?null:selectedHat;
 if(hat&&hair){
  const overlay=currentHat||document.createElement("img");
  overlay.className="cw-classic-hat";overlay.alt="";overlay.setAttribute("aria-hidden","true");
  if(overlay.dataset.hat!==hat.id){overlay.dataset.hat=hat.id;overlay.src=hat.image;}
  if(overlay.parentElement!==hair)hair.append(overlay);
 }else currentHat?.remove();
 if(!enabled){sprites.delete(host);host.querySelector('.cw-modular-canvas')?.remove();host.classList.remove('cw-modular');return;}
 let canvas=host.querySelector('.cw-modular-canvas');
 if(!canvas){canvas=document.createElement('canvas');canvas.className='cw-modular-canvas';canvas.width=520;canvas.height=640;canvas.setAttribute('aria-hidden','true');host.prepend(canvas);}
 const record={canvas,character,offset:Math.random()*4300};sprites.set(host,record);
 ready.then(ok=>{
  if(!ok||sprites.get(host)!==record||host.classList.contains('cw-modular'))return;
  host.classList.add('cw-modular');
  host.dispatchEvent(new Event("cw-avatar-shape",{bubbles:true}));
 });
}

const thumbnails={
 models:{box:[89,0,342,597],parts:['cabelo_tras','cabeca','sobrancelhas','olhos','boca','cabelo_frente','tronco','braco_esquerdo','braco_direito','manga_esquerda','manga_direita','camisa','calca_cintura','calca_perna_esquerda','calca_perna_direita','perna_esquerda','perna_direita','sapato_esquerdo','sapato_direito','flor','saia','vestido','luva_esquerdo','luva_direito','chapeu']},

 eyes:{box:[172,155,176,96],parts:['cabeca','sobrancelhas','olhos']},
 hair:{box:[80,0,360,365],parts:['cabelo_tras','cabeca','sobrancelhas','olhos','boca','cabelo_frente']},
 shirts:{box:[149,261,224,160],parts:['manga_esquerda','manga_direita','camisa']},
 pants:{box:[180,375,160,152],parts:['calca_perna_esquerda','calca_perna_direita','calca_cintura']},
 shoes:{box:[177,510,181,94],parts:['sapato_esquerdo','sapato_direito']},
 dresses:{box:[157,265,206,252],parts:['vestido']},
 skirts:{box:[166,366,188,141],parts:['saia']},
 gloves:{box:[191,386,138,72],parts:['luva_esquerdo','luva_direito'],gloves:true},
 accessories:{box:[308,64,87,75],parts:['flor']},
 hats:{box:[80,2,360,147],parts:['chapeu']},
};
const thumbJobs=new WeakMap();
export async function paintAtelierThumbnail(canvas,kind,character){
 const job={};thumbJobs.set(canvas,job);
 const shot=thumbnails[kind],ctx=canvas.getContext('2d');
 if(!shot||!ctx)return;
 const pending=shot.parts.map(key=>chosenVariant(character,key)).filter(Boolean).map(v=>variantImage(v).decode().catch(()=>{}));
 await Promise.all([ready,...pending]);
 if(thumbJobs.get(canvas)!==job)return;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 const [baseX,baseY,baseW,baseH]=shot.box;
 const extended=kind==='dresses'?[geometry('vestido',{character})]:['hair','shoes','shirts','gloves','skirts','pants','hats','accessories'].includes(kind)
  ?shot.parts.map((key,i)=>{
    const p=chosenVariant(character,key)?.geometry;
    return p&&kind==='gloves'?{...p,x:p.x+(i===0?42:-42)}:p;
  }):[];
 const boxes=extended.filter(Boolean);
 const x=Math.min(baseX,...boxes.map(p=>p.x));
 const y=Math.min(baseY,...boxes.map(p=>p.y));
 const w=Math.max(baseX+baseW,...boxes.map(p=>p.x+p.w))-x;
 const h=Math.max(baseY+baseH,...boxes.map(p=>p.y+p.h))-y;
 const scale=Math.min((canvas.width-12)/w,(canvas.height-12)/h);
 ctx.save();
 ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(scale,scale);ctx.translate(-x-w/2,-y-h/2);
 const state={character,hair:character.hair,emotion:'neutral',stride:0,sit:0,blink:false};
 if(kind==='models')drawAvatar(ctx,{...state,dress:!!chosenVariant(character,'vestido'),skirt:!!chosenVariant(character,'saia')},0);
 else if(shot.gloves&&pending.length){
  // Bring the pair together on its card; the avatar retains the actual hand positions.
  ctx.save();ctx.translate(42,0);draw(ctx,shot.parts[0],state,0,true);ctx.restore();
  ctx.save();ctx.translate(-42,0);draw(ctx,shot.parts[1],state,0,true);ctx.restore();
 }else for(const key of shot.parts)draw(ctx,key,state,0,true);
 ctx.restore();
 if(!pending.length&&['dresses','skirts','gloves','hats'].includes(kind)){
  ctx.strokeStyle='#a58aae';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
  ctx.arc(canvas.width/2,canvas.height/2,22,0,Math.PI*2);ctx.moveTo(canvas.width/2-15,canvas.height/2+15);ctx.lineTo(canvas.width/2+15,canvas.height/2-15);ctx.stroke();
 }
 canvas.dataset.painted='true';
}
