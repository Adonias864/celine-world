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
test('every illustration is wired to a clear on/off demo',()=>{
 const ids=[...bemolRoom.matchAll(/data-bemol-product="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,9);
 assert.deepEqual(new Set(ids),new Set(Object.keys(bemolDemos)));
 const button={dataset:{bemolProduct:'lamp'},attrs:{},setAttribute(k,v){this.attrs[k]=v;}};
 const messages=[];let press;
 const dispose=setupBemolDemos({querySelectorAll:()=>[button]},(_,fn)=>{press=fn;},m=>messages.push(m));
 assert.equal(button.attrs['aria-pressed'],'false');press();
 assert.equal(button.attrs['aria-pressed'],'true');press();
 assert.equal(button.attrs['aria-pressed'],'false');
 assert.match(messages[0],/iluminado/);assert.match(messages[1],/apagado/);
 dispose();
});
