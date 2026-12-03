import {bemolElectronics} from './bemol-electronics.mjs?v=244';
import {bemolFurniture} from './bemol-furniture.mjs?v=244';

export const bemolProducts=Object.freeze([...bemolElectronics,...bemolFurniture]);
const byId=new Map(bemolProducts.map(row=>[row.id,Object.freeze(row)]));
export const bemolProduct=id=>byId.get(id);
