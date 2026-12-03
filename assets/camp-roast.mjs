const svgNS='http://www.w3.org/2000/svg';
const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const cap=(n,min,max)=>Math.max(min,Math.min(max,n));

function makeStick(scene){
 const root=document.createElement('span');
 root.className='camp-roast-prop';root.setAttribute('aria-hidden','true');
 root.innerHTML=`<svg xmlns="${svgNS}" height="30" viewBox="0 0 60 30" aria-hidden="true" focusable="false">
  <path class="camp-roast-stickline" fill="none" stroke="#725143" stroke-width="4" stroke-linecap="round"/>
  <path class="camp-roast-grain" fill="none" stroke="#c8946c" stroke-width="1.6" stroke-linecap="round"/>
  <g class="camp-roast-treat">
   <path d="M-10-9Q-10-13-6-14 3-16 9-12 13-10 13-5L12 7Q12 11 8 12-2 15-8 11-11 10-11 6Z" fill="#fff2dc" stroke="#9e6d59" stroke-width="2.15"/>
   <path d="M-8-8Q-7-12 0-12Q9-13 11-8L10-2Q4 2-8-1Z" class="camp-roast-toast" fill="#d9945f"/>
   <path d="M-5-8q4-2 9-1M-6 2v5q.5 1 2 2" fill="none" stroke="#fff9e8" stroke-width="2" stroke-linecap="round"/>
   <path d="M3-6l2 .8m-4 2 2 .6m4-3 1 .4" class="camp-roast-toast" fill="none" stroke="#a96c44" stroke-width="1.25" stroke-linecap="round"/>
  </g>
 </svg>`;
 scene.append(root);
 return root;
}

// Match local actor orientation when older mover transforms include a mirror.
function mirrored(actor){
 const style=getComputedStyle(actor),scale=style.scale;
 let flip=scale&&scale!=='none'&&Number.parseFloat(scale)<0;
 if(style.transform&&style.transform!=='none'){
  try{if(new DOMMatrixReadOnly(style.transform).a<0)flip=!flip;}catch(_){}
 }
 return flip;
}
const flameTarget=fire=>{
 const area=fire.querySelector('.camp-flame')?.getBoundingClientRect();
 if(area?.width&&area?.height)return {x:area.left+area.width*.45,y:area.top+area.height*.52};
 const r=fire.getBoundingClientRect();return {x:r.left+r.width*.50,y:r.top+r.height*.44};
};

/**
 * Begin a hand-attached toast animation. The controller owns timer, actor
 * position, eligibility and portable inventory. Always call the returned
 * cleanup before changing room, interrupting the roast, or finishing it.
 */
export function startCampRoast(scene,actor,fire,screenSide){
 if(!scene||!actor||!fire)return ()=>{};
 const motion=reduced(),stick=makeStick(scene),graphic=stick.firstElementChild;
 const shaft=graphic.querySelector('.camp-roast-stickline'),grain=graphic.querySelector('.camp-roast-grain'),treat=graphic.querySelector('.camp-roast-treat');
 const marker=document.createElement('i');marker.className='camp-roast-grip';marker.setAttribute('aria-hidden','true');
 let frame,start=null,stopped=false;
 actor.classList.add('cw-camp-roasting');
 const stop=()=>{
  if(stopped)return;stopped=true;cancelAnimationFrame(frame);stick.remove();marker.remove();
  actor.classList.remove('cw-camp-roasting');delete actor.dataset.campRoastSide;
 };
 const draw=t=>{
  if(stopped)return;
  if(!scene.isConnected||!actor.isConnected||!fire.isConnected){stop();return;}
  start??=t;
  const body=actor.getBoundingClientRect(),target=flameTarget(fire);
  const flip=mirrored(actor),right=screenSide==='right'||(screenSide!=='left'&&target.x>=body.left+body.width*.5);
  const side=right!==flip?'right':'left';
  actor.dataset.campRoastSide=side;
  let x,y;
  const canvas=actor.classList.contains('cw-modular')?actor.querySelector('.cw-modular-canvas'):null;
  const cr=canvas?.getBoundingClientRect();
  if(cr?.width){
   const cx=Number(canvas.dataset.campGripX),cy=Number(canvas.dataset.campGripY);
   if(Number.isFinite(cx)&&Number.isFinite(cy)){
    x=cr.left+cr.width*(flip?1-cx:cx);y=cr.top+cr.height*cy;
   }
  }else{
   const arm=actor.querySelector(side==='right'?'.player-arm.arm-b':'.player-arm.arm-a');
   if(arm){if(marker.parentNode!==arm)arm.append(marker);const r=marker.getBoundingClientRect();x=r.left;y=r.top;}
  }
  if(Number.isFinite(x)&&Number.isFinite(y)){
   const from=scene.getBoundingClientRect(),sx=from.width/(scene.offsetWidth||from.width),sy=from.height/(scene.offsetHeight||from.height);
   const px=(x-from.left)/sx,py=(y-from.top)/sy;
   const dx=(target.x-x)/sx,dy=(target.y-y)/sy;
   const actorH=body.height/sy;
   const length=cap(Math.hypot(dx,dy),actorH*.24,actorH*.78);
   const theta=Math.atan2(dy,dx)+(motion?0:Math.sin((t-start)/240)*.035);
   const unit=cap(actorH*.156,12,22)/26,drawLength=length/unit;
   stick.style.transform=`translate(${px}px,${py}px) rotate(${theta}rad)`;
   graphic.style.width=(drawLength+16)*unit+'px';
   graphic.style.height=30*unit+'px';
   graphic.style.top=-15*unit+'px';
   graphic.style.left=-2*unit+'px';
   graphic.setAttribute('viewBox',`0 0 ${drawLength+16} 30`);
   shaft.setAttribute('d',`M1 15Q${drawLength*.42} 18 ${drawLength} 15`);
   grain.setAttribute('d',`M2 15Q${drawLength*.42} 17 ${drawLength-4} 15`);
   treat.setAttribute('transform',`translate(${drawLength} 15) rotate(-3)`);
   stick.dataset.ready='true';
   if(t-start>1150)stick.classList.add('camp-roast-golden');
  }
  frame=requestAnimationFrame(draw);
 };
 frame=requestAnimationFrame(draw);
 return stop;
}
