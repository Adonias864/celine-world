/* Original vector artwork for the salon, kept separate from interactive targets. */
const art=(width,height,content)=>`<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const star=(x,y,fill="#fff0b8")=>`<path d="M0-8 Q1-1 8 0 Q1 1 0 8 Q-1 1-8 0 Q-1-1 0-8Z" transform="translate(${x} ${y})" fill="${fill}"/>`;
const plant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 35V7m0 20L-18 13m18 16l20-13" fill="none" stroke="#518776" stroke-width="2.4"/><path d="M0 20Q-14 5 0-8Q14 3 0 20Z" fill="#7ebc99"/><path d="M-2 27Q-26 29-28 9Q-10 6-2 27Z" fill="#98c8a5"/><path d="M3 28Q8 10 27 11Q25 30 3 28Z" fill="#64a994"/><path d="M-16 33H16L12 53Q0 60-12 53Z" fill="#cb877c" stroke="#a56069" stroke-width="2"/><rect x="-18" y="30" width="36" height="7" rx="3.5" fill="#f2ac97"/><path d="M-7 40l2 10m6-10v11m7-11-2 10" stroke="#eaa598" stroke-width="1.6"/></g>`;
const bottle=(x,y,c,wide=13)=>`<g transform="translate(${x} ${y})"><rect x="3" width="${wide-6}" height="6" rx="2" fill="#94667e"/><rect y="5" width="${wide}" height="20" rx="4" fill="${c}" stroke="#996d85" stroke-width="1.3"/><path d="M3 12h${wide-6}v6H3Z" fill="#fff5df"/><path d="M5 15h${wide-10}" stroke="#a16d8e" stroke-linecap="round"/></g>`;
const scissors=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="-4" cy="6" r="3.5"/><circle cx="4" cy="6" r="3.5"/><path d="M-2 3L7-10M2 3L-7-10"/></g>`;

export const salonFacade=art(320,224,`
<defs><linearGradient id="salon-front" x2="0%" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="#f9d9cf"/><stop offset="1" stop-color="#e9a5b5"/></linearGradient><pattern id="salon-awning" width="38" height="38" patternUnits="userSpaceOnUse"><rect width="38" height="38" fill="#9a78ab"/><path d="M0 0H19V38H0Z" fill="#f7e3ef"/><path d="M0 30H38V38H0Z" fill="#68466b" opacity=".14"/></pattern></defs>
<ellipse cx="160" cy="211" rx="146" ry="10" fill="#6d5e7439"/>
<path d="M24 91H296V198Q296 208 288 208H32Q24 208 24 198Z" fill="url(#salon-front)" stroke="#976885" stroke-width="4"/>
<path d="M30 111H290V196H30Z" fill="none" stroke="#ffe4d8" stroke-width="3"/>
<path d="M24 90V64Q24 53 39 50L118 27Q160 12 202 27L281 50Q296 54 296 64V90Z" fill="#b791c5" stroke="#815c95" stroke-width="4"/>
<path d="M33 69Q41 57 59 54L125 35Q160 24 195 35L261 54Q279 57 287 69" fill="none" stroke="#e2c4df" stroke-width="4" stroke-linecap="round"/>
<rect x="76" y="48" width="168" height="35" rx="17.5" fill="#fff5e8" stroke="#8d648e" stroke-width="3"/>
<text x="174" y="71" text-anchor="middle" fill="#694771" font-family="system-ui,sans-serif" font-size="17" font-weight="900" letter-spacing="2">SALÃO</text><g color="#a06b9b">${scissors(116,65,.95)}</g>${star(222,65,"#db9d80")}
<path d="M22 86H298L312 115Q304 126 293 120Q282 130 269 120Q258 130 245 120Q234 130 221 120Q210 130 197 120Q186 130 173 120Q162 130 149 120Q138 130 125 120Q114 130 101 120Q90 130 77 120Q66 130 53 120Q42 130 29 120Q18 126 8 115Z" fill="url(#salon-awning)" stroke="#88638e" stroke-width="3"/>
<path d="M18 109H302" stroke="#fff4f4" opacity=".36" stroke-width="3"/>
<rect x="45" y="127" width="150" height="61" rx="9" fill="#fff0df" stroke="#a77291" stroke-width="3"/>
<rect class="salon-front-glass" x="52" y="134" width="136" height="47" rx="4" fill="#bee6e4"/>
<path d="M58 159l23-23h11l-37 36m113-31-31 37" stroke="#f4fffa" stroke-width="5" opacity=".7"/>
<path d="M56 175H182M119 135v45" stroke="#a06d8d" stroke-width="3"/>
${bottle(66,150,"#e8a4cb")}${bottle(89,150,"#f7c989",17)}${bottle(137,150,"#a7cbbb",17)}${bottle(162,150,"#d1a9db")}
<rect x="41" y="184" width="158" height="8" rx="4" fill="#b57da1"/>
<path d="M207 207v-60a32 32 0 0 1 64 0v60Z" fill="#895e90"/>
<path d="M214 207v-60a25 25 0 0 1 50 0v60Z" fill="#b68fc4"/>
<path class="salon-front-glass" d="M220 170v-22a19 19 0 0 1 38 0v22Z" fill="#bee6e4"/>
<path d="M222 159l24-23m-7 34 17-18" stroke="#e8faf2" opacity=".78" stroke-width="4"/>
<path d="M239 130v41" stroke="#926c9b" stroke-width="2.6"/><circle cx="224" cy="183" r="4" fill="#ffe3a4"/>
<rect x="201" y="206" width="76" height="8" rx="4" fill="#d8a4a5"/>
${plant(33,172,.62)}${plant(284,172,.64)}
`);

const bench=art(184,100,`
<ellipse cx="92" cy="89" rx="84" ry="8" fill="#86557933"/>
<path d="M24 78v10m137-10v10" stroke="#8c606f" stroke-width="8" stroke-linecap="round"/>
<path d="M17 63V33Q17 15 34 15h115q18 0 18 18v30" fill="#d987a9" stroke="#9b6287" stroke-width="3"/>
<rect x="29" y="21" width="126" height="41" rx="15" fill="#f5b3ca" stroke="#c6769b" stroke-width="2.5"/>
<path d="M43 42h99" stroke="#fff4eb" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 12" opacity=".8"/>
<rect x="8" y="52" width="168" height="31" rx="13" fill="#e79fbb" stroke="#9b6287" stroke-width="3"/>
<path d="M23 59h139q5 1 6 5H16q1-3 7-5z" fill="#f7cfdd"/>
<rect x="11" y="46" width="16" height="24" rx="7" fill="#f0acc5" stroke="#9b6287" stroke-width="2"/>
<rect x="157" y="46" width="16" height="24" rx="7" fill="#f0acc5" stroke="#9b6287" stroke-width="2"/>
<path d="M112 31q8 3 20 0l4 19q-14 5-28 1z" fill="#f9d995" stroke="#c38f73" stroke-width="2"/>
<path d="M119 42q-1-4 3-3q2-3 5 0q1 3-4 6Z" fill="#fff4d8"/>
`);
const wash=art(197,160,`
<ellipse cx="101" cy="149" rx="89" ry="8" fill="#86557930"/>
<path d="M45 104v38m54-38v38" stroke="#886173" stroke-width="7" stroke-linecap="round"/>
<path d="M27 109l8-50q1-12 13-12h23q14 0 16 15l6 37" fill="#9bc9b8" stroke="#617e82" stroke-width="3"/>
<path d="M41 60h33m-37 11h40" stroke="#dcead5" stroke-width="3" stroke-linecap="round"/>
<path d="M33 99h66q9 0 9 10t-9 10H32q-11 0-10-9t11-11Z" fill="#b8ddc8" stroke="#617e82" stroke-width="3"/>
<path d="M107 92h57l-6 53h-46z" fill="#b8a2c6" stroke="#886794" stroke-width="3"/>
<path d="M129 102h17v28h-17z" fill="#d2bcd9"/><path d="M137 65V52q0-12 10-12t10 11" fill="none" stroke="#826882" stroke-width="5" stroke-linecap="round"/>
<path d="M87 71q0-9 11-9h73q13 0 13 9l-7 15q-5 13-23 13h-35q-18 0-25-13z" fill="#fff2e6" stroke="#987993" stroke-width="3"/>
<ellipse cx="136" cy="72" rx="38" ry="6" fill="#b3d1d4"/><path d="M109 79q7 10 19 10h24" fill="none" stroke="#f8d7de" stroke-width="3" stroke-linecap="round"/>
${bottle(166,36,"#b0c7e9",15)}
`);
const styling=art(235,229,`
<ellipse cx="116" cy="217" rx="109" ry="10" fill="#86557931"/>
<path d="M70 94V49a48 48 0 0 1 96 0v45q0 16-16 16H86q-16 0-16-16z" fill="#f6bf93" stroke="#a97483" stroke-width="3"/>
<path d="M77 92V49a41 41 0 0 1 82 0v43q0 11-11 11H88q-11 0-11-11z" fill="#c8e1e8" stroke="#fff2d6" stroke-width="3"/>
<path d="m89 79 53-53m-44 65 53-53" stroke="#edfafa" stroke-linecap="round" stroke-width="6"/>
<g fill="#fff1b4" stroke="#d6a483" stroke-width="1.5"><circle cx="72" cy="38" r="5"/><circle cx="164" cy="38" r="5"/><circle cx="91" cy="12" r="5"/><circle cx="145" cy="12" r="5"/><circle cx="118" cy="5" r="4.5"/><circle cx="72" cy="67" r="5"/><circle cx="164" cy="67" r="5"/><circle cx="72" cy="94" r="5"/><circle cx="164" cy="94" r="5"/></g>
<path d="M20 130H216L208 207H27Z" fill="#d7b5dc" stroke="#9c749e" stroke-width="3"/>
<path d="M33 148h46v23H33zm124 0h45v23h-45zm-124 29h46v19H33zm124 0h45v19h-45z" fill="#e9c9e8" stroke="#b893b7" stroke-width="1.8"/>
<path d="M47 157h19m105 0h18m-142 28h19m105 0h18" stroke="#936988" stroke-width="3" stroke-linecap="round"/>
<rect x="13" y="122" width="211" height="12" rx="6" fill="#fff2df" stroke="#a17b97" stroke-width="3"/>
${bottle(24,96,"#e3a4c7")}${bottle(44,97,"#b0d2bd",17)}${bottle(188,97,"#f2ba9b",17)}
<path d="M118 182v29m-26 0h52" stroke="#886479" stroke-width="6" stroke-linecap="round"/>
<path d="M90 155v-13q0-13 13-13h30q13 0 13 13v18" fill="#ca78a4" stroke="#925b89" stroke-width="3"/>
<path d="M100 137q19-5 35 1" stroke="#edaccb" stroke-width="3" stroke-linecap="round"/>
<rect x="82" y="154" width="72" height="22" rx="10" fill="#eea9c9" stroke="#925b89" stroke-width="3"/>
<path d="M96 161h44" stroke="#ffe0e8" stroke-width="3" stroke-linecap="round"/>
`);
const shelf=art(128,186,`
<ellipse cx="64" cy="174" rx="56" ry="8" fill="#86557931"/>
<path d="M20 95V40a44 36 0 0 1 88 0v55Z" fill="#fce9dd" stroke="#ae8193" stroke-width="3"/>
<path d="M26 93V44a38 35 0 0 1 76 0v49Z" fill="#e5bfcf"/>
<path d="M26 58h76m-76 36h76" stroke="#ac779b" stroke-width="4" stroke-linecap="round"/>
${bottle(38,31,"#f3c388",17)}${bottle(73,31,"#a3cdb5",17)}
${bottle(33,67,"#c0a3d8")}${bottle(55,67,"#f4a9c2",17)}${bottle(80,67,"#a5c4e0")}
<rect x="20" y="95" width="88" height="69" rx="9" fill="#d78dab" stroke="#a56e92" stroke-width="3"/>
<rect x="27" y="103" width="74" height="24" rx="5" fill="#edafc7"/>
<rect x="27" y="131" width="74" height="25" rx="5" fill="#edafc7"/>
<path d="M55 114h18m-18 29h18M28 165v7m72-7v7" fill="none" stroke="#a06d8b" stroke-width="4" stroke-linecap="round"/>
`);
export const salonDoor=art(92,170,`
<path d="M5 166V48a41 41 0 0 1 82 0v118Z" fill="#916890" stroke="#795679" stroke-width="3"/>
<path d="M11 162V48a35 35 0 0 1 70 0v114Z" fill="#c49bc5" stroke="#e8c3db" stroke-width="3"/>
<foreignObject x="19" y="22" width="54" height="70"><div xmlns="http://www.w3.org/1999/xhtml" class="salon-door-glass"></div></foreignObject>
<path d="M19 92V49a27 27 0 0 1 54 0v43Z" fill="none" stroke="#956e9d" stroke-width="3"/>
<path d="M46 22v70M20 59h52" stroke="#956e9d" stroke-width="2"/>
<path d="M25 112h42v35H25Z" fill="#ac80b3" stroke="#e7b9dc" stroke-width="3"/>
<circle cx="65" cy="103" r="4" fill="#fff1b5" stroke="#aa767d" stroke-width="1.5"/>
<rect x="4" y="157" width="84" height="9" rx="3" fill="#dfb2bc"/>
`);
const button=(action,title,icon,cls="")=>`<button type="button" class="salon-action ${cls}" data-salon="${action}"><span aria-hidden="true">${icon}</span>${title}</button>`;
export const salonRoom=`
<div class="salon-wall" aria-hidden="true"></div><div class="salon-floor" aria-hidden="true"></div>
<div class="salon-window" aria-hidden="true"><i></i><b></b></div>
<div class="salon-frames" aria-hidden="true">${art(120,62,`<rect x="8" y="9" width="45" height="45" rx="7" fill="#fff1e1" stroke="#bd91a9" stroke-width="3" transform="rotate(-6 30 30)"/><g color="#a471a6">${scissors(30,31,1.06)}</g><rect x="66" y="6" width="45" height="45" rx="7" fill="#fff1e1" stroke="#bd91a9" stroke-width="3" transform="rotate(6 90 30)"/><path d="M90 37C70 24 85 16 90 24C97 16 109 24 90 37Z" fill="#e79eba"/>`)}</div>
<div class="salon-rug" aria-hidden="true">✦ &nbsp; · &nbsp; ✦</div>
<div class="salon-furniture salon-bench">${bench.replace("</svg>",'<circle cx="72" cy="63" r="0.01" opacity="0" data-salon-pin="bench"/></svg>')}</div>
<div class="salon-furniture salon-wash">${wash.replace("</svg>",'<circle cx="59" cy="108" r="0.01" opacity="0" data-salon-pin="wash"/></svg>')}</div>
<div class="salon-furniture salon-style">${styling.replace("</svg>",'<circle cx="118" cy="163" r="0.01" opacity="0" data-salon-pin="style"/></svg>')}</div>
<div class="salon-furniture salon-shelf">${shelf}</div>
<div class="salon-plant" aria-hidden="true">${art(60,75,plant(30,14,1))}</div>
<div class="salon-lights" aria-hidden="true">${art(240,70,`<path d="M56 0v32m128-32v32" stroke="#a67b9e" stroke-width="2"/><path d="M35 43q4-20 21-20t21 20zM163 43q4-20 21-20t21 20z" fill="#c18eae" stroke="#a0759c" stroke-width="2.5"/><ellipse cx="56" cy="43" rx="21" ry="4" fill="#fff1bb"/><ellipse cx="184" cy="43" rx="21" ry="4" fill="#fff1bb"/>${star(74,56)}${star(167,56)}`)}</div>
<label class="salon-client"><span aria-hidden="true">✦</span><select aria-label="Personagem no salão"></select></label>
<div class="salon-actions">
${button("bench","Sentar","♡","salon-action--bench")}${button("wash","Lavar","♒","salon-action--wash")}${button("look","Novo visual","✦","salon-action--look")}${button("dry","Secar","≋","salon-action--dry")}
</div><div class="salon-mat" aria-hidden="true"><svg viewBox="0 0 22 11" width="19" height="11" fill="none"><path d="m5 8 6-5 6 5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div><b class="salon-room-title" aria-hidden="true">✦ &nbsp; SALÃO DE BELEZA &nbsp; ✦</b><p class="salon-status">Escolha um cuidado ou arraste até um móvel.</p>
`;

export const salonColors=[
 ["#302637","Preto ameixa"],["#52334a","Castanho escuro"],["#76503f","Castanho"],["#ad6b42","Mel"],["#d99a42","Dourado"],["#e6c5a0","Loiro claro"],["#c65c67","Rosa"],["#a85349","Ruivo"],["#8c78bd","Lavanda"],["#538b83","Menta"],["#6286b8","Azul"],["#efe2da","Pérola"]
];

export function salonEffect(scene,actor,kind){
  scene.querySelector(".salon-fx")?.remove();
  const layer=document.createElement("div");layer.className="salon-fx";layer.dataset.salonFx=kind;layer.setAttribute("aria-hidden","true");
  const head=actor.querySelector(actor.classList.contains("cw-modular")?".cw-modular-canvas":".player-face")||actor;
  const r=head.getBoundingClientRect(),b=scene.getBoundingClientRect();
  layer.style.left=(r.left+r.width/2-b.left)/b.width*100+"%";
  layer.style.top=(r.top+r.height*(actor.classList.contains("cw-modular")?.25:.28)-b.top)/b.height*100+"%";
  const tool=kind==="wash"
    ? art(68,48,'<path d="M8 43Q6 20 27 19" fill="none" stroke="#9d79ac" stroke-width="5"/><path d="M21 20q12-14 32-7l6 11-27 10Z" fill="#dcbadf" stroke="#8c689d" stroke-width="2"/><path d="m33 31 23-9" stroke="#fff5e8" stroke-width="3"/>')
    :kind==="dry"
    ? art(68,48,'<path d="M33 23h12l4 19q-3 5-12 2z" fill="#a27aad" stroke="#805d8c" stroke-width="2"/><path d="M15 15l21-7q15-6 21 5t-9 20q-8 4-14-4L15 25Z" fill="#eea4c5" stroke="#8a699e" stroke-width="2"/><path d="M16 15H7v11h9" fill="#b89ac9" stroke="#806197" stroke-width="2"/><path d="M43 12q8-1 10 5" fill="none" stroke="#ffe5ed" stroke-width="3" stroke-linecap="round"/>')
    : "";
  layer.innerHTML=`<b>${tool}</b>`+Array.from({length:9},(_,i)=>`<i style="--i:${i};--x:${(i*31)%91-45}px;--y:${20+(i*17)%35}px"></i>`).join("");
  if(kind==="wash")layer.insertAdjacentHTML("beforeend",Array.from({length:6},(_,d)=>`<em style="--d:${d}"></em>`).join(""));
  scene.append(layer);
  const timer=setTimeout(()=>layer.remove(),kind==="shine"?1150:1550);
  return ()=>{clearTimeout(timer);layer.remove();};
}

/* Native tap, with click fallback for keyboard and assistive technology. */
export function salonTap(button,action){
  let down=null;
  button.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")down={id:e.pointerId,x:e.clientX,y:e.clientY};});
  button.addEventListener("pointercancel",()=>{down=null;});
  button.addEventListener("pointerup",e=>{
    if(!down||down.id!==e.pointerId)return;
    const start=down;down=null;
    if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<9)action();
  });
  button.addEventListener("click",e=>{if(e.detail===0||!(e.pointerType==="touch"||e.sourceCapabilities?.firesTouchEvents))action();});
}
