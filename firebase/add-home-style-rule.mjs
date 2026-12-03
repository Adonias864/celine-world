import fs from 'node:fs';
import {maxHomeModelId} from '../assets/home-model-map.mjs';
import {LIMIT} from '../assets/home-lease.mjs';

export const ownerRestyleRule=oldOwner=>{
 const expired="((!data.child('lastActive').exists() || data.child('lastActive').val() <= now - "+LIMIT+") && root.child('residential/v1/leaseEpoch').val() <= now - "+LIMIT+")";
 return "("+oldOwner+" === auth.uid && !"+expired+" && newData.child('layoutKey').val() === data.child('layoutKey').val() && newData.child('lastActive').val() === data.child('lastActive').val() && newData.child('name').val() === data.child('name').val())";
};
export function patchExistingHomeStyleRules(base){
 const out=structuredClone(base),slot=out.rules?.residential?.v1?.plots?.$slot;
 const current=slot?.['.write'];
 const oldOwner="data.child('owner').val()";
 const marker="("+oldOwner+" === auth.uid && newData.child('model').val() === data.child('model').val() && ";
 if(typeof current!=='string'||!current.includes("newData.child('owner').val() === auth.uid")||
    ![9,maxHomeModelId].some(max=>current.includes("newData.child('model').val() <= "+max+" &&"))||current.split(marker).length!==2)
   throw Error('A estrutura das regras de terrenos não é a versão conhecida. Revise manualmente.');
 const restyle=ownerRestyleRule(oldOwner);
 if(!current.includes(restyle))slot['.write']=current.replace(marker,restyle+" || "+marker);
 return out;
}
if(process.argv[2]&&import.meta.url===new URL(process.argv[1],`file://${process.cwd()}/`).href){
 const input=JSON.parse(fs.readFileSync(process.argv[2],'utf-8'));
 process.stdout.write(JSON.stringify(patchExistingHomeStyleRules(input),null,2)+"\n");
}
