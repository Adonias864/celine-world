// Original trousers and skirts, drawn against the Celine modular rig.
const path=(d,fill='none',stroke='none',w=2.5)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(d,s,w=2.5)=>path(d,'none',s,w);
const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const group=(body,opacity=.7)=>`<g opacity="${opacity}">${body}</g>`;
const rect=(x,y,w,h,rx,f,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const mirror=a=>`<g transform="translate(520 0) scale(-1 1)">${a}</g>`;
const star=(x,y,s,a)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M0-10 3-3 10-2 5 3 6 10 0 6-6 10-5 3-10-2-3-3Z',a)}</g>`;
const flower=(x,y,a,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${dot(-4,0,4,a)+dot(0,-4,4,a)+dot(4,0,4,a)+dot(0,4,4,a)+dot(0,0,2.6,b)}</g>`;
const bow=(x,y,a,b)=>`<g transform="translate(${x} ${y})">${path('M0 0Q-18-13-17 0-18 11 0 2Q18 11 17 0 18-13 0 0Z',a,b,1.6)+dot(0,.4,3.9,b)+line('M-2 4l-4 8m8-8 4 8',b,2)}</g>`;
const palette={
 indigo:['#7197bb','#466b96','#374c72','#cee1ea'],
 olive:['#a8ac7b','#778d72','#56664e','#f2dfac'],
 graphite:['#777f91','#555f77','#404760','#e3c08b'],
 ochre:['#ddb777','#b98853','#795b4b','#fff0bd'],
 ocean:['#63afc3','#428caa','#335a79','#d6f0dc'],
 berry:['#bc7d99','#925f82','#66425e','#f1c5c5'],
 clay:['#d99477','#b37060','#81544e','#ffe0a6'],
 navy:['#7487b2','#4f658f','#454269','#d5deed'],
 reef:['#83b7ac','#649e97','#416e70','#fff0c9'],
 plum:['#a995bf','#796592','#564564','#f8dcb7'],
 blush:['#e7aab5','#c97b9a','#935272','#f9e3cb'],
 lavender:['#bba6d8','#957bb7','#66547f','#f7d8e7'],
 pistachio:['#aac09b','#80a28b','#546f57','#fff1c7'],
 peach:['#e9b58f','#cc9279','#885b59','#fff0d0'],
 wine:['#ad748b','#875976','#603d64','#f6c1cc'],
 bluebell:['#9abadd','#7398c5','#536b99','#faece1'],
 sand:['#d9c59e','#b0987b','#7e6c62','#fff1d2'],
};
const fabrics={
 denim:a=>line('M-4 6 6-4M0 12 12 0m-2 14 6-6',a,1.05),
 plaid:a=>group(path('M0 3h18v5H0ZM3 0h5v18H3Z',a),.35),
 stripes:a=>line('M5 0v18M13 0v18',a,1.25),
 spots:a=>dot(4,5,1.7,a)+dot(13,13,1.4,a),
 linen:a=>line('M2 3h8m-3 5h9m-13 6h6',a,1.15),
 flowers:a=>flower(5,5,a,'#ffe6b3',.53)+flower(14,14,a,'#fff0cf',.35),
};
function bounds(d,colors,texture){
 const [hi,lo,ink,accent]=colors;
 return `<defs><linearGradient id="shade" x1="0%" x2="88%" y1="0%" y2="100%"><stop stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>${texture?`<pattern id="fabric" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">${fabrics[texture](accent)}</pattern>`:''}<clipPath id="cut"><path d="${d}"/></clipPath></defs>`
 +path(d,'url(#shade)',ink,4)+(texture?group(path(d,'url(#fabric)'),texture==='plaid'?.85:.33):'');
}
const hem=(x1,x2,y,d,light,ink)=>path(`M${x1} ${y-9}q${(x2-x1)/2} 7 ${x2-x1} 0l${d} 10q-${(x2-x1)/2+d} 9 -${x2-x1+2*d} 0Z`,light,ink,2.8);
const legShapes={
 straight:['M205 419 262 421l-5 115q-24 12-52 1l-7-62Z',205,256,535],
 slim:['M205 419 262 421l-7 113q-23 12-44 1l-11-64Z',211,255,533],
 jogger:['M206 419 262 421l-4 68-10 48q-15 10-37 0l-9-39-5-37Z',210,249,535],
 loose:['M204 419 262 421l-3 115q-30 12-58 0l-7-64Z',201,258,535],
 flare:['M206 419 262 421l-10 68 7 48q-28 10-56 0l8-44-11-30Z',203,258,535],
 longshort:['M205 419 262 421l-3 65q-30 12-61 1l-1-29Z',198,259,485],
 swim:['M205 419 262 421l-5 53q-15 12-61-2l3-34Z',198,257,472],
 sportshort:['M205 420 262 421l-4 50q-22 13-63 0l4-35Z',196,257,472],
};
const trousers=[
 ['M','jeans_cais','Jeans reto do cais','Casual','indigo','straight','denim','denim'],
 ['M','trilha_pinhal','Calça cargo trilha do pinhal','Casual','olive','loose','linen','cargo'],
 ['M','pista_luz','Jogger pista de luz','Esporte','graphite','jogger','','track'],
 ['M','chino_favo','Chino favo de mel','Casual','ochre','slim','linen','chino'],
 ['M','termica_geada','Calça térmica geada azul','Inverno','ocean','loose','','puffer'],
 ['M','sarja_pixel','Calça sarja fliperama','Fantasia','berry','straight','plaid','patch'],
 ['M','bermuda_argila','Bermuda argila com bainha','Verão','clay','longshort','linen','chino'],
 ['M','social_noite','Calça social noite de jazz','Gala','navy','slim','stripes','formal'],
 ['M','short_mare','Short de banho maré verde','Verão','reef','swim','','wave'],
 ['M','corrida_uva','Short corredor uva','Esporte','plum','sportshort','','track'],
 ['F','flare_cha_rosa','Calça flare chá de rosas','Gala','blush','flare','stripes','formal'],
 ['F','jogger_bailarina','Jogger laço de bailarina','Esporte','lavender','jogger','','bow'],
 ['F','cargo_pistache','Calça cargo sorvete de pistache','Casual','pistachio','loose','linen','cargo'],
 ['F','short_algodao','Short de algodão pêssego','Verão','peach','sportshort','spots','bow'],
 ['F','jeans_bordado','Jeans azul com margaridas','Casual','bluebell','straight','denim','flower'],
];
function waistArt(colors,type,texture){
 const [hi,lo,ink,accent]=colors,d='M204 388Q260 379 316 388l5 39Q260 441 199 427Z';
 const waist=bounds(d,colors,texture)+path('M204 388q51-9 112 0l2 9q-55-8-116 0Z',groupColor(type,hi,lo,accent),ink,2.3);
 const pocket=line('M211 401q4 10 18 15m80-15q-4 10-18 15',ink,2.4);
 const details=type==='bow'?bow(260,396,accent,ink):type==='track'||type==='wave'?line('M255 395q-7-9-12-4 0 5 12 5m10-1q7-9 12-4 0 5-12 5m-10 0-6 12m16-12 6 12',accent,2.6):dot(260,391,3.3,accent)+line('M260 397v29q8-1 9-10',ink,1.9);
 const loops=['denim','cargo','chino','formal','patch'].includes(type)?line('M220 387v12m80-12v12',ink,3.1):'';
 return waist+pocket+group(line('M205 404q6 11 17 15m92-15q-6 11-17 15',accent,1.8),.65)+loops+details;
}
const groupColor=(type,hi,lo,accent)=>['track','wave','bow'].includes(type)?accent:hi;
function legArt(shape,colors,type,texture){
 const [hi,lo,ink,accent]=colors,[d,x1,x2,y]=legShapes[shape];
 const short=['longshort','swim','sportshort'].includes(shape);
 let deco=group(line(`M206 432q0 21-4 37l${short?1:7} ${y-476}`,accent,3.1),.64);
 if(type==='cargo')deco+=path('M205 446h34l2 28-8 8-25-3Z',hi,ink,2.6)+path('M204 445q20 0 36 0v11q-16 5-35 0Z',lo,ink,2.3)+dot(222,453,2,accent);
 if(type==='track')deco+=path(`M200 425l12 2q-2 23-6 40l5 ${y-466}-11-2-6-${y-465}Z`,accent)+line('M205 436l-3 22',ink,1.7)+star(228,454,.55,accent);
 if(type==='puffer')deco+=group(line('M199 450q30 9 59 1m-60 18q30 8 59 1m-57 19q29 8 55 1m-54 17q27 8 54 0',ink,3),.54)+group(line('M204 452q27 6 49 0m-48 21q24 5 46 0m-43 20q20 4 38-1',accent,2),.65);
 if(type==='patch')deco+=rect(213,464,25,22,5,accent,ink)+rect(219,468,14,14,2,hi,ink)+dot(226,475,2.5,ink);
 if(type==='formal')deco+=group(line(`M235 429q-1 49 -6 ${y-434}`,accent,3),.72)+line('M222 440q7 6 9 23',lo,2.4);
 if(type==='wave')deco+=path('M196 450q16-11 42 0 14 7 24 1v13q-11 6-25-2-26-11-42 0Z',accent)+line('M197 454q18-12 43 0 12 6 22 2',lo,1.7);
 if(type==='flower')deco+=flower(217,485,accent,'#edbb77',.84)+flower(232,497,'#f4bbd1',accent,.65)+line('M220 509q4-11-3-17m6 11q7-3 9-7',accent,2.1);
 if(type==='bow')deco+=short?flower(220,453,accent,ink,.7):bow(228,498,accent,ink);
 if(type==='denim'||type==='chino')deco+=group(line('M222 434q8 5 8 13m17-13 3 18',ink,2.3),.75);
 const cuff=['track','bow','puffer'].includes(type)?hem(x1+2,x2-1,y-4,1,hi,ink):group(line(`M${x1+4} ${y-5}q${(x2-x1-7)/2} 8 ${x2-x1-7} 1`,accent,3.2),.9);
 return bounds(d,colors,texture)+`<g clip-path="url(#cut)">${deco+cuff}</g>`;
}
function makePart(sex,key,part,name,category,occasion,box,art,extra={}){
 const [x,y,w,h]=box;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}">${art}</svg>`;
 return {id:`${sex==='M'?'mens1_':''}cb_${key}_${part}`,part,name,category,occasion,boutiqueOnly:true,collection:'Lojinha da Celine',
  geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),...extra};
}
export const boutiqueBottoms=trousers.flatMap(([sex,key,name,occasion,tone,shape,texture,detail])=>{
 const color=palette[tone];
 const leg=legArt(shape,color,detail,texture);
 const short=['longshort','swim','sportshort'].includes(shape);
 const h=short?88:135;
 return [
  makePart(sex,key,'calca_cintura',name,'Calças',occasion,[190,376,140,65],waistArt(color,detail,texture),{short}),
  makePart(sex,key,'calca_perna_esquerda',name,'Calças',occasion,[188,414,79,h],leg,{short}),
  makePart(sex,key,'calca_perna_direita',name,'Calças',occasion,[253,414,79,h],mirror(leg),{short}),
 ];
});
const skirts=[
 ['xadrez_amora','Saia de pregas amora','Casual','wine','pleats','plaid'],
 ['tule_amanhecer','Saia de tule amanhecer','Gala','lavender','tier','spots'],
 ['tenista_limao','Saia de tênis limão suave','Esporte','pistachio','sport',''],
 ['envelope_vanila','Saia envelope baunilha','Verão','sand','wrap','linen'],
 ['jeans_petalas','Saia jeans bordado de pétalas','Casual','bluebell','denim','denim'],
];
const skirtShapes={
 pleats:'M202 388q58-11 116 0l27 99q-85 29-171 0Z',
 tier:'M201 388q58-13 118 0l12 41 20 59q-91 39-181 0l20-59Z',
 sport:'M202 387q58-11 116 0l22 82q-80 25-160 0Z',
 wrap:'M203 388q57-11 114 0l24 97q-60 29-161 4Z',
 denim:'M202 388q58-11 116 0l14 93q-72 24-144 0Z',
};
for(const [key,name,occasion,tone,style,texture] of skirts){
 const color=palette[tone],[hi,lo,ink,accent]=color,d=skirtShapes[style];
 let art=bounds(d,color,texture),adorn='';
 if(style==='pleats')adorn+=group(line('M216 398l-19 93m34-93-6 101m34-102v104m26-104 8 101m14-100 19 92',ink,3.5),.7)
  +group(line('M205 398l-15 89m36-83-9 90m32-91-4 99m33-99 6 98m17-97 16 92',accent,2.7),.8);
 if(style==='tier')adorn+=group(path('M187 419q71 20 146 0l14 31q-79 27-174 3Z',accent),.52)+group(path('M175 468q78 24 170-2l8 24q-89 39-187 5Z','#ead7ee'),.57)+line('M190 423q70 21 140 0m-150 42q78 28 160 0m-166 21q85 38 172 0',accent,3.5)+bow(287,400,accent,ink);
 if(style==='sport')adorn+=path('M185 453q75 14 150 0l5 17q-80 25-160 0Z',accent)+group(line('M214 407l-15 49m31-45-7 48m28-47-3 51m34-51 6 50m17-55 12 52',ink,2.8),.75)+line('M184 463q76 19 151 0',lo,2.2);
 if(style==='wrap')adorn+=path('M278 391q-38 67-95 93 84 29 156-3l-21-88Z',hi,ink,2.8)+group(line('M271 404q-34 59-87 83',accent,4),.92)+bow(293,395,accent,ink);
 if(style==='denim')adorn+=line('M257 396v94m7-88v85m-56-80q4 13 27 12m60 0q15-2 20-14',ink,2.8)+group(line('M194 474q67 18 132-1',accent,4),.84)+flower(307,450,'#ffb5cc',accent)+flower(295,461,accent,'#eeb17e',.78);
 art+=`<g clip-path="url(#cut)">${adorn}</g>`+path('M202 388q58-11 116 0l1 11q-60-8-118 0Z',hi,ink,2.9);
 if(style==='denim')art+=dot(258,392,4,accent);
 boutiqueBottoms.push(makePart('F',key,'saia',name,'Saias',occasion,[163,368,194,151],art));
}
