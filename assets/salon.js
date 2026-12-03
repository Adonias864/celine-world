/* Original vector artwork for the salon, kept separate from interactive targets. */
const art=(width,height,content)=>`<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const star=(x,y,fill="#fff0b8")=>`<path d="M0-8 Q1-1 8 0 Q1 1 0 8 Q-1 1-8 0 Q-1-1 0-8Z" transform="translate(${x} ${y})" fill="${fill}"/>`;
const plant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 35V7m0 20L-18 13m18 16l20-13" fill="none" stroke="#518776" stroke-width="2.4"/><path d="M0 20Q-14 5 0-8Q14 3 0 20Z" fill="#7ebc99"/><path d="M-2 27Q-26 29-28 9Q-10 6-2 27Z" fill="#98c8a5"/><path d="M3 28Q8 10 27 11Q25 30 3 28Z" fill="#64a994"/><path d="M-16 33H16L12 53Q0 60-12 53Z" fill="#cb877c" stroke="#a56069" stroke-width="2"/><rect x="-18" y="30" width="36" height="7" rx="3.5" fill="#f2ac97"/><path d="M-7 40l2 10m6-10v11m7-11-2 10" stroke="#eaa598" stroke-width="1.6"/></g>`;
const bottle=(x,y,c,wide=13)=>`<g transform="translate(${x} ${y})"><rect x="3" width="${wide-6}" height="6" rx="2" fill="#94667e"/><rect y="5" width="${wide}" height="20" rx="4" fill="${c}" stroke="#996d85" stroke-width="1.3"/><path d="M3 12h${wide-6}v6H3Z" fill="#fff5df"/><path d="M5 15h${wide-10}" stroke="#a16d8e" stroke-linecap="round"/></g>`;
const scissors=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="-4" cy="6" r="3.5"/><circle cx="4" cy="6" r="3.5"/><path d="M-2 3L7-10M2 3L-7-10"/></g>`;

// The block is shaped like a jewel box: a scalloped canopy, brass trim and a bow on the roof.
const bow=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#a86483" stroke-width="2.4" stroke-linejoin="round"><path d="M-4 5q-13 17-19 15l5-17m23 2q12 17 19 15l-5-17" fill="#f195ac"/><path d="M-1 0Q-28-20-28-5v8q0 13 27 2m3-5q27-20 27-5v8q0 13-27 2" fill="#f7a9c0"/><path d="M-20-4l16 6m24-6L4 2" stroke="#ffdae2" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="-5" width="12" height="13" rx="4" fill="#f9c0cd"/></g>`;
const curl=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-7" y="-14" width="14" height="28" rx="6" fill="${c}" stroke="#9d738b" stroke-width="1.5"/><path d="M-5-8h10m-10 5h10m-10 5h10m-10 5h10" stroke="#fffaf0" stroke-width="1.25" opacity=".72"/></g>`;
const storefrontWaves=Array.from({length:9},(_,i)=>`<path d="M${14+i*32} 93q-2 9-5 18h34q-2-9-5-18Z" fill="${i%2?'#f7cfb7':'#ade2cc'}" stroke="${i%2?'#e4a792':'#80b3a6'}" stroke-width="1.3"/><path d="M${15+i*32} 97h14" stroke="#fff5da" stroke-width="2.2" stroke-linecap="round"/>`).join("");
export const salonFacade=art(320,224,`
<ellipse cx="161" cy="215" rx="150" ry="7" fill="#78586c40"/>
<path d="M22 89h276v116q0 5-7 5H29q-7 0-7-6Z" fill="#f9c6b5" stroke="#906779" stroke-width="3.4"/>
<path d="M30 110h260v88H30z" fill="#ffdeca"/>
<path d="M30 130h260m-260 25h260m-260 25h260" stroke="#efbcaf" stroke-width="2"/>
<path d="M14 93V67q0-12 13-16l42-8q14-25 43-26h95q30 3 44 25l43 11q11 4 11 14v26Z" fill="#a697c9" stroke="#7e648f" stroke-width="3.5"/>
<path d="M20 74q3-11 17-14l51-11q8-23 28-26h85q23 2 31 26l52 11q11 3 13 13" fill="none" stroke="#ddc9e4" stroke-width="4" stroke-linecap="round"/>
<path d="M71 81V59q0-16 17-16h143q16 0 16 16v22Z" fill="#f9dfb5" stroke="#a47883" stroke-width="3"/>
<rect x="78" y="49" width="162" height="27" rx="11" fill="#fff4de"/>
<text x="159" y="67.5" text-anchor="middle" fill="#694b78" font-family="system-ui,sans-serif" font-size="16" font-weight="900" letter-spacing="1.6">SALÃO</text>
<g color="#9d6493">${scissors(103,62,.7)}</g>${star(214,62,"#dc9c7f")}${bow(158,23,.78)}
<path d="M15 86h289l12 27q1 8-12 8H17q-13-1-13-8Z" fill="#e0efd7" stroke="#827c85" stroke-width="3"/>
${storefrontWaves}
<path d="M8 113h304v5q0 9-15 8-9 0-15-6-7 9-16 7-9 0-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 8-16 7-9-1-15-7-7 7-16 6-10 0-10-9Z" fill="#86c9b4" stroke="#76998c" stroke-width="2"/>
<rect x="41" y="133" width="149" height="61" rx="14" fill="#fff4dc" stroke="#ad798b" stroke-width="3"/>
<rect x="47" y="139" width="137" height="49" rx="9" class="salon-front-glass" fill="#c3e7e5" stroke="#9bb9ba" stroke-width="2"/>
<path d="M56 167l22-26h13l-35 42m112-40-27 41" stroke="#f9fffa" stroke-width="5" opacity=".6"/>
<path d="M112 139v50m-63-10h133" stroke="#a88198" stroke-width="3"/>
${bottle(67,152,"#eba4ce")}${bottle(87,152,"#f5bc80",16)}${curl(129,164,"#efb7cd")}${curl(145,164,"#cdaddd")}${bottle(163,152,"#a5cfb4")}
<path d="M38 190h156v8H38z" fill="#c587a0" stroke="#ad798b" stroke-width="2"/>
<path d="M206 206v-49a32 32 0 0 1 64 0v49Z" fill="#f8dbb4" stroke="#a77886" stroke-width="3"/>
<path d="M213 206v-48a25 25 0 0 1 50 0v48Z" fill="#9fcabe" stroke="#719d91" stroke-width="3"/>
<path d="M219 172v-13a19 19 0 0 1 38 0v13Z" class="salon-front-glass" fill="#c3e7e5" stroke="#719d91" stroke-width="2"/>
<path d="M238 140v32m-17-13h34" stroke="#fff4dc" stroke-width="2.2"/>
<rect x="220" y="182" width="35" height="16" rx="5" fill="#b7ddd0" stroke="#79a79b" stroke-width="1.7"/>
<circle cx="255" cy="178" r="3" fill="#ffed9e" stroke="#a27b75" stroke-width="1.1"/>
<path d="M202 206h73v6h-73z" fill="#d79ca1" stroke="#b5818b" stroke-width="1.8"/>
<path d="M275 144v53m-5-50h20" stroke="#a28593" stroke-width="3" stroke-linecap="round"/>
<rect x="273" y="149" width="20" height="20" rx="7" fill="#fff0cf" stroke="#bd899a" stroke-width="2"/>
<g color="#ac7e9a">${scissors(283,158,.65)}</g>
${plant(29,176,.58)}${plant(286,179,.53)}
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
<path d="M38 39q12-9 24 0l5 10q-14 7-31 0z" fill="#b7dac6" stroke="#7ca69d" stroke-width="2"/>
<path d="M43 42q8 3 17 0m-16 4q8 3 17 0" fill="none" stroke="#e8f2d5" stroke-width="2" stroke-linecap="round"/>
<path d="M32 73h120" stroke="#fff1df" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 5"/>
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
<path d="M113 106h46m-45 8h44m-43 8h42" stroke="#ead9e8" stroke-width="2" stroke-linecap="round"/>
<path d="M27 89q-7-1-10 5v15q0 4 5 4h7l8-19q-3-6-10-5Z" fill="#ebacc5" stroke="#ae789d" stroke-width="1.8"/>
<path d="M19 97h13m-13 5h12" stroke="#fff0e7" stroke-width="2"/>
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
<path d="M58 112q10-7 19 0l-2 7H58Z" fill="#ab82b1" stroke="#966b9a" stroke-width="1.6"/>
<path d="M62 112l1-4m3 4v-4m4 4-1-4m4 4-1-4" stroke="#a175a3" stroke-width="1.3" stroke-linecap="round"/>
<g color="#755d8a">${scissors(153,116,.58)}</g>
<path d="M81 85q42-16 75 0" fill="none" stroke="#f1f9f2" stroke-width="1.6" opacity=".75"/>
${star(148,56,"#fff9e8")}${star(90,68,"#fff9e8")}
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
<div class="salon-wall" aria-hidden="true"></div><div class="salon-floor" aria-hidden="true"></div><div class="salon-wash-bay" aria-hidden="true"></div>
<div class="salon-towel-rail" aria-hidden="true">${art(106,62,`<path d="M8 20h90" stroke="#ac7f91" stroke-width="5" stroke-linecap="round"/><path d="M18 16h23v32l-6-3-6 3-6-3-5 3z" fill="#ecabc9" stroke="#b97b9c" stroke-width="2"/><path d="M23 20h13m-13 18h13" stroke="#f9d4e4" stroke-width="3" stroke-linecap="round"/><path d="M52 17h34v35l-6-4-6 4-6-4-6 4-10-4z" fill="#e8c6a1" stroke="#b69185" stroke-width="2"/><path d="M57 22h23m-23 20h23" stroke="#fff1ce" stroke-width="2.5" stroke-linecap="round"/><circle cx="6" cy="20" r="4" fill="#f7dba6"/><circle cx="100" cy="20" r="4" fill="#f7dba6"/>`)}</div>
<div class="salon-finish-card" aria-hidden="true">${art(70,57,`<rect x="7" y="5" width="56" height="46" rx="10" fill="#f9edcf" stroke="#b1849e" stroke-width="2.6"/><rect x="12" y="10" width="46" height="36" rx="6" fill="#d7c0e2"/>${bow(34,24,.49)}${star(47,31,"#fff6d7")}`)}</div>
<div class="salon-window" aria-hidden="true"><i></i><b></b></div>
<div class="salon-frames" aria-hidden="true">${art(120,62,`<rect x="8" y="9" width="45" height="45" rx="7" fill="#fff1e1" stroke="#bd91a9" stroke-width="3" transform="rotate(-6 30 30)"/><g color="#a471a6">${scissors(30,31,1.06)}</g><rect x="66" y="6" width="45" height="45" rx="7" fill="#fff1e1" stroke="#bd91a9" stroke-width="3" transform="rotate(6 90 30)"/><path d="M90 37C70 24 85 16 90 24C97 16 109 24 90 37Z" fill="#e79eba"/>`)}</div>
<div class="salon-rug" aria-hidden="true">${art(244,45,`<ellipse cx="122" cy="25" rx="118" ry="19" fill="#c38bac80"/><ellipse cx="122" cy="21" rx="118" ry="19" fill="#ddc5e5" stroke="#ab7fae" stroke-width="2.4"/><ellipse cx="122" cy="21" rx="107" ry="14" fill="#f3deed" stroke="#fff1df" stroke-width="1.5" stroke-dasharray="2 4"/>${bow(122,22,.55)}${star(70,21,"#bb97cc")}${star(175,21,"#bb97cc")}`)}</div>
<div class="salon-furniture salon-bench">${bench.replace("</svg>",'<circle cx="72" cy="63" r="0.01" opacity="0" data-salon-pin="bench"/></svg>')}</div>
<div class="salon-furniture salon-wash">${wash.replace("</svg>",'<circle cx="59" cy="108" r="0.01" opacity="0" data-salon-pin="wash"/></svg>')}</div>
<div class="salon-furniture salon-style">${styling.replace("</svg>",'<circle cx="118" cy="163" r="0.01" opacity="0" data-salon-pin="style"/></svg>')}</div>
<div class="salon-furniture salon-shelf">${shelf}</div>
<div class="salon-plant" aria-hidden="true">${art(60,75,plant(30,14,1))}</div>
<div class="salon-lights" aria-hidden="true">${art(240,70,`<path d="M56 0v32m128-32v32" stroke="#a67b9e" stroke-width="2"/><path d="M35 43q4-20 21-20t21 20zM163 43q4-20 21-20t21 20z" fill="#c18eae" stroke="#a0759c" stroke-width="2.5"/><ellipse cx="56" cy="43" rx="21" ry="4" fill="#fff1bb"/><ellipse cx="184" cy="43" rx="21" ry="4" fill="#fff1bb"/>${star(74,56)}${star(167,56)}`)}</div>
<label class="salon-client"><span aria-hidden="true">✦</span><select aria-label="Personagem no salão"></select></label>
<div class="salon-actions">
${button("bench","Sentar","♡","salon-action--bench")}${button("wash","Lavar","♒","salon-action--wash")}${button("look","Novo visual","✦","salon-action--look")}${button("dry","Secar","≋","salon-action--dry")}
</div><div class="salon-mat" aria-hidden="true"><svg viewBox="0 0 22 11" width="19" height="11" fill="none"><path d="m5 8 6-5 6 5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div><b class="salon-room-title" aria-hidden="true">SALÃO DE BELEZA</b><p class="salon-status">Escolha um cuidado ou arraste até um móvel.</p>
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
