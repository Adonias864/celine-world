const art=(view,body)=>`<svg viewBox="${view}" aria-hidden="true">${body}</svg>`;
const food=art("0 0 72 42",`
<ellipse cx="36" cy="36" rx="32" ry="5" fill="#ab7488" opacity=".32"/>
<path d="M4 21h64l-8 13q-2 5-7 5H19q-5 0-7-5Z" fill="#ee9cae" stroke="#885875" stroke-width="2.5"/>
<ellipse cx="36" cy="21" rx="31" ry="8" fill="#fff1cc" stroke="#885875" stroke-width="2.5"/>
<g class="ps-kibble" fill="#c38254" stroke="#9a5d49" stroke-width="1.6"><circle cx="23" cy="20" r="4"/><circle cx="30" cy="16" r="4.2"/><circle cx="39" cy="19" r="4"/><circle cx="47" cy="16.5" r="3.8"/><circle cx="53" cy="21" r="3.4"/></g>
<path d="M20 31q16 6 32 0" stroke="#ffd9d9" stroke-width="2" fill="none" stroke-linecap="round"/>`);
const bathBack=art("0 0 112 58",`
<path d="M13 45h87l-6 6H20Z" fill="#ab7fa4" opacity=".25"/>
<path d="M75 29V11q0-7 7-7h13q5 0 5 5v4h-9" fill="none" stroke="#728da8" stroke-width="4" stroke-linecap="round"/>
<path d="M8 28q0-7 11-9h76q10 2 10 9v13H8Z" fill="#fef1d8" stroke="#5e7e91" stroke-width="2.5"/>
<path d="M11 30q0-5 8-5h74q8 0 8 5v8H11Z" fill="#b9e4ec"/>
<g class="ps-tub-water" fill="none" stroke="#94d5e5" stroke-width="2" stroke-linecap="round"><path d="M75 31q6 4 12 0t11 0m-79 1q6 3 12 0t10 0"/><path d="M90 17l-3 8m7-8-3 7"/></g>`);
const bathFront=art("0 0 112 58",`
<path d="M20 47v6m69-6v6" stroke="#677e95" stroke-width="4" stroke-linecap="round"/>
<path d="M7 31h100l-9 15q-4 5-12 6H25q-7 0-12-6Z" fill="#aad8d0" stroke="#5e7e91" stroke-width="2.5"/>
<path d="M6 27h101q3 0 3 3t-3 3H6q-3 0-3-3t3-3Z" fill="#fbf1da" stroke="#5e7e91" stroke-width="2.5"/>
<path d="M23 42q14 4 29 3m13 0 11-1" fill="none" stroke="#eaf8e8" stroke-width="2.2" stroke-linecap="round"/><path d="M88 38l2 3 3 1-3 1-2 3-1-3-3-1 3-1Z" fill="#fff0ae"/>`);
const ball=art("0 0 36 36",`<circle cx="18" cy="18" r="14" fill="#e69fb5" stroke="#8454a2" stroke-width="2.6"/><path d="M8 9q2 12 19 19M6 19q13-4 18-13" fill="none" stroke="#fff1bb" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="13" r="2.1" fill="#ffe8f3"/>`);
const mark=art("0 0 36 36",`<path d="M18 31C7 22 3 17 5 11q4-9 13-1 9-8 13 1c2 6-2 11-13 20Z" fill="#eeaac7" stroke="#98638e" stroke-width="2.2"/><path d="M10 13q1-3 4-3" stroke="#ffecdb" stroke-width="2.4" stroke-linecap="round"/>`);
const durations={feed:2250,wash:2600,play:2350,walk:1450};
const running=new WeakMap();

function piece(className,markup){
 const el=document.createElement("span");el.className=className;el.innerHTML=markup;return el;
}
export function stopPetCare(scene){
 const show=running.get(scene);if(!show)return;
 running.delete(scene);clearTimeout(show.timer);show.el.remove();
 show.token.classList.remove("ps-pet-on-stage");
}
export function playPetCare(scene,token,mode){
 if(!Object.hasOwn(durations,mode)||!token?.isConnected)return;
 const model=token.querySelector(".cw-pet-art");if(!model)return;
 stopPetCare(scene);
 const r=token.getBoundingClientRect(),b=scene.getBoundingClientRect();
 if(!r.width||!b.width)return;
 const caller=mode==="walk";
 const px=caller?Math.max(25,Math.min(b.width-25,r.left+r.width/2-b.left)):b.width*.49;
 const from=caller?(px>b.width*.54?-1:1)*Math.min(96,b.width*.18):Math.max(-b.width*.37,Math.min(b.width*.37,r.left+r.width/2-b.left-px));
 const stage=document.createElement("div");stage.className="ps-show";stage.dataset.psShow=mode;stage.setAttribute("aria-hidden","true");
 stage.style.left=px+"px";stage.style.setProperty("--ps-show-time",durations[mode]+"ms");
 stage.style.setProperty("--ps-show-entry",from+"px");stage.style.setProperty("--ps-show-face",from>0?-1:1);
 stage.append(piece("ps-show-shadow",""));
 if(mode==="feed")stage.append(piece("ps-show-bowl",food));
 if(mode==="wash")stage.append(piece("ps-show-tub-back",bathBack));
 if(mode==="play")stage.append(piece("ps-show-ball",ball));
 const moving=piece("ps-show-pet",""),figure=piece("ps-show-figure","");
 figure.append(model.cloneNode(true));moving.append(figure);stage.append(moving);
 if(mode==="wash")stage.append(piece("ps-show-tub-front",bathFront));
 if(mode==="walk"||mode==="feed")stage.append(piece("ps-show-heart",mark));
 const particles=piece("ps-show-particles","");
 for(let i=0;i<(mode==="wash"?10:7);i++){
   const p=document.createElement("i");p.style.setProperty("--i",i);p.style.setProperty("--dx",((i%5-2)*(mode==="wash"?12:9)+(i>4?5:0))+"px");p.style.setProperty("--rise",(-15-i%4*7)+"px");particles.append(p);
 }
 stage.append(particles);
 token.classList.add("ps-pet-on-stage");scene.append(stage);
 const timer=setTimeout(()=>{if(running.get(scene)?.el===stage)stopPetCare(scene);},durations[mode]+80);
 running.set(scene,{el:stage,timer,token});
}
