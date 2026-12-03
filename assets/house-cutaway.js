/* Original scenery. Walls are drawn in cross-section behind the playable
   floor; nothing in this layer intercepts a character or a portable item. */
const svg=(view,body,cls="")=>`<svg class="${cls}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;
const pendant=svg("0 0 70 72",`
<path d="M35 0v34" stroke="#a37c82" stroke-width="2.5"/>
<path d="M10 52Q15 29 35 28q20 1 25 24Z" fill="currentColor" stroke="#a98081" stroke-width="2.5"/>
<path d="M23 43q4-8 9-8" fill="none" stroke="#ffe9d8" stroke-width="3" stroke-linecap="round"/>
<ellipse class="cut-lamp-glow" cx="35" cy="53" rx="22.5" ry="5.5" fill="#fff0b7"/>
<path d="M30 62q5 6 10 0" fill="none" stroke="#f7cb88" stroke-width="2" stroke-linecap="round"/>
`);
const deskShelf=svg("0 0 130 65",`
<rect x="7" y="47" width="116" height="9" rx="4.5" fill="#e2ae8a" stroke="#ad816c" stroke-width="2.5"/>
<path d="m19 58 8 3 8-4m54 1 8 3 8-4" fill="none" stroke="#bd8a75" stroke-width="2.5"/>
<rect x="20" y="19" width="12" height="28" rx="2" fill="#a1c5bb" stroke="#7eaa9f" stroke-width="2"/>
<rect x="34" y="14" width="11" height="33" rx="2" fill="#e4a9ba" stroke="#b97e99" stroke-width="2"/>
<path d="m50 23 10-2 6 24-11 2z" fill="#efd19a" stroke="#c09b72" stroke-width="2"/>
<path d="M85 45V36a13 13 0 0 1 26 0v9Z" fill="#d0b0da" stroke="#aa88b1" stroke-width="2"/>
<path d="M90 31v-6q0-4 4-4t5 4v2m3 1v-3q1-4 5-4t4 5v5" fill="#d0b0da" stroke="#aa88b1" stroke-width="2" stroke-linecap="round"/>
<circle cx="93" cy="36" r="1.3" fill="#775b7e"/><circle cx="104" cy="36" r="1.3" fill="#775b7e"/><path d="M96 39q3 3 6 0" fill="none" stroke="#775b7e" stroke-width="1.6" stroke-linecap="round"/>
`);
const picture=svg("0 0 74 85",`
<rect x="10" y="9" width="54" height="65" rx="10" fill="#e8bb98" stroke="#a67b70" stroke-width="3"/>
<rect x="17" y="16" width="40" height="51" rx="5" fill="#fff4d6"/>
<path d="M37 59V33m0 16q-14 0-13-13 12 0 13 10m0 4q12 0 14-10-12-1-14 9" fill="none" stroke="#74a292" stroke-width="3" stroke-linecap="round"/>
<path d="M37 40C24 34 24 25 31 25q4 0 6 5 5-10 10-3 3 6-10 13Z" fill="#dfa2b7"/>
`);
export const cutSink=svg("0 0 121 117",`
<path d="M10 49h101v58q0 5-5 5H15q-5 0-5-5z" fill="#b0cab3" stroke="#7eaa9c" stroke-width="2.7"/>
<path d="M18 61h40v41H18zm46 0h39v41H64z" fill="#cddfc3" stroke="#93b59f" stroke-width="2"/>
<path d="M49 77v9m24-9v9" stroke="#688f88" stroke-width="3" stroke-linecap="round"/>
<path d="M5 44h111v11H5Z" fill="#e8bd99" stroke="#aa8273" stroke-width="2.5"/>
<ellipse cx="58" cy="44" rx="33" ry="7" fill="#89aeb2" stroke="#ad8680" stroke-width="2.1"/>
<path d="M53 42V23q0-8 8-8t8 8" fill="none" stroke="#779091" stroke-width="4" stroke-linecap="round"/>
<rect x="87" y="25" width="12" height="15" rx="3" fill="#edacc2" stroke="#b1869d" stroke-width="2"/><path d="M93 25v-4h6" fill="none" stroke="#9e708d" stroke-width="2"/>
`);
const runner=svg("0 0 170 55",`<path d="M15 8h140q11 0 12 20-2 17-12 19H15Q5 45 3 28 4 9 15 8Z" fill="#b8c9b1" stroke="#91ab9c" stroke-width="3"/><path d="M20 15h130q9 0 10 13-1 12-10 12H20Q11 39 10 28q0-12 10-13Z" fill="#d9e4bf"/><path d="M39 28h92m-83-5v10m72-10v10" fill="none" stroke="#a7bd9b" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>`);
const cupboards=svg("0 0 186 66",`
<path d="M12 10h161v46q0 4-5 4H17q-5 0-5-4z" fill="#d9bd9c" stroke="#ac8876" stroke-width="2.5"/>
<rect x="18" y="16" width="47" height="36" rx="4" fill="#f5dfb5" stroke="#bb9a7f" stroke-width="2"/>
<rect x="70" y="16" width="45" height="36" rx="4" fill="#d6e3c6" stroke="#a5b498" stroke-width="2"/>
<rect x="121" y="16" width="45" height="36" rx="4" fill="#f5dfb5" stroke="#bb9a7f" stroke-width="2"/>
<path d="M57 32v8m50-8v8m50-8v8" stroke="#a57d70" stroke-width="3" stroke-linecap="round"/>
<path d="M23 22h32m20 0h28m23 0h32" stroke="#fff2d1" stroke-width="2.3" stroke-linecap="round"/>
`);
const livingTable=svg("0 0 150 103",`
<ellipse cx="75" cy="92" rx="62" ry="6" fill="#a7747333"/>
<path d="m40 57-5 32m73-32 7 32" fill="none" stroke="#a17572" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="75" cy="57" rx="64" ry="17" fill="#e6af8c" stroke="#aa7e72" stroke-width="2.5"/>
<ellipse cx="75" cy="53" rx="62" ry="14" fill="#f5cda2"/>
<path d="M57 49h25l-3 6H54Z" fill="#eee2bc" stroke="#bd987d" stroke-width="1.5"/>
<path d="M91 46q0-5 7-5h10q7 0 7 5t-7 6h-10q-7 0-7-6Z" fill="#c6a7c6" stroke="#987c9a" stroke-width="1.8"/>
<path d="M98 45h11" stroke="#f9e8df" stroke-width="2" stroke-linecap="round"/>
`);
export const houseWardrobe=svg("0 0 82 131",`
<ellipse cx="41" cy="125" rx="37" ry="4.5" fill="#865e5d30"/>
<path d="M15 111v12m51-12v12" stroke="#967c78" stroke-width="6" stroke-linecap="round"/>
<rect x="6" y="9" width="70" height="108" rx="8" fill="#cc99b0" stroke="#976f88" stroke-width="2.6"/>
<rect x="4" y="4" width="74" height="10" rx="5" fill="#e9b9c9" stroke="#a5778e" stroke-width="2.4"/>
<rect x="12" y="18" width="27" height="69" rx="4" fill="#efd0dc" stroke="#b586a0" stroke-width="1.9"/>
<rect x="43" y="18" width="27" height="69" rx="4" fill="#efd0dc" stroke="#b586a0" stroke-width="1.9"/>
<path d="M18 22h15m16 0h15" fill="none" stroke="#fff1e8" stroke-width="2.1" stroke-linecap="round"/>
<path d="M27 41l-8 6h17l-9-6v-3a3 3 0 0 1 5-2" fill="none" stroke="#ac7e93" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M32 56v10m18-10v10" fill="none" stroke="#895e75" stroke-width="3" stroke-linecap="round"/>
<rect x="12" y="93" width="58" height="17" rx="4" fill="#e7b0c6" stroke="#af8097" stroke-width="2"/>
<path d="M33 101h16" fill="none" stroke="#956780" stroke-width="2.7" stroke-linecap="round"/>
`,"cut-wardrobe-art");
export const houseCutaway=`
<div class="cut-shell" aria-hidden="true">
 <div class="cut-wall"></div><div class="cut-ceiling"></div><div class="cut-floor"></div><div class="cut-baseboard"></div>
 <div class="cut-bedroom-detail"></div><div class="cut-living-detail"></div><div class="cut-kitchen-tiles"></div>
 <div class="cut-pendant at-bed">${pendant}</div><div class="cut-pendant at-sofa">${pendant}</div><div class="cut-pendant at-stove">${pendant}</div>
 <div class="cut-shelf">${deskShelf}</div><div class="cut-picture">${picture}</div>
 <div class="cut-bedroom-window"></div><div class="cut-cupboards">${cupboards}</div>
 <div class="cut-runner">${runner}</div><div class="cut-coffee-table">${livingTable}</div>
</div>`;

/* Same cabinetmaker/frame for all interior thresholds, with the glazing
   changed according to what the doorway actually opens onto. */
export const houseInteriorDoor=(kind,sign)=>svg("0 0 82 160",`
<path d="M4 158V34Q4 6 41 3q37 3 37 31v124Z" fill="#ecc4a0" stroke="#ae816f" stroke-width="3"/>
<path d="M11 154V34q0-23 30-24 30 1 30 24v120Z" fill="${kind==="bath"?"#aacbc0":"#a0b9c1"}" stroke="#859a98" stroke-width="2.7"/>
<path d="M16 151V35q0-19 25-20 25 1 25 20v116Z" fill="${kind==="bath"?"#c9e3d9":"#bfd4d7"}" stroke="#e4eee0" stroke-width="1.7"/>
<foreignObject x="20" y="20" width="42" height="65"><div class="cut-door-glass cut-door-glass--${kind}" xmlns="http://www.w3.org/1999/xhtml"></div></foreignObject>
<path d="M20 81V39q0-18 21-19 21 1 21 19v42Z" fill="none" stroke="#7f9d9d" stroke-width="2"/>
<path d="M41 21v59m-20-31h40" fill="none" stroke="#f3f1d9" stroke-width="1.9" opacity=".85"/>
<rect x="19" y="85" width="44" height="13" rx="4" fill="#fff1cd" stroke="#bda184" stroke-width="1.4"/>
<text x="41" y="94" text-anchor="middle" font-family="system-ui,sans-serif" font-size="7.3" font-weight="900" fill="#585f57">${sign}</text>
<rect x="22" y="110" width="38" height="32" rx="5" fill="${kind==="bath"?"#bbd8ce":"#adcacc"}" stroke="#97b6b1" stroke-width="1.5"/>
<path d="M25 115h31" stroke="#e7e9d8" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="64" cy="102" r="4.1" fill="#f6d797" stroke="#ad8b66" stroke-width="1.3"/>
<path d="M1 154h80v5H1z" fill="#b98878"/><path d="M5 154h72" stroke="#f2d3b0" stroke-width="1.5" stroke-linecap="round"/>
`,"cut-interior-door");
