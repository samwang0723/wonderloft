import assert from 'node:assert/strict';
import {localMandarin,spokenLesson,lessonReader} from '../src/reader.js';

const local=lang=>({localService:true,lang});
const other=[...['zh-CN','zh-Hans','zh-Hant','zh-Hant-HK','zh-HK','yue-TW'].map(local),
 {lang:'zh-TW',localService:false}];
assert.equal(localMandarin(other),undefined);
for(const lang of ['zh-TW','zh_TW','zh-Hant-TW','cmn-TW','CMN_hant_tw']){
 const v=local(lang);assert.equal(localMandarin([...other,v]),v);
}
assert.equal(spokenLesson('拿 1/3 張','再拿 2/3 張。','一樣嗎？'),'拿 3 分之 1 張。 再拿 3 分之 2 張。 一樣嗎？');
assert.equal(spokenLesson('要用什麼？ 你幾歲　。、？。我選了「？」。','','這樣對嗎？'),'要用什麼？ 你幾歲　句號、問號。我選了問號。 這樣對嗎？');
assert.equal(spokenLesson('2 × 3 = 6','','我懂了！'),'2 乘以 3 等於 6。 我懂了！');
assert.equal(spokenLesson('','','老師，請你畫。'),'老師，請你畫。');
let voices=other,stops=0;
const spoken=[],duck=[],button={
 classList:{add(){},remove(){}},
 setAttribute(k,v){this[k]=v}
};
const synth=Object.assign(new EventTarget(),{
 getVoices:()=>voices,
 speak(u){spoken.push(u)},cancel(){stops++}
});
globalThis.document=Object.assign(new EventTarget(),{hidden:false});
globalThis.window=Object.assign(new EventTarget(),{
 speechSynthesis:synth,SpeechSynthesisUtterance:class{constructor(text){this.text=text}}
});
const r=lessonReader(button,on=>duck.push(on));
r.update();assert(button.hidden);
r.toggle('測試');assert.equal(spoken.length,0);
voices=[...other,local('zh-Hant-TW')];
synth.dispatchEvent(new Event('voiceschanged'));assert(!button.hidden);
r.toggle('我有五十二元。');
assert.equal(spoken[0].lang,'zh-TW');assert.equal(spoken[0].voice,voices.at(-1));
assert(r.playing);assert.equal(button['aria-label'],'停止朗讀');
r.toggle('不應再播');assert.equal(stops,1);assert.equal(spoken.length,1);
r.toggle('新的一題。');spoken[0].onend();
assert(r.playing);assert.deepEqual(duck,[true,false,true]);
spoken[1].onerror();assert(!r.playing);assert.equal(duck.at(-1),false);
r.toggle('測試');document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));
assert.equal(stops,2);assert(!r.playing);assert.equal(duck.at(-1),false);
assert.equal(button['aria-label'],'唸給我聽');
document.hidden=false;r.toggle('測試');spoken.at(-1).onend();
assert(!r.playing);assert.equal(stops,2);assert.equal(duck.at(-1),false);
delete window.speechSynthesis;
const silent=lessonReader(button,()=>{});silent.update();assert(button.hidden);
console.log('Pass: Taiwan-local read-aloud, fractions, punctuation, cancellations and ambient recovery.');
