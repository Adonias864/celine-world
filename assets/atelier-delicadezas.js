// Hand-sized gloves and two-layer hair styled on the modular canvas.
export const delicadezas=[];
const shape=(d,fill,stroke='none',w=4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(d,stroke,w=4)=>shape(d,'none',stroke,w);
const dot=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
function part(slug,key,name,category,box,art,extras={}){
 const [x,y,w,h]=box;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}">${art}</svg>`;
 delicadezas.push({id:`atelier3_${slug}_${key}`,name,part:key,category,collection:'Delicadezas',geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),...extras});
}

const edge='#412e32',hair='#98694d',depth='#704b38',shine='#c58e69',glimmer='#d9a888';
const crown=(d)=>shape(d,hair,edge,6);
const locks=(d)=>line(d,edge,29)+line(d,hair,21)+line(d,shine,4);
const ribbon=(x,y)=>`<g transform="translate(${x} ${y})">${shape('M1 0Q-23-19-24-6Q-25 7-8 6L-15 16-4 14 0 6 6 16 16 13 8 5Q24 6 24-5Q24-17 1 0Z','#e3adbb','#744f61',3)+dot(0,2,4.5,'#f8ddbf','#86545f',1.5)}</g>`;

const bun=shape('M204 74Q183 52 197 33Q198 19 219 18Q231 1 251 10Q268 0 286 11Q307 10 314 29Q332 44 316 70Q292 90 256 82 Q219 90 204 74Z',depth,edge,6)
 +line('M207 49Q218 24 241 27M250 23Q276 10 295 33M245 57Q276 34 307 48M218 62Q238 52 247 39',shine,4.5);
const sleek=crown('M132 210Q110 180 126 132Q134 95 166 73Q207 47 257 61Q299 46 347 73Q388 100 396 142Q404 190 383 213L372 203L368 162Q314 156 260 106Q214 151 153 164L145 202Z')
 +line('M148 136Q184 82 239 80M151 151Q207 135 242 103M276 76Q325 79 368 124M289 104Q321 134 365 146',shine,5);
const sideTail=shape('M349 105Q376 87 398 104Q430 122 430 159Q428 182 447 196 Q463 219 451 246Q436 276 419 293Q404 310 409 326Q371 325 370 287Q355 273 371 241Q385 214 369 196Q339 171 349 105Z',depth,edge,6)
 +line('M391 114Q416 135 410 168Q410 190 431 209Q445 232 419 256M397 204Q413 228 396 252Q385 274 393 298',shine,4.8);
const fringe=crown('M132 207Q115 185 124 135Q130 96 172 73Q222 45 276 57Q345 51 377 100Q407 127 386 205L374 199L366 157Q337 165 299 136Q275 116 256 106Q226 153 156 174L146 205Z')
 +shape('M154 165Q222 149 253 107Q235 151 211 167Q187 181 149 180Z',depth)
 +line('M146 133Q180 78 229 76M160 150Q208 133 238 101M273 75Q313 77 354 106M280 100Q326 136 367 140',shine,5);
const bobBack=shape('M136 142Q151 91 198 78L321 77Q369 87 390 145Q389 187 410 224Q426 254 411 278Q399 290 376 288Q371 302 348 301Q326 310 315 291L205 290Q194 307 175 300Q155 304 146 287Q126 291 112 276Q104 254 118 226Q136 196 136 142Z',depth,edge,6)
 +line('M135 213Q119 244 130 270M395 218Q412 249 397 270M150 225Q139 257 155 275M371 226Q386 256 371 279',shine,5.5);
const bob=crown('M126 217Q111 173 130 126Q150 76 188 67Q219 47 259 61Q312 48 348 72Q382 94 394 134Q411 183 390 218Q379 238 386 249Q370 245 366 227L367 163Q321 162 270 118Q230 161 154 163L155 223Q152 245 135 257Q144 237 126 217Z')
 +line('M142 138Q175 86 238 77M151 153Q212 141 246 110M277 82Q326 80 368 125M138 176Q131 200 143 226M380 171Q389 192 377 217',shine,5);
const sideBraid=locks('M155 158Q126 178 128 202Q132 223 116 242Q98 262 116 288Q127 307 115 332Q111 343 123 360')
 +line('M119 197q7 9 18 13m-28 30q10 10 19 11m-24 34q10 9 21 10m-18 32q8 7 16 6',edge,3.6)
 +shape('M114 347Q124 347 131 354L130 362Q119 361 110 352Z','#dca8b6',edge,2.8)
 +shape('M114 357Q106 374 119 389Q136 382 130 361Z',hair,edge,4)
 +line('M119 364Q115 374 120 380',glimmer,3);
const curlsBack=shape('M136 144Q151 78 208 73L326 72Q378 82 388 143Q415 163 409 187Q433 199 422 224Q442 239 431 260Q451 282 432 304Q443 322 423 339Q425 360 399 365Q386 388 357 376Q331 395 312 364L207 364Q190 394 165 376Q142 385 126 363Q99 362 101 338Q80 324 90 305Q73 279 91 260Q76 235 97 220Q87 195 109 182Q108 155 136 144Z',depth,edge,6)
 +line('M115 195q17 9 10 22m-13 8q18 13 4 27m-17 19q20 6 10 25m4 14q22 4 15 23m15 8q23 6 26 21m231-168q-17 9-9 22m14 12q-18 12-5 28m18 17q-21 10-11 25m-8 10q-19 5-15 24m-11 10q-24 5-28 18',shine,5.2);
const curls=crown('M127 214Q112 201 120 181Q110 164 125 149Q114 132 133 120Q130 96 152 91Q156 69 176 72Q192 51 215 59Q233 40 257 51Q278 39 300 54 Q322 44 338 62Q368 61 374 83Q395 87 392 110Q411 121 400 144Q411 161 396 179Q405 197 386 214Q372 214 366 192L365 163Q344 170 326 153Q309 161 294 144Q275 146 260 128Q243 154 221 148Q210 163 188 160Q171 174 155 166L150 196Q145 216 127 214Z')
 +line('M147 124q10-12 25-8m1-25q15-14 30-8m14-15q14-9 29 0m22-4q12-5 27 6m16 0q15-1 24 12m17 8q15 2 18 16m-218 42q16 6 30-6m15-25q12-12 25-9m43-12q13 0 23 10m37 16q17 12 26 7',shine,5);
for(const [slug,name,front,back] of [
 ['bailarina','Coque bailarina',sleek,bun],
 ['lateral','Rabo de cavalo lateral',fringe,sideTail+ribbon(397,112)],
 ['bob','Chanel ondulado',bob,bobBack],
 ['tranca','Trança lateral',sleek,sideBraid],
 ['cascata','Cachos em cascata',curls,curlsBack],
]){
 part(slug,'cabelo_frente',name,'Cabelo',[104,0,316,270],front,{tint:'hair',hideBaseFlower:true});
 part(slug,'cabelo_tras',name,'Cabelo',[72,0,398,400],back,{tint:'hair'});
}

const gloves=[
 ['perola','Luvas de renda pérola','#fff2e3','#a781a0','#fffdf5','pearl'],
 ['cetim','Luvas com laço de cetim','#eda9be','#a45e81','#ffe3ec','bow'],
 ['morango','Luvas de moranguinho','#f3a3a0','#935568','#ffdc9c','berry'],
 ['nuvem','Luvas de nuvem','#bbe0ee','#5f8ca6','#f7fcff','cloud'],
];
const hands={
 esquerdo:{box:[154,384,65,55],skin:'M170 392 Q188 396 203 394 L203 400 Q211 410 211 416 Q211 423 205 423 Q201 423 197 417 Q196 431 183 433 Q160 434 160 416 Q159 405 168 399 Z',cuff:'M170 390 Q187 394 203 391 L204 398 Q186 402 168 398 Z',x:182,y:415},
 direito:{box:[306,380,65,55],skin:'M315 389 Q334 391 352 387 L355 397 Q363 408 362 418 Q360 429 346 430 Q333 430 327 420 L325 415 Q321 421 316 420 Q310 417 312 407 L317 395 Z',cuff:'M314 387 Q334 389 352 385 L354 394 Q334 399 316 395 Z',x:341,y:412},
};
for(const [slug,name,color,out,accent,motif] of gloves){
 for(const [side,fit] of Object.entries(hands)){
  let patch='';
  if(motif==='pearl'){
   patch=line('M-10 2q4-7 8 0 4-8 8-1 4-8 8-2',out,1.8)+dot(-7,4,1.5,accent,out)+dot(0,3,1.6,accent,out)+dot(7,2,1.5,accent,out);
  }else if(motif==='bow'){
   patch=shape('M0-1Q-12-12-13-4Q-14 2-5 3L-8 8-3 8 0 4 4 8 8 7 5 2Q14 3 13-4Q12-12 0-1Z',accent,out,2)+dot(0,0,2.4,'#fff0d0',out,1.2);
  }else if(motif==='berry'){
   patch=shape('M-8-4Q-5-9 0-5Q6-8 9-4Q8 4 1 8Q-6 5-8-4Z','#d7607c',out,2)+line('M-4-6 0-8 5-6 M0-8v-3','#638b73',2)+dot(-3,-1,1,accent)+dot(3,0,1,accent)+dot(0,3,1,accent);
  }else{
   patch=shape('M-11 2Q-13-3-7-5Q-6-10 0-9Q5-9 6-4Q12-5 13 0Q13 4 8 5H-6Q-10 5-11 2Z',accent,out,1.8)+dot(-3,0,1,out)+dot(4,0,1,out);
  }
  const art=shape(fit.skin,color,out,3.4)+shape(fit.cuff,accent,out,2.7)+`<g transform="translate(${fit.x} ${fit.y})">${patch}</g>`;
  part(slug,'luva_'+side,name,'Luvas',fit.box,art);
 }
}
