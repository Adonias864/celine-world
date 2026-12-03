import {assets} from './modular-v2.js';
import {atelierVariants} from './wardrobe-atelier.js?v=189';
import {masculineVariants} from './masculine-atelier.js?v=195';
import {delicadezas} from './atelier-delicadezas.js?v=197';
import {hatVariants} from "./wardrobe-hats.mjs?v=233";
import {boutiqueClothing} from './boutique-clothing.mjs?v=242';
import {boutiqueShoes} from './boutique-shoes.mjs?v=241';
import {boutiqueGloves} from './boutique-gloves.mjs?v=241';
import {boutiquePajamas} from './boutique-pajamas.mjs?v=242';
import {boutiqueExtras} from './boutique-extras.mjs?v=242';
import {boutiqueBottoms} from './boutique-bottoms.mjs?v=242';
const newBoutique=[...boutiquePajamas,...boutiqueExtras,...boutiqueBottoms].map(v=>({...v,release:242}));
const builtInVariants=[...atelierVariants,...masculineVariants,...delicadezas,...hatVariants,...boutiqueClothing,...boutiqueShoes,...boutiqueGloves,...newBoutique];
export let wardrobe=builtInVariants.slice();
const allowed=new Set(['camisa','calca_cintura','calca_perna_esquerda','calca_perna_direita','sapato_esquerdo','sapato_direito','cabelo_tras','cabelo_frente','flor','chapeu']);
export const validVariant=v=>v&&typeof v.id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(v.id)&&allowed.has(v.part)&&typeof v.name==='string'&&typeof v.category==='string'&&((typeof v.image==='string'&&/^data:image\/png;base64,/.test(v.image))||(v.basePart===v.part&&typeof assets[v.basePart]==='string'&&Number.isFinite(v.hue)))&&v.geometry&&['x','y','w','h','px','py'].every(k=>Number.isFinite(v.geometry[k]))&&v.geometry.w>0&&v.geometry.h>0;
export const wardrobeReady=fetch(new URL('./wardrobe.json',import.meta.url),{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(j=>{wardrobe=Array.isArray(j.variants)?j.variants.filter(validVariant).map(v=>({...v,image:v.image||assets[v.basePart]})):[];wardrobe.push(...builtInVariants);return wardrobe}).catch(()=>wardrobe);
export function chosenVariant(character,part){
 const equipped=character.wardrobe||{};
 const sleeve=part==='manga_esquerda'||part==='manga_direita';
 const id=sleeve&&typeof equipped.camisa==='string'?equipped.camisa.replace(/_camisa$/, '_'+part):equipped[part];
 return id?wardrobe.find(v=>v.part===part&&v.id===id&&(part!=="chapeu"||wardrobeForSex(v,character.sex))):undefined;
}

// The original sets were designed for the girl model. Give curated masculine
// sets explicit membership; rendering still accepts all previously saved IDs.
const boySets=[
 'atelier2_espetado_', 'atelier2_polo_azul_', 'atelier2_cargo_caramelo_',
 'atelier2_oxford_canela_', 'atelier2_tenis_cano_azul_', 'atelier2_sem_dedos_', 'atelier2_esporte_luva_',
];
const boyLegacy=new Set(['encantado_camisa_oceano','encantado_sapato_esquerdo_mar','encantado_sapato_direito_mar']);
export function wardrobeForSex(variant,sex){
 const boy=variant.id.startsWith('mens1_')||boyLegacy.has(variant.id)||boySets.some(prefix=>variant.id.startsWith(prefix));
 return (sex==='M')===boy;
}
