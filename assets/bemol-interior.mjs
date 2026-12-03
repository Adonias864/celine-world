const svg=(art)=>`<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
const shadow=(x=32,y=57,w=23)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="3.6" fill="#385176" opacity=".15"/>`;
const products={
 tv:["TV",svg(`${shadow()}
 <path d="M21 48l-4 7m26-7 4 7" stroke="#384d70" stroke-width="3" stroke-linecap="round"/>
 <rect x="6" y="9" width="52" height="41" rx="6" fill="#536887" stroke="#385172" stroke-width="2.2"/>
 <rect x="10" y="13" width="44" height="30" rx="3" fill="#afc7db" stroke="#3c5875" stroke-width="2" class="bm-tv-screen"/>
 <path d="M12 29q11-11 20-4t20-7v23H12Z" fill="#83b9b8" class="bm-tv-land"/>
 <path d="M12 24l10-9h8L12 31Z" fill="#f6ffff" opacity=".53"/>
 <circle cx="50" cy="46.5" r="1.3" fill="#c6eabf" class="bm-device-led"/>`)],
 speaker:["Caixa de som",svg(`${shadow(32,59,18)}
 <path d="M22 14V9q0-4 4-4h12q4 0 4 4v5" fill="none" stroke="#546082" stroke-width="3.4"/>
 <rect x="16" y="12" width="32" height="45" rx="6" fill="#7e8fb2" stroke="#43597c" stroke-width="2.2"/>
 <path d="M21 19v29" stroke="#a9bdd4" stroke-width="2" stroke-linecap="round"/>
 <circle cx="34" cy="26" r="5.5" fill="#465d81" stroke="#c4cee4" stroke-width="1.7"/>
 <circle cx="34" cy="43" r="9.6" fill="#516a93" stroke="#43597b" stroke-width="2"/>
 <circle cx="34" cy="43" r="4.3" fill="#7f9dc3" class="bm-speaker-cone"/>
 <path d="M52 33q5 7 0 14m4-18q9 11 0 22" fill="none" stroke="#ec8075" stroke-width="2" stroke-linecap="round" class="bm-audio-wave"/>
 <circle cx="45" cy="18" r="1.4" class="bm-device-led" fill="#eebf9b"/>`)],
 radio:["Rádio",svg(`${shadow()}
 <path d="M37 29 57 8" stroke="#5b7995" stroke-width="2.2" stroke-linecap="round"/><circle cx="57" cy="8" r="2" fill="#eb8d83"/>
 <path d="M23 28v-6q0-5 5-5h9q5 0 5 5v6" fill="none" stroke="#aa6671" stroke-width="2.8"/>
 <rect x="7" y="27" width="50" height="27" rx="6" fill="#eea08c" stroke="#aa6e79" stroke-width="2.2"/>
 <rect x="11" y="31" width="24" height="7" rx="2" fill="#ffecb8" class="bm-radio-face"/>
 <path d="M15 34h16m-12-3v6m10-6v6" stroke="#ba876e" stroke-width="1.1"/>
 <circle cx="45" cy="41" r="7" fill="#a97186" stroke="#965f78" stroke-width="1.7"/>
 <circle cx="45" cy="41" r="3.8" fill="#f1b8a5" class="bm-speaker-cone"/>
 <path d="M13 43h19m-19 4h16m-16 3h13" stroke="#cf7a7e" stroke-width="1.5" stroke-linecap="round"/>`)],
 fridge:["Geladeira",svg(`${shadow(32,58,18)}
 <rect x="17" y="5" width="30" height="50" rx="6" fill="#b9d8cf" stroke="#648a91" stroke-width="2.2"/>
 <path d="M20 22h24v28q0 3-3 3H23q-3 0-3-3Z" fill="#d7ece0" class="bm-fridge-face"/>
 <path d="M18 24h28m-24-11v5m0 11v9" stroke="#5c8a94" stroke-width="2.3" stroke-linecap="round"/>
 <path d="M40 8v13m0 8v19" stroke="#f4fff0" stroke-width="2" opacity=".72" stroke-linecap="round"/>
 <path d="M32 36c-6-4-2-9 1-5 4-4 8 2-1 5Z" fill="#e58e87"/>
 <rect x="29" y="40" width="10" height="8" rx="1.5" fill="#f5dfa1" transform="rotate(-8 34 44)"/>
 <path d="M22 55v2m20-2v2" stroke="#67879b" stroke-width="2.4"/>`)],
 stove:["Fogão",svg(`${shadow(32,58,20)}
 <path d="M18 49v6m28-6v6" stroke="#63738a" stroke-width="3" stroke-linecap="round"/>
 <rect x="12" y="20" width="40" height="33" rx="5" fill="#a9bacf" stroke="#60799a" stroke-width="2"/>
 <path d="M12 23 17 14h30l5 9Z" fill="#dbe2ea" stroke="#60799a" stroke-width="2" stroke-linejoin="round"/>
 <ellipse cx="23" cy="19" rx="4" ry="2.2" fill="#7386a3"/><ellipse cx="42" cy="19" rx="4" ry="2.2" fill="#7386a3"/>
 <rect x="17" y="31" width="30" height="17" rx="3" fill="#698bad" stroke="#526b91" stroke-width="1.5" class="bm-oven-glass"/>
 <path d="M20 33h24m-22 5 6-3" stroke="#e2e7e8" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M33 15q-5-3 0-8 0 4 3 5 2 4-3 3Z" fill="#fb9c6f" class="bm-oven-heat"/>
 <g fill="#f2eed9"><circle cx="21" cy="27.3" r="1.45"/><circle cx="28" cy="27.3" r="1.45"/><circle cx="36" cy="27.3" r="1.45"/><circle cx="43" cy="27.3" r="1.45"/></g>`)],
 microwave:["Micro-ondas",svg(`${shadow()}
 <path d="M16 47v5m32-5v5" stroke="#8f799a" stroke-width="3" stroke-linecap="round"/>
 <rect x="6" y="19" width="52" height="30" rx="5" fill="#d7b9d2" stroke="#91789e" stroke-width="2.2"/>
 <rect x="10" y="23" width="33" height="21" rx="3.3" fill="#7283a2" stroke="#6b739a" stroke-width="1.8" class="bm-micro-glass"/>
 <path d="M14 38l11-13h7L17 40" fill="none" stroke="#cfe4e8" stroke-width="1.8" opacity=".62"/>
 <rect x="46" y="24" width="8" height="5" rx="1.4" fill="#afcdab" class="bm-device-led"/>
 <circle cx="50" cy="36" r="2.5" fill="#f3e5d7" stroke="#9e88ab" stroke-width="1.3"/>
 <circle cx="50" cy="42" r="1.6" fill="#b495b9"/>`)],
 lamp:["Abajur",svg(`${shadow(32,57,21)}
 <ellipse cx="32" cy="26" rx="26" ry="23" fill="#ffe2a0" class="bm-lamp-halo"/>
 <path d="M32 30v18" stroke="#a77b84" stroke-width="4" stroke-linecap="round"/>
 <path d="M17 55q0-5 6-7h18q6 2 6 7Z" fill="#d29eb7" stroke="#a67b97" stroke-width="2"/>
 <path d="M10 31 19 10q1-3 5-3h16q4 0 5 3l9 21Z" fill="#ecb1bd" stroke="#a47393" stroke-width="2.2" class="bm-lamp-shade"/>
 <path d="M14 27h36m-29-3 4-13m18 13-4-13" stroke="#fff0d0" stroke-width="1.7" stroke-linecap="round"/>
 <path d="M32 32q-4 5-8 0m15 0q4 5 8 0" fill="none" stroke="#c3869e" stroke-width="1.45"/>
 <circle cx="41" cy="42" r="1.9" fill="#f5ce8d"/><path d="M41 32v8" stroke="#aa879a" stroke-width="1.2"/>`)],
 fan:["Ventilador",svg(`${shadow(32,58,21)}
 <path d="M31 37v14" stroke="#728da1" stroke-width="4"/>
 <path d="M15 55q3-6 11-7h12q8 1 11 7Z" fill="#b3d8d6" stroke="#6b95a0" stroke-width="2"/>
 <circle cx="32" cy="24" r="18" fill="#d3ebe0" stroke="#6b97a1" stroke-width="2.2"/>
 <g fill="#87bbb7" stroke="#6c9ca8" stroke-width="1.3" class="bm-fan-blades"><path d="M31 23q-12-9-7-13 11-3 10 12Zm2 2q11-6 13 1 1 8-12 1Zm-2 1q1 13-6 13-8-1 4-13Z"/></g>
 <path d="M19 17q-4 4-2 11m25 6q6-4 5-10" stroke="#f5fff1" stroke-width="2" fill="none" stroke-linecap="round"/>
 <circle cx="32" cy="24" r="3.1" fill="#ebf7e7" stroke="#739fa6" stroke-width="1.3"/>`)],
 alarm:["Despertador",svg(`${shadow()}
 <path d="M21 47l-4 7m27-7 4 7" stroke="#9e7791" stroke-width="3" stroke-linecap="round"/>
 <path d="M25 14q8-7 15 0" fill="none" stroke="#9d7594" stroke-width="2.3"/>
 <path d="M13 21q-5-8 1-12 7-4 12 4zm37 0q5-8-1-12-7-4-12 4Z" fill="#e5bda3" stroke="#ac8191" stroke-width="2"/>
 <circle cx="32" cy="33" r="18" fill="#d0abc5" stroke="#9c7595" stroke-width="2.3"/>
 <circle cx="32" cy="33" r="13.7" fill="#fff4d2" stroke="#b085a2" stroke-width="1.6"/>
 <path d="M32 23v10l6 4" fill="none" stroke="#815c7a" stroke-width="2.2" stroke-linecap="round"/>
 <circle cx="32" cy="33" r="1.6" fill="#df8e83"/>
 <path d="M7 12 5 15m51-3 2 3M7 7l-3 2m52-2 4 2" fill="none" stroke="#e68678" stroke-width="2" stroke-linecap="round" class="bm-audio-wave"/>`)]
};

const cabinets=[
 {name:"Som e TV",key:"audio",icon:"♪",products:["tv","speaker","radio"]},
 {name:"Cozinha",key:"kitchen",icon:"✦",products:["fridge","stove","microwave"]},
 {name:"Quarto",key:"bedroom",icon:"☾",products:["lamp","fan","alarm"]}
];
const productsHtml=ids=>ids.map(id=>{
 const [label,illustration]=products[id];
 const visible=id==="alarm"?"Desper<wbr>tador":id==="fan"?"Venti<wbr>lador":label;
 return `<button type="button" data-bemol-product="${id}" aria-label="${label}" aria-pressed="false">${illustration}<span>${visible}</span></button>`;
}).join("");
export const bemolRoom=`
<div class="bm-wall" aria-hidden="true"></div><div class="bm-floor" aria-hidden="true"></div>
<div class="bm-arch-window" aria-hidden="true"></div>
<div class="bm-aisle-tint" aria-hidden="true"></div>
<div class="bm-wall-lamps" aria-hidden="true"><i></i><i></i></div>
<h2 class="bm-title"><b aria-hidden="true">B</b><span>BEMOL</span><small>ELETRÔNICOS</small></h2>
<p class="bm-status" role="status">Toque nos aparelhos para experimentar.</p>
<div class="bm-cabinets">${cabinets.map(({name,key,icon,products})=>`<section class="bm-cabinet bm-cabinet--${key}" aria-label="${name}"><h3><i aria-hidden="true">${icon}</i>${name}</h3><div class="bm-display">${productsHtml(products)}</div><div class="bm-trim" aria-hidden="true"><i></i><i></i></div></section>`).join("")}</div>
<div class="bm-exit-mat" aria-hidden="true"><svg viewBox="0 0 24 11"><path d="m6 8 6-5 6 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div>`;
