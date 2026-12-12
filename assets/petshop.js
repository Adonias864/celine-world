import {shopCounter} from "./shop-counter.mjs?v=267";
const svg=(body,view='0 0 32 32')=>`<svg viewBox="${view}" aria-hidden="true" focusable="false">${body}</svg>`;
const paw='<g fill="currentColor"><ellipse cx="7" cy="13" rx="3.6" ry="4.6" transform="rotate(-24 7 13)"/><ellipse cx="13" cy="8" rx="3.4" ry="4.8"/><ellipse cx="20" cy="8" rx="3.4" ry="4.8" transform="rotate(15 20 8)"/><ellipse cx="26" cy="13" rx="3.2" ry="4.2" transform="rotate(26 26 13)"/><path d="M6 23c0-3 6-10 10-10s10 7 10 10c0 4-4 6-10 3-6 3-10 1-10-3Z"/></g>';
const icons={
 paw:svg(paw),
 feed:svg('<path fill="#fbbd7e" stroke="#794f65" stroke-width="2" d="M5 17h22l-3 10H8z"/><path fill="#ffe7b2" stroke="#794f65" stroke-width="2" d="M7 17q0-6 6-5 2-6 7-1 6-1 6 6Z"/><path stroke="#fff1d6" stroke-width="2" d="M10 22h12"/>'),
 wash:svg('<path fill="#8ed7dd" stroke="#547c87" stroke-width="2" d="M4 15h24l-3 10H7Z"/><path fill="#f9f8ef" stroke="#547c87" stroke-width="2" d="M6 14q-1-6 6-6 6-7 11 0 5 0 4 6Z"/><circle fill="#fcf7ff" stroke="#86aacd" cx="23" cy="5" r="2"/><path stroke="#547c87" stroke-width="2" stroke-linecap="round" d="m9 25-1 2m15-2 1 2"/>'),
 walk:svg('<path fill="none" stroke="#7b5c9f" stroke-width="4" stroke-linecap="round" d="M8 23c-5-2-4-10 2-10h10c5 0 8-5 4-8s-10 1-8 6l4 10"/><circle cx="21" cy="24" r="4" fill="#ffd697" stroke="#7b5c9f" stroke-width="2"/>'),
 play:svg('<circle cx="16" cy="16" r="11" fill="#ef9eb7" stroke="#87526b" stroke-width="2"/><path d="M9 7q0 15 15 17M7 18q11-4 15-11" stroke="#fff0d5" stroke-width="3" fill="none"/>'),
 heart:svg('<path fill="currentColor" d="M16 27C6 20 2 16 4 10c2-5 9-6 12 0 3-6 10-5 12 0 2 6-2 10-12 17Z"/>')
};
export const petFacade=svg(`
<g stroke="#625177" stroke-width="2.5" stroke-linejoin="round">
 <ellipse stroke="none" fill="#87a890" opacity=".35" cx="127" cy="194" rx="115" ry="6"/>
 <path fill="#e5d0ed" d="M18 67h217v125H18z"/>
 <path fill="#fff0d6" d="M27 80h199v108H27z"/>
 <path fill="#f6c6d2" d="M14 69V49q0-14 15-14h195q15 0 15 14v20z"/>
 <path fill="#b4dfd2" d="M45 38q9-24 26-24h111q17 0 26 24v19H45z"/>
 <path fill="#fdf5e7" d="M60 26h134v25H60z"/>
 <path fill="#e391ad" d="M14 66h225l10 22q0 13-15 13-13 0-19-8-9 15-23 4-12 8-24-2-12 10-25 0-12 10-24 0-14 10-25 0-12 10-25 0-10 10-22 1-12 9-23-3-5 8-14 7Q2 100 5 87z"/>
 <path fill="#fff0da" stroke="none" d="M34 69h17l-6 23q-8 9-18 4zm38 0h18l-2 23q-10 8-19 0zm41 0h16v23q-8 9-16 0zm42 0h17l2 23q-8 9-20 0zm40 0h17l5 23q-9 9-18 0zm38 0h4l9 21q0 5-7 6z"/>
 <path fill="#b0dcdb" d="M42 115q0-6 7-6h83q7 0 7 6v58H42z"/>
 <path stroke="#fffae5" stroke-width="4" d="M90 111v60m-47-29h95"/>
 <path stroke="#effbf1" stroke-width="3" opacity=".8" d="m54 123 16-8m34 20 22-14"/>
 <path fill="#b6d3e7" d="M156 193v-61a25 25 0 0 1 50 0v61z"/>
 <path fill="#c6ede4" d="M163 154v-20a18 18 0 0 1 36 0v20z"/>
 <path stroke="#fff5dc" stroke-width="3" d="M181 118v34m-16-12h32"/>
 <circle fill="#f8d68d" cx="196" cy="169" r="3.6"/>
 <path fill="#e1bc9f" d="M148 191h66v5h-66z"/>
 <path fill="#d898ac" d="M37 170h106l-4 11H42z"/>
 <path fill="#8dbfa3" d="M47 168q-3-18 9-13 2-12 11-4 6-7 13 4 9-10 17-2 6-13 16-2 14-7 20 17z"/>
 <circle stroke="none" fill="#ffd5a2" cx="63" cy="156" r="4"/><circle stroke="none" fill="#f8b7d5" cx="86" cy="160" r="4"/><circle stroke="none" fill="#fff0c6" cx="113" cy="155" r="4"/>
</g>
<g transform="translate(66 24) scale(.8)" style="color:#a680a1">${paw}</g>
<text x="137" y="44" font-size="17" font-weight="900" text-anchor="middle" fill="#624971" font-family="system-ui,sans-serif">PET SHOP</text>
`,'0 0 255 200');
const decor=svg(`<defs><pattern id="ps-floor" width="110" height="34" patternUnits="userSpaceOnUse"><path fill="#f1d5ab" d="M0 0h110v34H0z"/><path stroke="#d4aa86" opacity=".5" d="M1 34h109M15 0v17m55 0v17M0 17h110"/></pattern></defs>
<path fill="url(#ps-floor)" d="M0 0h1000v180H0z"/>
<ellipse fill="#c19d9e" opacity=".25" cx="504" cy="115" rx="216" ry="41"/>
<ellipse fill="#eab3ca" stroke="#bd84a6" stroke-width="3" cx="504" cy="109" rx="208" ry="39"/>
<ellipse fill="none" stroke="#ffe6dc" stroke-width="2" stroke-dasharray="7 6" cx="504" cy="109" rx="191" ry="29"/>
<g transform="translate(481 89) scale(1.4)" style="color:#f9d9d9">${paw}</g>
<g stroke="#896887" stroke-width="2.5" stroke-linejoin="round">
 <path fill="#b38370" d="M45 112h68l-10 23H55z"/><path fill="#9bc8ad" d="M57 112q-16-6-19-25 19-4 26 11-8-19-3-31 13 2 17 26 8-25 24-19-1 17-15 28 15-17 30-10-6 17-24 20z"/>
 <path fill="#d2ace2" d="M864 94h48l-8 9h-33z"/><path fill="#f1c4d7" d="M863 94q-6-4 0-10h50q3 3 0 10z"/><path fill="#fff0d6" d="M872 87h29"/>
</g>`,'0 0 1000 165');
const wallArt=svg(`<g fill="#ebc9de" stroke="#ad8cae" stroke-width="2"><rect x="1" y="1" width="54" height="57" rx="8"/><rect x="7" y="7" width="42" height="45" rx="5" fill="#fff6e4"/></g><g transform="translate(12 13)" style="color:#ae83bf">${paw}</g>`,'0 0 56 59');

export const petRoom=`<div class="ps-wall" aria-hidden="true"></div><div class="ps-floor" aria-hidden="true">${decor}</div>
<div class="ps-window petshop-window" aria-hidden="true"><i></i></div><div class="ps-picture" aria-hidden="true">${wallArt}</div>
<div class="ps-exit-mat" aria-hidden="true"><b>↑</b><span>Arraste para sair</span></div>
<header class="ps-heading"><span class="ps-brand">${icons.paw}<strong>Pet Shop</strong></span><label class="ps-owner">Com <select data-ps-owner aria-label="Personagem no Pet Shop"></select></label></header>
<section class="ps-card ps-adoption" aria-label="Adoção"><div class="ps-top"><h3>Adoção</h3><div class="ps-tabs" role="group" aria-label="Tipos de pet"><button type="button" data-ps-kind="dogs" aria-pressed="true">Cães</button><button type="button" data-ps-kind="cats" aria-pressed="false">Gatos</button></div></div>
<div class="ps-breeds" data-ps-catalog></div><div class="ps-adopt-row"><span data-ps-choice>Escolha um amiguinho.</span><button type="button" class="ps-adopt" data-ps-adopt disabled>Adotar</button></div></section>
<section class="ps-card ps-care" aria-label="Cuidados"><div class="ps-top"><h3>Meus pets</h3><span class="ps-count" data-ps-count>0/3</span></div>
<div data-ps-pets class="ps-pets"></div><div class="ps-care-buttons">${[['feed','Alimentar'],['wash','Dar banho'],['play','Brincar'],['walk','Chamar']].map(([key,name])=>`<button type="button" data-ps-care="${key}" disabled>${icons[key]}<span>${name}</span></button>`).join('')}</div></section>
<div class="cw-pet-counter" aria-hidden="true">${shopCounter("pets")}</div>
<div class="ps-status" data-ps-status role="status">Toque em um pet para conhecê-lo.</div>
<button type="button" class="ps-return" data-pet-return disabled>${icons.heart}<span>Devolver pet<small>Ou arraste até aqui</small></span></button>`;

export function setupPetShop(scene,{breeds,art,owners,active,setActive,pets,adopt,care,giveBack}){
 const $=q=>scene.querySelector(q),catalog=$('[data-ps-catalog]'),roster=$('[data-ps-pets]'),status=$('[data-ps-status]'),owner=$('[data-ps-owner]'),cta=$('[data-ps-adopt]');
 let kind='dogs',breed=null,selected=null,ownerKey=null,busy=false;
 const say=t=>{status.textContent=t;};
 function drawCatalog(){
   const list=Object.entries(breeds).filter(([key])=>key.startsWith('cat')===(kind==='cats'));
   catalog.innerHTML=list.map(([key,value])=>`<button type="button" data-ps-breed="${key}" aria-pressed="${key===breed}" aria-label="Conhecer ${value.name}"><span class="ps-pet-picture" aria-hidden="true">${art(key)}</span><span>${value.name}</span></button>`).join('');
 }
 function refresh(force=false){
   const list=owners(),key=active();
   if(key!==ownerKey){selected=null;ownerKey=key;}
   const ownerHTML=list.map(({idx,name})=>{const o=document.createElement('option');o.value=String(idx);o.textContent=name;return o.outerHTML;}).join('');
   if(owner.dataset.options!==ownerHTML){owner.replaceChildren();owner.innerHTML=ownerHTML||'<option>Sem personagem</option>';owner.dataset.options=ownerHTML;}
   owner.disabled=list.length<2;owner.value=list.some(x=>x.idx===key)?String(key):'Sem personagem';
   const mine=pets(key);
   if(!mine.some(p=>p.id===selected))selected=mine[0]?.id??null;
   const sig=JSON.stringify([key,selected,mine.map(p=>[p.id,p.breed])]);
   if(force||roster.dataset.sig!==sig){
     roster.replaceChildren();
     if(!mine.length){const hint=document.createElement('small');hint.textContent=list.length?'Ainda sem pets.':'Traga um personagem.';roster.append(hint);}
     for(const [i,p] of mine.entries()){
       const name=breeds[p.breed]?.name||'Pet',b=document.createElement('button');b.type='button';b.dataset.psPet=String(i);
       b.setAttribute('aria-label',name+' '+(i+1));b.setAttribute('aria-pressed',String(p.id===selected));
       const preview=document.createElement('span');preview.className='ps-own-picture';preview.setAttribute('aria-hidden','true');preview.innerHTML=art(p.breed);
       const text=document.createElement('small');text.textContent=name;b.append(preview,text);roster.append(b);
     }
     roster.dataset.sig=sig;
   }
   $('[data-ps-count]').textContent=mine.length+'/3';
   $('[data-ps-choice]').textContent=breed?breeds[breed].name:'Escolha um amiguinho.';
   cta.textContent=mine.length>=3?'Limite atingido':'Adotar';
   cta.disabled=busy||!breed||!list.some(x=>x.idx===key)||mine.length>=3;
   scene.querySelectorAll('[data-ps-care]').forEach(b=>b.disabled=!selected);
   $('[data-pet-return]').disabled=!selected;
 }
 owner.onchange=()=>{setActive(Number(owner.value));refresh(true);say('Agora você está com '+owner.selectedOptions[0].textContent+'.');};
 scene.querySelectorAll('[data-ps-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.psKind;breed=null;scene.querySelectorAll('[data-ps-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawCatalog();refresh();});
 catalog.onclick=e=>{const b=e.target.closest('[data-ps-breed]');if(!b)return;breed=b.dataset.psBreed;catalog.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));refresh();say('Gostou de '+breeds[breed].name+'? Toque em Adotar.');};
 roster.onclick=e=>{const b=e.target.closest('[data-ps-pet]');if(!b)return;const p=pets(active())[Number(b.dataset.psPet)];if(!p)return;selected=p.id;refresh();say('Escolhido: '+(breeds[p.breed]?.name||'pet')+'.');};
 cta.onclick=async()=>{if(cta.disabled)return;const chosen=breed,key=active();busy=true;refresh();
   try{const p=await adopt(key,chosen);if(p&&active()===key){selected=p.id;say('Bem-vindo, '+breeds[chosen].name+'!');}}
   catch{say('Não foi possível salvar a adoção. Tente de novo.');}
   finally{busy=false;refresh();}
 };
 scene.querySelectorAll('[data-ps-care]').forEach(b=>b.onclick=async()=>{if(selected)try{const message=await care(active(),selected,b.dataset.psCare);if(message)say(message);refresh();}catch{say('Não foi possível salvar. Tente de novo.');}});
 $('[data-pet-return]').onclick=()=>{if(selected)giveBack(active(),selected);};
 drawCatalog();refresh();
 return {refresh,say};
}
