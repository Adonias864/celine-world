export const schoolName="Escola Mª do Socorro Queiroz Farias";
const art=`<svg class="school-street-art" viewBox="0 0 540 300" aria-hidden="true" focusable="false">
 <defs>
  <linearGradient id="cw-school-wall" x2="0" y2="1"><stop stop-color="#fff5de"/><stop offset="1" stop-color="#f3cd9f"/></linearGradient>
  <linearGradient id="cw-school-roof" x2="0" y2="1"><stop stop-color="#c6a9ec"/><stop offset="1" stop-color="#9572ce"/></linearGradient>
  <linearGradient id="cw-school-glass" x2="0" y2="1"><stop stop-color="#d8f8fd"/><stop offset="1" stop-color="#83c6d3"/></linearGradient>
 </defs>
 <ellipse cx="272" cy="288" rx="252" ry="10" fill="#6d735f" opacity=".22"/>
 <path d="M85 281V156h116V99h139v57h115v125Z" fill="url(#cw-school-wall)" stroke="#a98477" stroke-width="5" stroke-linejoin="round"/>
 <path d="M93 160h112v14H93zm241 0h114v14H334z" fill="#d6aa97" opacity=".44"/>
 <path d="M187 159H70l11-21q4-12 18-12h88m165 33h119l-11-21q-4-12-18-12h-90" fill="#a78bd9" stroke="#765fa2" stroke-width="5" stroke-linejoin="round"/>
 <path d="M84 146h103m166 0h106" stroke="#e5d4f8" stroke-width="4" stroke-linecap="round"/>
 <path d="M179 110 261 53q9-7 18 0l82 57v171H179Z" fill="#ffefd4" stroke="#ba907a" stroke-width="5" stroke-linejoin="round"/>
 <path d="M165 107 256 39q14-12 28 0l91 68q8 6 3 13-4 7-13 3L270 55l-94 68q-9 4-13-3-4-7 2-13Z" fill="url(#cw-school-roof)" stroke="#785fa5" stroke-width="5"/>
 <path d="M174 111 261 46q9-8 18 0l87 65" stroke="#e8d8fa" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M268 35V9" stroke="#9978af" stroke-width="5" stroke-linecap="round"/>
 <path d="M271 10q20-8 36 2l-12 7 12 8q-18 2-36-4Z" fill="#f2a6bb" stroke="#b56f96" stroke-width="2.5" stroke-linejoin="round"/>
 <circle cx="270" cy="96" r="24" fill="#fdf4df" stroke="#d2a68e" stroke-width="4"/>
 <circle cx="270" cy="96" r="17" fill="#fffaf0" stroke="#e5c7af" stroke-width="2"/>
 <path d="M270 85v11l8 4m-8 8v1m-13-13h1m24 0h1" fill="none" stroke="#776592" stroke-width="2.5" stroke-linecap="round"/>
 ${[103,376].map((x,i)=>`<g transform="translate(${x} 181)">
  <rect width="61" height="63" rx="12" fill="#fff8e6" stroke="#c19183" stroke-width="3"/>
  <rect x="6" y="6" width="49" height="51" rx="7" fill="url(#cw-school-glass)"/>
  <path d="M11 29 29 10m-8 38 31-31" stroke="#fff" opacity=".48" stroke-width="4" stroke-linecap="round"/>
  <path d="M30 7v50M7 31h47" stroke="#fff1dc" stroke-width="3.5"/>
  <rect x="-4" y="57" width="69" height="9" rx="4" fill="${i?"#dcb8e9":"#ebb39f"}" stroke="#b48ca1" stroke-width="2"/>
  <path d="M3 58q2-11 8 0 2-15 8 0 3-11 8 0m11 0q4-13 9 0 4-13 8 0" stroke="#6aab8e" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>`).join("")}
 <path d="M212 279v-57a58 58 0 0 1 116 0v57Z" fill="#e3c1ef" stroke="#ae8ac9" stroke-width="5"/>
 <path d="M224 279v-52a46 46 0 0 1 92 0v52Z" fill="#8ccac2" stroke="#579c99" stroke-width="4"/>
 <path d="M228 229a42 42 0 0 1 84 0Z" fill="url(#cw-school-glass)" stroke="#619e9b" stroke-width="3"/>
 <path d="M270 188v91m-44-48h88" stroke="#e2f3eb" stroke-width="3.2"/>
 <rect x="252" y="248" width="8" height="4" rx="2" fill="#f7dc93"/><rect x="280" y="248" width="8" height="4" rx="2" fill="#f7dc93"/>
 <path d="M200 278h140l18 11H182Z" fill="#e8cbb0" stroke="#bf9f8e" stroke-width="3" stroke-linejoin="round"/>
 ${[60,449].map(x=>`<g transform="translate(${x} 233)">
 <path d="M7 27C-8 24-6 5 5 6 7-8 25-9 32 2 47 1 51 19 39 27Z" fill="#95c69f" stroke="#67977c" stroke-width="3"/>
 <path d="M20 28V11m0 10 8-7m-8 7-9-7" stroke="#d4e9b6" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M4 28h38l-5 20H9Z" fill="#e7ad96" stroke="#b68183" stroke-width="3"/><rect x="2" y="26" width="42" height="8" rx="3" fill="#f4c9a9"/>
 </g>`).join("")}
 <path d="M97 278h66m214 0h66" stroke="#c5a68f" stroke-width="3" stroke-linecap="round"/>
 </svg>`;

export const schoolFacade=`<button type="button" class="cw-town-school">
 ${art}
 <span class="cw-school-sign"><span>Escola Mª do Socorro</span> <span>Queiroz Farias</span></span>
 <span class="cw-school-entry" aria-hidden="true"></span>
 </button>`;

export const schoolDoor=`<svg class="cw-school-door-art" viewBox="0 0 114 204" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="school-door-panel" x2="1" y2="1"><stop stop-color="#bde1d6"/><stop offset="1" stop-color="#82bbb5"/></linearGradient></defs>
 <path d="M5 202V41Q5 5 40 4h34q35 1 35 37v161Z" fill="#a997bc" stroke="#725a93" stroke-width="3"/>
 <path d="M12 201V43Q12 12 43 12h28q31 0 31 31v158Z" fill="#e8d9f2"/>
 <path d="M20 199V46q0-26 26-26h22q26 0 26 26v153Z" fill="url(#school-door-panel)" stroke="#679c95" stroke-width="3"/>
 <path d="M32 87V51a25 25 0 0 1 50 0v36Z" fill="#d4f3f1" stroke="#f0f7e8" stroke-width="4"/>
 <g class="cw-school-view-day"><path d="M35 74q11-13 20-4 14-22 24-7v20H35Z" fill="#b6d8ac"/></g>
 <g class="cw-school-view-night">
  <path d="M35 85V51a22 22 0 0 1 44 0v34Z" fill="#5b709f"/>
  <path d="M35 76q11-14 20-5 13-17 24-6v20H35Z" fill="#526d75"/>
  <path d="M46 51h4m-2-2v4m16 4h4m-2-2v4" stroke="#fff0c1" stroke-width="1.2" stroke-linecap="round"/>
 </g>
 <path d="M57 32v54M34 64h46" stroke="#f0f7e8" stroke-width="2.5"/>
 <rect x="31" y="105" width="52" height="21" rx="5" fill="#fff2d5" stroke="#afd1c3" stroke-width="2"/>
 <text x="57" y="119" font-family="system-ui,sans-serif" text-anchor="middle" font-size="11" font-weight="850" fill="#526983">RUA</text>
 <rect x="31" y="142" width="46" height="45" rx="7" fill="#a2d2c4" stroke="#6ea89c" stroke-width="2"/>
 <rect x="80" y="135" width="8" height="15" rx="4" fill="#659e99"/>
 <circle cx="84" cy="140" r="4.6" fill="#f3ca75" stroke="#cda661" stroke-width="1.4"/>
 <path d="M7 201h100" stroke="#825d8c" stroke-width="4" stroke-linecap="round"/>
 </svg>`;

const windowArt=`<svg viewBox="0 0 112 118" aria-hidden="true">
 <path d="M5 108V55a51 51 0 0 1 102 0v53Z" fill="#fcf5df" stroke="#ba957f" stroke-width="5"/>
 <defs><clipPath id="cw-school-view-clip"><path d="M13 100V55a43 43 0 0 1 86 0v45Z"/></clipPath></defs>
 <g clip-path="url(#cw-school-view-clip)">
  <g class="cw-school-view-day"><rect x="12" y="10" width="89" height="92" fill="#a4dce7"/><circle cx="68" cy="42" r="10" fill="#ffe8a2"/><path d="M13 74q20-16 42 0 22-23 44-13v39H13Z" fill="#b6d5a4"/></g>
  <g class="cw-school-view-night"><rect x="12" y="10" width="89" height="92" fill="#526598"/>
   <path d="M71 33a11 11 0 1 0 9 16 10 10 0 0 1-9-16Z" fill="#fff0bb"/>
   <path d="M40 36h6m-3-3v6m7 10h5m-2.5-2.5v5m26 6h5m-2.5-2.5v5" fill="none" stroke="#f5edff" stroke-width="1.5" stroke-linecap="round"/>
   <circle cx="47" cy="61" r="1.1" fill="#fff4d6"/><circle cx="67" cy="66" r="1.2" fill="#fff4d6"/><circle cx="63" cy="30" r="1" fill="#fff4d6"/>
   <path d="M13 76q20-18 42 0 22-23 44-13v39H13Z" fill="#536d79"/><path d="M12 88q24-12 45 3 26-12 43-10v24H12Z" fill="#425b6b"/>
  </g>
 </g>
 <path d="M56 14v86M13 61h86" stroke="#fff4dc" stroke-width="4"/>
 <path d="M19 54Q27 25 42 20q-2 27-23 51Z" fill="#e4a6c4" stroke="#b981a4" stroke-width="2"/>
 <path d="M93 54Q85 25 70 20q2 27 23 51Z" fill="#e4a6c4" stroke="#b981a4" stroke-width="2"/>
 <path d="M18 63l11 3m65-3-11 3" stroke="#f9e1a8" stroke-width="3" stroke-linecap="round"/>
 <rect x="2" y="101" width="108" height="12" rx="5" fill="#deba91" stroke="#c19c83" stroke-width="2"/>
 </svg>`;

const desk=(chair,edge,bag,notebook,front)=>`<svg viewBox="0 0 182 133" aria-hidden="true">
 ${front?"":`
 <ellipse cx="90" cy="119" rx="76" ry="8" fill="#875b6c" opacity=".16"/>
 <path d="M62 36V19q0-9 10-9h36q10 0 10 9v31H62Z" fill="${chair}" stroke="${edge}" stroke-width="4"/>
 <rect x="69" y="15" width="42" height="24" rx="7" fill="#fff" opacity=".22"/>
 <path d="M79 27h22" stroke="${edge}" opacity=".55" stroke-width="3" stroke-linecap="round"/>
 <path d="m70 69-6 43m45-43 5 44" stroke="${edge}" stroke-width="5" stroke-linecap="round"/>
 <rect x="67" y="62" width="46" height="15" rx="7" fill="${chair}" stroke="${edge}" stroke-width="3"/>
 <rect class="cw-school-seat-pin" x="88" y="68" width="5" height="1" fill="transparent" pointer-events="none"/>`}
 ${front?`<path d="M25 65 20 113m139-48 5 48" stroke="#a88175" stroke-width="8" stroke-linecap="round"/>
 <path d="M21 109v9m143-9v9" stroke="#837195" stroke-width="8" stroke-linecap="round"/>
 <path d="M37 62h110v12q0 10-10 10H46q-9 0-9-10Z" fill="#d8a981" stroke="#ac806e" stroke-width="3"/>
 <path d="M55 73h70" stroke="#f4d5ab" stroke-width="3" stroke-linecap="round"/>
 <path d="M29 39h124l18 19q3 5-4 8H14q-7-2-3-8Z" fill="#f5d6a0" stroke="#ad866e" stroke-width="4" stroke-linejoin="round"/>
 <path d="M14 58h153v7q0 7-6 7H20q-6 0-6-7Z" fill="#dfaa7f" stroke="#ad866e" stroke-width="3"/>
 <path d="M21 62h138" stroke="#fae5ba" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M49 45q13-4 25 1 12-5 25-1l3 10q-15-4-28 1-13-5-27-1Z" fill="#fff8e5" stroke="${notebook}" stroke-width="2" stroke-linejoin="round"/>
 <path d="M74 46v9m-21-6 15 1m13 0 13-1" stroke="${notebook}" stroke-width="1.4" opacity=".75"/>
 <path d="m112 53 14-7" stroke="#af82a5" stroke-width="4" stroke-linecap="round"/><path d="m125 47 4-2" stroke="#fef0be" stroke-width="2" stroke-linecap="round"/>
 <path d="M122 87q0-10 10-10h12q11 0 11 10v20q0 5-5 5h-23q-5 0-5-5Z" fill="${bag}" stroke="#8c6c97" stroke-width="3"/>
 <path d="M132 78v-3q5-7 12 0v3m-15 17h19v8h-19Z" stroke="#fff0d6" stroke-width="2.5" stroke-linejoin="round" fill="none"/>`:""}
 </svg>`;

const shelf=`<svg viewBox="0 0 130 133" aria-hidden="true">
 <ellipse cx="65" cy="127" rx="58" ry="5" fill="#765c54" opacity=".2"/>
 <rect x="8" y="21" width="114" height="101" rx="10" fill="#edc69d" stroke="#ac866f" stroke-width="4"/>
 <rect x="15" y="30" width="100" height="84" rx="6" fill="#c69b80"/>
 <path d="M15 68h100m-100 33h100" stroke="#f8d9a7" stroke-width="5"/>
 <g stroke="#947692" stroke-width="1.5">
  <rect x="22" y="43" width="12" height="22" rx="3" fill="#f3abbe"/><rect x="35" y="37" width="11" height="28" rx="3" fill="#bbabea"/><rect x="50" y="42" width="11" height="22" rx="3" fill="#ffe196" transform="rotate(-9 56 51)"/>
  <rect x="85" y="78" width="11" height="20" rx="3" fill="#98ccbe"/><rect x="98" y="74" width="11" height="24" rx="3" fill="#a9caea"/>
 </g>
 <path d="M73 55q8-13 18 0v9H73Z" fill="#eaadc0"/><path d="M72 19h25m-13-2V9" stroke="#a897b7" stroke-width="3" stroke-linecap="round"/>
 <circle cx="84" cy="9" r="8" fill="#a9dbea" stroke="#88a7c0" stroke-width="2"/><path d="m78 9 4-3 4 2-1 4-4 4" fill="#9bc89f"/>
 <rect x="23" y="82" width="37" height="14" rx="5" fill="#e8c0d9" stroke="#ad86a8" stroke-width="2"/><path d="M36 87h11" stroke="#fbecd1" stroke-width="2" stroke-linecap="round"/>
 </svg>`;

const desks=[
 ["left","esquerda","#b7a9e7","#8875b1","#e7b2cb","#bb83a3"],
 ["right","direita","#9ecfc3","#6f9fa3","#c0b5ed","#8c8abe"]
];
const classroomDesks=desks.map(([side,label,...colors])=>`
 <div class="cw-school-desk desk-${side}" data-school-desk="${side}">${desk(...colors,false)}</div>
 <div class="cw-school-desk desk-${side} cw-school-desk-front">${desk(...colors,true)}</div>
 <button type="button" class="cw-school-seat seat-${side}" data-school-seat="${side}" aria-label="Sentar na carteira da ${label}"></button>`).join("");

export const schoolRoom=`
 <div class="room-wall"></div><div class="room-floor"></div>
 <div class="cw-school-class-banner" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
 <div class="cw-school-room-window">${windowArt}</div>
 <button class="cw-school-board" type="button" data-school-activity="board" aria-label="Mudar a atividade no quadro">
  <i class="school-chalk-stars" aria-hidden="true">✧</i><span>Hoje na escola</span><strong>ABC</strong><small>✦ &nbsp; 1 + 2 = 3 &nbsp; ✦</small>
  <i class="school-chalk-tray" aria-hidden="true"><b></b><b></b><em></em></i>
 </button>
 <button class="cw-school-books" type="button" data-school-activity="books" aria-label="Explorar a estante de livros">${shelf}</button>
 <p class="cw-school-message" role="status">Toque numa carteira para sentar.</p>
 <div class="cw-school-rug" aria-hidden="true"></div>
 ${classroomDesks}`;
