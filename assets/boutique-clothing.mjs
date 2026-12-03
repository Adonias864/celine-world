// Original wearables designed directly in the coordinates of the Celine rig.
export const boutiqueClothing=[];
const p=(d,f='none',s='none',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const l=(d,s,w=3)=>p(d,'none',s,w);
const c=(x,y,r,f,s='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const r=(x,y,w,h,a,f,s='none',k=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
const mirror=a=>`<g transform="translate(520 0) scale(-1 1)">${a}</g>`;
const at=(x,y,s,a)=>`<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`;
const gradient=(id,a,b)=>`<linearGradient id="${id}" x2="0%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const cream='#fff0dc', gold='#ffe0a1';
const season=['Verão','Casual','Inverno','Gala','Esporte','Fantasia'];
const palettes=[
 ['#70abc2','#4b819d','#d5f4ec','#3f5a75'],
 ['#e9a1a7','#c37590','#ffdfad','#77475f'],
 ['#89b6a1','#5c958a','#e8e9b8','#40645d'],
 ['#b5a0d6','#8c72b3','#f4d3f0','#5d4d7c'],
 ['#e7b474','#be8058','#ffe6af','#80584d'],
 ['#8b9bc6','#6575a5','#e9caef','#4c597f'],
 ['#e9a6c1','#c573a0','#ffe3e2','#824c70'],
 ['#8fb9d8','#6091bf','#ffe6bf','#425e87'],
 ['#d9917e','#ad6659','#f7cf8d','#69444a'],
 ['#a6ad86','#769476','#f6eec8','#4e6854'],
 ['#776e9a','#544b79','#f9d8a7','#413957'],
 ['#c4abd3','#9c79b3','#eaf6d9','#6b507a'],
];
function piece(sex,slug,part,name,category,occasion,box,art,extra={}){
 const [x,y,w,h]=box;
 const prefix=sex==='M'?'mens1_cb_':'cb_';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}">${art}</svg>`;
 boutiqueClothing.push({id:prefix+slug+'_'+part,part,name,category,occasion,boutiqueOnly:true,collection:'Lojinha da Celine',geometry:{x,y,w,h,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),...extra});
}
const marks={
 wave:(a,b)=>c(0,-4,14,b)+p('M-20 2q10-12 20-2t20-2v10q-10 9-20 1t-20 1Z',a)+l('M-18 7q11-7 18 0t18-1',cream,2),
 flower:(a,b)=>[[-6,0],[0,-6],[6,0],[0,6]].map(([x,y])=>c(x,y,4.9,a)).join('')+c(0,0,3.6,b),
 leaf:(a,b)=>p('M-12 10Q-15-4 10-13 15 4 2 10Z',a)+l('M-10 12 6-7M-1 4l-2-7m2 7 7-2',b,2),
 heart:(a,b)=>p('M0 11Q-18 0-10-7-4-13 0-6 4-13 10-7 18 0 0 11Z',a,b,1.4),
 star:(a,b)=>p('M0-13l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z',a,b,1.5),
 moon:(a,b)=>p('M7-11Q-5-8-3 1q3 9 12 5Q4 15-7 10q-12-7-6-17 7-9 20-4Z',a)+c(9,-4,2.3,b),
 bolt:(a,b)=>p('M2-14-12 3h10l-3 12L13-3H3l4-11Z',a,b,1.4),
 cloud:(a,b)=>p('M-13 7Q-20 5-15-3q3-4 8-4 3-7 10-6 7 1 8 7 7-1 9 5 2 9-8 9Z',a,b,1.2)+c(-5,0,1,b)+c(7,0,1,b),
 sail:(a,b)=>p('M-15 5H16l-6 8h-19Z',b)+p('M0-15l-12 17H0Zm3 4 9 13H3Z',a),
 peak:(a,b)=>p('M-17 10-5-10 2 0l4-12 12 22Z',a)+p('M-10-2l5-8 5 8-5-2ZM2-3l4-9 5 9-5-2Z',b),
 berry:(a,b)=>p('M0 12Q-14 6-13-3q1-8 13-4 12-4 13 4Q14 6 0 12Z',a)+l('M-7-8 0-5 8-9M0-8l2-5',b,2)+c(-4,0,1,b)+c(5,1,1,b)+c(0,5,1,b),
 shell:(a,b)=>p('M0 12q-17-5-16-13 0-6 6-5 2-6 10-6 8 0 10 6 6-1 6 5 1 8-16 13Z',a,b,1.4)+l('M0 11-9-4M0 11V-9M0 11 9-4',b,1.4),
 cherry:(a,b)=>l('M-7 3Q0-5 1-10 3-1 8 3M0-8q-8 0-10-5',b,2)+c(-7,5,5,a)+c(8,5,5,a),
 butterfly:(a,b)=>p('M0 1Q-16-15-16-3q0 9 9 6-7 9 1 9 5 0 6-8 1 8 6 8 8 0 1-9 9 3 9-6 0-12-16 4Z',a,b,1.4)+l('M0-5V9',b,2),
 compass:(a,b)=>c(0,0,14,a,b,1.7)+p('M7-8 3 3-7 8-3-3Z',b)+c(0,0,1.5,a),
 fish:(a,b)=>p('M-12 0Q0-12 10-2l9-6v16l-9-6q-10 10-22-2Z',a)+c(-5,-1,1.6,b),
 flame:(a,b)=>p('M-12 4q-1-7 7-11-1 5 3 4 7-3 5-12 13 12 11 20-4 10-13 10-10 0-13-11Z',a)+p('M-4 7q0-4 4-7 5 4 5 7-1 4-5 4-3 0-4-4Z',b),
 crown:(a,b)=>p('M-14-7-7-2 0-11 7-2 14-7 10 9h-20Z',a,b,1.5)+c(0,3,2.3,b),
 rain:(a,b)=>p('M-15 1Q-12-11 0-11 12-11 15 1q-5-5-10 0-5-5-10 0-5-5-10 0Z',a)+l('M0-12V10q0 5 5 3M-9 4l-2 5m20-5-2 5',b,1.8),
};
const badge=(key,x,y,s,a,b)=>marks[key]?at(x,y,s,marks[key](a,b)):'';
const pattern=(kind,a,b)=>({
 stripe:`<pattern id="fabric" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 5h22" stroke="${a}" stroke-width="7" opacity=".58"/></pattern>`,
 gingham:`<pattern id="fabric" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 7h22M7 0v22" stroke="${a}" stroke-width="8" opacity=".46"/></pattern>`,
 knit:`<pattern id="fabric" width="19" height="18" patternUnits="userSpaceOnUse">${l('M5 2l4 7 4-7M5 11l4 7 4-7',a,1.8)}</pattern>`,
 twill:`<pattern id="fabric" width="12" height="12" patternUnits="userSpaceOnUse">${l('M-3 3l6-6m-3 15L12 0m-3 15 6-6',a,1.4)}</pattern>`,
 dot:`<pattern id="fabric" width="22" height="22" patternUnits="userSpaceOnUse">${c(5,5,1.9,a)}${c(16,16,1.4,a)}</pattern>`,
 scallop:`<pattern id="fabric" width="21" height="17" patternUnits="userSpaceOnUse">${l('M0 5q5 9 10.5 0 5 9 10.5 0',a,1.8)}</pattern>`,
 blossom:`<pattern id="fabric" width="30" height="28" patternUnits="userSpaceOnUse">${badge('flower',8,8,.55,a,b)}${badge('leaf',22,21,.31,b,a)}</pattern>`,
 spark:`<pattern id="fabric" width="36" height="30" patternUnits="userSpaceOnUse">${badge('star',8,9,.28,a,b)}${c(24,22,1.6,a)}</pattern>`,
})[kind]||'';
const tops=[
 ['tee','Camiseta maré mansa',0,0,'tee','wave','stripe'],
 ['linen','Camisa de linho brisa',0,4,'linen','sail','twill'],
 ['jersey','Regata verão elétrico',0,1,'jersey','bolt',''],
 ['camp','Camisa havaiana hibisco',0,2,'camp','flower','blossom'],
 ['surf','Rash guard ondas',0,7,'sport','wave','scallop'],
 ['denim','Jaqueta jeans expedição',1,7,'denim','compass','twill'],
 ['overalls','Jardineira pescador',1,2,'bib','fish','twill'],
 ['polo','Polo clube da lagoa',1,5,'polo','leaf',''],
 ['baseball','Camisa de beisebol estrela',4,0,'baseball','star','stripe'],
 ['patch','Camiseta bolsinho da trilha',1,9,'pocket','peak',''],
 ['sailor','Blusa marinheiro do porto',0,5,'sailor','sail','stripe'],
 ['rugby','Camisa rúgbi folha de outono',4,8,'rugby','leaf',''],
 ['varsity','Jaqueta colegial com brasão',1,10,'varsity','crown',''],
 ['hood','Moletom nuvem de chuva',2,7,'hood','rain',''],
 ['fleece','Pulôver lã de floresta',2,2,'sweater','peak','knit'],
 ['puffer','Jaqueta acolchoada da neve',2,3,'puffer','star',''],
 ['trench','Casaco de sarja aventureiro',2,4,'trench','compass','twill'],
 ['turtle','Suéter gola alta de canela',2,8,'turtle','leaf','knit'],
 ['anorak','Anoraque chuva de verão',2,9,'anorak','rain',''],
 ['ski','Blusão de esqui solar',4,4,'ski','bolt',''],
 ['tailcoat','Fraque da noite estrelada',3,10,'tail','star','spark'],
 ['tux','Smoking com gravata borboleta',3,5,'tux','star',''],
 ['brocade','Colete brocado de gala',3,4,'vest','crown','blossom'],
 ['mandarin','Paletó gola mandarim',3,8,'mandarin','flower',''],
 ['blazer','Blazer esmeralda com lenço',3,2,'blazer','leaf',''],
 ['flight','Jaqueta piloto com insígnia',4,4,'pilot','compass','twill'],
 ['knight','Túnica cavaleiro da lua',5,10,'knight','moon','spark'],
 ['galaxy','Colete astronauta mirim',5,7,'astro','moon',''],
 ['magic','Capa-curta do aprendiz',5,3,'cape','star','spark'],
 ['baker','Avental padeiro do bairro',5,1,'apron','heart','gingham'],
];
const girlTops=[
 ['sorbet','Camiseta sorvete de cereja',0,6,'tee','cherry','dot'],
 ['reef','Blusa praia das conchas',0,0,'linen','shell','twill'],
 ['tulip','Blusa de mangas tulipa',0,1,'tulip','flower',''],
 ['wrap','Blusa de linho transpassada',0,2,'wrap','leaf','twill'],
 ['ballerina','Casaquinho de bailarina',1,3,'bolero','butterfly',''],
 ['deck','Blusa marinheira coral',1,8,'sailor','shell','stripe'],
 ['gardenbib','Jardineira horta de morango',1,9,'bib','berry','blossom'],
 ['denimrose','Jaqueta jeans rosa bordada',1,7,'denim','flower','twill'],
 ['jam','Cardigã tricô amora',2,6,'cardigan','berry','knit'],
 ['cocoa','Moletom cacau com coração',2,4,'hood','heart',''],
 ['pufferrose','Casaco puffer flor de neve',2,3,'puffer','flower',''],
 ['moto','Jaqueta aviadora de pêssego',2,8,'pilot','butterfly',''],
 ['festivale','Colete festivo em brocado',3,10,'vest','crown','blossom'],
 ['track','Blusão patinadora de estrelas',4,7,'sport','star',''],
 ['unicorn','Capinha de lua e estrelas',5,11,'cape','moon','spark'],
];
const dresses=[
 ['lemon','Vestido piquenique de limão',0,4,'sun','leaf','gingham'],
 ['ocean','Vestido sereia azul',5,0,'mermaid','shell','scallop'],
 ['roses','Vestido baile das rosas',3,6,'ball','flower','blossom'],
 ['night','Vestido gala luar de cetim',3,10,'long','moon','spark'],
 ['orchid','Vestido de festa orquídea',3,3,'asym','butterfly',''],
 ['berryr','Vestido morangos em camadas',0,1,'tier','berry','dot'],
 ['pinafore','Vestido jardineira de campo',1,7,'overall','flower','twill'],
 ['tennis','Vestido tenista de menta',4,2,'tennis','bolt',''],
 ['sweaterdress','Vestido de tricô com gola',2,8,'knit','leaf','knit'],
 ['coat','Vestido casaco da neve',2,5,'coat','star','twill'],
 ['wrapdress','Vestido envelope sálvia',1,9,'wrap','leaf',''],
 ['butter','Vestido borboleta de tule',5,11,'petal','butterfly',''],
 ['aurora','Vestido princesa da aurora',5,7,'royal','crown','spark'],
 ['sherbet','Vestido polo sorbet',1,6,'shift','heart','stripe'],
 ['moonship','Vestido marinheira da lua',0,0,'sailor','sail',''],
];
const topEdge=(style)=>{
 const neck='L226 284Q260 310 294 284';
 if(style==='jersey'||style==='astro')return 'M165 333Q172 303 201 294L226 282Q260 308 294 282L319 294Q348 303 355 333Q341 348 314 345L315 398Q260 413 205 398L206 345Q179 348 165 333Z';
 if(style==='cape')return 'M152 378Q162 302 225 283Q258 300 295 283Q356 303 368 378Q352 391 331 384Q307 398 289 391Q260 409 231 391Q211 398 189 384Q168 391 152 378Z';
 if(style==='tail'||style==='knight')return 'M166 336Q170 310 195 295'+neck+'Q349 301 354 337Q339 351 313 347L321 422Q282 423 260 401Q236 423 199 423L207 346Q182 352 166 336Z';
 if(style==='tulip')return 'M162 333Q166 308 192 295'+neck+'Q354 300 358 333Q331 357 312 345L309 391Q260 408 211 391L208 345Q188 355 162 333Z';
 if(style==='bolero')return 'M166 335Q171 308 195 296'+neck+'Q350 303 353 335Q337 350 310 347L310 393Q260 413 210 393L210 347Q182 351 166 335Z';
 if(style==='puffer'||style==='ski')return 'M163 336Q165 310 194 294'+neck+'Q354 301 357 337Q341 355 318 349L323 392Q325 404 309 407Q260 420 211 407Q195 403 197 392L202 348Q176 355 163 336Z';
 if(style==='bib'||style==='apron')return 'M167 334Q171 306 195 294'+neck+'Q347 301 354 334Q340 350 314 346L320 410Q260 427 200 410L206 346Q185 350 167 334Z';
 if(style==='trench')return 'M165 335Q171 308 193 295'+neck+'Q351 298 354 335Q339 352 317 346L327 438Q260 453 193 438L203 346Q182 351 165 335Z';
 return 'M166 336Q170 311 190 298'+neck+'Q350 300 354 336Q338 351 311 346L315 397Q260 411 205 397L209 346Q185 352 166 336Z';
};
const pocket=(x,y,a,b)=>p('M'+x+' '+y+'h28v19q-14 11-28 0Z',a,b,2.5)+l('M'+(x+4)+' '+(y+5)+'h20',cream,2);
const diamonds=(x,y,a,b)=>[-31,-10,10,31].map(n=>p('M'+(x+n)+' '+(y-8)+'l8 10-8 10-8-10Z',a,b,1.2)).join('');
const buttons=(x,y,a,b,n=4)=>Array.from({length:n},(_,i)=>c(x,y+16*i,3,a,b,1.05)).join('');
const bow=(x,y,a,b)=>at(x,y,1,p('M0 0Q-23-17-24-5v11q1 10 24-3 23 13 24 3V-5q-1-12-24 5Z',a,b,2.6)+c(0,1,4.6,a,b));
const shirtLong=new Set(['sport','denim','rugby','varsity','hood','sweater','puffer','trench','turtle','anorak','ski','tail','tux','mandarin','blazer','pilot','knight','wrap','bolero','cardigan']);
function shirt(sex,[id,name,cat,pal,style,mark,texture]){
 const [a,b,trim,edge]=palettes[pal], base=topEdge(style);
 const tinted=pattern(texture,trim,b), cloth='url(#cloth)', collar=l('M225 288Q236 308 260 312Q284 308 295 288',trim,5);
 const defs='<defs>'+gradient('cloth',a,b)+tinted+'</defs>';
 let detail='', usePattern=!!tinted;
 switch(style){
  case 'tee':detail=collar+badge(mark,260,353,1.32,trim,edge);break;
  case 'linen':detail=p('M219 286Q235 305 260 307L242 326 217 306Zm82 0Q284 306 260 307l18 19 25-20Z',trim,edge,2.6)+l('M260 307v90',edge,2.6)+buttons(269,329,cream,edge)+badge(mark,291,345,.63,trim,edge);break;
  case 'jersey': case 'astro':
   detail=p('M166 332Q172 311 196 298L209 314 205 344Q180 348 166 332Zm188 0q-6-21-30-34l-13 16 4 30q25 4 39-12Z',style==='astro'?trim:b,edge,3)
     +l('M227 285q32 27 66 0',trim,6)+p(style==='astro'?'M216 329h86v49h-86Z':'M209 335h102v42h-102Z',style==='astro'?cream:b,edge,2.5)+badge(mark,260,351,1.24,style==='astro'?b:trim,edge)+(style==='astro'?l('M221 382h79m-75-55v-14m71 14v-14',trim,4)+buttons(292,337,trim,edge,2):'');break;
  case 'camp': case 'baseball':
   detail=p('M224 285 257 307 243 327 216 304Zm72 0-33 22 14 20 27-23Z',style==='camp'?a:trim,edge,2.9)+l('M260 310v91',edge,3.4)+buttons(265,332,trim,edge)+pocket(275,335,a,edge)+badge(mark,289,346,.65,trim,edge);break;
  case 'sport': case 'ski':
   detail=p('M211 314Q242 322 260 343Q280 323 309 314l2 21q-32 10-51 31-18-21-51-31Z',trim,edge,2.2)+l('M260 294v107',edge,3.7)+l('M267 312v10',gold,4)+badge(mark,288,376,.72,cream,edge)+(style==='ski'?l('M205 386q55 12 110 0',trim,5):'');break;
  case 'denim': case 'pilot':
   detail=p('M222 286 260 303 242 327 217 309Zm76 0-38 17 18 24 25-18Z',style==='pilot'?cream:trim,edge,3)+l('M260 303v98M217 324v68m86-68v68',edge,3)+pocket(219,334,a,edge)+pocket(273,334,a,edge)+buttons(266,326,trim,edge)+badge(mark,233,345,.7,trim,edge);break;
  case 'bib': case 'apron':
   detail=collar+p('M214 293h14l10 43h44l10-43h14l-4 45 10 67q-51 13-104 0l10-67Z',a,edge,3.8)+l('M219 393q41 11 82 0',trim,3)+l('M220 342h80',trim,4)+c(227,335,4,gold,edge)+c(293,335,4,gold,edge)+p('M235 357h50v22q-26 12-50 0Z',b,edge,2.6)+badge(mark,260,368,.85,trim,edge);break;
  case 'polo': case 'rugby':
   detail=p('M222 286 258 304 244 323 217 303Zm76 0-36 18 14 19 27-20Z',trim,edge,3)+p('M254 306h12v44h-12Z',b,edge,2)+c(260,319,2.6,cream)+c(260,335,2.6,cream)+badge(mark,292,344,.7,trim,edge)+(style==='rugby'?l('M211 360Q260 368 309 360M211 384Q260 394 310 384',trim,11):'');break;
  case 'pocket':
   detail=collar+pocket(271,333,trim,edge)+badge(mark,285,346,.55,b,cream)+l('M218 374l17-7 13 7',trim,2.4);break;
  case 'sailor':
   detail=p('M220 286Q260 308 300 286l7 34-47 25-47-25Z',trim,edge,3.5)+l('M220 307l40 24 40-24',b,3.5)+bow(260,341,b,edge)+badge(mark,287,377,.73,trim,edge);break;
  case 'varsity':
   detail=p('M167 334Q176 310 205 293l14 16-11 36q-25 4-41-11Zm186 0q-9-24-38-41l-14 16 11 36q25 4 41-11Z',trim,edge,3)+collar+l('M260 313v88M221 376l16-9m62 0-16 9',trim,4)+buttons(266,328,gold,edge)+badge(mark,290,346,.8,gold,edge);break;
  case 'hood': case 'anorak':
   detail=p('M220 286Q240 271 260 287Q280 271 300 286Q294 313 260 328Q226 314 220 286Z',trim,edge,3.6)+l('M242 318l-5 23m42-23 5 23',cream,3.2)+p(style==='hood'?'M230 352q30-7 60 0l10 30q-40 12-80 0Z':'M224 355h72l-5 29q-30 7-62 0Z',b,edge,3.1)+badge(mark,260,367,.85,trim,edge);break;
  case 'sweater': case 'turtle': case 'cardigan':
   detail=(style==='turtle'?p('M225 282q35 14 70 0v23q-35 13-70 0Z',trim,edge,3)+l('M233 287v19m9-17v19m9-16v20m9-20v20m9-20v20m9-22v19m9-20v19',b,1.7):collar)
     +(style==='cardigan'?l('M244 311l16 29 17-28m-17 28v62',trim,6)+buttons(266,351,gold,edge,3)+pocket(220,353,a,edge)+badge(mark,234,361,.59,trim,edge):diamonds(260,352,trim,b)+badge(mark,260,380,.62,trim,edge));break;
  case 'puffer':
   detail=collar+l('M173 327q30 14 59 5m54 0q28 9 61-5M207 351q53 13 106 0m-108 22q55 12 110 0m-114 22q59 12 118 0',edge,4)+l('M260 311v94',cream,5)+l('M268 323v9',gold,5)+badge(mark,288,340,.73,trim,edge);break;
  case 'trench':
   detail=p('M217 290 265 315 238 355 215 327Zm85 0-39 24 22 35 20-23Z',trim,edge,3.5)+l('M264 324v112',edge,3.4)+p('M202 371q58 10 116 0v18q-58 11-117 0Z',b,edge,3.4)+r(250,372,20,18,3,gold,edge)+l('M222 399l13 11m63-11-13 11',trim,3.7)+buttons(281,325,gold,edge,3);break;
  case 'tail': case 'tux': case 'vest': case 'blazer':
   detail=p('M223 286q37 19 74 0l-7 53-30 45-30-45Z',cream,edge,3)+p('M222 286 247 313 260 375 221 327 232 317 216 309Zm76 0-25 27-13 62 39-48-11-10 16-8Z',style==='vest'?a:trim,edge,3)+bow(260,312,style==='tux'?edge:b,edge)+buttons(260,348,gold,edge,3)+p('M276 344h24l-15-11Z',trim,edge,2)+l('M276 344h24',edge,3)+(style==='tail'?badge(mark,215,403,.55,trim,edge):'');break;
  case 'mandarin':
   detail=p('M224 283q36 17 72 0l5 17q-39 19-82 0Z',trim,edge,3)+l('M260 307q-17 17-17 42v54',trim,4)+l('M244 341h30m-31 15h31m-31 15h31m-31 15h31',gold,3.7)+buttons(277,341,gold,edge)+badge(mark,297,348,.73,trim,edge);break;
  case 'knight':
   detail=p('M222 286h76l12 28-14 35-36 24-36-24-14-35Z',trim,edge,4)+p('M228 298h64l7 16-13 28-26 15-26-15-13-28Z',b,edge,3)+badge(mark,260,323,1.28,gold,cream)+l('M202 386q58 13 116 0',trim,8);break;
  case 'cape':
   detail=p('M223 287Q239 298 260 298Q281 298 297 287L284 321Q272 329 260 317Q248 329 236 321Z',cream,edge,3)+l('M234 328l-24 53m76-53 24 53M260 333v52',trim,4)+badge(mark,260,331,.88,gold,edge)+badge('star',211,363,.52,gold,edge)+badge('star',313,360,.61,gold,edge);break;
  case 'tulip':
   detail=p('M170 329q4-20 24-30 19 16 13 42-22 7-37-12Zm180 0q-4-20-24-30-19 16-13 42 22 7 37-12Z',trim,edge,3)+l('M224 292q7 25 36 25t36-25',trim,4)+badge(mark,260,346,1.2,trim,b)+l('M215 379q45 16 90 0',trim,4);break;
  case 'wrap': case 'bolero':
   detail=p('M220 290q20 28 85 56l4 24q-44-14-77-38l-14-21Z',trim,edge,3)+l('M301 294q-11 43-88 72',b,4)+bow(302,366,trim,edge)+badge(mark,249,372,.74,cream,edge);break;
 }
 let art=defs+p(base,cloth,edge,5.3)+(usePattern?p(base,'url(#fabric)','none'):'')+l('M172 334q15 10 33 9m110 0q17 1 33-9',trim,3);
 if(!['trench','cape','tail','knight'].includes(style)) art+=l('M213 392q47 12 94 0',trim,3.8);
 art+=detail;
 piece(sex,id,'camisa',name,'Camisas',season[cat],[144,264,232,190],art,
  id==='jersey'?{displayName:'Camiseta verão elétrico'}:{});
 // Past purchases retain their names and IDs. These revised styles cover the
 // shoulder on the bodice and use the rig's animated arm layer at the cuff.
 if(style==='jersey'||style==='astro'){
  const short='M183 322Q195 317 209 323L212 352Q192 365 169 355L171 342Z';
  const clothColor=style==='astro'?trim:b;
  const shortArm=p(short,clothColor,edge,4)+l('M172 353q17 8 36-2',style==='astro'?a:trim,4);
  piece(sex,id,'manga_esquerda',name,'Camisas',season[cat],[158,311,60,58],shortArm);
  piece(sex,id,'manga_direita',name,'Camisas',season[cat],[302,306,60,58],`<g transform="translate(0 -5)">${mirror(shortArm)}</g>`);
  return;
 }
 if(!shirtLong.has(style))return;
 const sleeve='M178 324Q191 315 208 322L209 389Q188 402 165 392L166 363Z';
 let arm=defs+p(sleeve,cloth,edge,5)+(usePattern?p(sleeve,'url(#fabric)'):'')
  +p('M165 381q23 13 44 0v12q-21 12-44 0Z',trim,edge,3);
 if(style==='puffer'||style==='ski')arm+=l('M170 348q14 9 36 5m-40 13q21 10 40 4',edge,3.5);
 if(style==='varsity')arm=defs+p(sleeve,trim,edge,5)+l('M167 389q21 9 41 0',b,7);
 if(style==='rugby')arm+=l('M168 355q20 8 38 3m-39 14q19 8 39 3',trim,5.8);
 piece(sex,id,'manga_esquerda',name,'Camisas',season[cat],[151,304,74,104],arm);
 piece(sex,id,'manga_direita',name,'Camisas',season[cat],[295,299,74,105],`<g transform="translate(0 -5)">${mirror(arm)}</g>`);
}
const skirts={
 sun:'M216 373q44 13 88 0 9 44 41 106-38 25-85 16-47 9-85-16 32-62 41-106Z',
 mermaid:'M216 371q44 13 88 0 13 57 2 98l37 47q-27 8-40 27-26-4-43-21-17 17-43 21-13-19-40-27l37-47q-11-41 2-98Z',
 ball:'M216 368q44 13 88 0 17 61 74 151-29 25-59 20-29 17-59 5-30 12-59-5-30 5-59-20 57-90 74-151Z',
 long:'M216 368q44 13 88 0 7 50 42 165-37 21-86 13-49 8-86-13 35-115 42-165Z',
 asym:'M216 371q44 13 88 0 18 51 46 103-29 40-75 39-57-16-103-30 29-46 44-112Z',
 tier:'M216 368q44 13 88 0 7 30 23 61 2 21 22 59-26 19-45 11-25 16-44 6-22 11-45-6-19 8-44-11 20-38 22-59 16-31 23-61Z',
 overall:'M213 366q47 13 94 0l29 121q-40 21-76 13-36 8-76-13Z',
 tennis:'M215 369q45 12 90 0l27 92q-24 20-37 12-20 13-35 4-15 9-35-4-13 8-37-12Z',
 knit:'M214 367q46 11 92 0l17 128q-63 18-126 0Z',
 coat:'M214 367q46 11 92 0l25 148q-39 21-71 11-32 10-71-11Z',
 wrap:'M216 369q44 13 88 0 11 50 34 116-17 19-61 17-86-1-98-25 27-46 37-108Z',
 petal:'M216 369q44 13 88 0 13 62 53 116-17 14-37 9-26 22-60 3-34 19-60-3-20 5-37-9 40-54 53-116Z',
 royal:'M216 369q44 13 88 0 30 65 91 156-36 30-67 20-29 26-68 8-39 18-68-8-31 10-67-20 61-91 91-156Z',
 shift:'M215 365q45 12 90 0l17 115q-62 17-124 0Z',
 sailor:'M216 367q44 13 88 0l37 119q-26 17-41 11-21 11-40 1-20 10-40-1-15 6-41-11Z',
};
const dressBodice=(style)=>{
 const neck=style==='tennis'||style==='shift'?'Q259 307 296 283'
  :style==='knit'||style==='coat'?'Q260 299 296 283'
  :style==='asym'?'Q238 322 296 283'
  :style==='overall'?'Q231 307 243 311H277Q289 307 296 283'
  :'Q227 305 239 310Q260 329 281 310Q293 305 296 283';
 let sleeve=style==='knit'||style==='coat'?['Q353 310 353 341L358 383Q337 397 312 390L307 349','L208 349 204 390Q182 397 162 383L167 341Q168 308 193 295Z']
  :style==='tennis'||style==='sun'||style==='shift'?['Q347 306 354 330Q337 344 310 341','L211 341Q185 344 166 330Q173 309 193 295Z']
  :style==='asym'?['Q353 306 356 333Q336 353 311 347','L210 349Q185 353 163 337Q168 306 193 295Z']
  :['Q358 307 358 337Q338 356 311 348','L210 348Q183 357 162 337Q163 310 193 295Z'];
 return 'M193 295 224 283'+neck+sleeve[0]+'L304 373Q260 389 216 373'+sleeve[1];
};
function dress([id,name,cat,pal,style,mark,texture]){
 const [a,b,trim,edge]=palettes[pal], skirt=skirts[style], top=dressBodice(style);
 const defs='<defs>'+gradient('skirt',a,b)+gradient('bodice',trim,a)+pattern(texture,trim,b)+'</defs>';
 let detail='';
 switch(style){
  case 'sun':detail=l('M183 475Q260 501 337 475',cream,5)+l('M221 401l-21 64m56-59-1 69m44-74 21 64',b,3.4)+badge(mark,283,439,.85,trim,edge)+badge(mark,227,449,.73,trim,edge);break;
  case 'mermaid':detail=p('M216 475q44 13 88 0l30 39q-15 7-30 20-23-3-44-20-20 17-42 20-13-11-31-20Z',trim,edge,3)+l('M238 488l-27 28m47-29v25m23-24 28 28',a,4)+badge('shell',260,370,.83,cream,edge);break;
  case 'ball':
  case 'royal':detail=p(style==='ball'?'M217 379q43 14 86 0 8 41 47 93-50 11-90-27-40 38-90 27 39-52 47-93Z':'M216 380q44 13 88 0 16 61 58 99-58 16-102-37-44 53-102 37 42-38 58-99Z',trim,edge,4)+l('M209 468l-26 47m54-44-14 55m37-64v69m23-60 14 55m14-58 26 47',cream,4)+bow(260,382,trim,edge);break;
  case 'long':detail=p('M215 379q44 20 88 0l-8 156q-34 13-68 0Z',b,edge,3)+l('M226 413l-28 105m93-105 30 105M262 407v118',a,4)+badge(mark,260,469,.9,gold,cream);break;
  case 'asym':detail=p('M216 377q40 12 88 0 0 22 17 51-47 52-126 40l-11-15q104-13 32-76Z',trim,edge,3.4)+l('M196 479q78 26 137-6',cream,4)+badge(mark,295,445,1.13,trim,edge);break;
  case 'tier':detail=l('M192 430q21 13 45 8 23 12 46 0 24 5 45-8m-145 32q24 16 50 9 27 14 53 0 24 7 50-9',trim,6)+badge(mark,221,439,.73,trim,edge)+badge(mark,294,458,.68,trim,edge)+badge(mark,251,478,.58,trim,edge);break;
  case 'overall':detail=l('M260 397v98m-65-19q62 17 130 0',cream,4)+pocket(280,409,trim,edge)+badge(mark,294,421,.58,b,cream);break;
  case 'tennis':detail=l('M225 391l-14 70m32-67-5 72m39-72 5 72m13-75 14 70M194 453q64 25 133 0',trim,4.3)+badge(mark,292,438,.63,cream,edge);break;
  case 'knit':detail=diamonds(260,426,trim,b)+diamonds(260,452,trim,b)+l('M204 488q56 13 112 0',trim,6);break;
  case 'coat':detail=l('M260 388v134m-45-80 21-13m70 13-21-13',trim,4)+buttons(270,402,gold,edge,6)+l('M198 503q64 17 126 0',cream,5);break;
  case 'wrap':detail=p('M300 385Q269 449 199 472l57 20q31-42 59-64Z',trim,edge,3.5)+l('M203 471q34-13 69-54M253 494q33-14 71-16',a,4)+bow(297,387,gold,edge);break;
  case 'petal':detail=p('M217 378q43 13 86 0 12 52 36 86-36 19-79-26-43 45-79 26 24-34 36-86Z',trim,edge,3.5)+l('M214 431q-11 29-25 44m116-44 25 44M260 449v43',cream,4)+badge(mark,260,430,.95,cream,edge);break;
  case 'shift':detail=pocket(274,419,trim,edge)+badge(mark,288,430,.55,b,cream)+l('M204 464q56 18 112 0',trim,5);break;
  case 'sailor':detail=l('M193 465q25 13 50 7 17 11 34 0 25 6 50-7m-132 11q24 15 48 8 17 9 34 0 24 7 48-8',trim,5)+l('M222 395l-15 61m88-61 16 61',a,4);break;
 }
 let art=defs+p(skirt,'url(#skirt)',edge,5.5)+(texture?p(skirt,'url(#fabric)'):'')+detail+p(top,'url(#bodice)',edge,5.4);
 if(style==='overall')art+=p('M216 287h14l10 37h40l10-37h14l2 85q-45 17-92 0Z',b,edge,3.7)+c(230,323,4,gold,edge)+c(290,323,4,gold,edge)+pocket(246,338,a,edge);
 else if(style==='sailor'||style==='shift'||style==='tennis')art+=p('M222 285 260 304 244 326 218 306Zm76 0-38 19 16 22 26-20Z',trim,edge,3.1)+(style==='sailor'?bow(260,323,b,edge):buttons(260,323,cream,edge,2));
 else if(style==='knit'||style==='coat')art+=p('M224 283q36 12 72 0l3 22q-39 13-78 0Z',trim,edge,3.5)+l('M172 373q14 8 31 5m115 0q17 3 31-5',cream,4.5)+(style==='coat'?buttons(267,322,gold,edge,3):diamonds(260,349,trim,b));
 else art+=l('M225 290q12 30 35 34 22-4 35-34M171 335q16 11 36 10m106 0q20 1 36-10',cream,4.3);
 if(style==='asym')art+=p('M286 296 301 285q5 31-12 55-14 18-39 31l-17-10q37-23 53-65Z',b,edge,3);
 if(style==='wrap')art+=l('M225 303q25 36 76 61m-5-65q-19 46-78 68',b,4.8);
 art+=p('M215 369q45 11 90 0l3 12q-48 15-96 0Z',trim,edge,3.4)+badge(mark,260,379,.52,gold,b);
 if(!['overall','knit','coat'].includes(style))art+=badge(mark,260,345,.88,b,cream);
 piece('F',id,'vestido',name,'Vestidos',season[cat],[115,267,290,305],art);
}
tops.forEach(row=>shirt('M',row));
girlTops.forEach(row=>shirt('F',row));
dresses.forEach(dress);
