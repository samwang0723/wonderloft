import {activityNames} from './routine.js';
import {gestureIcon} from './gestures.js';

const gold='#ffce56',blue='#70bff3',coral='#fa8457',paper='#fff6d6';
const svg=inner=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+inner+'</svg>';
const glyphs={
 walk:svg(`<circle cx="16" cy="16" r="12" fill="${blue}"/><path d="m22 9-3.7 9.3L10 23l3.7-9.3z" fill="${paper}"/><path d="m22 9-3.7 9.3-4.6-4.6z" fill="${coral}"/>`),
 play:svg(`<circle cx="16" cy="16" r="12" fill="${gold}"/><path d="M5.5 10c8 5 14 11 16.5 16.3A12 12 0 0 1 5.5 10" fill="${blue}"/><path d="M5.5 10Q22 8 27 21M6 10q-2 13 7 17.4" fill="${coral}"/><ellipse cx="8.3" cy="9.5" rx="3.7" ry="3" fill="white"/>`),
 read:svg(`<path d="M3 8q7-4 13 0 6-4 13 0v18q-8-3-13 0-6-3-13 0Z" fill="${blue}"/><path d="M5 6q6-3 11 1 5-4 11-1v16q-6-2-11 1-5-3-11-1Z" fill="${paper}"/><path d="M16 7v16M9 11l3 1m8 0 3-1M9 16l3 1m8 0 3-1"/>`),
 rest:svg(`<path d="M4 8v18m24-8v8M4 23h24" stroke-width="3"/><rect x="5" y="11" width="10" height="7" rx="3.5" fill="${paper}"/><path d="M14 18v-7h9q5 0 5 5v2z" fill="${blue}"/><path d="M5 18h23v5H5z" fill="${gold}"/>`),
 slide:svg(`<path d="M4 25V8q0-4 4-4t4 4v17M4 15h8M4 21h8" stroke-width="2.8"/><path d="M8 8h5c6 0 7 13 14 13h2v5h-3C16 26 16 13 11 13H8z" fill="${coral}"/>`),
 home:gestureIcon('room')
};
const toggleIcons=[svg('<path d="M11 9v14M21 9v14" stroke-width="5"/>'),svg('<path d="M10 7v18l15-9z" fill="currentColor"/>')];
export function activityControls(life,controller,notify){
 const $=id=>document.getElementById(id);
 const tray=$('activityMenu'),status=$('current'),pause=$('pause'),follow=$('follow');
 const buttons=[];
 let watching=false,previous='';
 function show(on){
  tray.hidden=!on;status.setAttribute('aria-expanded',String(on));
 }
 function update(){
  const {paused,label,requested,task}=life;
  const signature=[paused,label,requested,task,watching].join('/');
  if(previous===signature)return;
  previous=signature;
  pause.innerHTML=toggleIcons[+paused];
  pause.setAttribute('aria-label',paused?'Resume activities':'Pause activities');
  $('now').textContent=paused?'Paused':requested?'Next · '+activityNames[requested]:label;
  status.setAttribute('aria-label','Choose activity, '+$('now').textContent);
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.task===(requested||task)));
  follow.setAttribute('aria-pressed',String(watching));
  if(watching)controller.frame(task,label);
 }
 for(const [task,title] of Object.entries(activityNames)){
   const b=document.createElement('button');b.dataset.task=task;
   b.innerHTML=glyphs[task]+title;
   b.onclick=()=>{life.choose(task);show(false);update();notify();status.focus({preventScroll:true})};
   tray.insertBefore(b,follow);buttons.push(b);
 }
 status.onclick=()=>show(tray.hidden);
 pause.onclick=()=>{life.toggle();show(false);update();notify()};
 follow.onclick=()=>{
  watching=!watching;show(false);update();
  if(!watching)controller.frame('');
  notify();status.focus({preventScroll:true});
 };
 controller.onReset=()=>{watching=false;update()};
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#activity'))show(false)});
 document.addEventListener('focusin',e=>{if(!e.target.closest('#activity'))show(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tray.hidden){show(false);status.focus({preventScroll:true})}});
 update();
 return {update,close(){show(false)},restore(){previous='';update()}};
}
