import {more,extraQuestion,extraRepeat,extraSimulate,extraContent} from './topics.js';
import {chineseSets,chineseQuestion,chineseRepeat,chineseSimulate,chineseContent,chineseSkills,chineseHints,chineseInput} from './chinese.js';
import {timesSets,timesQuestion,timesRepeat,timesSimulate,timesContent,timesSkills,timesHints,timesInput} from './times.js';

export const subjects={
 math:{label:'數學',sets:more,question:extraQuestion,repeat:extraRepeat,simulate:extraSimulate,content:extraContent},
 times:{label:'九九乘法',sets:timesSets,question:timesQuestion,repeat:timesRepeat,simulate:timesSimulate,content:timesContent,skills:timesSkills,hints:timesHints,input:timesInput},
 chinese:{label:'國語文',sets:chineseSets,question:chineseQuestion,repeat:chineseRepeat,simulate:chineseSimulate,content:chineseContent,skills:chineseSkills,hints:chineseHints,input:chineseInput}
};
const categories=new Map(Object.entries(subjects).flatMap(([key,bundle])=>bundle.sets.map(t=>[t.id,key])));
export const family=id=>categories.get(id)||'math';
export const subject=id=>subjects[family(id)];
export const extensions=Object.values(subjects).flatMap(s=>s.sets);
export const addedSkills=Object.assign({},...Object.values(subjects).map(s=>s.skills));

