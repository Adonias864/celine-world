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

const windowArt=`<svg viewBox="0 0 100 104" aria-hidden="true"><path d="M3 101V48A47 47 0 0 1 97 48v53Z" fill="#fcf5df" stroke="#c79d8b" stroke-width="5"/><path d="M10 93V48a40 40 0 1 1 80 0v45Z" fill="#9dd9e6"/><circle cx="66" cy="41" r="10" fill="#ffe7a5"/><path d="M10 73q18-23 39-4 18-16 41-11v35H10Z" fill="#abce9d"/><path d="M50 10v84M10 55h80" stroke="#fff6de" stroke-width="5"/><rect y="94" width="100" height="9" rx="4" fill="#dfb998"/></svg>`;
const desk=`<svg viewBox="0 0 135 98" aria-hidden="true">
 <rect x="45" y="6" width="48" height="39" rx="10" fill="#a39bd7" stroke="#7b70aa" stroke-width="4"/>
 <rect x="52" y="36" width="34" height="32" rx="5" fill="#c6b1e8"/><path d="m56 66-4 20m29-20 4 20" stroke="#927eae" stroke-width="5" stroke-linecap="round"/>
 <path d="M19 47v43m96-43v43" stroke="#a98173" stroke-width="8" stroke-linecap="round"/>
 <path d="M13 34h109l8 15H5Z" fill="#ffe7aa" stroke="#c39070" stroke-width="4" stroke-linejoin="round"/>
 <rect x="6" y="48" width="123" height="9" rx="4" fill="#dca97b"/>
 <path d="M43 37q10-5 23 0 12-5 25 0v8q-13-4-25 1-13-5-23-1Z" fill="#fff8e2" stroke="#b97e9c" stroke-width="2"/>
 <path d="M66 37v8" stroke="#b97e9c" stroke-width="2"/>
 </svg>`;
const shelf=`<svg viewBox="0 0 123 136" aria-hidden="true"><rect x="6" y="7" width="111" height="119" rx="10" fill="#e6b28a" stroke="#a77c6a" stroke-width="5"/><rect x="15" y="17" width="93" height="99" rx="4" fill="#bc8d76"/><path d="M15 58h93m-93 37h93" stroke="#f3c894" stroke-width="6"/><g stroke="#805b73" stroke-width="1.5"><rect x="21" y="28" width="13" height="27" rx="3" fill="#e9a3b4"/><rect x="35" y="21" width="12" height="34" rx="3" fill="#b4a0e3"/><rect x="53" y="28" width="12" height="26" rx="3" fill="#f9d880" transform="rotate(-12 59 42)"/><rect x="75" y="67" width="12" height="24" rx="3" fill="#94c7b0"/><rect x="88" y="63" width="13" height="28" rx="3" fill="#b3cfeb"/></g><path d="M30 82q-8-11 0-14 5-1 7 4 5-6 10-1 7 6-10 17Z" fill="#e7a2b6"/><path d="M18 126v7m89-7v7" stroke="#a77c6a" stroke-width="6" stroke-linecap="round"/></svg>`;

export const schoolRoom=`
 <div class="room-wall"></div><div class="room-floor"></div>
 <div class="cw-school-class-banner" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
 <div class="cw-school-room-window">${windowArt}</div>
 <button class="cw-school-board" type="button" data-school-activity="board" aria-label="Mudar a atividade no quadro">
  <span>Hoje na escola</span><strong>ABC</strong><small>✦ &nbsp; 1 + 2 = 3 &nbsp; ✦</small>
 </button>
 <button class="cw-school-books" type="button" data-school-activity="books" aria-label="Explorar a estante de livros">${shelf}</button>
 <p class="cw-school-message" role="status">Toque no quadro ou na estante.</p>
 <div class="cw-school-rug" aria-hidden="true"></div>
 <div class="cw-school-desk desk-left">${desk}</div>
 <div class="cw-school-desk desk-right">${desk}</div>`;
