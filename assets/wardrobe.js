import {assets} from './modular-v2.js';
import {atelierVariants} from './wardrobe-atelier.js?v=189';
import {masculineVariants} from './masculine-atelier.js?v=195';
const builtInVariants=[...atelierVariants,...masculineVariants];
export let wardrobe=builtInVariants.slice();
const allowed=new Set(['camisa','calca_cintura','calca_perna_esquerda','calca_perna_direita','sapato_esquerdo','sapato_direito','cabelo_tras','cabelo_frente','flor']);
export const validVariant=v=>v&&typeof v.id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(v.id)&&allowed.has(v.part)&&typeof v.name==='string'&&typeof v.category==='string'&&((typeof v.image==='string'&&/^data:image\/png;base64,/.test(v.image))||(v.basePart===v.part&&typeof assets[v.basePart]==='string'&&Number.isFinite(v.hue)))&&v.geometry&&['x','y','w','h','px','py'].every(k=>Number.isFinite(v.geometry[k]))&&v.geometry.w>0&&v.geometry.h>0;
export const wardrobeReady=fetch(new URL('./wardrobe.json',import.meta.url),{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(j=>{wardrobe=Array.isArray(j.variants)?j.variants.filter(validVariant).map(v=>({...v,image:v.image||assets[v.basePart]})):[];wardrobe.push(...builtInVariants);return wardrobe}).catch(()=>wardrobe);
export function chosenVariant(character,part){
 const equipped=character.wardrobe||{};
 const sleeve=part==='manga_esquerda'||part==='manga_direita';
 const id=sleeve&&typeof equipped.camisa==='string'?equipped.camisa.replace(/_camisa$/, '_'+part):equipped[part];
 return id?wardrobe.find(v=>v.part===part&&v.id===id):undefined;
}
