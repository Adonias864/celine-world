// Headwear artwork shares the modular forehead line and the classic hat ratio.
const p=(d,fill,stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const l=(d,c,w=2)=>p(d,'none',c,w);
const c=(x,y,r,f,s='none',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const r=(x,y,w,h,rx,f,s='none',sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const g=(x,y,k,body)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
const flower=(a,b,z)=>[0,60,120,180,240,300].map(n=>`<ellipse transform="rotate(${n})" cy="-8" rx="4.8" ry="7" fill="${a}" stroke="${b}" stroke-width="1.1"/>`).join('')+c(0,0,4.3,z,b,1);
const star=(a,b)=>p('M0-13 3.6-4.4 13-3.5 6 2.3 8 12 0 7-8 12-6 2.3-13-3.5-3.6-4.4Z',a,b,1.5);
const bow=(a,b,z)=>p('M0-3q-10-11-19-9-4 8 0 16 10 1 17-4l-5 12 8-2 5-8 9 9 3-7-10-6q14 7 16-1 2-14-6-13Q9-14 0-3Z',a,b,1.7)+l('M-15-7-4-2M15-8 5-1',z,2.2)+c(0,0,4,z,b);
const wing=(a,b,z)=>p('M-14 5Q-17-10 5-11l10 1-5 6 7 1-7 6 4 1-8 5H-7Z',a,b,1.7)+l('M-8 0 5-5M-6 4 7 0',z,1.8);
const cat=(a,b,z)=>p('M-12 3-11-11-4-6H5l7-5L13 2Q12 13 0 13T-12 3Z',a,b,1.6)+c(-4,2,1.6,b)+c(4,2,1.6,b)+p('M-2 4H2L0 7Z',z)+l('M-8 5h-5m21 0h5',b,1.3);
const crescent=(a,b,z)=>p('M4-13A13 13 0 1 0 11 8Q-5 9 4-13Z',a,b,1.65)+g(10,-7,.43,star(z,b));
const bolt=(a,b)=>p('M2-13-11 2h9l-3 12L12-3H3l3-10Z',a,b,1.6);
const shield=(a,b,z)=>p('M-11-10Q0-14 11-10V0Q8 8 0 13-8 8-11 0Z',a,b,1.75)+l('m-6 0 4 4 7-8',z,2);
const cloud=(a,b,z)=>p('M-15 4q-2-6 6-8 1-8 10-7 6 0 8 6 9 0 7 7 0 9-15 8-13 1-16-6Z',a,b,1.7)+c(-4,1,1.8,b)+c(4,1,1.8,b)+l('M-2 5q2 2 4 0',z,1.6);
const gems=(a,b,z)=>p('M-13-4-7-10H7l6 6L0 11Z',a,b,1.7)+l('M-13-4H13M-6-4 0 10 6-4',z,1.6);
const leaf=(a,b,z)=>p('M-13 9Q-11-13 13-10 14 10-13 9Z',a,b,1.7)+l('M-10 8 6-4m-9 8v-7m4 5 8 1',z,1.6);
const pins=(a,b,z)=>`<g transform="rotate(-16)">${r(-17,-7,34,5,2.5,a,b)}${r(-15,2,27,5,2.5,z,b)}</g>`;
const plume=(a,b,z)=>p('M-13 10Q-12-9 8-14 18-15 14-5 9 8-12 11Z',a,b,1.6)+l('M-14 13 11-10M-5 3l-2-6m6 3 8 1m-4-6 6 .5',z,1.55);
const stripes=(a,b,z)=>p('M-15 2-8-8h7L-8 6h-7Zm10 2L3-9h8L2 7h-8Zm10 2L13-8h6L12 8H5Z',a,b,1.4)+l('M-11 1-8-3M0 1 3-3m7 5 2-4',z,1.55);
const orbit=(a,b,z)=>`<ellipse rx="14" ry="6" transform="rotate(-24)" fill="none" stroke="${b}" stroke-width="2.3"/>`+c(0,0,7,a,b)+c(9,-5,2.7,z,b)+l('M-4 0q1-4 4-4',z,1.8);
const cluster=(a,b,z)=>g(-11,4,.49,flower(a,b,z))+g(10,3,.49,flower(z,b,a))+g(0,-4,.68,flower(a,b,z));
const band=(a,b,z,emblem)=>p('M7 32Q23 5 75 6T143 32l-4 7Q112 19 75 19T11 39Z',a,b,2.5)+l('M16 29Q37 11 73 12m12 0q28 1 48 16',z,2.2)+g(76,13,.55,emblem(a,b,z));
const side=(a,b,z,emblem)=>g(27,20,1,emblem(a,b,z));
const comb=(a,b,z,emblem)=>l('M9 22 40 13m-29 17 26-9',b,3)+g(26,19,.87,emblem(a,b,z));
const decor={
 tiara:(a,b,z)=>p('M7 34Q13 13 37 10l6 8 9-4 7 6 15-13 14 13 8-7 11 5 6-8q19 3 29 24l-8 2q-21-14-60-13-37 0-60 13Z',a,b,2)+l('M31 25q41-8 86 0',z,2)+g(75,16,.47,gems(z,b,'#fff9e9')),
 headphones:(a,b,z)=>p('M8 31Q17 5 74 5q49 0 66 25l-6 5Q115 14 74 14 29 14 16 34Z',a,b,2)+r(5,24,16,15,4,a,b)+r(129,24,16,15,4,a,b)+l('M10 29h6m118 0h6',z,2.5),
};
const hat={
 beret:(a,b,z,e)=>p('M28 55Q12 46 20 35q17-26 57-28 39-1 65 20 16 14-2 26-17 12-52 9Z',a,b,3)+p('M32 49q48-7 99 2l-4 13q-46 6-92-1Z',b,b,2)+l('M32 31q16-13 34-15M76 10l6-6',z,3)+g(106,32,.68,e(z,b,a)),
 garden:(a,b,z,e)=>p('M14 53q-11 3-7 10 14 12 74 10 60-1 72-12 3-7-11-9Z',a,b,3)+p('M30 54 37 27Q43 10 79 10q36 0 43 19l8 25q-44 10-100 0Z',a,b,3)+p('M33 44q40 11 92 1l4 11q-46 12-99-1Z',z,b,2)+l('M45 36q4-13 28-15M17 63q19 4 38 4',z,2.9)+g(110,45,.85,e(z,b,a)),
 rain:(a,b,z,e)=>p('M20 50q0-26 18-39 12-9 43-8 32 1 44 9 14 12 15 37l10 10q4 8-7 9H17q-12-2-6-9Z',a,b,3)+p('M18 51q61-13 123 0l10 10q0 7-11 7H19q-11 0-9-7Z',z,b,2.6)+l('M29 39q11-24 39-29M18 61q35-8 67-6',z,3)+g(108,30,.76,e(z,b,a)),
 news:(a,b,z,e)=>p('M23 52Q23 20 56 12q35-12 65 4 19 11 17 30-35 19-115 6Z',a,b,3)+p('M27 53q49-15 108-5l10 8q3 5-11 11-21 7-73-4Z',z,b,2.7)+l('M73 8Q47 22 49 50m32-41q13 16 17 39m-50-7q40-8 71 0',b,2)+g(80,28,.68,e(z,b,a)),
 fedora:(a,b,z,e)=>p('M16 53q-13 2-6 10 8 8 72 9 64 1 72-10 4-8-11-10Z',z,b,3)+p('M29 55 39 22q6-13 19-12 12 10 23 9 11 0 24-9 13 0 18 14l7 31q-41 11-101 0Z',a,b,3)+p('M33 44q46 9 95 0l3 13q-48 8-101 0Z',z,b,2)+g(107,49,.75,e(a,b,z)),
 sailor:(a,b,z,e)=>p('M26 54 22 33Q43 16 81 12q32 0 56 19l-4 23q-45 15-107 0Z',a,b,3)+p('M24 47q57 7 112 0l1 13q-59 17-113 0Z',z,b,2)+l('M40 35q14-10 35-13m-39 33q28 3 47 3',a,2.8)+g(82,34,.83,e(z,b,a)),
 ranger:(a,b,z,e)=>p('M20 56 5 47q0-5 8-5l20 5q4-21 13-32 8-10 22-7 13 8 24 0 13-3 22 8 7 9 12 31l21-5q8 0 8 6l-15 9q-4 15-61 15T20 56Z',a,b,3)+p('M32 46q49 12 95 0l4 10q-52 15-104 0Z',z,b,2.1)+l('M44 31q10-13 18-13',z,3)+g(81,52,.69,e(a,b,z)),
 knit:(a,b,z,e)=>p('M37 56q-4-28 13-38 14-12 31-12 19 0 32 12 15 12 12 38Z',a,b,3)+c(81,9,7.2,z,b,2)+r(33,46,96,20,8,z,b,2.8)+l('M47 53v7m12-7v7m12-7v7m12-7v7m12-7v7m12-7v7m12-7v7',a,2.5)+g(81,32,.71,e(z,b,a)),
 visor:(a,b,z,e)=>p('M26 48Q78 32 134 48l8 7q-2 9-30 12-25 3-39-7-28 5-49-2-7-2 2-10Z',a,b,3)+p('M21 43q57-16 116 0l-1 10q-58-11-113 1Z',z,b,2.8)+l('M31 46q39-10 72-4m-30 15q28-2 49 2',a,2.7)+g(63,43,.56,e(a,b,z)),
 cap:(a,b,z,e)=>p('M24 51q0-19 15-29 18-14 41-13 27 1 43 14 11 9 13 29-59 12-112-1Z',a,b,3)+p('M27 51q49-11 110 0l13 6q11 6-3 11-45 13-82-4Z',z,b,2.8)+l('M78 10q-23 7-28 34m30-34q22 8 24 35m-43 7q34-4 54 0',b,1.65)+g(76,32,.76,e(z,b,a)),
 picnic:(a,b,z,e)=>p('M12 60Q9 50 23 49l17 2 3-23Q45 9 81 11q33-2 37 16l4 23 18-2q15 1 11 10-7 12-70 12Q21 70 12 60Z',a,b,3)+p('M41 40q39 8 80 0l2 13q-39 9-83 0Z',z,b,2.5)+l('M52 26q8-9 27-9m-59 43q21 4 42 4',z,2.7)+g(109,45,.78,e(a,b,z)),
 chef:(a,b,z,e)=>p('M26 33Q11 28 19 18q8-11 26-8 8-12 29-5 17-6 31 3 22-2 31 11 5 10-7 19l-4 22H34Z',a,b,3)+p('M33 47q45 6 96 0l-3 18H35Z',z,b,2.6)+l('M34 19q8-6 18-4m7 11q15-14 26-12m16 10q12-6 22-1',z,2.5)+g(80,38,.84,e(z,b,a)),
};
const pinsF=[
 ['lacinho','Laço bailarina','Festa',side,bow,'#eab0cc','#955b80','#fff5d5'],
 ['jardim','Grinalda do jardim','Festa',comb,cluster,'#e799a5','#9b637e','#fff4be'],
 ['lua','Presilha lua rosé','Festa',comb,crescent,'#f2cda5','#a06d85','#d5afe4'],
 ['diamante','Fivela cristal','Festa',side,gems,'#8fcadb','#607c9c','#fff0fb'],
 ['gato','Presilha gatinha','Casual',side,cat,'#ead4b7','#936c79','#e794a6'],
 ['folha','Grampo folha de chá','Casual',comb,leaf,'#8fbf98','#507768','#f2efb3'],
 ['nuvem','Presilha nuvem','Casual',side,cloud,'#d7e9f2','#7890ad','#f18397'],
 ['dupla','Grampos de sol e lavanda','Casual',side,pins,'#f4bd83','#a97089','#c2a1dc'],
 ['primavera','Faixa da primavera','Casual',band,flower,'#a68cc8','#795f9b','#ffdfb4'],
 ['tiara','Tiara constelação','Festa',decor.tiara,star,'#dbc3eb','#9978ad','#fff0be'],
];
const pinsM=[
 ['faixa_raio','Faixa raio da quadra','Esporte',band,bolt,'#6c9cbd','#46698c','#f9e69c'],
 ['asas','Grampo asas de piloto','Casual',comb,wing,'#8abebc','#467c80','#fff2c3'],
 ['expedicao','Clipe de explorador','Casual',side,leaf,'#9ab876','#5c764f','#f5e5b5'],
 ['orbita','Clipe planeta orbital','Casual',side,orbit,'#a3a1d1','#5c6192','#fff1c9'],
 ['placa','Presilha brasão','Festa',comb,shield,'#aa8886','#70525c','#ffe7a8'],
 ['marinheiro','Grampos mar e céu','Casual',side,pins,'#6f95bc','#4a5b7b','#b5dcd4'],
 ['neon','Clipe de corrida','Esporte',side,stripes,'#bed274','#69734a','#faf2b0'],
 ['nuvem','Presilha céu de gelo','Casual',side,cloud,'#c3dcdf','#688598','#fff0c2'],
 ['pluma','Grampo pluma dourada','Festa',comb,plume,'#d6aa76','#936f5c','#fff1b8'],
 ['fone','Fone de estúdio','Casual',decor.headphones,bolt,'#8586a5','#54546e','#c2ddd6'],
];
const hatsF=[
 ['piquenique','Chapéu de piquenique','Casual','picnic',bow,'#e5b984','#98745b','#f6c2d2',361],
 ['jardineira','Jardineira flor de chá','Casual','garden',flower,'#a9caa2','#627e69','#ffe4ae',365],
 ['boina','Boina de macarons','Festa','beret',gems,'#db99bd','#925c86','#ffe8dd',335],
 ['chapelina','Chapelina de gala','Festa','fedora',plume,'#9c7fae','#675076','#f9ced9',353],
 ['chuva','Chapéu gota de morango','Casual','rain',cloud,'#ec9ba0','#a75e6e','#ffd6b7',344],
 ['tricot','Gorro de mirtilo','Inverno','knit',star,'#a7a6d2','#766b9e','#f7d7e4',363],
 ['viseira','Viseira de pêssego','Esporte','visor',bow,'#f3ad93','#a36566','#fdeac4',346],
 ['maruja','Quepe da maruja','Festa','sailor',crescent,'#f0ded6','#9f7892','#dbaeca',353],
 ['reporter','Boina da repórter','Casual','news',leaf,'#b5a2c5','#7e638d','#ede3bd',334],
 ['confeiteira','Toque de confeiteira','Casual','chef',bow,'#fff0e5','#aa8194','#f0a9bf',342],
];
const hatsM=[
 ['rancho','Chapéu do rancho','Casual','ranger',shield,'#c38c66','#825e4d','#f2c88d',377],
 ['rio','Chapéu de pescador','Casual','rain',leaf,'#85aaa2','#4c776d','#c6d7aa',353],
 ['swing','Fedora de jazz','Festa','fedora',plume,'#72748b','#474759','#c8ad8e',365],
 ['quepe','Quepe oceânico','Festa','sailor',shield,'#6d8da7','#455e7d','#e5dfb9',356],
 ['jornal','Boné do jornaleiro','Casual','news',wing,'#ad8e78','#765946','#dbcaba',338],
 ['corrida','Boné da pista','Esporte','cap',bolt,'#77a4ad','#476f81','#f4df9d',351],
 ['esqui','Gorro da montanha','Inverno','knit',orbit,'#6f9191','#496767','#c6ded1',367],
 ['tenis','Viseira do saque','Esporte','visor',stripes,'#a6bd78','#677f50','#f4edbb',347],
 ['boina','Boina do ilustrador','Casual','beret',star,'#9f7b89','#694e67','#edd7a8',334],
 ['cozinheiro','Toque de chef','Casual','chef',cloud,'#ecede2','#808a88','#a9cbc0',343],
];
function make(prefix,part,name,id,occasion,geometry,view,body){
 const [x,y,w,h]=geometry;
 return {id:`${prefix}${id}_${part}`,name,part,category:part==='flor'?'Acessórios':'Chapéus',collection:'Boutique',boutiqueOnly:true,occasion,
  geometry:{x,y,w,h,px:50,py:part==='chapeu'?92:10},
  image:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${view[0]}" height="${view[1]}" viewBox="0 0 ${view[0]} ${view[1]}">${body}</svg>`)};
}
function accessories(prefix,styles){
 return styles.map(([id,name,occasion,fit,emblem,a,b,z])=>{
  const broad=fit===band||fit===decor.tiara||fit===decor.headphones;
  // Bands hug the hairline; the local accessory stays in the built-in "flor" footprint.
  const geom=broad?(fit===decor.headphones?[123,69,274,81]:[125,67,270,74]):[318,74,70,55];
  return make(prefix,'flor',name,`pin_${id}`,occasion,geom,broad?[150,43]:[55,43],fit(a,b,z,emblem));
 });
}
function hats(prefix,styles){
 return styles.map(([id,name,occasion,shape,emblem,a,b,z,w])=>
 make(prefix,'chapeu',name,`headwear_${id}`,occasion,[260-w/2,5,w,141],[160,76],g(0,shape==="knit"||shape==="chef"?3:0,1,hat[shape](a,b,z,emblem))));
}
export const boutiqueExtras=Object.freeze([
 ...accessories('cb_',pinsF),...accessories('mens1_cb_',pinsM),
 ...hats('cb_',hatsF),...hats('mens1_cb_',hatsM),
]);
