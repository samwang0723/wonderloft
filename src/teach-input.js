import {subject} from './subjects.js';
// The pupil only learns the same explicit operations available on the board.
// Never echo user text as HTML, auto-confirm a rule, or store a transcript.
const hints={
 money:'要怎麼拿錢？如果要換錢，也請告訴我要換幾枚。',
 candy:'我該怎麼擺糖果？請告訴我每排怎麼放。',
 pie:'要怎麼切？請說說每個人要拿哪一份。',
 place:'我要怎麼數整袋的，還有散開的？',
 add:'個位數加起來以後，下一步怎麼做？',
 fraction:'上面和下面的數各要怎麼做？',
 equiv:'分子和分母各要怎麼變？',
 unlike:'分母不同，我要先做什麼？',
 ratio:'兩邊的數各要怎麼變？'
};
function hint({id,card,practice}){
 if(practice)return '數數星星，說出你要選的數字。';
 if(subject(id).hints)return subject(id).hints[id];
 return id==='pie'&&card.length>1?'誰拿得比較多？說說是幾個人分的。':hints[id]||'我的手要先做什麼？';
}
function normalize(text){
 const digits='零一二三四五六七八九';
 return text.normalize('NFKC').replace(/[兩两]/g,'二').replace(/○|〇/g,'零')
   .replace(/塊錢/g,'元').replace(/十位/g,'拾位').replace(/颗/g,'顆')
   .replace(/[零一二三四五六七八九十]+/g,phrase=>{
     const n=/^([一二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(phrase);
     if(n)return String((n[1]?digits.indexOf(n[1]):1)*10+(n[2]?digits.indexOf(n[2]):0));
     // 零錢 and other words can share the numerals.
     if(phrase==='零')return '零';
     if(phrase.length===1)return String(digits.indexOf(phrase));
     return phrase;
   }).replace(/拾位/g,'十位')
   .replace(/(\d)[\s,。!、;]+(?=\d)/g,'$1和').replace(/[\s,。!、;]/g,'')
   .replace(/[✕×xX*]/g,'乘').replace(/[＋+]/g,'加').replace(/[－−-]/g,'減');
}
const steps=(...actions)=>({actions});
const ask=message=>({message,actions:[]});
function countSteps(kind,n){
 const fives=kind==='exchange'?Math.floor(n/5):0;
 return steps(kind,...Array(fives).fill('five'),...Array(n-5*fives).fill('more'),'give');
}
// Match whole operands. For example, “14 + 3” cannot stand for “4 + 3”.
function operation(t,left,op,right){
 return new RegExp('(?:^|[^0-9])'+left+op+right+'(?![0-9])').test(t);
}
function change(t,[a,b]){
 const difference=/大(?:的|數|數字)?減小/.test(t)||
   (operation(t,Math.floor(a/10),'減',Math.floor(b/10))&&operation(t,b%10,'減',a%10));
 const exchange=/(換|拆|借|退)/.test(t);
 if(difference&&exchange)return ask('我聽到兩種方法。先教我其中一種好嗎？');
 if(difference)return steps('difference');
 if(!exchange)return;
 const source=t.match(/(\d+)(?:枚|個|張)10(?:元|塊)?/);
 if(source&&+source[1]!==1)return;
 const coins=t.match(/(?:換|拆|變成|當作|當)(?:成|開成|給我|作|出|來|了)?(\d+)(?:枚|個|塊|張|顆)(?:的)?1(?:元|塊|$)/)
    ||t.match(/(?:換|拆|變成|當作|當)(?:成|開成|出)?(\d+)(?:枚|個|份|張)?$/);
 if(coins){
   const n=Number(coins[1]);
   if(n>=1&&n<=15)return countSteps('exchange',n);
   return ask('黑板上一次能放 1 到 15 枚一元。你想放幾枚？');
 }
 if(/(?:借|退)(?:了|給我|走)?1(?:個|位|枚|元|塊)?$/.test(t))return steps('borrow');
 return ask('換完會拿到幾枚一元錢？請把整個換法說一次。');
}
function candy(t,[per,bags]){
 const add=operation(t,per,'加',bags)||operation(t,bags,'加',per)||
   /(?:袋數|顆數).*(?:顆數|袋數).*(?:相加|加起來)/.test(t)||
   new RegExp('(?:^|[^0-9])(?:'+per+'和'+bags+'|'+bags+'和'+per+')(?:相加|加起來)').test(t);
 const rows=t.match(/(?:排成|擺成|共|擺|排|放)(\d+)排/);
 if(rows&&+rows[1]!==bags&&!/(?:每|1)袋(?:糖)?(?:擺|排|放)(?:成)?1排/.test(t))return;
 const group=t.match(/(?:每1?|1)(?:排|袋|行|組)(?:有|放|擺|排|裝|是|要|要放|要擺|放上|擺上|裡有|放了)?(\d+)顆/)
   ||t.match(/(\d+)顆(?:糖果|糖)?(?:擺|排|放)?1(?:排|袋|組)/)
   ||t.match(/(?:排|袋|組)各(?:有|放|擺)?(\d+)顆/);
 const repeat=t.match(/(\d+)顆(?:糖果|糖)?(?:放|擺|排|加)(\d+)次/);
 const items=t.match(/\d+(?:加\d+){2,}/)?.[0].split('加');
 if(items&&!(items.length===bags&&items.every(n=>n===items[0])))return;
 if(repeat&&+repeat[2]!==bags)return;
 const n=group?.[1]??repeat?.[1]??items?.[0];
 const copy=/(每|1)袋(?:糖果|糖)?(?:擺成|擺|放|排成|排|當|算)?1排/.test(t)
   ||operation(t,per,'乘',bags)||operation(t,bags,'乘',per);
 if(add&&(copy||n))return;
 if(add)return steps('add');
 if(n||copy){
   const count=Number(n??per);
   if(count>=1&&count<=6)return countSteps('groups',count);
   return ask('這一排可以放 1 到 6 顆。老師，你要怎麼擺？');
 }
}
function splitPie(t,[a,b]){
 if(b){
   const group=t.match(/(\d+)(個)?人/);
   if(!group||![a,b].includes(+group[1]))return;
   const bigger=/(?:多|大)/.test(t),smaller=/(?:少|小)/.test(t);
   if(bigger===smaller)return;
   return steps((+group[1]===a)===bigger?'two':'four');
 }
 const folds=t.match(/(?:對半切|對摺|對折)(\d+)次/);
 if(folds&&2**Number(folds[1])===a)return steps('equal');
 const parts=t.match(/(\d+)(?:個)?(?:等份|等分|份|片|塊|人)/);
 if(parts&&Number(parts[1])!==a)return ask('我還不確定怎麼照著切。請再說一次要切幾塊、怎麼切。');
 if(/隨便切|隨意切|大小不同|不1樣大/.test(t))return steps('cut');
 if(/平分|均分|等分|等份|平均|1樣大|1樣多|大小相同|同樣大/.test(t))return steps('equal');
 if(/分|切/.test(t)&&parts)return steps('cut');
}
function mathRule(t,{id,card:[a,b,c]}){
 // Speech often names a multiplier. Never silently replace an unsupported
 // number with the card's multiplier.
 if((id==='equiv'||id==='ratio')&&c){
   if(/不同的數|不1樣的數/.test(t))return;
   const factors=t.matchAll(/(?:乘以?|加)(\d+)/g);
   if(Array.from(factors).some(m=>Number(m[1])!==c))return;
 }
 t=t.replace(/上面/g,'分子').replace(/下面/g,'分母').replace(/分母不加/g,'分母不動');
 const both=/(?:分子.*加.*分母.*加|分母.*加.*分子.*加|(?:分子[跟和與]?分母|分母[跟和與]?分子|上下).*(?:都|各|分別|1起).*加)/.test(t);
 const pair=/(?:分子[跟和與]?分母|分母[跟和與]?分子|上下|2邊|左右|2個數|果汁[和跟與]?水|水[和跟與]?果汁)/.test(t);
 if(id==='place'){
   if(/交換|對調|相反|個位(?:數)?放前/.test(t))return steps('swap');
   if(/10個1(?:組|袋)|(?:每袋|1袋|1組|十位|整袋|1包|每包|1捆).*(?:當|算|有|乘|放|是|數|裝|換成)10(?!\d)|10個10個數/.test(t))return steps('tens');
   if(operation(t,a,'加',b)||operation(t,b,'加',a)||/2個數(?:字)?相加|十位(?:數)?加個位|十位(?:數)?(?:跟|和)?個位(?:數)?(?:加|相加)|個位(?:數)?加十位|(?:直接|數字|袋數).*相加/.test(t))return steps('sum');
 }
 if(id==='add'){
   if(/先後寫|接著寫|接在|拼起來|接起來|連起來|放在1起寫|並排|直接寫/.test(t))return steps('concat');
   if(/滿10進1|進位|個位.*進1|10個1(?:換成|變成)1個10/.test(t))return steps('carry');
 }
 if(id==='fraction'||id==='unlike'){
   if(both){
     if(/通分|分母不動|分母不變/.test(t))return;
     return steps('both');
   }
   if(id==='fraction'&&/分母(?:保持)?(?:不變|照寫|不動)|只加分子|分子(?:相加|加起來|加分子)/.test(t))return steps('same');
   if(id==='unlike'&&/通分|(?:變成|換成|改成|找)(?:相同|同|1樣的)(?:的)?分母|公分母/.test(t))return steps('common');
 }
 if(id==='equiv'){
   if(/(?:只|單獨)(?:乘|改|動)分母|分子不變.*分母乘|分母乘.*分子不變/.test(t))return steps('bottom');
   if(pair&&/乘/.test(t)&&!/加/.test(t))return steps('scale');
 }
 if(id==='ratio'&&pair){
   if(/乘/.test(t)&&!/加/.test(t))return steps('multiply');
   if(/加/.test(t)&&!/乘/.test(t))return steps('plus');
 }
}
export function interpretTeaching(page,text){
 const t=normalize(String(text??'').trim().slice(0,160));
 if(!t)return ask(hint(page));
 if(/傷心|難過|想哭|害怕|被欺負/.test(t))return ask('可以先休息一下，跟身邊信任的大人說說。');
 if(/答案|告訴我|幫我算|怎麼算|有幾|多少|怎麼做|不知道|不要|不能|不可以|不是|不用|不需|不想|不進|不換|別用|或者|還是|嗎|[?？]/.test(t))
   return ask('老師，我想先聽你的做法。'+hint(page));
 const parse=subject(page.id).input;
 if(parse){
   const key=parse(page,t);
   return key?steps(key):ask('我還沒聽懂。'+hint(page));
 }
 const rule=page.id==='money'?change(t,page.card):page.id==='candy'?candy(t,page.card):
   page.id==='pie'?splitPie(t,page.card):mathRule(t,page);
 return rule||ask('這一步我還不懂。'+hint(page));
}

const micIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/></svg>';
export function createTeachInput({read,send,budget,charge,onListen}){
 const dialog=document.createElement('dialog');
 dialog.id='teach-input';dialog.lang='zh-Hant';dialog.setAttribute('aria-labelledby','say-title');
 dialog.innerHTML=`<form autocomplete="off">
   <div class="say-head"><h2 id="say-title">換你說說看</h2>
    <button type="button" aria-label="關閉說說看" class="say-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
   </div>
   <p class="say-question"></p>
   <label for="say-method">老師，要我怎麼做？</label>
   <textarea id="say-method" maxlength="160" rows="3" placeholder="把你的做法寫在這裡…" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
   <p role="status" class="say-hint"></p>
   <div class="say-actions"><button type="button" class="say-mic" aria-pressed="false">${micIcon}<span>開口說</span></button>
   <button type="submit" class="say-send">請他複誦</button></div>
   <p class="say-notice"></p>
 </form>`;
 document.body.append(dialog);
 const $=s=>dialog.querySelector(s);
 const method=$('textarea'),record=$('.say-mic'),submit=$('.say-send'),notice=$('.say-notice'),status=$('.say-hint');
 const API=window.SpeechRecognition||window.webkitSpeechRecognition;
 let active=null,page=null;
 const available=()=>Math.max(0,Math.min(900,Math.floor(Number(budget())||0)));
 function refresh(){
   const seconds=available(),left=Math.floor(seconds/60)+' 分 '+seconds%60+' 秒';
   record.hidden=!API;
   record.disabled=!seconds&&!active;
   record.setAttribute('aria-pressed',String(!!active));
   $('.say-mic span').textContent=active?'停止':'開口說';
   submit.disabled=method.readOnly=!!active;
   notice.textContent=!API?'這裡可以打字，也可以用鍵盤的語音輸入。':
     !seconds?'今天的語音時間用完了，打字或用黑板都可以繼續教。':
     '今天還能說 '+left+'。語音可能交給瀏覽器的服務商辨識。這裡不保留錄音和文字。';
 }
 function finish(session,message,abort=true){
   if(!session||session!==active)return;
   active=null;onListen?.(false);clearTimeout(session.timer);clearTimeout(session.stopTimer);
   if(abort)try{session.recognition.abort()}catch{}
   if(session.since!=null)charge(Math.min(session.limit,Math.max(1,Math.ceil((performance.now()-session.since)/1000))));
   if(message)status.textContent=message;
   refresh();
 }
 function listen(){
   if(active){
     const s=active;
     if(s.stopTimer)return;
     if(s.since==null){finish(s,'語音已取消，可以打字教我。');return}
     s.stopTimer=setTimeout(()=>finish(s,'看看有沒有聽錯，再請我複誦。'),1200);
     try{s.recognition.stop()}catch{finish(s,'可以打字告訴我。');return}
     return;
   }
   const limit=Math.min(30,available());
   if(!API||!limit||!dialog.open)return;
   try{
     const recognition=new API();
     const s=active={recognition,limit,since:null,heard:false};
     s.timer=setTimeout(()=>finish(s,'這次連不上麥克風，可以打字教我。'),20000);
     refresh();status.textContent='正在準備麥克風…';
     recognition.lang='zh-TW';recognition.continuous=false;recognition.interimResults=true;recognition.maxAlternatives=1;
     recognition.onstart=()=>{
       if(active!==s||s.since!=null)return;
       clearTimeout(s.timer);
       s.since=performance.now();
       status.textContent='我在聽，說一句你的做法。';
       s.timer=setTimeout(()=>finish(s,'這次先聽到這裡。你可以改一下文字。'),1000*limit);
     };
     recognition.onresult=e=>{
       if(active!==s)return;
       const result=Array.from(e.results,r=>r[0]?.transcript||'').join('').trim().slice(0,160);
       if(result){s.heard=true;method.value=result}
     };
     recognition.onend=()=>finish(s,s.heard?'看看有沒有聽錯，再請我複誦。':'我沒聽清楚，可以打字告訴我。',false);
     recognition.onerror=()=>finish(s,'這次沒聽清楚。可以再試一次，或打字教我。');
     onListen?.(true);recognition.start();
   }catch{
     const msg='這台裝置暫時不能聽。可以打字教我。';
     if(active)finish(active,msg);else status.textContent=msg;
   }
 }
 function clear(){
   finish(active);
   method.value='';page=null;status.textContent='';
 }
 function close(){
   clear();
   if(dialog.open)dialog.close();
 }
 function open(){
   const p=read();
   if(p.stage!=='ask'||dialog.open)return;
   page=p;method.value='';$('.say-question').textContent=p.caption;
   status.textContent=hint(p);refresh();dialog.showModal();
 }
 $('form').onsubmit=e=>{
   e.preventDefault();if(active||!page)return;
   const current=read();
   if(current.id!==page.id||current.caption!==page.caption||current.stage!=='ask'){close();return}
   const {actions,message}=interpretTeaching(page,method.value);
   if(!actions.length){status.textContent=message;return}
   close();
   for(const action of actions)send(action);
 };
 $('.say-close').onclick=close;record.onclick=listen;
 dialog.oncancel=()=>clear();
 dialog.onclose=()=>{if(!dialog.open)clear()};
 dialog.onkeydown=e=>e.stopPropagation();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(active,'我先停下來了。')});
 window.addEventListener('pagehide',close);
 return {open,close};
}
