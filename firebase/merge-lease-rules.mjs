import fs from 'node:fs';
import {maxHomeModelId} from '../assets/home-model-map.mjs';
import {LIMIT} from '../assets/home-lease.mjs';
import {ownerRestyleRule} from './add-home-style-rule.mjs';

export function mergeLeaseRules(base){
 const out=structuredClone(base);
 const rules=out.rules??={};
 const residential=rules.residential??={};
 const v1=residential.v1??={};
 const plots=v1.plots??={};
 // Explicit parent-level grants bypass Firebase child guards. Refuse this shape
 // rather than claiming the new safeguards work alongside permissive ancestors.
 for(const node of [rules,residential,v1,plots])if(node['.write']!=null&&String(node['.write'])!=='false')
  throw Error('Remova a permissão ampla de escrita acima de residential/v1/plots antes de mesclar.');
 if([rules,residential,v1].some(node=>node['.read']!=null&&String(node['.read'])!=='false'))
  throw Error('Uma regra ampla de leitura acima de residential/v1 exporia os registros de recuperação.');
 const enabled="root.child('residential/v1/leaseEnabled').val() === true";
 const epoch="root.child('residential/v1/leaseEpoch').val()";
 const active="("+enabled+" && "+epoch+" > 0)";
 const expiry=(row)=>"((!"+row+".child('lastActive').exists() || "+row+".child('lastActive').val() <= now - "+LIMIT+") && "+epoch+" <= now - "+LIMIT+")";
 const oldOwner="data.child('owner').val()";
 const future="newData.parent().parent()";
 const futurePlots=future+".child('plots')";
 const copied=future+".child('restores').child("+oldOwner+")";
 const effective=(row,slot)=>"("+row+".child('layoutKey').exists() ? "+row+".child('layoutKey').val() : 'lot' + "+slot+")";
 const slotRegex="/^[0-9]$/";
 const one=Array.from({length:10},(_,i)=>"($slot === '"+i+"' || "+futurePlots+".child('"+i+"/owner').val() !== auth.uid)").join(" && ");
 const fresh="(newData.child('lastActive').isNumber() && newData.child('lastActive').val() <= now && newData.child('lastActive').val() >= now - 120000)";
 const sameActive="newData.child('lastActive').val() === data.child('lastActive').val()";
 const layoutSame="newData.child('layoutKey').val() === data.child('layoutKey').val()";
 const renameOrRenew="("+oldOwner+" === auth.uid && newData.child('model').val() === data.child('model').val() && "+layoutSame+" && ("+sameActive+" || "+fresh+"))";
 const preserve="("+copied+".child('plot').val() === $slot && "+copied+".child('model').val() === data.child('model').val() && "+copied+".child('layoutKey').val() === "+effective("data","$slot")+")";
 const take="(("+fresh+") && newData.child('layoutKey').exists() && (!data.exists() || ("+expiry("data")+" && ("+oldOwner+" === auth.uid || "+preserve+"))))";
 const required="(newData.hasChildren(['owner','model','name']) && newData.child('owner').isString() && newData.child('model').isNumber() && newData.child('model').val() >= 0 && newData.child('model').val() <= "+maxHomeModelId+" && newData.child('model').val() % 1 === 0 && newData.child('name').isString() && newData.child('name').val().length > 0 && newData.child('name').val().length <= 40 && (!newData.child('layoutKey').exists() || (newData.child('layoutKey').isString() && newData.child('layoutKey').val().matches(/^lot[0-9]$/))))";
 const wildcard=Object.keys(plots).find(k=>k.startsWith('$'));
 const legacy=wildcard?plots[wildcard]:{};
 if(Object.keys(legacy).some(k=>!['.write','.validate','.read'].includes(k)))throw Error('Há validações por campo nos terrenos atuais. Mescle manualmente sem apagar essas validações.');
 // Used only until activation. Lease guards take over once both flag and epoch are set.
 const oldWrite=(legacy['.write']!=null?String(legacy['.write']).replaceAll(wildcard||'$slot','$slot'):"auth != null && ((!data.exists() && newData.child('owner').val() === auth.uid) || (data.child('owner').val() === auth.uid && (!newData.exists() || newData.child('owner').val() === auth.uid)))");
 const oldValidate=legacy['.validate']!=null?String(legacy['.validate']).replaceAll(wildcard||'$slot','$slot'):'true';
 if(wildcard&&wildcard!=='$slot')delete plots[wildcard];
 if(Object.keys(plots).some(k=>!k.startsWith('.')&&!k.startsWith('$')))throw Error('Há regras específicas por terreno. Revise os dez terrenos antes de ativar.');
 plots['.read']??='auth != null';
 plots.$slot={
  '.write':"(!"+active+" && ("+oldWrite+")) || ("+active+" && auth != null && $slot.matches("+slotRegex+") && ((!newData.exists() && "+oldOwner+" === auth.uid) || ("+required+" && newData.child('owner').val() === auth.uid && "+one+" && ("+ownerRestyleRule(oldOwner)+" || "+renameOrRenew+" || "+take+"))))",
  '.validate':"(!"+active+" && ("+oldValidate+")) || ("+active+" && "+required+")",
  owner:{'.validate':'newData.isString()'}, model:{'.validate':'newData.isNumber()'}, name:{'.validate':'newData.isString()'},
  lastActive:{'.validate':"newData.isNumber() && newData.val() <= now"},
  layoutKey:{'.validate':"newData.isString() && newData.val().matches(/^lot[0-9]$/)"},
  '$other':{'.validate':"!"+active}
 };
 v1.leaseEnabled={'.read':'auth != null','.write':false};
 v1.leaseEpoch={'.read':'auth != null','.write':"auth != null && "+enabled+" && !data.exists() && newData.isNumber() && newData.val() <= now && newData.val() >= now - 120000"};
 const pointer="newData.child('plot').val()";
 const previous="root.child('residential/v1/plots').child("+pointer+")";
 const reserved=futurePlots+".child("+pointer+")";
 v1.restores={ '$uid':{
  '.read':'auth != null && auth.uid === $uid',
  '.write':active+" && auth != null && ((auth.uid === $uid && !newData.exists()) || (auth.uid !== $uid && newData.exists() && newData.child('plot').isString() && "+pointer+".matches("+slotRegex+") && "+previous+".child('owner').val() === $uid && "+expiry(previous)+" && "+reserved+".child('owner').val() === auth.uid && newData.child('model').val() === "+previous+".child('model').val() && newData.child('layoutKey').val() === "+effective(previous,pointer)+"))",
  '.validate':"newData.hasChildren(['plot','model','layoutKey'])",
  plot:{'.validate':"newData.isString() && newData.val().matches(/^[0-9]$/)"},
  model:{'.validate':'newData.isNumber()'},
  layoutKey:{'.validate':"newData.isString() && newData.val().matches(/^lot[0-9]$/)"},
  '$other':{'.validate':false}
 }};
 return out;
}

if(process.argv[1]?.endsWith('merge-lease-rules.mjs')){
 const input=process.argv[2];
 if(!input)throw Error('Uso: node firebase/merge-lease-rules.mjs regras-atuais.json > regras-mescladas.json');
 console.log(JSON.stringify(mergeLeaseRules(JSON.parse(fs.readFileSync(input,'utf8'))),null,2));
}
