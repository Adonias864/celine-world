// Original Bemol catalog illustrations. Standalone art, no external resources or shared SVG ids.
const p=(d,f='none',s='none',w=2.2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const r=(x,y,w,h,a,f,s='none',k=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
const c=(x,y,n,f,s='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${n}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const e=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const l=(d,s,w=2)=>p(d,'none',s,w);
const g=(body,cls)=>`<g class="${cls}">${body}</g>`;
const shift=(body,x,y)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 108" aria-hidden="true" focusable="false">${body}</svg>`;
const shadow=(n=42)=>e(64,99,n,5.2,'#46395626');
const cream='#f9ead1', white='#fff7e8', ink='#434660', creamGold='#f7cf8f';
const shell={
 rose:['#eac0c4','#c88f9c','#825b77','#fff0dc'],
 moss:['#bdd4ba','#8db7aa','#597e80','#f5efda'],
 sky:['#b7d8e1','#86b4c5','#557d98','#edf3df'],
 lilac:['#d9c9e6','#a99bc9','#73688d','#f5e0d9'],
 wheat:['#eed0a6','#caa578','#856551','#fff2d5'],
 coal:['#a3abc1','#666e8b','#484866','#dadfe9'],
};
const rivet=(x,y,outer,center)=>c(x,y,4.3,outer)+c(x,y,2,center);
const scene=(x,y,w,h,key)=>{const [bg,far,near,sun]=[
 ['#c6dce2','#9bb5ca','#77a3a5','#fff2bb'],['#ddc6dc','#baaacb','#9485ab','#f8cfb3'],
 ['#b9dbd4','#8abdb7','#719baf','#fff1b8'],['#aeb4d7','#838bb8','#6a75a1','#fde2a9'],
 ['#f0d3b3','#d6aab5','#a67f9a','#fff0b7'],['#c6d9d6','#a8b3ce','#839fa5','#f8d8a4'],
][key];return r(x,y,w,h,4,bg)+c(x+w*.72,y+h*.26,h*.131,sun)+p(`M${x+2} ${y+h*.60} Q${x+w*.21} ${y+h*.17} ${x+w*.47} ${y+h*.61} Q${x+w*.72} ${y+h*.37} ${x+w-2} ${y+h*.64}v${h*.24}h-${w-4}Z`,far)+p(`M${x+2} ${y+h*.72}q${w*.32} -${h*.24} ${w*.57} 0t${w*.39-4} -${h*.04}v${h*.25}h-${w-4}Z`,near)+l(`M${x+7} ${y+11}l${w*.14} -6`,white,2.8);};
function television(kind,tone,x,y,w,h,land){
 const [a,b,o,hi]=shell[tone], edge=y+h;
 const frame=kind==='curve'?p(`M${x} ${y+7}Q64 ${y-6} ${x+w} ${y+7} V${edge-6}Q64 ${edge+4} ${x} ${edge-6}Z`,b,o,3.2):r(x,y,w,h,kind==='retro'?10:5,a,o,3);
 const inset=kind==='retro'?16:kind==='frame'?9:6;
 const wi=w-inset-7, he=h-13;
 const body=frame+g(scene(x+7,y+6,wi,he,land),'bm-tv-screen')+(kind==='retro'?c(x+w-9,y+23,4.6,hi,o,1.6)+l(`M${x+w-11} ${y+33}v12m4-12v12`,o,1.5):dotRow(x+w-16,edge-3,2.5,o,2));
 const base=kind==='retro'?l('M57 28 47 12m14 15L74 12',o,2.6)+c(47,12,2.5,hi)+c(74,12,2.5,hi)+p(`M${x+12} ${edge}l-5 9h14l4-9m${w-32} 0 4 9h14l-5-9`,b,o,2)
 :kind==='frame'?p(`M${x+24} ${edge}l-10 15h7l14-15m${w-49} 0 13 15h7l-10-15`,b,o,2.2)
 :kind==='curve'?p(`M56 ${edge}h16l-1 12 15 4v4H42v-4l15-4Z`,a,o,2.6)
 :kind==='wall'?p(`M54 ${edge-2}h20v8H54Z`,b,o,2.2)+l(`M64 ${edge+7}v9q0 5 7 5`,o,2)
 :kind==='cinema'?p(`M${x+18} ${edge}l-11 16h17l6-16m${w-47} 0 6 16h17l-11-16`,b,o,2.3)
 :p(`M57 ${edge}h14v9h18v6H39v-6h18Z`,b,o,2.2);
 return svg(shadow(w*.47)+base+body);
}
const dotRow=(x,y,step,f,n=4)=>Array.from({length:n},(_,i)=>c(x+i*step,y,.9,f)).join('');
const fridge=(key)=>{const [a,b,o,h]=shell[key],retro=key==='rose';return svg(shadow(31)+p('M40 90v7m49-7v7',b,o,4.6)+r(35,8,59,85,retro?12:6,a,o,3)+r(40,13,49,retro?28:22,5,h)+r(40,retro?45:39,49,47,5,a)+l(`M36 ${retro?43:36}h57`,o,2)+l('M46 22h8m-8 36v12',o,3.2)+(retro?r(68,53,11,15,2,creamGold)+l('M71 57h5m-5 4h5',b,1.4):r(69,46,14,18,2,b,o,1.5)+p('M73 58q3 4 6 0l-3-5Z',h))+l('M45 17h39',white,2.5));};
const stove=()=>{const [a,b,o,h]=shell.coal;const burner=(x)=>e(x,28,10,4,o)+e(x,28,6,2,a);return svg(shadow(36)+l('M37 86v9m54-9v9',o,5)+r(31,29,66,61,6,a,o,3)+p('M31 32l8-13h50l8 13Z',b,o,2.5)+burner(48)+burner(78)+r(42,52,44,27,4,o)+r(47,57,34,16,3,'#bcb9d6')+l('M48 48h32',h,3)+l('m51 68 24-12',white,2.1)+[43,57,70,84].map(x=>rivet(x,39,o,creamGold)).join(''));};
const microwave=()=>{const [a,b,o,h]=shell.lilac;return svg(shadow(43)+l('M29 79v10m71-10v10',b,o,5)+r(20,30,88,54,8,a,o,3)+r(28,39,50,35,4,o)+r(33,44,40,25,3,'#a5b3d1')+l('m40 63 28-15',h,3)+l('M74 46v20',white,4)+r(85,40,16,10,2,'#858ab1')+l('M88 45h9',h,1.8)+c(93,63,6.5,b,o,2)+c(93,63,2.5,creamGold));};
const blender=()=>{const [a,b,o,h]=shell.rose;return svg(shadow(27)+r(41,72,46,23,7,a,o,2.8)+p('M45 26h37l-6 45H51Z','#b2d8de',o,2.7)+p('M51 52q10-8 25 0l-2 16H53Z','#e7aab7')+l('M82 32q15-4 12 10-2 8-14 8',o,3.1)+r(43,22,41,8,4,b,o,1.6)+r(58,16,12,7,2.5,h,o,1.2)+l('m52 34 3 13m12-12h8m-8 9h7',white,2.5)+rivet(64,83,o,creamGold));};
const mixer=()=>{const [a,b,o,h]=shell.moss;return svg(shadow(37)+p('M87 30q9 0 9 10v51H41v-8h40V47H47q-14 0-14-9 1-8 13-8Z',a,o,3)+l('M47 46v17m12-17v17',o,3)+p('M41 63h33l-5 14q-11 9-22 0Z',b,o,2.5)+l('M42 66h31',h,2.3)+c(83,39,3.1,creamGold)+l('M42 35h29',white,2.3));};
const airfryer=()=>{const [a,b,o,h]=shell.coal;return svg(shadow(29)+r(36,26,56,67,14,b,o,3)+r(41,32,46,18,7,a)+r(53,36,22,9,2,o)+l('M59 40h9',creamGold,2)+p('M44 54h40v21q0 10-10 10H54q-10 0-10-10Z',a,o,2.3)+r(58,58,12,18,4,o)+l('M61 62h6',h,2)+l('M44 40q0-5 5-5',white,2));};
const toaster=()=>{const [a,b,o,h]=shell.wheat;return svg(shadow(37)+l('M34 86v6m60-6v6',o,4)+p('M27 65q0-14 11-17h52q11 3 11 17v18q0 6-6 6H33q-6 0-6-6Z',a,o,2.8)+p('M37 50q-3-12 12-15 15 3 11 15m7 0q-3-12 12-15 15 3 11 15',b,o,2.5)+l('M36 57h56m-56 18h20',h,2.8)+l('M93 61v13m-9-9h16',o,2.3)+rivet(73,74,o,h));};
const coffee=()=>{const [a,b,o,h]=shell.rose;return svg(shadow(36)+p('M34 31q0-7 7-7h47q9 0 9 9v61H31v-8h9V46h-6Z',b,o,3)+r(40,29,50,18,5,a)+r(52,37,23,5,2,h)+c(83,38,2.8,creamGold)+r(81,52,13,28,3,'#b9d5d9',o,1.9)+p('M50 64h25l-3 18H54Z',h,o,2)+p('M74 66q11 0 7 8-2 4-8 3',h,o,2)+l('M61 47v12m-15 26h38',o,2.5)+l('M42 33h8',white,2.2));};
const purifier=()=>{const [a,b,o,h]=shell.sky;return svg(shadow(27)+r(41,24,46,69,8,a,o,3)+r(46,45,36,38,6,b,o,2)+p('M53 43v-5h20v5h-7v12',h,o,2.15)+p('M64 59q-4 5 0 8 4-3 0-8Z','#d4eff1')+p('M55 68h18l-2 12H57Z',h,o,1.7)+l('M48 31h33m-31 55h27',white,2.5));};
const speaker=()=>{const [a,b,o,h]=shell.coal;return svg(shadow(29)+r(42,19,44,74,8,b,o,3)+r(46,23,36,65,6,a,o,2)+g(c(64,42,12,o)+c(64,42,7,b)+c(64,42,3.6,h)+c(64,67,13,o)+c(64,67,8,b)+c(64,67,3.8,h),'bm-speaker-cone')+l('M49 27h27',white,2.2)+c(72,82,2,creamGold));};
const radio=()=>{const [a,b,o,h]=shell.wheat;return svg(shadow(43)+l('M84 46l13-29m-1 0h6',o,2.2)+p('M43 47q0-16 21-16t21 16',h,o,2.7)+r(23,44,82,43,8,a,o,3)+r(30,53,35,14,3,h,o,1.7)+l('M35 57h26m-23 3v4m8-4v4m8-4v4',b,1.7)+g(c(83,66,14,b,o,2)+c(83,66,8,o)+c(83,66,4,a),'bm-speaker-cone')+r(32,72,29,7,2,b)+c(40,75,1.75,creamGold));};
const fan=()=>{const [a,b,o,h]=shell.moss;const rotor=p('M66 47q-18 0-16-11 1-9 11-6 6 2 8 14m-4 3q4-18 15-16 9 3 3 12-4 6-16 7m-2-3q16 9 10 18-6 6-14-1-3-4 0-15',b,o,1.6);return svg(shadow(31)+p('M61 65h7l4 21h14v7H42v-7h15Z',a,o,2.5)+c(64,47,23,h,o,2.8)+g(rotor,'bm-fan-blades')+c(64,47,5,a,o,1.7)+c(64,47,18,'none',o,1.2)+l('M64 28v13m0 12v13M45 47h13m12 0h13',o,1.1));};
const lamp=()=>{const [a,b,o,h]=shell.lilac;return svg(shadow(27)+r(50,86,28,7,3,b,o,2)+l('M64 52v35m11-28v13',o,3)+c(75,73,2.5,creamGold)+p('M38 60l12-31h28l12 31Z',a,o,2.8)+e(64,60,24,4,h)+l('m51 35-6 17m32-17 6 17',white,2));};
const alarm=()=>{const [a,b,o,h]=shell.rose;return svg(shadow(33)+l('m44 77-7 13m47-13 7 13M64 32v-9',o,4)+p('M35 44q-6-9 3-15t15 1m22 0q6-7 15-1t3 15',a,o,2.6)+c(64,60,27,b,o,3)+c(64,60,21,h,o,2)+l('M64 48v12l9 5M64 42v3m0 30v3M46 60h3m30 0h3',o,2.1)+c(64,60,2.7,creamGold));};

const model=(id,name,category,slot,art,size=1,details)=>({id,name,category,slot,art,size,...(details?{details}:{})});
export const bemolElectronics=[
 model('tv','TV Essencial 32″','tv','tv',television('stand','coal',24,24,80,54,0),.91,'Tela compacta com base central.'),
 model('tv-retro','TV Retrô 14″','tv','tv',television('retro','rose',28,30,72,47,1),.73,'Antena, botões e pés arredondados.'),
 model('tv-wall','TV Slim 43″','tv','tv',television('wall','sky',17,23,94,56,2),1.02,'Moldura fina e visual de painel.'),
 model('tv-curve','TV Curva 48″','tv','tv',television('curve','lilac',12,22,104,55,3),1.13,'Tela curva com base arredondada.'),
 model('tv-frame','TV Moldura 50″','tv','tv',television('frame','wheat',12,18,104,61,4),1.18,'Madeira clara e pés de cavalete.'),
 model('tv-cinema','TV Cinema 65″','tv','tv',television('cinema','coal',6,13,116,65,5),1.37,'Tela panorâmica e pés laterais.'),
 model('fridge','Geladeira Brisa','kitchen','fridge',fridge('moss')),
 model('fridge-retro','Geladeira Retrô Rosa','kitchen','fridge',fridge('rose'),.95),
 model('stove','Fogão Quatro Bocas','kitchen','stove',stove()),
 model('microwave','Micro-ondas Lavanda','kitchen','microwave',microwave()),
 model('blender','Liquidificador Frutas','kitchen','blender',blender()),
 model('mixer','Batedeira Verde Menta','kitchen','mixer',mixer()),
 model('airfryer','Air Fryer Noturna','kitchen','airfryer',airfryer()),
 model('toaster','Torradeira Baunilha','kitchen','toaster',toaster()),
 model('coffee','Cafeteira Rosé','kitchen','coffee',coffee()),
 model('waterfilter','Purificador Água Clara','kitchen','waterfilter',purifier()),
 model('speaker','Caixa de Som Dupla','extras','speaker',speaker()),
 model('radio','Rádio Analógico','extras','radio',radio()),
 model('fan','Ventilador de Mesa','extras','fan',fan()),
 model('alarm','Despertador Rosado','extras','alarm',alarm()),
 model('lamp','Abajur Meia-lua','extras','lamp',lamp()),
];
