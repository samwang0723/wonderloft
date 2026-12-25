import assert from 'node:assert/strict';
import test from 'node:test';
import {createGrowth,course,goods,semester} from '../src/growth.js';
import {lessons,sets} from '../src/lesson-model.js';

const DAY=86400000;
const start=Date.parse('2026-12-25T10:00:00+08:00');
const atMidnight=date=>Date.parse(date+'T00:00:00+08:00');
const byId=id=>'topic-'+sets.findIndex(t=>t.id===id);
const method={
 money:'exchange five five give',candy:'groups more more more more give',pie:'equal',
 place:'tens',add:'carry',fraction:'same',equiv:'scale',unlike:'common',ratio:'multiply',
 phonics:'initial',radical:'component',measure:'shape',antonym:'opposite',punctuation:'intent',reading:'cause',
 ...Object.fromEntries(Array.from({length:9},(_,i)=>['times'+(i+1),'rows']))
};

// Exercise real board snapshots through a string-only storage boundary.
function session(now=start){
 const disk=new Map();
 const storage={getItem:k=>disk.get(k),setItem:(k,v)=>disk.set(k,String(v))};
 let growth,board;
 function reload(){
   growth=createGrowth(storage,()=>now,()=>0);
   board=lessons(growth.s.board);
 }
 reload();
 function send(actions){
   let receipt;
   for(const action of actions.split(' ')){
     const before=board.read(),p=board.send(action);
     const answered=p.stage==='result'&&(action==='try'||action==='pay')&&before.stage!=='result';
     receipt=growth.record(p,board.snapshot(),answered);
   }
   return receipt;
 }
 function resume(){
   const visible=()=>{
     const p=board.read();
     if(!['build','line'].includes(p.stage))delete p.count;
     return p;
   };
   const before=visible(),points=growth.s.points;
   reload();
   assert.deepEqual(visible(),before,'reload '+before.id+' / '+before.stage);
   assert.equal(growth.s.points,points);
 }
 function solve(){
   const {id,index,stage}=board.read();
   if(stage==='ask'){
     const action=id==='candy'?'groups '+'more '.repeat(board.read().card[0])+'give':
                  id==='pie'&&index===2?'two':method[id];
     send(action);
   }
   assert.equal(board.read().stage,'repeat');
   let receipt=send('try');
   if(board.read().stage==='pay'){resume();receipt=send('pay')}
   assert.equal(board.read().result?.ok,true,id+' / '+index);
   resume();
   return receipt;
 }
 function complete(id){
   send(byId(id)+' reset');
   const deltas=[solve().delta];
   for(let i=1;i<3;i++){send('next');deltas.push(solve().delta)}
   return deltas;
 }
 return {get g(){return growth},get p(){return board.read()},send,resume,solve,complete,
   advance:n=>{now+=n;growth.sync()}};
}

test('resume unfinished teaching, mistakes, transferred rules and multiple topics',()=>{
 const s=session();
 for(const action of ['exchange','five',byId('candy'),'groups','more','give','try']){
   s.send(action);s.resume();
 }
 assert.equal(s.g.s.log.candy.practice,true);
 assert.equal(s.g.s.points,0);
 s.send(byId('money'));assert.equal(s.p.count,5);
 s.send('five give try');s.resume();assert.equal(s.p.stage,'pay');
 assert.equal(s.g.s.points,0);
 assert.equal(s.send('pay').delta,3);s.resume();
 s.send('next');s.resume();assert.equal(s.p.rule.count,10);
 s.send(byId('candy'));assert.equal(s.p.result.ok,false);
 s.send('edit');s.resume();s.solve();
 assert.equal(s.g.s.log.candy.practice,false);
 s.send('next');s.resume();s.solve();assert.equal(s.p.result.total,20);
 assert.deepEqual([s.g.week()[6].tries,s.g.week()[6].new],[4,3]);
});

test('all courses earn once per card, then once per unaided recall',()=>{
 const s=session();
 assert.deepEqual(sets.map(t=>t.id).sort(),[...course].sort());
 assert.equal(s.g.recommend(),'place');
 for(const id of course){
   assert.deepEqual(s.complete(id),[3,2,2]);
   assert.deepEqual(s.complete(id),[0,0,0]);
   assert.equal(s.g.wait(id),7);
 }
 assert.equal(s.g.s.points,course.length*7);
 assert.equal(s.g.recommend(),undefined);
 s.advance(7*DAY-1);
 assert.equal(s.g.due('money'),false);assert.equal(s.g.wait('money'),1);
 s.send(byId('money')+' recall');assert.equal(s.solve().delta,0);
 s.advance(1);s.resume();
 for(const id of course){
   assert.equal(s.g.recommend(),id);
   assert.equal(s.g.due(id),true);
   s.send(byId(id)+' recall');s.resume();assert.equal(s.p.recall,true);
   assert.deepEqual(s.solve(),{learned:true,delta:4});
   assert.equal(s.g.due(id),false);
   s.send('recall');assert.deepEqual(s.solve(),{learned:false,delta:0});
 }
 assert.equal(s.g.s.points,course.length*11);
 assert.equal(s.g.week()[6].new,course.length);
 assert.equal(s.g.week()[0].tries,0);
});

test('recall hint persists through failed attempts and waives the bonus',()=>{
 const s=session();s.complete('money');s.advance(7*DAY);
 s.send('recall difference try');assert.equal(s.g.due('money'),true);
 s.g.hint('money');s.resume();s.send('edit');
 assert.deepEqual(s.solve(),{learned:true,delta:0});
 assert.equal(s.g.s.points,7);assert.equal(s.g.due('money'),false);
});

test('two free distinct draws, one choice, paid redraw, wardrobe and insufficient funds',()=>{
 const s=session();
 assert(s.g.draw());s.resume();assert(s.g.draw());assert(!s.g.draw());
 const [a,b]=s.g.s.candidates;
 assert(a&&b&&a!==b);assert(!s.g.choose('invalid'));assert(s.g.choose(b));
 s.resume();assert.equal(s.g.s.who,b);assert(!s.g.choose(a));
 assert(!s.g.draw());assert(!s.g.toggle('shoe'));assert(!s.g.toggle('unknown'));
 // Nine topics give exactly 63 points, 12 short of all three items and a redraw.
 for(const id of course.slice(0,9))s.complete(id);
 let balance=s.g.s.points;
 assert(s.g.draw());s.resume();assert.notEqual(s.g.s.who,b);
 assert.equal(s.g.s.points,balance-=20);
 for(const key of ['shoe','top']){
   assert(s.g.toggle(key));s.resume();assert(s.g.s.owned[key]&&s.g.s.wear[key]);
   assert.equal(s.g.s.points,balance-=goods[key][1]);
   assert(s.g.toggle(key));assert(!s.g.s.wear[key]);assert(s.g.toggle(key));
   assert.equal(s.g.s.points,balance);
 }
 assert(!s.g.toggle('bag'));assert.equal(s.g.s.points,balance);
 s.advance(7*DAY);
 for(const id of course.slice(0,3)){s.send(byId(id)+' recall');s.solve()}
 assert(s.g.toggle('bag'));s.resume();assert.equal(s.g.s.points,0);assert(s.g.s.wear.bag);
});

test('disabling rewards blocks spending and future payouts without stopping progress',()=>{
 const s=session();s.g.draw();s.g.choose(s.g.s.candidates[0]);
 for(const id of course.slice(0,4))s.complete(id);
 s.g.change('rewards',false);s.resume();
 assert(!s.g.draw());assert(!s.g.toggle('top'));
 const id=course[4];assert.deepEqual(s.complete(id),[0,0,0]);
 s.advance(7*DAY);s.send('recall');assert.deepEqual(s.solve(),{learned:true,delta:0});
 s.g.change('rewards',true);assert.deepEqual(s.complete(id),[0,0,0]);
 assert.equal(s.g.s.points,28);
});

test('Taiwan term boundaries, automatic promotion, opt-out and manual grade',()=>{
 const spring=atMidnight('2027-02-11'),fall=atMidnight('2027-08-31');
 assert.deepEqual(semester(spring-1),{term:1,year:2026});
 assert.deepEqual(semester(spring),{term:2,year:2026});
 assert.deepEqual(semester(fall-1),{term:2,year:2026});
 assert.deepEqual(semester(fall),{term:1,year:2027});
 const s=session(fall-1);
 assert.equal(s.g.recommend(),'pie');
 s.complete('money');s.complete('pie');s.g.toggle('shoe');
 s.advance(1);s.resume();
 assert.equal(s.g.s.grade,3);assert.deepEqual(s.g.s.shelf,[2]);
 assert(s.g.s.owned.shoe&&!s.g.s.wear.shoe);
 s.g.change('auto',false);s.advance(366*DAY);s.resume();assert.equal(s.g.s.grade,3);
 s.g.change('grade',4);s.g.change('grade',7);s.resume();assert.equal(s.g.s.grade,4);
 s.g.change('auto',true);s.advance(5*366*DAY);s.resume();
 assert.equal(s.g.s.grade,6);assert.deepEqual(s.g.s.shelf,[2,4,5]);
});

test('voice budget is saved per Taipei date and capped at 15 minutes',()=>{
 const s=session(atMidnight('2027-01-01')-1);
 s.g.charge(2.2);s.resume();assert.equal(s.g.remaining(),897);
 s.g.charge(999);assert.equal(s.g.remaining(),0);s.advance(1);
 assert.equal(s.g.remaining(),900);assert.equal(s.g.week()[6].date,'2027-01-01');
});

test('storage denial or corrupt data preserves a usable session and safe defaults',()=>{
 const denied=()=>{throw Error('denied')};
 for(const getItem of [denied,()=>'{']){
   const g=createGrowth({getItem,setItem:denied},()=>start);
   assert(!g.saved);assert.equal(g.s.grade,2);
   g.change('grade',1);g.charge(10);assert(g.draw());
   assert(!g.saved);assert.equal(g.s.grade,1);assert.equal(g.remaining(),890);
 }
 const g=createGrowth({getItem:()=>JSON.stringify({grade:-3,points:1e12,who:'bad',wear:{top:true},
   candidates:['bad','le','le'],log:{money:{done:4}}}),setItem:denied},()=>start);
 assert.deepEqual([g.s.grade,g.s.points,g.s.who,g.s.wear.top,g.s.log.money.done],[2,0,'qing',false,0]);
 assert.deepEqual(g.s.candidates,['le']);g.change('grade',5);assert(!g.saved);
 const forged={chosen:0,pages:{money:{index:0,stage:'result',rule:{kind:'difference'},result:{ok:true}}}};
 assert.equal(lessons(forged).read().result.ok,false);
});
