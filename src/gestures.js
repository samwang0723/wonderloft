// Each small action glyph is drawn at a 48px design size.
const face=(mouth,eyes,extra='')=>`<circle cx="24" cy="24" r="19" fill="#ffbc38" stroke="#ee9220" stroke-width="1.4"/><circle cx="24" cy="22.5" r="17.8" fill="#ffda55"/><path d="M12 16q2.5-5 8-6" fill="none" stroke="#fff288" stroke-width="3.5"/><g fill="#543626" stroke="#543626" stroke-width="3.25">${eyes}${mouth}</g>${extra}`;
const body=(limbs,head,xtra='')=>`<g stroke="#345999" stroke-width="5.4" fill="none">${limbs}</g><circle ${head} r="6" fill="#ffad4b" stroke="#dc7833" stroke-width="1.1"/>${xtra}`;
const pict={
 boy:'<path d="M8 43v-3c0-15 32-15 32 0v3" fill="#397ae0"/><circle cx="24" cy="20" r="15" fill="#ffbd79"/><path fill="#493631" d="M8 23Q3 5 22 4Q43 2 40 24l-8-12-5 5-3-4-9 5-1-4Z"/><path d="M18 21v1m12-1v1m-9 5q3 3 6 0" fill="none" stroke="#5d382c" stroke-width="2.7"/>',
 room:'<path d="M7 21 24 6l17 15v19H7Z" stroke="#d88831" fill="#ffcc64" stroke-width="2"/><path d="M18 41V26h12v15" fill="#fff"/><path d="M4 23 24 6l20 17" stroke-width="6" stroke="#ee663b" fill="none"/>',
 idle:body('<path d="m12 28 4-10h16l4 10M24 18v10l-6 13m6-13 6 13"/>','cx="24" cy="8"','<path d="M18 17h12l-1 11H19Z" fill="#448dee"/>'),
 wave:'<g transform="rotate(-27 24 24)" fill="#ffd064" stroke="#d68122" stroke-width="1.9"><path d="M10 27v-9c0-4 6-4 6 0V9c0-4.5 6-4.5 6 0V6c0-4.5 6-4.5 6 0v5c0-4 6-4 6 0v15l2-4c4-7 10-3 7 2l-5 11c-7 17-28 10-28-8Z"/><path d="M16 18v5M22 8v13m6-11v11m6 4q-7 1-7 8" fill="none"/></g><path d="M2 24q-1 8 5 12m22-33q9 1 12 9" stroke="#3a88d7" stroke-width="3" fill="none"/>',
 jump:body('<path d="m7 6 10 13h14L41 6M24 19v9L12 39m12-11 12 11"/>','cx="24" cy="8"','<path d="M17 17h14l-2 11H19Z" fill="#16ab97"/><path d="M8 43h32" stroke="#92c9e3" stroke-width="3"/>'),
 run:body('<path d="m9 21 9-7 10 4-7 10-5 7H6m14-7 11 3 5 10m-8-23 6 6 9-5"/>','cx="32" cy="8"','<path d="m22 13 10 4-7 13-9-4Z" fill="#f76a4d"/><path d="M2 27h8M5 9h8" fill="none" stroke="#54b3ed" stroke-width="3"/>'),
 think:'<g fill="#ffe279" stroke="#ef9b21" stroke-width="2.25"><path d="M18 34C18 28 10 26 10 17a14 14 0 0 1 28 0c0 9-8 11-8 17Z"/><path d="m19 17 5 5 5-5m-5 5v11M3 11l2 2m40-2-2 2M4 27l2-2m38 2-2-2" fill="none" stroke-width="3"/></g><path d="M18 34h12v5q-6 10-12 0Z" fill="#5274b3"/><path d="M19 37h10" stroke="#9ecdf8" stroke-width="2"/>',
 smile:face('<path d="M14 25h20q-1.5 11-10 11T14 25Z" stroke-width="1.4"/><path d="M20 33q4-3 8 0" stroke="#ff7e73"/>','<path d="M13 20q3-7 7 0m8 0q3-7 7 0" fill="none"/>'),
 sad:face('<path d="M18 33q6-6 12 0" fill="none"/>','<path d="M13 18q3 0 5-3m12 0q2 3 5 3m-18 5v1m14-1v1" fill="none"/>','<path d="M37 25q-9 11 0 12 8-1 0-12" stroke="#4b9adb" stroke-width="1.3" fill="#90d8ff"/>')
};
export const gestureIcon=name=>'<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+pict[name]+'</svg>';
