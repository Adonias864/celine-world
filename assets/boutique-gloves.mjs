// Hand-fitted boutique gloves. The base silhouettes follow each rig hand
// independently; details mirror around each palm, never around the canvas.
const hands={
 esquerdo:{box:[154,375,65,64],x:183,y:414,flip:1,
  full:'M170 392Q188 396 203 394L203 400Q211 410 211 416Q211 423 205 423Q201 423 197 417Q196 431 183 433Q160 434 160 416Q159 405 168 399Z',
  open:'M170 392Q187 396 203 393L203 400Q208 406 210 410Q205 415 197 410Q183 419 161 414Q162 405 168 399Z',
  cuff:'M170 390Q188 394 203 391L204 399Q186 402 168 398Z',
  tall:'M172 378Q185 380 201 378L203 394Q186 399 169 394Z',
  thumb:'M197 405Q196 412 197 417',
 },
 direito:{box:[306,373,65,62],x:340,y:411,flip:-1,
  full:'M315 389Q334 391 352 387L355 397Q363 408 362 418Q360 429 346 430Q333 430 327 420L325 415Q321 421 316 420Q310 417 312 407L317 395Z',
  open:'M315 390Q334 392 352 388L355 398Q360 403 361 409Q338 419 328 411Q322 415 311 410L317 396Z',
  cuff:'M314 387Q334 389 352 385L354 394Q334 399 316 395Z',
  tall:'M319 376Q335 378 350 376L352 389Q334 394 315 391Z',
  thumb:'M328 405Q325 411 325 415',
 }
};
const path=(d,f,s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(d,c,w)=>path(d,'none',c,w);
const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rect=(x,y,w,h,r,f,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.4"/>`;
const cheek=(c)=>dot(-7,5,1.5,c)+dot(7,5,1.5,c);
const motifs={
 floco:(c,s)=>line('M0-8V8M-7-4 7 4M-7 4 7-4M-3-6 0-3 3-6M-3 6 0 3 3 6',c,1.5)+dot(0,0,2,s),
 laco:(c,s)=>path('M0-2Q-12-10-10 0q-2 8 10 2 13 7 11-2 2-10-11-2z',c,s,1.5)+dot(0,0,2,s),
 botoes:(c,s)=>dot(-5,-3,3,c)+dot(3,2,2.7,c)+dot(-5,-3,1,s)+dot(3,2,.8,s),
 coracao:(c,s)=>path('M0 7C-18-4-7-11 0-3 8-11 17-3 0 7Z',c,s,1.5),
 flor:(c,s)=>path('M0-5Q4-11 6-5q7-2 5 4 5 5-2 6-1 7-7 4-6 4-8-2-7-1-4-6-2-7 6-6Z',c,s,1.3)+dot(0,0,3,s),
 faixa:(c,s)=>line('M-11 2 7-6M-8 7 11-2',s,4)+line('M-11 0 7-8M-8 5 11-4',c,2.4),
 montanha:(c,s)=>path('M-12 7-3-6 2-1 6-6 12 7Z',c,s,1.4)+line('M-6-2-3-3 0 0M3-2 6-3 8 0',s,1.2),
 brasa:(c,s)=>path('M-3 8C-13 2-5-5-1-7q-1 5 3 6 2-2 3-6 9 7 4 13-3 4-12 2Z',c,s,1.3)+path('M-1 5q-4-3 2-6 6 5 3 7Z',s),
 folhas:(c,s)=>path('M-8 4Q-12-4-5-5q8-1 5 4 3-9 11-8Q12 4 2 6Z',c,s,1.4)+line('M-6 2Q0 5 7-4M0 4l-1 4',s,1.3),
 lua:(c,s)=>path('M3-8A8 8 0 1 0 8 5Q-2 5 3-8Z',c,s,1.4)+dot(7,-5,1.3,c),
 astro:(c,s)=>path('M0-9 3-3 10-2 5 3 6 9 0 6-6 9-5 3-10-2-3-3Z',c,s,1.4),
 gato:(c,s)=>path('M-10 2-9-8-3-4H4L10-8l1 10Q10 9 0 9T-10 2Z',c,s,1.5)+dot(-4,1,1.5,s)+dot(4,1,1.5,s)+line('M-1 4h2',s,1.5),
 nuvem:(c,s)=>path('M-12 4Q-14-2-7-3q2-7 8-5 6 0 7 5 7 0 5 6-3 7-12 5-11 1-13-4Z',c,s,1.3)+cheek(s),
 onda:(c,s)=>line('M-12 2q5-8 12-2t12-2M-10 7q6-7 12-1t10-2',s,3.1)+line('M-12 .5q5-8 12-2t12-2M-10 5.5q6-7 12-1t10-2',c,1.8),
 patinha:(c,s)=>dot(-7,-2,2.7,c)+dot(-3,-6,2.6,c)+dot(3,-6,2.6,c)+dot(8,-2,2.7,c)+path('M0-1q4 0 7 5 1 5-4 4l-3-1-3 1q-5 0-4-4 3-5 7-5Z',c,s,1.1),
 xadrez:(c,s)=>rect(-9,-6,18,13,2,c,s)+line('M-9 0H9M-3-6V7M3-6V7',s,1.6),
 escudo:(c,s)=>path('M-8-6Q0-9 8-6L7 1Q5 6 0 9-5 6-7 1Z',c,s,1.5)+line('M-4 0 0 4 4-2',s,1.6),
 circuito:(c,s)=>line('M-12 3h6l3-7h11M-9 7H3l3-4h6',c,1.9)+dot(8,-4,2,c)+dot(12,3,2,c),
 diamante:(c,s)=>path('M-10-3-5-7H5l5 4L0 8Z',c,s,1.4)+line('M-9-3H9M-4-3 0 7 4-3',s,1.4),
 arco:(c,s)=>line('M-12 5a12 12 0 0 1 24 0M-8 5a8 8 0 0 1 16 0M-4 5a4 4 0 0 1 8 0',c,1.6)+dot(-12,6,2,s)+dot(12,6,2,s),
 listras:(c,s)=>line('M-12-4H12 M-9 1H9 M-5 6H5',c,2.5)+dot(0,6,1.4,s),
 grade:(c,s)=>line('M-7-6V6M0-7V7M7-6V6M-11-3H11M-11 3H11',c,1.5)+dot(0,0,2,s),
};
const feminine=[
 ['neve_rosa','Nuvem de neve','Inverno','fleece','floco','#cd91bd','#845575','#ffe6f4'],
 ['alpina','Alpina de ameixa','Inverno','mitten','montanha','#986caa','#5f406d','#efc1dc'],
 ['chale','Tricô de chalé','Inverno','knit','xadrez','#eaa586','#a66363','#ffe1b9'],
 ['aurora','Aurora de lã','Inverno','knit','arco','#9fbce7','#5e739e','#f1c4e1'],
 ['algodao','Mãos de algodão','Inverno','fleece','nuvem','#c8b9e2','#82729a','#fff0fa'],
 ['morangada','Malha morangada','Casual','mitten','coracao','#ec8e91','#985560','#ffe4ad'],
 ['gata','Gatinha de lã','Inverno','mitten','gato','#cfa6ae','#835d72','#fff0de'],
 ['hortela','Jardim de hortelã','Casual','knit','folhas','#91c9ad','#50816e','#e7ffd4'],
 ['brilho','Renda de cristais','Festa','gala','diamante','#efc7e4','#a56a9f','#fff6ed'],
 ['bailarina','Cetim bailarina','Festa','gala','laco','#e8a2bd','#a45c82','#ffe8da'],
 ['orquidea','Flor de orquídea','Festa','gala','flor','#bd87c0','#79517d','#ffdaec'],
 ['galaxia','Cetim da galáxia','Festa','gala','astro','#7c73ad','#4f497e','#f4d8a0'],
 ['dourada','Bracelete dourado','Festa','long','botoes','#c78b96','#935662','#ffe2a6'],
 ['marfim','Pérolas marfim','Festa','long','diamante','#eadac7','#998075','#fffaf2'],
 ['lua_rosa','Lua rosé','Festa','long','lua','#aa719b','#6e4b7a','#ffdfdc'],
 ['cornalina','Camurça cornalina','Casual','cuff','botoes','#c57c70','#875050','#ffe0b4'],
 ['patinhas','Patinhas de camurça','Casual','mitten','patinha','#cfa595','#87635d','#ffe8dc'],
 ['cafe','Café com espuma','Casual','knit','nuvem','#b78984','#785d65','#ffead1'],
 ['arte','Ateliê listrado','Casual','short','listras','#cc93b1','#8a5e79','#f9d5b4'],
 ['pessego','Punho pêssego','Casual','cuff','laco','#e59487','#a36563','#ffe4c2'],
 ['patins','Patins de lavanda','Esporte','sport','faixa','#a78bd1','#6c508d','#ecc9e8'],
 ['basquete','Quadra turquesa','Esporte','sport','grade','#75bdb4','#4c817e','#e2f3c9'],
 ['trilha','Trilha de primavera','Esporte','cut','montanha','#b4c77e','#6c854f','#fff2ba'],
 ['skate','Skate de pitaya','Esporte','cut','circuito','#d07aae','#82466f','#ffebaf'],
 ['surf','Surf de conchas','Esporte','sport','onda','#82bde0','#4b799e','#fff2c7'],
 ['neon','Sprint framboesa','Esporte','sport','brasa','#c66591','#85496e','#f9cb93'],
 ['pulso','Pulso floral','Casual','short','flor','#d3a2d6','#8b5997','#ffecba'],
 ['caramelo','Laço caramelo sem dedos','Casual','cut','laco','#d5a36f','#927052','#ffe7b6'],
 ['petala','Pétalas de veludo','Festa','gala','folhas','#9a779c','#604861','#f5c8cf'],
 ['constelacao','Constelação de cetim','Festa','long','circuito','#686d9d','#454a71','#e9c3ef']
];
const masculine=[
 ['lenha','Tricô da lareira','Inverno','knit','brasa','#c78260','#865144','#ffe1b0'],
 ['polar','Polar azul','Inverno','fleece','floco','#719eb7','#426481','#e5f5fb'],
 ['pinguim','Pinguim do gelo','Inverno','mitten','escudo','#555f83','#39435d','#def0e8'],
 ['acampamento','Costura de montanhista','Inverno','knit','montanha','#8da469','#566b4c','#e6e7b4'],
 ['floresta','Lã da floresta','Inverno','mitten','folhas','#6eaa93','#487362','#e3f1cf'],
 ['fogueira','Fogueira de lã','Inverno','fleece','brasa','#bf6b55','#81483f','#f7cf92'],
 ['vinho','Xadrez borgonha','Inverno','knit','xadrez','#a76a7c','#69455b','#f5dbca'],
 ['urso','Patinha do urso','Inverno','fleece','patinha','#af8970','#775e51','#f7dec0'],
 ['mare','Luva da maré','Casual','mitten','onda','#669bb6','#41647d','#d6eff0'],
 ['cafe','Botões de café','Casual','cuff','botoes','#a9876d','#6c5244','#e9cfab'],
 ['jeans','Jeans de oficina','Casual','short','grade','#728daa','#4e5b79','#d8e4ed'],
 ['farol','Farol do porto','Casual','cuff','listras','#416c7a','#304b59','#e5dfaa'],
 ['nave','Nave sem dedos','Casual','cut','astro','#797497','#53496e','#e9d2a3'],
 ['pinhao','Punho pinhão','Casual','cuff','folhas','#a68d60','#6c5b49','#ecdaaa'],
 ['diag','Luvas de piloto','Esporte','sport','faixa','#779d93','#456863','#e8f1b9'],
 ['corrida','Quadriculada de corrida','Esporte','sport','xadrez','#b96763','#7d494c','#ffe0a8'],
 ['ciclo','Ciclismo limão','Esporte','cut','circuito','#aab85e','#667844','#fff7c3'],
 ['oceano','Remo oceano','Esporte','sport','onda','#539aa9','#3b697b','#d2f4e9'],
 ['goleiro','Goleiro do bairro','Esporte','sport','escudo','#7caf7d','#4e785e','#eff3bc'],
 ['parque','Skate da praça','Esporte','cut','faixa','#8b8aa9','#555273','#e5cfc2'],
 ['rocha','Escalada de rocha','Esporte','cut','montanha','#a28671','#6e5b53','#f5e5bf'],
 ['turbina','Turbina turbo','Esporte','sport','brasa','#d1915b','#925b43','#fff0ae'],
 ['cerimonia','Cerimônia marfim','Festa','gala','botoes','#ede0cb','#9b8679','#fffdfa'],
 ['maestro','Maestro noturno','Festa','gala','laco','#575b7e','#383951','#e9d3e6'],
 ['duque','Duque de jade','Festa','gala','diamante','#608c80','#435e59','#e4e9b5'],
 ['saturno','Astrônomo de cetim','Festa','long','lua','#70678b','#4b4162','#f5dfb4'],
 ['brasao','Brasão da vila','Festa','long','escudo','#916d70','#674d59','#f4d7a3'],
 ['luar','Luar de veludo','Festa','gala','astro','#8075aa','#504b76','#dcd9f3'],
 ['barista','Enxoval do barista','Casual','short','nuvem','#b28b76','#795b54','#f4e0c3'],
 ['cobalto','Circuito cobalto','Esporte','cut','circuito','#5f87b7','#365a8a','#c9edf3']
];
function makeGlove(fit,cut,tag,c,s,a){
 const open=cut==='cut'||cut==='short';
 const long=cut==='long'||cut==='gala';
 let glove=path(open?fit.open:fit.full,c,s,3);
 if(!open)glove+=line(fit.thumb,s,1.65);
 if(long)glove+=path(fit.tall,c,s,2.7);
 const band=cut==='sport'?s:cut==='gala'?c:a;
 glove+=path(fit.cuff,band,s,cut==='fleece'?3.1:2);
 const cuffPos=cut==='fleece'?-18:long?-21:-17;
 let adorn='';
 if(cut==='knit'||cut==='fleece')adorn=cut==='knit'?line('M-13-3l3 6m3-5 3 6m3-5 3 6m3-5 3 6m3-5 3 6',s,1.45):line('M-13 0q2-4 5 0t6 0 6 0 6 0',c,2.4);
 if(cut==='gala'||cut==='long')adorn=line('M-12-2Q0 3 12-2',a,2)+dot(0,1,2.3,a);
 if(cut==='sport'||cut==='cut')adorn=rect(-8,-2,16,5,2,a,s)+line('M-5 .5H4',s,1.2);
 if(cut==='cuff'||cut==='short')adorn=dot(-8,0,2.1,s)+dot(6,0,1.4,s);
 const emblem=motifs[tag](a,s);
 return glove+`<g transform="translate(${fit.x} ${fit.y}) scale(${fit.flip} 1)">
  <g transform="translate(0 ${cuffPos})">${adorn}</g>
  <g transform="translate(0 ${open?-8:-2}) scale(${open ? .70 : .92})">${emblem}</g>
 </g>`;
}
export const boutiqueGloves=[['cb_',feminine],['mens1_cb_',masculine]].flatMap(([prefix,styles])=>
 styles.flatMap(([slug,name,occasion,cut,tag,body,ink,trim])=>Object.entries(hands).map(([side,fit])=>{
  const part='luva_'+side;
  const [x,y,w,h]=fit.box;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${fit.box.join(' ')}">${makeGlove(fit,cut,tag,body,ink,trim)}</svg>`;
  return {id:`${prefix}glove_${slug}_${part}`,part,name,category:'Luvas',collection:'Boutique',occasion,boutiqueOnly:true,geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)};
 }))
);
