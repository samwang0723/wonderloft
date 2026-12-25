import assert from 'node:assert/strict';
import {lessons,sets} from '../src/lesson-model.js';
import {createGrowth} from '../src/growth.js';
import {timesChoices} from '../src/times.js';
import {interpretTeaching} from '../src/teach-input.js';
import {family} from '../src/subjects.js';

let value='',store={getItem:()=>value,setItem:(k,v)=>value=v};
let growth=createGrowth(store),board=lessons();
function send(action){
 const prev=board.read(),p=board.send(action);
 growth.record(p,board.snapshot(),prev.stage!=='result'&&p.stage==='result');
 return p;
}
function reload(){
 const prev=board.read();
 growth=createGrowth(store);
 board=lessons(growth.s.board);
 assert.deepEqual(board.read(),prev);
}
assert.equal(sets.length,24);
const topic='topic-'+sets.findIndex(t=>t.id==='times3');
send(topic);send('rows');send('try');send('next');
const saved=board.read();
assert.equal(growth.s.points,3);
for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){
 const p=send('fact-'+a+'x'+b);
 assert.equal(p.practice,true);
 assert.equal(p.stage,'ask');
 assert.equal(family(p.id),'times');
 assert.deepEqual(p.card,[a,b]);
 const options=timesChoices(p.card);
 const key=Object.keys(options).find(k=>Number(options[k])===a*b);
 assert(key);
 assert.equal(interpretTeaching(p,String(a*b)).actions[0],key);
 assert.equal(send('rows').stage,'ask');
 send(Object.keys(options).find(k=>k!==key));assert.equal(send('try').result.ok,false);
 send('edit');send(key);reload();
 assert.equal(send('try').result.ok,true);
 reload();
 assert.equal(send('next').stage,'result');
 assert.equal(growth.s.points,3);
 assert.equal(growth.s.facts.length,9*(a-1)+b);
}
assert.deepEqual(send(topic),saved);
assert.equal(send('try').result.ok,true);assert.equal(growth.s.points,5);
assert.equal(send('fact-0x9').practice,false);
assert.equal(send('fact-1x11').practice,false);
send('fact-3x5');send(interpretTeaching(board.read(),'十五').actions[0]);send('try');reload();
assert.equal(growth.s.facts.length,81);
assert.equal(growth.s.points,5);
console.log('Pass: 81 practice cells, incorrect answers, retries, reloads, points and preserved graded lesson.');
