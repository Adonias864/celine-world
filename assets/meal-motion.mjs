// The same timing drives the mouth, hand and illustrated portion.
export const mealDuration=1900;
const clamp=(v)=>Math.max(0,Math.min(1,v));
const between=(t,a,b)=>clamp((t-a)/(b-a));
const ease=x=>x*x*(3-2*x);
export const mix=(a,b,p)=>a+(b-a)*p;
export function mealMotion(kind,t,reduced=false){
 const drink=kind!=="bite",lift=ease(between(t,240,650));
 const lower=ease(between(t,drink?1240:1160,drink?1740:1540));
 const raise=lift*(1-lower);
 const contact=t>=640&&t<(drink?1240:1180);
 const bites=[735,930,1120].filter(mark=>t>=mark).length;
 const attack=kind==="bite"?Math.max(0,1-Math.min(...[735,930,1120].map(mark=>Math.abs(t-mark)))/85):0;
 return {
  grip:reduced?(contact?1:0):raise,
  reach:reduced?1:ease(between(t,10,245)),
  mouth:contact?(drink?"sip":(attack>.22?"bite":"closed")):"idle",
  portion:Math.max(0,1-bites/3),
  drip:1-between(t,665,1200),
  tilt:kind==="glass"?-39*raise:kind==="bite"?9*raise:0,
  alpha:drink?1-ease(between(t,1640,1850)):1-ease(between(t,1040,1230)),
  crumb:kind==="bite"&&contact?attack:0
 };
}
