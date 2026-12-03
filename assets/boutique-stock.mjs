// Private wardrobe receipts are stored alongside the existing character saves.
// Only the bag's appearance is published with the character's public presence.
export const boutiqueLimit=5;
export const boutiqueKey=(sex,group,name)=>JSON.stringify([sex==="M"?"M":"F",group,name]);
export function readBoutiqueKey(key){
 if(typeof key!=="string"||key.length>280)return null;
 try{
   const row=JSON.parse(key);
   return Array.isArray(row)&&row.length===3&&["M","F"].includes(row[0])&&typeof row[1]==="string"&&typeof row[2]==="string"&&row[1]&&row[2]?row:null;
 }catch{return null;}
}
const values=(record,prop)=>Array.isArray(record?.[prop])?record[prop].filter(readBoutiqueKey):[];
export function boutiqueInventory(records){
 const bought=new Set(),removed=new Set(),inTransit=new Set();
 for(const record of records){
   for(const key of values(record,"boutiqueItems"))bought.add(key);
   for(const key of values(record,"boutiqueRemoved"))removed.add(key);
   const bag=readBoutiqueBag(record);
   if(bag?.paid)for(const key of bag.keys)inTransit.add(key);
 }
 return {bought,removed,inTransit};
}
export function boutiqueHas(state,key,exclusive=false){
 return state.bought.has(key)||(!exclusive&&!state.removed.has(key));
}
export function readBoutiqueBag(character){
 const bag=character?.boutiqueBag;
 if(!bag||!Array.isArray(bag.keys))return null;
 const keys=[...new Set(bag.keys.filter(readBoutiqueKey))].slice(0,boutiqueLimit);
 return keys.length?{keys,paid:bag.paid===true,hand:bag.hand==="left"?"left":"right"}:null;
}
export function toggleBoutiqueItem(cart,key,available){
 if(cart.has(key)){cart.delete(key);return "removed";}
 if(!available||!readBoutiqueKey(key))return "unavailable";
 if(cart.size>=boutiqueLimit)return "full";
 cart.add(key);return "added";
}
export function placeBoutiqueBag(records,index,keys,paid,hand){
 if(!records[index])return [];
 const bag=readBoutiqueBag({boutiqueBag:{keys:[...keys],paid,hand}}),next=records.slice();
 next[index]={...next[index]};
 if(bag)next[index].boutiqueBag=bag;else delete next[index].boutiqueBag;
 return next;
}
export function storeBoutiqueBag(records,index){
 const bag=readBoutiqueBag(records[index]);
 if(!bag?.paid)return null;
 const keys=new Set(bag.keys), next=records.map(record=>{
   const old=values(record,"boutiqueRemoved"),remain=old.filter(key=>!keys.has(key));
   if(remain.length===old.length)return record;
   const updated={...record};if(remain.length)updated.boutiqueRemoved=remain;else delete updated.boutiqueRemoved;
   return updated;
 });
 next[index]={...next[index],boutiqueItems:[...new Set([...values(next[index],"boutiqueItems"),...keys])]};
 delete next[index].boutiqueBag;
 return next;
}
export function removeBoutiquePiece(records,index,key){
 if(!records[index]||!readBoutiqueKey(key))return null;
 const next=records.map(record=>{
   const old=values(record,"boutiqueItems"),remain=old.filter(id=>id!==key);
   if(remain.length===old.length)return record;
   const updated={...record};if(remain.length)updated.boutiqueItems=remain;else delete updated.boutiqueItems;
   return updated;
 });
 next[index]={...next[index],boutiqueRemoved:[...new Set([...values(next[index],"boutiqueRemoved"),key])]};
 return next;
}
export function keepBoutiqueInventoryOnDelete(records,index){
 const next=records.filter((_,i)=>i!==index);
 if(!next.length)return next;
 const record=records[index],tail=next[0];
 const bought=[...new Set([...values(tail,"boutiqueItems"),...values(record,"boutiqueItems")])];
 const removed=[...new Set([...values(tail,"boutiqueRemoved"),...values(record,"boutiqueRemoved")])];
 next[0]={...tail,...(bought.length?{boutiqueItems:bought}:{}),...(removed.length?{boutiqueRemoved:removed}:{})};
 return next;
}
