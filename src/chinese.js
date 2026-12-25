// Traditional Chinese. Card data are fixed classroom examples, never learner
// text. The method is reused across cards even when the answer changes sides.
export const chineseSets=[
 {id:'phonics',title:'注音配對',choices:{last:'比最後一個音',initial:'比開頭的音'},
  // Target, left and right candidates. Each syllable uses the first tone.
  cards:[['貓','ㄇㄠ','包','ㄅㄠ','摸','ㄇㄛ'],
         ['書','ㄕㄨ','山','ㄕㄢ','哭','ㄎㄨ'],
         ['風','ㄈㄥ','燈','ㄉㄥ','飛','ㄈㄟ']],
  recall:['車','ㄔㄜ','吃','ㄔ','喝','ㄏㄜ']},
 {id:'radical',title:'部首找字',choices:{component:'找相同部首',soundSide:'比右半邊'},
  // Character, radical name and right component. All examples are left-right.
  cards:[['晴','日','青','明','日','月','清','水','青'],
         ['媽','女','馬','嗎','口','馬','姐','女','且'],
         ['枝','木','支','技','手','支','板','木','反']],
  recall:['河','水','可','湖','水','胡','何','人','可']},
 {id:'measure',title:'量詞搭配',choices:{shape:'看外形選量詞',flip:'張和本對調'},
  // Number, noun, form, expected measure word.
  cards:[['一','明信片','片','張'],['兩','故事書','冊','本'],['三','車票','片','張']],
  recall:['四','筆記本','冊','本']},
 {id:'antonym',title:'反義詞',choices:{similar:'找意思相近的',opposite:'找意思相反的'},
  // Word, alternative, alternative, antonym and context.
  cards:[['開心','快樂','難過','難過','收到禮物，我很開心。'],
         ['安靜','吵鬧','寧靜','吵鬧','圖書館裡很安靜。'],
         ['溫暖','暖和','寒冷','寒冷','今天的天氣很溫暖。']],
  recall:['快','慢','迅速','慢','小兔子跑得很快。']},
 {id:'punctuation',title:'標點符號',choices:{intent:'聽語氣',lengthRule:'看字數'},
  // All short examples ask for information and all long examples state facts.
  cards:[['你幾歲','發問','？'],['爸爸在廚房裡煮麵','說明','。'],['書在哪裡','發問','？']],
  recall:['小狗在院子裡睡覺','說明','。']},
 {id:'reading',title:'讀懂因果',choices:{effect:'找發生的結果',cause:'找事情的原因'},
  // Clause order changes, while the causal link is explicit in both orders.
  cards:[['因為下雨','所以我撐傘','下雨','我撐傘'],
         ['小花開了','因為春天到了','春天到了','小花開了'],
         ['因為肚子餓','所以我吃點心','肚子餓','我吃點心']],
  recall:['小狗跑去喝水','因為牠口渴了','牠口渴了','小狗跑去喝水']}
];

export const chineseSkills={
 phonics:[1,1,'注音聲母','先把字念出來，再比開頭的聲母。','找出家裡三樣物品，念出名稱，聽聽哪兩個字的開頭一樣。'],
 radical:[1,2,'辨認部首','這些字的部首在左邊，右邊相同不一定同部首。','在繪本裡找兩個水部的字，圈出左邊的三點水。'],
 measure:[2,1,'使用量詞','平平的一片常用「張」，裝訂成冊的書用「本」。','拿一張紙和一本書，請孩子把數字、量詞和物品一起念出來。'],
 antonym:[2,1,'相反的意思','先想原來的意思，再找出意思相反的詞。','輪流做動作，一個人說「打開」，另一個人做出相反的動作。'],
 punctuation:[2,2,'句尾標點','問事情用問號，把事情說完用句號。','請孩子先問一句話，再自己回答。用手指在空中畫出兩種句尾標點。'],
 reading:[2,2,'原因與結果','「因為」後面是原因。「所以」後面是結果。','聊聊今天為什麼穿這件衣服，再用「因為」和「所以」說一次。']
};
export const chineseHints={
 phonics:'老師，要比較注音的哪個地方？',
 radical:'老師，哪個地方能幫我認出同部首的字？',
 measure:'老師，我要怎麼分辨用「張」或「本」？',
 antonym:'老師，要找意思有什麼關係的詞？',
 punctuation:'老師，句尾要怎麼選標點？',
 reading:'老師，要看哪一段才知道為什麼？'
};
const topic=id=>chineseSets.find(s=>s.id===id);
const methods={
 initial:['我比第一個注音符號，找相同的聲母。',/聲母|開頭|起頭|第[1一]個|最前面|最先/],
 last:['我比最後一個注音符號，找相同的音。',/韻母|最後|結尾|尾音/],
 component:['我先找部首，再找同部首的字。',/部首|左半|左邊|左側/],
 soundSide:['我找右半邊寫法一樣的字。',/右半|右邊|右側/],
 shape:['平平的一片用張，裝訂成冊的書用本。',/外形|形狀|(?:平|薄|片|紙)(?:的|片|用|要用|配|選|量詞用){0,3}張|書(?:用|要用|配|選|量詞用)本|裝訂.*本/],
 flip:['我把兩個量詞對調，單片用本，書用張。',/對調|交換|(?:平|薄|片|紙)(?:的|片|用|要用|配|選|量詞用){0,3}本|書(?:用|要用|配|選|量詞用)張/],
 similar:['我找跟原來意思差不多的詞。',/近義|同義|相近|差不多|相似|相同|[1一]樣/],
 opposite:['我找跟原來意思相反的詞。',/反義|相反|反過來|反面/],
 intent:['我聽語氣，發問用問號，說明事情用句號。',/語氣|句意|問句用問號|發問.*問號|陳述.*句號|看意思/],
 lengthRule:['我數一數，五個字以上用問號，其他用句號。',/字數|長短|幾個字/],
 cause:['我找「因為」後面的話，看看原因。',/原因|理由|找因為|因為後面|為什麼/],
 effect:['我找最後發生了什麼事，也就是結果。',/結果|找所以|所以後面|發生了什麼/]
};
export function chineseInput(page,text){
 const t=topic(page.id);
 if(!t||!text||/不要|別用|不能|不看|還是|或者|反而/.test(text))return null;
 const keys=Object.keys(t.choices);
 const exact=keys.find(k=>t.choices[k]===text);
 if(exact)return exact;
 // Keep common complete rules intact. The words 紙用張、書用本
 // can appear in a single sentence.
 const matches=keys.filter(k=>methods[k][1].test(text));
 return matches.length===1?matches[0]:null;
}
export function chineseQuestion(id,[a,b,c,d]){
 switch(id){
  case 'phonics':return '哪個字和「'+a+'」的聲母一樣？';
  case 'radical':return '哪個字和「'+a+'」有相同的部首？';
  case 'measure':return '數'+b+'的時候，空格要填什麼？';
  case 'antonym':return '「'+a+'」的反義詞是哪一個？';
  case 'punctuation':return '這句話的最後要放什麼標點？';
  case 'reading':return '「'+d+'」的原因是什麼？';
  default:throw Error('Unknown Chinese topic');
 }
}
function check(id,rule){
 if(id!==rule?.id||!Object.hasOwn(topic(id)?.choices??{},rule.kind))throw Error('Incompatible Chinese method');
}
export function chineseRepeat(rule,card){
 check(rule.id,rule);
 return methods[rule.kind][0];
}

// A proposed method operates on the card. The independent answer is used
// only to verify the result, never to select a method for the learner.
function alternatives(id,[a,b,c,d,e,f,g]){
 switch(id){
  case 'phonics':return [c,e];
  case 'radical':return [d,g];
  case 'measure':return ['張','本'];
  case 'antonym':return [b,c];
  case 'punctuation':return ['。','？'];
  case 'reading':return [a,b].map(v=>v.replace(/^(因為|所以)/,''));
 }
}
export function chineseSimulate(id,card,rule){
 check(id,rule);
 const [a,b,c,d,e,f,g]=card,k=rule.kind,options=alternatives(id,card);
 let value,actual;
 switch(id){
  case 'phonics':{
   const pos=k==='initial'?0:-1;
   value=b.at(pos)===d.at(pos)?c:e;
   actual=b[0]===d[0]?c:e;
   break;
  }
  case 'radical':
   value=(k==='component'?b===e:c===f)?d:g;
   actual=b===e?d:g;
   break;
  case 'measure':
   value=(c==='片')===(k==='shape')?'張':'本';actual=d;
   break;
  case 'antonym':
   value=k==='opposite'?d:options.find(v=>v!==d);actual=d;
   break;
  case 'punctuation':
   value=(k==='intent'?b==='發問':a.length>=5)?'？':'。';actual=c;
   break;
  case 'reading':
   value=options[a.startsWith('因為')===(k==='cause')?0:1];actual=c;
   break;
 }
 return {value,actual,ok:value===actual};
}

const ivory='#fffceb',mint='#85ecd3',gold='#ffdc78',rose='#ffafbb',ink='#16463e';
const txt=(x,y,t,size=28,fill=ivory)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'" font-weight="600" fill="'+fill+'">'+t+'</text>';
function tile(x,y,w,h,fill,border=fill){
 const rect=(top,colour,stroke)=>'<rect x="'+(x-w/2)+'" y="'+top+'" width="'+w+'" height="'+h+'" rx="11" fill="'+colour+'" stroke="'+stroke+'" stroke-width="2"/>';
 return rect(y+4,'#123932','#123932')+rect(y,fill,border);
}
function inkCard(x,char,guide,color,picked){
 const bg=picked?color:x===240?gold:'#205349';
 return tile(x,10,126,148,bg,x===240?gold:color)+
   txt(x,63,char,68,picked||x===240?ink:ivory)+
   txt(x,127,guide,29,picked||x===240?ink:color);
}
function picture(id,card,r){
 const [a,b,c,d,e,f,g,h]=card,options=alternatives(id,card);
 const color=r&&!r.ok?rose:mint;
 if(id==='phonics'||id==='radical'){
   const ph=id==='phonics';
   const clues=ph?[d,f]:r?[e+'部',h+'部']:['甲','乙'];
   return inkCard(240,a,ph?b:r?b+'部':'題目',gold,false)+
     options.map((v,i)=>inkCard(74+i*332,v,clues[i],r?.value===v?color:mint,r?.value===v)).join('');
 }
 const picked=r?.value??'□';
 let stem='',badge='';
 if(id==='reading'){
   stem=a+'，'+b+'。';
 }else if(id==='measure'){
   stem=a+' '+picked+' '+b;
   // A single sheet or a bound book, drawn with paper edges and a spine.
   badge='<g transform="translate(16 14) rotate(-7 40 30)">'+
   (c==='冊'?'<rect x="3" y="4" width="68" height="56" rx="6" fill="#faad73"/><rect x="5" y="3" width="64" height="51" rx="5" fill="#fff7d7"/><rect width="68" height="51" rx="5" fill="#92cdef"/><path d="M10 1v49M23 17h33M23 26h24" stroke="#315a76" stroke-width="4"/>':
   '<rect width="74" height="48" rx="4" fill="#fff7d7"/><path d="M8 14h49M8 23h56M8 32h34" stroke="#cc8657" stroke-width="3"/>')+'</g>';
 }else if(id==='antonym')stem=e;
 else stem=a+picked;
 const x=id==='measure'?282:240;
 const title=txt(x,41,stem,Math.min(40,Math.floor((id==='measure'?348:462)/stem.length)),gold);
 return badge+title+options.map((v,i)=>{
   const chosen=v===r?.value;
   const cx=126+i*228;
   return tile(cx,91,208,69,chosen?color:'#205349',chosen?color:mint)+
     txt(cx,125,v,Math.min(40,Math.floor(194/v.length)),chosen?ink:ivory);
 }).join('');
}
function feedback(id,card,r){
 const [a,b,c,d]=card,v=r.value;
 if(id==='phonics')return r.ok?'「'+a+'」和「'+v+'」都從 '+b[0]+' 開始！':'「'+a+'」從 '+b[0]+' 開始，「'+v+'」也是嗎？';
 if(id==='radical')return r.ok?'「'+a+'」和「'+v+'」都是'+b+'部。':'右邊一樣，可是左邊的部首一樣嗎？';
 if(id==='measure')return r.ok?'我會說「'+a+v+b+'」了！':'「'+a+v+b+'」念起來順嗎？';
 if(id==='antonym')return r.ok?'「'+a+'」和「'+v+'」的意思相反！':'「'+v+'」和「'+a+'」好像是差不多的意思耶。';
 if(id==='punctuation')return r.ok?'我在'+b+'，所以用'+(v==='？'?'問號':'句號')+'。':'我數了 '+a.length+' 個字。可是這句話在'+b+'耶！';
 if(id==='reading')return r.ok?'原來是因為'+v+'！':'「'+v+'」已經發生了。為什麼會這樣呢？';
}
export function chineseContent(p){
 const {id,rule,stage,card}=p,t=topic(id);
 const r=stage==='result'?p.result:null;
 const line=r?feedback(id,card,r):stage==='repeat'?'老師，我這樣做嗎？':chineseHints[id];
 const prompt=r?r.ok?'我會照這個方法做了！':'我這樣選，對嗎？':stage==='repeat'?chineseRepeat(rule,card):'要用哪個方法？';
 const body=picture(id,card,r);
 const context=id==='reading'?card.slice(0,2).join('，')+'。':id==='punctuation'?card[0]+'　':id==='antonym'?card[4]:id==='measure'?card[0]+'空格'+card[1]+'。':'';
 const label=chineseQuestion(id,card)+' '+context+
   alternatives(id,card).join('、')+(r?'。我選了「'+r.value+'」。':'');
 const art='<svg viewBox="0 0 480 176" width="100%" height="100%" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
 return {art,line,buttons:stage==='ask'?Object.entries(t.choices):[],prompt};
}
