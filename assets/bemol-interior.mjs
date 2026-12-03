const register=`<svg viewBox="0 0 122 67" aria-hidden="true" focusable="false">
<ellipse cx="62" cy="59" rx="58" ry="5" fill="#503e63" opacity=".16"/>
<path d="M13 35h98v20q0 4-6 4H18q-5 0-5-4Z" fill="#8db6b2" stroke="#607e91" stroke-width="2.3"/>
<rect x="19" y="39" width="85" height="15" rx="3" fill="#b4d2c1"/>
<rect x="40" y="41" width="41" height="11" rx="4" fill="#fcdfa4" stroke="#8da09b" stroke-width="1.2"/>
<path d="M57 48h9" stroke="#9b7a77" stroke-width="2" stroke-linecap="round"/>
<rect x="8" y="29" width="106" height="9" rx="4" fill="#f4ca9c" stroke="#a67e81" stroke-width="2.3"/>
<path d="M23 22h41l5 7H19Z" fill="#9eaac4" stroke="#657b9c" stroke-width="1.8"/>
<path d="M35 18V8q0-4 5-4h21q4 0 4 4v11q0 3-4 3H39q-4 0-4-4Z" fill="#c1c8e1" stroke="#7080a4" stroke-width="1.7"/>
<rect x="40" y="8" width="20" height="9" rx="3" fill="#688a91"/>
<path d="M44 12h11" stroke="#d5eed1" stroke-width="1.8" stroke-linecap="round"/>
<path d="M49 22v4" stroke="#71839e" stroke-width="2"/>
<path d="M83 29h18l-4-7H87Z" fill="#dfa9bb" stroke="#a07698" stroke-width="1.7"/>
<path d="M91 23v-9h11v6" fill="none" stroke="#a07e9d" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M82 11h-8m2-3 5 1-4-4" fill="none" stroke="#e0ad84" stroke-width="1.7" stroke-linecap="round"/>
</svg>`;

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
  <div class="bm-register-art" aria-hidden="true">${register}</div>
  <p class="bm-selection" aria-live="polite">Sem seleção</p>
  <button type="button" class="bm-checkout" data-bemol-checkout><span aria-hidden="true">✓</span> Caixa</button>
 </section>
</div>
<div class="bm-exit-mat" aria-hidden="true"><svg viewBox="0 0 24 11"><path d="m6 8 6-5 6 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div>`;
