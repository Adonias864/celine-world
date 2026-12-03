import {extraHomeInteriors} from "./house-expansion.mjs?v=215";
const svg=(vb,art)=>`<svg viewBox="${vb}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
const floral=svg("0 0 120 86",`<path d="M15 17h90v56H15z" fill="#f1c5a3" stroke="#ab7e73" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="23" width="76" height="44" rx="6" fill="#fff0d4"/><g fill="#dc9cb9" stroke="#a87793" stroke-width="1.5"><path d="M62 47q-20-4-13-14 8-9 13 3 7-12 14-3 7 10-14 14Z"/><path d="M38 54q-13-2-9-8 4-6 8 0 5-6 10 0 4 6-9 8Z"/></g><path d="M63 46v15m0-5q13-13 20-7-4 8-20 7m-25-3v8" fill="none" stroke="#82a388" stroke-width="2.8" stroke-linecap="round"/>`);
const lodge=svg("0 0 120 114",`<path d="M21 37h78v68H21Z" fill="#d6ae91" stroke="#886a61" stroke-width="3"/><path d="M9 29h102v12H9z" fill="#bf8b70" stroke="#95695e" stroke-width="3" stroke-linejoin="round"/><path d="M41 100V73a19 19 0 0 1 38 0v27Z" fill="#8a6e70"/><path d="M43 93h34m-32-7 29 6" stroke="#b98d75" stroke-width="5" stroke-linecap="round"/><path d="M53 84q-6-7 5-20-1 8 4 10 5-3 5-7 9 14 1 17Z" fill="#ffce7e" stroke="#cf8961" stroke-width="2"/><path d="M17 103h86v7H17z" fill="#bb8c74" stroke="#8d6a5c" stroke-width="2"/><path d="M26 49h15m-15 10h11m46-9h11m-8 13h8" stroke="#ead0ac" stroke-width="2.7" stroke-linecap="round"/>`);
const coastal=svg("0 0 120 118",`<path d="M30 111 73 18q9-13 16-10 4 12-2 28l-44 78Z" fill="#8ec2bc" stroke="#6d9f9e" stroke-width="3"/><path d="M40 109 80 22" stroke="#fff0ac" stroke-width="9"/><path d="M60 63q8-5 13 2l-5 11-14-1Z" fill="#f5b29a"/><path d="M94 112V30m-16 2q0-12 16-18 15 6 15 18Z" stroke="#a98974" stroke-width="4" fill="#d4aa83" stroke-linecap="round"/><path d="M85 25q9-4 18 0" fill="none" stroke="#efc99f" stroke-width="2.7"/>`);
const coral=svg("0 0 125 118",`<path d="M61 58V31q0-12 10-12t10 12v21h6V41q0-8 7-8t7 8v18q0 8-20 8v14H61V72q-18 1-18-10V47q0-7 7-7t7 7v12Z" fill="#9abc98" stroke="#759e82" stroke-width="3"/><path d="M52 80h39l-5 29H57z" fill="#dc9c87" stroke="#b07f76" stroke-width="3"/><ellipse cx="71" cy="80" rx="23" ry="6" fill="#efb5a0"/><path d="m61 89 2 12m10-13v15m9-14-2 13" stroke="#f4c4a5" stroke-width="2.8" stroke-linecap="round"/>`);
const gallery=svg("0 0 122 92",`<rect x="20" y="4" width="82" height="81" rx="11" fill="#c9abd2" stroke="#9d7caa" stroke-width="3"/><rect x="27" y="11" width="68" height="67" rx="6" fill="#fff2d7"/><circle cx="60" cy="37" r="13" fill="#edb983"/><path d="M30 68 52 42l17 21 12-16 12 21z" fill="#a7bfad"/><path d="m34 70 16-11 15 11Z" fill="#dfabb4"/><path d="M73 25h12m-6-6v12" stroke="#d4add5" stroke-width="2.6" stroke-linecap="round"/>`);
const art={jasmine:floral,forest:lodge,beach:coastal,aurora:gallery,coral,breeze:coastal};
export function homeSignature(theme){
 const extra=extraHomeInteriors[theme];
 if(extra){
  const {wall,floor,accent,edge,icon}=extra;
  return `<div class="hm-signature hm-signature--expansion" aria-hidden="true">${svg("0 0 105 88",`<rect x="12" y="7" width="81" height="73" rx="13" fill="${accent}" stroke="${edge}" stroke-width="3"/><rect x="19" y="14" width="67" height="59" rx="8" fill="${wall}"/><circle cx="52.5" cy="43" r="22" fill="${floor}"/><text x="52.5" y="55" text-anchor="middle" font-size="33" font-family="system-ui">${icon}</text>`)}</div>`;
 }
 return `<div class="hm-signature hm-signature--${theme}" aria-hidden="true">${art[theme]||floral}</div>`;
}
const stair=svg("0 0 136 134",`<path d="M7 123h121V25h-23v20H82v20H59v20H36v20H7Z" fill="#cf9e83" stroke="#9a716b" stroke-width="3" stroke-linejoin="round"/><path d="M8 103h27m0-20h24m0-20h24m0-20h23m0-20h22" fill="none" stroke="#f9d7ac" stroke-width="6" stroke-linecap="round"/><path d="M12 87 121 7M17 83v28m24-47v25m24-43v21m24-40v20m26-38v22" fill="none" stroke="#9d7782" stroke-width="3.5" stroke-linecap="round"/><path d="M12 87 121 7" fill="none" stroke="#e9bec3" stroke-width="6" stroke-linecap="round"/>`);
const reading=svg("0 0 172 125",`<ellipse cx="87" cy="112" rx="80" ry="9" fill="#856e8527"/><path d="M20 73V39q0-18 20-18h91q20 0 20 18v34" fill="#c2a7d3" stroke="#8e759f" stroke-width="3.5"/><rect x="10" y="59" width="152" height="42" rx="18" fill="#d8bbdf" stroke="#9f7baa" stroke-width="3.5"/><path d="M25 101v10m122-10v10" stroke="#8c6c7b" stroke-width="6" stroke-linecap="round"/><rect x="33" y="64" width="107" height="23" rx="8" fill="#edcee8"/><path d="M104 45q14-6 25 0l-3 20h-20z" fill="#f4d89f" stroke="#b99786" stroke-width="2"/><path d="M51 65l20-11 16 8-16 13z" fill="#91b9b7" stroke="#709a9d" stroke-width="2.3"/>`);
const loftBooks=svg("0 0 170 107",`
<ellipse cx="86" cy="99" rx="79" ry="6" fill="#895d7526"/>
<path d="M20 82v14m129-14v14" stroke="#96717b" stroke-width="7" stroke-linecap="round"/>
<rect x="10" y="24" width="151" height="64" rx="11" fill="#dab1a4" stroke="#9d7981" stroke-width="3"/>
<rect x="17" y="31" width="137" height="37" rx="6" fill="#f5d6b8" stroke="#ae8583" stroke-width="2"/>
<path d="M19 69h133" stroke="#ba8c88" stroke-width="4"/>
<g stroke-width="1.8"><rect x="23" y="40" width="12" height="25" rx="2" fill="#a7c5b8" stroke="#819e90"/><rect x="37" y="35" width="13" height="30" rx="2" fill="#c4afd1" stroke="#9e86ad"/><path d="m55 42 10-3 7 24-11 2Z" fill="#ecbf99" stroke="#ba9176"/><path d="M104 65V47q0-7 7-7h22q7 0 7 7v18Z" fill="#b9cdb2" stroke="#88ab96"/><path d="M111 48h21v15h-21z" fill="#dce7c7" stroke="#94ab94"/></g>
<path d="M20 77h60m11 0h60" stroke="#e8c6b3" stroke-width="6" stroke-linecap="round"/>
<path d="M78 24h23l3-15H75Z" fill="#c78fa4" stroke="#9d778a" stroke-width="2"/><path d="M89 10q-16-9-9-11 9 0 9 11 3-12 12-9 4 7-12 9" fill="#8eb297" stroke="#719e89" stroke-width="1.8"/>
`);
const hall=svg("0 0 160 130",`
<rect x="18" y="8" width="124" height="84" rx="13" fill="#f6dec0" stroke="#b68e80" stroke-width="3"/>
<path d="M30 20h100v20H30Z" fill="#eac2a3"/><path d="M45 42v12m36-12v12m35-12v12" stroke="#a67c74" stroke-width="4" stroke-linecap="round"/>
<path d="M46 52 31 73h31Z" fill="#a9c6b1" stroke="#819d8d" stroke-width="2.5"/><path d="M115 53q-12 2-12 20h25q-1-16-13-20Z" fill="#d9a8b9" stroke="#af879b" stroke-width="2.5"/>
<ellipse cx="80" cy="119" rx="68" ry="6" fill="#8d696c28"/><path d="M24 104v13m111-13v13" stroke="#967469" stroke-width="6" stroke-linecap="round"/>
<rect x="14" y="79" width="132" height="30" rx="8" fill="#d2a88e" stroke="#a88275" stroke-width="3"/><rect x="19" y="77" width="122" height="11" rx="5.5" fill="#c4d5b2" stroke="#8caa91" stroke-width="2.5"/>
<path d="M80 91v13m-40-6h24m32 0h24" stroke="#a7806d" stroke-width="2.5" stroke-linecap="round"/>`);
export const upperHouse=`<div class="hm-ground-hall" aria-hidden="true">${hall}</div>
<div class="hm-upper">
 <div class="hm-upper-wall"></div><div class="hm-upper-floor"></div><div class="hm-upper-window"></div>
 <div class="hm-upper-shelf" aria-hidden="true">${gallery}</div>
 <span class="hm-bedroom-sign">Quarto</span>
 <div class="hm-upper-books" aria-hidden="true">${loftBooks}</div>
 <div class="hm-upper-runner" aria-hidden="true"></div>
 <button type="button" class="hm-upper-seat" aria-label="Sentar no sofá do andar de cima">${reading}</button>
 <div class="hm-upper-rail" aria-hidden="true"></div>
</div>
<button type="button" class="hm-stair" aria-label="Subir para o segundo andar">${stair}<span>Subir</span></button>`;
