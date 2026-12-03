// Modular parts and ready-to-customize looks. All coordinates match the world avatar.
export const masculineVariants=[];
const path=(d,fill='none',stroke='none',width=4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(cx,cy,r,fill)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const line=(d,stroke,width=4)=>path(d,'none',stroke,width);
const mirror=art=>`<g transform="translate(520 0) scale(-1 1)">${art}</g>`;
const id=(key,part)=>`mens1_${key}_${part}`;
function piece(key,part,name,category,box,art,extra={}){
  const [x,y,w,h]=box;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}">${art}</svg>`;
  masculineVariants.push({id:id(key,part),part,name,category,collection:'Ateliê Celine',geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),...extra});
}

const dark='#493036',cocoa='#956448',deep='#72472f',light='#c58e65';
const hairShape=d=>path(d,cocoa,dark,6);
const hairCatalog=[
 ['side','Risco lateral',hairShape('M136 210 Q123 194 124 148 Q128 92 168 66 Q223 29 287 48 Q366 42 388 105 Q404 139 387 204 L375 208 Q375 178 365 153 Q333 146 307 119 Q265 161 157 160 L149 209 Z')
  +path('M152 157 Q242 153 291 111 Q268 161 157 174 L148 205 Z',deep)
  +line('M140 135 Q162 93 212 74 Q250 59 281 66 M158 141 Q201 126 228 103 M317 67 Q346 76 364 101 M323 86 Q353 98 369 120',light,5)
  +line('M305 102 Q315 113 328 120','#d49e75',4)],
 ['curls','Cachos com degradê',path('M131 206 Q114 174 127 124 Q133 87 163 76 Q204 61 257 75 Q330 54 371 94 Q406 132 387 205 L375 207 L367 165 L153 169 L143 208 Z',deep,dark,6)
  +hairShape('M132 145 C113 134 117 111 134 102 C126 83 142 65 160 64 C159 44 181 33 200 41 C210 19 237 19 253 33 C270 16 300 22 310 42 C336 30 359 47 360 64 C385 63 398 86 389 103 C412 125 393 156 365 151 C352 168 326 171 308 155 C289 172 265 172 251 157 C233 177 202 175 187 158 C163 169 141 164 132 145 Z')
  +line('M149 103 q12-15 29-8 m6-28 q11-14 30-7 m16-17 q13-7 25 1 m24-4 q13 1 19 13 m30 3 q16 2 23 16 m12 19 q14 6 16 18 M166 128 q13 14 29 4 m69 1 q17 13 33 1',light,5)
  +line('M132 171l12 25m230-25-2 17','#aa7456',4)],
 ['surf','Franja ondulada',hairShape('M132 211 C114 188 119 154 124 138 Q111 118 125 99 Q110 90 115 76 Q133 88 158 75 Q174 50 212 49 Q235 35 281 48 Q317 51 339 71 Q359 86 378 79 Q397 75 401 59 Q410 81 394 101 Q409 154 385 208 L374 199 L368 158 Q349 164 327 141 Q306 121 286 128 Q267 140 239 154 Q201 176 158 160 L145 205 Z')
  +path('M157 155 Q210 173 261 139 Q231 183 152 174 L146 199 Z',deep)
  +line('M139 105 Q164 124 200 101 Q238 76 275 82 M168 128 Q207 136 240 111 Q275 89 304 110 M289 66 Q320 71 341 95 Q363 115 387 101 M322 119 Q343 140 366 136',light,5)],
 ['crop','Curtinho texturizado',hairShape('M132 207 Q116 177 124 129 Q127 96 149 84 L172 68 L178 77 L219 54 L224 64 L257 54 L277 61 L307 52 L315 66 L343 66 Q380 79 391 112 Q401 157 387 203 L376 207 L369 155 Q342 156 322 139 L317 151 L286 140 L279 153 L253 143 L246 154 L216 143 L206 155 Q178 161 153 148 L144 204 Z')
  +path('M128 155 Q136 164 150 159 L143 202 L133 200 Z M377 156 L392 149 L385 201 L377 202 Z',deep)
  +line('M154 105l31-17m9 20 35-25m5 27 35-26m9 28 29-26m6 25 21-16m13 21 21-9 M163 128q15 3 25-8m29 13q16-2 24-12m32 11q13 0 22-12',light,4.5)],
];
for(const [key,name,front] of hairCatalog){
  piece(key,'cabelo_frente',name,'Cabelo',[106,16,311,207],front,{tint:'hair'});
  piece(key,'cabelo_tras',name,'Cabelo',[106,16,311,207],'',{visible:false});
}

const seam='#354c58', cream='#fff2d9';
const top='M166 336 Q170 311 190 297 L219 282 L237 279 Q259 293 283 279 L301 282 L330 296 Q351 310 356 337 Q338 349 312 346 L312 397 Q260 410 207 397 L208 346 Q185 351 166 336 Z';
const trim='M168 332 Q187 343 205 342 M315 342 Q336 344 354 332 M210 392 Q260 401 309 392';
const collar='M225 285 Q238 305 260 308 Q283 305 295 285';
let varsity=path(top,'#64a6a0',seam,6)
 +path('M169 331 Q180 306 208 293 L218 312 L207 345 Q184 348 169 331Z','#d7e9d5',seam,3.5)
 +path('M351 331 Q340 307 312 293 L302 312 L313 345 Q335 348 351 331Z','#d7e9d5',seam,3.5)
 +line(collar,cream,6)+line('M260 308V402',seam,4)+line('M215 366l14-9m76 9-14-9',cream,5)+line(trim,'#b8dcd0',4);
for(const y of [322,341,360,379,394])varsity+=dot(267,y,2.5,cream);
varsity+=path('M277 321h19v15l-9 7-10-7Z','#f3d28c',seam,2.5)+path('m280 334 5-7 3 4 2-2 4 5Z','#50756c');
piece('varsity','camisa','Jaqueta clube da trilha','Camisas',[155,269,211,147],varsity);
const surfShirt=path(top,'#f4e3b9','#7d5747',6)+line(collar,'#a86652',5)+line(trim,'#dab38e',4)
 +dot(260,346,19,'#edab65')+path('M236 346q14-13 26-1t23-1v16q-9 9-25 9-17 0-24-10Z','#77b1b7')+line('M237 351q13-10 24 0 12 9 22-1','#f6f0d9',3.4);
piece('surftee','camisa','Camiseta pôr do sol','Camisas',[155,269,211,147],surfShirt);
const hoodie=path(top,'#d6a35b','#5e4b55',6)
 +path('M220 286 Q236 273 248 280 L261 289 280 278 Q294 274 302 286 Q292 309 260 323 Q230 312 220 286 Z','#efbf72','#655052',4)
 +path('M227 285 Q258 295 294 284 Q288 308 260 316 Q233 307 227 285 Z','#9d6553','#655052',3)
 +path('M231 356 Q260 351 289 356 L298 382 Q260 393 222 382 Z','#efbe75','#916350',3.5)
 +line('M245 314l-5 30m38-30 4 30',cream,4)+dot(240,344,3,cream)+dot(282,344,3,cream)+line(trim,'#f7ce86',5);
piece('hood','camisa','Moletom mostarda','Camisas',[155,269,211,147],hoodie);

for(const [key,name,color,outline,cuff] of [
 ['varsity','Jaqueta clube da trilha','#d7e9d5',seam,'#71aca4'],
 ['hood','Moletom mostarda','#d6a35b','#5e4b55','#f7ce86'],
]){
 const left=path('M177 331 Q188 317 204 321 Q213 325 213 338 L209 394 Q187 403 164 392 L167 369 Z',color,outline,5)
  +path('M165 382 Q187 391 210 382 L209 394 Q185 405 163 394 Z',cuff,outline,4);
 piece(key,'manga_esquerda',name,'Camisas',[149,309,72,98],left);
 piece(key,'manga_direita',name,'Camisas',[298,305,73,100],`<g transform="translate(0 -5)">${mirror(left)}</g>`);
}
for(const [key,name,color,outline,detail,short] of [
 ['reef','Bermuda oceano','#64a8ad','#3c6271','#aee0d7',true],
 ['chino','Calça índigo','#57749d','#384b65','#9bb7d3',false],
 ['skate','Jogger grafite','#6b637b','#3e3b54','#ad9cbe',false],
]){
 const waist=path('M203 388 Q260 379 317 388 L322 427 Q260 441 198 427 Z',color,outline,5)
  +line('M204 397 Q260 389 316 397',detail,4)
  +line('M259 395v37 M213 399l14 12m80-12-14 12',outline,3)+dot(260,390,3.2,detail);
 const leg=short?path('M205 420 L261 422 L256 487 Q233 497 199 486 Z',color,outline,5)
   +line('M202 478 Q230 487 254 479',detail,4)+line('M210 440l-3 29',detail,3)
  :path('M205 419 L261 421 L257 536 Q233 545 204 536 L198 479 Z',color,outline,5)
   +line('M208 438 L204 479 209 515 M206 527 Q231 537 255 527',detail,3.8)
   +(key==='skate'?path('M208 457 L238 456 L238 481 Q224 489 209 482 Z','#837791',outline,3):'');
 piece(key,'calca_cintura',name,'Calças',[190,377,140,65],waist);
 piece(key,'calca_perna_esquerda',name,'Calças',[191,416,74,130],leg);
 piece(key,'calca_perna_direita',name,'Calças',[255,416,74,130],mirror(leg));
}

const shoeInk='#403d50';
const soles=path('M7 69 Q43 79 80 67 L79 79 Q47 89 10 80 Z',cream,shoeInk,4);
const hike=path('M8 55 Q13 48 33 46 L35 21 Q47 15 71 21 L74 47 Q84 58 82 74 Q48 87 9 78 Q3 68 8 55 Z','#9c7559',shoeInk,5)
 +path('M35 21 Q53 16 71 21 L72 30 Q56 34 34 30 Z','#d3ab7d',shoeInk,3)+line('M40 36l20 3m-22 5 22 4m-42 9q7-6 15-5','#f5dfb3',4)+soles
 +line('M18 79v5m15-3v5m18-4v4m17-6v4',shoeInk,3);
const slip=path('M8 56 Q17 47 34 47 Q40 35 56 35 Q73 34 79 48 L82 70 Q59 85 11 78 Q5 72 8 56Z','#5a9dad',shoeInk,5)
 +path('M34 48 Q55 39 69 45 L71 51 Q52 52 42 59Z','#a7d9cf',shoeInk,3)+line('M13 60q10-5 21-3','#b8e1dd',3)+soles;
const high=path('M7 56 Q16 50 34 47 L35 16 Q51 12 72 17 L72 45 Q84 55 81 75 Q45 88 8 79 Q3 67 7 56Z','#c7776f',shoeInk,5)
 +path('M12 52 Q27 48 39 54 L41 68 Q24 76 7 69 Q6 59 12 52Z','#f8e4ce',shoeInk,3)
 +line('M41 31l18 2m-20 6 22 2m-23 5 23 1','#fff2d9',3.6)+dot(62,25,4,'#f6d17c')+soles;
for(const [key,name,art] of [['trail','Botinhas trilha',hike],['wave','Tênis slip-on oceano',slip],['high','Tênis de cano alto terracota',high]]){
 for(const [side,x] of [['esquerdo',183],['direito',261]]){
  const shoe=side==='direito'?'<g transform="translate(86 0) scale(-1 1)">'+art+'</g>':art;
  piece(key,'sapato_'+side,name,'Sapatos',[x,501,86,90],`<g transform="translate(${x} 501)">${shoe}</g>`);
 }
}

const makeLook=(key,label,hair,dye,skin,eyes,top,pants,shoe)=>{
 const wardrobe={camisa:top};
 for(const k of ['cabelo_frente','cabelo_tras'])wardrobe[k]=id(hair,k);
 const part=(key,k)=>key.startsWith('atelier2_')?`${key}_${k}`:id(key,k);
 for(const k of ['calca_cintura','calca_perna_esquerda','calca_perna_direita'])wardrobe[k]=part(pants,k);
 for(const k of ['sapato_esquerdo','sapato_direito'])wardrobe[k]=part(shoe,k);
 return {key,label,look:{model:'modular-v2',customV1:true,sex:'M',hair:'Longo',skin,hairColor:dye,eyeStyle:eyes,wardrobe}};
};
export const masculineLooks=[
 makeLook('trilha','Explorador','curls','#302637','#8f563e','Redondos',id('varsity','camisa'),'atelier2_cargo_caramelo','trail'),
 makeLook('ondas','Surfista','surf','#d99a42','#e7ad83','Ovais',id('surftee','camisa'),'reef','wave'),
 makeLook('classico','Clássico','side','#76503f','#f4c49e','Amendoados','atelier2_polo_azul_camisa','chino','atelier2_oxford_canela'),
 makeLook('skate','Skatista','crop','#302637','#c9825f','Pequenos',id('hood','camisa'),'skate','high'),
];
