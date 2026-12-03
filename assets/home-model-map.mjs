// Existing saves and Firebase rules retain IDs 0–9. Translate only for art;
// never migrate, recycle, or rewrite an owner's plot or private layout key.
const artBySavedId=[0,4,1,3,2,5,4,1,5,0];
export const offeredHomeIds=Object.freeze([0,2,4,3,1,5]);
export const demoHomeIds=Object.freeze({house1:0,house2:3,house3:4});
export const homeArtIndex=id=>Number.isInteger(id)&&id>=0&&id<artBySavedId.length?artBySavedId[id]:0;
