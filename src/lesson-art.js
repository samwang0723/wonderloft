// Inline artwork, scalable even on Retina tablets.
export const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=(box,body,c='')=>`<svg class="${c}" viewBox="${box}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const boardIcon=svg('0 0 48 48','<path d="m15 30-4 13m22-13 4 13M24 10V5" stroke="#995022" stroke-width="4"/><rect x="3" y="8" width="42" height="28" rx="4" fill="#f5be71" stroke="#b56f38" stroke-width="2"/><rect x="7" y="12" width="34" height="20" rx="1.5" fill="#245a51"/><path d="M13 21h7m-3.5-3.5v7m9-5h8m-8 4h8" stroke="#fffacc" stroke-width="2.6"/><path d="M26 32h9" stroke="white" stroke-width="2"/>');
const candyColors=[['#f88e8d','#d64e56'],['#62d9e8','#2396bc'],['#ffd86b','#e98b36'],['#d7a3f9','#9264c3'],['#96e197','#43ab83']];
export function sweet(i=0){
 const [a,b]=candyColors[i%5];
 return svg('0 0 58 40',`<g transform="rotate(${i%2?12:-13} 29 20)"><path fill="${a}" stroke="${b}" stroke-width="2" d="m16 20-12-9 1 6-3 3 3 4-1 5Zm26 0 12-9-1 6 3 3-3 4 1 5Z"/><circle cx="29" cy="20" r="14" fill="${b}"/><circle cx="29" cy="18.5" r="12.5" fill="${a}"/><path d="M20 27Q26 27 32 7M28 31Q38 23 38 11" stroke="#fffad7" stroke-width="4" fill="none"/><path d="M21 15q1-3 5-4" stroke="white" opacity=".9" stroke-width="3" fill="none"/></g>`,'sweet');
}
export function sweets(n,cols,rows){
 return `<div class="sweet-grid" style="--cols:${cols};--rows:${rows}" aria-label="${n} 顆糖">${many(n,i=>sweet(i%cols+Math.floor(i/cols)))}</div>`;
}
export function bags(n,count){
 return `<div class="bags" style="--bags:${count}">${many(count,j=>`<div class="sack" style="--i:${j}"><div>${many(n,i=>sweet(i+j))}</div></div>`)}</div>`;
}
export function coin(n,i=0){
 return `<span aria-hidden="true" class="coin c${n}" style="--i:${i}"><span>${n}</span></span>`;
}
export function purse(tens,ones,tap=false){
 const group=(n,v)=>`<div class="purse"><div class="coins" style="--cols:${Math.min(Math.max(1,n),n>10?6:5)}">${many(n,i=>coin(v,i))||'<b>0</b>'}</div><span>${v===10?'十':'一'}元 × ${n}</span></div>`;
 const money=group(tens,10)+'<i></i>'+group(ones,1);
 return tap?`<button class="money-art" data-do="exchange" aria-label="拿一枚十元換零錢">${money}</button>`:`<div class="money-art">${money}</div>`;
}
export function pie(parts,selected=-1,small=false){
 const start=-Math.PI*.5;
 const xy=(angle,r)=>[60+r*Math.cos(angle),60+r*Math.sin(angle)].map(n=>n.toFixed(2)).join(' ');
 let u=start;
 const slice=parts.map((p,i)=>{
   const v=u+p*Math.PI*2,at=u;u=v;
   if(p===1)return '';
   const mid=(at+v)/2;
   const d=`M60 60L${xy(at,50)}A50 50 0 ${p>.5?1:0} 1 ${xy(v,50)}Z`;
   if(i===selected)return `<path d="${d}" fill="#f9ba49" fill-opacity=".76" stroke="#fff4ab" stroke-width="2.5" transform="translate(${5*Math.cos(mid)},${5*Math.sin(mid)})"/>`;
   return `<path d="${d}" fill="${selected>=0?'#392b26':'none'}" fill-opacity=".28" stroke="#663d20" stroke-width="1.7"/>`;
 }).join('');
 return svg('0 0 120 120',`<circle cx="60" cy="61" r="58" fill="#e8eef1"/><circle cx="60" cy="61" r="54.4" fill="#d7e7e7" stroke="#6091a3" stroke-width="1.3"/><circle cx="60" cy="61.5" r="50" fill="#a15728"/><circle cx="60" cy="60" r="49" fill="#f4c779" stroke="#cc8134" stroke-width="3"/><path d="M41 22q33-14 52 16m8 33q-10 31-42 31M20 65q2 25 30 34" fill="none" stroke="#ffe5a0" stroke-width="3"/>${many(small?10:48,i=>{
  const ang=2.4*i,r=44*Math.sqrt((i+.33)/(small?10:48)),x=60+Math.sin(ang)*r,y=60+Math.cos(ang)*r;
  return `<rect x="${x-3}" y="${y-1.6}" width="${i%3?6.4:9}" height="${i%3?3.5:6}" rx="${i%3?1:3}" fill="${['#d18a42','#578f49','#80ac51','#e7a24c','#719f43'][i%5]}" transform="rotate(${i*43} ${x} ${y})"/>`;
 })}${slice}`,'pancake');
}
const paths={
 0:'M20 3C3 0 1 44 14 46S38 2 20 3',1:'M8 14 19 3 16 45M6 45H27',2:'M4 14C8-3 31 0 28 14S7 35 4 45L29 43',
 3:'M5 9Q27-5 27 9Q28 16 15 22C36 20 29 48 11 45Q6 45 3 41',4:'M20 4 3 32 30 30M24 16 21 46',
 5:'M29 4 9 5 6 23Q16 16 25 22C36 34 14 56 3 41',6:'M27 5C12-2-7 41 13 45C31 49 36 15 16 21L7 26',
 7:'M4 5 30 4Q12 30 11 46',8:'M18 22C38 11 27-1 15 4S6 19 18 23C34 30 28 50 10 44S10 23 18 22',
 9:'M25 22C6 37-1 9 15 4S29 25 12 46','?':'M4 13C7 0 30-2 28 12S15 19 15 31M14 44h.1',
 '−':'M4 25 30 24','+':'M4 25 30 24M18 11 16 38','×':'M6 13 28 36M29 13 6 36','=':'M4 19 29 18M3 31 29 30'
};
export function math(expr){
 let x=3;
 const body=Array.from(expr).map((c,i)=>{
   if(c===' '){x+=15;return ''}
   const part=`<path d="${paths[c]}" transform="translate(${x} ${3+i%2}) rotate(${i%2?1:-1.2} 16 24)" stroke="${c==='?'?'#ffdb71':'#fffcec'}" stroke-width="${c==='?'?5.5:4.4}"/>`;x+=36;return part;
 }).join('');
 return `<div class="chalk-sum" aria-label="${expr}">${svg('0 0 '+x+' 56','<g fill="none">'+body+'</g>')}</div>`;
}
export const iconSet={money:coin(10),candy:sweet(),pie:pie([1],-1,true)};
export const star=svg('0 0 32 32','<path d="m16 2 4.4 9 9.6 1-7 7 1.8 10-8.8-4.8L7 29l1.6-10L2 12l9.5-1Z" stroke="currentColor" stroke-width="2.4" fill="currentColor"/>');
export const starLines=svg('0 0 102 78','<g fill="none" stroke="#ffdf82" stroke-width="3.5"><path d="m36 9 7 16 18 .8-14 12 5 19-17-10-15 9 4-17L10 26l18-2z"/><path d="M57 11 66 3m2 16 13-4M68 36l14 5"/></g>','chalk-star');
export const controls={
 undo:'M9 6 3 11l6 5M3 11h12a6 6 0 0 1 0 12h-4',
 clear:'M5 7h16M10 3h6M7 7l1 15h10l1-15M11 11v7m4-7v7',
 erase:'m3 14 11-11 8 8-11 11H9l-6-6zM9 9l8 7m-6 6h11',
 empty:'M3 4h19v16H3zM7 16h5',
 sound:'M3 10h5l6-6v17l-6-6H3ZM18 9q3 3 0 7m3-10q6 6 0 13',
 back:'M15 5 8 12l7 7M8 12h13',
 pen:'M4 21l2-6L18 3l4 4L10 19zM15 6l4 4'
};
export const lineIcon=id=>svg('-1 -1 28 28',`<path d="${controls[id]}" stroke="currentColor" fill="none" stroke-width="2"/>`);

