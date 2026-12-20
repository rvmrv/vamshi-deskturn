import assert from 'node:assert/strict';
import test from 'node:test';
import {initial,change,view} from '../dist/model.mjs';
test('Service queue display',()=>{
const s=initial();const act=(a,t)=>change(s,a,{},null,t);
act('issue',0);act('issue',1);act('call',2);
assert.throws(()=>act('call',3));act('skip',4);act('call',6);
assert.equal(s.active.name,'A002');act('finish',2010);assert.equal(s.total,2004);
assert.equal(s.rows.length,1);
});
