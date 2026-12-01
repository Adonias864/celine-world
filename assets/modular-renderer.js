import {chosenVariant} from './wardrobe.js';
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
function draw(ctx,k,state,t,grouped=false){
 const v=chosenVariant(state.character,k),p=geometry(k,state);let src=k;
 if(v&&p.visible===false)return;
 if(k==='olhos'&&(state.sleep||state.emotion==='sleepy'||state.emotion==='laugh'||state.blink))src='olhos_fechados';
 if(k==='boca'&&state.emotion==='surprised')src='boca_surpresa';
 if((k.startsWith('cabelo')||k==='flor')&&state.hair==='Sem cabelo')return;
 const candidate=v&&variantImage(v);const i=candidate?.naturalWidth?candidate:imgs[src];if(!p||!i?.naturalWidth)return;
 const x=p.w*p.px/100,y=p.h*p.py/100;
 ctx.save();ctx.translate(p.x+x,p.y+y);
 if(!grouped&&k.startsWith('braco'))ctx.rotate(-state.stride*(k.endsWith('esquerdo')?1:-1)*.18);
 if(k==='olhos'&&(state.sleep||state.emotion==='sleepy')){
  ctx.strokeStyle='#553a36';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();
  for(const center of [p.w*.23,p.w*.77]){const ex=center-x,ey=p.h*.50-y;ctx.moveTo(ex-15,ey-3);ctx.quadraticCurveTo(ex,ey+9,ex+15,ey-3);}
  ctx.stroke();ctx.restore();return;
 }
 if(k==='sobrancelhas'){
  if(state.emotion==='surprised')ctx.translate(0,-7);
  if(state.emotion==='angry')ctx.translate(0,5);
  if(state.emotion==='sad')ctx.translate(0,-3);
 }
 if(k==='boca'&&(state.sleep||state.emotion==='sleepy')){ctx.beginPath();ctx.ellipse(0,7,5.5,4+Math.sin(t/850)*1.2,0,0,Math.PI*2);ctx.fillStyle='#8c534f';ctx.fill();ctx.restore();return;}
 if(k==='boca'&&state.emotion==='laugh')ctx.scale(1.12,1.12);
 if(k==='boca'&&['sad','angry'].includes(state.emotion)){
  ctx.beginPath();ctx.moveTo(-x+5,-y+18);ctx.quadraticCurveTo(0,-y+1,p.w-x-5,-y+18);
  ctx.strokeStyle='#79463d';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.stroke();ctx.restore();return;
 }
 if(v&&Number.isFinite(v.hue))ctx.filter='hue-rotate('+v.hue+'deg)';
 ctx.drawImage(i,-x,-y,p.w,p.h);ctx.restore();
}
function leg(ctx,side,state,t){
 const k='calca_perna_'+side,p=geometry(k,state),suffix=side==='esquerda'?'esquerdo':'direito';
 const x=p.x+p.w*p.px/100,y=p.y+p.h*p.py/100;
 const sit=state.sit,sign=side==='esquerda'?-1:1;
 // Front-facing seated pose: thighs foreshortened, shins upright, shoes intact.
 ctx.save();ctx.translate(x+sign*9*sit,y);
 ctx.rotate(state.stride*(side==='esquerda'?1:-1)*.17);
 ctx.scale(1,1-.52*sit);ctx.translate(-x,-y);
 draw(ctx,'perna_'+side,state,t,true);draw(ctx,k,state,t,true);ctx.restore();
 const shoe=geometry('sapato_'+suffix,state);
 const shoeX=sign*9*sit,shoeY=-((shoe.y+shoe.h*.3-y)*.52)*sit;
 ctx.save();ctx.translate(x+shoeX,y);ctx.rotate(state.stride*(side==='esquerda'?1:-1)*.17);ctx.translate(-x,-y);ctx.translate(0,shoeY);draw(ctx,'sapato_'+suffix,state,t,true);ctx.restore();
}
function frame(t){
 for(const [host,record] of sprites){
  if(!host.isConnected){sprites.delete(host);continue;}
  if(!host.getClientRects().length)continue;
  const {canvas,character}=record,ctx=canvas.getContext('2d');
  const sleep=host.classList.contains('room-sleeping'),sitting=host.classList.contains('room-sitting');
  const walk=!sleep&&!sitting&&!reducedMotion.matches&&host.matches('.cw-drag-walking,.room-walking,.world-walking');
  const dt=Math.min(50,Math.max(0,t-(record.last??t)));record.last=t;
  record.walk=approach(record.walk??0,walk?1:0,dt);
  record.sit=approach(record.sit??0,sitting?1:0,dt);
  record.phase=(record.phase??0)+dt/145;
  const blinkTime=(t+(record.offset??0))%4300;
  const state={character,hair:character.hair,sleep,emotion:sleep?'sleepy':host.dataset.emotion,stride:Math.sin(record.phase)*record.walk,sit:record.sit,blink:!reducedMotion.matches&&blinkTime>4150};
  ctx.clearRect(0,0,520,640);ctx.save();ctx.translate(0,-Math.abs(Math.sin(record.phase))*3*record.walk+48*record.sit);
  draw(ctx,'cabelo_tras',state,t);leg(ctx,'esquerda',state,t);leg(ctx,'direita',state,t);
  for(const k of ['tronco','braco_esquerdo','braco_direito','calca_cintura','camisa','cabeca','sobrancelhas','olhos','boca','cabelo_frente','flor'])draw(ctx,k,state,t);
  ctx.restore();
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export function mountModular(host,character){
 const enabled=character.model==='modular-v2';
 if(!enabled){sprites.delete(host);host.querySelector('.cw-modular-canvas')?.remove();host.classList.remove('cw-modular');return;}
 let canvas=host.querySelector('.cw-modular-canvas');
 if(!canvas){canvas=document.createElement('canvas');canvas.className='cw-modular-canvas';canvas.width=520;canvas.height=640;canvas.setAttribute('aria-hidden','true');host.prepend(canvas);}
 const record={canvas,character,offset:Math.random()*4300};sprites.set(host,record);
 ready.then(ok=>{if(ok&&sprites.get(host)===record)host.classList.add('cw-modular');});
}
