// No network, microphone or personal data. A pupil replays an explicit
// instruction against the quantities on a card. Verification is independent.
import {extensions,subject} from './subjects.js';
import {timesChoices} from './times.js';
export const sets=[
 {id:'money',title:'找零錢',cards:[[52,38],[43,17],[60,24]],recall:[71,46]},
 {id:'candy',title:'數糖果',cards:[[4,3],[5,4],[2,6]],recall:[3,5]},
 {id:'pie',title:'分蔥油餅',cards:[[4],[8],[2,4]],recall:[6]},...extensions
];
export function question(id,card){
 const [a,b]=card;
 if(id==='money')return '我有 '+a+' 元，買餅乾花了 '+b+' 元，還剩多少錢？';
 if(id==='candy')return '每袋有 '+a+' 顆糖，'+b+' 袋共有幾顆糖？';
 if(id!=='pie')return subject(id).question(id,card);
 return b?'一樣大的餅，分給 2 人或 4 人，哪邊每人拿得多？':a+' 個人分一張餅，每個人要一樣多。怎麼分？';
}
// A demonstration that matches one actual bag means 'copy the bag'.
// A different instruction keeps its literal count in the replay.
const rCount=(rule,a)=>rule.perBag??a;
export function repeat(rule,card){
 const [a,b]=card;
 if(rule.id)return subject(rule.id).repeat(rule,card);
 switch(rule.kind){
  case 'difference':return '十位和個位都用大的減小的。';
  case 'exchange':return '我拿 1 枚十元換成 '+rule.count+' 枚一元，再付錢。';
  case 'add':return '把每袋的顆數和袋數加起來。';
  case 'groups':return '每袋擺一排，每排放 '+(rCount(rule,a))+' 顆，擺 '+b+' 排。';
  case 'cut':return '每人拿一塊，切成 '+a+' 塊'+(rule.equal?'，每塊一樣大。':'，大小隨我切。');
  case 'compare':return '你說分給 '+rule.count+' 人時，每人拿得多。';
  default:throw Error('Unknown board action');
 }
}
export function simulate(id,card,r){
 const [a,b]=card;
 if(extensions.some(t=>t.id===id))return subject(id).simulate(id,card,r);
 if(id==='money'){
  const tens=Math.floor(a/10),ones=a%10,costTens=Math.floor(b/10),costOnes=b%10;
  if(r.kind==='exchange'){
   const available=ones+r.count,leftTens=tens-1-costTens;
   const enough=available>=costOnes,rest=enough?10*leftTens+available-costOnes:null;
   const total=enough?rest+b:(tens-1)*10+available;
   return {tens:tens-1,ones:available,costTens,costOnes,rest,total,enough,ok:enough&&total===a};
  }
  if(r.kind==='difference'){
   const rest=10*Math.abs(tens-costTens)+Math.abs(ones-costOnes);
   return {rest,total:b+rest,ok:b+rest===a};
  }
 }
 if(id==='candy'&&['add','groups'].includes(r.kind)){
   const total=r.kind==='add'?a+b:Array.from({length:b},()=>rCount(r,a)).reduce((x,y)=>x+y,0);
   return {total,actual:a*b,ok:total===a*b};
 }
 if(id==='pie'){
   if(b&&r.kind==='compare')return {first:a,second:b,pick:r.count,ok:1/r.count===Math.max(1/a,1/b)};
   if(!b&&r.kind==='cut'){
     const parts=Array.from({length:a},(_,i)=>r.equal?1/a:[1.6,.4,1.25,.75][i%4]/a);
     return {parts,ok:parts.every(v=>Math.abs(v-1/a)<1e-6)};
   }
 }
 throw Error('This rule cannot be used on this card');
}

export function lessons(saved){
 const blank=()=>({index:0,rule:null,stage:'ask',count:0,result:null,passed:0});
 const pages=sets.map(blank);
 let chosen=0,drill=null;
 function read(){
  const topic=sets[chosen],p=drill||pages[chosen],card=drill?drill.fact:p.index===3?topic.recall:topic.cards[p.index];
  return {...p,practice:!!drill,recall:p.index===3,chosen,id:topic.id,card,caption:question(topic.id,card),
    completed:pages.map(page=>page.passed===3),review:p.rule?repeat(p.rule,card):''};
 }
 function send(action){
  if(/^fact-[1-9]x[1-9]$/.test(action)){
   const fact=action.slice(5).split('x').map(Number);
   chosen=sets.findIndex(t=>t.id==='times'+fact[0]);
   drill={...blank(),fact};
   return read();
  }
  const page=drill||pages[chosen],{stage,index,card,id,rule,result}=read();
  function accept(next){
    page.rule=next;page.result=null;page.stage='repeat';
  }
  if(action.startsWith('topic-')){
    const n=Number(action.slice(6));
    if(Number.isInteger(n)&&sets[n]){chosen=n;drill=null}
  }else if(action==='reset'){drill=null;pages[chosen]=blank()}
  else if(action==='recall'){drill=null;pages[chosen]={...blank(),passed:3,index:3}}
  else if(action==='edit'){
    page.stage='ask';page.rule=null;page.result=null;
  }else if(stage==='ask'){
    if(chosen>=3&&Object.hasOwn(drill?timesChoices(card):sets[chosen].choices,action))accept({id,kind:action});
    if(id==='money'){
     if(action==='difference')accept({kind:'difference'});
     if(action==='borrow')accept({kind:'exchange',count:1});
     if(action==='exchange'){page.stage='build';page.count=0}
    }
    if(id==='candy'){
      if(action==='add')accept({kind:action});
      if(action==='groups'){page.stage='line';page.count=0}
    }
    if(id==='pie'){
      if(index===2){
        if(action==='two'||action==='four')accept({kind:'compare',count:action==='two'?2:4});
      }else if(action==='cut'||action==='equal')accept({kind:'cut',equal:action==='equal'});
    }
  }else if(stage==='line'){
   if(action==='more')page.count=Math.min(6,page.count+1);
   if(action==='less')page.count=Math.max(0,page.count-1);
   if(action==='give'&&page.count)accept({kind:'groups',perBag:page.count===card[0]?null:page.count});
  }else if(stage==='build'){
   const delta={more:1,less:-1,five:5}[action];
   if(delta)page.count=Math.min(15,Math.max(0,page.count+delta));
   if(action==='give'&&page.count)accept({kind:'exchange',count:page.count});
  }else if(stage==='repeat'&&action==='try'){
   page.result=simulate(id,card,rule);
   page.stage=rule.kind==='exchange'&&page.result.enough?'pay':'result';
  }else if(stage==='pay'&&action==='pay')page.stage='result';
  else if(stage==='result'&&action==='next'&&!drill&&result.ok&&index<2){
    page.index++;page.result=null;
    if(id==='pie'&&page.index===2){page.rule=null;page.stage='ask'}
    else page.stage='repeat';
  }
  if(page.stage==='result'&&page.result.ok)page.passed=Math.min(3,Math.max(page.passed,page.index+1));
  return read();
 }
 // Only persist numeric quantities and known actions. Rebuild the result
 // using today's simulator rather than trusting an old calculation.
 for(const [i,topic] of sets.entries()){
   const v=saved?.pages?.[topic.id];
   if(!v||!Number.isInteger(v.index)||v.index<0||v.index>3)continue;
   chosen=i;
   const p=pages[i];p.index=v.index;
   p.passed=v.passed===p.index+1&&v.passed<=3?v.passed:p.index;
   const n=Number.isInteger(v.count)&&v.count>=0&&v.count<=15?v.count:0;
   if(v.stage==='ask'){p.count=n;continue}
   const r=v.rule;
   const kind=r?.kind;
   if(topic.id==='money'&&(v.stage==='build'||kind==='exchange')||
      topic.id==='candy'&&(v.stage==='line'||kind==='groups')){
    const money=topic.id==='money';
    send(money?'exchange':'groups');
    const amount=r?(money?r.count:r.perBag??read().card[0]):n;
    if(Number.isInteger(amount)&&amount>0&&amount<=(money?15:6))p.count=amount;
    if(r)send('give');
   }else if(kind==='cut')send(r.equal?'equal':'cut');
   else if(kind==='compare')send(r.count===2?'two':'four');
   else if(typeof kind==='string'&&(kind==='add'||kind==='difference'||Object.hasOwn(topic.choices||{},kind)))send(kind);
   if(v.stage==='pay'||v.stage==='result')send('try');
   if(v.stage==='result')send('pay');
   if(!['build','line'].includes(p.stage))p.count=n;
 }
 chosen=Number.isInteger(saved?.chosen)&&sets[saved.chosen]?saved.chosen:0;
 const d=saved?.drill;
 if(d&&typeof d.key==='string'&&/^[1-9]x[1-9]$/.test(d.key)){
   send('fact-'+d.key);
   if(typeof d.kind==='string'&&Object.hasOwn(timesChoices(drill.fact),d.kind)){
    send(d.kind);
    if(d.result===true)send('try');
   }
 }
 function snapshot(){
   const practice=drill?{key:drill.fact.join('x'),kind:drill.rule?.kind||null,result:drill.stage==='result'}:null;
   return {chosen,drill:practice,pages:Object.fromEntries(pages.map(({result,...p},i)=>[sets[i].id,p]))};
 }
 return {send,read,snapshot};
}
