import fs from 'node:fs';
import {maxHomeModelId} from '../assets/home-model-map.mjs';

export function expandHomeModelRules(base){
 const out=structuredClone(base),slot=out.rules?.residential?.v1?.plots?.$slot;
 const bound=id=>"newData.child('model').val() <= "+id+" && newData.child('model').val() % 1 === 0";
 for(const key of ['.write','.validate']){
  const current=slot?.[key];
  if(typeof current!=='string')throw Error('Regra de terreno não encontrada: '+key);
  if(current.split(bound(maxHomeModelId)).length===2&&!current.includes(bound(9)))continue;
  if(current.split(bound(9)).length!==2||current.includes(bound(maxHomeModelId)))throw Error('Limite anterior não reconhecido: '+key);
  slot[key]=current.replace(bound(9),bound(maxHomeModelId));
 }
 return out;
}
if(process.argv[1]?.endsWith('expand-home-model-rule.mjs')){
 const input=process.argv[2];
 if(!input)throw Error('Uso: node firebase/expand-home-model-rule.mjs regras-atuais.json > regras-expandidas.json');
 console.log(JSON.stringify(expandHomeModelRules(JSON.parse(fs.readFileSync(input,'utf8'))),null,2));
}
