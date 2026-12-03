const svg=(view,art)=>`<svg viewBox="${view}" ${view.startsWith("0 0 1000")?'preserveAspectRatio="none"':""} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
const pine=(x,y,k=1,tone="#79af86")=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="5" rx="31" ry="7" fill="#426b5540"/><path d="M-6 5V-59H6V5" fill="#956651"/><path d="M0-121q5 0 8 8l20 33-10 1 17 25-13 1 18 30q-33 17-80 0l18-30-13-1 17-25-10-1 20-33q4-8 8-8Z" fill="${tone}" stroke="#4d866b" stroke-width="2" stroke-linejoin="round"/><path d="M0-107l-16 27 16-4m3 8L-20-51l24-6m4 5-34 28q20 5 38-4" fill="none" stroke="#fff6c64d" stroke-width="3" stroke-linecap="round"/></g>`;
const tent=(wall,lit,border)=>`<ellipse cx="87" cy="90" rx="80" ry="13" fill="#52674548"/><path d="M46 87 79 12q7-10 22-7l31 4 37 70q3 9-9 12Z" fill="${border}" stroke="#6b564b" stroke-width="3" stroke-linejoin="round"/><path d="M6 82 70 12Q80-3 91 14l53 68q4 7-5 9H11q-10 0-5-9Z" fill="${wall}" stroke="#6b564b" stroke-width="3"/><path d="M17 78 77 18q3-7 9 0l-5 12-50 52H17Z" fill="${lit}"/><path d="M47 86q7-37 30-59 23 16 42 59Z" fill="#6c514c" stroke="${border}" stroke-width="4"/><path d="M73 37q-11 19-19 43h58q-22-31-39-43" fill="#443f47"/><path d="M60 78q20-11 42-2l8 8-55 1Z" fill="${lit}"/><path d="M82 25q-8 28 10 45l17 10" fill="none" stroke="${lit}" stroke-width="3" stroke-linecap="round"/><path d="M13 85 4 95m158-15 9 14M80 9V2" stroke="#6b564b" stroke-width="2" stroke-linecap="round"/><path d="M80 2l19 2-10 7-9-4" fill="#ffe5a0"/>`;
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
const woods=svg("0 0 1000 270",`
 <path d="M0 220 141 43q14-21 33 0l54 74 47-52q12-13 24 4l104 141 129-154q11-15 28 1l47 60 90-99q12-17 30 1l151 166 78-66 44 38v83H0Z" fill="#9eb8b0"/>
 <path d="m141 43q14-21 33 0l45 62-41-13-12 13-21-20-34 1zm543 3 13-20q13-20 30-2l49 53-35-8-15 18-25-21-34 4Z" fill="#eff3dc"/>
 <path d="M0 207q116-46 221 6t258-1q125-42 231 3t290-11v66H0Z" fill="#93bd8b"/>
 ${pine(31,268,1.2)}${pine(104,265,.89,"#8cbb89")}${pine(183,266,.62)}${pine(800,264,.65)}${pine(948,268,1.3)}${pine(998,266,.86,"#91bc85")}`);
const ground=svg("0 0 1000 225",`
 <path d="M0 0h1000v225H0Z" fill="#a7cc83"/><path d="M0 196q126 7 193-41 50-34 145-36 88-3 155-25 83-25 239 6l-7 33q-105-18-185 10-100 30-212 28-78 0-137 54H0Z" fill="#e9cb99"/>
 <path d="M17 44q107-41 292-17-4 40-69 51-161 23-223-34Z" fill="#85bc9c"/>
 <path d="M17 37q102-36 290-10-9 35-72 43-158 23-218-33Z" fill="#acdeda"/>
 <path d="M41 39q44-7 83 0m94 6q15-5 39-4m-112 16 45-2" fill="none" stroke="#e5fbeb" stroke-width="3" stroke-linecap="round"/>
 <g fill="#d8e7a1">${Array.from({length:27},(_,i)=>`<ellipse cx="${28+(i*83)%943}" cy="${27+(i*43)%188}" rx="${1+i%3}" ry="2"/>`).join("")}</g>
 <path d="M548 186q9-17 15 0m192-16q8-20 15 0m190 22q9-18 18 0m-670 4q7-15 15 0" fill="none" stroke="#76a669" stroke-width="3" stroke-linecap="round"/>
 <g fill="#fef1bb"><circle cx="549" cy="182" r="3"/><circle cx="758" cy="163" r="3"/><circle cx="965" cy="185" r="3"/></g>`);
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
<div class="camp-woods" aria-hidden="true">${woods}</div><div class="camp-ground" aria-hidden="true">${ground}</div>
<header class="camp-title"><small>PARQUE E LAZER</small><strong>Acampamento</strong></header>
<p class="camp-status" role="status">Sente no tronco, brinque na fogueira ou descanse nas barracas.</p>
${tentSpot("tent-a","Descansar na barraca azul",["#71b6c0","#c5edeb","#50999b"])}
${tentSpot("tent-b","Descansar na barraca rosa",["#efa282","#ffe0b1","#c67c6b"])}
<button type="button" class="camp-log log-a" data-camp-spot="log-a" aria-label="Sentar no primeiro tronco">${logs}</button>
<button type="button" class="camp-log log-b" data-camp-spot="log-b" aria-label="Sentar no segundo tronco">${logs}</button>
<button type="button" class="camp-fire" data-camp-fire aria-pressed="false" aria-label="Acender a fogueira"><i class="camp-halo"></i>${fire}<span>Acender</span></button>
<button type="button" class="camp-treat" data-camp-treat aria-label="Assar marshmallow" hidden>${svg("0 0 48 48",'<path d="M9 44 36 10" stroke="#986848" stroke-width="4" stroke-linecap="round"/><rect x="23" y="4" width="19" height="20" rx="6" transform="rotate(38 32 14)" fill="#fff3da" stroke="#b58462" stroke-width="2"/><path d="m31 10 5 4" stroke="#e9b791" stroke-width="3" stroke-linecap="round"/>')}<span>Assar</span></button>
<div class="camp-exit-mat" aria-hidden="true"></div>`;
export const campTreatArt=svg("0 0 66 55",`<path d="M4 48 56 13" stroke="#9a6b4b" stroke-width="4" stroke-linecap="round"/><rect x="43" y="6" width="18" height="19" rx="5" fill="#ffeecc" stroke="#a76e50" stroke-width="2" transform="rotate(34 52 15)"/><path d="m50 12 6 5" stroke="#d48f61" stroke-width="3" stroke-linecap="round"/>`);
