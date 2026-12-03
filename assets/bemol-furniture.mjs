// Compact, front-facing furniture drawn for Celine World's cutaway homes.
const P=(d,f='none',s='none',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const R=(x,y,w,h,rx,f,s='none',stroke=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${stroke}"/>`;
const C=(x,y,r,f,s='none',stroke=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${stroke}"/>`;
const E=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const L=(d,s,w)=>P(d,'none',s,w);
const ink='#69545d', grain='#99735d', caramel='#c39771', wood='#e2bb93', cream='#fff1db';
const palette={
 berry:['#e5a6bf','#c479a0','#925c83','#f8d3dc','#ffedbf'],
 teal:['#8dc7c1','#65a9a7','#487980','#bbe4d8','#ffe7b7'],
 gold:['#e9be7a','#c99458','#946b52','#fae2b1','#fff2d7'],
 lilac:['#bbafe0','#9685c6','#715f98','#e7d8f6','#fff0ba'],
 sky:['#a8cde4','#73a4c9','#527990','#d7edf7','#ffe8a9'],
 sage:['#a9c69d','#7da879','#58775d','#dceaab','#fff0cf'],
};
const star='M0-8 2-3 8-2 3 2 4 8 0 5-5 8-4 2-8-2-2-3Z';
const heart='M0 8Q-12 1-8-5Q-4-9 0-4 4-9 8-5 12 1 0 8Z';
const at=(art,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const shadow=(w,y)=>`<g opacity=".16">${E(w/2,y,w*.47,3.7,'#786171')}</g>`;
const legs=(a,b,y,h=10)=>P(`M${a} ${y}h10l-3 ${h}h-7Zm${b-a} 0h-10l3 ${h}h7Z`,caramel,grain,2.4);
const g=(art,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false" preserveAspectRatio="none">${art}</svg>`;
const pattern=(motif,positions,color,scale=.65)=>positions.map(([x,y])=>at(P(motif,color),x,y,scale)).join('');
const stitch=(d,f)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/>`;
const sofa=([a,b,e,p,h],variant)=>g(
 shadow(180,80)+legs(18,162,66,12)
 +R(12,10,156,55,variant===1?19:26,a,e,3.5)+L('M25 20Q39 14 67 14m46 0q29 0 42 6',p,2.4)
 +R(24,20,65,34,11,p,e,2.3)+R(91,20,65,34,11,p,e,2.3)
 +(variant===2?pattern(heart,[[49,35],[66,35],[114,35],[131,35]],a,.55):[48,68,112,132].map(x=>C(x,35,1.8,e)).join(''))
 +R(11,51,158,20,9,b,e,3.5)+R(24,46,65,14,6,a,e,2.3)+R(91,46,65,14,6,a,e,2.3)
 +R(4,32,22,32,10,a,e,3)+R(154,32,22,32,10,a,e,3)
 +L('M10 40q4-6 10-2m140 0q6-4 10 2M29 64h120',p,2)
 +`<g transform="rotate(-12 37 39)">${R(27,29,19,18,5,h,e,2)}${stitch('M30 35v7q0 2 3 2h7',p)}</g>`
 +`<g transform="rotate(12 142 38)">${R(134,28,19,18,5,variant===1?'#efc0ab':h,e,2)}${at(P(variant===2?heart:star,p),143,37,.64)}</g>`,180,85);
const bed=([a,b,e,p,h],variant)=>{
 const board=variant===1?'M7 63V29Q7 9 29 5Q43 0 54 10V66Z':'M7 63V29Q7 6 30 6Q56 6 56 32V66Z';
 return g(shadow(184,83)+legs(15,169,70,11)+P(board,a,e,3.5)+L('M13 39V28q0-15 15-16',p,2.5)
 +R(11,43,163,33,9,wood,e,3.2)+R(16,34,156,32,10,cream,e,3)
 +P('M19 38Q26 31 38 33L61 37Q68 39 66 48L63 53Q50 56 24 53Q18 51 19 38Z',p,e,2.2)
 +stitch('M24 42q7-6 23-4l13 4',h)
 +P('M72 35Q124 28 170 35Q178 40 177 63L172 67Q128 76 73 68L66 64V42Z',a,e,2.6)
 +P('M67 41q7 6 13 0v25q-7 5-13-2Z',p,e,2)
 +P('M83 60q47 4 93-5l-3 12q-50 10-90 2Z',b)
 +(variant===0?pattern(star,[[94,45],[117,52],[143,43],[161,53]],h,.60):variant===1?stitch('M87 53q7-12 18 0t18 0 18 0 18 0',p):pattern(heart,[[96,46],[121,50],[145,43],[162,51]],h,.61))
 +stitch('M86 67q47 6 80-2',p),184,88);
};
const sparkle=(x,y,c)=>at(P(star,c),x,y,.48);
const wardrobe=([a,b,e,p,h],variant)=>g(
 shadow(96,147)+legs(13,83,133,11)
 +P(variant===0?'M6 134V27Q7 7 27 5H70Q88 8 90 27v107Z':'M6 134V20Q6 7 19 7h58q13 0 13 13v114Z',a,e,3.6)
 +R(12,25,72,94,7,b,e,2.9)+R(15,28,32,87,7,p,e,2.2)+R(49,28,32,87,7,p,e,2.2)
 +(variant===1?R(55,35,20,52,8,'#def5ed',e,2.1)+L('M58 60l13-13m-12 22 8-8',cream,2.2)+R(20,38,21,33,6,a,e,1.8):P('M22 69V52q0-14 9-14t9 14v17Zm34 0V52q0-14 9-14t9 14v17Z',a,e,2))
 +[41,55].map(x=>C(x,79,3.6,h,e)).join('')
 +R(13,120,70,15,4,a,e,2.4)+L('M40 126h16',e,2.7)
 +at(P(variant===0?heart:star,h,e,1.3),48,16,.73)+sparkle(30,17,cream)+sparkle(66,17,cream),96,152);
const dresser=([a,b,e,p,h],variant)=>g(
 shadow(106,91)+legs(12,94,78,11)+R(7,7,92,74,8,b,e,3)+R(4,6,98,13,5,variant?wood:a,e,3)
 +[23,42,61].map((y,i)=>R(14,y,78,16,4,i===1?a:p,e,2.4)+L(`M20 ${y+4}h18`,cream,1.6)+(variant?C(51,y+8,2.8,h,e):L(`M45 ${y+7}q8 7 16 0`,e,2))).join(''),106,96);
const coffee=([a,b,e,p,h],variant)=>g(
 shadow(130,64)+legs(19,112,36,24)+R(12,32,106,17,7,b,e,2.7)
 +P('M10 32q7-19 24-21h62q18 2 24 21l-5 7H16Z',variant?wood:p,e,3)
 +L('M18 30q12-9 28-10m15-2q30-1 45 8',cream,2.7)
 +(variant?L('M37 28q10-3 18-2m26 1 11 3',grain,1.4):pattern(star,[[41,26],[67,21],[89,29]],h,.65)),130,70);
// The dining slot replaces only the tabletop furniture art: the three seats
// and the serving anchors stay in the host table's own separate controls.
const dining=([a,b,e,p],variant)=>g(
 shadow(180,93)+P('M20 43h12l-4 44h-9Zm140 0h-12l4 44h9Z',variant?caramel:b,e,3)
 +P('M34 44h9l-3 35h-7Zm112 0h-9l3 35h7Z',variant?caramel:b,e,2)
 +P('M8 34 21 13q2-5 15-5h108q12 0 15 5l13 21v13H8Z',p,e,3.5)
 +P('M8 33q80 8 164 0v14q-84 8-164 0Z',variant?wood:a,e,3)
 +L('M25 26q25-5 52-5m18 1q37-2 60 6',cream,2.4),180,100);
const sideboard=([a,b,e,p,h])=>g(
 shadow(145,72)+legs(12,132,58,10)+R(7,10,131,51,7,b,e,3)
 +R(4,8,137,10,5,wood,e,2.8)+R(13,22,43,34,5,p,e,2.1)+R(89,22,43,34,5,p,e,2.1)
 +[22,40].map(y=>R(59,y,27,16,4,a,e,2.1)+L(`M66 ${y+8}h13`,e,2)).join('')
 +C(47,40,3,h,e)+C(98,40,3,h,e)+L('M21 30h12m80 0h11',cream,1.7),145,76);
const shelf=([a,b,e,p,h])=>g(
 R(5,9,111,84,9,b,e,3)+R(12,16,97,69,5,p,e,2)
 +R(17,30,9,16,2,a,e,1.6)+R(26,29,10,17,2,h,e,1.6)+R(37,33,8,13,2,wood,e,1.6)
 +P('M71 35h12l-2 11H73Z',caramel,e,2)+P('M77 35q-9-5-8-12 8 1 8 8 0-7 8-9 1 7-8 13Z','#8eae79',e,1.4)
 +R(11,47,99,6,2,a,e,2)+R(28,62,26,22,4,wood,e,2)
 +L('M36 67h10',cream,2)+R(65,68,32,15,3,h,e,1.9)+L('M75 73h10',e,1.8)
 +R(11,86,99,6,2,a,e,2),121,99);
const desk=([a,b,e,p,h])=>g(
 shadow(136,88)+P('M13 24h13l-3 57H12Zm111 0h-13l3 57h11Z',b,e,3)
 +R(79,23,37,43,6,a,e,2.6)+[30,47].map(y=>R(83,y,29,13,3,p,e,2)+L(`M92 ${y+6}h12`,e,1.8)).join('')
 +R(5,13,126,14,5,wood,e,3)+L('M13 17h110',cream,2)+C(66,20,2.1,h),136,92);
export const bemolFurniture=[
 ['sofa-nuvem','Sofá Nuvem de Amora','sofa',sofa,palette.berry,0],
 ['sofa-lagoa','Sofá Lagoa Serena','sofa',sofa,palette.teal,1],
 ['sofa-biscoito','Sofá Biscoito de Mel','sofa',sofa,palette.gold,2],
 ['cama-constelacao','Cama Constelação','bed',bed,palette.lilac,0],
 ['cama-lagoa','Cama Sonho de Lagoa','bed',bed,palette.teal,1],
 ['cama-bombom','Cama Bombom de Morango','bed',bed,palette.berry,2],
 ['roupeiro-caramelo','Guarda-roupa Doce de Leite','wardrobe',wardrobe,palette.gold,0],
 ['roupeiro-neblina','Guarda-roupa Neblina com Espelho','wardrobe',wardrobe,palette.sky,1],
 ['comoda-lilas','Cômoda Três Suspiros','dresser',dresser,palette.lilac,0],
 ['comoda-campo','Cômoda Casa de Campo','dresser',dresser,palette.sage,1],
 ['centro-luar','Mesa de centro Luar','coffeeTable',coffee,palette.lilac,0],
 ['centro-madeira','Mesa de centro Pão de Mel','coffeeTable',coffee,palette.gold,1],
 ['jantar-piquenique','Mesa de jantar Piquenique','diningTable',dining,palette.sage,0],
 ['jantar-bolacha','Mesa de jantar Baunilha','diningTable',dining,palette.gold,1],
 ['aparador-brisa','Aparador Brisa da Praia','sideboard',sideboard,palette.sky,0],
 ['estante-jardim','Estante Jardim de Histórias','shelf',shelf,palette.sage,0],
 ['escrivaninha-criativa','Escrivaninha Cantinho Criativo','desk',desk,palette.berry,0],
].map(([id,name,slot,draw,colors,variant])=>({id,name,category:'furniture',slot,art:draw(colors,variant)}));
