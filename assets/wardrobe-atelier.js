// Original atelier artwork, drawn in the same coordinate space as the modular avatar.
export const atelierVariants=[];
const ink='#47343f';
const path=(d,fill='none',stroke=ink,width=5)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const dot=(x,y,r,fill,stroke='none',width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
const line=(d,color,width=4)=>path(d,'none',color,width);
function piece(slug,part,name,category,box,art,extras={}){
 const [x,y,w,h]=box;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+box.join(' ')+'">'+art+'</svg>';
 atelierVariants.push({id:'atelier2_'+slug+'_'+part,part,name,category,collection:'Ateliê Celine',geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),...extras});
}

const gloss='#bb8665', brown='#94624a', shade='#694636', edge='#412c28';
const braid=(d)=>line(d,edge,33)+line(d,brown,24)+line(d,gloss,5);
const hairFront=(d)=>path(d,brown,edge,7);
const pigtails=braid('M140 147 Q106 201 121 222 Q136 241 117 263 Q98 282 108 319')+braid('M380 147 Q415 200 399 224 Q383 240 405 264 Q423 286 412 319')+
 line('M109 226 L129 231 M111 266 L130 272 M404 225 L391 232 M408 266 L393 272',edge,4)+line('M98 306 L117 313 M404 313 L423 306','#ea93ad',8);
const parted=hairFront('M133 213 C106 181 113 128 136 96 Q180 39 258 59 C320 42 380 78 393 129 Q407 178 383 211 Q371 202 365 163 C320 161 282 129 260 96 C234 128 197 154 153 171 L145 206 Z')+
 line('M144 148 Q181 84 239 80 M277 81 Q341 91 374 144 M160 152 Q198 131 213 109 M309 105 Q332 130 356 139',gloss,5);
const buns=dot(152,61,44,shade,edge,7)+dot(368,61,44,shade,edge,7)+line('M128 50 Q143 30 163 38 M347 44 Q368 30 386 46',gloss,6);
const sideBuns=hairFront('M137 205 C110 175 119 114 150 88 C175 67 211 56 257 60 Q323 54 362 85 C395 111 405 168 383 211 Q370 191 360 168 C309 174 261 138 249 109 C224 148 190 168 154 171 L146 202 Z')+line('M149 132 Q185 77 231 80 M264 80 Q305 77 350 115 M175 144 Q208 121 218 105',gloss,5);
const spiky=hairFront('M134 198 C116 182 112 151 126 125 L116 91 L153 103 L154 58 L188 81 L217 36 L241 67 L282 27 L296 67 L339 43 L343 82 L388 72 L379 108 C405 129 407 172 382 205 L367 196 L362 166 Q323 174 296 132 Q261 165 227 143 Q196 169 156 165 L146 195 Z')+
 line('M151 132 L168 115 L169 90 M194 121 L222 88 L220 70 M260 114 L287 82 M320 109 L342 91 M352 133 Q371 130 380 140',gloss,5);
const waves=path('M132 108 C112 155 124 184 110 220 Q95 247 114 277 C132 303 97 324 115 356 Q132 383 166 366 Q186 385 211 362 L313 365 Q341 389 360 366 Q394 384 415 357 C437 330 406 309 426 281 Q443 257 424 224 C406 186 421 156 392 106 Z',shade,edge,7)+line('M135 236 Q120 253 138 277 Q153 303 133 329 M384 225 Q407 246 389 274 Q370 296 392 323',gloss,6);
for(const [slug,name,front,back] of [
 ['trancas','Duas tranças',parted,pigtails],['coques','Coques duplos',sideBuns,buns],
 ['espetado','Curtinho espetado',spiky,''],['ondas','Longo ondulado',parted,waves],
]){
 piece(slug,'cabelo_frente',name,'Cabelo',[99,9,322,287],front,{tint:'hair'});
 piece(slug,'cabelo_tras',name,'Cabelo',[82,9,356,382],back,{tint:'hair',visible:!!back});
}

const dressBox=[157,262,206,257];
let garden=path('M164 339 Q163 316 183 300 Q202 283 220 281 L219 284 Q222 302 233 313 Q244 326 260 328 Q276 326 287 313 Q298 302 301 284 L305 282 Q327 284 343 301 Q356 316 357 340 Q337 356 309 350 L304 373 Q310 407 346 488 Q307 521 260 506 Q210 520 174 490 Q205 413 216 373 L211 351 Q183 358 164 339 Z','#da89b2','#71445e',6)
 +line('M219 291 Q224 310 237 321 Q248 331 260 332 Q274 331 285 321 Q296 310 301 291','#fff0e4',4)
 +line('M223 317 Q227 329 236 328 Q238 341 250 339 Q258 350 266 339 Q278 343 282 328 Q292 329 297 316','#ffe0e9',3.8)
 +dot(260,347,2.6,'#fff3cb')
 +path('M211 369 Q258 378 306 369 L311 384 Q261 398 207 383 Z','#f8d5a6','#71445e',4)
 +line('M172 335 Q188 346 208 343 M312 342 Q335 347 351 335 M183 480 Q221 503 260 492 Q303 504 337 478','#ffd9e9',5)
 +line('M224 400 L210 461 M295 400 L311 465','#efb1cf',5);
for(const [x,y] of [[222,430],[261,453],[298,433],[204,472],[319,472]]){
 garden+=dot(x-4,y,4,'#fff1c2')+dot(x+4,y,4,'#fff1c2')+dot(x,y-4,4,'#fff1c2')+dot(x,y+4,4,'#fff1c2')+dot(x,y,3,'#f19c72');
}
piece('jardim','vestido','Vestido jardim','Vestidos',dressBox,garden);
const sky=path('M166 338 Q173 303 204 289 L225 282 L224 304 Q223 321 236 322 L284 322 Q297 321 296 304 L295 282 Q322 284 341 298 Q355 313 357 339 Q336 351 309 348 L300 373 Q311 411 344 481 Q318 509 294 496 Q279 511 260 498 Q241 512 225 496 Q197 509 177 481 Q209 406 219 373 L213 348 Q186 351 166 338 Z','#80b7e6','#415b8d',6)
 +line('M219 293 L218 305 Q217 327 235 328 L285 328 Q303 327 302 305 L301 293','#e9f5ff',4)
 +path('M260 344 Q249 337 254 333 Q257 331 260 335 Q263 331 266 333 Q271 337 260 344 Z','#f8d9ef','#796394',2)
 +path('M218 365 Q261 376 303 365 L309 383 Q261 396 213 382 Z','#be9ee4','#574778',4)+line('M172 333 Q190 342 208 342 M313 341 Q335 343 352 333 M189 465 Q244 485 260 472 Q293 487 331 465 M224 420 Q260 433 296 420','#bdddff',5)+path('M260 372 L268 365 Q283 353 289 366 Q285 377 268 380 L286 395 L274 399 L260 385 L246 399 L233 395 L251 381 Q233 376 231 366 Q237 353 252 365 Z','#f5d0ed','#70568c',4);
piece('ceu','vestido','Vestido céu com laço','Vestidos',dressBox,sky);
const skirtBox=[166,366,188,148];
const pleats=path('M207 379 Q260 371 313 379 Q325 423 344 475 Q303 494 260 488 Q213 495 177 476 Q195 427 207 379 Z','#aa96e0','#564477',6)+path('M207 379 Q260 371 313 379 L317 393 Q261 405 203 393 Z','#dacafa','#564477',4)+line('M220 400 L210 473 M239 399 L235 479 M282 398 L285 478 M301 399 L313 471','#7662a4',4);
piece('pregas','saia','Saia lilás pregueada','Saias',skirtBox,pleats);
const jean=path('M205 380 Q261 371 315 380 L331 463 Q262 483 190 463 Z','#77a6d4','#3f5577',6)+line('M201 393 Q261 406 320 392 M260 394 L260 471 M195 453 Q261 470 326 453','#bdd5ec',4)+path('M211 400 Q228 413 241 403 L239 424 Q221 431 211 423 Z','#99bce0','#526b90',4)+dot(260,386,4,'#f7d290');
piece('jeans','saia','Saia jeans com bolso','Saias',skirtBox,jean);

const sandal=path('M12 50 Q8 59 9 68 Q13 77 32 79 L71 76 Q81 73 81 64 L77 55 Q57 50 43 53 Q24 45 12 50 Z','#9bd9c8','#43685f',5)+path('M12 48 Q19 35 36 38 L67 41 Q78 47 76 60 Q38 75 10 63 Q7 55 12 48 Z','#ffd2aa','#764d43',5)+line('M25 47 Q40 48 54 61 M55 61 Q61 49 70 49','#5c9d92',9)+dot(54,59,5,'#ffe4a0','#43685f',2);
const mary=path('M8 54 Q10 44 23 43 Q36 31 54 32 Q70 32 77 51 L81 66 Q83 78 68 79 L20 79 Q4 77 8 54 Z','#d46f88','#623b50',5)+path('M33 45 Q44 34 62 37 L70 46 Q54 53 43 55 Z','#ffd7b5','#623b50',4)+line('M40 52 L67 42','#9b4a64',8)+dot(57,46,5,'#ffe09b','#623b50',2)+line('M9 66 Q46 74 80 65','#f4bdd0',5);
const sport=path('M8 52 Q16 43 31 42 L43 25 Q60 21 72 33 L78 51 Q85 64 79 75 Q45 84 9 77 Q3 66 8 52 Z','#79bfe3','#3c5472',5)+path('M8 64 Q43 73 80 63 L79 75 Q45 83 9 76 Z','#fff7e4','#3c5472',4)+line('M35 39 L52 45 M40 32 L58 39 M19 57 Q28 49 38 50','#e4f7ff',5);
const shoes=[['chinelo','Chinelos menta',sandal],['boneca','Sapatos boneca',mary],['tenis','Tênis esportivos',sport]];
const gloveColors=[
 ['inverno','Luvas de inverno','#b696dc','#60497e','#e3cef9'],
 ['sem_dedos','Luvas sem dedos','#655a78','#3e354e','#dbc4e4'],
 ['esporte','Luvas esportivas','#78baca','#3f6473','#cdeaf1'],
];
// The contours follow the actual left/right sprites, including the mirrored thumbs.
const hands={
 esquerdo:{
  box:[155,386,63,53],
  mitten:'M170 392 Q188 396 203 394 L203 400 Q211 410 211 416 Q211 423 205 423 Q201 423 197 417 Q196 431 183 433 Q160 434 160 416 Q159 405 168 399 Z',
  open:'M169 394 Q187 396 203 394 L203 400 Q207 405 208 411 Q200 418 195 412 Q183 422 160 412 Q161 405 168 399 Z',
  cuff:'M170 390 Q187 394 203 391 L204 398 Q186 402 168 398 Z',
  detail:'M164 415 Q176 424 187 421 M203 405 L207 411',
 },
 direito:{
  box:[307,382,63,53],
  mitten:'M315 389 Q334 391 352 387 L355 397 Q363 408 362 418 Q360 429 346 430 Q333 430 327 420 L325 415 Q321 421 316 420 Q310 417 312 407 L317 395 Z',
  open:'M315 390 Q334 392 352 388 L355 398 Q360 403 361 409 Q338 419 328 411 Q322 415 311 410 L317 396 Z',
  cuff:'M314 387 Q334 389 352 385 L354 394 Q334 399 316 395 Z',
  detail:'M358 413 Q347 422 336 418 M316 403 L314 409',
 },
};
for(const [side,x] of [['esquerdo',183],['direito',261]]){
 const right=side==='direito';
 for(const [slug,name,art] of shoes){
  piece(slug,'sapato_'+side,name,'Sapatos',[x,505,86,84],'<g transform="translate('+x+' 505)">'+(right?'<g transform="translate(86 0) scale(-1 1)">'+art+'</g>':art)+'</g>');
 }
 const hand=hands[side];
 for(const [slug,name,color,stroke,accent] of gloveColors){
  const open=slug==='sem_dedos';
  const art=path(open?hand.open:hand.mitten,color,stroke,3.5)+path(hand.cuff,accent,stroke,3)+
    (open?'':line(hand.detail,accent,slug==='esporte'?3.6:2.5));
  piece(slug,'luva_'+side,name,'Luvas',hand.box,art);
 }
}

// Coleção Passeio: separate moving sleeve layers use the arm pivots in the renderer.
const topBox=[151,267,218,157];
const hoodie=path('M163 332 Q167 305 186 295 L217 283 Q229 267 242 278 Q259 296 280 278 Q292 266 305 283 L335 294 Q355 303 358 331 L344 345 L314 341 L313 399 Q261 415 208 400 L206 341 L179 344 Z','#e9a295','#724957',6)
 +path('M221 286 Q240 292 260 309 Q279 290 302 285 L293 310 Q279 324 259 320 Q239 324 227 307 Z','#f5beac','#724957',4)
 +path('M232 357 L286 357 L297 385 Q258 392 222 385 Z','#f1b3a3','#a6676c',3.5)
 +line('M244 319 L239 345 M277 320 L280 343 M213 393 Q261 403 309 393','#ffe0cd',4)
 +dot(239,345,3,'#fff1d4')+dot(280,343,3,'#fff1d4');
piece('moletom_goiaba','camisa','Moletom goiaba','Camisas',topBox,hoodie);
const cardigan=path('M163 332 Q167 307 186 293 L215 281 L229 284 Q250 312 260 316 Q271 313 291 284 L303 281 L333 295 Q353 307 358 332 L347 345 L314 341 L314 398 Q260 413 207 398 L207 341 L177 347 Z','#a797d9','#584776',6)
 +path('M219 286 L233 283 Q246 311 260 316 Q273 312 287 283 L301 286 L283 335 L237 335 Z','#fff1dd','#655582',4)
 +line('M260 321 L260 405 M211 390 Q238 399 259 396 Q287 399 309 390','#ddcff2',5)
 +path('M216 352 L242 355 L242 373 Q228 380 217 370 Z','#b8a8e8','#766399',3)
 +path('M277 355 L304 351 L303 371 Q290 381 277 373 Z','#b8a8e8','#766399',3)
 +dot(267,345,3.5,'#fff2cf')+dot(267,365,3.5,'#fff2cf')+dot(267,385,3.5,'#fff2cf');
piece('cardiga_lavanda','camisa','Cardigã lavanda','Camisas',topBox,cardigan);
const polo=path('M165 337 Q171 311 187 299 L218 283 L236 279 Q260 292 284 278 L301 283 L333 296 Q350 311 357 337 Q339 350 310 346 L310 398 Q260 412 209 399 L210 346 Q183 353 165 337 Z','#597eac','#374b6d',6)
 +path('M229 280 Q259 292 291 280 L289 304 L273 312 L261 303 L248 313 L230 306 Z','#e8f0ee','#374b6d',4)
 +path('M254 301 L267 306 L267 329 L253 328 Z','#a2b8d0','#374b6d',3)
 +dot(260,316,2.4,'#fff3d8')
 +line('M171 332 Q187 341 205 341 M314 340 Q335 342 350 332 M212 390 Q262 403 307 390','#a8c5df',4);
piece('polo_azul','camisa','Polo azul com gola','Camisas',topBox,polo);

const sleeves={
 esquerda:{box:[149,315,72,90],d:'M176 333 Q185 314 204 320 Q213 324 214 336 L209 391 Q189 401 164 392 L166 377 Z',cuff:'M164 385 Q184 394 209 383 L209 394 Q185 403 163 394 Z'},
 direita:{box:[296,309,74,90],d:'M306 327 Q316 308 334 319 Q342 324 345 336 L357 385 Q339 395 312 386 L307 360 Z',cuff:'M310 380 Q334 389 355 378 L358 388 Q339 399 311 390 Z'},
};
for(const [slug,name,color,edge,trim] of [
 ['moletom_goiaba','Moletom goiaba','#e9a295','#724957','#fbc9b9'],
 ['cardiga_lavanda','Cardigã lavanda','#a797d9','#584776','#c7b8ee'],
]){
 for(const [side,fit] of Object.entries(sleeves)){
  piece(slug,'manga_'+side,name,'Camisas',fit.box,path(fit.d,color,edge,5)+path(fit.cuff,trim,edge,4));
 }
}

let berryDress=path('M163 336 Q163 306 184 295 L219 281 Q224 304 236 312 Q248 319 260 319 Q278 317 289 306 L300 282 L331 296 Q354 308 358 337 Q338 353 309 346 L303 375 Q310 412 347 482 Q315 512 260 504 Q206 514 172 482 Q208 410 216 375 L210 346 Q184 356 163 336 Z','#df819d','#784353',6)
 +line('M223 290 Q230 316 260 324 Q286 320 296 291 M169 332 Q186 347 205 341 M314 340 Q337 347 352 332','#ffd8e0',4)
 +path('M213 369 Q258 378 305 369 L310 382 Q259 396 209 382 Z','#fae3ba','#965469',4)
 +line('M181 477 Q210 495 260 490 Q312 497 338 476','#f5afc5',5);
for(const [x,y] of [[216,434],[260,455],[303,431],[235,475],[293,472]]){
 berryDress+=path('M'+(x-6)+' '+(y-4)+' Q'+x+' '+(y-8)+' '+(x+6)+' '+(y-4)+' Q'+(x+5)+' '+(y+4)+' '+x+' '+(y+7)+' Q'+(x-5)+' '+(y+3)+' '+(x-6)+' '+(y-4)+' Z','#ffc0bd','#ad536b',1.8)
 +line('M'+(x-4)+' '+(y-6)+' L'+x+' '+(y-4)+' L'+(x+4)+' '+(y-7),'#6f997e',2.5);
}
piece('vestido_morango','vestido','Vestido moranguinho','Vestidos',dressBox,berryDress);
const denimDress=path('M167 335 Q171 307 192 295 L218 282 L235 281 Q245 305 260 307 Q275 304 285 281 L302 282 L328 292 Q352 308 355 335 Q332 351 309 347 L304 375 Q310 418 337 486 Q273 506 183 486 Q210 425 216 375 L211 347 Q185 352 167 335 Z','#f4d7b4','#53516b',6)
 +path('M215 286 L236 285 L239 324 Q258 327 281 324 L284 285 L304 286 L306 367 Q312 421 337 485 Q262 506 183 485 Q206 428 214 366 Z','#6d8db9','#414f73',5)
 +path('M237 339 Q259 343 282 338 L281 363 Q260 378 238 362 Z','#94b0d0','#4d6285',4)
 +line('M218 373 Q260 382 302 373 M191 475 Q258 490 329 475 M259 382 L259 487','#c5d4e5',4)
 +dot(229,322,4,'#ffdf9d','#596884',2)+dot(291,322,4,'#ffdf9d','#596884',2);
piece('jardineira_jeans','vestido','Vestido jardineira jeans','Vestidos',dressBox,denimDress);
const plaid=path('M206 381 Q258 372 314 381 Q324 422 344 471 Q305 494 260 488 Q215 495 176 471 Q196 421 206 381 Z','#90b7a5','#455e60',5)
 +line('M183 454 Q217 467 260 461 Q306 468 337 454 M191 435 Q216 445 260 441 Q306 448 330 434 M200 415 Q258 429 319 414','#dce3bc',5)
 +line('M222 387 L202 476 M244 384 L235 483 M278 384 L286 483 M301 387 L319 477','#5e8477',4)
 +path('M206 381 Q260 371 314 381 L317 395 Q259 405 203 395 Z','#b6ceae','#455e60',4)+dot(260,388,4,'#f6dfaa');
piece('saia_xadrez','saia','Saia xadrez sálvia','Saias',skirtBox,plaid);

for(const [slug,name,color,shade,trim,pockets] of [
 ['cargo_caramelo','Calça cargo caramelo','#c4986f','#645363','#ead0a8',true],
 ['jogger_lilas','Jogger lilás','#9a86c9','#564873','#d8cbf2',false],
]){
 piece(slug,'calca_cintura',name,'Calças',[190,378,140,59],path('M204 387 Q260 380 315 387 L318 430 Q260 438 202 430 Z',color,shade,5)+line('M207 400 Q260 394 313 400',trim,4)+dot(261,389,3.8,trim,shade,2));
 const left=path(pockets?'M207 422 L260 423 L258 515 Q233 527 205 515 L199 471 Z':'M204 422 L260 424 Q259 478 250 514 Q228 525 209 512 L200 464 Z',color,shade,5)
 +line('M208 506 Q231 513 254 505',trim,4)
 +(pockets?path('M208 445 L238 445 L239 473 L212 477 Z',trim,shade,3)+line('M208 452 L238 452',shade,2.5):line('M208 435 Q219 442 223 457',trim,4));
 piece(slug,'calca_perna_esquerda',name,'Calças',[190,420,72,112],left);
 piece(slug,'calca_perna_direita',name,'Calças',[258,420,72,112],'<g transform="translate(520 0) scale(-1 1)">'+left+'</g>');
}

const wellies=path('M33 10 Q52 6 70 11 L68 67 Q81 87 80 99 Q80 113 67 114 L21 114 Q4 114 5 101 Q5 90 17 84 L29 78 Z','#e5b75f','#69523f',5)
 +path('M6 103 Q39 111 80 100 L78 111 Q43 119 8 112 Z','#f6dfaa','#69523f',4)
 +line('M35 17 Q49 13 68 17 M37 26 L34 66 M17 96 Q22 91 29 91','#ffdf89',5)
 +path('M46 40 L49 48 L57 49 L51 54 L53 62 L46 58 L39 62 L41 54 L35 49 L43 48 Z','#fff1ba','#aa773b',2.5);
const oxfords=path('M7 54 Q11 46 24 43 L37 36 Q52 26 65 33 Q73 34 78 49 L81 64 Q86 80 67 82 L20 82 Q3 80 7 54 Z','#a67961','#5b4448',5)
 +path('M6 66 Q35 78 81 66 L79 78 Q42 87 8 79 Z','#e4c2a0','#5b4448',4)
 +path('M11 55 Q27 44 40 48 Q51 54 47 65 Q27 72 10 63 Z','#d39976','#6f514e',3)
 +line('M42 43 L57 47 M46 37 L61 42','#f4d7b5',3.5)+dot(22,56,1.9,'#895d54')+dot(29,54,1.9,'#895d54')+dot(35,55,1.9,'#895d54');
const sandalFlower=path('M9 55 Q10 44 25 41 L43 38 Q60 36 72 43 Q83 49 79 65 Q76 79 57 82 L20 81 Q7 79 9 55 Z','#ffd0aa','#79594f',4)
 +path('M9 64 Q37 74 80 64 L78 77 Q48 87 13 79 Z','#b6a7db','#5e5078',4)
 +line('M14 49 Q28 54 37 64 M29 43 Q46 49 52 62 M50 39 Q57 40 70 47','#a386ca',7)
 +dot(29,53,4,'#ffe2ee','#815e9b',1.5)+dot(35,51,4,'#ffe2ee','#815e9b',1.5)+dot(32,57,4,'#ffe2ee','#815e9b',1.5)+dot(32,53,2.6,'#f8ce74');
const canvasHigh=path('M7 58 Q14 47 32 46 L35 15 Q51 10 72 15 L73 48 L81 59 Q86 70 78 80 Q40 89 10 82 Q2 71 7 58 Z','#708ab8','#3f506d',5)
 +path('M7 63 Q20 57 31 63 Q37 67 37 73 Q16 79 6 73 Z','#f5f0e5','#3f506d',4)
 +path('M7 73 Q39 81 81 68 L79 80 Q42 91 9 82 Z','#fff6df','#3f506d',4)
 +line('M36 49 L62 49 M38 41 L62 41 M39 32 L63 33','#f8ebd6',4)
 +dot(63,22,4,'#f1d5b5','#3f506d',2);
for(const [slug,name,y,h,art] of [
 ['galocha_mel','Galochas cor de mel',473,120,wellies],
 ['oxford_canela','Oxfords canela',503,89,oxfords],
 ['sandalia_flor','Sandálias com flor',503,89,sandalFlower],
 ['tenis_cano_azul','Tênis azul de cano alto',503,89,canvasHigh],
]){
 for(const [side,x] of [['esquerdo',183],['direito',261]]){
  const mirror=side==='direito';
  piece(slug,'sapato_'+side,name,'Sapatos',[x,y,86,h],'<g transform="translate('+x+' '+y+')">'+(mirror?'<g transform="translate(86 0) scale(-1 1)">'+art+'</g>':art)+'</g>');
 }
}

// Gown drawn as one complete modular garment: puff sleeves, lined bodice and tulle.
const princessBox=[119,272,282,297];
const royalInk='#634677';
const royalDefs='<defs>'
 +'<linearGradient id="bodice" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#efd1fa"/><stop offset="1" stop-color="#bc90df"/></linearGradient>'
 +'<linearGradient id="tulle" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#eed8fc"/><stop offset=".62" stop-color="#c3a2ee"/><stop offset="1" stop-color="#976fcb"/></linearGradient>'
 +'<linearGradient id="swag" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fde6f6"/><stop offset="1" stop-color="#dfadf0"/></linearGradient>'
 +'</defs>';
let princess=royalDefs
 +path('M211 365 Q260 375 309 365 C323 425 363 469 393 532 Q372 556 343 547 Q319 569 291 554 Q261 575 231 554 Q204 569 178 548 Q149 557 127 533 C157 475 194 426 211 365 Z','#a67bd3',royalInk,6)
 +path('M215 362 Q260 376 305 362 C321 421 355 468 387 521 Q367 543 342 534 Q317 554 290 543 Q260 561 231 543 Q204 555 179 534 Q151 544 133 521 C161 467 195 418 215 362 Z','url(#tulle)',royalInk,5.5)
 +line('M227 394 Q220 472 191 528 M248 413 Q247 492 234 537 M271 414 Q274 491 284 537 M292 394 Q301 470 329 527','#f6ddff',4)
 +line('M137 519 Q153 535 178 529 Q203 547 230 536 Q260 552 290 536 Q319 547 342 529 Q371 535 383 519','#ffe5f7',4.2)
 +path('M215 364 Q260 386 305 364 Q319 407 351 451 Q327 475 301 463 Q276 455 260 424 Q243 454 218 465 Q192 477 167 451 Q201 407 215 364 Z','url(#swag)',royalInk,5)
 +line('M212 392 Q201 426 177 448 Q199 468 222 456 Q248 440 259 417 Q273 441 299 454 Q321 467 342 449 Q318 427 307 391','#fff0f8',4)
 +path('M162 337 Q162 313 179 300 Q198 284 219 284 Q227 307 237 314 Q258 337 281 314 Q295 305 301 284 Q324 285 340 300 Q358 312 358 337 Q339 353 310 346 L306 368 Q262 390 213 368 L210 346 Q182 355 162 337 Z','url(#bodice)',royalInk,6)
 +path('M171 328 Q172 309 194 299 Q207 310 205 337 Q187 343 171 328 Z','#ebbbef','#a06cb1',3.8)
 +path('M349 328 Q347 309 325 299 Q313 310 315 337 Q333 343 349 328 Z','#ebbbef','#a06cb1',3.8)
 +line('M168 335 Q184 348 209 342 M311 342 Q335 348 352 335 M225 299 Q237 326 260 332 Q282 327 295 299','#fff0f6',4.7)
 +line('M230 331 Q235 352 245 369 M290 331 Q285 351 275 369','#9e72c2',3.2)
 +path('M214 363 Q260 376 306 363 L309 376 Q263 394 211 376 Z','#f6cae7',royalInk,4.5)
 +path('M255 379 Q230 363 222 375 Q217 390 246 390 L232 406 L247 407 L260 391 L273 407 L287 405 L274 390 Q302 389 298 376 Q291 362 267 379 Z','#f5b7da',royalInk,4.5)
 +dot(260,384,8,'#fff0dd',royalInk,3.2)+dot(260,382,3,'#fffdf4');
 for(const [x,y,r] of [[239,322,2.6],[249,329,2.7],[260,333,3],[271,329,2.7],[281,322,2.6],[191,443,2.5],[205,451,2.4],[220,443,2.4],[300,443,2.4],[315,451,2.4],[329,443,2.5],[191,494,2.4],[235,505,2.5],[285,504,2.5],[329,495,2.4],[260,517,2.6]]){
  princess+=dot(x,y,r,'#fff5e8');
 }
 for(const [x,y] of [[172,511],[216,515],[263,477],[307,514],[350,512]]){
  princess+=line('M'+(x-4)+' '+y+'h8 M'+x+' '+(y-4)+'v8','#fff3e7',2.4);
 }
piece('vestido_princesa','vestido','Vestido de princesa','Vestidos',princessBox,princess);
