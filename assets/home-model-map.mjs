// IDs 0–9 retain their original art mapping; expansion IDs start at 10.
const artBySavedId=[0,4,1,3,2,5,4,1,5,0,6,7,8,9,10,11,12,13,14,15];
export const maxHomeModelId=artBySavedId.length-1;
export const homeCollections=Object.freeze([
 ["Clássicas",[0,2,4,3,1,5]],
 ["Natureza",[10,11,12,13,14]],
 ["Cidade e fantasia",[15,16,17,18,19]],
].map(([name,ids])=>Object.freeze({name,ids:Object.freeze(ids)})));
export const offeredHomeIds=Object.freeze(homeCollections.flatMap(({ids})=>ids));
export const demoHomeIds=Object.freeze({house1:0,house2:3,house3:4});
export const homeArtIndex=id=>Number.isInteger(id)&&id>=0&&id<artBySavedId.length?artBySavedId[id]:0;
