// Each fourth card is a fresh application of the taught rule for a later visit.
// The same teaching action can be reused even when the numbers change.
export const more=[
 {id:'place',title:'數積木',cards:[[2,3],[4,6],[6,2]],recall:[5,4],
  choices:{sum:'兩個數相加',tens:'一袋算十個',swap:'交換位置'}},
 {id:'add',title:'湊滿十',cards:[[27,8],[36,15],[48,27]],recall:[58,6],
  choices:{carry:'滿十進一',concat:'接著寫'}},
 {id:'fraction',title:'同分母加法',cards:[[1,2,4],[1,1,3],[1,2,5]],recall:[2,3,6],
  choices:{both:'上下都加',same:'只加分子'}},
 {id:'equiv',title:'等值分數',cards:[[1,2,2],[1,2,3],[3,4,2]],recall:[2,3,3],
  choices:{scale:'上下都乘',bottom:'只乘分母'}},
 {id:'unlike',title:'異分母加法',cards:[[1,2,1,3],[1,4,1,6],[1,2,1,6]],recall:[3,4,1,3],
  choices:{both:'上下都加',common:'先通分'}},
 {id:'ratio',title:'調果汁',cards:[[1,2,3],[2,3,2],[2,5,3]],recall:[3,4,2],
  choices:{multiply:'兩邊都乘',plus:'兩邊都加'}}
];

const topic=id=>more.find(t=>t.id===id);
const tens=n=>Math.floor(n/10);
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
const recipe=card=>card.every((n,i)=>n===topic('unlike').recall[i]);

export function extraQuestion(id,card){
 const [a,b,c,d]=card;
 switch(id){
  case 'place':return `每袋有 10 個積木，${a} 袋再加 ${b} 個，共有幾個？`;
  case 'add':return `我有 ${a} 個積木，又拿到 ${b} 個，現在有幾個？`;
  case 'fraction':return `同一張餅，先拿 ${a}/${c} 張，再拿 ${b}/${c} 張，共拿了多少？`;
  case 'equiv':return `把餅的每一份再平分成 ${c} 份，${a}/${b} 張變成幾份？`;
  case 'unlike':return recipe(card)?'食譜要用 3/4 杯和 1/3 杯牛奶，一個杯子裝得下嗎？':
    `兩張一樣大的餅，各剩 ${a}/${b} 張和 ${c}/${d} 張。合起來有多少？`;
  case 'ratio':return `一壺用 ${a} 杯果汁和 ${b} 杯水。調 ${c} 壺，各要幾杯？`;
  default:throw Error('Unknown topic');
 }
}

function checkRule(id,rule){
 if(rule.id!==id||!Object.hasOwn(topic(id)?.choices??{},rule.kind))throw Error('Incompatible method');
}
export function extraRepeat(rule,card){
 const {id,kind}=rule,[a,b,c]=card;
 checkRule(id,rule);
 switch(kind){
  case 'tens':return `每袋數 10 個，數完 ${a} 袋，再加 ${b} 個。`;
  case 'sum':return `我把袋數 ${a} 和散開的 ${b} 相加。`;
  case 'swap':return `我把 ${b} 放在十位，${a} 放在個位。`;
  case 'carry':return '我先加個位，湊滿十個就換成一個十。';
  case 'concat':return '我先加十位，再把個位的和接在後面。';
  case 'same':return `每塊都是 1/${c} 張，我只加分子。`;
  case 'both':return '我把兩個分子相加，兩個分母也相加。';
  case 'scale':return `我把分子和分母都乘以 ${c}。`;
  case 'bottom':return `我只把分母乘以 ${c}，分子照寫。`;
  case 'common':return '我先通分，把每份變成一樣大，再加分子。';
  case 'multiply':return `要做 ${c} 壺，果汁和水的杯數都乘以 ${c}。`;
  case 'plus':return `要做 ${c} 壺，果汁和水都多加 ${c} 杯。`;
 }
}

export function extraSimulate(id,card,rule){
 checkRule(id,rule);
 const [a,b,c,d]=card,k=rule.kind;
 if(id==='place'){
   const actual=10*a+b;
   const value=k==='tens'?10*a+b:k==='sum'?a+b:10*b+a;
   return {ok:value===actual,value,actual};
 }
 if(id==='add'){
   const ones=a%10+b%10,rods=tens(a)+tens(b);
   const value=k==='carry'?10*(rods+tens(ones))+ones%10:Number(String(rods)+ones);
   return {ok:value===a+b,value,actual:a+b,ones,rods};
 }
 if(id==='ratio'){
   const value=k==='multiply'?[a*c,b*c]:[a+c,b+c];
   return {ok:value[0]===a*c&&value[1]===b*c,value,actual:[a*c,b*c]};
 }
 if(id==='equiv'){
   const value=[k==='scale'?a*c:a,b*c];
   return {ok:value[0]*b===value[1]*a,value,actual:[a,b]};
 }
 // a/b + c/d, or the shared denominator in [a,b,c] for grade three.
 const [n,x,m,y]=id==='fraction'?[a,c,b,c]:card;
 const unit=x*y/gcd(x,y),first=n*(unit/x),second=m*(unit/y);
 const value=k==='both'?[n+m,x+y]:[first+second,unit];
 const ok=value[0]*x*y===(n*y+m*x)*value[1];
 return {ok,value,actual:[first+second,unit],first,second};
}

const gold='#ffd66f',teal='#81e3d1',pink='#ffafbb',sky='#91d6ff',white='#fffceb';
const draw=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const text=(x,y,s,size=22,color=white)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" dominant-baseline="central" font-weight="550">${s}</text>`;
const box=(x,y,w,h,r,fill,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const tile=(x,y,size,color)=>box(x,y+2,size,size,3,'#153d38')+box(x,y,size,size,3,color)+box(x+2,y+1.5,size-4,2,1,'#ffffff88');
const compare=r=>!r||r.ok?'=':'≠';
const svg=(body,label)=>`<svg viewBox="0 0 480 176" width="100%" height="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// A ten is a closed bag of ten visible cubes. The loose cubes use the
// same unit size, so a child can check that a trade preserves every cube.
function blocks(rods,ones,color=gold){
 const total=rods*30+Math.ceil(ones/5)*26+12;
 const start=240-total/2;
 const bags=draw(rods,i=>{
   const x=start+30*i;
   return box(x-2,59,28,79,7,'#ffffff19','#fff8dd99')+
     box(x,62,24,4,2,color)+draw(10,j=>tile(x+1+(j%2)*11,70+Math.floor(j/2)*13,10,color));
 });
 const loose=draw(ones,i=>tile(start+rods*30+16+Math.floor(i/5)*26,67+(i%5)*14,11,teal));
 return bags+loose+text(240,157,`${rods} 袋　${ones} 個散的`,22);
}
function placeArt([a,b],r){
 return text(240,26,r?`${a} × 10 ＋ ${b} ${compare(r)} ${r.value}`:'一袋 10 個',36,r?white:gold)+blocks(a,b);
}
function addArt([a,b],r){
 const ones=a%10+b%10,rods=tens(a)+tens(b);
 const equation=text(240,24,`${a} ＋ ${b} ${compare(r)} ${r?.value??'？'}`,38);
 if(r)return equation+blocks(tens(a+b),(a+b)%10);
 const x=240-Math.max(a%10,b%10)*13;
 return equation+text(70,89,'個位',22,white)+
  draw(a%10,i=>tile(x+i*26,59,21,gold))+draw(b%10,i=>tile(x+i*26,96,21,teal))+
  text(240,151,`十位有 ${rods} 個十　個位有 ${ones} 個一`,22);
}

function fraction(x,n,d,color){
 const span=Math.max(21,String(d).length*10+6);
 return text(x,16,n,30,color)+text(x,54,d,30,color)+
    `<path d="M${x-span} 35h${span*2}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>`;
}
// Two bars always represent the same whole. A second cup is drawn for
// the week-later recipe because 3/4 + 1/3 overflows a single measuring cup.
function bar(y,label,d,n,extra=0,color=gold,units=1){
 const width=units===1?338:164,w=width/d;
 return text(60,y+17,label,22)+draw(units,t=>{
   const x=126+t*(width+10);
   return box(x,y,width,34,7,'#183d37','#cde3d9')+draw(d,i=>{
     const pos=t*d+i,fill=pos<n?color:pos<n+extra?teal:'#ffffff14';
     return box(x+2+i*w,y+2,w-4,30,4,fill)+box(x+4+i*w,y+4,w-8,4,2,'#ffffff2d');
   });
 });
}
function fractionArt(id,card,r){
 const [a,b,c,d]=card;
 const [n,x,m,y]=id==='fraction'?[a,c,b,c]:card;
 const sizes=r?.ok&&id==='unlike'?[r.first,r.actual[1],r.second,r.actual[1]]:[n,x,m,y];
 const [i,j,k,l]=sizes;
 let out=fraction(86,i,j,gold)+text(161,35,'＋',33)+fraction(234,k,l,teal)+text(310,35,compare(r),36);
 out+=r?fraction(393,...r.value,pink):text(393,35,'？',43,pink);
 const cups=id==='unlike'&&recipe(card);
 if(!r)return out+bar(82,cups?'第一杯':'第一份',x,n)+bar(133,cups?'第二杯':'第二份',y,m,0,teal);
 const units=Math.ceil(r.actual[0]/r.actual[1]);
 return out+bar(82,'原來的',r.actual[1],r.first,r.second,gold,units)+
   bar(133,'我合的',r.value[1],r.value[0],0,pink,units);
}
function equivArt([n,d,k],r){
 return fraction(145,n,d,gold)+text(239,35,compare(r),36)+fraction(332,r?r.value[0]:'？',d*k,teal)+
   bar(82,'原來的',d,n)+bar(133,r?'我切的':'再切分',d*k,r?r.value[0]:0,0,teal);
}
function cups(y,title,count,color,group){
 const step=Math.min(31,318/count);
 return text(51,y+14,title,22)+draw(count,i=>{
   const x=111+step*i;
   return `<g transform="translate(${x} ${y}) scale(${Math.min(1,step/28)})">
     <path d="M0 1H24L21 31H3Z" stroke="#fffde3" stroke-width="1.8" fill="#ffffff22"/>
     <path d="M2 8Q8 5 13 8T22 8L20 29H4Z" fill="${color}"/>
     <path d="M6 11l1 11" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity=".68"/>
   </g>`+(group&&i>0&&i%group===0?`<path d="M${x-4} ${y-4}v38" stroke="#ffffffaa" stroke-dasharray="3 4" stroke-width="1.5"/>`:'');
 })+text(452,y+15,count,26,color);
}
function ratioArt([a,b,c],r){
 const [u,v]=r?r.value:[a,b];
 const line=r?`${a} ： ${b} ${compare(r)} ${u} ： ${v}`:`1 壺　×　${c}`;
 return text(240,25,line,36)+cups(66,'果汁',u,gold,r?.ok?a:0)+cups(126,'水',v,sky,r?.ok?b:0);
}

const ask={
 place:'老師，整袋的和散開的要怎麼數？',
 add:'個位加起來超過十了，要怎麼寫？',
 fraction:'老師，合起來時每一小塊會變大嗎？',
 equiv:'我把每份切小，原來拿的餅會變少嗎？',
 unlike:'兩種大小的份量，怎麼一起數？',
 ratio:'老師，怎麼多調幾壺，味道才會一樣？'
};
function resultLine(id,card,r,rule){
 const [a,b,c]=card,v=r.value;
 if(id==='place')return r.ok?`我數到 ${v} 個，一袋剛好是十個！`:
   rule.kind==='sum'?`我數到 ${v} 個。一袋就有十個耶！`:`我寫成 ${v}。哪個數字才代表袋數呢？`;
 if(id==='add')return r.ok?`我把 ${r.ones} 個一換成 1 個十和 ${r.ones%10} 個一，得到 ${v}。`:
   `我寫成 ${v} 個。這些積木有一百個嗎？`;
 if(id==='ratio')return r.ok?`每一壺都有 ${a} 杯果汁和 ${b} 杯水！`:
   `我加了 ${c} 杯，分回每壺味道還一樣嗎？`;
 if(id==='equiv')return r.ok?`切成 ${v[1]} 份後，拿 ${v[0]} 份還是一樣多。`:'我多切了幾刀，怎麼餅反而變少了？';
 if(id==='unlike'&&recipe(card))return r.ok?'一杯裝不下，還多了十二分之一杯！':'我算的量裝得下，倒在一起卻滿出來了！';
 if(!r.ok&&id==='unlike'&&a===1&&b===2)return '我原本就有半張，怎麼加完反而更少？';
 if(!r.ok)return '我合出來的比較短。每一小份有一樣大嗎？';
 return `我把一樣大的小塊合起來，剛好是 ${v[1]} 分之 ${v[0]} 張！`;
}

export function extraContent(p){
 const {id,card,stage,rule}=p;
 const r=stage==='result'?p.result:null;
 const line=r?resultLine(id,card,r,rule):stage==='repeat'?'老師，我這樣做嗎？':ask[id];
 const artwork=id==='place'?placeArt(card,r):id==='add'?addArt(card,r):
   id==='equiv'?equivArt(card,r):id==='ratio'?ratioArt(card,r):fractionArt(id,card,r);
 const buttons=stage==='ask'?Object.entries(topic(id).choices):[];
 const prompt=stage==='repeat'?extraRepeat(rule,card):r?
    (id==='ratio'?'每一壺的味道一樣嗎？':id==='add'||id==='place'?'和圖上的積木一樣多嗎？':'兩排一樣長嗎？'):
    '你會怎麼教我？';
 return {art:svg(artwork,extraQuestion(id,card)+' '+line),line,buttons,prompt};
}
