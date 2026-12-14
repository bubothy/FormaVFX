import test from 'node:test';import assert from 'node:assert/strict';import {Engine} from '../dist/engine.js';import {defaults,encode,decode} from '../dist/project.js';
test('round trip',()=>assert.deepEqual(decode(encode(defaults)),defaults));
test('invalid project',()=>assert.throws(()=>decode(encode({...defaults,rate:-1}))));
test('capacity and reset',()=>{const e=new Engine(3);e.step(.05,defaults);assert.equal(e.count,3);e.reset();assert.equal(e.count,0)});
test('expiration',()=>{const e=new Engine(100);e.step(.05,{...defaults,life:.2});for(let i=0;i<6;i++)e.step(.05,{...defaults,rate:0});assert.equal(e.count,0)});
test('determinism',()=>{const a=new Engine(100,()=>.5),b=new Engine(100,()=>.5);a.step(.05,defaults);b.step(.05,defaults);assert.deepEqual(a.x,b.x)});