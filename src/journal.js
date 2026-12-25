import {family,subjects} from './subjects.js';
import {timesGrid} from './times.js';
import {course,pupils,goods,skills} from './growth.js';
import {pictures} from './goods.js';
import {sets} from './lesson-model.js';
import {star} from './lesson-art.js';

const journalIcon='<svg viewBox="0 0 32 32" fill="none" stroke="#3c5246" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="3" width="22" height="26" rx="4" fill="#8fd6b8"/><path d="M10 3v26M3 10h4M3 17h4M3 23h4" stroke-linecap="round"/><path fill="#ffde73" d="m18 8 2.2 4.4 4.7.7-3.5 3.3.9 5-4.3-2.3-4.3 2.3.9-5-3.5-3.3 4.7-.7Z"/></svg>';
const tabs=['守則本','衣櫃','抽角色','家長'];
const grade=g=>'一二三四五六'[g-1]+'年級';
const card=id=>sets.find(t=>t.id===id);
const art=k=>`<svg viewBox="0 0 150 112" aria-hidden="true">${pictures[k]}</svg>`;
const btn=(act,text,style='',off=false)=>`<button data-j="${act}" class="${style}" ${off?'disabled':''}>${text}</button>`;
const check=(on,label)=>`<i class="switch ${on?'on':''}"></i>${label}`;
function journalUI(g,dress,teach,perform,click){
 const el=document.querySelector('#journal'),s=g.s;
 let section='math',grid=false;
 let tab=0,peek='',focus='',confirm=false,message='';
 const learned=()=>course.filter(k=>s.log[k].done===3);
 const next=id=>g.due(id)?'回想':s.log[id].done===3?'再練習':s.log[id].done||s.log[id].seen?'繼續教':'開始教';
 function book(){
   const filtered=course.filter(k=>family(k)===section),h=s.log[focus];
   const id=g.recommend(filtered);
   if(h){
    const info=skills[focus],due=g.due(focus),prior=info[5];
    return `<div class="story"><div>${btn('back','‹ 所有主題','back')}<h2>${card(focus).title}</h2></div>
     <h3>${info[2]}　${h.done} / 3</h3>
     ${h.done?`<p class="note">${due&&!h.help?'老師，我想自己試一次。先把守則蓋起來吧！':info[3]}</p>`:'<p>老師，教我第一個方法吧！我會先複誦，再試給你看。</p>'}
     ${due&&!h.help?btn('hint','翻開守則，這次不計回想點數','back'):''}
     ${h.done===3&&!due?`<p>${h.review?'一週後，回想題也完成了！':'再過 '+g.wait(focus)+' 天，換一道新題目考考我吧。'}</p>`:''}
     ${!h.done&&prior&&s.log[prior].done!==3?btn('start-'+prior,'想先弄懂「'+card(prior).title+'」','back'):''}
     ${btn('start-'+focus,next(focus)+'　›','solid')}
     ${h.done&&!due?`<h3>離開螢幕試試看</h3><p>${info[4]}</p>`:''}</div>`;
   }
   const nav='<div class="subject-list" role="group" aria-label="選科目">'+Object.entries(subjects).map(([k,v])=>
      `<button data-j="course-${k}" aria-pressed="${k===section}">${v.label}</button>`).join('')+'</div>';
   const practice=section==='times'?btn('grid',grid?'回到乘法課程':'練習乘法表　'+s.facts.length+' / 81','practice-tab'):'';
   if(grid&&section==='times')return nav+practice+timesGrid(s.facts);
   const stamps={place:'10',add:'＋',money:'$',candy:'×',pie:'½',fraction:'¼',equiv:'＝',unlike:'⅓',ratio:'∶',phonics:'ㄅ',radical:'木',measure:'本',antonym:'反',punctuation:'？',reading:'因'};
   return nav+practice+(id?`<div class="suggest"><div><small>${g.due(id)?'一週後，還記得嗎？':family(id)!==section?'先學會這個，再來學乘法':'我想先學這個'}</small><h2>${card(id).title}</h2></div>${btn('start-'+id,next(id),'sun')}</div>`:
     '<div class="suggest"><h2>老師，這一科的課程都教會我了！</h2></div>')+
     `<h3>我的守則 <small>　學會 ${filtered.filter(k=>s.log[k].done===3).length} / ${filtered.length}</small></h3>
     <div class="all-lessons ${section}">${filtered.map(k=>{
       const a=s.log[k];
       const subtitle=section==='times'?'每排 '+k.slice(5)+' 顆星':({equiv:'把一份再平分',fraction:'合起來有幾份',unlike:'先讓每份一樣大'})[k]||skills[k][2];
       const state=g.due(k)?'可以回想':a.practice?'再試一次':a.review?'回想完成':a.done===3?'學會了':a.done?'練習中':subtitle;
       return `<button data-j="detail-${k}"><i class="sticker ${k}">${stamps[k]||k.slice(5)+'×'}</i><div>${card(k).title}<small>${state}</small></div>
       <span class="jstars" aria-label="完成 ${a.done} 題">${[0,1,2].map(n=>`<i class="${n<a.done?'lit':''}">${star}</i>`).join('')}</span></button>`;
     }).join('')}</div><p>教會一個方法，再讓我自己試兩題，就能收集三顆星。</p>`;
 }
 function closet(){
   const current=goods[peek],need=current?current[1]-s.points:0;
   return `<h2>我的衣櫃</h2><p>點一下試穿，喜歡再換。</p><div class="shop">${Object.entries(goods).map(([k,[name,price]])=>
    btn('peek-'+k,`${art(k)}${name}<small>${s.wear[k]?'穿戴中':s.owned[k]?'已擁有':price+' 點'}</small>`,peek===k?'picked':'')).join('')}</div>
    ${current?`<div class="tryOn"><b>${s.wear[peek]?'試著脫下':'試穿'}${current[0]}</b>
    ${btn('buy',s.owned[peek]?s.wear[peek]?'脫下':'穿上':!s.rewards?'商店休息中':need>0?'還差 '+need+' 點':'用 '+current[1]+' 點兌換','solid',!s.owned[peek]&&(need>0||!s.rewards))}</div>`:''}
    <p class="note">${s.rewards?'教會新方法得 3 點。再教會兩題，各得 2 點。一週後不看守則完成回想，再得 4 點。':'練習模式中，已經換到的物品仍然可以穿戴。'}</p>
    ${s.shelf.length?`<h3>長大的紀念</h3><p>${s.shelf.map(grade).join('、')}的鞋子收好了。開學穿上新鞋，喜歡的鞋也能再穿。</p>`:''}`;
 }
 function drawPage(){
   const selected=s.picked?s.who:peek;
   const left=2-s.candidates.length;
   return `<div class="drawIntro">${art('draw')}<div><h2>${s.picked?'我的夥伴':'抽一位新同學'}</h2><p>四種個性，機會一樣。換夥伴會留著守則和衣服。</p></div></div>
     <div class="students">${(s.picked?[s.who]:s.candidates).map(id=>{
      const [name,trait,,color]=pupils[id];
      return btn('look-'+id,`<i style="background:${color}">${name.at(-1)}</i><div>${name}<small>${trait}</small></div>`,selected===id?'picked':'');
     }).join('')}</div>
     ${selected?`<p class="note">${pupils[selected][0]}說「${pupils[selected][2]}」</p>`:''}
     ${s.picked?`${btn('redraw',!s.rewards?'商店休息中':confirm?'確認花 20 點換夥伴':'用 20 點重抽','solid',!s.rewards||s.points<20)}
       ${confirm?btn('cancel','保留原來的夥伴','back'):'<p>會抽到另一位夥伴，花費的點數不會退回。</p>'}`:
       (left?btn('draw','免費抽一次　還有 '+left+' 次','solid'):'')+
       (selected?btn('keep',confirm?'確定留下'+pupils[selected][0]+'，結束免費抽選':'選擇'+pupils[selected][0],confirm?'solid':'soft'):'')+
       (confirm?btn('cancel','再想想','back'):'<p>免費抽兩次，選一位留下。以後可用 20 點重抽。</p>')}`;
 }
 function parent(){
  const week=g.week(),tries=week.reduce((n,a)=>n+a.tries,0),days=week.filter(a=>a.tries).length;
  const max=Math.max(1,...week.map(a=>a.tries));
  const incomplete=course.filter(k=>s.log[k].practice||s.log[k].done>0&&s.log[k].done<3);
  const due=course.filter(g.due);
  const names=ids=>ids.map(k=>skills[k][2]).join('、')||'—';
  const task=incomplete[0]||g.recommend()||'money';
  return `<h2>這七天的學習</h2><p>練習了 ${days} 天，共試了 ${tries} 次。完成 ${week.reduce((n,a)=>n+a.new,0)} 張新題卡。</p>
   <div class="week">${week.map(a=>`<div><b>${a.tries}</b><i style="height:${2+36*a.tries/max}px"></i>${a.date.slice(5).replace('-','/')}</div>`).join('')}</div>
   <div class="summary"><p>乘法表　${s.facts.length} / 81</p><p>學會了　${names(learned())}</p><p>練習中　${names(incomplete)}</p><p>可回想　${names(due)}</p></div>
   <p class="note">${skills[task][4]}</p>
   <h3>孩子的年級</h3><div class="grades">${[1,2,3,4,5,6].map(n=>btn('grade-'+n,grade(n)[0],s.grade===n?'picked':'')).join('')}</div>
   ${btn('auto',check(s.auto,'跟著學年長大'),'toggle')}
   <p>以台灣時間 8 月 31 日升級，2 月 11 日進入下學期。升到六年級為止。年級只調整角色身高與推薦主題。</p>
   ${btn('rewards',check(s.rewards,'開啟點數與兌換'),'toggle')}
   <p>關閉後只記錄學習，練習期間完成的題目不補發點數。</p>
   <p>語音今天還有 ${Math.floor(g.remaining()/60)} 分 ${g.remaining()%60} 秒。每天最多 15 分鐘，打字和操作不限時。</p>
   <p>進度存於這個瀏覽器，清除網站資料會移除紀錄。網站不保存錄音、原文或粉筆筆跡。</p>`;
 }
 function render(reset=false){
   const scroll=reset?0:el.querySelector('.leaves')?.scrollTop||0;
   const who=tab===2&&peek?peek:s.who;
   const preview=tab===1&&peek?{[peek]:!s.wear[peek]}:{};
   const height=108+s.grade*6;
   el.innerHTML=`<div class="heightLine"></div><div class="profile"><div class="name">${pupils[who][0]}<small>${pupils[who][1]}</small></div>
    <div>${grade(s.grade)}${g.term()===1?'上':'下'}學期　${height} cm</div>
    <div class="balance">${star}${s.rewards?s.points+' 點':'練習模式'}</div></div>
    <div class="notebook"><nav>${tabs.map((name,i)=>btn('nav-'+i,name,i===tab?'active':'')).join('')}</nav>
    <article class="leaves">${g.saved?'':'<p role="alert">瀏覽器無法儲存，關閉後進度可能消失。</p>'}
     <div aria-live="polite">${message?`<p class="notice">${message}</p>`:''}</div>
     ${[book,closet,drawPage,parent][tab]()}</article></div>`;
   el.querySelector('.leaves').scrollTop=scroll;
   dress({who,...preview});
 }
 function clear(){confirm=false;peek='';focus='';message=''}
 el.onclick=e=>{
  const b=e.target.closest('[data-j]');if(!b||b.disabled)return;
  const [key,id]=b.dataset.j.split('-');
  click();message='';
  let reset=false,act;
  if(key==='nav'){clear();tab=+id;if(tab===2)peek=s.candidates.at(-1)||'';reset=true}
  else if(key==='course'&&Object.hasOwn(subjects,id)){section=id;grid=false;reset=true}
  else if(key==='grid'){grid=!grid;reset=true}
  else if(key==='fact'&&/^[1-9]x[1-9]$/.test(id)){return teach('times'+id[0],'fact-'+id)}
  else if(key==='detail'){focus=id;reset=true}
  else if(key==='back'){focus='';reset=true}
  else if(key==='hint')g.hint(focus);
  else if(key==='start'){
    const page=s.board?.pages?.[id];
    const done=page?.stage==='result'&&page.passed===3&&s.log[id].done===3&&!s.log[id].practice;
    return teach(id,g.due(id)?'recall':done?'reset':'continue');
  }else if(key==='peek'){peek=peek===id?'':id}
  else if(key==='buy'&&g.toggle(peek)){message=s.wear[peek]?'穿上了'+goods[peek][0]+'！':'收回衣櫃了。';peek='';act='smile';reset=true}
  else if(key==='draw'&&g.draw()){peek=s.candidates.at(-1);confirm=false;act='wave'}
  else if(key==='look'){peek=id;confirm=false}
  else if(key==='keep'||key==='redraw'){
    if(!confirm)confirm=true;
    else if(key==='keep'?g.choose(peek):g.draw()){
      clear();act='wave';message='老師好，我是'+pupils[s.who][0]+'！';
    }
  }else if(key==='cancel')confirm=false;
  else if(key==='grade')g.change('grade',+id);
  else if(key==='auto'||key==='rewards')g.change(key,!s[key]);
  render(reset);if(act)perform(act);
 };
 return {toBook(id,origin,practice){tab=0;clear();section=family(origin);grid=!!practice;focus=id||''},enter(){if(tab===2)peek=s.candidates.at(-1)||'';render(true)},exit(){clear();el.replaceChildren()}};
}

export {journalUI,journalIcon};

