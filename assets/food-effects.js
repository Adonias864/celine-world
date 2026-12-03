import {marketItemArt} from "./market.js?v=219";
import {mealDuration,mealMotion,mix,mealArm,pickupEnd} from "./meal-motion.mjs?v=220";
export {mealDuration};
const xy=(a,b,p)=>({x:mix(a.x,b.x,p),y:mix(a.y,b.y,p)});
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const at=(x,y)=>({x,y});
const cssVar=(actor,name,alt)=>getComputedStyle(actor).getPropertyValue(name).trim()||alt;

function poseAnchors(actor,mouth){
  const canvas=actor.classList.contains("cw-modular")&&actor.querySelector(".cw-modular-canvas");
  if(canvas){
    const r=canvas.getBoundingClientRect(),dy=actor.classList.contains("room-sitting")?48:0;
    const pin=(x,y)=>at(r.left+r.width*x/520,r.top+r.height*(y+dy)/640);
    return {shoulder:pin(316,330),rest:pin(343,421),stroke:r.width*.066};
  }
  const r=(actor.querySelector(".player-body")||actor).getBoundingClientRect();
  return {shoulder:at(r.left+r.width*.84,r.top+r.height*.14),rest:at(r.right+3,r.bottom+2),stroke:Math.max(5,Math.min(12,(r.width||mouth.radius)*.23))};
}

export function renderFoodEffect(host,token,actor,getMouth,{drink=false,source=null,elapsed=0}={}){
  if(!host||!actor||!getMouth())return null;
  const kind=token==="🧃"?"carton":drink?"spout":"bite";
  const start=performance.now()-Math.max(0,elapsed),mediaReduce=reduced();
  const stage=document.createElement("span");stage.className="cw-meal-stage";stage.setAttribute("aria-hidden","true");
  stage.innerHTML='<svg class="cw-meal-arm" xmlns="http://www.w3.org/2000/svg"><path class="cw-meal-arm-outline"/><path class="cw-meal-arm-skin"/><circle class="cw-meal-fingers"/></svg><span class="cw-meal-prop"></span><span class="cw-meal-crumbs"><i></i><i></i><i></i></span>';
  const prop=stage.querySelector(".cw-meal-prop");prop.dataset.foodKind=kind;prop.dataset.foodToken=token;
  const arm=stage.querySelector(".cw-meal-arm"),paths=arm.querySelectorAll("path"),fingers=arm.querySelector("circle");
  const crumbs=stage.querySelector(".cw-meal-crumbs");
  // Exactly the same SVG used in the market, fridge and table; never substitute a glass.
  prop.innerHTML=marketItemArt(token);
  const color=cssVar(actor,"--p-skin","#dfaa84");
  paths[1].style.stroke=color;fingers.style.fill=color;
  host.append(stage);
  let job=0;
  const remove=()=>{
    cancelAnimationFrame(job);
    if(actor._cwMealMotion?.stage===stage){delete actor._cwMealMotion;actor.classList.remove("cw-meal-reach");delete actor.dataset.mealMouth;}
    stage.remove();
  };
  actor._cwMealMotion?.remove();
  actor._cwMealMotion={stage,remove};
  actor.classList.add("cw-meal-reach");
  function animate(now){
    const t=now-start;
    if(t>=mealDuration||!actor.isConnected||!stage.isConnected){remove();return;}
    const mouth=getMouth();
    if(!mouth||!actor.getClientRects().length){remove();return;}
    const {shoulder,rest,stroke}=poseAnchors(actor,mouth),scale=Math.max(kind==="bite" ? .39 : .54,Math.min(kind==="bite" ? .74 : .83,stroke*.075));
    const data=mealMotion(kind,t,mediaReduce);actor.dataset.mealMouth=data.mouth;
    const grip=kind==="carton"?[26,32]:kind==="spout"?[25,29]:[22,34],tip=kind==="carton"?[35,3]:kind==="spout"?[37,10]:[28,12];
    const angle=mediaReduce?0:data.tilt,radians=angle*Math.PI/180,dx=(tip[0]-grip[0])*scale,dy=(tip[1]-grip[1])*scale;
    const liftTo=at(mouth.x-(dx*Math.cos(radians)-dy*Math.sin(radians)),mouth.y-(dx*Math.sin(radians)+dy*Math.cos(radians)));
    const origin=typeof source==="function"?source():source;
    const span=Math.hypot(rest.x-shoulder.x,rest.y-shoulder.y);
    const upper=Math.max(6,span*.57),lower=Math.max(6,span*.56);
    const nearby=origin&&Math.hypot(origin.x-rest.x,origin.y-rest.y)<Math.max(55,span*4);
    const pickup=nearby?mealArm(shoulder,origin,upper,lower).hand:rest;
    // During pickup the plate stays the starting point; only an out-of-reach portion
    // glides a little closer. The joint lengths do not change between phases.
    const desired=t<pickupEnd?xy(rest,pickup,data.reach):xy(t<1150?pickup:rest,liftTo,data.grip);
    const {hand,elbow}=mealArm(shoulder,desired,upper,lower);
    const d=`M${shoulder.x},${shoulder.y} L${elbow.x},${elbow.y} L${hand.x},${hand.y}`;
    paths.forEach((p,i)=>{p.setAttribute("d",d);p.setAttribute("stroke-width",String(stroke+(1-i)*2));});
    fingers.setAttribute("cx",hand.x);fingers.setAttribute("cy",hand.y);fingers.setAttribute("r",stroke*.56);
    const propPos=t<pickupEnd&&nearby?xy(origin,pickup,data.pass):hand;
    prop.style.left=propPos.x+"px";prop.style.top=propPos.y+"px";
    prop.style.transformOrigin=`${grip[0]/48*100}% ${grip[1]/44*100}%`;
    prop.style.transform=`translate(${-grip[0]/48*100}%,${-grip[1]/44*100}%) rotate(${angle}deg) scale(${scale})`;
    prop.style.opacity=data.alpha;
    prop.style.clipPath=kind==="bite"&&data.portion<1?`inset(${Math.round((1-data.portion)*74)}% 0 0 0)`:"none";
    crumbs.style.left=mouth.x+"px";crumbs.style.top=mouth.y+"px";
    crumbs.style.opacity=mediaReduce?0:data.crumb;
    crumbs.style.transform=`translateY(${-4-(1-data.crumb)*6}px)`;
    job=requestAnimationFrame(animate);
  }
  job=requestAnimationFrame(animate);
  return {remove,stage};
}
