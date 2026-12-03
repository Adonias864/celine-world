import {extraHomeModels,extraHomePalettes,extraHomeFacade} from "./house-expansion.mjs?v=215";
// Original modular illustrations. All models share a ground-level entry anchor;
// use homeArtIndex to translate a persisted house model ID.
const entry=Object.freeze({left:43.4,top:65,width:13.2,height:27.5});
export const houseModelInfo=Object.freeze([
 {name:"Vila Jasmin",theme:"jasmine",floors:1,porch:true,description:"Telhado lilás, varanda florida e janelas arredondadas."},
 {name:"Chalé do Bosque",theme:"forest",floors:1,porch:true,description:"Madeira mel, telhado verde alto e alpendre de madeira."},
 {name:"Casa da Maré",theme:"beach",floors:1,porch:true,description:"Madeira azul, varanda ensolarada e decoração praiana."},
 {name:"Sobrado Aurora",theme:"aurora",floors:2,porch:false,description:"Dois andares, tijolinho claro e um janelão de leitura."},
 {name:"Casa Pátio de Coral",theme:"coral",floors:1,porch:false,description:"Volumes modernos, teto reto e jardim cheio de folhagens."},
 {name:"Sobrado Brisa",theme:"breeze",floors:2,porch:true,description:"Sobrado costeiro com varanda no andar de cima."},
 ...extraHomeModels
].map(model=>Object.freeze({...model,door:entry})));

const palettes=[
 {wall:"#f9dacb",sun:"#ffe8d4",side:"#d4a9aa",edge:"#946b81",roof:"#a98bc1",roofDark:"#886aab",trim:"#fff3d9",door:"#a987b2",leaf:"#90b691"},
 {wall:"#eac394",sun:"#f6d8a8",side:"#bc906d",edge:"#876b64",roof:"#78a991",roofDark:"#568478",trim:"#fff0c5",door:"#8da391",leaf:"#79a68a"},
 {wall:"#bae2e4",sun:"#daf1e6",side:"#86bbbb",edge:"#6d9ea8",roof:"#e9aa8c",roofDark:"#c98981",trim:"#fff0d4",door:"#80b7bf",leaf:"#80b49d"},
 {wall:"#f3d8c8",sun:"#fff0db",side:"#d2a6a6",edge:"#a67d8d",roof:"#9c85bc",roofDark:"#7f699e",trim:"#fff0d6",door:"#bf91b1",leaf:"#93b58b"},
 {wall:"#edb7ab",sun:"#f5d2b9",side:"#c88e91",edge:"#a07583",roof:"#8ba393",roofDark:"#647f77",trim:"#fff1cf",door:"#9cad95",leaf:"#85aa9c"},
 {wall:"#d3e2df",sun:"#edf3dc",side:"#a7bdb7",edge:"#7c9a9b",roof:"#83aab9",roofDark:"#66899f",trim:"#fff2d6",door:"#79a6b1",leaf:"#88b69d"},
 ...extraHomePalettes
];
const T=(x,y)=>`transform="translate(${x} ${y})"`;
const rect=(x,y,w,h,r,color,stroke,sw=2.3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"${stroke?` stroke="${stroke}" stroke-width="${sw}"`:""}/>`;
const path=(d,fill,stroke,width=2.5)=>`<path d="${d}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`:""}/>`;
const line=(d,color,w=2)=>path(d,"none",color,w);
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const ellipse=(x,y,a,b,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;

function plant(x,y,p,flower=false,scale=1){
 return `<g transform="translate(${x} ${y}) scale(${scale})">${ellipse(0,24,20,4,"#79566d28")}
 ${line("M0 9V-19M0 1l-13-13m13 9 13-8",p.edge,1.8)}
 ${path("M0 0Q-19 1-19-11Q-11-17 0 0ZM0 4Q10-15 20-11Q20 1 0 4ZM0-5Q-9-18 0-27Q9-20 0-5Z",p.leaf)}
 ${flower?circle(-12,-10,3.8,"#ef9baf")+circle(0,-24,4.1,"#ffe29f")+circle(13,-9,3.7,"#f6b8c2"):""}
 ${path("M-13 10H13l-3 13Q0 28-10 23Z",p.side,p.edge,1.7)}${rect(-15,7,30,6,3,p.wall,p.edge,1.4)}${line("M-5 16v5m10-5v5",p.trim,1.2)}</g>`;
}
function tinyBloom(x,y){
 return `<g ${T(x,y)}>${line("M0 10V1m0 6L-4 4m4 3 4-3","#80a186",1.4)}${circle(0,0,3.6,"#f5abc2")}${circle(0,0,1.4,"#ffdf8b")}</g>`;
}
function windowBox(x,y,w,h,p,options={}){
 const {round=false,shutters=false,flowers=false,split=true}=options;
 const radius=round?Math.min(w*.39,h*.43):5;
 return `<g ${T(x,y)}>
 ${rect(3,4,w,h,radius,p.side)}
 ${shutters?rect(-10,5,9,h-3,2,p.roof,p.edge,1.5)+rect(w+1,5,9,h-3,2,p.roof,p.edge,1.5)+line(`M-8 13h5m-5 7h5m-5 7h5M${w+3} 13h5m-5 7h5m-5 7h5`,p.trim,.9):""}
 ${rect(0,0,w,h,radius,p.trim,p.edge)}${rect(4,4,w-8,h-8,Math.max(2,radius-4),"#94c9d6").replace("<rect ","<rect class='hm-glass' ")}
 ${path(`M5 ${h*.57}Q${w*.24} ${h*.32} ${w*.46} ${h*.59}Q${w*.75} ${h*.43} ${w-5} ${h*.59}V${h-5}H5Z`,"#b0cb9a")}
 ${path(`M7 ${h*.55}L${w*.48} 6h5L7 ${h*.7}ZM${w*.53} ${h-6}L${w*.89} ${h*.33}v8l-${w*.25} ${h*.5}Z`,"#e3f5ec9c")}
 ${split?line(`M${w/2} 4v${h-8}M4 ${h*.52}h${w-8}`,p.trim,2.4):line(`M4 ${h*.58}h${w-8}`,p.trim,2.5)}
 ${rect(-3,h-1,w+6,6,3,p.trim,p.edge,1.4)}
 ${flowers?path(`M-1 ${h+3}h${w+2}l-4 10H5Z`,p.side,p.edge,1.3)+tinyBloom(w*.22,h+2)+tinyBloom(w*.5,h)+tinyBloom(w*.76,h+2):""}</g>`;
}
function door(p){
 return `<g ${T(160,143)}>
 ${path("M-23 59V14Q-23-2 0-3Q23-2 23 14v45Z",p.trim,p.edge,2.5)}
 ${path("M-17 57V15Q-17 4 0 3Q17 4 17 15v42Z",p.door,p.edge,1.7)}
 ${path("M-11 29V16Q-11 9 0 8Q11 9 11 16v13Z","#91c3cd",p.edge,1.2).replace("<path ","<path class='hm-glass' ")}
 ${line("M0 9v19m-10-8h20","#faedd3",1.5)}
 ${path("M-10 38h20v13h-20Z",p.wall,p.edge,1.2)}
 ${circle(12,34,2.8,"#ffdd87")}
 ${rect(-27,56,54,6,3,p.side,p.edge,1.6)}${line("M-24 56h48",p.trim,1.5)}
 </g>`;
}
function light(x,y,p){
 return `<g ${T(x,y)}>${line("M0-9v6m-5 0H5",p.edge,2)}
 ${path("M-6-3H6l-2 12h-8Z","#ffe6a1",p.edge,1.6)}${line("M0 0v7",p.trim,1)}</g>`;
}
function siding(x,y,w,n,p,step=9){
 return Array.from({length:n},(_,i)=>line(`M${x+(i%3)*3} ${y+i*step}h${w-(i%3)*3}`,i%2?p.side+"95":p.edge+"55",1.2)).join("");
}
function shingle(x,y,w,n,color){
 return Array.from({length:n},(_,i)=>line(`M${x+i*4} ${y+i*6}q${w/2-i*4} 2 ${w-i*8} 0`,color,1.3)).join("");
}
function porch(p,x1,x2,y=141){
 const post=x=>rect(x,y,7,62,2,p.trim,p.edge,1.6)+rect(x-2,y+52,11,7,2,p.wall,p.edge,1.2);
 const rail=(a,b)=>rect(a,179,b-a,5,2,p.trim,p.edge,1.1)+Array.from({length:Math.max(0,Math.floor((b-a)/9)-1)},(_,i)=>line(`M${a+8+i*9} 184v12`,p.trim,2.4)).join("");
 return `${path(`M${x1-9} 195h${x2-x1+25}l9 10H${x1-15}Z`,p.wall,p.edge,2)}${rect(x1-15,204,x2-x1+40,5,2,p.side,p.edge,1.6)}
 ${line(`M${x1-5} 200h${x2-x1+21}`,p.trim,1.3)}
 ${post(x1)}${post(x2)}${rail(x1+7,128)}${rail(192,x2+1)}`;
}
function ground(p,kind){
 const sand=kind==="beach"||kind==="breeze"||kind==="river";
 return `${ellipse(159,205,144,10,"#79546931")}${ellipse(154,204,137,6,sand?"#eeddb2":"#c0caa6")}
 ${line("M30 210q21-3 34-1m191 1q19-1 30 0",sand?"#d5b992":"#96b391",2)}
 ${[17,26,280,288,300].map((x,i)=>ellipse(x,205+i%2,2+i%2,1.2,i%2?p.wall:p.leaf)).join("")}`;
}
function roof(x,y,w,h,p,peak=.48){
 return `${path(`M${x} ${y}L${x+w*peak} ${y-h}Q${x+w*peak+5} ${y-h-2} ${x+w*peak+9} ${y-h+3}L${x+w} ${y}l-10 10H${x+10}Z`,p.roofDark,p.edge,2.8)}
 ${path(`M${x+3} ${y-5}L${x+w*peak} ${y-h-3}q5-3 10 2L${x+w-5} ${y-5}q3 5-4 6H${x+7}q-6-1-4-6Z`,p.roof,p.edge,2.6)}
 ${line(`M${x+19} ${y-8}L${x+w*peak+3} ${y-h+5}`,p.trim+"95",2.4)}`;
}
function base(x,y,w,h,p){
 return `${path(`M${x+w} ${y}l18 12v${h-12}H${x+w}Z`,p.side,p.edge,2.5)}
 ${rect(x,y,w,h,7,p.wall,p.edge,2.7)}
 ${path(`M${x+2} ${y+h-8}h${w-4}v8H${x+2}Z`,p.side)}
 ${line(`M${x+4} ${y+12}v${h-27}`,p.sun,4)}`;
}
const decorDiamond=(x,y,p)=>`${path(`M${x} ${y-10}l12 10-12 10-12-10Z`,p.trim,p.edge,1.6)}${circle(x,y,3,p.roof)}`;
function jasmine(p){
 return base(48,103,218,101,p)+
 rect(213,68,20,42,4,p.side,p.edge)+rect(208,65,30,8,3,p.trim,p.edge)+
 roof(33,114,245,61,p)+
 roof(111,132,98,43,p,.45)+decorDiamond(159,104,p)+
 windowBox(63,135,49,39,p,{round:true,flowers:true})+
 windowBox(208,135,44,39,p,{round:true,flowers:true})+door(p)+
 porch(p,45,268,139)+
 path("M38 137H281l6 9q-124 5-254 0Z",p.roof,p.edge,2.2)+
 line("M52 138q-4 16 14 11 13 3 20-5 10 6 21-4m104 2q15 12 25 2 12 7 29-4","#efd5e6",1.6)+
 plant(37,178,p,true,.85)+plant(283,177,p,true,.88);
}
function forest(p){
 return base(57,86,197,118,p)+siding(60,112,191,9,p)+
 rect(212,40,20,55,3,p.side,p.edge)+rect(206,36,32,9,3,p.trim,p.edge)+
 roof(39,113,232,91,p,.44)+shingle(115,70,87,4,p.roofDark+"c0")+
 windowBox(131,61,34,25,p,{round:true})+
 path("M43 135q115-12 234 0l7 11H37Z",p.roof,p.edge)+
 line("M42 141h236",p.trim+"a0",1.6)+
 windowBox(75,151,38,31,p,{shutters:true})+
 windowBox(207,151,36,31,p,{shutters:true})+door(p)+porch(p,51,264,143)+
 light(132,158,p)+light(188,158,p)+
 plant(33,179,p,false,.87)+plant(287,179,p,false,.91);
}
function beach(p){
 return base(43,106,227,97,p)+siding(47,127,220,8,p,8)+
 path("M33 116 84 66h145l47 46 6 15H31Z",p.roofDark,p.edge)+
 path("M26 116 78 64q3-4 10-4h133q7 0 10 4l53 52q3 5-6 6H33q-7-1-7-6Z",p.roof,p.edge)+
 shingle(70,82,160,4,p.roofDark+"90")+
 line("M39 113l46-46h136",p.trim+"96",2.3)+
 windowBox(63,139,50,36,p,{round:true,shutters:true})+
 windowBox(209,139,43,36,p,{round:true})+door(p)+porch(p,45,270,138)+
 path("M35 132h240l8 9-7 7H42l-13-6Z",p.trim,p.edge)+
 Array.from({length:10},(_,i)=>path(`M${42+i*24} 134h9l3 11h-9Z`,i%2?"#edb18f":"#8dc5d1")).join("")+
 ellipse(282,204,8,3,p.side)+
 path("M279 197q-7-15-5-33 1-15 6-19 8 5 9 20 2 27-10 32Z","#f4ba82",p.edge,1.6)+
 line("M277 158q8 4 8 10m-8 5q6 2 8 8",p.trim,2)+plant(33,182,p,false,.72);
}
function aurora(p){
 return base(57,57,206,146,p)+siding(62,113,195,7,p,12)+
 rect(74,68,74,50,8,p.sun)+rect(165,66,80,52,7,p.sun)+
 path("M49 56h223l-16-32H66Z",p.roofDark,p.edge)+
 path("M48 53 65 21h190l17 32v6H48Z",p.roof,p.edge)+
 line("M61 48 74 26h173",p.trim+"95",2.3)+
 [72,90,108,126,144,162,180,198,216,234].map(x=>line(`M${x} 28l-6 21`,p.roofDark+"90",1.2)).join("")+
 rect(51,117,228,8,3,p.trim,p.edge,1.8)+
 windowBox(86,70,51,34,p,{round:true,flowers:true})+
 windowBox(176,70,62,34,p,{split:false})+
 path("M188 97v-9h13v9m3 0v-12h11v12m3 0v-9h11v9","#d1a9ba",p.edge,1.1)+
 windowBox(75,147,42,38,p,{round:true})+windowBox(201,147,48,38,p,{round:true})+
 door(p)+light(129,151,p)+light(190,151,p)+
 plant(46,180,p,true,.84)+plant(271,178,p,true,1);
}
function coral(p){
 return base(42,98,231,105,p)+
 rect(49,92,107,107,4,p.sun,p.edge,2.5)+
 path("M145 109h95v92h-95Z",p.wall)+
 siding(192,142,67,6,p,8)+
 path("M34 86H165l12 9v10H34Z",p.roofDark,p.edge)+rect(29,83,148,12,3,p.roof,p.edge)+
 path("M170 103h113l11 9v11H170Z",p.roofDark,p.edge)+rect(167,100,126,12,3,p.roof,p.edge)+
 path("M105 91v-8q11-13 31-4 9-14 31-1l4 5Z",p.leaf,p.roofDark,1.7)+
 windowBox(58,120,64,57,p,{split:false})+
 windowBox(208,139,49,40,p,{split:false})+door(p)+
 rect(119,145,8,28,4,p.edge)+rect(121,148,4,19,2,"#ffe5a5")+
 plant(38,177,p,false,1)+plant(272,172,p,true,1.18)+
 rect(59,187,65,11,5,p.side,p.edge,1.3)+line("M64 192h54",p.trim,1.5);
}
function breeze(p){
 return base(48,66,226,136,p)+siding(51,84,217,13,p,8)+
 path("M46 67 95 28h131l56 41Z",p.roofDark,p.edge)+
 path("M38 62 92 24q3-2 8-2h122q4 0 8 3l56 39q6 5-1 8H43q-8-1-5-10Z",p.roof,p.edge)+
 line("M48 63 97 28h126",p.trim+"95",2.5)+shingle(87,43,145,3,p.roofDark+"80")+
 windowBox(71,86,43,35,p,{round:true})+windowBox(204,84,44,37,p,{round:true})+
 path("M139 117V92q0-12 20-13 20 1 20 13v25Z",p.trim,p.edge)+rect(146,90,26,27,6,"#90bac9",p.edge,1.2)+
 rect(51,123,218,10,4,p.trim,p.edge)+
 line("M55 108h210M55 125v-15m210 15v-15",p.trim,3)+
 Array.from({length:18},(_,i)=>line(`M${62+i*11} 110v13`,p.trim,2.8)).join("")+
 rect(49,132,221,7,3,p.side,p.edge,1.6)+
 windowBox(66,155,53,29,p,{shutters:true})+windowBox(205,154,45,32,p,{flowers:true})+
 door(p)+light(128,153,p)+
 plant(35,176,p,false,.95)+plant(282,176,p,true,.9)+
 rect(178,130,22,7,3,p.side,p.edge,1.3)+
 path("M180 129q-2-13 4-13 4 3 3 9m3 4q-2-11 4-13 4 0 4 4l-5 9Z",p.leaf,p.edge,1.1);
}
const facades=[jasmine,forest,beach,aurora,coral,breeze];
const art={base,roof,rect,path,line,circle,ellipse,windowBox,door,light,siding,plant};
export function houseFacade(index=0){
 const i=Number.isInteger(Number(index))&&houseModelInfo[Number(index)]?Number(index):0;
 const model=houseModelInfo[i],p=palettes[i];
 return `<svg class="cw-house-facade cw-house-facade--${model.theme}" viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${ground(p,model.theme)}${facades[i]?.(p)??extraHomeFacade(i-facades.length,p,art)}</svg>`;
}
