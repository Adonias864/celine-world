// Original vector artwork for the Lojinha da Celine. The display props keep
// their original game text and identities, separately from their artwork.
const svg=(box,body,extra="")=>`<svg viewBox="${box}" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;
const outline='#865a73';
const heart=(x,y,color='#d8789c',size=1)=>`<path transform="translate(${x} ${y}) scale(${size})" d="M0 3C-5-4-13 1-10 7c2 4 8 8 10 10 3-2 9-7 10-10 3-6-5-11-10-4Z" fill="${color}"/>`;
const hanger=(x,y,s=1,color=outline)=>`<path d="M-4-13c0-8 11-8 11-1 0 4-7 5-7 9v3m0-1L-19 8Q-22 11-18 11h36q4 0 1-3Z" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const dress=(c='#ee98af')=>`<path d="M24 10 15 15 8 27l10 7 4-6 2 11L14 68q18 11 36 0L40 39l2-11 4 6 10-7-7-12-9-5q-8 12-16 0Z" fill="${c}"/><path d="M24 39h16M27 46l-5 18m10-17v22m5-23 5 18" fill="none" stroke="#b66c94" stroke-width="2"/><path d="M29 39q-10-9-9-2t9 2q13-8 14-2t-14 2Z" fill="#fff2d8" stroke-width="1.4"/><circle cx="31" cy="40" r="2" fill="#ffd592" stroke-width="1"/>`;
const tee=(c='#79c4b3')=>`<path d="M24 16 12 20 3 35l12 8 7-8v27q10 4 20 0V35l7 8 12-8-9-15-12-4q-8 6-16 0Z" fill="${c}"/><path d="M24 16q1 13 8 13t8-13M23 57q9 4 18 0" fill="none" stroke="#fff6df" stroke-width="2.5"/><path d="M27 36h10v10q-5 3-10 0Z" fill="#f4df9e" stroke-width="1.3"/>`;
const bow=`<path d="M31 38C10 14 1 20 7 38L4 49c13 6 18 0 27-7 11 9 17 13 29 6l-4-13c7-17-3-22-25 3Z" fill="#b798dc"/><path d="m27 40-13-4m23 4 13-4" fill="none" stroke="#916eae"/><rect x="28" y="35" width="9" height="11" rx="3" fill="#f2a9c9"/>`;
const teddy=`<circle cx="19" cy="19" r="9" fill="#dda271"/><circle cx="45" cy="19" r="9" fill="#dda271"/><ellipse cx="32" cy="53" rx="17" ry="19" fill="#dda271"/><ellipse cx="32" cy="32" rx="21" ry="18" fill="#e9b889"/><ellipse cx="32" cy="38" rx="10" ry="7" fill="#f8d7ad" stroke="none"/><path d="M23 31h.1m17 0h.1m-9 6 2 1 2-1" stroke="#794f58" stroke-width="3" fill="none"/><path d="M24 49l8 4 8-4v10l-8-4-8 4Z" fill="#dc8595"/>`;
const gift=`<rect x="13" y="29" width="38" height="36" rx="4" fill="#dc9db5"/><rect x="10" y="26" width="44" height="12" rx="4" fill="#f5b9c8"/><path d="M28 27h8v37h-8z" fill="#ffe3a3"/><path d="M32 27q-18 0-15-9t15 9q15-20 17-9t-17 9Z" fill="#ffe3a3"/>`;
const doll=`<path d="M20 26a12 12 0 1 1 24 0q14 11 11 28-3 12-23 12T9 54q-3-17 11-28Z" fill="#91bdab"/><circle cx="32" cy="24" r="9" fill="#ffe5c5"/><circle cx="29" cy="24" r=".8"/><circle cx="35" cy="24" r=".8"/><path d="M32 47q-9-14-14-5-4 8 14 17 18-9 14-17-6-9-14 5Z" fill="#eaa0b3"/>`;
const bag=`<path d="m13 28-4 39h46l-4-39Z" fill="#e8a0bb"/><path d="M23 31V21a9 9 0 0 1 18 0v10" fill="none" stroke-width="3"/>${heart(32,42,'#fff2d8',.55)}`;
const prop=new Map([["🧸",teddy],["🎁",gift],["🪆",doll],["👗",dress()],["👕",tee()],["🎀",bow],["🛍️",bag]]);
const labels=["Ursinho","Presente","Bonequinha","Vestido","Camiseta","Laço","Sacola","Plantinha"];
const item=(text)=>`<i data-boutique-item><span>${text}</span>${svg('0 0 64 78',`<g stroke="${outline}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${prop.get(text)}</g>`)}</i>`;
const plant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="21" rx="21" ry="4" fill="#956969" opacity=".2"/><path d="M0 1q-18 0-18-16Q-4-17 0-2q-7-20 6-28Q17-19 4-2q9-14 17-8Q18 2 2 4" fill="#7eb39d" stroke="#4e827a" stroke-width="2"/><path d="m-13 1 4 18q9 5 18 0l4-18Z" fill="#daa0af" stroke="${outline}" stroke-width="2"/><path d="M-14 1H14" stroke="#f7c9c9" stroke-width="4" stroke-linecap="round"/></g>`;
export const boutiqueFacade=svg("0 0 348 259",`
<defs>
 <linearGradient id="cb-wall" x2="0" y2="1"><stop stop-color="#fff0df"/><stop offset="1" stop-color="#efd8cd"/></linearGradient>
 <linearGradient id="cb-glass" x2="0" y2="1"><stop stop-color="#dff0ed"/><stop offset="1" stop-color="#96c8c4"/></linearGradient>
 <pattern id="cb-tiles" width="31" height="15" patternUnits="userSpaceOnUse"><path d="M0 15h31M15 0v15" fill="none" stroke="#bd8e9c" stroke-width="1" opacity=".35"/></pattern>
 <clipPath id="cb-awning"><path d="M37 110h274l15 25v9q-8 14-20 3-9 13-20 0-12 14-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-22 0-11 13-21-2v-10Z"/></clipPath>
</defs>
<ellipse cx="173" cy="247" rx="171" ry="10" fill="#64536d" opacity=".25"/>
<path d="M34 70h280v166H34z" fill="url(#cb-wall)" stroke="#886578" stroke-width="4"/>
<path d="M36 159h276v75H36z" fill="url(#cb-tiles)"/>
<path d="M31 66h58Q96 35 135 35h78q39 0 46 31h58q14 0 14 12v11H17V78q0-12 14-12Z" fill="#936b96" stroke="#76556f" stroke-width="4"/>
<path d="M34 70h58q10-26 42-26h80q32 0 42 26h59" fill="none" stroke="#c89fc3" stroke-width="5" stroke-linecap="round"/>
<rect x="52" y="77" width="246" height="35" rx="14" fill="#ffe9ce" stroke="#a87993" stroke-width="3"/>
${hanger(76,92,.45,'#9f6d88')}
<text x="181" y="99" text-anchor="middle" fill="#654358" font-family="system-ui,sans-serif" font-size="18" font-weight="950">LOJINHA DA CELINE</text>
${heart(277,90,'#da88aa',.51)}${heart(175,53,'#ffd59d',.69)}
<rect class="cb-glass" x="49" y="141" width="171" height="83" rx="11" fill="url(#cb-glass)" stroke="#825e74" stroke-width="4"/>
<path d="M58 169l24-18h22l-46 32m99-31h24l-55 66h-19Z" fill="#f9ffed" opacity=".30"/>
<path d="M132 145v77M51 205h166" stroke="#fff6dc" stroke-width="4"/>
<path d="M89 194v23m-9 0h18m76-24v24m-9 0h18" stroke="#8d6579" stroke-width="3" stroke-linecap="round"/>
<g stroke="${outline}" stroke-width="2" stroke-linejoin="round"><g transform="translate(69 150) scale(.61)">${dress()}</g><g transform="translate(154 152) scale(.61)">${tee()}</g></g>
<path d="M49 224h170" stroke="#d390ab" stroke-width="7" stroke-linecap="round"/>
<rect x="235" y="137" width="65" height="101" rx="23" fill="#bf839f" stroke="#825e74" stroke-width="4"/>
<rect class="cb-glass" x="243" y="144" width="49" height="65" rx="15" fill="url(#cb-glass)" stroke="#fff0d8" stroke-width="3"/>
<path d="m249 178 38-24v8l-38 25Z" fill="#fff9db" opacity=".6"/>
<rect x="252" y="166" width="32" height="14" rx="5" fill="#fff2d6" stroke="#9f7388"/>
<text x="268" y="176" text-anchor="middle" fill="#79556b" font-family="system-ui" font-size="7.5" font-weight="900">ABERTO</text>
<circle cx="287" cy="212" r="3.4" fill="#ffe4a1" stroke="#946681" stroke-width="1.4"/>
<path d="M245 224h44m-43 7h42" stroke="#e2a6bb" stroke-linecap="round" stroke-width="2"/>
<g clip-path="url(#cb-awning)">
 <path d="M17 108h315v54H17z" fill="#efbbce"/>
 ${Array.from({length:7},(_,i)=>`<path d="M${45+i*40} 108h19v48h-21Z" fill="#fff2df"/>`).join("")}
 <path d="M17 136h315v23H17z" fill="#97698b" opacity=".19"/>
</g>
<path d="M38 110h272l16 25H22Z" fill="none" stroke="#a47395" stroke-width="3" stroke-linejoin="round"/>
<path d="M24 235h300v8H24z" fill="#c58fa8" stroke="#886578" stroke-width="2"/>
<path d="M232 242h69l10 7h-91Z" fill="#a3c9b6" stroke="#6e9b90" stroke-width="2"/>
${plant(26,222,.8)}${plant(317,219,.93)}
`, 'class="cb-facade"');
const mirror=svg("0 0 77 125",`
<ellipse cx="38.5" cy="116" rx="35" ry="6" fill="#9d7483" opacity=".23"/>
<path d="M22 109v9m33-9v9" stroke="#936279" stroke-width="5" stroke-linecap="round"/>
<rect x="8" y="5" width="61" height="107" rx="29" fill="#edb99f" stroke="#966880" stroke-width="3"/>
<rect x="15" y="12" width="47" height="93" rx="23" fill="#c4e7e1" stroke="#fff2da" stroke-width="3"/>
<path d="M21 60l36-36 3 12-40 42Zm0 30 38-38v8L25 96Z" fill="#f5fff5" opacity=".67"/>
<path d="M40 25v18m-9-9h18" stroke="#fff8db" stroke-width="3" stroke-linecap="round"/>`);
const cashier=svg("0 0 166 120",`
<ellipse cx="83" cy="113" rx="79" ry="6" fill="#9b647b" opacity=".19"/>
<path d="M13 56H153l-8 54H21Z" fill="#d998b0" stroke="#945e7e" stroke-width="3"/>
<path d="M39 65v38m14-38v38m14-38v38m14-38v38m14-38v38m14-38v38m14-38v38" stroke="#b67796" opacity=".55" stroke-width="2"/>
<rect x="8" y="49" width="151" height="14" rx="6" fill="#fff1d9" stroke="#a5778b" stroke-width="3"/>
<path d="M66 48 76 35h40v13Z" fill="#8eaba3" stroke="#5b746e" stroke-width="2"/>
<rect x="84" y="14" width="36" height="21" rx="4" fill="#778e88" stroke="#526c65" stroke-width="2"/>
<rect x="89" y="19" width="24" height="11" rx="2" fill="#c1ead8"/><path d="M90 44h17" stroke="#f2f3ca" stroke-width="2" stroke-linecap="round"/>
<rect x="46" y="76" width="74" height="21" rx="8" fill="#ffe7ce" stroke="#aa7c90" stroke-width="2"/>
<text x="83" y="90" text-anchor="middle" fill="#755069" font-family="system-ui" font-size="10" font-weight="900" letter-spacing="2">CAIXA</text>`);
const fitting=svg("0 0 111 140",`
<path d="M8 135V59Q8 12 55 12t48 47v76Z" fill="#9e759c" stroke="#785976" stroke-width="3"/>
<path d="M17 135V59q0-36 38-36t39 36v76Z" fill="#5e506d"/>
<path d="M15 46h82" stroke="#f9dfae" stroke-width="5" stroke-linecap="round"/>
<path d="M20 51q36 7 70 0v81q-7-5-14 0-9-6-17 0-8-6-18 0-9-5-21 0Z" fill="#c497cb" stroke="#8c679b" stroke-width="2"/>
<path d="M28 54v71m12-68v68m12-67v67m13-67v67m13-69v69" stroke="#a775b7" stroke-width="2.5" stroke-linecap="round"/>
<path d="M20 69q35 12 70 0" stroke="#eee0ee" opacity=".45" stroke-width="2" fill="none"/>
${heart(55,84,'#ffe4b9',.75)}
<path d="M11 134h90" stroke="#be91a5" stroke-width="6" stroke-linecap="round"/>`);
const lamps=svg("0 0 520 64",[48,260,472].map((x,i)=>`<g transform="translate(${x} 0)"><path d="M0 0v26" stroke="#ab8291" stroke-width="2"/><path d="M-21 43q2-14 21-21 19 7 21 21Z" fill="${i===1?'#e2b9cf':'#b8dad0'}" stroke="#aa8091" stroke-width="2.3"/><ellipse cy="44" rx="20" ry="4.4" fill="#ffedbc" stroke="#bd929c" stroke-width="1.5"/><ellipse class="cb-lamp-glow" cy="50" rx="24" ry="7" fill="#ffdf9c" opacity=".20"/></g>`).join(''));
export const boutiqueDoor=svg("0 0 86 139",`
<path d="M6 132V48q0-42 37-42t37 42v84Z" fill="#8b6c89" stroke="#785c77" stroke-width="3"/>
<path d="M11 131V49q0-35 32-35t32 35v82Z" fill="#e7a7bc" stroke="#fff1da" stroke-width="2"/>
<path d="M18 91V48q0-27 25-27t25 27v43Z" fill="#a6d5cf" stroke="#a77791" stroke-width="2" class="cb-door-glass"/>
<foreignObject x="20" y="44" width="46" height="45"><div xmlns="http://www.w3.org/1999/xhtml" class="cb-door-sky"></div></foreignObject>
<path d="M43 24v66M19 62h48" stroke="#fff1db" stroke-width="2"/>
<path d="M21 112h44m-44 8h44" stroke="#c484a1" stroke-width="2" stroke-linecap="round"/>
<circle cx="65" cy="100" r="3.5" fill="#ffdc92" stroke="#8d6680" stroke-width="1.4"/>
<path d="M8 133h70" stroke="#855e7d" stroke-width="4" stroke-linecap="round"/>`);
export const boutiqueRoom=`
<div class="cb-wall" aria-hidden="true"></div><div class="cb-floor" aria-hidden="true"></div>
<div class="cb-lamps">${lamps}</div><div class="cb-mat" aria-hidden="true"></div>
<div class="cb-title">${svg('0 0 46 38',hanger(23,22,.94,'#815770'))}<span>Lojinha da Celine</span></div>
<p class="cb-status" role="status">Toque no provador para experimentar um look.</p>
<button type="button" class="cb-cash" data-boutique-cash aria-label="Caixa da lojinha">${cashier}</button>
<div class="cb-mirror">${mirror}</div>
<div class="cb-cabinet cb-gifts"><strong>Presentes</strong><div class="cb-rail">${["🧸","🎁","🪆"].map(item).join("")}</div></div>
<div class="cb-cabinet cb-clothes"><strong>Roupas e acessórios</strong><div class="cb-rail">${["👗","👕","🎀"].map(item).join("")}</div></div>
<div class="cb-bag">${item("🛍️")}</div>
<button type="button" class="cb-fitting" data-boutique-fitting aria-label="Abrir provador">${fitting}<span>Provador</span></button>
<div class="cb-window" aria-hidden="true"><span></span></div>
<div class="cb-exit-mat" aria-hidden="true">RUA <span>↓</span></div>
<div class="cb-plant"><i data-boutique-item><span>🌿</span>${svg('0 0 55 67',plant(27,40,1.1))}</i></div>
`;

export function labelBoutiqueProps(scene){
 scene.querySelectorAll("[data-boutique-item]").forEach((node,i)=>node.setAttribute("aria-label",labels[i]));
}
