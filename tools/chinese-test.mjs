import assert from 'node:assert/strict';
import {chineseSets,chineseSkills,chineseInput,chineseHints,chineseQuestion,chineseRepeat,chineseSimulate,chineseContent} from '../src/chinese.js';

const methods={
 phonics:['initial','先看第一個注音符號','摸','山','飛','吃'],
 radical:['component','用左邊的部首找字','明','姐','板','湖'],
 measure:['shape','看外形選量詞','張','本','張','本'],
 antonym:['opposite','找意思相反的詞','難過','吵鬧','寒冷','慢'],
 punctuation:['intent','先聽語氣再選標點','？','。','？','。'],
 reading:['cause','找因為後面的話','下雨','春天到了','肚子餓','牠口渴了']
};
assert.equal(chineseSets.length,Object.keys(methods).length);
assert.equal(chineseInput({id:'measure'},'薄片用張書用本'),'shape');
assert.equal(chineseInput({id:'measure'},'薄片用本書用張'),'flip');
let count=0;
for(const t of chineseSets){
 const {id,choices}=t,[key,spoken,...expected]=methods[id];
 assert(chineseHints[id]);
 assert(chineseSkills[id][4]);
 const cards=[...t.cards,t.recall];
 assert.equal(new Set(cards.map(c=>JSON.stringify(c))).size,4);
 for(const [index,card] of cards.entries()){
   const page={id,index,card,stage:'ask'};
   assert.equal(chineseInput(page,spoken),key);
   assert.equal(chineseInput(page,'???'),null);
   assert.equal(chineseInput(page,'不要'+spoken),null);
   assert.equal(chineseInput(page,Object.values(choices).join('或者')),null);
   assert.equal(chineseQuestion(id,card).at(-1),'？');
   const ask=chineseContent(page);
   assert.deepEqual(ask.buttons,Object.entries(choices));
   assert(ask.line.length);
   assert.throws(()=>chineseSimulate(id,card,{id,kind:'constructor'}));
   for(const [kind,label] of Object.entries(choices)){
     const rule={id,kind};
     assert.equal(chineseInput(page,label),kind);
     const repeat=chineseContent({...page,rule,stage:'repeat'});
     assert.equal(repeat.art,ask.art);
     assert.equal(repeat.prompt,chineseRepeat(rule,card));
     const result=chineseSimulate(id,card,rule);
     assert.equal(result.ok,kind===key);
     assert.equal(result.actual,expected[index]);
     assert.equal(result.value===expected[index],kind===key);
     const confirmed=chineseContent({...page,rule,result,stage:'result'});
     assert.notEqual(confirmed.art,repeat.art);
     assert.equal(confirmed.buttons.length,0);
     assert(confirmed.art.includes('我選了「'+result.value+'」'));
     for(const view of [ask,repeat,confirmed]){
       assert(!/undefined|NaN|Infinity|<script|onload=/.test(view.art));
       assert(view.art.startsWith('<svg')&&view.art.endsWith('</svg>'));
       assert(view.prompt.length&&view.line.length);
     }
     count++;
   }
 }
}
console.log('Pass: six 國語文 topics, '+count+' method paths, speech intent, correct and mistaken choices, distinct recall cards and SVG prompts.');
