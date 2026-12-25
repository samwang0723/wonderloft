import assert from 'node:assert/strict';
import {timesSets,timesSkills,timesQuestion,timesRepeat,timesSimulate,timesContent,timesInput,timesHints,timesGrid,timesChoices} from '../src/times.js';
const countStars=svg=>(svg.match(/class="row-star"/g)||[]).length;
const proper=svg=>assert(!/NaN|undefined|Infinity/.test(svg));
const keys=[];
assert.equal(timesSets.length,9);
for(const [i,topic] of timesSets.entries()){
 const a=i+1,{id,cards,recall,choices}=topic;
 assert.equal(id,'times'+a);
 assert(timesSkills[id][3].includes(String(a)));
 assert(timesHints[id]);
 assert.equal(cards.length,3);
 assert.equal(new Set([...cards,recall].map(c=>c[1])).size,4);
 for(const card of [...cards,recall]){
  const [size,rows]=card;
  assert.equal(size,a);
  assert(timesQuestion(id,card).includes(String(rows)));
  const p={id,card,stage:'ask'};
  const c=timesContent(p);
  assert.deepEqual(c.buttons,Object.entries(choices));
  assert.equal(countStars(c.art),a*rows);
  assert(c.art.includes('= ?'));
  proper(c.art);
  for(const [kind,caption] of Object.entries(choices)){
    const rule={id,kind};
    assert.equal(timesInput(p,caption),kind);
    assert.equal(timesInput(p,caption.replace(/一/g,'1').replace(/兩/g,'2')),kind);
    const rep=timesRepeat(rule,card);
    assert(rep.length>=5);
    const pre=timesContent({...p,stage:'repeat',rule});
    assert.equal(pre.prompt,rep);
    assert(pre.art.includes('= ?'));
    const result=timesSimulate(id,card,rule);
    assert.equal(result.ok,kind==='rows');
    assert.equal(result.actual,size*rows);
    assert.equal(result.value,kind==='rows'?size*rows:kind==='sum'?size+rows:size*(rows+1));
    const after=timesContent({...p,stage:'result',rule,result});
    proper(after.art);assert.equal(after.buttons.length,0);
    assert(after.art.includes(result.ok?' = ':' ≠ '));
  }
  assert.equal(timesInput(p,String(size*rows)),null);
  assert.equal(timesInput(p,size+'乘以'+rows),'rows');
  assert.equal(timesInput(p,size+'加'+rows),'sum');
  assert.equal(timesInput(p,'每次加'+size),'rows');
  assert.equal(timesInput(p,'從0開始每次加'+size+'1共加'+rows+'次'),'rows');
  assert.equal(timesInput(p,'1排1排數'),'rows');
  assert.equal(timesInput(p,'1排1排數還是2個數相加'),null);
  assert.equal(timesInput(p,'每次加'+(size+2)),null);
  assert.equal(timesInput(p,'14加14'),null);
  assert.equal(timesInput(p,Array(rows).fill(size).join('加')),'rows');
 }
 for(let b=1;b<=9;b++){
  keys.push(a+'x'+b);
  const card=[a,b],page={id,card,practice:true,stage:'ask'};
  const choices=timesChoices(card),values=Object.values(choices);
  assert.deepEqual(choices,timesChoices([a,b]));
  assert.equal(new Set(values).size,3);
  assert(values.every(v=>+v>0&&+v<=81));
  assert(values.includes(String(a*b)));
  const c=timesContent(page);
  assert.equal(countStars(c.art),a*b);
  assert(c.art.includes('= ?'));
  assert.deepEqual(c.buttons,Object.entries(choices));
  for(const [kind,value] of c.buttons){
   const rule={id,kind};
   assert.equal(timesInput(page,value),kind);
   assert.equal(timesInput(page,'我猜是'+value+'顆星'),kind);
   assert(timesRepeat(rule,card).includes('是 '+value+'，'));
   const result=timesSimulate(id,card,rule);
   assert.equal(result.value,Number(value));assert.equal(result.ok,Number(value)===a*b);
   const after=timesContent({...page,rule,result,stage:'result'});
   assert(after.art.includes(result.ok?' = ':' ≠ '));proper(after.art);
  }
 }
}
assert(!timesSimulate('times2',[2,2],{id:'times2',kind:'sum'}).ok);
assert.throws(()=>timesSimulate('times2',[2,9],{id:'times3',kind:'rows'}));
assert.throws(()=>timesSimulate('times2',[2,9],{id:'times2',kind:'other'}));
const empty=timesGrid([]),full=timesGrid(keys);
assert.equal((empty.match(/<button/g)||[]).length,81);
assert(!empty.includes('class="solved"'));
assert.equal((full.match(/class="solved"/g)||[]).length,81);
assert(full.includes('81 / 81'));
assert(timesGrid(['1x1','1x1','2x10','<button>']).includes('1 / 81'));
for(const k of keys)assert(empty.includes('data-j="fact-'+k+'"'));
console.log('Pass: all 81 multiplication drills, 36 teaching cards, diagrams, spoken methods and 9×9 progress grid.');
