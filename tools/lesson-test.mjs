import assert from 'node:assert/strict';
import {lessons,sets,simulate,question} from '../src/lesson-model.js';
import {purse,pie,bags,math} from '../src/lesson-art.js';

const blank=lessons();
assert.deepEqual(blank.read().completed,sets.map(()=>false));
for(const set of sets)for(const card of set.cards)assert(question(set.id,card).length>5);
for(const [i,card] of sets[0].cards.entries()){
 const diff=simulate('money',card,{kind:'difference'});
 assert.deepEqual([diff.rest,diff.total],[[26,64],[34,51],[44,68]][i]);
 assert(!diff.ok);
 for(let count=1;count<=15;count++){
  const check=simulate('money',card,{kind:'exchange',count});
  assert.equal(check.ok,count===10);
  if(count===10)assert.equal(check.rest,[14,26,36][i]);
  if(!check.enough)assert.equal(check.rest,null);
 }
}
for(const [i,card] of sets[1].cards.entries()){
 const sum=simulate('candy',card,{kind:'add'});
 assert.equal(sum.total,[7,9,8][i]);assert.equal(sum.ok,false);
 const groups=simulate('candy',card,{kind:'groups'});
 assert.equal(groups.total,[12,20,12][i]);assert.equal(groups.ok,true);
}
for(const n of [4,8])for(const equal of [false,true]){
 const step=simulate('pie',[n],{kind:'cut',equal});
 assert.equal(step.ok,equal);
 assert(Math.abs(1-step.parts.reduce((s,x)=>s+x,0))<1e-6);
}
const p=blank.send;
for(const c of ['next','pay','try'])assert.equal(p(c).stage,'ask');
assert.equal(p('borrow').stage,'repeat');assert.equal(p('try').result.ones,3);assert.equal(p('next').index,0);
p('edit');p('difference');assert.equal(p('try').result.total,64);
p('edit');p('exchange');assert.equal(p('give').stage,'build');
for(let j=0;j<22;j++)p('more');assert.equal(blank.read().count,15);
for(let j=0;j<5;j++)p('less');
p('give');
for(let j=0;j<3;j++){
 assert.equal(blank.read().index,j);assert.equal(blank.read().stage,'repeat');
 const r=p('try');assert.equal(r.rule.count,10);assert.equal(r.stage,'pay');
 assert.equal(p('pay').passed,j+1);p('next');
}
p('topic-1');p('add');assert(!p('try').result.ok);p('edit');p('groups');p('more');p('more');p('give');
assert.equal(p('try').result.total,6);
p('edit');p('groups');for(let i=0;i<4;i++)p('more');p('give');
for(let j=0;j<3;j++){assert.equal(p('try').passed,j+1);p('next')}
p('topic-2');p('cut');assert(!p('try').result.ok);p('edit');p('equal');
p('try');p('next');assert.equal(p('try').result.parts.length,8);p('next');
p('four');assert.equal(p('try').result.ok,false);p('edit');p('two');
assert.deepEqual(p('try').completed.slice(0,3),[true,true,true]);
assert.equal(p('topic-0').index,2);
assert.deepEqual(p('reset').completed.slice(0,3),[false,true,true]);
assert.equal((purse(4,12).match(/class="coin /g)||[]).length,16);
assert.equal((bags(5,4).match(/class="sweet"/g)||[]).length,20);
for(const view of [math('52 − 38 = ?'),pie(Array(8).fill(1/8),1),bags(5,4)])assert(!/undefined|NaN/.test(view));
console.log('Pass: all 9 teaching cards, 45 exchanges, misunderstood rules, transfer, subject memory, reset and diagrams.');
