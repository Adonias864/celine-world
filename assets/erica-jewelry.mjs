const slots=['necklace','earrings','bracelet','ring'];
export function jewelryState(value){
 return Object.fromEntries(slots.filter(k=>value?.[k]===k).map(k=>[k,k]));
}
export const isEricaJewelry=id=>slots.includes(id);
const gold='#ffc96d',edge='#9b6335',rose='#e87c9f',lilac='#d4a3ef';
export function drawEricaJewelry(ctx,kind,state,x,y,w){
 const wearing=state.character.ericaJewelry;
 if(wearing?.[kind]!==kind)return;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 const path=(body,color,width)=>{ctx.beginPath();body();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
 const gem=(cx,cy,r,color)=>{
   ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r);ctx.lineTo(cx-r,cy);ctx.closePath();
   ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=2.1;ctx.stroke();
   ctx.beginPath();ctx.arc(cx-2,cy-2,1.5,0,Math.PI*2);ctx.fillStyle='#fff8e0';ctx.fill();
 };
 if(kind==='necklace'){
   const arc=()=>{ctx.moveTo(225,294);ctx.quadraticCurveTo(260,341,295,294);};
   path(arc,edge,8);path(arc,gold,5);gem(260,325,10,rose);
 }else if(kind==='earrings'){
   for(const cx of [170,350]){
     path(()=>{ctx.moveTo(cx,230);ctx.lineTo(cx,245);},edge,6);
     path(()=>{ctx.moveTo(cx,230);ctx.lineTo(cx,245);},gold,3);
     gem(cx,251,7,lilac);
   }
 }else if(kind==='bracelet'){
   const band=()=>{ctx.moveTo(x-w*.46,y);ctx.quadraticCurveTo(x,y+10,x+w*.46,y);};
   path(band,edge,9);path(band,gold,6);gem(x,y+5,5,rose);
 }else{
   path(()=>{ctx.ellipse(x,y,7,5,0,0,Math.PI*2);},edge,5);
   path(()=>{ctx.ellipse(x,y,7,5,0,0,Math.PI*2);},gold,3);
   gem(x,y-4,5,lilac);
 }
 ctx.restore();
}
export function applyClassicJewelry(host,character){
 const equipped=host.classList.contains('cw-modular')?{}:jewelryState(character.ericaJewelry);
 const anchors={necklace:'.player-body',earrings:'.player-face',bracelet:'.player-arm.arm-a',ring:'.player-arm.arm-b'};
 for(const [slot,selector] of Object.entries(anchors)){
   const anchor=host.querySelector(selector);if(!anchor)continue;
   let mark=anchor.querySelector('[data-er-jewel="'+slot+'"]');
   if(!equipped[slot]){mark?.remove();continue;}
   if(mark)continue;
   mark=document.createElement('i');mark.dataset.erJewel=slot;mark.setAttribute('aria-hidden','true');anchor.append(mark);
 }
}
