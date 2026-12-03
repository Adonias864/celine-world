// Original paired footwear for the Celine Boutique. Shoes use the same two
// rig slots as the existing wardrobe: trouser cuffs still paint over the shoes.
const W=86,H=119,Y=473;
const path=(d,fill='none',stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ell=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,r,c,s='none',n=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${n}"/>`;
const g=(x,y,a)=>`<g transform="translate(${x} ${y})">${a}</g>`;
const glint=(d,c)=>path(d,'none',c,2.5);
const sole=(p,which='normal')=>{
 const d=which==='flat'?'M8 99Q35 107 79 98l-1 8q-37 10-66 4Q6 108 8 99Z':
  which==='platform'?'M7 94q33 7 74-1l-2 15q-36 13-68 6Q5 112 7 94Z':
  'M7 96q32 12 74-2l-2 11q-38 13-68 6Q5 109 7 96Z';
 return path(d,p.sole,p.ink,3.6)+glint(which==='platform'?'M12 106q30 6 62-5':'M13 104q28 7 60-4',p.detail);
};
function badge(kind,c,ink){
 switch(kind){
 case 'star':return path('m0-7 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z',c,ink,1.1);
 case 'heart':return path('M0 6Q-10 0-6-4q3-3 6 1 3-4 6-1Q10 0 0 6Z',c,ink,1.1);
 case 'leaf':return path('M-5 6Q-9-8 6-7 9 4-5 6Zm1-1L3-4',c,ink,1.1);
 case 'moon':return path('M2-7Q-8-8-7 2q2 8 11 5 4-2 5-6Q0 6 2-7Z',c,ink,1.1);
 case 'lightning':return path('m2-8-8 10h5l-2 6L8-3H2Z',c,ink,1.1);
 case 'shell':return path('M0 7Q-9 4-8-1q1-3 4-1 0-6 4-2 4-4 4 2 3-2 4 1Q9 4 0 7Z',c,ink,1.2)+path('M-4 0l3 5m5-5-3 5','none',ink,.8);
 case 'paw':return ell(0,2,5,4,c,ink,1)+ell(-5,-4,2,2.6,c,ink,.8)+ell(0,-6,2,2.8,c,ink,.8)+ell(5,-4,2,2.6,c,ink,.8);
 case 'flower':return [[0,-5],[5,-1],[3,4],[-3,4],[-5,-1]].map(([x,y])=>ell(x,y,3,3,c,ink,.7)).join('')+ell(0,0,2.4,2.4,'#ffdc8d',ink,.8);
 case 'bow':return path('M0 0q-10-9-10 1 1 7 10 0 9 7 10 0 0-10-10-1Z',c,ink,1.15)+ell(0,0,2.7,3,'#ffe2a4',ink,.9);
 case 'square':return rect(-5,-5,10,10,2,c,ink,1.3)+rect(-2,-2,4,4,1,'none',ink,.8);
 case 'wave':return path('M-8 4Q-2-8 4-3 0 0 3 1 6 3 8 0 5 8-8 4Z',c,ink,1.1);
 case 'stripe':return path('M-6 5 0-5h4L-2 5Z M1 5l6-10h3L4 5Z',c,ink,.85);
 case 'cloud':return path('M-6 4q-5-2-2-5 1-2 4-1 1-6 6-4 4 0 4 5 5 0 4 4-1 3-16 1Z',c,ink,1.05);
 case 'crown':return path('m-7 5-1-10 5 4 3-6 3 6 5-4-1 10Z',c,ink,1);
 case 'rivet':return ell(0,0,3.7,3.7,c,ink,1.1)+ell(-.5,-.5,1.1,1.1,'#fff3d3');
 default:return ell(0,0,4,4,c,ink,1);
 }
}
const ankle=(p,d)=>path(d,p.detail,p.ink,2.9);
const uppers={
 runner:p=>path('M7 89q2-9 17-13l14-4 6-16q12-8 25 0l8 17q8 5 5 19-1 8-10 10-39 11-58 3Q6 102 7 89Z',p.main,p.ink,4.2)+path('M11 90q13-8 28-4 7 1 8 12-22 7-37 3Z',p.panel,p.ink,2.2)+ankle(p,'M44 57q12-7 25 0l3 6q-16 3-29 0Z')+path('M40 88q24-16 36-11l4 8q-16 8-36 11Z',p.accent,p.ink,2)+path('M42 67l18 4m-20 2 17 4m-21 2 17 3','none',p.light,2.9),
 skate:p=>path('M6 87q4-13 24-12l9-20q18-8 34 3l5 18q5 4 5 14l-1 11q-36 12-69 4Q5 102 6 87Z',p.main,p.ink,4.4)+path('M40 59q17-7 33 4l2 13q-24-8-42 12Z',p.panel,p.ink,2.5)+path('M9 87q10-6 22-5l-1 14-21 1Z',p.detail,p.ink,2.3)+path('M36 74l20 5m-16-12 19 5m-23 9 15 3','none',p.light,3)+glint('M51 94q13-6 25-6',p.detail),
 court:p=>path('M7 90q2-11 22-15 11-6 16-20 13-8 25 1l9 19q6 5 3 22-17 13-67 9Q6 102 7 90Z',p.main,p.ink,4)+path('M10 88q15-9 27-7 8 1 9 11-7 7-36 7Z',p.panel,p.ink,2.1)+path('M39 78q17-19 37-7l4 13q-17-2-30 11Z',p.accent,p.ink,2.2)+path('M45 65l13 6m-17 1 14 6m-18 2 14 6','none',p.light,3)+ell(14,93,1,1.3,p.ink)+ell(20,91,1,1.3,p.ink)+ell(26,89,1,1.3,p.ink),
 high:p=>path('M8 90q8-11 25-13l5-38q12-9 35-2l-1 35q12 10 10 25-20 15-65 9Q6 104 8 90Z',p.main,p.ink,4.3)+ankle(p,'M38 40q17-9 35-3v8q-17 0-36 5Z')+path('M8 92q14-6 27-6l4 10q-12 8-31 5Z',p.panel,p.ink,2.2)+path('M39 61l24 3m-25-10 24 4m-25 11 24 4m-26 4 22 3','none',p.light,3)+glint('M74 57v15l4 9',p.detail),
 hiker:p=>path('M6 93q2-11 20-14 10-2 10-12l2-31q16-8 35 1l1 33q10 13 8 27-5 12-68 10Q6 106 6 93Z',p.main,p.ink,4.4)+path('M38 35q17-7 35 2l1 13q-18 3-37 0Z',p.panel,p.ink,2.6)+path('M10 91q6-7 19-7l12 9q-4 10-30 9Z',p.accent,p.ink,2.2)+path('M41 56l21 5m-22 2 21 6m-23 2 20 7','none',p.light,3.1)+path('M64 72l8 7m-8 2 10 8','none',p.detail,2.6),
 chelsea:p=>path('M7 92q3-11 22-14l6-5 3-43q14-6 36 0l-1 44q10 10 10 24l-5 8-65 2Q5 107 7 92Z',p.main,p.ink,4.5)+path('M62 33h11l-1 42q-9 1-14-6V43Z',p.accent,p.ink,2.6)+path('M63 43v25m6-29-1 31','none',p.detail,1.4)+glint('M43 34q6-3 16-1m-9 9q-7 20-3 38m-31 13q7-5 16-5',p.detail)+path('M66 30v-9q4-4 8 0v9Z',p.panel,p.ink,2.2),
 wellie:p=>path('M7 93q5-12 24-13l4-7-1-54q19-5 41 0l-3 54q11 10 10 24-3 10-15 11l-53 1Q5 107 7 93Z',p.main,p.ink,4.3)+ankle(p,'M34 20q16-6 41-1l-1 9q-21-2-40 1Z')+glint('M43 33v31m-24 28q5-3 11-3m38-11 7 11',p.light)+path('M37 68q19 6 35 1l1 7q-24 8-38 1Z',p.panel,p.ink,1.8),
 snow:p=>path('M7 96q4-15 25-17l4-48q17-13 39-1l-2 45q9 8 9 23l-8 10-60 1Q6 107 7 96Z',p.main,p.ink,4.5)+path('M36 31q4-9 10-7 5-7 12-3 8-5 17 7l-1 15q-5 6-11 2-5 5-11 0-7 4-16-2Z',p.panel,p.ink,2.8)+path('M37 55q14 5 36-2m-36 17q14 6 36-1','none',p.detail,2.5)+path('M13 92q10-7 22 0l3 8q-10 4-25 2Z',p.accent,p.ink,2.4),
 oxford:p=>path('M7 90q4-12 23-15l13-13q16-10 30 0l5 13q8 11 4 24-25 11-66 8Q6 105 7 90Z',p.main,p.ink,4)+path('M8 91q8-10 20-9 10 0 17 9l-2 8q-14 9-33 2Z',p.panel,p.ink,2.6)+path('M42 74q16-13 31-3l4 12q-19-7-29 9Z',p.accent,p.ink,1.9)+path('M39 78l15 2m-11-7 15 2m-11-7 15 2','none',p.light,2.6)+path('M14 93q8-6 22-3','none',p.ink,1.7),
 loafer:p=>path('M7 91q1-13 18-15l15-3 6-10q15-6 25 2l7 12q8 10 4 22-27 13-67 8Q7 105 7 91Z',p.main,p.ink,4)+path('M14 93q6-15 30-12l7 8q-5 13-35 13Z',p.panel,p.ink,2.5)+path('M34 84q18-11 41-9l4 8q-22 3-35 12Z',p.accent,p.ink,2.6)+path('M19 94q11-7 24-5','none',p.light,2),
 ballet:p=>path('M8 95q2-11 15-11l22 1q15-20 29-16l6 14 1 15q-22 13-63 10Q9 107 8 95Z',p.main,p.ink,4)+path('M19 92q6-5 23-2 18-20 32-17l1 9q-18 3-29 16-15 3-24-2Z',p.panel,p.ink,2.4)+path('M13 100q13 4 33 0m2-12 15-14','none',p.detail,2.3),
 mary:p=>path('M7 91q4-14 21-15l14-1q17-11 29-8l7 12q7 11 2 22-39 11-63 7Q6 105 7 91Z',p.main,p.ink,4.3)+path('M31 83q17-11 36-12l7 9q-17 7-32 15Z',p.panel,p.ink,2.3)+path('M34 87q18-7 38-17l4 6q-19 11-34 19Z',p.accent,p.ink,1.95)+glint('M15 91q6-6 16-7',p.detail),
 heel:p=>path('M8 95q4-10 16-10l17 2q13-16 20-23 6-7 12-3l7 8q4 10-4 16h-9l-7 19q-16 8-44 7Q7 109 8 95Z',p.main,p.ink,4.1)+path('M68 83h11l-2 24q0 4-7 3Z',p.accent,p.ink,2.8)+path('M20 91q12-5 24 1 8-9 21-18l3 4q-13 11-20 21-17 6-27 2Z',p.panel,p.ink,2.2)+glint('M12 101q9 3 19 1',p.detail),
 espadrille:p=>path('M7 91q3-10 14-12l22-4 7-12q14-6 26 3l3 15q6 8 2 20-31 12-65 8Q6 106 7 91Z',p.main,p.ink,4)+path('M43 82q14-17 34-11l3 9q-17-1-29 14Z',p.panel,p.ink,2.2)+path('M12 86q10-5 22-4m-18 12q10-7 22-5','none',p.detail,1.9)+path('M10 99q33 10 70-4l-1 10q-40 14-68 7Z','#e9c795',p.ink,2.6)+path('m14 103 7 7 7-6 8 5 8-6 7 3 8-6 7 3 8-5','none','#ad865b',2),
 slipper:p=>path('M6 91q4-17 24-18 12 0 19 10 14-5 26-3l7 12-3 12q-31 12-66 8Q5 109 6 91Z',p.main,p.ink,4)+path('M40 89q19-12 38-8l3 9q-24 7-39 9Z',p.panel,p.ink,2.4)+path('M9 90q20-12 33 0l-1 9q-17 4-33 1Z',p.accent,p.ink,2.2)+glint('M11 92q10-6 19-5',p.detail),
 mule:p=>path('M7 91q4-13 24-14 10 1 16 8 11-8 26-7l7 9q6 9 0 16-38 12-66 8Q6 107 7 91Z',p.panel,p.ink,4)+path('M7 96q1-18 19-18 19-4 28 9l-6 15q-15 8-39 1Z',p.main,p.ink,2.8)+glint('M15 91q10-8 25-4',p.detail)+path('M51 100q13-7 27-7','none',p.light,2.8),
 sandal:p=>path('M7 92q0-9 13-12l20 1q8-7 27-5 12 1 15 14 3 11-10 15-35 11-58 6Q5 107 7 92Z',p.panel,p.ink,3.8)+path('M13 88q9-6 16-5l20 16-6 5Q23 95 13 88Zm19-6q9-6 16-5l17 15-6 7Z',p.main,p.ink,2.4)+path('M53 76q4-11 14-10 13 2 12 21l-5 2q-5-15-16-7Z',p.accent,p.ink,2.7)+glint('M12 103q21 4 40-2',p.light),
 slide:p=>path('M7 93q4-12 20-13 15 4 22 1l16-5q16 1 17 15 3 11-11 16-39 12-58 4Q6 109 7 93Z',p.panel,p.ink,3.9)+path('M18 88q9-13 26-8 13 3 19 15l-10 8q-19-12-35-9Z',p.main,p.ink,2.8)+path('M25 87q10-5 19-3 8 2 12 7','none',p.detail,2.5)+glint('M12 102q12 4 24 3m31-24 7 3',p.light),
 flip:p=>path('M7 94q3-12 22-13l21 2q11-8 22-7 11 3 10 16 1 9-10 14-28 11-59 6Q5 108 7 94Z',p.panel,p.ink,3.8)+path('M21 89q21-3 29 10 7-12 20-15','none',p.ink,9)+path('M21 89q21-3 29 10 7-12 20-15','none',p.main,6)+glint('M13 102q11 5 27 4',p.light),
 cleat:p=>path('M6 88q6-14 25-14l8-15q18-12 35 0l4 18q7 7 4 20-31 10-68 8Q6 103 6 88Z',p.main,p.ink,4.1)+path('M7 91q13-17 33-12 11 10 23 7l14-7 4 12q-18 13-72 10Z',p.accent,p.ink,2.1)+path('M39 70l19 5m-15-11 18 5','none',p.light,2.8)+path('m12 107 2 6h7l1-5m10 1 2 5h7l2-6m16-3 2 5h6l2-7','none',p.ink,3),
 platform:p=>path('M7 88q2-12 18-13l13-2 8-22q15-6 28 4l2 20q6 7 5 18-27 15-66 11Q6 102 7 88Z',p.main,p.ink,4.2)+path('M9 92q16-10 29-6l6 8q-10 9-33 8Z',p.panel,p.ink,2.1)+path('M40 79q15-16 35-9l3 9q-20-1-30 13Z',p.accent,p.ink,2.2)+path('M45 61l16 4m-21 7 19 4','none',p.light,3)
};

const everyday='Dia a dia',party='Festa',beach='Praia',sport='Esporte',rain='Chuva',winter='Frio',sleep='Pijama';
// slug, displayed name, construction, occasion, main / panel / accent / ink / sole, emblem.
const womens=[
 ['bailarina_cetim','Sapatilhas cetim rosé','ballet',party,'#d882a8 #ffeee4 #c07898 #765065 #f4d8c9','bow'],
 ['bailarina_mel','Sapatilhas mel e pérola','ballet',party,'#dda75a #fff3d8 #f0c875 #80603f #f2d5ac','rivet'],
 ['mary_lilas','Sapatos boneca lilás','mary',everyday,'#a486c8 #f6dbe9 #745991 #5e466f #efdfec','heart'],
 ['mary_rubi','Sapatos boneca rubi','mary',party,'#b74d64 #fde1c9 #e58a92 #6f3648 #f5c2b4','square'],
 ['mary_jasmin','Sapatos boneca jardim de jasmim','mary',party,'#82be9f #f7ebd4 #518f78 #496b61 #fae8c7','flower'],
 ['salto_ceu','Saltinhos céu de abril','heel',party,'#70b3d5 #e0f4f6 #4787a7 #456482 #d7f3f4','cloud'],
 ['salto_dourado','Saltinhos baile dourado','heel',party,'#c99957 #ffeab9 #996947 #714e43 #efcd91','crown'],
 ['mocassim_sorvete','Mocassins sorvete de amora','loafer',everyday,'#9d708f #d8afcc #e5b176 #67445e #efc6ae','square'],
 ['oxford_telha','Oxfords terracota rosé','oxford',everyday,'#be7869 #e7b2a0 #9b605c #6e4a48 #e4be9e','leaf'],
 ['tenis_neve_rosa','Tênis pista de neve rosa','runner',sport,'#e7adb8 #f9ede8 #a1ccc4 #79546a #fdf0df','heart'],
 ['tenis_cometa','Tênis cometa de brilhinho','runner',sport,'#737faf #a8add5 #d89dc3 #4c4b71 #f0e0ec','star'],
 ['tenis_maracuja','Tênis maracujá e violeta','court',sport,'#edc47a #fff0d1 #a784c3 #886975 #f9e7d0','lightning'],
 ['tenis_pomar','Tênis de quadra pomar','court',sport,'#9aca9d #f0efd5 #e4848e #597956 #f7e8c8','leaf'],
 ['tenis_jardim','Tênis de skate jardim lilás','skate',everyday,'#aa95ce #d0e5d9 #e7bfca #6a5c83 #f3e8dd','flower'],
 ['tenis_morango','Tênis cano alto morango','high',sport,'#d96882 #fff2d5 #ebaba9 #8a445b #ffe2c9','leaf'],
 ['tenis_galaxia','Tênis cano alto galáxia','high',everyday,'#686795 #bd9ee1 #efb7cb #45375d #e8d5f4','moon'],
 ['plataforma_romance','Tênis plataforma romance','platform',everyday,'#d486a3 #f7e6ef #a581b6 #7f547a #f9e7dd','bow'],
 ['plataforma_luz','Tênis plataforma luz de neon','platform',sport,'#856481 #cebcdf #acd9b9 #51455e #f2cfe1','lightning'],
 ['bota_cacau','Botinhas cacau com creme','chelsea',winter,'#925e56 #d7a397 #e3bfa4 #644842 #efd1ad','rivet'],
 ['bota_hortensia','Botinhas hortênsia','hiker',winter,'#7788b7 #bfc5eb #a986bb #575275 #f5e2ce','flower'],
 ['bota_pelucia_coelho','Botinhas de pelúcia lavanda','snow',winter,'#a387c4 #f3e5ee #c09ac2 #65547b #ead6e6','paw'],
 ['galocha_ensolarada','Galochas nuvem ensolarada','wellie',rain,'#eec26a #fff4cf #bd8d6c #897041 #f8dda4','cloud'],
 ['galocha_pitaya','Galochas pitaya com estrelas','wellie',rain,'#d77e9e #f5bcca #edb44f #814761 #f9ccda','star'],
 ['sandalia_concha','Sandálias conchas da maré','sandal',beach,'#74adb1 #d1e9dc #e7b17f #4d777d #f2e1bf','shell'],
 ['sandalia_festa','Sandálias douradas de festa','sandal',party,'#d49e5a #f3d9ae #a77762 #795847 #fff1d0','square'],
 ['slide_borboleta','Slides rosa laço de cetim','slide',beach,'#dc92b5 #fde7e9 #c59cc7 #80536e #fff1de','bow'],
 ['chinelo_manga','Chinelos manga com coração','flip',beach,'#ecad62 #ffe4ad #e58d7e #896148 #fff0c7','heart'],
 ['alpargata_mare','Alpargatas azul da maré','espadrille',beach,'#719ba9 #bfdad1 #7cb4b7 #4f7281 #efd09b','wave'],
 ['pantufa_gatinha','Pantufas gatinha sonolenta','slipper',sleep,'#bfa8dc #f6e9f2 #dfbfdc #736086 #eddce9','paw'],
 ['mule_pessego','Mules pêssego acetinado','mule',everyday,'#de9f86 #fbe1c9 #d18292 #8b5a56 #f2d4b1','flower']
];
const mens=[
 ['tenis_turquesa','Tênis turquesa de corrida','runner',sport,'#54a8aa #c2ece1 #2b726e #3f6165 #f0ecda','wave'],
 ['tenis_geo','Tênis geométrico grafite','runner',sport,'#64647c #babdd0 #eeaf68 #454457 #ede5d7','lightning'],
 ['tenis_ambar','Tênis pista âmbar','runner',sport,'#dc9954 #f4d79b #678784 #73574a #f7e9d2','stripe'],
 ['quadra_azul','Tênis de quadra azul clube','court',sport,'#6d9ac7 #eaf3ea #456d9f #445b7e #fff0d6','star'],
 ['quadra_limao','Tênis de quadra limão fresco','court',sport,'#b2c675 #e6edb4 #5b987d #54715b #f6ebc9','leaf'],
 ['skate_tijolo','Tênis de skate tijolo','skate',everyday,'#b86a5c #e2a890 #5f8a92 #774746 #f1d9b9','square'],
 ['skate_oceano','Tênis de skate oceano profundo','skate',everyday,'#5593af #95bdc6 #dfa873 #375a74 #f3e1bf','wave'],
 ['cano_musgo','Tênis cano alto musgo','high',everyday,'#7e9b79 #d5dab2 #ac986e #4f6355 #f2e5bd','leaf'],
 ['cano_estrela','Tênis cano alto estrela azul','high',sport,'#566aa7 #8fa6db #e6bf75 #3e4974 #eee5d7','star'],
 ['plataforma_onda','Tênis plataforma onda azul','platform',everyday,'#608cb0 #b6dcea #799685 #405a72 #f1ead5','wave'],
 ['trilha_pedra','Botas trilha das pedras','hiker',winter,'#84796c #a2a996 #b59275 #575850 #ede3c6','rivet'],
 ['trilha_jatoba','Botas trilha jatobá','hiker',winter,'#a77856 #d2a271 #8a9e7b #664b3c #ead3ad','leaf'],
 ['chelsea_chocolate','Botas Chelsea chocolate','chelsea',everyday,'#80564c #c48a68 #674946 #503b3c #e9c5a1','square'],
 ['chelsea_marinho','Botas Chelsea marinho','chelsea',party,'#516487 #abb7d3 #48506c #3c455e #d9c9b7','rivet'],
 ['galocha_pato','Galochas amarelo patinho','wellie',rain,'#e5b657 #f9e9ac #a2c29e #775e45 #f9dda4','cloud'],
 ['galocha_verde','Galochas folhas da chuva','wellie',rain,'#729885 #b1c9a2 #84c0ba #466962 #e7e8bc','leaf'],
 ['bota_neve','Botas neve casca de pinhão','snow',winter,'#ae806d #ead5b9 #718f81 #705746 #edcda7','moon'],
 ['oxford_cafe','Oxfords café de domingo','oxford',party,'#9f674d #c98d67 #834e41 #68463d #e9c099','rivet'],
 ['oxford_cinza','Oxfords cinza e pérola','oxford',party,'#7b7a8a #b5b3c4 #5d6b81 #514d60 #e3d6cf','square'],
 ['loafer_lounge','Mocassins verde lounge','loafer',party,'#5f896f #9bbd97 #dbaa62 #3d6556 #efd9ab','square'],
 ['loafer_mesa','Mocassins caramelo mesa de chá','loafer',everyday,'#b78658 #e0ae7b #a46347 #745140 #edcfa9','rivet'],
 ['sandalia_trilha','Sandálias trilha de verão','sandal',beach,'#718a74 #d9d2a7 #967953 #4e6555 #eee0ba','leaf'],
 ['sandalia_azul','Sandálias azul piscina','sandal',beach,'#58a8b7 #ace0d7 #42919d #416c7c #e2efdb','wave'],
 ['slide_grafite','Slides grafite duas faixas','slide',beach,'#687183 #c5c7d0 #8daeb6 #444b61 #e1dfd6','stripe'],
 ['chinelo_laguna','Chinelos toranja da lagoa','flip',beach,'#dd936d #c2e3d5 #6d9389 #675969 #fae2bb','wave'],
 ['alpargata_flor','Alpargatas listras de areia','espadrille',beach,'#b49973 #e9d5af #8cb9ae #7b6a53 #f3dfad','stripe'],
 ['pantufa_urso','Pantufas urso do bosque','slipper',sleep,'#b08064 #e2bb96 #a59166 #715446 #ead4b5','paw'],
 ['mule_noite','Mules índigo da noite','mule',everyday,'#606e9b #bcc7d9 #92a8a5 #464d70 #e9e2d1','moon'],
 ['chuteira_laranja','Chuteiras laranja furacão','cleat',sport,'#df8353 #efaf78 #6da59a #754e4e #edd9b8','lightning'],
 ['chuteira_verde','Chuteiras verde campeonato','cleat',sport,'#6b9772 #acbf88 #dba960 #486452 #eeebcb','star']
];

const emblemPin={
 runner:[63,86],skate:[64,90],court:[65,84],high:[63,51],hiker:[57,44],chelsea:[54,63],
 wellie:[57,47],snow:[54,59],oxford:[28,91],loafer:[52,87],ballet:[26,91],mary:[51,83],
 heel:[35,95],espadrille:[27,88],slipper:[27,88],mule:[25,89],sandal:[40,94],slide:[41,90],
 flip:[49,98],cleat:[61,88],platform:[65,88]
};
function makeShoe(row,sex,side){
 const [key,name,shape,occasion,colors,emblem]=row;
 const [main,panel,accent,ink,soleColor]=colors.split(' '),p={main,panel,accent,ink,sole:soleColor,detail:'#fff5dc',light:'#fff7e5'};
 const [bx,by]=emblemPin[shape];
 const symbol=g(bx,by,badge(emblem,shape==='slide'||shape==='mary'?soleColor:'#ffdd9a',ink));
 const lower=shape==='espadrille'||shape==='heel'?'':sole(p,['platform','snow'].includes(shape)?'platform':['mary','ballet','loafer','sandal','flip','slide','slipper','mule'].includes(shape)?'flat':'normal');
 // Draw lugs last, since part raster stacking otherwise hides their top.
 const lugs=['cleat','hiker','snow'].includes(shape)?path('M18 109v4m12-3v4m11-5v4m12-6v4m12-6v3','none',p.ink,2.6):'';
 const left=uppers[shape](p)+lower+lugs+symbol;
 const x=side==='esquerdo'?183:261;
 const body=side==='esquerdo'?left:`<g transform="translate(${W} 0) scale(-1 1)">${left}</g>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`;
 const part='sapato_'+side;
 return {
   id:`${sex==='M'?'mens1_':''}cb_${key}_${part}`,part,name,category:'Sapatos',
   collection:'Lojinha da Celine',boutiqueOnly:true,occasion,
   geometry:{x,y:Y,w:W,h:H,px:50,py:10},image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 };
}
export const boutiqueShoes=[...womens.flatMap(row=>['esquerdo','direito'].map(side=>makeShoe(row,'F',side))),
 ...mens.flatMap(row=>['esquerdo','direito'].map(side=>makeShoe(row,'M',side)))];
