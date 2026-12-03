import {marketItemArt} from "./market.js?v=204";

/**
 * Render a transient item at the character's mouth in viewport coordinates.
 * The caller clears the visual together with the character's eating pose.
 */
export function renderFoodEffect(host, token, mouth, {drink=false}={}){
  if(!host||!Number.isFinite(mouth?.x)||!Number.isFinite(mouth?.y))return null;
  const effect=document.createElement("span");
  const kind=token==="🧃"?"carton":drink?"glass":"bite";
  effect.className="cw-food-effect cw-eat-visual";
  effect.dataset.foodToken=token;
  effect.dataset.foodKind=kind;
  effect.setAttribute("aria-hidden","true");
  effect.style.left=mouth.x+"px";
  effect.style.top=mouth.y+"px";
  if(Number.isFinite(mouth.radius))effect.style.setProperty("--cw-mouth-radius",mouth.radius+"px");

  if(kind==="glass"){
    // Milk is served in a glass. Juice keeps its own illustrated carton and straw.
    effect.classList.add("cw-drink-glass");
    const liquid=document.createElement("span");
    liquid.className="cw-drink-liquid";
    effect.append(liquid);
  }else{
    const illustration=marketItemArt(token);
    if(illustration)effect.innerHTML=illustration;
    else effect.textContent=token;
  }
  host.append(effect);
  return effect;
}
