import assert from 'node:assert/strict';
import {more,extraQuestion,extraRepeat,extraSimulate,extraContent} from '../src/topics.js';
import {lessons,sets} from '../src/lesson-model.js';

const answers={
 place:['tens',[23,46,62,54]],
 add:['carry',[35,51,75,64]],
 fraction:['same',[[3,4],[2,3],[3,5],[5,6]]],
 equiv:['scale',[[2,4],[3,6],[6,8],[6,9]]],
 unlike:['common',[[5,6],[5,12],[4,6],[13,12]]],
 ratio:['multiply',[[3,6],[4,6],[6,15],[6,8]]]
};
function checkContent(page){
 const {art,line,buttons,prompt}=extraContent(page);
 assert.ok(line&&prompt);
 assert.match(art,/^<svg.*role="img" aria-label="[^"]+"/);
 assert.doesNotMatch(art,/undefined|NaN|Infinity|<script|(?:width|height)="-/);
 assert.deepEqual(buttons,page.stage==='ask'?Object.entries(sets[page.chosen].choices):[]);
}
let count=0;
assert.deepEqual(more.map(t=>t.id),Object.keys(answers));
for(const topic of more){
 const {id,cards,recall,choices}=topic;
 assert.equal(cards.length,3);
 assert.ok(!cards.some(c=>c.join()===recall.join()));
 const [correct,expected]=answers[id];
 const chosen=sets.findIndex(t=>t.id===id);
 const model=lessons();
 model.send('topic-'+chosen);
 for(const [index,card] of [...cards,recall].entries()){
   const p=index===3?model.send('recall'):index>0?model.send('next'):model.read();
   assert.deepEqual(p.card,card);
   assert.equal(p.caption,extraQuestion(id,card));
   assert.equal(p.recall,index===3);
   if(index===1||index===2){
     assert.equal(p.stage,'repeat');
     assert.equal(p.rule.kind,correct);
   }
   for(const kind of Object.keys(choices)){
     checkContent(model.send('edit'));
     const again=model.send(kind);
     checkContent(again);
     assert.equal(again.review,extraRepeat({kind,id},card));
     const result=model.send('try');
     checkContent(result);
     assert.equal(result.result.ok,kind===correct);
     if(kind===correct)assert.deepEqual(result.result.value,expected[index]);
     assert.deepEqual(lessons(model.snapshot()).read().result,result.result);
     count++;
   }
   model.send('edit');
   model.send(correct);
   assert.equal(model.send('try').result.ok,true);
 }
}
assert.equal(count,52);
assert.equal(extraSimulate('add',[27,8],{id:'add',kind:'concat'}).value,215);
assert.deepEqual(extraSimulate('unlike',[1,2,1,3],{id:'unlike',kind:'both'}).value,[2,5]);
assert.throws(()=>extraSimulate('unlike',[1,2,1,3],{id:'fraction',kind:'both'}),/Incompatible/);
assert.throws(()=>extraRepeat({id:'ratio',kind:'constructor'},[1,2,3]),/Incompatible/);
console.log('Six math topics passed all 52 method, visual and resume checks, including seven-day reviews.');
