// Pillow Club: coordinated, independently wearable layers in avatar-world coordinates.
export const boutiquePajamas = [];
const P=(d,f='none',s='none',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const C=(x,y,r,f,s='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const mirror=(svg,dy=0)=>`<g transform="translate(520 ${dy}) scale(-1 1)">${svg}</g>`;
const at=(svg,x,y,scale)=>`<g transform="translate(${x} ${y}) scale(${scale})">${svg}</g>`;
const star='M0-12 3-4 12-4 5 2 8 11 0 6-8 11-5 2-12-4-3-4Z';
const blush='#ffd2bb', milk='#fff4e0';
const smile=a=>P('M-5 2q2 3 4 0m2 0q2 3 4 0','none',a,1.1);
const eyes=(a,y=-2)=>C(-5,y,1.1,a)+C(5,y,1.1,a);
const marks={
 lua:(t,e)=>P('M4-14Q-5-6-2 2q4 8 14 4-5 10-17 6-10-3-10-12 0-11 13-14Z',t,e,1.6)+C(-7,0,1.1,e)+P('M-10 3q2 3 4 0','none',e,1)+at(P(star,milk,e,1.2),9,-7,.47),
 dinossauro:(t,e)=>P('M-15 8q7-1 8-8 1-10 12-10 9 0 9 7 0 4-8 4 3 4 1 10h-20Z',t,e,1.5)+P('M-9 2l-4-5 6 1m1-1-1-6 5 3M1 9v4m5-4 1 4','none',e,1.5)+C(7,-5,1.15,e)+P('M8-1h4','none',e,1),
 baleia:(t,e)=>P('M-13 4q-2-8 4-10Q3-12 9 0l6-5 3 3-5 8q-5 7-14 6-8 0-12-8Z',t,e,1.5)+P('M-12 5q6 4 13 1m-4-15q-5-5-8-2m9 2q1-5 6-6','none',e,1.5)+C(-7,-1,1.2,e),
 urso:(t,e)=>C(-8,-6,4.2,t,e)+C(8,-6,4.2,t,e)+C(0,1,10,t,e)+C(0,4,3.5,milk)+eyes(e,0)+C(0,3,1.2,e)+smile(e),
 morango:(t,e)=>P('M0 13Q-19 2-12-6q5-4 12 0 7-4 12 0 7 8-12 19Z',t,e,1.5)+P('M-8-6l4-2 3 0 2-5 2 5 6 2-4 4-5-3-5 3Z','#b9d69e',e,1.1)+C(-6,1,1,milk)+C(5,1,1,milk)+C(0,6,1,milk),
 coelho:(t,e)=>P('M-7-3q-5-11-1-13 5-2 6 11h4q1-13 6-11 4 2-1 13 6 2 6 8 0 9-13 9S-13 11-13 5q0-6 6-8Z',t,e,1.6)+P('M-7-13l2 7m12-7-2 7','none',blush,2.2)+eyes(e,3)+C(0,5,1.2,e)+C(-8,6,1.9,blush)+C(8,6,1.9,blush),
 nuvem:(t,e)=>P('M-10 7q-8 0-8-6 0-5 6-6 2-7 9-7 6 0 9 6 2-1 5 1 6 0 6 5 0 6-8 7Z',t,e,1.4)+eyes(e,0)+smile(e)+C(-9,3,1.6,blush)+C(9,3,1.6,blush)+P('M-8 10l-2 4m10-4-2 4m10-4-2 4','none',t,2.3),
 margarida:(t,e)=>Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60})">${C(0,-7,4.6,milk,e,1)}</g>`).join('')+C(0,0,4.8,t,e,1.2)+C(-1.4,-.5,.7,e)+C(1.4,-.5,.7,e)
};
const looks=[
 ['M','lua','Luar no Telhado','#899acd','#6175aa','#ffe5a6','#414c77','button'],
 ['M','dinossauro','Dino Sonolento','#94c6aa','#6ba188','#dcf0b1','#406958','pullover'],
 ['M','baleia','Mergulho nos Sonhos','#87becd','#5e98ac','#dcf5ed','#3e657b','pullover'],
 ['M','urso','Urso de Canela','#d8a680','#b98465','#ffe3bc','#714c43','button'],
 ['F','morango','Morangos com Leite','#eca6b2','#c87898','#ffe1de','#80475f','button'],
 ['F','coelho','Coelho da Lua','#b9a7e1','#9380c0','#fff0d8','#655482','pullover'],
 ['F','nuvem','Chuvinha de Sonhos','#a6c6e7','#779dc5','#fcf2fb','#4b6288','button'],
 ['F','margarida','Jardim de Algodão','#a9c694','#80a373','#f8dfa4','#536951','pullover'],
];
function add(sex,key,name,part,category,box,art){
 const [x,y,w,h]=box;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}">${art}</svg>`;
 boutiquePajamas.push({id:(sex==='M'?'mens1_cb_':'cb_')+'pj_'+key+'_'+part,part,name,category,occasion:'Pijama',sleepwear:true,boutiqueOnly:true,collection:'Lojinha da Celine',geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
}
for(const [sex,key,look,top,bottom,trim,ink,cut] of looks){
 const name='Pijama '+look;
 const icon=marks[key](trim,ink), open=cut==='button';
 const defs=`<defs><linearGradient id="cloth" x2="0%" y2="100%"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><pattern id="print" width="34" height="37" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">${at(icon,10,12,.37)}${C(26,30,1.65,milk)}${C(29,5,1.2,trim)}</pattern></defs>`;
 const fabric=(d,print=true)=>P(d,'url(#cloth)',ink,4.8)+(print?P(d,'url(#print)'):'');
 const torso='M164 336Q167 310 192 299L225 284Q260 309 295 284L329 300Q353 314 356 333Q339 354 313 347L320 396Q319 403 309 406Q260 417 211 406Q201 403 200 396L207 347Q181 354 164 336Z';
 let shirt=defs+fabric(torso,open)+P('M208 395Q260 408 312 395','none',trim,3);
 if(open){
  shirt+=P('M225 286 258 307 241 326 216 305Zm70 0-33 21 17 19 25-21Z',trim,ink,2.7)
   +P('M260 308v99','none',trim,4.7)
   +[329,346,363,380,397].map(y=>C(266,y,2.8,milk,ink,1.0)).join('')
   +P('M280 338h23v17q-12 11-23 0Z',top,ink,2.5)+P('M282 341h19','none',trim,2.2)+at(icon,292,351,.53);
 }else{
  shirt+=P('M225 289Q260 319 295 289','none',trim,6)+P('M229 297q31 28 62 0','none',bottom,2)+at(icon,260,351,1.7)
   +at(P(star,milk,ink,1.4),229,358,.40)+at(P(star,trim,ink,1.4),290,335,.42)+C(289,363,2.1,milk)+C(229,341,2,trim);
 }
 add(sex,key,name,'camisa','Camisas',[145,266,230,159],shirt);

 // The outer edge wraps the upper arms and extends underneath the shirt's
 // shoulder area. The hand remains bare and the arms still animate separately.
 const sleeve=defs+fabric('M179 316Q194 307 213 319Q216 349 210 389Q190 405 162 391L167 359Z')
 +P('M163 379Q187 393 210 381L208 392Q187 405 162 393Z',trim,ink,2.6)
 +P('M167 386q18 9 36 2','none',milk,1.8);
 add(sex,key,name,'manga_esquerda','Camisas',[151,292,74,116],sleeve);
 add(sex,key,name,'manga_direita','Camisas',[295,292,74,116],mirror(sleeve,-3));

 const waist=defs+fabric('M205 389Q260 381 315 389L321 425Q260 441 199 425Z')
  +P('M205 390Q260 382 315 390L318 404Q260 411 202 404Z',trim,ink,2.5)
  +P('M259 404q-13-9-15-3-2 6 15 5 13-11 17-5 4 7-17 5m0-1-4 12m4-12 6 11','none',ink,1.8)
  +P('M214 413l10 8m82-8-10 8','none',trim,2.4);
 add(sex,key,name,'calca_cintura','Calças',[191,377,138,65],waist);
 const wide=open?'M204 420Q235 424 261 421L254 531Q229 540 201 529L197 474Z':'M204 420Q235 424 261 421Q261 473 253 531Q230 542 207 531L198 474Z';
 const leg=defs+fabric(wide)
  +P(open?'M201 519Q228 528 255 522l-1 9q-25 9-53-2Z':'M206 518Q230 528 254 521l-1 10q-23 11-46 0Z',trim,ink,2.65)
  +P('M209 525q19 7 39 1','none',milk,1.55);
 add(sex,key,name,'calca_perna_esquerda','Calças',[188,414,76,132],leg);
 add(sex,key,name,'calca_perna_direita','Calças',[256,414,76,132],mirror(leg));
}
