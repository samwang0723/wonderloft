const outline={
 sparkle:'<path class="big" d="M10 3.6C9 10 8 11 2.2 12.5 8 14 9 15 10 21.4c1-6.4 2-7.4 7.8-8.9C12 11 11 10 10 3.6Z"/><path d="M18.5 2v5M16 4.5h5M19.5 17v4m-2-2h4"/>',
 muted:'<path d="M11.6 4.7 6 9H3v6h3l5.6 4.3zM16.2 10l5 5m0-5-5 5"/>',
 sound:'<path d="M11.6 4.7 6 9H3v6h3l5.6 4.3zM15.8 8.7a5 5 0 0 1 0 6.6M18.6 5.7a9 9 0 0 1 0 12.6"/>',
 expand:'<path d="M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4m0 6v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4"/>',
 shrink:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',up:'<path d="m6 15 6-6 6 6"/>',
 help:'<path stroke-width="2.8" d="M7.6 8a4.5 4.5 0 0 1 4.5-4.1c3 0 4.7 1.7 4.7 4.1 0 4-4.8 3.7-4.8 7"/><circle fill="currentColor" stroke="none" cx="12" cy="19.6" r="1.65"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 reset:'<path d="M3.5 4.5V10H9M4 9a8.3 8.3 0 1 1 .6 7"/>',
 rotate:'<path d="M6 6c-3 1-5 3-5 6 0 4 5 6 11 6s11-2 11-6c0-3-4-6-10-6H9m3-3L9 6l3 3"/>'
};
const sun='<g fill="none" stroke="#ffad12" stroke-width="3.8" stroke-linecap="round"><path d="M24 3v4m0 34v4M3 24h4m34 0h4M9 9l3 3m24 24 3 3M9 39l3-3M36 12l3-3"/></g><circle cx="24" cy="24" r="13.5" fill="url(#sun)"/><path d="M16 20q2-5 7-5" fill="none" stroke-linecap="round" stroke="#fff8b0" stroke-width="3"/>';
const cloud='<path d="M13 36C.5 36 0 19 12.5 18.5Q15 7 25 8C34 8 37 15 37 19Q46 19.5 46 28Q46 36.5 37 36.5Z" fill="url(#cloud)" stroke="#80b4e2" stroke-width="1.5"/><path d="M18 18q3-7 11-5" stroke="white" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
const wp={
 Day:sun,Sunset:'<path d="M4 27h40M10 34h28m-21 6h14" stroke="#e7785a" stroke-width="3.8" stroke-linecap="round"/><g transform="translate(1 2) scale(.96)"><path d="M10 23a14 14 0 0 1 28 0Z" fill="url(#sun)"/><path d="M24 1v4M5 12l4 3m30 0 4-3M13 5l2 3m18 0 2-3" stroke="#ff9854" stroke-width="3.6" stroke-linecap="round"/></g>',
 Night:'<path d="M25 4.5a19.6 19.6 0 1 0 18 25C24 36 14 16 25 4.5Z" fill="url(#moon)"/><path d="m34 4 2.8 6.8L44 13l-7.2 2.2L34 22l-2.5-6.8L25 13l6.5-2.2ZM43 20l1.2 3 3 1-3 1-1.2 3-1.2-3-3-1 3-1Z" fill="#ffc038"/>',
 Clear:'<g transform="translate(0 -1) scale(.72)">'+sun+'</g><g transform="translate(7 11) scale(.87)">'+cloud+'</g>',
 Cloudy:'<g transform="translate(0 -5) scale(.85)">'+cloud+'</g><g transform="translate(6 10) scale(.9)">'+cloud+'</g>',
 Rain:'<g transform="translate(0 -4)">'+cloud+'</g><path d="M15 36l-2 5m12-5-3 8m12-8-2 5" stroke="#2d93ed" stroke-linecap="round" stroke-width="4"/>',
 Snow:'<g fill="none" stroke="#46b7ee" stroke-linecap="round" stroke-width="3.6">'+[0,60,120].map(i=>'<path transform="rotate('+i+' 24 24)" d="M24 3v42M18 8l6 5 6-5M18 40l6-5 6 5"/>').join('')+'</g>'
};
let serial=0;
export function icon(name){
 if(outline[name])return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.25">'+outline[name]+'</svg>';
 const id='i'+(++serial);
 return ('<svg aria-hidden="true" viewBox="0 0 48 48"><defs><linearGradient id="sun" x2=".2" y2="1"><stop stop-color="#ffe852"/><stop offset="1" stop-color="#ff9b0d"/></linearGradient><linearGradient id="moon" x2=".7" y2="1"><stop stop-color="#a490fd"/><stop offset="1" stop-color="#6067cb"/></linearGradient><linearGradient id="cloud" x2=".2" y2="1"><stop stop-color="#f2fdff"/><stop offset="1" stop-color="#89c6fc"/></linearGradient></defs>'+wp[name]+'</svg>').replace(/id="/g,'id="'+id).replace(/url\(#/g,'url(#'+id);
}
