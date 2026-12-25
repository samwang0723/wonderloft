import {addedSkills} from './subjects.js';
export const pupils={
 qing:['小晴','愛問為什麼','我想知道這樣做的原因！','#3c7ab7'],
 zhe:['阿哲','做事很仔細','讓我再檢查一次。','#237f7e'],
 le:['樂樂','總想試試看','耶！我還想再試試！','#dd7333'],
 qi:['小齊','喜歡排整齊','我把步驟都記下來了。','#aa416d']
};
export const goods={shoe:['小紅鞋',10],top:['條紋上衣',15],bag:['葡萄書包',30]};
export const skills={
 place:[1,1,'十位與個位','一袋有 10 個。先算整袋，再加散的。','拿 23 根吸管，每十根綁一捆，請孩子說說剩下幾根。'],
 add:[1,2,'進位加法','個位滿十，就進一個十。','一起數兩把豆子，湊到十顆就移進小碗。','place'],
 money:[2,1,'退位減法','一枚十元能換十枚一元。','把 52 元放在桌上，輪流當店員，買一個 38 元的東西。','place'],
 candy:[2,1,'等量分組','每袋擺成一排，再把每排加起來。','用積木裝三袋，每袋四個，讓孩子擺一擺，說說怎麼數。'],
 pie:[2,2,'平分與大小','餅要平分，人越多，每人拿越少。','把兩張同樣大的紙分別對摺一次和兩次，疊起來比一比。'],
 fraction:[3,1,'同分母加法','每份一樣大，分母不變，份數相加。','把一張紙折成四格，塗一格再塗兩格，看看一共幾格。','pie'],
 equiv:[4,1,'等值分數','分子分母同乘一個非零的數，大小不變。','把半張紙再分成兩份，和整張紙的四分之二疊起來比。','fraction'],
 unlike:[5,1,'異分母加法','先通分，讓每份一樣大，再相加。','拿兩條一樣長的紙條，一條折成二等份，一條折成三等份，再試著都折成六等份。','equiv'],
 ratio:[6,1,'等比放大','果汁和水都乘同一個倍數，濃度才一樣。','用同一支湯匙調一杯糖水，再調兩倍的量。怎麼讓兩杯一樣甜？','candy'],...addedSkills
};
export const course=Object.keys(skills);
const KEY='wonderloft.study.1',DAY=86400000;
const taipei=t=>new Date(t+8*3600000);
const day=t=>taipei(t).toISOString().slice(0,10);
export function semester(t){
 const d=taipei(t),md=100*(d.getUTCMonth()+1)+d.getUTCDate();
 return {year:d.getUTCFullYear()-(md<831?1:0),term:md>=211&&md<831?2:1};
}
const integer=(v,max=1e8)=>Number.isSafeInteger(v)&&v>0&&v<=max?v:0;
export function createGrowth(storage,clock=Date.now,random=Math.random){
 let saved=true,x={};
 try{storage??=window.localStorage;x=JSON.parse(storage.getItem(KEY)||'{}')||{}}catch{saved=false}
 const valid=id=>Object.hasOwn(pupils,id);
 const log={};
 for(const id of course){
   const h=x.log?.[id]||{};
   log[id]={done:integer(h.done,3),first:integer(h.first,9e15),review:!!h.review,practice:!!h.practice,seen:!!h.seen,help:!!h.help};
 }
 const facts=Array.isArray(x.facts)?[...new Set(x.facts.filter(k=>typeof k==='string'&&/^[1-9]x[1-9]$/.test(k)))]:[];
 const s={facts,grade:integer(x.grade,6)||2,auto:x.auto!==false,points:integer(x.points),rewards:x.rewards!==false,
  year:integer(x.year,9999)||semester(clock()).year,who:valid(x.who)?x.who:'qing',
  candidates:[...new Set((Array.isArray(x.candidates)?x.candidates:[]).filter(valid))].slice(0,2),picked:!!x.picked,
  shelf:Array.isArray(x.shelf)?x.shelf.filter(g=>integer(g,5)).slice(-5):[],log,owned:{},wear:{},days:{},board:x.board};
 for(const k of Object.keys(goods)){s.owned[k]=!!x.owned?.[k];s.wear[k]=s.owned[k]&&!!x.wear?.[k]}
 for(const key of Object.keys(x.days||{}).sort().slice(-40)){
  const a=x.days[key];
  if(/^\d{4}-\d\d-\d\d$/.test(key)&&a)s.days[key]={voice:integer(a.voice,900),tries:integer(a.tries),new:integer(a.new)};
 }
 function save(){
   try{storage.setItem(KEY,JSON.stringify(s));saved=true}catch{saved=false}
 }
 function sync(){
   const y=semester(clock()).year;
   if(y<=s.year)return;
   if(s.auto){
    const previous=s.grade;
    while(s.year<y&&s.grade<6){s.shelf.push(s.grade++);s.year++}
    if(s.grade!==previous)s.wear.shoe=false;
   }
   s.year=y;s.shelf=s.shelf.slice(-5);save();
 }
 function today(){
   const k=day(clock());
   if(!s.days[k]){
    s.days[k]={voice:0,tries:0,new:0};
    for(const old of Object.keys(s.days))if(old<day(clock()-39*DAY))delete s.days[old];
   }
   return s.days[k];
 }
 function due(id){
   const h=log[id];
   return h.done===3&&!h.review&&clock()-h.first>=7*DAY;
 }
 function recommend(pool=course){
   const dueNow=pool.find(due);
   if(dueNow)return dueNow;
   const term=semester(clock()).term;
   const current=pool.filter(id=>skills[id][0]===s.grade&&skills[id][1]===term);
   const same=pool.filter(id=>skills[id][0]===s.grade);
   let id=[...current,...same,...pool.filter(id=>skills[id][0]>s.grade),...pool].find(id=>log[id].done<3);
   while(id&&skills[id][5]&&log[skills[id][5]].done<3)id=skills[id][5];
   return id;
 }
 // Completed cards are the receipts. The same card only counts once.
 function record(p,snapshot,attempt=false){
   sync();s.board=snapshot;
   const h=log[p.id];
   let delta=0,learned=false;
   if(p.practice){
    if(attempt&&p.stage==='result'){
     const a=today(),k=p.card.join('x');a.tries++;
     if(p.result.ok&&!s.facts.includes(k)){s.facts.push(k);a.new++;learned=true}
    }
    save();return {delta,learned};
   }
   if(attempt&&p.stage==='result'){
    const a=today();a.tries++;h.seen=true;h.practice=!p.result.ok;
    if(p.result.ok){
     if(p.recall&&due(p.id)){
      h.review=true;delta=h.help?0:4;learned=true;
     }else if(!p.recall&&p.index===h.done){
      if(!h.done)h.first=clock();
      delta=h.done===0?3:2;h.done++;learned=true;
     }
     if(learned)a.new++;
     if(!s.rewards)delta=0;
     s.points+=delta;
    }
   }
   save();return {delta,learned};
 }
 function change(key,value){
  if(key==='grade'&&integer(value,6)){s.grade=value;s.year=semester(clock()).year}
  if(key==='auto'){s.auto=!!value;s.year=semester(clock()).year}
  if(key==='rewards')s.rewards=!!value;
  save();
 }
 function draw(){
   let pool=Object.keys(pupils);
   if(!s.picked){
     if(s.candidates.length>=2)return false;
     pool=pool.filter(k=>!s.candidates.includes(k));
     s.candidates.push(pool[Math.floor(random()*pool.length)]);
   }else{
     if(s.points<20||!s.rewards)return false;
     pool=pool.filter(k=>k!==s.who);
     s.who=pool[Math.floor(random()*pool.length)];s.points-=20;
   }
   save();return true;
 }
 function choose(id){
   if(s.picked||!s.candidates.includes(id))return false;
   s.who=id;s.picked=true;s.candidates=[];save();return true;
 }
 function toggle(k){
   if(!Object.hasOwn(goods,k))return false;
   if(!s.owned[k]){
    if(!s.rewards||s.points<goods[k][1])return false;
    s.points-=goods[k][1];s.owned[k]=true;
   }
   s.wear[k]=!s.wear[k];save();return true;
 }
 sync();
 return {s,sync,change,due,record,recommend,toggle,choose,draw,get saved(){return saved},
   term:()=>semester(clock()).term,
   week:()=>Array.from({length:7},(_,i)=>{const k=day(clock()-(6-i)*DAY);return {date:k,tries:0,new:0,...s.days[k]}}),
   remaining:()=>900-today().voice,
   charge:seconds=>{const a=today();a.voice=Math.min(900,a.voice+Math.ceil(Math.max(seconds,0)));save()},
   hint:id=>{if(due(id)){log[id].help=true;save()}},
   wait:id=>Math.max(0,Math.ceil((log[id].first+7*DAY-clock())/DAY))};
}
