import {assets,parts} from './modular-v2.js';
const imgs=Object.fromEntries(Object.entries(assets).map(([k,v])=>{const i=new Image();i.src=v;return [k,i]}));
const ready=Promise.all(Object.values(imgs).map(i=>i.decode())).then(()=>true).catch(()=>false);
const sprites=new Map();
function draw(ctx,k,state,t,grouped=false){
 const p=parts[k];let src=k;
 if(k==='olhos'&&(state.sleep||state.emotion==='sleepy'||state.emotion==='laugh'||t%4300>4150))src='olhos_fechados';
 if(k==='boca'&&state.emotion==='surprised')src='boca_surpresa';
 if((k.startsWith('cabelo')||k==='flor')&&state.hair==='Sem cabelo')return;
 const i=imgs[src];if(!p||!i?.naturalWidth)return;
 const x=p.w*p.px/100,y=p.h*p.py/100;
 ctx.save();ctx.translate(p.x+x,p.y+y);
 if(!grouped&&state.walk&&k.startsWith('braco'))ctx.rotate(Math.sin(t/145)*(k.endsWith('esquerdo')?1:-1)*.20);
 ctx.drawImage(i,-x,-y,p.w,p.h);ctx.restore();
}
function leg(ctx,side,state,t){
 const k='calca_perna_'+side,p=parts[k],suffix=side==='esquerda'?'esquerdo':'direito';
 const x=p.x+p.w*p.px/100,y=p.y+p.h*p.py/100;
 ctx.save();ctx.translate(x,y);ctx.rotate(state.walk?Math.sin(t/145)*(side==='esquerda'?1:-1)*.16:0);ctx.translate(-x,-y);
 draw(ctx,'perna_'+side,state,t,true);draw(ctx,k,state,t,true);draw(ctx,'sapato_'+suffix,state,t,true);ctx.restore();
}
function frame(t){
 for(const [host,record] of sprites){
  if(!host.isConnected){sprites.delete(host);continue;}
  if(!host.getClientRects().length)continue;
  const {canvas,character}=record,ctx=canvas.getContext('2d');
  const state={hair:character.hair,walk:host.matches('.cw-drag-walking,.room-walking,.world-walking'),sleep:host.classList.contains('room-sleeping'),emotion:host.dataset.emotion};
  ctx.clearRect(0,0,520,640);
  draw(ctx,'cabelo_tras',state,t);leg(ctx,'esquerda',state,t);leg(ctx,'direita',state,t);
  for(const k of ['tronco','braco_esquerdo','braco_direito','calca_cintura','camisa','cabeca','sobrancelhas','olhos','boca','cabelo_frente','flor'])draw(ctx,k,state,t);
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export function mountModular(host,character){
 const enabled=character.model==='modular-v2';
 if(!enabled){sprites.delete(host);host.querySelector('.cw-modular-canvas')?.remove();host.classList.remove('cw-modular');return;}
 let canvas=host.querySelector('.cw-modular-canvas');
 if(!canvas){canvas=document.createElement('canvas');canvas.className='cw-modular-canvas';canvas.width=520;canvas.height=640;canvas.setAttribute('aria-hidden','true');host.prepend(canvas);}
 const record={canvas,character};sprites.set(host,record);
 ready.then(ok=>{if(ok&&sprites.get(host)===record)host.classList.add('cw-modular');});
}
