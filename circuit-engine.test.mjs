import {engine} from './circuit-engine.mjs';
import assert from 'node:assert/strict';
const cases=[["carga","v 0 0 0 1 0 0 40 5 0 0 .5\nr 0 1 0 0 0 1000",0,true],["divisor","v 0 0 0 1 0 0 40 10 0 0 .5\nr 0 1 1 1 0 2000\nr 1 1 0 0 0 3000",1,true],["paralelo errado","v 0 0 0 1 0 0 40 10 0 0 .5\nr 0 1 0 0 0 2000\nr 0 1 0 0 0 3000",1,false],["nodal","v 0 0 0 1 0 0 40 12 0 0 .5\nr 0 1 1 1 0 2000\nr 1 1 0 0 0 3000\nr 1 1 0 0 0 6000",2,true],["fio","v 0 0 0 1 0 0 40 5 0 0 .5\nw 0 1 1 1 0\nr 1 1 0 0 0 1000",0,true],["valor errado","v 0 0 0 1 0 0 40 5 0 0 .5\nr 0 1 0 0 0 2000",0,false]];
for(const [name,raw,m,expected] of cases){assert.equal(engine(raw,m).passed,expected,name);console.log('PASS '+name)}
for(const raw of ["v 0 0 0 1 0 0 40 5\nw 0 0 0 1 0","v 0 0 0 1 0 1 40 5","c 0 0 0 1 0 .001"])assert.throws(()=>engine(raw,0));
console.log('9 cases passed');
const load=engine('v 0 0 0 1 0 0 40 5 0 0 .5\nr 0 1 0 0 0 1000',0);
assert.ok(Math.abs(load.loadPower-.025)<1e-12);
assert.ok(Math.abs(load.sourceCurrent-.005)<1e-12);
assert.deepEqual(Object.values(load.nodeVoltages).sort((a,b)=>a-b),[0,5]);
assert.throws(()=>engine('v 0 0 0 1 0 0 40 5 0 0 .5\nr 3 3 4 4 0 1000',0));
assert.throws(()=>engine('v 0 0 0 1 0 0 40 5 0 0 .5\nr 0 1 0 0 0 -1000',0));
console.log('5 additional DC regression assertions passed');