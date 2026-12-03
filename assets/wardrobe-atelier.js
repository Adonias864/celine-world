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
