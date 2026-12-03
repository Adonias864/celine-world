const svg=(view,art)=>`<svg viewBox="${view}" ${view.startsWith("0 0 1000")?'preserveAspectRatio="none"':""} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
const pine=(x,y,k=1,tone="#79af86")=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="5" rx="31" ry="7" fill="#426b5540"/><path d="M-6 5V-59H6V5" fill="#956651"/><path d="M0-121q5 0 8 8l20 33-10 1 17 25-13 1 18 30q-33 17-80 0l18-30-13-1 17-25-10-1 20-33q4-8 8-8Z" fill="${tone}" stroke="#4d866b" stroke-width="2" stroke-linejoin="round"/><path d="M0-107l-16 27 16-4m3 8L-20-51l24-6m4 5-34 28q20 5 38-4" fill="none" stroke="#fff6c64d" stroke-width="3" stroke-linecap="round"/></g>`;
const tent=(wall,lit,border)=>`<ellipse cx="87" cy="90" rx="80" ry="13" fill="#52674548"/><path d="M46 87 79 12q7-10 22-7l31 4 37 70q3 9-9 12Z" fill="${border}" stroke="#6b564b" stroke-width="3" stroke-linejoin="round"/><path d="M6 82 70 12Q80-3 91 14l53 68q4 7-5 9H11q-10 0-5-9Z" fill="${wall}" stroke="#6b564b" stroke-width="3"/><path d="M17 78 77 18q3-7 9 0l-5 12-50 52H17Z" fill="${lit}"/><path d="M47 86q7-37 30-59 23 16 42 59Z" fill="#6c514c" stroke="${border}" stroke-width="4"/><path d="M73 37q-11 19-19 43h58q-22-31-39-43" fill="#443f47"/><path d="M60 78q20-11 42-2l8 8-55 1Z" fill="${lit}"/><path d="M82 25q-8 28 10 45l17 10" fill="none" stroke="${lit}" stroke-width="3" stroke-linecap="round"/><path d="M13 85 4 95m158-15 9 14M80 9V2" stroke="#6b564b" stroke-width="2" stroke-linecap="round"/><path d="M80 2l19 2-10 7-9-4" fill="#ffe5a0"/>
<path d="M20 79q13-10 25-13m80 3 12 11m12-5 9-4m-3-4 8 2" fill="none" stroke="#fff6cf" opacity=".8" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 3"/>
<path d="M62 80q15-7 28-3l-2 5H61Z" fill="#f8d99e"/>
<path d="M63 79q11-3 21-2m-22 4 21-1" stroke="#d9b27c" stroke-width="1.2" stroke-linecap="round"/>
<path d="m32 75 3-5 3 3 5-2-2 5-3 4Z" fill="#ffd99b" stroke="#af8272" stroke-width=".8"/>
<path d="m146 84 12-3 1 5-12 2Z" fill="#e8bb92" stroke="#9f806b" stroke-width=".8"/>`;
const sign=`<path d="M19 32v77m125-78v78" stroke="#865942" stroke-width="9" stroke-linecap="round"/><rect x="3" y="9" width="157" height="40" rx="13" fill="#fff2cd" stroke="#9b6950" stroke-width="4"/><rect x="10" y="16" width="143" height="26" rx="8" fill="#f9ce94"/><path d="M16 30h6m117 0h6" stroke="#ad784e" stroke-width="3" stroke-linecap="round"/><text x="81" y="33" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="900" letter-spacing=".6" fill="#624839">ACAMPAMENTO</text><path d="M22 63q60 31 119 0" fill="none" stroke="#8c694d" stroke-width="2"/><g fill="#fff4a7" stroke="#d4a267" stroke-width="1"><circle cx="37" cy="69" r="4"/><circle cx="58" cy="75" r="4"/><circle cx="80" cy="77" r="4"/><circle cx="104" cy="74" r="4"/><circle cx="126" cy="69" r="4"/></g>`;
export const campFacade=svg("0 0 388 224",`
 <path d="M9 204q22-31 53-36 127-27 267-5 36 6 51 41-75 22-190 18Q50 223 9 204" fill="#95be73" stroke="#6f9d67" stroke-width="3"/>
 <path d="M158 222q2-11 27-22l-19-33h44l40 37 2 18Z" fill="#eac795"/>
 ${pine(42,182,1.25)}${pine(101,174,.86,"#93ba7d")}${pine(338,186,1.26,"#82b58b")}${pine(367,185,.78)}
 <g transform="translate(28 121) scale(.71)">${tent("#70b3bc","#c0edf0","#52979d")}</g>
 <g transform="translate(253 129) scale(.54)">${tent("#eca27f","#ffd1a5","#bd7c6e")}</g>
 <g transform="translate(109 93)">${sign}</g>
 <path d="M39 208q5-9 11 0m275-11q5-12 12 0m-55 15q5-8 11 0" fill="none" stroke="#678f59" stroke-width="3" stroke-linecap="round"/>
 <g fill="#ffdeb0"><circle cx="36" cy="200" r="3"/><circle cx="319" cy="198" r="3"/><circle cx="286" cy="205" r="3"/></g>`);
const berryBush=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke-linejoin="round">
 <ellipse cy="7" rx="42" ry="8" fill="#64865733"/><path d="M-42 1q-4-19 17-22 5-17 24-15 15-1 26 16 17-1 18 21-38 12-85 0Z" fill="#81aa6d" stroke="#719966" stroke-width="2"/><path d="M-35-5q6-12 17-8m13-11q10-6 17 3m9 9q9-4 16 5" fill="none" stroke="#add18b" stroke-width="3" stroke-linecap="round"/>
 <g fill="#ecb097" stroke="#ab786f" stroke-width="1"><circle cx="-23" cy="-12" r="4"/><circle cx="-16" cy="-8" r="3"/><circle cx="0" cy="-21" r="4"/><circle cx="9" cy="-18" r="3.5"/><circle cx="25" cy="-8" r="3.5"/></g></g>`;
const cedar=(x,y,k=1,shade="#87b580")=>`<g transform="translate(${x} ${y}) scale(${k})">
 <ellipse cy="6" rx="38" ry="7" fill="#496e5833"/><path d="M-8 5v-79H8V5" fill="#94715a" stroke="#7c624f" stroke-width="2"/><path d="M0-155q7 3 18 27 7 12 12 12-2 5-8 6 14 20 24 26-3 8-12 8 7 17 23 29-6 10-18 10 11 18 22 25Q39 6 0 0q-43 5-60-12 12-7 23-25-11 0-18-9 15-13 23-30-9 1-12-8 11-7 24-26-6-1-8-6 6-3 12-12 9-22 16-27Z" fill="${shade}" stroke="#608c6e" stroke-width="2.8" stroke-linejoin="round"/>
 <path d="m0-138-12 23 14-3M-6-103q-7 14-20 24 14 4 25-4m-11 13q-12 16-27 25 20 5 33-6m-17 12q-13 16-24 21 20 3 29-3" fill="none" stroke="#d7eab65c" stroke-width="4" stroke-linecap="round"/>
 <path d="M14-65q10 11 19 14m-10 14q11 15 22 19" fill="none" stroke="#507d6452" stroke-width="3" stroke-linecap="round"/>
 </g>`;
const hills=svg("0 0 1000 270",`
 <path d="M0 229 94 106q18-26 38 1l37 55L285 32q14-19 31-1l103 129 69-67q13-11 24 1l65 73 76-104q14-18 26 1l125 133q13-22 29-14l83 35q33-8 64 12h68v40H0Z" fill="#a1bdb7"/>
 <path d="m253 66 31-35q15-20 33 1l44 56-31-12-12 9-22-24-19 13-28-2Zm384 21 16-23q14-20 29 2l35 37-26-8-9 11-22-27-19 15Z" fill="#edf2d8" opacity=".86"/>
 <path d="M0 217q122-48 225-2 101 40 243-4 115-34 225-6 91 21 171 6 69-12 136 5v54H0Z" fill="#a6c491"/>
 <path d="M0 245q92-20 170-7 159 28 300-4 114-27 244 1 107 22 286-8v43H0Z" fill="#8fb885" opacity=".74"/>
 ${Array.from({length:17},(_,i)=>pine(20+i*55,265,.27+(i*3%7)*.052,i%2?"#99c396":"#8eb894")).join("")}
 ${cedar(35,270,1.15,"#7ba887")}${cedar(96,264,.83,"#91bb8d")}${cedar(158,268,.56,"#88af80")}
 ${cedar(758,265,.81,"#8cb588")}${cedar(828,266,1.03,"#79aa83")}${cedar(898,265,.75,"#8fba89")}
 ${berryBush(109,264,.8)}${berryBush(174,266,.61)}${berryBush(870,264,.73)}`);
const sprig=(x,y,tone,kind)=>`<g transform="translate(${x} ${y})">
 <path d="M0 0q-6-10-11-12m11 12q1-12 0-18m0 18q5-11 12-12" fill="none" stroke="#709d62" stroke-width="2.2" stroke-linecap="round"/>
 <circle cx="0" cy="-17" r="4" fill="${tone}"/><circle cx="-10" cy="-11" r="2.7" fill="${tone}"/>${kind?'<circle cx="11" cy="-12" r="3" fill="#fff0bc"/>':""}
 </g>`;
const mushrooms=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="3" rx="22" ry="5" fill="#657f591f"/>
 <path d="M-14-10v12m18-15V2" stroke="#ecd7ac" stroke-width="6" stroke-linecap="round"/><path d="M-25-8q3-13 12-13 9 0 13 13-11 5-25 0Z" fill="#de927f" stroke="#986e65" stroke-width="1.7"/><path d="M-9-11q4-14 14-15 10 0 14 14-14 7-28 1Z" fill="#eeb896" stroke="#a47b6d" stroke-width="1.7"/><g fill="#fff0cc"><circle cx="-15" cy="-15" r="1.8"/><circle cx="3" cy="-19" r="2"/><circle cx="11" cy="-15" r="1.6"/></g></g>`;
const ground=svg("0 0 1000 225",`
 <path d="M0 0h1000v225H0Z" fill="#a7cc83"/>
 <path d="M0 0h1000v33q-110-11-200 6-96 19-186-2-106-21-213-2Q250 52 144 30 65 14 0 24Z" fill="#b6d396" opacity=".61"/>
 <path d="M0 196q120 7 205-47 57-38 161-32 87 4 152-18 97-27 236 0Q862 124 1000 78.5v40Q862 161 740 132q-114-23-223 10-87 27-177 25-82-2-155 58H0Z" fill="#e7c793"/>
 <path d="M0 200q122 7 205-48 56-38 160-31 86 5 156-19 96-25 227 0Q854 126 1000 81.5" fill="none" stroke="#f8e2ac" stroke-width="3" opacity=".72"/>
 <path d="M8 218q108 8 204-47 51-29 143-27 94 2 179-22 101-28 203-1q142 24 240-21" fill="none" stroke="#bd966a" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 16" opacity=".67"/>
 <path d="M19 59q110-42 264-26 49 5 22 32-19 20-99 29Q95 107 31 83q-26-10-12-24Z" fill="#6aa890" stroke="#83ab70" stroke-width="4"/>
 <path d="M22 55q105-39 265-25 38 4 16 25-21 19-107 27Q87 93 32 73q-24-9-10-18Z" fill="#a1d4c6" stroke="#d2e4a0" stroke-width="3"/>
 <path d="M39 52q38-10 67-7m-30 20 47-5m49-18 47 1m17 14q25-2 42-11" fill="none" stroke="#def5da" stroke-width="3" stroke-linecap="round"/>
 <path d="M103 69q-8-7 3-12 12-5 19 4l-10 1 4 6q-5 4-16 1Zm88-22q-5-6 4-9 10-5 16 3l-8 1 4 6-16-1Z" fill="#86bd75" stroke="#6f9d6c" stroke-width="1.5"/>
 <path d="m107 59 5-4 4 4-4 0-3 4Z" fill="#efaec3"/>
 <g fill="#d4c5a3" stroke="#aeaa89" stroke-width="1.7"><ellipse cx="35" cy="78" rx="13" ry="5"/><ellipse cx="51" cy="82" rx="10" ry="4"/><ellipse cx="250" cy="78" rx="11" ry="5"/><ellipse cx="264" cy="75" rx="8" ry="5"/><ellipse cx="266" cy="85" rx="9" ry="4"/></g>
 <g fill="#d7e7a1">${Array.from({length:31},(_,i)=>`<ellipse cx="${28+(i*83)%921}" cy="${27+(i*43)%188}" rx="${1+i%3}" ry="2"/>`).join("")}</g>
 ${sprig(40,127,"#ffe4a1",1)}${sprig(143,206,"#f0a9a5",0)}${sprig(298,183,"#f1be9e",1)}${sprig(517,185,"#efeaa3",0)}
 ${sprig(773,143,"#efad99",0)}${sprig(868,211,"#ffd9a5",1)}${sprig(932,115,"#f2bba6",0)}
 ${mushrooms(190,102,.7)}${mushrooms(771,202,1)}${mushrooms(885,113,.75)}
 <path d="M218 207q7-14 15-1m150-35q9-14 16-2m147 28q9-15 17-1m368-32q8-12 16-1" fill="none" stroke="#83ae71" stroke-width="3.5" stroke-linecap="round"/>
 `);
const cloth=svg("0 0 185 84",`
 <ellipse cx="92" cy="75" rx="82" ry="8" fill="#7e79563b"/>
 <path d="M32 36h120l24 37H9Z" fill="#eed2a4" stroke="#ba947c" stroke-width="2.5" stroke-linejoin="round"/>
 <path d="m33 40-11 19h142l-12-19m-125 11h130m-114-14-14 36m24-36-10 36m26-36-4 36m19-36v36m17-36 5 36m12-36 9 36m11-36 15 36" fill="none" stroke="#fff0c6" stroke-width="1.7" opacity=".72"/>
 <path d="m10 73-3 5m15-6-3 5m14-5-3 5m138-5 4 5m-14-6 3 5" stroke="#e6c594" stroke-width="2" stroke-linecap="round"/>
 <g transform="translate(64 36)"><path d="M-9-12v-7q0-10 13-10 13 0 13 10v7" fill="none" stroke="#ad7856" stroke-width="3"/><path d="M-17-12H25L20 8h-32Z" fill="#d8a076" stroke="#9f7058" stroke-width="2.4" stroke-linejoin="round"/><path d="M-14-7h36M-13-1h34M-12 5h31m-27-17 3 18m8-18 1 18m8-18-1 18m8-18-2 18" stroke="#f2ca99" stroke-width="1.3"/><path d="M-19-13h45" stroke="#a67354" stroke-width="3" stroke-linecap="round"/></g>
 <g transform="translate(115 50)"><ellipse cy="5" rx="13" ry="3" fill="#af9880" opacity=".32"/><path d="M-7-12h15l-1 13Q1 5-6 1Z" fill="#a8c9b1" stroke="#78978a" stroke-width="2"/><path d="M8-9q10-1 6 6-2 3-6 2" fill="none" stroke="#819a87" stroke-width="2"/><ellipse cy="-12" rx="7" ry="2.4" fill="#fff0c7"/></g>
 `);
const banner=svg("0 0 240 85",`
 <path d="M7 48V14m226 34V14" stroke="#9b755d" stroke-width="4" stroke-linecap="round"/>
 <path d="M7 14q110 44 226 0" stroke="#9a755c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 ${[[31,23,"#e9aa99"],[61,31,"#f2d595"],[94,35,"#a6ccb2"],[122,36,"#e3b4bd"],[153,34,"#a1c8b8"],[184,29,"#f5d498"],[213,21,"#e7ab93"]].map(([x,y,c])=>`<path d="M${x-9} ${y-1}h18l-8 13q-2 3-3 0Z" fill="${c}" stroke="#af9274" stroke-width="1.1" stroke-linejoin="round"/><circle cx="${x}" cy="${y+15}" r="2.2" fill="#ffe8a2"/>`).join("")}
 `);
const lantern=svg("0 0 54 70",`
 <ellipse cx="27" cy="63" rx="24" ry="5" fill="#687b5545"/>
 <path d="M20 15v-5q0-7 7-7t7 7v5" fill="none" stroke="#806f64" stroke-width="3"/>
 <path d="m13 16 7-5h14l7 5v7H13Z" fill="#d9a777" stroke="#8e765f" stroke-width="2.4" stroke-linejoin="round"/>
 <rect x="13" y="22" width="28" height="33" rx="6" fill="#f7e6ae" stroke="#907b64" stroke-width="2.5"/><path d="M20 24v29m14-29v29" stroke="#ac9473" stroke-width="2" stroke-linecap="round"/>
 <path d="M23 39q2-5 5-7 0 4 3 7 4 8-3 10-7 0-5-10Z" fill="#efb872"/>
 <rect x="9" y="52" width="36" height="8" rx="3" fill="#d8a577" stroke="#8e765f" stroke-width="2.3"/>
 `);
const fireflies=Array.from({length:13},(_,i)=>{
 const [x,y,dx,dy,delay]=[[9,52,19,-10,-1],[15,77,13,-11,-4],[25,42,21,-15,-2],[31,64,-18,12,-3],[37,81,12,-15,-.5],[42,33,16,-14,-6],[49,58,13,10,-2.5],[56,84,17,-16,-4],[63,46,-14,-10,-3.5],[71,75,20,-11,-5],[77,31,17,14,-5.3],[84,58,-22,14,-1.7],[93,71,11,-15,-2.2]][i];
 return `<i style="--x:${x}%;--y:${y}%;--dx:${dx}px;--dy:${dy}px;--fly-time:${4.7+(i%5)*.52}s;--fly-delay:${delay}s"><b></b></i>`;
}).join("");
const logs=svg("0 0 120 68",`
 <ellipse cx="60" cy="56" rx="57" ry="9" fill="#506e4b3f"/>
 <path d="M16 27q20-10 89-3v25q-62 10-89-1Z" fill="#b38563" stroke="#79573c" stroke-width="3"/>
 <path d="M16 27q24-12 89-3-21 15-86 12Z" fill="#d4a47a"/>
 <ellipse cx="105" cy="36" rx="12" ry="13" fill="#f0ce9f" stroke="#79573c" stroke-width="3"/><ellipse cx="105" cy="36" rx="7" ry="8" fill="none" stroke="#c49269" stroke-width="2"/>
 <path d="M19 40q13 3 31 1m9 0 24-3" fill="none" stroke="#8f6348" stroke-width="2" stroke-linecap="round"/>`);
const fire=svg("0 0 150 115",`
 <ellipse cx="75" cy="96" rx="67" ry="15" fill="#7c62463f"/>
 <g fill="#aba79a" stroke="#7c766c" stroke-width="2"><ellipse cx="25" cy="91" rx="15" ry="10"/><ellipse cx="44" cy="100" rx="16" ry="9"/><ellipse cx="72" cy="102" rx="17" ry="10"/><ellipse cx="101" cy="99" rx="16" ry="10"/><ellipse cx="124" cy="91" rx="15" ry="10"/></g>
 <path d="M36 88l71-16m-66-2 67 19" stroke="#795540" stroke-width="13" stroke-linecap="round"/><path d="M36 86l71-16m-66-2 67 19" stroke="#ba8057" stroke-width="6" stroke-linecap="round"/>
 <g class="camp-flame"><path d="M48 77Q29 55 61 30q-5 14 8 20Q83 23 75 4q41 16 33 48 10-4 13-16 14 49-39 55-21 3-34-14Z" fill="#f18d61"/><path d="M61 80q-9-11 9-27 0 8 8 10 13-17 12-25 25 34 5 43-19 12-34-1Z" fill="#ffce70"/><path d="M73 84q-4-7 7-18 2 11 8 10 5-4 5-8 9 19-7 21Z" fill="#fff0a9"/></g>`);
export const campExit=svg("0 0 106 126",`<ellipse cx="54" cy="111" rx="49" ry="8" fill="#a6875c55"/><path d="M15 110V29m76 81V29" stroke="#876046" stroke-width="10" stroke-linecap="round"/><path d="M11 32 15 17h75l12 15-12 15H15Z" fill="#f7d9a4" stroke="#936648" stroke-width="3"/><path d="m30 32 9-7m-9 7 9 7m-8-7h16" fill="none" stroke="#75513d" stroke-width="3" stroke-linecap="round"/><text x="68" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#624738">RUA</text><path d="M20 58h65M20 77h65" stroke="#a98057" stroke-width="3" stroke-dasharray="2 4"/>`);
const tentSpot=(key,label,col)=>`<button type="button" class="camp-tent ${key}" data-camp-spot="${key}" aria-label="${label}">${svg("0 0 176 106",tent(...col))}<span class="bed-pillow" aria-hidden="true"></span><b>Descansar</b></button>`;
export const campRoom=`
<div class="camp-sky" aria-hidden="true"><i class="camp-sun"></i><i class="camp-moon"></i><i class="camp-stars"></i><i class="camp-cloud c1"></i><i class="camp-cloud c2"></i></div>
<div class="camp-clearing">
<div class="camp-woods" aria-hidden="true">${hills}</div><div class="camp-ground" aria-hidden="true">${ground}</div>
<div class="camp-bunting" aria-hidden="true">${banner}</div>
<div class="camp-picnic" aria-hidden="true">${cloth}</div>
<div class="camp-lantern camp-lantern-a" aria-hidden="true">${lantern}</div><div class="camp-lantern camp-lantern-b" aria-hidden="true">${lantern}</div>
<div class="camp-fireflies" aria-hidden="true">${fireflies}</div>
<header class="camp-title"><small>PARQUE E LAZER</small><strong>Acampamento</strong></header>
<p class="camp-status" role="status">Sente no tronco, brinque na fogueira ou descanse nas barracas.</p>
${tentSpot("tent-a","Descansar na barraca azul",["#71b6c0","#c5edeb","#50999b"])}
${tentSpot("tent-b","Descansar na barraca rosa",["#efa282","#ffe0b1","#c67c6b"])}
<button type="button" class="camp-log log-a" data-camp-spot="log-a" aria-label="Sentar no primeiro tronco">${logs}</button>
<button type="button" class="camp-log log-b" data-camp-spot="log-b" aria-label="Sentar no segundo tronco">${logs}</button>
<button type="button" class="camp-fire" data-camp-fire aria-pressed="false" aria-label="Acender a fogueira"><i class="camp-halo"></i>${fire}<span>Acender</span></button>
<button type="button" class="camp-treat" data-camp-treat aria-label="Assar marshmallow" hidden>${svg("0 0 48 48",'<path d="M9 44 36 10" stroke="#986848" stroke-width="4" stroke-linecap="round"/><rect x="23" y="4" width="19" height="20" rx="6" transform="rotate(38 32 14)" fill="#fff3da" stroke="#b58462" stroke-width="2"/><path d="m31 10 5 4" stroke="#e9b791" stroke-width="3" stroke-linecap="round"/>')}<span>Assar</span></button>
<div class="camp-exit-mat" aria-hidden="true"></div></div>`;
export const campTreatArt=svg("0 0 66 55",`<path d="M4 48 56 13" stroke="#9a6b4b" stroke-width="4" stroke-linecap="round"/><rect x="43" y="6" width="18" height="19" rx="5" fill="#ffeecc" stroke="#a76e50" stroke-width="2" transform="rotate(34 52 15)"/><path d="m50 12 6 5" stroke="#d48f61" stroke-width="3" stroke-linecap="round"/>`);
