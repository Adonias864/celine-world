// Original façades with the same ground-level entry and footprint as the first collection.
const models=[
 ["Casinha Cogumelo","mushroom",1,false,"Telhado de cogumelo, paredes de creme e um jardim de conto de fadas.",["#fae4c9","#e0b2a5","#a87083","#e79aa9","#ba718a","#fff1d6","#ab97bd","#8eae85"],["#f5e0dc","#ecd4b8","#dcaab0","#ab738e"],"🍄"],
 ["Estufa Botânica","greenhouse",1,false,"Um janelão de estufa e trepadeiras sobre a ala de vidro.",["#d7e8c6","#aac6a4","#6a927e","#8cb7aa","#5e9587","#f6ebce","#86a18b","#75a679"],["#e4eed5","#e3d4ad","#a2cbbb","#6c9a85"],"🌿"],
 ["Casa Pipa","kite",1,true,"Telhado colorido em diagonal e uma varanda pequena com móbile de pipa.",["#f7dda3","#dbac8a","#a47681","#eda68b","#cc7c86","#fff3d9","#83aaa9","#94b282"],["#f8edc8","#ead6ae","#e8a78b","#ad7f75"],"🪁"],
 ["Cabana do Rio","river",1,true,"Cabana de madeira sobre um deque baixinho, com remos na parede.",["#e9c29a","#c59280","#876c77","#8ca8be","#637e9d","#fff0ca","#78a2ac","#799f8e"],["#e4ece4","#dfbf9e","#8dc0c4","#638f9e"],"🐟"],
 ["Casa Girassol","sunflower",1,true,"Uma varanda com toldo listrado e uma janela que parece um girassol.",["#ffdfa0","#e0b184","#a47b75","#daa36c","#bc8565","#fff1ce","#9fba8b","#95b178"],["#ffedc8","#efdaad","#e6bc71","#a57856"],"🌻"],
 ["Casa do Chá","teahouse",1,false,"Espiral de telhas, painéis quadriculados e lanternas na entrada.",["#efc5b8","#ce9e9f","#886876","#819ea3","#5b7f89","#fff1d2","#b6868f","#9caf91"],["#f6e1dc","#e5ceb4","#c49eac","#967688"],"🍵"],
 ["Loft Grafite","loft",2,false,"Tijolinhos claros, janelas de ateliê e um mural pintado na fachada.",["#e6c3b4","#bb999b","#846e80","#a98eae","#7e718f","#f8e9d4","#89aaa6","#8eab95"],["#ece1ec","#e6ceb7","#baa0c5","#8b7299"],"🎨"],
 ["Sobrado Arco-Íris","rainbow",2,true,"Duas alas arredondadas, varanda no alto e arcos de cores suaves.",["#f3d9e2","#cfa7c7","#967593","#bd9fce","#947cab","#fff1dc","#dda1b4","#8eb7a6"],["#f5e2ed","#e6d2bf","#bba9d5","#9578af"],"🌈"],
 ["Observatório Lunar","moon",2,false,"Torre azul com cúpula de observação e detalhes de lua e estrelas.",["#c8d6ec","#94aacb","#687899","#8f97c9","#6476a9","#ffefd9","#9ca1cf","#8aaea4"],["#e1e5f7","#dcd0bb","#a5afd9","#707eaf"],"🌙"],
 ["Palacete Rosé","palace",2,true,"Duas torres delicadas, varanda central e jardim de rosas.",["#f1c3d1","#d49bb9","#a27196","#c68eae","#a673a1","#fff0d9","#c291bb","#91b190"],["#f6dfe8","#ecd2b9","#dda6c0","#a6769d"],"👑"],
];
export const extraHomeModels=models.map(([name,theme,floors,porch,description])=>({name,theme,floors,porch,description}));
export const extraHomeInteriors=Object.fromEntries(models.map(([,theme,,, ,,[wall,floor,accent,edge],icon])=>[theme,{wall,floor,accent,edge,icon}]));
export const extraHomePalettes=models.map(([, , , , ,[wall,side,edge,roof,roofDark,trim,door,leaf]])=>({wall,sun:trim,side,edge,roof,roofDark,trim,door,leaf}));

export function extraHomeFacade(index,p,art){
 const {base,roof,rect,path,line,circle,ellipse,windowBox:win,door,light,siding,plant}=art;
 const trim=p.trim,edge=p.edge,accent=p.roof,shadow=p.roofDark;
 const sill=(x,y,w)=>rect(x,y,w,7,3,trim,edge,1.8);
 const rail=(x,y,w)=>sill(x,y,w)+Array.from({length:Math.floor((w-8)/11)},(_,i)=>line(`M${x+7+i*11} ${y-16}v16`,trim,3)).join("")+rect(x,y-20,w,5,2,p.side,edge,1.5);
 const dot=(x,y)=>circle(x,y,2.4,trim);
 const pots=(one=1,two=1)=>plant(38,180,p,true,one)+plant(280,180,p,true,two);
 const steps=()=>rect(125,202,70,6,3,p.side,edge,1.5)+rect(118,208,84,4,2,p.wall,edge,1.3);
 const bloom=(x,y,d=1)=>`<g transform="translate(${x} ${y}) scale(${d})">`+Array.from({length:8},(_,i)=>`<ellipse rx="5" ry="10" cy="-10" transform="rotate(${i*45})" fill="#ffdc7c" stroke="#c99c6d" stroke-width="1.3"/>`).join("")+circle(0,0,9,"#ba8371")+dot(-2,-2)+"</g>";
 const awning=(x,y,w,n)=>path(`M${x} ${y}h${w}l8 16q-3 9-12 7H${x-4}q-9-1-7-8Z`,trim,edge,2)+Array.from({length:n},(_,i)=>path(`M${x+i*w/n} ${y+1}h${w/(n*2)}l${i>=n/2?5:-5} 20h-${w/(n*2)+2}Z`,accent)).join("");
 switch(index){
 case 0: return base(60,108,194,96,p)+
 path("M31 112Q54 67 91 52Q159 16 222 52Q265 71 284 112Q285 130 256 132Q160 142 56 132Q27 129 31 112Z",shadow,edge,3)+
 path("M33 111Q59 71 100 53Q162 27 223 55Q262 74 280 111Q219 129 160 127Q86 132 33 111Z",accent,edge,2.6)+
 [[85,96,15,9],[124,63,14,8],[170,65,20,11],[213,94,17,10],[247,105,8,5],[119,108,8,4]].map(([x,y,a,b])=>ellipse(x,y,a,b,"#ffe6dc")).join("")+
 win(76,146,43,35,p,{round:true,flowers:true})+win(199,146,43,35,p,{round:true,flowers:true})+door(p)+steps()+pots(.82,.82)+
 path("M23 188q11-16 22 0ZM258 199q9-15 19 0Z","#f4b6a9",edge,1.3)+line("M34 188v8m233 3v5",edge,2);
 case 1: return base(48,116,218,87,p)+base(177,83,82,119,p)+
 path("M168 93 213 47q5-5 11 0l54 47Z",trim,edge)+
 path("M178 90 218 53l42 37Z","#a4d3cc",edge,2)+line("M217 54v35m-21-9h44",trim,2)+
 rect(182,95,76,91,4,p.leaf,edge)+win(188,98,64,79,p,{split:false})+
 line("M208 103v69m23-69v69",trim,2)+
 roof(38,118,146,38,p,.32)+win(60,130,59,48,p,{flowers:true})+sill(54,186,74)+
 path("M202 167q-11-26 7-39 7 11 2 24 10-18 22-17-2 16-14 20 18-4 21 4-14 14-29 6Z","#78ab81",edge,1.5)+
 line("M263 188q21-38 4-64 17-17 7-37",p.leaf,4)+[108,124,144,161].map((y,i)=>ellipse(271+(i%2)*5,y,7,4,p.leaf)).join("")+
 door(p)+light(181,139,p)+pots(.84,.94);
 case 2: return base(49,103,224,101,p)+
 path("M39 115 100 46l181 58 12 16H36Z",shadow,edge,3)+
 path("M36 109 99 39l185 62 6 11H39Z",accent,edge,2.7)+
 path("M100 41l-8 66H40Z","#dca8b7")+path("M101 43l84 28-25 36H93Z","#eabe80")+path("m185 71 97 33-122 3Z","#89bdb5")+line("M41 108h244",trim,3)+
 path("M77 64l10-17 14 20-14 12Z","#f6d781",edge,1.5)+line("M87 78q-5 11 4 17t-3 15",trim,2)+
 win(59,134,56,46,p,{round:true})+win(203,135,55,36,p,{shutters:true})+door(p)+
 rect(190,127,79,8,4,trim,edge)+rect(193,136,5,63,2,p.side,edge,1.4)+rect(263,136,5,63,2,p.side,edge,1.4)+rail(197,190,64)+steps()+plant(34,182,p,true,.9);
 case 3: return ellipse(160,207,126,11,"#a5ced1")+line("M42 210h21m166 4h30m19-8h12",trim,2)+
 base(58,107,201,90,p)+siding(61,123,194,7,p,9)+
 path("M45 115 68 71h187l24 44Z",shadow,edge,2.7)+path("M43 109 64 66h190l24 43Z",accent,edge,3)+
 line("M54 102h213M68 78h184",trim+"ad",2)+
 rect(49,195,228,9,3,p.side,edge)+[54,88,230,269].map(x=>rect(x,198,9,13,2,p.side,edge,1.4)).join("")+
 win(70,128,48,42,p,{round:true})+win(215,129,37,35,p,{round:true})+
 path("M196 180l10-34 2-8q4-7 7 0l-3 13-13 31Z","#dca086",edge,1.4)+
 door(p)+rail(60,190,65)+rail(219,190,55)+steps()+plant(46,183,p,false,.68);
 case 4: return base(54,106,215,98,p)+roof(44,108,231,56,p,.47)+
 rect(56,117,207,72,7,p.wall,edge,1.6)+
 awning(49,118,222,7)+
 rect(55,140,6,64,2,trim,edge,1.4)+rect(258,140,6,64,2,trim,edge,1.4)+
 win(68,148,46,33,p,{flowers:true})+win(207,148,41,33,p,{flowers:true})+
 bloom(155,87,1.28)+bloom(39,173,.62)+bloom(282,176,.72)+
 line("M39 184v17m243-14v14",p.leaf,3)+door(p)+steps();
 case 5: return base(50,109,213,94,p)+
 path("M25 119Q56 108 69 83q77 21 169 0 17 23 57 35-43 11-123 6H58Q36 124 25 119Z",shadow,edge,3)+
 path("M29 113Q58 99 67 76q77 20 172 0 18 23 52 35-43 11-123 8H58Z",accent,edge,2.7)+
 line("M40 109q112 6 239 0M64 94q92 14 191 0",trim+"a4",2)+
 [62,207].map(x=>win(x,139,49,44,p,{split:true})+line(`M${x+10} 145v31m19-31v31m13-31v31`,trim,1.5)).join("")+
 door(p)+light(126,146,p)+light(194,146,p)+
 path("M32 200q-4-10 4-22 8 1 9 9 6-6 13-3-1 12-10 16Z",p.leaf,edge,1.5)+plant(277,181,p,false,.85)+steps();
 case 6: return base(52,63,218,140,p)+base(47,72,92,130,p)+
 rect(45,57,229,13,4,accent,edge)+rect(48,53,222,7,3,trim,edge)+
 siding(145,79,114,13,p,9)+
 win(62,80,65,62,p,{split:false})+win(161,81,93,44,p)+
 line("M79 86v48m25-48v48m81-47v32m47-32v32",trim,2)+
 path("M197 174q11-28 29-27 2 14 14 9l12-3-10 21-21 8Z","#d798b7",edge,1.5)+
 path("M195 187q11-22 42-13l14-7-6 15-19 10Z","#7fb4a3",edge,1.5)+
 [dot(207,158),dot(244,146),dot(252,182)].join("")+
 rect(64,151,59,35,4,p.side,edge)+win(68,152,50,29,p,{split:false})+
 door(p)+light(186,149,p)+pots(.76,.82);
 case 7: return base(62,61,194,142,p)+
 path("M51 203V112a47 47 0 0 1 94 0v91ZM174 203V104a50 50 0 0 1 100 0v99Z",p.wall,edge,2.8)+
 path("M52 112a45 45 0 0 1 90 0M177 105a47 47 0 0 1 94 0",accent,edge,2)+
 path("M129 57a30 30 0 0 1 60 0v15h-60Z",p.side,edge,2)+
 line("M140 61a19 19 0 0 1 38 0",trim,3)+
 ["#e5a6ba","#eccc8c","#9dc4af"].map((c,i)=>line(`M${134+i*5} 90a${27-i*5} ${24-i*4} 0 0 1 ${54-i*10} 0`,c,3.7)).join("")+
 win(69,108,50,34,p,{round:true})+win(201,102,51,39,p,{round:true})+
 rail(189,143,71)+win(68,159,45,30,p,{round:true})+win(211,159,37,29,p,{flowers:true})+
 door(p)+steps()+pots(.76,.78);
 case 8: return base(54,126,210,77,p)+base(107,72,109,132,p)+
 path("M101 76a60 60 0 0 1 120 0Z",accent,edge,3)+
 path("M150 74q-1-40 12-57 14 15 16 57Z",shadow,edge,2)+
 line("M130 54q8-20 22-29",trim,3)+
 path("M157 19q-6-7-1-13 1 7 10 7-4 7-9 6Z","#ffdb94",edge,1.5)+
 sill(102,76,120)+win(136,93,48,42,p,{round:true})+
 roof(43,127,69,29,p,.43)+roof(213,127,64,29,p,.67)+
 win(64,148,41,37,p,{round:true})+win(217,148,34,36,p,{round:true})+
 line("M194 97v10m-5-5h10M120 114v9m-4-4h8",trim,2)+
 door(p)+light(125,148,p)+pots(.8,.82);
 case 9: return base(64,90,190,112,p)+base(48,76,60,126,p)+base(211,76,58,126,p)+
 path("M42 83q21-18 36-55 12 37 36 55ZM204 83q22-18 36-55 12 37 36 55Z",accent,edge,2.7)+
 line("M52 78q16-15 25-40m138 40q16-18 24-40",trim,2)+
 circle(78,27,3.3,"#ffda91")+circle(240,27,3.3,"#ffda91")+
 path("M106 89q26-34 53-32 25-2 53 32Z",shadow,edge,2.7)+
 win(136,87,46,44,p,{round:true})+rail(113,133,94)+
 win(56,95,44,34,p,{round:true})+win(218,95,43,34,p,{round:true})+
 win(59,151,37,33,p,{round:true,flowers:true})+win(222,151,33,33,p,{round:true,flowers:true})+
 door(p)+light(129,151,p)+light(191,151,p)+steps()+pots(.82,.85);
 default:return "";
 }
}
