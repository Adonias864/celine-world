// Original vector artwork and noninteractive showcases for the Lojinha da Celine.
const svg=(box,body,extra="")=>`<svg viewBox="${box}" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;
const outline='#865a73';
const heart=(x,y,color='#d8789c',size=1)=>`<path transform="translate(${x} ${y}) scale(${size})" d="M0 3C-5-4-13 1-10 7c2 4 8 8 10 10 3-2 9-7 10-10 3-6-5-11-10-4Z" fill="${color}"/>`;
const hanger=(x,y,s=1,color=outline)=>`<path d="M-4-13c0-8 11-8 11-1 0 4-7 5-7 9v3m0-1L-19 8Q-22 11-18 11h36q4 0 1-3Z" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const dress=(c='#ee98af')=>`<path d="M24 10 15 15 8 27l10 7 4-6 2 11L14 68q18 11 36 0L40 39l2-11 4 6 10-7-7-12-9-5q-8 12-16 0Z" fill="${c}"/><path d="M24 39h16M27 46l-5 18m10-17v22m5-23 5 18" fill="none" stroke="#b66c94" stroke-width="2"/><path d="M29 39q-10-9-9-2t9 2q13-8 14-2t-14 2Z" fill="#fff2d8" stroke-width="1.4"/><circle cx="31" cy="40" r="2" fill="#ffd592" stroke-width="1"/>`;
const tee=(c='#79c4b3')=>`<path d="M24 16 12 20 3 35l12 8 7-8v27q10 4 20 0V35l7 8 12-8-9-15-12-4q-8 6-16 0Z" fill="${c}"/><path d="M24 16q1 13 8 13t8-13M23 57q9 4 18 0" fill="none" stroke="#fff6df" stroke-width="2.5"/><path d="M27 36h10v10q-5 3-10 0Z" fill="#f4df9e" stroke-width="1.3"/>`;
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

const shoe=(color,sole='#fff1db')=>`<path d="M4 26q9-2 15-15l6 4 6 7q21 4 24 11l-1 7H7q-5 0-5-6Z" fill="${color}"/><path d="M3 34h51v7H8q-6 0-5-7Z" fill="${sole}"/><path d="m20 20 10 3m-13 1 10 2" stroke="#fff4dc" stroke-width="2.5" fill="none"/>`;
const ballet=`<path d="M3 37q2-10 17-10l13 2 14-10q8-3 10 6l-2 16H9q-5 0-6-4Z" fill="#cc8aac"/><path d="M5 38h49m-22-9-7-8m7 8 10-8" fill="none" stroke="#97728b"/><path d="M25 23q4-5 8 2 7-7 10 0-8 5-17 0Z" fill="#ffe0bd"/>`;
const hat=`<path d="M15 29 20 14q3-4 11-2l4 1q8-3 10 2l6 15Z" fill="#dab079"/><path d="m17 23 32 1 2 6H15Z" fill="#986b9e"/><ellipse cx="33" cy="31" rx="30" ry="6" fill="#e8c28a"/><path d="M12 31q21 4 42 0" fill="none" stroke="#aa7b70"/>`;
const purse=`<path d="M23 27v-5a9 9 0 0 1 18 0v5" fill="none" stroke-width="3"/><rect x="12" y="25" width="40" height="26" rx="7" fill="#dba4bf"/><path d="M13 31 32 40l19-9" fill="none"/>${heart(32,35,'#fff2d8',.32)}`;
const backpack=`<rect x="23" y="9" width="18" height="14" rx="7" fill="#d2b98b"/><rect x="15" y="15" width="34" height="39" rx="13" fill="#7ebbb0"/><rect x="20" y="34" width="24" height="14" rx="5" fill="#b4d6ba"/><path d="M25 38h14" stroke="#f9e3b1" stroke-width="3"/>`;
const trousers=`<path d="M17 5h29l4 35-15 3-4-23-4 23-15-3Z" fill="#a8978d"/><path d="M16 11h31m-22 1v9m17-9-4 7h-4" stroke="#776275" fill="none" stroke-width="1.4"/>`;
const blazer=`<path d="M24 14 12 19 4 35l10 5 6-8-2 34 14 1 14-1-2-34 6 8 10-5-8-16-12-5Z" fill="#729eac"/><path d="m24 14 8 10 8-10-8 40Z" fill="#fff1dc"/><path d="m23 15-3 15 12 24m8-39 4 15-12 24" fill="none"/><path d="M23 54h5m8 0h5" stroke="#f4d9a1" fill="none"/>`;
const swatch=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}" stroke="none"/>`;
const mount=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const display=(sex)=>{
 const fem=sex==="F", bg=fem?'#f9e5ef':'#e2eee7',trim=fem?'#c7a1c0':'#a3c1b1',velvet=fem?'#a476ac':'#679b91';
 return svg("0 0 220 144",`
 <g stroke="${outline}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
 <rect x="3" y="6" width="214" height="134" rx="17" fill="${trim}"/>
 <rect x="9" y="12" width="202" height="122" rx="13" fill="${bg}" stroke="#fff4de" stroke-width="2"/>
 <path d="M71 132V67q0-38 40-38t40 38v65Z" fill="${velvet}" opacity=".25" stroke="none"/>
 <path d="M80 132V69q0-30 31-30t31 30v63Z" stroke="#fff0df" stroke-width="2" fill="none"/>
 <path d="M13 111h52m92 0h52M13 79h52m92 0h52" stroke="${trim}" stroke-width="4"/>
 <ellipse cx="110" cy="121" rx="35" ry="5" fill="#987786" opacity=".22" stroke="none"/>
 <path d="M110 36v85m-13 0h26" stroke="#9d7a83" stroke-width="3"/>
 <ellipse cx="110" cy="39" rx="6" ry="3" fill="#e8c7a4"/>
 ${fem?mount(77,37,dress('#d393c2'),1.03):mount(87,78,trousers,.76)}
 ${fem?'':mount(81,34,blazer,.92)}
 ${mount(15,49,fem?purse:backpack,.7)}
 ${mount(15,89,fem?ballet:shoe('#8193ba'),.75)}
 ${mount(160,46,hat,.72)}
 ${mount(164,87,fem?shoe('#98bdb7'):shoe('#b88a6e'),.71)}
 <path d="M19 47 38 27h17L24 61m157-37h15l-24 26h-11Z" fill="#fffdf5" opacity=".6" stroke="none"/>
 ${swatch(98,19,fem?'#d694b9':'#85b9ab')}${swatch(110,19,'#e9ba91')}${swatch(122,19,fem?'#b694c3':'#96a8c4')}
 </g>`);
};
export const boutiqueRoom=`
<div class="cb-wall" aria-hidden="true"></div><div class="cb-floor" aria-hidden="true"></div>
<div class="cb-lamps">${lamps}</div><div class="cb-mat" aria-hidden="true"></div>
<div class="cb-title">${svg('0 0 46 38',hanger(23,22,.94,'#815770'))}<span>Lojinha da Celine</span></div>
<p class="cb-status" role="status">Veja a vitrine. Para escolher suas peças, toque no provador.</p>
<button type="button" class="cb-cash" data-boutique-cash aria-label="Caixa da lojinha">${cashier}</button>
<div class="cb-mirror">${mirror}</div>
<figure class="cb-showcase cb-female" aria-label="Exposição feminina: vestido, calçados, bolsa e chapéu"><figcaption>Feminino</figcaption>${display("F")}</figure>
<figure class="cb-showcase cb-clothes cb-male" aria-label="Exposição masculina: conjunto, calçados, mochila e chapéu"><figcaption>Masculino</figcaption>${display("M")}</figure>
<button type="button" class="cb-fitting" data-boutique-fitting aria-label="Abrir provador">${fitting}<span>Provador</span></button>
<div class="cb-window" aria-hidden="true"><span></span></div>
<div class="cb-cash-mat" aria-hidden="true">CAIXA</div>
<div class="cb-exit-mat" aria-hidden="true">RUA <span>↓</span></div>
<div class="cb-plant" aria-hidden="true">${svg('0 0 55 67',plant(27,40,1.1))}</div>
`;
