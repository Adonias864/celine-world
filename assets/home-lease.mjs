export const DAY=86_400_000;
export const WARNING=45*DAY;
export const LIMIT=60*DAY;
export const leasePath='residential/v1';
export const plotKey=i=>/^[0-9]$/.test(String(i));
export const layoutKey=(record,index)=>/^lot[0-9]$/.test(record?.layoutKey||'')?record.layoutKey:'lot'+index;

export function leaseStatus(record,epoch,now){
 if(!record?.owner)return {available:true,warning:false,expires:null};
 if(!epoch||!Number.isFinite(now))return {available:false,warning:false,expires:null};
 const last=Math.max(epoch,Number(record.lastActive)||0);
 return {available:now>=last+LIMIT,warning:now>=last+WARNING&&now<last+LIMIT,expires:last+LIMIT};
}
export function restorationSource(plots,archive,uid,epoch,now){
 const own=Object.entries(plots||{}).find(([i,row])=>plotKey(i)&&row?.owner===uid);
 if(own){
  const [plot,row]=own;
  return leaseStatus(row,epoch,now).available?{plot,model:row.model,layoutKey:layoutKey(row,plot),fromPlot:true}:null;
 }
 return archive&&plotKey(archive.plot)&&Number.isInteger(archive.model)?archive:null;
}
export function claimUpdate({plots,archive,uid,index,model,name,epoch,now,stamp}){
 const slot=String(index);
 if(!uid||!plotKey(slot)||!epoch)return null;
 const target=plots[slot];
 if(!leaseStatus(target,epoch,now).available)return null;
 const priorOwn=Object.entries(plots).find(([i,row])=>plotKey(i)&&row?.owner===uid);
 if(priorOwn&&!leaseStatus(priorOwn[1],epoch,now).available)return null;
 const restore=restorationSource(plots,archive,uid,epoch,now);
 const restoredModel=restore?.model??model;
 if(!Number.isInteger(restoredModel)||restoredModel<0||restoredModel>9)return null;
 const changes={
  ['plots/'+slot]:{owner:uid,model:restoredModel,name:String(name||'Morador').slice(0,40),lastActive:stamp,layoutKey:restore?layoutKey(restore,restore.plot):'lot'+slot}
 };
 if(priorOwn&&priorOwn[0]!==slot)changes['plots/'+priorOwn[0]]=null;
 if(archive)changes['restores/'+uid]=null;
 if(target?.owner&&target.owner!==uid)changes['restores/'+target.owner]={plot:slot,model:target.model,layoutKey:layoutKey(target,slot)};
 return changes;
}
