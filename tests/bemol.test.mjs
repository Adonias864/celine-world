import test from 'node:test';
import assert from 'node:assert/strict';
import {bemolRoom} from '../assets/bemol-interior.mjs';
import {bemolFacade,bemolDoorPosition} from '../assets/bemol-facade.mjs';
import {bemolDemos,setupBemolDemos} from '../assets/bemol-demo.mjs';

test('Bemol storefront has an aligned entrance inside the art and night accents',()=>{
 const {left,top,width,height}=bemolDoorPosition;
 assert(left>0&&top>0&&left+width<=1&&top+height<=1);
 assert.match(bemolFacade,/bemol/i);
 assert.match(bemolFacade,/bm-facade-lamp/);
 assert.match(bemolFacade,/bm-facade-glass/);
});
test('showroom contains the four departments and one physical checkout',()=>{
 const ids=[...bemolRoom.matchAll(/data-bemol-category="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(new Set(ids),new Set(['tv','kitchen','furniture','extras']));
 assert.equal([...bemolRoom.matchAll(/data-bemol-checkout/g)].length,1);
});
test('appliance preview supports a clear on/off demo',()=>{
 const button={dataset:{bemolProduct:'lamp'},attrs:{},setAttribute(k,v){this.attrs[k]=v;}};
 const messages=[];let press;
 const dispose=setupBemolDemos({querySelectorAll:()=>[button]},(_,fn)=>{press=fn;},m=>messages.push(m));
 assert.equal(button.attrs['aria-pressed'],'false');press();
 assert.equal(button.attrs['aria-pressed'],'true');press();
 assert.equal(button.attrs['aria-pressed'],'false');
 assert.match(messages[0],/iluminado/);assert.match(messages[1],/apagado/);
 dispose();
});
