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
<defs><pattern id="market-stripes" width="40" height="55" patternUnits="userSpaceOnUse"><path d="M0 0h40v55H0Z" fill="#f9ecbc"/><path d="M0 0h20v55H0Z" fill="#77af9d"/><path d="M0 32h40v23H0Z" fill="#433d60" opacity=".09"/></pattern></defs>
<ellipse cx="157" cy="207" rx="146" ry="11" fill="#72527033"/>
<rect x="22" y="67" width="266" height="136" rx="13" fill="#f4d3ac" stroke="#a98073" stroke-width="4"/>
<rect x="28" y="112" width="254" height="85" rx="6" fill="#fff0c9"/>
<path d="M15 75 39 42q5-8 16-8h201q11 0 17 8l22 33z" fill="#75a997" stroke="#608b85" stroke-width="4" stroke-linejoin="round"/>
<path d="M40 57l13-13h205l13 13" fill="none" stroke="#b5d7ac" stroke-width="4" stroke-linecap="round"/>
<rect x="60" y="53" width="190" height="31" rx="14" fill="#f9e6a9" stroke="#7b9984" stroke-width="3"/>
<text x="160" y="74" text-anchor="middle" fill="#486b64" font-family="system-ui,sans-serif" font-size="15.9" font-weight="900" letter-spacing="1.4">MERCADINHO</text>
<circle cx="77" cy="69" r="5.5" fill="#ed9d85"/><path d="M77 64q1-5 6-4-1 5-6 4" fill="#67a788"/>${sparkle(233,69)}
<path d="M19 87H290l12 30q-6 12-18 5-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0-10 10-20 0-12 8-19-5Z" fill="url(#market-stripes)" stroke="#71978b" stroke-width="3"/>
<rect x="43" y="135" width="132" height="51" rx="8" fill="#aae0d3" stroke="#82a49b" stroke-width="4" class="market-front-glass"/>
<path d="M51 157l18-16h12l-30 26m100-21-30 33" fill="none" stroke="#f5fff2" stroke-width="5" opacity=".75"/>
<path d="M108 136v43m-60 0h122" stroke="#7fa399" stroke-width="3"/>
<rect x="139" y="156" width="11" height="22" rx="3" fill="#e0a4c5"/><rect x="154" y="153" width="11" height="25" rx="3" fill="#ffcf83"/>
<path d="M197 202v-54q0-18 18-18h27q18 0 18 18v54z" fill="#729a8e" stroke="#5d837b" stroke-width="4"/>
<path d="M205 191v-40q0-13 13-13h21q13 0 13 13v40z" fill="#b2ded3" class="market-front-glass"/>
<path d="m208 164 21-23h9l-30 30m22 15 20-23" stroke="#f4fff1" stroke-width="4" opacity=".6"/>
<circle cx="213" cy="182" r="3" fill="#ffe7a0"/>
<rect x="192" y="200" width="72" height="8" rx="4" fill="#d9a383"/>
<g stroke-width="1.2" stroke="#ad7078"><circle cx="48" cy="179" r="7" fill="#ea8f8b"/><circle cx="60" cy="180" r="7" fill="#f6b77d"/><circle cx="71" cy="179" r="7" fill="#ec9490"/><circle cx="95" cy="180" r="7" fill="#b7c786"/><circle cx="108" cy="178" r="7" fill="#bba2ca"/><circle cx="118" cy="180" r="7" fill="#efa0af"/></g>
${crate(40,181,"#d8a479")}${crate(85,181,"#d8a479")}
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
<ellipse cx="70" cy="130" rx="64" ry="6" fill="#755d7332"/>
<path d="M14 65h112v59q0 5-5 5H19q-5 0-5-5Z" fill="#d29b77" stroke="#ab795f" stroke-width="3"/>
<path d="M22 76h96v42H22Z" fill="#f6cf9a" stroke="#d9a47e" stroke-width="2"/>
<rect x="32" y="86" width="76" height="21" fill="#fff0c0" stroke="#bd9478" stroke-width="1.7" rx="5"/>
<path d="M63 98c-12-6-6-13 0-7 6-6 11 1 0 7Z" fill="#d899a2"/><path d="M73 95h24m-24 5h18" stroke="#b38d78" stroke-width="2" stroke-linecap="round"/>
<rect x="8" y="59" width="124" height="13" rx="6" fill="#f7e3b6" stroke="#ac836a" stroke-width="3"/>
<path d="M28 41h53l5 17H24Z" fill="#9eb9bc" stroke="#69898c" stroke-width="2.5"/>
<path d="M36 32V16q0-5 5-5h30q5 0 5 5v16Z" fill="#a6cbc5" stroke="#6b908c" stroke-width="2.6"/>
<rect x="42" y="16" width="28" height="11" rx="2" fill="#52796f" class="market-register-light"/>
<path d="M55 33v9m-15 6h28" stroke="#6e8a8f" stroke-width="3" stroke-dasharray="3 3" stroke-linecap="round"/>
<path d="M89 58h29l-6-10H96Z" fill="#d0b1ce" stroke="#a17da5" stroke-width="2"/>
<path d="M102 49V31h14v10" fill="none" stroke="#9274a4" stroke-width="4" stroke-linejoin="round"/>
<path class="market-laser" d="m115 42-8 16h15z" fill="#f47f9c" opacity="0"/>
<path d="M110 37h11l3 5-14 3Z" fill="#b89dc7" stroke="#9979a7" stroke-width="2"/>
`,"market-register-art");
const groups=[
 ["Frutas",["🍎","🍌","🍓","🍇"]],
 ["Da feira",["🍊","🥕","🍅","🧀"]],
 ["Lanches e bebidas",["🍞","🍪","🥛","🧃"]]
];
const controls=(action,label,body)=>`<button type="button" data-market-action="${action}">${body}<b>${label}</b></button>`;
export const marketRoom=`
<div class="market-wall" aria-hidden="true"></div><div class="market-floor" aria-hidden="true"></div>
<div class="market-window" aria-hidden="true"></div><div class="market-mats" aria-hidden="true"></div>
<b class="market-title" aria-hidden="true">✦ &nbsp; MERCADINHO DA CELINE &nbsp; ✦</b>
<p class="market-status" role="status">Toque nos produtos para colocar na cesta.</p>
<div class="market-shelves">${groups.map(([name,items],i)=>`<section class="market-shelf market-shelf-${i}" aria-label="${name}"><h3>${name}</h3><div class="market-display">${items.map(item=>`<button type="button" data-market-food="${item}" aria-label="${marketName(item)}">${marketItemArt(item)}<span>${marketName(item)}</span></button>`).join("")}</div></section>`).join("")}</div>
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
