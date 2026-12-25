import assert from 'node:assert/strict';
import {interpretTeaching,createTeachInput} from '../src/teach-input.js';
import {lessons,sets} from '../src/lesson-model.js';

const money={id:'money',card:[52,38]},candy={id:'candy',card:[4,3]},pie={id:'pie',card:[4]},compare={id:'pie',card:[2,4]};
const check=(page,text,...expected)=>{
 const result=interpretTeaching(typeof page==='string'?{id:page,card:[2,3]}:page,text);
 assert.deepEqual(result.actions,expected,text+' '+result.message);
 if(!expected.length)assert.ok(result.message);
};
for(const text of ['','14','十四元','答案是十四','幫我算','我不知道','<script>alert(1)</script>','換零錢','換成十一元','不要換十個一元','兩枚十元換十個一元','十元換成十六個一元','十元換成十個一元？'])check(money,text);
for(const text of ['用一枚十元換十枚一元','把 10 元換成 10 個 1 元','一個十，拆成十個一','跟十位借一當十','１０元換成１０個１元'])check(money,text,'exchange','five','five','give');
check(money,'把十元換成七個一元','exchange','five','more','more','give');
check(money,'十位借一','borrow');
check(money,'借1個','borrow');
for(const text of ['大數減小數','用大的減小的','五減三是二，八減二是六'])check(money,text,'difference');
for(const text of ['十二','四三十二','14+3','4加30','14乘3','4x30','一共十二顆','可以教我四加三嗎？','要把四加三還是四乘三','每袋放八顆'])check(candy,text);
for(const text of ['四加三','3＋4','把4和3相加'])check(candy,text,'add');
for(const text of ['三袋各放四顆','四顆一排，放三排','每袋擺一排','每袋一排，每排四顆','4×3','四加四加四','每排放四顆'])check(candy,text,'groups','more','more','more','more','give');
check(candy,'每排放兩顆','groups','more','more','give');
for(const text of ['對半切兩次','平均分成四份','切成四塊一樣大','平分','切成四等份'])check(pie,text,'equal');
for(const text of ['切成四塊','隨便切','分成4份'])check(pie,text,'cut');
check(pie,'切成八等份');
check(compare,'四個人分的比較多','four');check(compare,'分給兩個人拿得比較多','two');
check(compare,'四個人分的比較少','two');check(compare,'二');
check('place','十位和個位');check('add','不用進位');
check('place','每袋有十個','tens');check('place','十位加個位','sum');check('place','十位和個位對調','swap');
check('add','個位滿十進一','carry');check('add','相加後直接寫','concat');
check('fraction','分母不加，分子相加','same');
check('fraction','分母不變，分子相加','same');check('fraction','分子分母都相加','both');
check('equiv','分子分母一起乘相同的數','scale');check('equiv','只乘分母','bottom');
check('unlike','先通分，再把分子相加','common');check('unlike','分子相加，分母相加','both');
check('unlike','上面加上面，下面加下面','both');
check({id:'ratio',card:[1,2,3]},'果汁和水都乘二');
check({id:'ratio',card:[1,2,3]},'果汁和水都乘以三','multiply');
check({id:'equiv',card:[1,2,2]},'分子和分母都乘以三');
check('ratio','兩邊一起乘相同的數','multiply');check('ratio','兩邊都加同樣的數','plus');
// Speaking a printed choice must produce exactly the same demonstration as touching it.
for(const [i,topic] of sets.entries()){
 for(const [kind,text] of Object.entries(topic.choices||{})){
  const model=lessons();
  model.send('topic-'+i);
  const {actions}=interpretTeaching(model.read(),text);
  assert.deepEqual(actions,[kind],text);model.send(actions[0]);
  assert.equal(model.read().stage,'repeat');assert.equal(model.read().result,null);
  model.send('try');
  assert.equal(model.read().result.ok,['tens','carry','same','scale','common','multiply','initial','component','shape','opposite','intent','cause','rows'].includes(kind),text);
 }
}
for(const [id,text,ok] of [['money','十元換成十個一元',true],['money','跟十位借一',false],['candy','每排放四顆',true],['candy','每排放兩顆',false],['pie','切成四塊',false],['pie','平分',true]]){
 const model=lessons();
 model.send('topic-'+sets.findIndex(t=>t.id===id));
 assert.equal(model.read().id,id);
 for(const action of interpretTeaching(model.read(),text).actions)model.send(action);
 assert.equal(model.read().stage,'repeat');assert.equal(model.read().result,null);
 model.send('try');assert.equal(model.read().result.ok,ok);
}
console.log('Pass: Traditional Chinese instructions, literal mistakes, unclear speech, no answer extraction and confirmation before action.');

// The recognizer is deliberately a stub. Tests must never request microphone access.
const controls={},actions=[],charges=[];
const control=name=>controls[name]??={setAttribute(){}};
let recognition;
const dialog={open:false,querySelector:control,setAttribute(){},showModal(){this.open=true},close(){this.open=false}};
globalThis.document=Object.assign(new EventTarget(),{createElement:()=>dialog,body:{append(){}}});
globalThis.window=Object.assign(new EventTarget(),{SpeechRecognition:class {
 constructor(){recognition=this} start(){this.onstart()} stop(){this.onend()} abort(){this.aborted=true}
}});
const page={id:'money',caption:'Test',stage:'ask',card:[52,38]};
let seconds=3;
const ui=createTeachInput({read:()=>page,send:a=>actions.push(a),budget:()=>seconds,charge:s=>{charges.push(s);seconds-=s}});
const speak=()=>control('.say-mic').onclick(),send=()=>control('form').onsubmit({preventDefault(){}});
const field=control('textarea');
ui.open();assert.ok(dialog.open);assert.equal(recognition,undefined);
speak();assert.ok(field.readOnly);assert.equal(recognition.lang,'zh-TW');
recognition.onresult({results:[[{transcript:'十元換成十個一元'}]]});
send();assert.equal(actions.length,0);
speak();assert.ok(!field.readOnly);assert.equal(charges.length,1);assert.equal(actions.length,0);
send();assert.deepEqual(actions,['exchange','five','five','give']);assert.ok(!dialog.open);assert.equal(field.value,'');
ui.open();speak();const old=recognition;ui.close();assert.ok(old.aborted);assert.equal(charges.length,2);
old.onresult({results:[[{transcript:'earlier input'}]]});assert.equal(field.value,'');
ui.open();speak();document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));
assert.ok(recognition.aborted);assert.ok(!field.readOnly);assert.equal(charges.length,3);assert.equal(seconds,0);
assert.ok(control('.say-mic').disabled);ui.close();
page.stage='repeat';ui.open();assert.ok(!dialog.open);
delete globalThis.document;delete globalThis.window;
console.log('Pass: voice gesture and review, discard on close or interruption, daily cap, stage guards.');
