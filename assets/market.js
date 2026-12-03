/* Original produce illustrations sit alongside the game's existing portable food IDs. */
const svg=(view,body,cls="")=>`<svg class="${cls}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
const leaves='<path d="M24 12Q23 3 31 4Q31 10 24 12Z" fill="#77ba87"/><path d="M24 13q-2-6-4-7" stroke="#8b5a48" stroke-width="2.7" fill="none"/>';
const dots='<circle cx="20" cy="19" r="1.15"/><circle cx="28" cy="18" r="1.15"/><circle cx="24" cy="24" r="1.15"/><circle cx="18" cy="25" r="1.15"/><circle cx="28" cy="27" r="1.15"/><circle cx="23" cy="31" r="1.15"/>';
const produce={
 "🍎":["Maçã",'<path d="M24 14c10-8 19 2 16 12-2 10-9 15-16 11-8 4-14-2-17-11-3-10 6-20 17-12Z" fill="#ef8990" stroke="#b65c69" stroke-width="2"/>'+leaves+'<path d="M12 21q2-5 7-5" stroke="#ffd0c2" stroke-width="2.7" fill="none"/>'],
 "🍌":["Banana",'<path d="M12 8c-1 13 8 22 21 21l4-3 4 2-2 5C21 47 4 31 7 12L7 8Z" fill="#f7d37d" stroke="#bc8c54" stroke-width="2"/><path d="M10 12q1 20 24 20" fill="none" stroke="#fff0b0" stroke-width="3"/><path d="M7 9V5h5l1 5m27 16 2 2" stroke="#856347" stroke-width="2.5"/>'],
 "🍓":["Morango",'<path d="M11 19c0-12 26-13 26 0 0 9-9 20-13 20S11 28 11 19Z" fill="#ef8e98" stroke="#b85572" stroke-width="2"/><path d="m13 15 5-6 6 3 5-5 2 5 5 1-7 4-5-2-4 3Z" fill="#7cb894"/><g fill="#fff0b2">'+dots+'</g>'],
 "🍇":["Uva",'<path d="M24 14q-4-10 8-10" fill="none" stroke="#759776" stroke-width="3"/><path d="M23 10Q21 3 13 5l3 7z" fill="#80b99a"/><g fill="#bc98d3" stroke="#8963a7" stroke-width="1.5"><circle cx="17" cy="17" r="6"/><circle cx="28" cy="17" r="6"/><circle cx="35" cy="23" r="5.4"/><circle cx="12" cy="25" r="5.7"/><circle cx="23" cy="25" r="6.5"/><circle cx="29" cy="32" r="5.6"/><circle cx="19" cy="34" r="5.5"/></g><circle cx="21" cy="22" r="2" fill="#ead9ee"/>'],
 "🍊":["Laranja",'<circle cx="24" cy="23" r="15.5" fill="#f8bd77" stroke="#bd8058" stroke-width="2"/><path d="M23 9q3-9 13-5-3 8-13 5" fill="#81b990"/><path d="M12 24q0-6 4-9" stroke="#ffe3b1" stroke-width="3" fill="none"/><g fill="#d38d5d"><circle cx="29" cy="27" r="1.1"/><circle cx="32" cy="24" r="1.1"/><circle cx="34" cy="29" r="1.1"/></g>'],
 "🥕":["Cenoura",'<path d="M28 15q-3-9 4-12l2 9q6-8 9-4-1 6-11 11" fill="#7eb998"/><path d="M27 12c9 0 13 8 8 14S8 41 6 38s11-24 21-26Z" fill="#f7a573" stroke="#ba7556" stroke-width="2"/><path d="m25 19 4 4m-10 1 3 3m-8 0 4 4" stroke="#ce7b55" stroke-width="2" stroke-linecap="round"/>'],
 "🍅":["Tomate",'<path d="M39 24c0 9-7 14-15 14S8 33 8 24 14 12 24 13 39 16 39 24Z" fill="#ed8e7c" stroke="#b86661" stroke-width="2"/><path d="m15 15 7-2 2-6 2 6 7 1-5 3 2 3-6-3-7 2 3-3Z" fill="#76ac83"/><path d="M13 25q0-4 4-6" stroke="#ffc4a9" stroke-width="2.5" fill="none"/>'],
 "🍞":["Pão",'<path d="M10 15Q10 7 24 7t14 8l-3 6v17H13V21Z" fill="#d9a16a" stroke="#a67056" stroke-width="2"/><path d="M14 15q1-5 10-5t10 5l-3 4v15H17V19Z" fill="#fff0c7"/><path d="M20 19l3-4m2 10 4-5" stroke="#deb187" stroke-width="2" stroke-linecap="round"/>'],
 "🧀":["Queijo",'<path d="m8 22 22-12 11 11v12l-33 5Z" fill="#f2bf79" stroke="#ba8a5b" stroke-width="2"/><path d="m8 22 22-12 11 11-33 7Z" fill="#ffdea1" stroke="#ba8a5b" stroke-width="1.5"/><g fill="#dc995f"><ellipse cx="29" cy="19" rx="3.4" ry="2"/><ellipse cx="18" cy="22" rx="3.4" ry="1.7"/><circle cx="17" cy="31" r="2.1"/><circle cx="32" cy="28" r="2.6"/></g>'],
 "🍪":["Biscoito",'<path d="M39 22c0 11-6 17-16 17S7 32 7 22 14 7 23 7 39 14 39 22Z" fill="#e0ad82" stroke="#ad7861" stroke-width="2"/><path d="M11 23q0-8 10-12" fill="none" stroke="#f4cea2" stroke-width="3"/><g fill="#885b53"><circle cx="21" cy="17" r="2.5"/><circle cx="31" cy="19" r="2.7"/><circle cx="16" cy="24" r="2.1"/><circle cx="23" cy="30" r="2.9"/><circle cx="32" cy="28" r="2"/></g>'],
 "🥛":["Leite",'<g class="cw-milk-carton"><path d="m10 17 5-7h17l6 7v22H10Z" fill="#eef4ef" stroke="#829eb1" stroke-width="2"/><path d="M11 22h25v12H11Z" fill="#a4cbde"/><path d="m11 17 4-7h17l5 7Zm18 0 3-7m-3 7v22" fill="none" stroke="#829eb1" stroke-width="1.6"/><path d="M32 10 36 8l3 5-3 2Z" fill="#d4e9f0" stroke="#829eb1" stroke-width="1.3" stroke-linejoin="round"/><path d="M20 24q-5 6 0 8 5-2 0-8Z" fill="#fff"/></g>'],
 "🧃":["Suco",'<g class="cw-juice-carton"><path d="M26 16V7l9-4" fill="none" stroke="#6e538a" stroke-width="3.4" stroke-linecap="round"/><path d="M10 16l6-4h22l-5 4Z" fill="#ffde8d" stroke="#a76754" stroke-width="1.8" stroke-linejoin="round"/><path d="M33 16l5-4v24l-5 5Z" fill="#d78560" stroke="#a76754" stroke-width="1.8" stroke-linejoin="round"/><rect x="10" y="16" width="23" height="25" rx="1.6" fill="#ffba68" stroke="#a76754" stroke-width="1.8"/><rect x="13" y="21" width="17" height="16" rx="2" fill="#fff3c6"/><circle cx="21.5" cy="29.5" r="4.6" fill="#ef8f53" stroke="#c9774e" stroke-width="1.1"/><path d="M21 26q1-4 6-4-1 4-6 4Z" fill="#78a66c"/><path d="M16 18h12" stroke="#ffe5a5" stroke-width="1.4" stroke-linecap="round"/></g>'],
 "🥩":["Bife",'<path d="M9 15c5-7 14-10 22-8 8 2 13 8 12 16-1 9-8 15-18 15-8 0-12-1-16-6-5-5-4-12 0-17Z" fill="#a86356" stroke="#764741" stroke-width="2.5"/><path d="M9 22c5 5 9 9 18 9 6 0 10-2 14-6-2 8-8 12-16 12-9 0-14-3-17-7z" fill="#884b43"/><path d="M14 17l8-5m-6 11 14-10m-8 14 15-10m-7 12 8-5" fill="none" stroke="#78453d" stroke-width="2.5" stroke-linecap="round"/><path d="M13 15q4-5 8-5" fill="none" stroke="#e6a285" stroke-width="2.3" stroke-linecap="round"/>'],
 "🍗":["Frango",'<path d="m32 28 5 5q5-3 7 1 1 4-3 5-2 5-6 2-2-2 0-4l-7-5Z" fill="#fff2ca" stroke="#ac846f" stroke-width="2" stroke-linejoin="round"/><path d="M6 19C4 8 17 3 26 8c6 4 9 9 8 16 2 5-2 10-7 10-4-1-6-3-10-3C12 30 8 26 6 19Z" fill="#e3a46b" stroke="#93614d" stroke-width="2.5"/><path d="M11 15q2-4 7-4m-5 11 9-5m-6 11 10-5" fill="none" stroke="#bf7b54" stroke-width="2.4" stroke-linecap="round"/><circle cx="26" cy="13" r="1.5" fill="#ffe0a1"/>'],
 "🌭":["Linguiça",'<path d="m10 10-5-2L4 15h5m28 11 6 1-3 6-5-2" fill="#ce9175" stroke="#8e594d" stroke-width="2" stroke-linejoin="round"/><path d="M13 11c-6 0-8 7-6 13 3 11 17 16 28 8 6-4 3-12-3-12-3 0-6 4-10 3-4-2-3-12-9-12Z" fill="#c47861" stroke="#935848" stroke-width="2.5"/><path d="M11 17q1 13 13 13t10-6m-20-6 4-2m4 14v-4m5 4-1-4" fill="none" stroke="#f0a883" stroke-width="2.4" stroke-linecap="round"/>'],
};
const basket='<path d="M10 19H38l-4 17H14Z" fill="#f4c583" stroke="#ab7960" stroke-width="2.5"/><path d="m16 19 5-9m11 9-5-9m-7 13 1 8m6-8-1 8" fill="none" stroke="#a47459" stroke-linecap="round" stroke-width="2.5"/>';
const bag='<path d="M11 17h26l2 23H9Z" fill="#a9d2b9" stroke="#668f86" stroke-width="2.5"/><path d="M18 20v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#63877f" stroke-width="2.5"/><path d="M24 33c-9-6-4-11 0-7 4-4 9 1 0 7Z" fill="#fff4ce"/>';
export const marketName=token=>produce[token]?.[0]||token;
export const marketItemArt=token=>produce[token]||token==="🛍️"||token==="🛒"?svg("0 0 48 44",produce[token]?.[1]||(token==="🛍️"?bag:basket)):"";
const priceTag='<path d="M12 9h17l9 12-15 15-15-15Z" fill="#e0c1e4" stroke="#946d9d" stroke-width="2"/><circle cx="18" cy="16" r="2.6" fill="#fff3d7"/><path d="m18 26 10-10m-2 13 5-5" stroke="#9e73a6" stroke-width="2" stroke-linecap="round"/>';
/* Front elevation of the Varejista reference. Only the building and its
   foreground props are drawn here; the town supplies sky, street and lighting. */
const facadeColors=["#ef9e60","#f5c962","#ed8073","#b9c984","#b1a0cf","#7fbdbb"];
const tileRow=(x,y,n)=>Array.from({length:n},(_,i)=>{
 const h=11+(i*7+Math.floor(x))%8, px=x+i*10;
 return `<rect x="${px}" y="${y-h}" width="8" height="${h}" rx="1.8" fill="${facadeColors[(i*5+x+y)%6]}"/><path d="M${px+2} ${y-h+4}h4" stroke="#fff5d2" stroke-opacity=".66" stroke-width="1.7"/>`;
}).join("");
const storeShelf=(x,y,n)=>`<g>${[0,18,36].map(j=>tileRow(x,y+j,n)+`<path d="M${x-2} ${y+j+1}h${n*10}v3h-${n*10}z" fill="#b78f76"/>`).join("")}</g>`;
const lamp=(x,y)=>`<path d="M${x} ${y-15}v12" stroke="#bfc3ba" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="16" ry="4.5" fill="#fff1bd" class="varejista-lamp"/>`;
const shopWindow=(x,w,door=false)=>`<g>
 <rect x="${x}" y="250" width="${w}" height="101" rx="4" fill="url(#varejista-showcase)" stroke="#365163" stroke-width="4"/>
 ${storeShelf(x+7,302,Math.floor(w/10)-1)}
 ${door?`<rect x="${x+85}" y="314" width="56" height="30" rx="4" fill="#dba578"/><path d="M${x+83} 314h60" stroke="#f6ce93" stroke-width="5"/>`:""}
 <rect class="varejista-glass" x="${x+2}" y="252" width="${w-4}" height="97" rx="3" fill="#80b9d1" opacity=".25"/>
 <path d="M${x+7} 277l21-20h13l-32 32v-12zm${w-36} 4 23-24h7l-31 33z" fill="#d3f5fc" opacity=".27"/>
 ${lamp(x+w*.27,272)}${lamp(x+w*.72,272)}
 ${door?`<path d="M${x+3} 265h${w-6}m-17 0v86m-81-86v86m41-86v86" fill="none" stroke="#365163" stroke-width="3.5"/><path d="M${x+w-63} 304v15m10-15v15" stroke="#304856" stroke-width="7" stroke-linecap="round"/><path d="M${x+w-63} 304v15m10-15v15" stroke="#f8ece8" stroke-width="3.5" stroke-linecap="round"/>`:`<path d="M${x+w/2} 251v99" stroke="#365163" stroke-width="3.5"/>`}
 <path d="M${x+5} 347h${w-10}" stroke="#a2c1c9" opacity=".5"/>
</g>`;
const upstairs=(x,w)=>`<g><rect x="${x-3}" y="124" width="${w+6}" height="52" rx="4" fill="#fff2db"/><rect x="${x}" y="127" width="${w}" height="52" rx="3" fill="url(#varejista-blue)" stroke="#3d5668" stroke-width="3.5"/><path d="M${x+4} 151l24-21h13l-37 34zm${w-22} 12 13-16v12l-13 13z" fill="#d0f4fc" opacity=".33"/><path d="M${x+w/2} 129v48" stroke="#3d5668" stroke-width="2.5"/></g>`;
const cartLogo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff6ed" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0h8l6 23h23l6-17H10m2 6h29m-27 6h25M19 7l3 15m8-15-1 15m-14 1-3 5h23"/><circle cx="16" cy="33" r="2.4"/><circle cx="34" cy="33" r="2.4"/></g>`;
const flower=(x,y,color)=>`<g transform="translate(${x} ${y})"><path d="M0-6q4-4 6 1 5 1 3 5 3 4-3 6-3 5-6 1-5 4-7-2-5-3-1-7-1-5 4-5 2-4 4 1z" fill="${color}"/><circle r="2.8" fill="#fff5a2"/></g>`;
const planter=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" stroke-linejoin="round">
 <rect x="3" y="24" width="66" height="24" rx="6" fill="#f5ce94" stroke="#947257" stroke-width="2.8"/><path d="M8 30h56v7H8z" fill="#e8af77"/><path d="M55 38v6h8v-6" fill="#ffebbb"/>
 <path d="M6 31Q-4 28 2 20q-2-8 8-10 4-10 14-6 7-9 14-1 9-7 16 2 11-3 14 7 10 3 5 13 0 7-10 7Z" fill="#8fbf59" stroke="#597f50" stroke-width="2.8"/>
 <path d="M8 28q4-10 10-3 7-7 13 2 6-8 14 0 6-6 12 0 6-5 11 0" fill="none" stroke="#6ea24f" stroke-width="3" stroke-linecap="round"/>
 ${flower(15,20,"#ffc452")}${flower(35,23,"#ffbd4e")}${flower(55,19,"#f67569")}
</g>`;
const carts=(x,y,count)=>`<g transform="translate(${x} ${y})">${Array.from({length:count},(_,i)=>{
 const px=(count-i-1)*15;
 return `<g class="varejista-cart" transform="translate(${px} 0)" stroke-linecap="round" stroke-linejoin="round">
 <path d="M0 0h7q5 0 6 6l5 22h29l10-23H13" fill="#b7c9d1" stroke="#495263" stroke-width="3.4"/>
 <path d="M1 0h7q4 1 5 6l5 21h27l9-20H16" fill="none" stroke="#f3edf2" stroke-width="2.1"/>
 <path d="M17 14h35m-33 7h29M23 8l4 17m5-17 2 17m7-17-1 17m-20 6h24" fill="none" stroke="#566674" stroke-width="1.8"/>
 <circle cx="20" cy="34" r="4.5" fill="#5f586a" stroke="#373e51" stroke-width="2"/><circle cx="43" cy="34" r="4.5" fill="#5f586a" stroke="#373e51" stroke-width="2"/><path d="M20 34h.1m23 0h.1" stroke="#c5b7c9" stroke-width="2.4"/>
 </g>`;
}).join("")}</g>`;
export const marketFacade=svg("0 0 800 380",`
 <defs>
  <linearGradient id="varejista-red" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#ff6960"/><stop offset=".16" stop-color="#f94d46"/><stop offset="1" stop-color="#e83338"/></linearGradient>
  <linearGradient id="varejista-blue" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#5b98b1"/><stop offset="1" stop-color="#38728f"/></linearGradient>
  <linearGradient id="varejista-showcase" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#497484"/><stop offset="1" stop-color="#789793"/></linearGradient>
 </defs>
 <ellipse cx="395" cy="365" rx="390" ry="10" fill="#795f6552"/>
 <rect x="35" y="98" width="725" height="253" rx="11" fill="#ffe1b6" stroke="#a77a66" stroke-width="4"/>
 <path d="M39 107h717v43H39zm0 121h717v29H39z" fill="#f7bc8b"/>
 <path d="M61 232v115m104-114v115m19-1V235m553 0v110" stroke="#eeb58c" stroke-width="2.4"/>
 <rect x="726" y="29" width="37" height="215" rx="8" fill="#c62e38" stroke="#8c3039" stroke-width="4"/>
 <rect x="744" y="17" width="31" height="244" rx="8" fill="url(#varejista-red)" stroke="#8c3039" stroke-width="4"/>
 <path d="M754 24h13" stroke="#ff9889" stroke-width="4" stroke-linecap="round"/>
 ${upstairs(265,56)}${upstairs(408,42)}${upstairs(516,82)}${upstairs(652,75)}
 <g transform="translate(364 147)"><rect width="34" height="26" rx="4" fill="#e9dbd4" stroke="#9a8583" stroke-width="2.6"/><circle cx="10" cy="11" r="6" fill="#b3a3a6" stroke="#8c7e83" stroke-width="1.3"/><path d="M10 7v8m-4-4h8m9-2h7m-7 4h7" stroke="#867a7e" stroke-width="1.5"/></g>
 ${planter(251,143,.48)}${planter(438,143,.46)}${planter(694,142,.47)}
 <rect x="233" y="170" width="517" height="29" rx="4" fill="#46798d" stroke="#3c596b" stroke-width="3.7"/>
 <path d="M241 175h488m-449 0v21m36-21v21m44-21v21m47-21v21m45-21v21" fill="none" stroke="#83aabb" stroke-width="2.2"/>
 <rect x="499" y="170" width="247" height="31" rx="5" fill="#ed4241" stroke="#913c42" stroke-width="3.6"/>
 <path d="M505 176h231" stroke="#ff7d70" stroke-width="2.7" stroke-linecap="round"/>
 ${[340,479,622].map(x=>`<g><rect x="${x}" y="106" width="15" height="${x===622?64:92}" rx="3.5" fill="#ffe7be" stroke="#b6846b" stroke-width="2.6"/><path d="M${x+4} 114v${x===622?48:74}" stroke="#fff4d6" stroke-width="2.8" stroke-linecap="round"/></g>`).join("")}
 <rect x="225" y="202" width="550" height="25" rx="6" fill="#ebe1ee" stroke="#8f7986" stroke-width="3"/>
 <path d="M236 208h528" stroke="#fff5f7" stroke-width="3.6" stroke-linecap="round"/>
 <rect x="202" y="45" width="544" height="63" rx="7" fill="url(#varejista-red)" stroke="#91343d" stroke-width="4"/>
 <path d="M237 51h500M237 103h500" stroke="#ff9784" stroke-width="2.5" stroke-linecap="round"/>
 ${cartLogo(264,58,1)}
 <g fill="#fff8ef" stroke="#a3313a" stroke-width="2.7" paint-order="stroke" font-family="system-ui,sans-serif" font-weight="1000" text-anchor="middle" stroke-linejoin="round">
  <text x="534" y="82" font-size="27" textLength="402" lengthAdjust="spacingAndGlyphs">SUPERMERCADO VAREJISTA</text>
 </g>
 ${shopWindow(185,171)}${shopWindow(374,130)}${shopWindow(520,209,true)}
 <g stroke="#706c7e" stroke-width="2.7">
  ${Array.from({length:20},(_,i)=>{const h=Math.floor(24+Math.pow(Math.abs(i-9.5)/9.5,1.6)*17);return `<path d="M${22+11*i} 252V${h+5}q0-6 5.6-6t5.6 6V252z" fill="${i%2?"#c8c6d0":"#d7d4de"}"/><path d="M${26+11*i} ${h+10}v236" stroke="#f8edf1" stroke-width="2" stroke-linecap="round" opacity=".64"/>`;}).join("")}
 </g>
 <rect x="79" y="7" width="109" height="253" rx="15" fill="url(#varejista-red)" stroke="#88323c" stroke-width="4.5"/>
 <path d="M86 26q0-12 12-12h72" fill="none" stroke="#ff9688" stroke-width="4" stroke-linecap="round"/>
 ${cartLogo(111,25,1.05)}
 <g fill="#fff7ed" stroke="#a8333b" stroke-width="2.5" paint-order="stroke" font-family="system-ui,sans-serif" font-weight="1000" text-anchor="middle" font-size="23" stroke-linejoin="round">
  <text x="134" y="87">${[..."VAREJISTA"].map((letter,i)=>`<tspan x="134" dy="${i?19.8:0}">${letter}</tspan>`).join("")}</text>
 </g>
 ${planter(3,319,1)}${planter(725,319,1)}
 ${carts(194,326,5)}${carts(393,326,5)}
 <g transform="translate(345 325)" stroke="#457b57" stroke-width="2.8" stroke-linejoin="round">
  <path d="M1 8h30l-3 30q-1 4-5 4H9q-5 0-5-4z" fill="#68b56b"/><path d="M2 8h28q-2-7-9-8H10Q3 0 2 8Z" fill="#90ca74"/><rect x="0" y="8" width="32" height="5" rx="2" fill="#70bc6a"/><path d="M13 18h6m3 20h3" stroke-linecap="round"/>
 </g>
`,"varejista-facade");
export const marketDoor=svg("0 0 91 160",`
<path d="M7 155V29Q7 6 29 6h33q22 0 22 23v126Z" fill="#7da99a" stroke="#5e8a81" stroke-width="4"/>
<path d="M13 150V31q0-19 18-19h29q18 0 18 19v119Z" fill="#c8e3c7" stroke="#f3edc9" stroke-width="3"/>
<foreignObject x="19" y="19" width="53" height="83"><div xmlns="http://www.w3.org/1999/xhtml" class="market-door-glass"></div></foreignObject>
<rect x="19" y="19" width="53" height="83" rx="11" fill="none" stroke="#7fa99a" stroke-width="2.5"/>
<path d="M45 20v81m-25-40h51" fill="none" stroke="#7fa99a" stroke-width="2.5"/>
<rect x="22" y="111" width="46" height="27" rx="5" fill="#a6c8a7" stroke="#7fa99a" stroke-width="2"/>
<circle cx="65" cy="108" r="4" fill="#f6d28d" stroke="#aa9171" stroke-width="1.5"/>
<rect x="4" y="149" width="83" height="8" rx="3" fill="#d4ad8f"/>
`);
const register=svg("0 0 140 139",`
<ellipse cx="70" cy="131" rx="65" ry="6" fill="#705c6b38"/>
<path d="M12 62h117v60q0 8-8 8H21q-9 0-9-8Z" fill="#8bb5a5" stroke="#658885" stroke-width="3"/>
<path d="M16 108h109v13q0 5-5 5H20q-4 0-4-5Z" fill="#b6d4ab"/>
<path d="M24 73h94v39H24Z" fill="#b7d8bf" stroke="#7eab9a" stroke-width="2"/>
<path d="M27 77v30m7-30v30m7-30v30m67-30v30m7-30v30" stroke="#d9e8bd" stroke-width="2" stroke-linecap="round"/>
<rect x="45" y="80" width="57" height="25" rx="6" fill="#fff2c9" stroke="#9ba28b" stroke-width="2"/>
<path d="M73 91S68 85 64 90q-5 7 9 10 13-4 9-10-5-5-9 1Z" fill="#ed9c8d"/>
<rect x="6" y="56" width="128" height="15" rx="6" fill="#ffdfab" stroke="#ae7f78" stroke-width="3"/>
<path d="M16 62h107" stroke="#fff1c4" stroke-width="2" stroke-linecap="round"/>
<path d="M25 43h54l7 15H20Z" fill="#b6a0c7" stroke="#826d98" stroke-width="2.6"/>
<path d="M33 29V14q0-6 7-6h34q7 0 7 6v15q0 7-7 7H40q-7 0-7-7Z" fill="#d1b7de" stroke="#9278a3" stroke-width="2.5"/>
<rect x="39" y="14" width="35" height="14" rx="4" fill="#567f72" class="market-register-light"/>
<path d="M44 21h14m4 0h7M50 35v9m-14 5h34" stroke="#e2f3ba" stroke-width="2.3" stroke-dasharray="3 3" stroke-linecap="round"/>
<path d="M91 57h29l-7-13H98Z" fill="#e1afc8" stroke="#ab82a1" stroke-width="2.4"/>
<path d="M104 49V32h13v9" fill="none" stroke="#9274a4" stroke-width="4" stroke-linejoin="round"/>
<path class="market-laser" d="m115 42-8 16h15z" fill="#f47f9c" opacity="0"/>
<path d="M110 37h11l3 5-14 3Z" fill="#d0abd0" stroke="#9979a7" stroke-width="2"/>
`,"market-register-art");
const awningDetail=(color)=>svg("0 0 130 35",`<path d="M6 20h118v6q-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-10-1Z" fill="${color}" opacity=".65"/><path d="M14 7h102l9 14H5Z" fill="#fff0cf" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${Array.from({length:6},(_,i)=>`<path d="M${16+i*17} 8h8l${i-2} 12h-10Z" fill="${color}"/>`).join("")}`);
const shopExtras=svg("0 0 130 48",`<path d="M23 0v10m83-10v10" stroke="#b08975" stroke-width="3" stroke-linecap="round"/><g fill="#ffc87c" stroke="#ab8378" stroke-width="2"><path d="M9 23q3-14 14-14t14 14Z"/><path d="M92 23q3-14 14-14t14 14Z"/></g><path d="M17 25h12m71 0h12" stroke="#fff3be" stroke-width="4" stroke-linecap="round"/><path d="M23 31v7m-13-9-4 5m29-5 4 5m67-3v7m-13-9-4 5m29-5 4 5" stroke="#dba883" stroke-width="2.3" stroke-linecap="round"/>`);
const groups=[
 ["produce","Frutas e legumes","#84b695",["🍎","🍌","🍓","🍇","🍊","🥕","🍅"]],
 ["snacks","Lanches","#e69f84",["🍞","🧀","🍪"]],
 ["drinks","Bebidas","#88b4d0",["🥛","🧃"]],
 ["meat","Carnes","#d58b99",["🥩","🍗","🌭"]]
];
const controls=(action,label,body)=>`<button type="button" data-market-action="${action}">${body}<b>${label}</b></button>`;
export const marketRoom=`
<div class="market-wall" aria-hidden="true"></div><div class="market-floor" aria-hidden="true"></div>
<div class="market-window" aria-hidden="true"></div><div class="market-lamps" aria-hidden="true">${shopExtras}</div><div class="market-mats" aria-hidden="true"></div>
<b class="market-title" aria-hidden="true">✦ &nbsp; SUPERMERCADO VAREJISTA &nbsp; ✦</b>
<p class="market-status" role="status">Toque nos produtos para colocar na cesta.</p>
<div class="market-shelves">${groups.map(([key,name,color,items])=>`<section class="market-shelf market-shelf-${key}" aria-label="${name}"><div class="market-shelf-awning" aria-hidden="true">${awningDetail(color)}</div><h3>${name}</h3><div class="market-display">${items.map(item=>`<button type="button" data-market-food="${item}" aria-label="${marketName(item)}">${marketItemArt(item)}<span>${marketName(item)}</span></button>`).join("")}</div></section>`).join("")}</div>
<div class="market-register" aria-hidden="true">${register}</div>
<div class="market-actions">${controls("basket","Cesta 0/8",marketItemArt("🛒"))}${controls("taste","Provar",svg("0 0 48 44",'<path d="M18 30 32 11m-6 1 5-6m0 10 5-6m0 10 5-6M20 26c-4-3-10-1-14 5-4 6 3 10 7 5z" stroke="#997aa5" stroke-width="3" stroke-linecap="round" fill="#d7b6dd"/>'))}${controls("checkout","Caixa",svg("0 0 48 44",priceTag))}</div>
<div class="market-exit-mat" aria-hidden="true"><svg viewBox="0 0 22 11" width="17" height="10" fill="none"><path d="m5 8 6-5 6 5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Rua</b></div>
`;
export function marketScan(scene,items){
 scene.querySelector(".market-scan")?.remove();
 const layer=document.createElement("div");layer.className="market-scan";layer.setAttribute("aria-hidden","true");
 layer.innerHTML=items.map((token,i)=>`<i style="--scan:${i}">${marketItemArt(token)}</i>`).join("")+'<b class="market-receipt">✓</b>';
 const duration=Math.max(1000,items.length*160+520);layer.style.setProperty("--receipt-start",duration-620+"ms");
 scene.append(layer);scene.classList.add("market-scanning");
 const timer=setTimeout(()=>{layer.remove();scene.classList.remove("market-scanning");},duration+120);
 return ()=>{clearTimeout(timer);layer.remove();scene.classList.remove("market-scanning");};
}
