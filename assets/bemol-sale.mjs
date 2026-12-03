const validKey=/^[A-Za-z][A-Za-z0-9_-]{0,47}$/;
export const bemolHomeRecord=value=>value&&typeof value==="object"?(Array.isArray(value)?{...value}:value):{};
export function bemolDeliveries(value){
 return Object.fromEntries(Object.entries(bemolHomeRecord(value)).filter(([slot,id])=>validKey.test(slot)&&typeof id==="string"&&validKey.test(id)));
}
export function putBemolDelivery(layout,product){
 if(!product||typeof product.id!=="string"||typeof product.slot!=="string"||!validKey.test(product.id)||!validKey.test(product.slot))return null;
 const home=bemolHomeRecord(layout),items=bemolDeliveries(home.bemolDeliveries);
 return {...home,bemolDeliveries:{...items,[product.slot]:product.id}};
}
// Decoration and pet writes may have started before a separate device placed
// an order. Their snapshots must not replace the current delivery collection.
export function keepBemolDeliveries(latest,layout){
 const newer=bemolHomeRecord(latest),next={...bemolHomeRecord(layout)};
 if(Object.hasOwn(newer,"bemolDeliveries"))next.bemolDeliveries=bemolDeliveries(newer.bemolDeliveries);
 return next;
}
export function setupBemolStore(scene,{products,confirm,deliver,status,success}){
 const grid=scene.querySelector(".bm-catalog-grid");
 const selectedLabel=scene.querySelector(".bm-selection");
 const checkout=scene.querySelector("[data-bemol-checkout]");
 const tabs=[...scene.querySelectorAll("[data-bemol-category]")];
 if(!grid||!selectedLabel||!checkout||!tabs.length)return ()=>{};
 let category=products.some(row=>row.category==="tv")?"tv":tabs[0].dataset.bemolCategory;
 let selected=null,busy=false,disposed=false;
 const active=()=>!disposed&&scene.dataset.place==="bemol";
 const update=()=>{
   selectedLabel.textContent=selected?selected.name+" · 1/1":"Nenhum item · 0/1";
   checkout.disabled=!selected||busy;
   checkout.setAttribute("aria-busy",String(busy));
   for(const tab of tabs){tab.setAttribute("aria-pressed",String(tab.dataset.bemolCategory===category));tab.disabled=busy;}
   for(const card of grid.children){
     card.setAttribute("aria-pressed",String(card.dataset.bemolProduct===selected?.id));
     card.disabled=busy;
   }
 };
 const build=()=>{
   grid.replaceChildren(...products.filter(row=>row.category===category).map(row=>{
     const button=document.createElement("button");
     button.type="button";button.dataset.bemolProduct=row.id;button.setAttribute("aria-label",row.name);
     button.title=row.details||row.name;
     button.innerHTML=row.art;
     const label=document.createElement("span");label.textContent=row.name;button.append(label);
     button.addEventListener("click",()=>{
       if(!active()||busy)return;
       selected=selected===row?null:row;
       update();
       status(selected?selected.name+" no pedido. Finalize no caixa.":"Item retirado do pedido.");
     });
     return button;
   }));
   grid.scrollLeft=0;update();
 };
 for(const tab of tabs)tab.onclick=()=>{
   if(busy||!active()||category===tab.dataset.bemolCategory)return;
   category=tab.dataset.bemolCategory;build();
 };
 checkout.onclick=async()=>{
   if(busy||!active()||!selected)return;
   const product=selected;busy=true;update();
   try{
     if(!await confirm(product)||!active())return;
     status("Confirmando a entrega…");
     const receipt=await deliver(product,active);
     if(receipt?.ok){
       selected=null;
       if(active()){status(product.name+" entregue em casa!");success(product,receipt);}
     }else if(active()&&receipt?.message)status(receipt.message);
   }catch(error){
     console.warn("Bemol: entrega não confirmada",error);
     if(active())status("Não foi possível confirmar a entrega. Tente novamente.");
   }finally{
     busy=false;if(active())update();
   }
 };
 build();
 return ()=>{disposed=true;};
}
