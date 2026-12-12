const svg=body=>'<svg viewBox="0 0 72 60" aria-hidden="true">'+body+'</svg>';
const line='#97624c', gold='#f4bf53', pink='#ed859e';
const art={
 necklace:svg('<path d="M22 9c-1 16 4 26 14 30 10-4 15-14 14-30" fill="none" stroke="#ca902f" stroke-width="4" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M36 51C16 40 28 31 36 39c8-8 20 1 0 12Z" fill="'+pink+'" stroke="'+line+'" stroke-width="2"/><path d="m31 42 2-2" stroke="#fff4e6" stroke-width="2" stroke-linecap="round"/>'),
 earrings:svg('<g fill="none" stroke="#ba802b" stroke-width="3"><path d="M23 14c-8 0-9 11 0 12m26-12c8 0 9 11 0 12"/></g><g fill="'+gold+'" stroke="'+line+'" stroke-width="2"><path d="m23 24 9 12-9 12-9-12Zm26 0 9 12-9 12-9-12Z"/></g><path d="m23 29 4 7-4 5-4-5Zm26 0 4 7-4 5-4-5Z" fill="#cf9ae3"/>'),
 bracelet:svg('<ellipse cx="36" cy="31" rx="23" ry="15" fill="none" stroke="#ce8d78" stroke-width="8"/><ellipse cx="36" cy="29" rx="23" ry="15" fill="none" stroke="#ffd3ba" stroke-width="7" stroke-dasharray="1 6" stroke-linecap="round"/><path d="m37 39 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="'+gold+'" stroke="'+line+'" stroke-width="1.5"/>'),
 ring:svg('<circle cx="36" cy="37" r="15" fill="none" stroke="#b5823d" stroke-width="7"/><circle cx="36" cy="36" r="15" fill="none" stroke="'+gold+'" stroke-width="4"/><path d="M21 17 29 8h14l8 9-15 14Z" fill="#c797e6" stroke="#795c99" stroke-width="2"/><path d="m29 8 7 23 7-23M22 17h28" fill="none" stroke="#f9dcff" stroke-width="1.6"/>'),
 teddy:svg('<g fill="#d99566" stroke="#956448" stroke-width="2"><circle cx="23" cy="16" r="8"/><circle cx="49" cy="16" r="8"/><ellipse cx="36" cy="42" rx="15" ry="14"/><circle cx="20" cy="44" r="7"/><circle cx="52" cy="44" r="7"/><circle cx="26" cy="50" r="7"/><circle cx="46" cy="50" r="7"/><circle cx="36" cy="26" r="17"/></g><ellipse cx="36" cy="32" rx="9" ry="6" fill="#ffdfac"/><g fill="#5b3b31"><circle cx="29" cy="25" r="2"/><circle cx="43" cy="25" r="2"/><ellipse cx="36" cy="30" rx="2.6" ry="1.8"/></g><path d="M36 43l-8-4v8l8-3 8 3v-8Z" fill="#db698d"/>'),
 ball:svg('<circle cx="36" cy="30" r="21" fill="#ffc960" stroke="#8b6c62" stroke-width="2"/><path d="M17 22c10 1 18 7 20 28a21 21 0 0 0 19-15C48 24 34 22 25 13a21 21 0 0 0-8 9Z" fill="#ef839d"/><path d="M25 13c9 9 23 11 31 22a21 21 0 0 0-22-26Z" fill="#7cc9cb"/><ellipse cx="29" cy="17" rx="6" ry="3" fill="#fff" opacity=".55"/>'),
 gift:svg('<rect x="15" y="23" width="42" height="29" rx="5" fill="'+pink+'" stroke="'+line+'" stroke-width="2"/><rect x="12" y="19" width="48" height="10" rx="4" fill="#f8b5c5" stroke="'+line+'" stroke-width="2"/><path d="M32 20h8v32h-8Z" fill="'+gold+'"/><path d="M36 20c-22 0-16-20-4-9l4 9Zm0 0c22 0 16-20 4-9l-4 9Z" fill="none" stroke="#ce9639" stroke-width="3" stroke-linecap="round"/>'),
 doll:svg('<path d="M24 26c-2-16 26-18 25 0l2 9H21Z" fill="#8e5b4a"/><circle cx="36" cy="23" r="12" fill="#f3c6a2"/><path d="M25 19c6 0 12-4 16-7l7 7c-2-9-17-15-23 0Z" fill="#8e5b4a"/><circle cx="32" cy="23" r="1.4" fill="#544040"/><circle cx="41" cy="23" r="1.4" fill="#544040"/><path d="M31 34h10l11 18H20Z" fill="#bb9add" stroke="#805f9d" stroke-width="1.5"/><path d="m32 39-7 9m15-9 7 9" stroke="#e7cdff" stroke-width="2"/>')
};
const product=(id,name,icon)=>({id,name,icon,art:art[id]});
export const ericaStock={
 jewelry:[product('necklace','Colar de coração','📿'),product('earrings','Brincos dourados','✨'),product('bracelet','Pulseira de estrelas','📿'),product('ring','Anel lilás','💍')],
 gifts:[product('teddy','Urso de pelúcia','🧸'),product('ball','Bola colorida','🏐'),product('gift','Caixa de presente','🎁'),product('doll','Boneca de pano','🪆')]
};
export const ericaProduct=id=>Object.values(ericaStock).flat().find(item=>item.id===id);
export const ericaBagArt='<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M15 20v-5c0-13 18-13 18 0v5" fill="none" stroke="#804463" stroke-width="3.5"/><path d="M10 16h28l5 30q0 3-4 3H9q-4 0-4-3Z" fill="#f2a6b8" stroke="#804463" stroke-width="2.8"/><path d="M33 18h4l5 27-6 2Z" fill="#a8547729"/><path d="M24 24l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8Z" fill="#ffedab" stroke="#a76a40" stroke-width="1.1"/></svg>';
export const ericaExit='<span class="er-exit-sign">SAÍDA</span><b class="er-door-frame"><i></i><em></em></b>';
export const ericaRoom=`<div class="er-back" aria-hidden="true"><div class="er-wallpaper"></div><div class="er-rail"></div><div class="er-floor"></div><div class="er-rug"></div><div class="er-lamp lamp-a"></div><div class="er-lamp lamp-b"></div><div class="er-plant">✿</div></div>
 <div class="er-display"><header><span>✦</span> Érica Bijuterias <span>✦</span></header><div class="er-tabs" role="group" aria-label="Categorias"><button type="button" data-er-cat="jewelry">Bijuterias</button><button type="button" data-er-cat="gifts">Presentes</button></div><div class="er-products" role="group" aria-label="Produtos à venda"></div><div class="er-status" role="status">Escolha um produto na vitrine.</div></div>
 <div class="er-checkout" role="group" aria-label="Caixa"><strong>CAIXA</strong><button type="button" class="er-buy" disabled>Comprar</button></div>
 <div class="er-register" aria-hidden="true">
 <svg viewBox="0 0 188 112" aria-hidden="true"><defs><linearGradient id="er-counter-glass" x2="0" y2="1"><stop stop-color="#dff3ed"/><stop offset="1" stop-color="#b8d7ca"/></linearGradient><linearGradient id="er-counter-wood" x2="0" y2="1"><stop stop-color="#f7c7b1"/><stop offset="1" stop-color="#daa28b"/></linearGradient></defs>
 <ellipse cx="94" cy="105" rx="86" ry="5" fill="#8f5d5a" opacity=".22"/>
 <rect x="9" y="37" width="170" height="66" rx="10" fill="url(#er-counter-wood)" stroke="#996559" stroke-width="3"/>
 <path d="M17 94h154v7H17z" fill="#a5685b" opacity=".35"/>
 <path d="M22 45h143v43H22z" fill="url(#er-counter-glass)" stroke="#a17762" stroke-width="2"/>
 <path d="M25 80h137" stroke="#f6fff3" stroke-width="3"/>
 <g stroke="#936958" stroke-width="1.6"><path d="M36 70h25l-2 9H38Z" fill="#cb8ea1"/><path d="M76 67h25l-1 12H78Z" fill="#e6aa7b"/><path d="M115 67h34l-3 12h-29Z" fill="#b5a5d7"/></g>
 <g fill="#f8d180" stroke="#a57941" stroke-width="1.2"><circle cx="48" cy="69" r="4"/><path d="M83 67q5-13 11 0Z"/><path d="m125 66 4-5 4 5-4 4Zm11 0 4-5 4 5-4 4Z"/></g>
 <path d="m26 46 23 0-22 18Zm117 0h14l-22 27h-12Z" fill="#fff" opacity=".52"/>
 <rect x="3" y="31" width="182" height="12" rx="6" fill="#f5c097" stroke="#986553" stroke-width="3"/>
 <rect x="123" y="26" width="41" height="6" rx="3" fill="#9f6681"/>
 <rect x="133" y="10" width="25" height="18" rx="4" fill="#94607f" stroke="#67455f" stroke-width="2"/><rect x="137" y="13" width="17" height="9" rx="2" fill="#dcf0c9"/>
 <path d="M27 31v-16h15v16Zm7-14q-8-9 0-10 5 0 2 9" fill="#dd94aa" stroke="#a4657c" stroke-width="2" stroke-linecap="round"/>
 </svg></div><div class="er-exit-mat" aria-hidden="true"></div>`;
export function mountErica(scene,{buyer,confirm}){
 const grid=scene.querySelector('.er-products'),buy=scene.querySelector('.er-buy'),status=scene.querySelector('.er-status');
 const tabs=[...scene.querySelectorAll('[data-er-cat]')];
 let category='jewelry', selected=null, busy=false, active=true;
 const refresh=()=>{
   buy.disabled=!selected||busy;
   for(const tab of tabs){tab.disabled=busy;tab.setAttribute('aria-pressed',String(tab.dataset.erCat===category));}
   for(const button of grid.children){button.disabled=busy;button.setAttribute('aria-pressed',String(button.dataset.erProduct===selected?.id));}
 };
 function build(){
   grid.replaceChildren(...ericaStock[category].map(item=>{
     const button=document.createElement('button');
     button.type='button';button.dataset.erProduct=item.id;button.innerHTML=item.art;
     const label=document.createElement('span');label.textContent=item.name;button.append(label);
     button.onclick=()=>{if(!active||busy)return;selected=selected===item?null:item;status.textContent=selected?selected.name+' no pedido. Confirme no caixa.':'Escolha um produto na vitrine.';refresh();};
     return button;
   }));
   refresh();
 }
 for(const tab of tabs)tab.onclick=()=>{if(!active||busy||tab.dataset.erCat===category)return;category=tab.dataset.erCat;build();};
 buy.onclick=async()=>{
   if(!active||busy||!selected)return;
   const item=selected, person=buyer();
   if(!person){status.textContent='Traga um personagem para comprar.';return;}
   busy=true;refresh();
   try{
     if(!await confirm('Comprar '+item.name+'?')||!active)return;
     if(!person.accept(item)){status.textContent='Libere uma mão do personagem para receber a compra.';return;}
     selected=null;status.textContent='Compra na sacola. Toque nela para abrir.';
   }finally{busy=false;if(active)refresh();}
 };
 build();
 return ()=>{active=false;};
}
