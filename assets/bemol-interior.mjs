import {shopCounter} from "./shop-counter.mjs?v=267";
const register=shopCounter("bemol");
const tabs=[
 ["tv","▣","TV"],
 ["kitchen","✦","Cozinha"],
 ["furniture","⌂","Móveis"],
 ["extras","☾","Extras"]
].map(([id,icon,label],i)=>`<button type="button" data-bemol-category="${id}" aria-pressed="${i===0}"><i aria-hidden="true">${icon}</i><span>${label}</span></button>`).join("");

export const bemolRoom=`
<div class="bm-wall" aria-hidden="true"></div><div class="bm-floor" aria-hidden="true"></div>
<div class="bm-arch-window" aria-hidden="true"></div>
<div class="bm-aisle-tint" aria-hidden="true"></div>
<div class="bm-wall-lamps" aria-hidden="true"><i></i><i></i></div>
<h2 class="bm-title"><b aria-hidden="true">B</b><span>BEMOL</span><small>CASA E ELETROS</small></h2>
<p class="bm-status" role="status">Escolha um produto e leve ao caixa.</p>
<div class="bm-cabinets">
 <section class="bm-showcase" aria-label="Catálogo Bemol">
  <div class="bm-catalog-tabs" role="group" aria-label="Categorias de produtos">${tabs}</div>
  <div class="bm-catalog-grid" aria-label="Prateleira de produtos"></div>
  <div class="bm-trim" aria-hidden="true"><i></i><i></i></div>
 </section>
 <section class="bm-register" aria-label="Caixa Bemol">
  <span class="bm-register-tag" aria-hidden="true">CAIXA</span>
  <p class="bm-selection" aria-live="polite">Sem seleção</p>
  <button type="button" class="bm-checkout" data-bemol-checkout><span aria-hidden="true">✓</span> Caixa</button>
 </section>
</div>
<div class="bm-register-art cw-bemol-counter" aria-hidden="true">${register}</div>
<div class="bm-exit-mat" aria-hidden="true"><svg viewBox="0 0 24 11"><path d="m6 8 6-5 6 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div>`;
