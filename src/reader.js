// Keep the original on-device lesson reader. A script tag alone (Hant) is
// ambiguous about both the language and the region, especially on iOS.
export function localMandarin(voices){
 const tw=voices.filter(v=>v.localService&&/^(?:zh|cmn)(?:[-_]Hant)?[-_]TW(?:$|[-_])/i.test(v.lang));
 return tw.find(v=>v.default)||tw[0];
}

export function spokenLesson(task,review,reply){
 return [task,review,reply].filter(Boolean).map(s=>s.trim()
   .replace(/(\d+)\s*\/\s*(\d+)/g,'$2 分之 $1')
   .replace(/「？」/g,'問號').replace(/「。」/g,'句號')
   .replace(/？、。/g,'問號、句號').replace(/。、？/g,'句號、問號')
   .replace(/×/g,'乘以').replace(/＝|=/g,'等於')
   .replace(/([^。！？])$/,'$1。')).join(' ');
}

export function lessonReader(button,duck){
 const api=window.speechSynthesis;
 let active,timer;
 function update(){
   button.hidden=!window.SpeechSynthesisUtterance||!localMandarin(api?.getVoices?.()||[]);
 }
 function finish(u){
   if(!u||active!==u)return;
   clearTimeout(timer);active=null;
   button.setAttribute('aria-label','唸給我聽');
   button.classList.remove('reading');
   duck(false);
 }
 function stop(){
   if(!active)return;
   finish(active);
   api.cancel();
 }
 function toggle(text){
   if(active){stop();return}
   const voice=localMandarin(api?.getVoices?.()||[]);
   if(!voice||!window.SpeechSynthesisUtterance||document.hidden||!text){update();return}
   const u=new window.SpeechSynthesisUtterance(text);
   u.voice=voice;u.lang='zh-TW';u.rate=.86;u.pitch=1.1;
   active=u;
   u.onend=u.onerror=()=>finish(u);
   button.setAttribute('aria-label','停止朗讀');
   button.classList.add('reading');
   duck(true);
   // Some mobile browsers omit onend after an OS-level interruption.
   timer=setTimeout(stop,Math.max(18000,text.length*600));
   try{api.speak(u)}catch{finish(u)}
 }
 api?.addEventListener?.('voiceschanged',update);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',stop);
 return {update,toggle,stop,get playing(){return !!active}};
}
