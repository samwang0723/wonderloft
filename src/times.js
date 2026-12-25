// Each card is [number in each row, number of rows]. Every strategy
// replays using the current quantities, including the mistaken strategies.
const factors=[1,2,3,4,5,6,7,8,9];
const lessons=[
 [2,5,8,7],[3,6,8,9],[2,5,7,8],[3,6,9,7],[2,4,7,9],
 [3,5,8,7],[2,4,7,6],[3,6,9,8],[4,7,9,6]
];
const methods={rows:'逐排累加',sum:'兩數相加',extra:'多算一排'};
const timesSets=factors.map((a,i)=>{
 const cards=lessons[i].map(b=>[a,b]);
 const keys=Object.keys(methods),shift=(i+1)%3;
 const choices=Object.fromEntries(keys.map((_,j)=>{
   const k=keys[(j+shift)%3];return [k,methods[k]];
 }));
 return {id:'times'+a,title:a+' 的乘法',cards:cards.slice(0,3),recall:cards[3],choices};
});
const timesSkills=Object.fromEntries(factors.map(a=>['times'+a,[
 2,a<=5?1:2,a+' 的乘法',`每排有 ${a} 顆，每多一排就多 ${a} 顆。`,
 `找些小物品，每排放 ${a} 個。排好三排，再多擺一排，請孩子算算多了幾個。`,'candy'
]]));
const timesHints=Object.fromEntries(factors.map(a=>['times'+a,`每排有 ${a} 顆，要怎麼數完所有的排？`]));

// Stable positions keep the selected value unchanged after reload.
// Only use alternatives between 1 and 81. A 2 × 2 drill has one valid
// product even though multiplying and adding happen to agree there.
function timesChoices([a,b]){
 const total=a*b;
 const pool=[...new Set([total-a,total+a,total-b,total+b,a+b,total-1,total+1,total+2])]
   .filter(v=>v>=1&&v<=81&&v!==total);
 const seed=a*17+b*23+a*b*31;
 const other=pool.splice(seed%pool.length,1)[0];
 const values=[other,pool[(seed>>2)%pool.length]];
 values.splice((seed^(seed>>3))%3,0,total);
 return {pickA:String(values[0]),pickB:String(values[1]),pickC:String(values[2])};
}
function check(id,card,rule){
 if(!Array.isArray(card)||card.length!==2||!card.every(k=>factors.includes(k))||id!=='times'+card[0]||
    !rule||rule.id!==id||(!Object.hasOwn(methods,rule.kind)&&!Object.hasOwn(timesChoices(card),rule.kind)))
   throw Error('Unexpected multiplication card or method');
}
function timesQuestion(id,[a,b]){
 return `每排 ${a} 顆星，排了 ${b} 排，一共有幾顆？`;
}
function timesRepeat(rule,card){
 check(rule.id,card,rule);
 const [a,b]=card;
 switch(rule.kind){
   case 'rows':return `從 0 開始，每次加 ${a}，一共加 ${b} 次。`;
   case 'sum':return `我把每排的 ${a} 和排數 ${b} 相加。`;
   case 'extra':return `我先數 ${a} 顆，接著再數 ${b} 排。`;
   default:return `你說 ${a} 乘以 ${b} 是 ${timesChoices(card)[rule.kind]}，我來驗證。`;
 }
}
function timesSimulate(id,card,rule){
 check(id,card,rule);
 const [a,b]=card, kind=rule.kind,actual=a*b;
 const running=[];
 let count=0;
 for(let n=0;n<b;n++){count+=a;running.push(count)}
 const value=kind==='rows'?count:kind==='sum'?a+b:kind==='extra'?a+count:+timesChoices(card)[kind];
 const coincidence=kind==='sum'&&value===actual;
 return {ok:value===actual&&!coincidence,actual,value,running,coincidence};
}
function timesInput(page,text){
 const [a,b]=page.card;
 if(typeof text!=='string')return null;
 text=text.replace(/[兩二](?:個)?數(?:字)?相加/,'2個數相加').replace(/一排一排/,'1排1排');
 if(page.practice){
   const said=text.match(/^(?:我覺得|我猜|我算出|選)?(?:等於|是|有|共|一共|1共)?([0-9]{1,2})(?:顆星星|顆星|顆)?$/)?.[1];
   return Object.entries(timesChoices(page.card)).find(([,n])=>n===said)?.[0]||null;
 }
 if(/不|別|或者|還是|[?？]/.test(text))return null;
 const plan=text.match(/^從0開始每次加(\d+)(?:1|一)共加(\d+)次$/);
 if(plan)return +plan[1]===a&&+plan[2]===b?'rows':null;
 // Operands named by a child have to match the current board.
 const eq=text.match(/^(?:用|算|把|先算|先用)?(\d+)(?:顆)?(加|乘以?|[×x*+])(\d+)(?:排)?$/);
 if(eq){
   const x=+eq[1],y=+eq[3];
   if(x===a&&y===b||x===b&&y===a)return /加|\+/.test(eq[2])?'sum':'rows';
 }
 if(/^(?:\d+加)+\d+$/.test(text)){
   const terms=text.split('加');
   if(terms.some(n=>+n!==a))return null;
   return terms.length===b?'rows':terms.length===b+1?'extra':null;
 }
 const repeat=text.match(/^(?:把)?(\d+)(?:顆)?(?:連加|加|算|數)(\d+)次$/);
 if(repeat)return +repeat[1]===a&&+repeat[2]===b?'rows':null;
 if(/\d/.test(text.replace(/1排1排/g,'逐排').replace(/多(?:加|算)1排/,'多算一排').replace(/2(?:個)?數(?:字)?相加/,'兩數相加'))){
   const skip=text.match(/^(?:每(?:次|排)(?:多)?加|每次數)(\d+)(?:顆)?(?:(?:加|共加)(\d+)次)?$/);
   if(skip&&+skip[1]===a&&(!skip[2]||+skip[2]===b))return 'rows';
   if(text===`${a}個${a}個數`||text===`${a}顆${a}顆數`)return 'rows';
   return null;
 }
 const rows=/(?:逐排|1排1排|一排一排|每排的星星|每排的顆數)(?:再|來)?(?:數|算|相加|累加|加起來)|連加|重複加|跳著數|用乘法|每排顆數乘(?:以)?排數/.test(text);
 const sum=/兩數相加|2(?:個)?數(?:字)?相加|排數和顆數相加|顆數和排數相加/.test(text);
 const extra=/多(?:加|算)(?:一|1)排/.test(text);
 const matches=[rows?'rows':'',sum?'sum':'',extra?'extra':''].filter(Boolean);
 return matches.length===1?matches[0]:null;
}

const ivory='#fffbe8',gold='#ffdb71',mint='#96ebd2',pink='#ffb8b8';
const label=(x,y,text,size,color=ivory)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="600" text-anchor="middle" dominant-baseline="central" fill="${color}">${text}</text>`;
const star='M0-9 2.8-3.4 9-2.7 4.4 1.7 5.6 8.2 0 5.2-5.6 8.2-4.4 1.7-9-2.7-2.8-3.4Z';
function starField(a,b){
 const step=Math.min(37,206/a,166/b);
 const gap=Math.min(2,step*.09);
 const left=120-step*a/2,top=88-step*b/2;
 return factors.slice(0,b).map(row=>{
  const y=top+(row-1)*step,color=row%2?gold:mint;
  const band=`<rect x="${left-gap}" y="${y+gap/2}" width="${step*a+2*gap}" height="${step-gap}" rx="${step*.3}" fill="${color}" opacity=".1"/>`;
  return band+factors.slice(0,a).map(n=>{
   const x=left+step*(n-.5);
   return `<g transform="translate(${x} ${y+step/2}) scale(${step*.038})"><path d="${star}" fill="#092d29" transform="translate(0 1.3)"/><path class="row-star" d="${star}" fill="${color}" stroke="${color}" stroke-width="1.1" stroke-linejoin="round"/><path d="M0-6-1.3-2-5-1" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>`;
  }).join('');
 }).join('');
}
function diagram(card,r,caption){
 const [a,b]=card;
 const relation=r&&r.actual!==r.value?'≠':'=';
 let right=label(357,41,`${a} × ${b} ${relation} ${r?r.value:'?'}`,40,r&&!r.ok?pink:ivory);
 if(r?.ok){
   const digits=r.running;
   const lines=Math.ceil(b/3);
   for(let j=0;j<lines;j++){
     const line=digits.slice(3*j,3*j+3);
     right+=label(357,115+30*(j-(lines-1)/2),line.join('　'),26,j===lines-1?gold:mint);
   }
 }else if(r){
   right+=label(357,94,`排好的 ${r.actual} 顆`,24,mint)+label(357,134,`我算的 ${r.value} 顆`,24,pink);
 }else{
   right+=label(357,95,`每排 ${a} 顆`,26,gold)+label(357,135,`共有 ${b} 排`,26,mint);
 }
 return `<svg viewBox="0 0 480 176" width="100%" height="100%" role="img" aria-label="${caption}" xmlns="http://www.w3.org/2000/svg">${starField(a,b)}<path d="M235 12V164" stroke="#e4fff774" stroke-width="2" stroke-dasharray="4 7"/>${right}</svg>`;
}
function timesContent(p){
 const {id,card,rule,stage,practice}=p;
 const [a,b]=card,r=stage==='result'?p.result:null;
 const choices=practice?timesChoices(card):timesSets[a-1].choices;
 const buttons=stage==='ask'?Object.entries(choices):[];
 const prompt=stage==='repeat'?timesRepeat(rule,card):r?(r.ok?'逐排數，剛好一樣多！':r.coincidence?'兩個 2 相加剛好一樣，換個數呢？':'和排好的星星一樣多嗎？'):
  practice?'選出你算到的顆數':'老師，你會怎麼數？';
 const line=stage==='repeat'?'老師，我這樣試試看嗎？':!r?practice?'我排好星星了，請你教我這一格。':'老師，我想學會整排一起數。':
   r.ok?`${a} 乘以 ${b} 等於 ${r.value}，我每次都多數 ${a} 顆！`:
   r.coincidence?'換成三排，還能用加法把兩個數加起來嗎？':
   rule.kind==='extra'?'咦，第一排是不是數了兩次？':
   rule.kind==='sum'?'我直接加起來，和圖裡的星星不一樣。':
   `我排了 ${b} 排，數到的和你說的不一樣。`;
 return {line,prompt,buttons,art:diagram(card,r,timesQuestion(id,card)+' '+line)};
}
function timesGrid(history=[]){
 const done=new Set(history.filter(k=>/^[1-9]x[1-9]$/.test(k)));
 let table='<table aria-label="九九乘法練習表"><thead><tr><th scope="col">×</th>';
 table+=factors.map(b=>`<th scope="col">${b}</th>`).join('')+'</tr></thead><tbody>';
 for(const a of factors){
   table+=`<tr><th scope="row">${a}</th>`;
   for(const b of factors){
     const key=`${a}x${b}`,passed=done.has(key);
     const aria=`${a} 乘以 ${b}${passed?'，已完成，再練一次':'，開始練習'}`;
     table+=`<td><button data-j="fact-${key}" aria-label="${aria}" class="${passed?'solved':''}">${passed?a*b:'·'}</button></td>`;
   }
   table+='</tr>';
 }
 return `<section class="times-grid"><div><strong>九九乘法表</strong><span>${done.size} / 81</span></div>
  <p>${done.size===81?'全部完成了！挑一格再練習吧。':'選一個格子試試看，算對就填上答案。'}</p>${table}</tbody></table></section>`;
}
export {timesSets,timesSkills,timesQuestion,timesRepeat,timesSimulate,timesContent,timesInput,timesHints,timesGrid,timesChoices};
