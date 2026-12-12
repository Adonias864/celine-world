// The glass counter shell follows Érica's proportions. Layered props give each
// business its own palette and recognisable merchandise, without a touch target.
const palettes={
 boutique:['#d49cb7','#f2c2cb','#8f627c','#f6cdad','#e3f2e7','#b7d6ca','#b881ae'],
 market:['#92b792','#c4d6a3','#638476','#ffd6ab','#eaf6dc','#bfdcc3','#a686bc'],
 bemol:['#87aebb','#bdd7da','#597d92','#eccc9d','#e2f1ed','#bad4d6','#7f91bb'],
 pets:['#a79cc9','#d7cbe8','#79688f','#f2c4b3','#eef4e8','#c6e0d4','#a770a9'],
};
const display={
 boutique:`<path d="M32 72h24l-3 11H34Zm43-1h23l-1 12H76Z" fill="#dc9ab2"/><path d="M37 68q9-11 15 0H37Zm43-1q8-12 13 0H80Z" fill="#fff3d4"/><path d="M117 66h28l3 17h-34Z" fill="#a995c8"/><path d="M122 68v-6q7-9 15 0v6" fill="none"/>`,
 market:`<path d="M29 72h31l-4 11H33Zm48 0h28l-2 11H80Zm43 0h35l-4 11h-26Z" fill="#efc394"/><circle cx="40" cy="69" r="5" fill="#db7e87"/><path d="M40 65q2-6 6-4" stroke="#68935e"/><circle cx="50" cy="69" r="5" fill="#e9a06e"/><path d="M83 71q-3-13 8-13 12 0 10 13Z" fill="#f1c27f"/><path d="M126 71v-12h9v12Zm13 0V56h10v15Z" fill="#adc7d7"/>`,
 bemol:`<rect x="31" y="57" width="31" height="21" rx="4" fill="#779ab4"/><rect x="35" y="60" width="23" height="13" rx="2" fill="#d7ede6"/><path d="M48 77v6m-8 0h16" fill="none"/><rect x="83" y="54" width="16" height="29" rx="4" fill="#8eafd0"/><circle cx="91" cy="71" r="4" fill="#d8e9e8"/><path d="M124 78V65q0-11 10-11t10 11v13m-20-7h6v12h-6Zm14 0h6v12h-6Z" fill="#c3afd3"/>`,
 pets:`<path d="M32 71h27l-5 12H37Z" fill="#e2ad87"/><circle cx="43" cy="69" r="3" fill="#8d795f"/><circle cx="49" cy="68" r="3" fill="#8d795f"/><rect x="80" y="62" width="16" height="21" rx="4" fill="#a9cad7"/><path d="M84 62v-6h8v6" fill="#ead4a6"/><path d="M120 70h33v13h-33Z" fill="#c6b1d8"/><path d="M123 65h25v6h-25Z" fill="#f2dbc4"/><path d="M126 62h20v4h-20Z" fill="#e0b2cc"/>`,
};
export function shopCounter(kind){
 if(!Object.hasOwn(palettes,kind))return "";
 const [base,light,ink,wood,glass,glassShade,device]=palettes[kind];
 const tag="cw-counter-"+kind;
 const scanner=kind==="market"?`<path d="M103 33v-14h11v7" fill="none" stroke="${ink}" stroke-width="3"/><path class="market-laser" d="m112 24-8 13h16z" fill="#f47f9c" opacity="0"/><rect x="108" y="22" width="11" height="4" rx="2" fill="${device}" stroke="${ink}"/>`:"";
 return `<svg viewBox="0 0 188 112" aria-hidden="true" focusable="false">
 <defs><linearGradient id="${tag}-glass" x2="0" y2="1"><stop stop-color="${glass}"/><stop offset="1" stop-color="${glassShade}"/></linearGradient><linearGradient id="${tag}-base" x2="0" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${base}"/></linearGradient></defs>
 <ellipse cx="94" cy="106" rx="87" ry="5" fill="${ink}" opacity=".23"/>
 <rect x="9" y="38" width="170" height="66" rx="10" fill="url(#${tag}-base)" stroke="${ink}" stroke-width="3"/>
 <path d="M16 94h156v7H16Z" fill="${ink}" opacity=".26"/>
 <rect x="21" y="46" width="146" height="42" rx="4" fill="url(#${tag}-glass)" stroke="${ink}" stroke-width="2"/>
 <g stroke="${ink}" stroke-width="1.4" stroke-linejoin="round">${display[kind]}</g>
 <path d="M24 85h140" stroke="#fff7e7" stroke-width="2" opacity=".86"/>
 <path d="M28 48h23L26 70Zm120 0h13l-24 29h-11Z" fill="#fff" opacity=".48"/>
 <rect x="3" y="32" width="182" height="12" rx="6" fill="${wood}" stroke="${ink}" stroke-width="3"/>
 <path d="M13 36h160" fill="none" stroke="#fff7e6" stroke-width="2" stroke-linecap="round"/>
 <rect x="130" y="26" width="42" height="6" rx="3" fill="${device}" stroke="${ink}"/>
 <rect x="137" y="9" width="28" height="19" rx="4" fill="${device}" stroke="${ink}" stroke-width="2"/>
 <rect class="${kind==="market"?"market-register-light":""}" x="141" y="13" width="20" height="9" rx="2" fill="#d8ead6"/>
 <path d="M144 17h10" stroke="${ink}" opacity=".72" stroke-width="2" stroke-linecap="round"/>
 ${scanner}</svg>`;
}
