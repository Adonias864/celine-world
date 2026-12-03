// The same timing drives the mouth, hand and illustrated portion.
export const mealDuration=1900;
export const pickupEnd=265;
const clamp=(v)=>Math.max(0,Math.min(1,v));
const between=(t,a,b)=>clamp((t-a)/(b-a));
const ease=x=>x*x*(3-2*x);
export const mix=(a,b,p)=>a+(b-a)*p;
export function mealMotion(kind,t,reduced=false){
 const drink=kind!=="bite",lift=ease(between(t,pickupEnd,665));
 const lower=ease(between(t,drink?1240:1160,drink?1740:1540));
 const raise=lift*(1-lower);
 const contact=t>=665&&t<(drink?1240:1180);
 const bites=[735,930,1120].filter(mark=>t>=mark).length;
 const attack=kind==="bite"?Math.max(0,1-Math.min(...[735,930,1120].map(mark=>Math.abs(t-mark)))/85):0;
 return {
  grip:reduced?(contact?1:0):raise,
  reach:reduced?1:ease(between(t,15,pickupEnd)),
  pass:reduced?1:ease(between(t,100,pickupEnd)),
  mouth:contact?(drink?"sip":(attack>.22?"bite":"closed")):"idle",
  portion:Math.max(0,1-bites/3),
  tilt:kind==="spout"?-39*raise:kind==="bite"?9*raise:0,
  alpha:drink?1-ease(between(t,1640,1850)):1-ease(between(t,1040,1230)),
  crumb:kind==="bite"&&contact?attack:0
 };
}

// The shoulder and wrist define a triangle with two rigid segments.
// Clamp unreachable targets before solving so the elbow bends, not the arm.
export function mealArm(shoulder,wanted,upper,lower){
 const dx=wanted.x-shoulder.x,dy=wanted.y-shoulder.y,len=Math.hypot(dx,dy);
 const ux=len>.001?dx/len:0,uy=len>.001?dy/len:1;
 const reach=Math.max(Math.abs(upper-lower)+.3,Math.min(upper+lower-.35,len));
 const along=(upper*upper-lower*lower+reach*reach)/(2*reach);
 const aside=Math.sqrt(Math.max(0,upper*upper-along*along));
 return {
  hand:{x:shoulder.x+ux*reach,y:shoulder.y+uy*reach},
  elbow:{x:shoulder.x+ux*along+uy*aside,y:shoulder.y+uy*along-ux*aside}
 };
}
