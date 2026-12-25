import {subject,family} from './subjects.js';
import {createTeachInput} from './teach-input.js';
import {skills,pupils} from './growth.js';
import {lessons,sets} from './lesson-model.js';
import {coin,purse,bags,sweet,sweets,pie,math,star,iconSet,lineIcon,starLines} from './lesson-art.js';
import {createChalk} from './chalk.js';

const $=s=>document.querySelector(s);
const button=(action,title,kind='',disabled=false)=>`<button data-do="${action}" class="card-action ${kind}" ${disabled?'disabled':''}>${title}</button>`;
const main=(action,title,disabled=false)=>button(action,title,'do-it',disabled);
const edit=()=>button('edit','改教法');
const unit=(number,name='元')=>`<strong>${number}</strong> ${name}`;
const tag=(a,b,accent='')=>`<div class="measure ${accent}"><span>${a}</span><b>${b}</b></div>`;
const pair=(a,b,mark='')=>`<div class="match-up">${a}<em>${mark}</em>${b}</div>`;
const disc=n=>pie(Array(n).fill(1/n),0);
function showTask(p){
 const [a,b]=p.card,task=p.id;
 if(task==='money')return math(a+' − '+b+' = ?')+purse(Math.floor(a/10),a%10,p.stage==='ask');
 if(task==='candy')return bags(a,b);
 if(p.index===2)return pair(tag('2 人分',disc(2)),tag('4 人分',disc(4)),'?');
 return pie([1]);
}
function showResult(p){
 const {result:r,card:[a,b],rule}=p;
 const mark=r.ok?'=':'≠';
 if(p.id==='money'){
   if(!r.enough&&rule.kind==='exchange'){
     return purse(r.tens,r.ones)+pair(tag('現在有',unit(r.ones,'枚一元')),tag('要付出',unit(r.costOnes,'枚一元')),'&lt;');
   }
   const mathLine=rule.kind==='difference'?
    `<div class="column-rule"><span>十位　${Math.floor(a/10)} − ${Math.floor(b/10)} = ${Math.floor(r.rest/10)}</span><span>個位　${b%10} − ${a%10} = ${r.rest%10}</span></div>`:
    `<div class="remaining">剩下 ${coin(10)} × ${r.tens-r.costTens}　${coin(1)} × ${r.ones-r.costOnes}</div>`;
   return mathLine+pair(tag('原來的錢',unit(a)),tag('花掉的錢 ＋ 剩下的錢',`${b} + ${r.rest} = ${unit(r.total)}`,'check-sum'),mark);
 }
 if(p.id==='candy'){
   const per=rule.perBag??a;
   const report=rule.kind==='add'?a+' + '+b+' = '+r.total:Array(b).fill(per).join(' + ')+' = '+r.total;
   const cols=rule.kind==='add'?a:per;
   const rows=Math.max(b,Math.ceil(r.total/cols));
   return `<div class="report">${report}</div>`+pair(tag('袋子裡的 '+r.actual+' 顆',sweets(r.actual,a,rows)),tag('我擺的 '+r.total+' 顆',sweets(r.total,cols,rows)),mark);
 }
 if(p.index===2){
   return pair(tag('2 人分'+(r.pick===2?' · 你選的':''),disc(2)),tag('4 人分'+(r.pick===4?' · 你選的':''),disc(4)),'>');
 }
 return pair(tag('我拿的',pie(r.parts,0)),tag('另一個人拿的',pie(r.parts,1)),mark);
}
function content(p){
 const {stage,id,index,count,rule,result:r,card:[a,b]}=p;
 const out=(text,work,actions,prompt='',act='think')=>({text,work,actions,prompt,act});
 const resultButtons=()=>p.practice?button('grid','乘法表')+(r.ok?main('another','再挑戰一題'):main('edit','再試一次')):!r.ok?main('edit','再教一次'):index<2?edit()+main('next','換一題試試'):button('reset','重新教')+main('achievement','看成長紀錄');
 if(p.chosen>=3){
   const {art,line,buttons,prompt}=subject(id).content(p);
   const actions=stage==='ask'?buttons.map(([k,t])=>button(k,t)).join(''):stage==='repeat'?edit()+main('try','照著做'):resultButtons();
   return out(line,art,actions,prompt,stage==='result'&&r.ok?'smile':'think');
 }
 if(stage==='ask'){
   if(id==='money')return out('老師，先教我怎麼拿錢吧！',showTask(p),
     button('borrow','借 1 個')+button('exchange','換零錢')+button('difference','大數減小數'),'你會怎麼教我？');
   if(id==='candy')return out('老師，這些糖要怎麼擺，才知道一共有幾顆？',showTask(p),
     button('groups','每袋擺一排')+button('add','把 '+a+' 和 '+b+' 相加'),'選一個動作教我');
   if(index===2)return out('我把兩張餅都平分了。哪一塊比較大呢？',showTask(p),button('two','2 人分的')+button('four','4 人分的'),'每個人都拿一塊');
   return out('老師，我該怎麼切，大家才會分得一樣多？',showTask(p),button('cut','切成 '+a+' 塊')+button('equal','切成 '+a+' 塊一樣大'),'每個人都拿一塊');
 }
 if(stage==='line'){
   const pad='<div class="count-pad">'+button('less','少一顆','',!count)+button('more','多一顆','',count===6)+'</div>';
   const row='<div class="line-demo">'+bags(a,1)+'<div class="candy-row">'+
     (Array.from({length:count},(_,i)=>sweet(i)).join('')||'<span>在這裡擺一排</span>')+'</div></div>';
   return out('老師，你先擺一排讓我看，剩下的我跟著擺。',row+pad,edit()+main('give','每排這樣擺',!count),'','idle');
 }
 if(stage==='build'){
   const dial=`<div class="exchange">${coin(10)}<span>換成</span>${coin(1)} <span>×</span><b>${count}</b></div>`;
   const pad=`<div class="count-pad">${button('less','−1','',count===0)}${button('more','＋1','',count===15)}${button('five','＋5','',count>10)}</div>`;
   return out('一枚十元，可以換幾枚一元？請你擺給我看。',dial+`<div class="laid-coins">${Array.from({length:count},(_,i)=>coin(1,i)).join('')||'<span>在這裡擺一元</span>'}</div>`+pad,edit()+main('give','這樣換',!count),'','idle');
 }
 if(stage==='repeat'){
   const say=(index&&rule.kind!=='compare'?'換一題，我還是這樣做嗎？':'老師，我這樣做嗎？');
   return out(say,showTask(p),edit()+main('try','照著做'),p.review,'idle');
 }
 if(stage==='pay'){
   return out('我換好了。現在可以付錢了嗎？',
     `<div class="report">換好後有 ${unit(r.tens*10+r.ones)}</div>`+purse(r.tens,r.ones),
     edit()+main('pay','付 '+b+' 元'),p.review,'idle');
 }
 const text=id==='money'?(r.rest===null?'我這裡只有 '+r.ones+' 枚一元，拿不出 '+r.costOnes+' 枚。':'我照著做，剩下 '+r.rest+' 元。'):
    id==='candy'?'我擺了 '+r.total+' 顆糖。':index===2?'我把兩塊餅放在一起比。':'我拿一塊，另一個人也拿一塊。';
 const buttons=resultButtons();
 const note=index===2&&r.ok?'教完三題了！':id==='pie'&&index===2?'比比看，誰拿得多？':id==='money'?'兩邊的錢一樣多嗎？':id==='pie'?'兩塊一樣大嗎？':'兩邊一樣多嗎？';
 return out(text,showResult(p),buttons,note,r.ok?'smile':'think');
}
function chalkDust(canvas){
 const g=canvas.getContext('2d'),w=canvas.width=1088,h=canvas.height=738;
 let seed=17;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const pixels=g.createImageData(w,h);
 for(let j=0;j<w*h;j++){
   const k=j*4,c=rand()>.4?250:18;
   pixels.data[k]=c;pixels.data[k+1]=c;pixels.data[k+2]=c;pixels.data[k+3]=rand()**2*19;
 }
 g.putImageData(pixels,0,0);
 for(let i=0;i<620;i++){
   const y=rand()*h,x=rand()*w;
   g.strokeStyle='rgba(244,255,228,'+rand()*.017+')';g.lineWidth=rand()*27;g.lineCap='round';
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+42,y-21,x+rand()*190,y-26+rand()*36);g.stroke();
 }
}
export function teaching(react,click,growth,openBook){
 const model=lessons(growth.s.board),room=$('#lesson'),area=$('#examples'),message=$('#pupilLine');
 const doodles=createChalk($('#writing')),free=createChalk($('#freeWriting'));
 let open=false,timer,blank=false,tool=null,voice=null,spoken=null;
 const tallyBox=$('#tallies'),tally=createChalk($('#tallies canvas'));
 const graphics=()=>blank?free:doodles;
 function updateTally(){
   const isMoney=model.read().stage==='build',limit=isMoney?15:6,n=tally.count;
   $('.tally-count').textContent=n>limit?'最多畫 '+limit+' 個，先復原一筆吧。':isMoney?'我看到 '+n+' 枚一元':'我看到一排 '+n+' 顆糖';
   $('[data-do=done-tally]').disabled=!n||n>limit;
   $('[data-do=undo-tally]').disabled=!n;
 }
 tallyBox.addEventListener('chalkchange',updateTally,true);
 function sketch(on){
   tally.setTool(null);tallyBox.hidden=!on;
   room.classList.toggle('counting',on);
   if(on){
     const money=model.read().stage==='build';
     setTool(null);tally.clear();
     $('#tallies b').textContent=money?'一枚十元換幾枚一元？':'一排要擺幾顆糖？';
     say(money?'一筆當一枚一元，畫給我看。':'一筆當一顆糖，畫出一排給我看。','idle');
     tally.setTool('yellow');tally.resize();
   }
 }
 chalkDust($('#slateDust'));
 const all=q=>[...room.querySelectorAll(q)];
 const input=createTeachInput({read:model.read,send:command,budget:growth.remaining,charge:growth.charge});
 const mic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/></svg>';
 const chalks=[['white','白粉筆'],['yellow','黃粉筆'],['pink','粉紅粉筆'],['erase','板擦'],['undo','復原'],['clear','擦乾淨']];
 $('#chalks').innerHTML=chalks.map(([key,name],i)=>`<button title="${name}" aria-label="${name}" data-chalk="${key}">${i<3?`<i class="${key}"></i>`:lineIcon(key)}</button>`).join('')+
 '<button id="plain" data-chalk="empty">'+lineIcon('empty')+'<span>空白板</span></button>';
 function syncChalk(){
   all('[data-chalk]').forEach(b=>{
     const k=b.dataset.chalk;
     if(['clear','undo'].includes(k))b.disabled=!graphics().canUndo;
     else b.setAttribute('aria-pressed',String(k==='empty'?blank:k===tool));
   });
   room.dataset.plain=String(blank);
   $('#plain span').textContent=blank?'回題目':'空白板';
   $('#endChalk').hidden=!tool||blank;
   $('#endChalk').textContent='畫好了';
   $('#lesson').classList.toggle('writing',!!tool);
 }
 function setTool(next){
   free.setTool(null);doodles.setTool(null);tool=next;
   graphics().setTool(tool==='erase'?'eraser':tool);syncChalk();
 }
 function stopVoice(){
   if(spoken){window.speechSynthesis?.cancel();spoken=null}
 }
 function voiceChoice(){
   const voices=window.speechSynthesis?.getVoices?.().filter(v=>v.localService&&/^zh[-_]/i.test(v.lang))||[];
   voice=voices.find(v=>/TW|Hant/i.test(v.lang))||voices.find(v=>/CN|Hans/i.test(v.lang));
   $('#hear').hidden=!voice;
 }
 function speak(){
   if(!voice)return;
   stopVoice();
   const p=model.read();
   const task=family(p.id)==='chinese'?area.querySelector('svg[aria-label]')?.getAttribute('aria-label'):p.caption;
   const phrase=(blank?'':task+' ')+(p.stage==='repeat'?p.review+' ':'')+message.textContent;
   spoken=new SpeechSynthesisUtterance(phrase);spoken.voice=voice;spoken.lang=voice.lang;
   spoken.rate=.86;spoken.pitch=1.1;window.speechSynthesis.speak(spoken);
 }
 $('#hear').innerHTML=lineIcon('sound');$('#hear').onclick=speak;
 window.speechSynthesis?.addEventListener?.('voiceschanged',voiceChoice);
 function say(text,act){
   message.textContent=text;
   if(open&&act)react(act);
 }
 function draw(act=true,award=null){
   clearTimeout(timer);stopVoice();
   const p=model.read(),c=content(p);
   const topic=sets[p.chosen],ask=p.stage==='ask',canDraw=['build','line'].includes(p.stage);
   $('#subjects').innerHTML='<button aria-pressed="true" data-do="book">'+(iconSet[p.id]||'')+topic.title+' ▾</button>'+
     (ask?'<button data-do="say">'+mic+'說說看</button>':canDraw?'<button data-do="tally">畫給我看</button>':'<button data-do="book">選課</button>');
   $('#boardTitle').textContent=p.caption;
   $('#progressStars').innerHTML=p.practice?'<b>'+growth.s.facts.length+' / 81</b>':p.recall?'<b>回想題</b>':[0,1,2].map(i=>`<span class="${i<p.passed?'earned':i===p.index?'current':''}">${star}</span>`).join('')+`<b>${p.index+1} / 3</b>`;
   $('#progressStars').setAttribute('aria-label',p.practice?'乘法練習，已完成 '+growth.s.facts.length+' 題':p.recall?'回想題':'第 '+(p.index+1)+' 題，共 3 題，已教完 '+p.passed+' 題');
   if(p.stage==='ask'&&p.recall)c.text='老師，過了一週，這題可以再教我一次嗎？';
   if(p.stage==='result'&&p.result.ok){
     c.prompt=p.practice?(p.card.join(' × ')+' = '+p.result.actual+'　答對了！'):(p.recall?'我又想起來了！':p.index===2?'我學會了'+skills[p.id][2]+'！':p.index===1?'換一題，我也會了！':'我學到'+skills[p.id][2]+'的方法了！')+
       (award?.delta?'　＋'+award.delta+' 點':'');
   }
   area.className=p.id+' '+p.stage;
   area.innerHTML=c.work;
   $('#boardCaption').textContent=c.prompt;
   $('#boardCaption').className=p.stage==='repeat'?'rule-note':'';
   $('#instruction').innerHTML=c.actions;
   syncChalk();
   if(blank){say('老師，這塊黑板留給你畫。我在旁邊看！',act&&'wave');return}
   say(c.text,act&&c.act);
   if(p.stage==='result'){
     timer=setTimeout(()=>{
       const line=p.practice?(p.result.ok?'我數過了，和你算的一樣！':'我和你數到的不一樣。再試一次吧。'):
         p.result.ok?p.index>=2?'老師，謝謝你！一起去守則本看看吧。':p.index===1?pupils[growth.s.who][2]:'我記下來了！換一題，我再試一次。':
         family(p.id)==='chinese'?'老師，這樣讀起來對嗎？要改哪一步？':p.rule.kind==='compare'?'我把兩塊疊起來看，好像是另一塊比較大。':'兩邊不一樣耶。老師，要改哪一步？';
       say(line,p.result.ok?(p.index>=2?'jump':'smile'):'think');
     },5000);
   }
 }
 function command(key){
   click();const prev=model.read();
   if(['grid','achievement','book'].includes(key)){
     openBook(key==='achievement'?prev.id:null,prev.id,prev.practice);return;
   }
   if(key==='another'&&prev.practice){
     // Prefer a new fact in this row, then move on to other unfinished rows.
     const numbers=Array.from({length:81},(_,i)=>(1+Math.floor(i/9))+'x'+(1+i%9));
     const current=numbers.indexOf(prev.card.join('x'));
     const choices=numbers.slice(current+1).concat(numbers.slice(0,current));
     const next=choices.find(k=>!growth.s.facts.includes(k))||choices[0];
     key='fact-'+next;
   }
   if(key==='tally'){sketch(true);return}
   if(key==='undo-tally'){tally.undo();return}
   if(key==='cancel-tally'){sketch(false);draw();return}
   if(key==='done-tally'){
     const n=tally.count;
     if(n<1||n>(prev.stage==='build'?15:6))return;
     sketch(false);
     for(let i=0;i<Math.abs(n-prev.count);i++)model.send(n>prev.count?'more':'less');
     key='give';
   }
   if(key==='say'){stopVoice();input.open();return}
   if(key.startsWith('topic-')&&Number(key.slice(6))===prev.chosen&&!blank)return;
   const p=model.send(key);
   const award=growth.record(p,model.snapshot(),p.stage==='result'&&prev.stage!=='result');
   if(p.stage!==prev.stage||p.chosen!==prev.chosen||p.index!==prev.index)doodles.clear();
   blank=false;setTool(null);draw(!['build','line'].includes(p.stage)||p.stage!==prev.stage,award);
 }
 room.addEventListener('chalkchange',syncChalk,true);
 room.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   if(b.dataset.do){command(b.dataset.do);return}
   const k=b.dataset.chalk;
   if(!k||!tallyBox.hidden)return;
   click();
   if(k==='undo')graphics().undo();
   else if(k==='clear')graphics().clear();
   else if(k==='empty'){
     blank=!blank;setTool(blank?'white':null);draw();requestAnimationFrame(()=>graphics().resize());
   }else setTool(k==='done'||(k===tool&&!blank)?null:k);
 });
 room.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();(tallyBox.hidden?graphics():tally).undo()}
 });
 $('#chalkFlourish').innerHTML=starLines;
 return {
   select(id,mode){
     const i=sets.findIndex(x=>x.id===id);if(i<0)return;
     const p=model.send(/^fact-[1-9]x[1-9]$/.test(mode)?mode:'topic-'+i);
     if(mode==='recall'&&!p.recall)model.send('recall');
     else if(mode==='reset')model.send('reset');
     growth.record(model.read(),model.snapshot());doodles.clear();
   },
   enter(){open=true;voiceChoice();draw();requestAnimationFrame(()=>graphics().resize())},
   exit(){input.close();sketch(false);open=false;clearTimeout(timer);stopVoice();setTool(null);blank=false},
   back(){
    if(!tallyBox.hidden){sketch(false);draw();return true}
    if(tool&&!blank){setTool(null);return true}
    if(blank){blank=false;setTool(null);draw();return true}
    return false;
   }
 };
}
