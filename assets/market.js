/* Original produce illustrations sit alongside the game's existing portable food IDs. */
const svg=(view,body,cls="")=>`<svg class="${cls}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
const sparkle=(x,y)=>`<path d="M0-5 1-1 5 0 1 1 0 5-1 1-5 0-1-1Z" transform="translate(${x} ${y})" fill="#fff0ab"/>`;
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
};
const basket='<path d="M10 19H38l-4 17H14Z" fill="#f4c583" stroke="#ab7960" stroke-width="2.5"/><path d="m16 19 5-9m11 9-5-9m-7 13 1 8m6-8-1 8" fill="none" stroke="#a47459" stroke-linecap="round" stroke-width="2.5"/>';
const bag='<path d="M11 17h26l2 23H9Z" fill="#a9d2b9" stroke="#668f86" stroke-width="2.5"/><path d="M18 20v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#63877f" stroke-width="2.5"/><path d="M24 33c-9-6-4-11 0-7 4-4 9 1 0 7Z" fill="#fff4ce"/>';
export const marketName=token=>produce[token]?.[0]||token;
export const marketItemArt=token=>produce[token]||token==="🛍️"||token==="🛒"?svg("0 0 48 44",produce[token]?.[1]||(token==="🛍️"?bag:basket)):"";
const priceTag='<path d="M12 9h17l9 12-15 15-15-15Z" fill="#e0c1e4" stroke="#946d9d" stroke-width="2"/><circle cx="18" cy="16" r="2.6" fill="#fff3d7"/><path d="m18 26 10-10m-2 13 5-5" stroke="#9e73a6" stroke-width="2" stroke-linecap="round"/>';
const crate=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect width="42" height="21" rx="4" fill="${c}" stroke="#a97d62" stroke-width="2"/><path d="M4 9h34M4 15h34" stroke="#f9d9aa" stroke-width="2"/><path d="M7 4v13m28-13v13" stroke="#be8d68" stroke-width="2"/></g>`;
export const marketFacade=svg("0 0 310 222",`
<ellipse cx="155" cy="208" rx="148" ry="10" fill="#71536a34"/>
<path d="M28 91h252v103q0 10-10 10H40q-12 0-12-12Z" fill="#ffdfab" stroke="#94717d" stroke-width="4"/>
<path d="M31 121h246v70H31Z" fill="#fff1cd"/><path d="M33 151h242m-242 18h242m-242 17h242" stroke="#e6bd91" stroke-width="2" opacity=".58"/>
<path d="M17 102 31 73Q36 63 49 63h213q12 0 17 11l15 28Z" fill="#7abcb1" stroke="#537b79" stroke-width="4" stroke-linejoin="round"/>
<path d="m30 90 13-18h226l11 18" fill="none" stroke="#d1ece0" stroke-width="3" stroke-linecap="round"/>
<path d="M53 64V44q0-9 10-9h184q10 0 10 9v20Z" fill="#df937e" stroke="#9e737d" stroke-width="3"/>
<path d="M70 37V31q0-5 6-5h157q6 0 6 5v15H70Z" fill="#87beb0" stroke="#5f9186" stroke-width="3"/>
<rect x="61" y="42" width="190" height="37" rx="16" fill="#fff6d4" stroke="#968080" stroke-width="3"/>
<rect x="68" y="47" width="176" height="27" rx="11" fill="none" stroke="#eccc9a" stroke-width="1.5"/>
<text x="155" y="64.8" text-anchor="middle" fill="#486d66" font-family="system-ui,sans-serif" font-size="15.3" font-weight="900" letter-spacing="1">MERCADINHO</text>
<g transform="translate(153 25)">
<path d="M0 0q-20-6-19-16 2-12 15-6 5 4 8 0 13-4 16 7 0 13-20 15Z" fill="#e98581" stroke="#a76c79" stroke-width="2.6"/>
<path d="M2-23q-3-8 4-9 10-1 11-5 2 13-15 14Z" fill="#a5c989" stroke="#729c78" stroke-width="2"/>
<path d="M-10-18q-4 3-3 7" fill="none" stroke="#ffb5a9" stroke-width="3" stroke-linecap="round"/>
</g>
${sparkle(78,60)}${sparkle(233,60)}
<path d="M22 91h267l11 24H12Z" fill="#ffeabc" stroke="#947680" stroke-width="3" stroke-linejoin="round"/>
${Array.from({length:7},(_,i)=>{const x=23+i*38;return `<path d="M${x} 92h17l${i-3} 23h-20Z" fill="#e99c93"/>`;}).join("")}
<path d="M12 115h288v4q-10 12-21 3-10 11-20 0-10 11-21 0-10 11-20 0-10 11-21 0-10 11-20 0-10 11-21 0-10 11-21 0-10 11-20 0-10 11-21 0-10 11-20 0-10 11-21 0-10 11-20 0-13 6-20-4Z" fill="#f7bd9c" stroke="#a47c7c" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="42" y="134" width="138" height="55" rx="9" fill="#8dbcae" stroke="#669283" stroke-width="3.5"/>
<rect x="47" y="139" width="128" height="45" rx="6" fill="#bde1d8" class="market-front-glass"/>
<path d="M49 164l26-24h11l-31 33m109-28-28 32" fill="none" stroke="#f8fff0" stroke-width="4" opacity=".71"/>
<path d="M92 139v44m42-44v44m-85-13h125" stroke="#82aa98" stroke-width="2.5"/>
<path d="M45 186h135v5H45Z" fill="#e1a887" stroke="#a77f76" stroke-width="1.7"/>
<path d="M195 202v-52q0-16 17-17h31q17 0 17 17v52Z" fill="#8fb9ac" stroke="#527d7a" stroke-width="3.8"/>
<path d="M201 190v-40q0-11 14-11h25q13 0 13 11v40Z" fill="#bde2d5" class="market-front-glass"/>
<path d="M226 140v49m-24-29h50m-45-3 12-13" stroke="#f4ffe8" opacity=".67" stroke-width="2.8"/>
<circle cx="211" cy="183" r="3.5" fill="#fde6a1" stroke="#a18076" stroke-width="1.5"/>
<rect x="190" y="201" width="78" height="7" rx="3.5" fill="#cc9589"/>
<g fill="#f2a78a" stroke="#ac747c" stroke-width="1.3"><circle cx="48" cy="186" r="6"/><circle cx="65" cy="186" r="6" fill="#f9c375"/><circle cx="54" cy="182" r="5.5"/><circle cx="90" cy="184" r="6" fill="#b8cf85"/><circle cx="105" cy="186" r="6" fill="#c3a4ce"/><circle cx="116" cy="186" r="7" fill="#ea9db0"/></g>
${crate(40,188,"#d8a479")}${crate(85,188,"#d8a479")}
<g transform="translate(272 179)"><path d="M-5 12Q-15-5-6-7q9 2 10 11 1-16 8-17 7 3 3 15 7-5 10 2-1 7-13 10" fill="#81ae87" stroke="#688f77" stroke-width="1.8"/><path d="M-4 12h23l-3 14H0Z" fill="#e69a8b" stroke="#a7797a" stroke-width="2"/><path d="M-3 17h21" stroke="#ffd0a3" stroke-width="2"/></g>
`);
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
 ["Frutas",["🍎","🍌","🍓","🍇"]],
 ["Da feira",["🍊","🥕","🍅","🧀"]],
 ["Lanches e bebidas",["🍞","🍪","🥛","🧃"]]
];
const controls=(action,label,body)=>`<button type="button" data-market-action="${action}">${body}<b>${label}</b></button>`;
export const marketRoom=`
<div class="market-wall" aria-hidden="true"></div><div class="market-floor" aria-hidden="true"></div>
<div class="market-window" aria-hidden="true"></div><div class="market-lamps" aria-hidden="true">${shopExtras}</div><div class="market-mats" aria-hidden="true"></div>
<b class="market-title" aria-hidden="true">✦ &nbsp; MERCADINHO DA CELINE &nbsp; ✦</b>
<p class="market-status" role="status">Toque nos produtos para colocar na cesta.</p>
<div class="market-shelves">${groups.map(([name,items],i)=>`<section class="market-shelf market-shelf-${i}" aria-label="${name}"><div class="market-shelf-awning" aria-hidden="true">${awningDetail(["#e69f84","#8bbb9a","#bf9ec7"][i])}</div><h3>${name}</h3><div class="market-display">${items.map(item=>`<button type="button" data-market-food="${item}" aria-label="${marketName(item)}">${marketItemArt(item)}<span>${marketName(item)}</span></button>`).join("")}</div></section>`).join("")}</div>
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
