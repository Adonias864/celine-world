import test from 'node:test';
import assert from 'node:assert/strict';
import {DAY,leaseStatus,claimUpdate,restorationSource} from '../assets/home-lease.mjs';
const epoch=1000*DAY;
const legacy={owner:'alice',model:2,name:'Luna'};
test('legacy plots get the full grace period; warns only from day 45',()=>{
 assert.equal(leaseStatus(legacy,epoch,epoch+45*DAY-1).warning,false);
 assert.equal(leaseStatus(legacy,epoch,epoch+45*DAY).warning,true);
 assert.equal(leaseStatus(legacy,epoch,epoch+60*DAY-1).available,false);
 assert.equal(leaseStatus(legacy,epoch,epoch+60*DAY).available,true);
 assert.equal(leaseStatus(legacy,0,epoch+100*DAY).available,false);
 assert.equal(leaseStatus({...legacy,lastActive:epoch+25*DAY},epoch,epoch+60*DAY).available,false);
});
test('taking an expired plot archives its model and private layout pointer atomically',()=>{
 const args={plots:{3:legacy},uid:'bob',index:3,model:5,epoch,name:'Theo',stamp:{'.sv':'timestamp'}};
 assert.equal(claimUpdate({...args,now:epoch+59*DAY}),null);
 const changes=claimUpdate({...args,now:epoch+60*DAY});
 assert.deepEqual(changes['restores/alice'],{plot:'3',model:2,layoutKey:'lot3'});
 assert.equal(changes['plots/3'].owner,'bob');
});
test('restoration uses the old private layout and clears the consumed archive',()=>{
 const archive={plot:'3',model:2,layoutKey:'lot3'};
 const args={plots:{},archive,uid:'alice',index:7,model:9,epoch,now:epoch+60*DAY,stamp:epoch+60*DAY};
 const changes=claimUpdate(args);
 assert.deepEqual(changes['plots/7'],{model:2,layoutKey:'lot3',lastActive:args.stamp,name:'Morador',owner:'alice'});
 assert.equal(changes['restores/alice'],null);
 assert.equal(claimUpdate({...args,plots:{3:{...legacy,lastActive:epoch+25*DAY}}}),null);
 const expired=claimUpdate({...args,archive:null,plots:{3:legacy}});
 assert.equal(expired['plots/3'],null);
 assert.equal(expired['plots/7'].layoutKey,'lot3');
 assert.equal(restorationSource({3:legacy},null,'alice',epoch,args.now).model,2);
});
