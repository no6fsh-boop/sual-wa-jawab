/* سؤال وجواب — الرسومات: أيقونات الفئات، شعارات الفرق، وصور الأسئلة */
/* team logos */
const TEAM_ICONS={
 crown:'<path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 star:'<path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/>',
 rocket:'<path d="M12 2c4 2 6 6 6 10l-2 3H8l-2-3c0-4 2-8 6-10zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 17h8l-1 4-3-2-3 2z"/>',
 heart:'<path d="M12 21 3.5 12.5A5 5 0 0 1 12 5.6a5 5 0 0 1 8.5 6.9z"/>',
 fire:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
 moon:'<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>',
 diamond:'<path d="M6 3h12l4 6-10 12L2 9z"/>'
};
/* category illustrations [background, svg body in 100x100] */
const ART={
'معلومات عامة':['#fff2c9','<circle cx="50" cy="42" r="22" fill="#ffc63d"/><rect x="40" y="62" width="20" height="14" rx="4" fill="#22285a"/><path d="M50 30v14l8 6" stroke="#22285a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 30l-8-4M80 30l8-4M50 12V4M24 52h-10M76 52h10" stroke="#ff6b35" stroke-width="4" stroke-linecap="round"/>'],
'جغرافيا وعواصم':['#dbeaff','<circle cx="50" cy="50" r="30" fill="#3d8bff"/><path d="M30 38c8-2 10 4 16 2s6-10 12-8 4 10 10 12M28 60c6-4 12 0 16 4s10 2 14-2 8-2 12 2" stroke="#3cc46b" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="50" cy="50" r="30" fill="none" stroke="#22285a" stroke-width="3"/>'],
'أعلام':['#ffe3d3','<rect x="22" y="14" width="5" height="72" rx="2" fill="#22285a"/><path d="M27 18h48l-8 14 8 14H27z" fill="#3cc46b"/><circle cx="48" cy="32" r="6" fill="#fff"/>'],
'ثقافة إسلامية':['#dff6e7','<path d="M28 78V52a22 22 0 0 1 44 0v26z" fill="#3cc46b"/><rect x="20" y="76" width="60" height="8" rx="3" fill="#22285a"/><path d="M50 18a8 8 0 1 0 6 13 6 6 0 1 1-6-13z" fill="#ffc63d"/><rect x="48" y="30" width="4" height="8" fill="#ffc63d"/><path d="M44 78V64a6 6 0 0 1 12 0v14z" fill="#fff"/>'],
'تاريخ':['#f3e6d2','<path d="M20 78h60M26 78V40M40 78V40M60 78V40M74 78V40M18 40h64L50 18z" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linejoin="round"/>'],
'السعودية':['#dff6e7','<rect x="47" y="40" width="6" height="42" rx="3" fill="#8a5a2b"/><path d="M50 40c-10-12-26-12-32-6 10-2 20 0 32 6zm0 0c10-12 26-12 32-6-10-2-20 0-32 6zm0 0c-6-14-2-26 4-30-2 8-2 18-4 30zm0 0c-14-6-28 0-30 8 8-6 18-8 30-8zm0 0c14-6 28 0 30 8-8-6-18-8-30-8z" fill="#3cc46b"/><rect x="14" y="80" width="72" height="6" rx="3" fill="#e5c58f"/>'],
'الخليج':['#dbeaff','<path d="M48 18v44H24z" fill="#fff" stroke="#22285a" stroke-width="3"/><path d="M52 26v36h20z" fill="#ffc63d" stroke="#22285a" stroke-width="3"/><path d="M18 66h64l-8 12H26z" fill="#8a5a2b"/><path d="M10 84q10-6 20 0t20 0 20 0 20 0" stroke="#3d8bff" stroke-width="4" fill="none"/>'],
'علوم':['#dff6f4','<path d="M40 16h20M44 16v20L26 72a6 6 0 0 0 6 8h36a6 6 0 0 0 6-8L56 36V16" stroke="#22285a" stroke-width="4" fill="none"/><path d="M32 62h36l6 12a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4z" fill="#16b3a6"/><circle cx="46" cy="54" r="4" fill="#16b3a6"/><circle cx="56" cy="46" r="3" fill="#16b3a6"/>'],
'جسم الإنسان':['#ffe0ea','<path d="M50 80 22 52a16 16 0 0 1 28-22 16 16 0 0 1 28 22z" fill="#ff5d8f"/><path d="M24 50h14l6-10 8 20 6-10h18" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>'],
'رياضة':['#fff2c9','<path d="M32 18h36v18a18 18 0 0 1-36 0z" fill="#ffc63d"/><path d="M32 24H20a10 10 0 0 0 12 14M68 24h12a10 10 0 0 1-12 14" stroke="#ffc63d" stroke-width="5" fill="none"/><rect x="45" y="52" width="10" height="14" fill="#d9a21b"/><rect x="32" y="66" width="36" height="12" rx="4" fill="#22285a"/>'],
'كرتون زمان':['#ffe3d3','<rect x="18" y="28" width="64" height="46" rx="8" fill="#ff6b35"/><rect x="25" y="34" width="50" height="34" rx="4" fill="#bdf0ff"/><circle cx="42" cy="50" r="6" fill="#22285a"/><circle cx="58" cy="50" r="6" fill="#22285a"/><path d="M42 60q8 6 16 0" stroke="#22285a" stroke-width="3" fill="none"/><path d="M38 28 30 16M62 28l8-12" stroke="#22285a" stroke-width="3"/><rect x="34" y="74" width="32" height="6" rx="3" fill="#d94e1c"/>'],
'شخصيات كرتون':['#e6e1ff','<circle cx="28" cy="30" r="14" fill="#22285a"/><circle cx="72" cy="30" r="14" fill="#22285a"/><circle cx="50" cy="56" r="26" fill="#22285a"/><ellipse cx="50" cy="62" rx="18" ry="16" fill="#ffd9b8"/><circle cx="43" cy="56" r="4" fill="#22285a"/><circle cx="57" cy="56" r="4" fill="#22285a"/><ellipse cx="50" cy="66" rx="5" ry="3" fill="#ff5d8f"/>'],
'أمثال':['#ffe0ea','<path d="M18 26h52a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H40l-14 12v-12h-8a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" fill="#ff5d8f"/><circle cx="32" cy="46" r="5" fill="#fff"/><circle cx="46" cy="46" r="5" fill="#fff"/><circle cx="60" cy="46" r="5" fill="#fff"/><circle cx="78" cy="22" r="10" fill="#ffc63d"/>'],
'لغة عربية':['#e6e1ff','<rect x="20" y="22" width="60" height="56" rx="10" fill="#7b61ff"/><text x="50" y="68" font-size="46" font-weight="800" text-anchor="middle" fill="#fff" font-family="Baloo Bhaijaan 2,Tahoma">ض</text>'],
'حيوانات':['#ffeccf','<ellipse cx="50" cy="56" rx="24" ry="22" fill="#ffc63d"/><circle cx="32" cy="32" r="10" fill="#ffc63d"/><circle cx="68" cy="32" r="10" fill="#ffc63d"/><circle cx="42" cy="52" r="4" fill="#22285a"/><circle cx="58" cy="52" r="4" fill="#22285a"/><ellipse cx="50" cy="64" rx="6" ry="4" fill="#22285a"/>'],
'أكل وطبخ':['#ffe3d3','<path d="M14 54h72a36 22 0 0 1-72 0z" fill="#ff6b35"/><ellipse cx="50" cy="52" rx="34" ry="8" fill="#ffe9b0"/><circle cx="40" cy="46" r="6" fill="#8a5a2b"/><circle cx="56" cy="44" r="7" fill="#8a5a2b"/><path d="M38 30q4-8 0-14M50 30q4-8 0-14M62 30q4-8 0-14" stroke="#c9b9a6" stroke-width="3" fill="none"/>'],
'عملات':['#fff2c9','<ellipse cx="50" cy="70" rx="26" ry="9" fill="#d9a21b"/><rect x="24" y="52" width="52" height="18" fill="#d9a21b"/><ellipse cx="50" cy="52" rx="26" ry="9" fill="#ffc63d"/><ellipse cx="44" cy="38" rx="22" ry="8" fill="#d9a21b"/><rect x="22" y="26" width="44" height="12" fill="#d9a21b"/><ellipse cx="44" cy="26" rx="22" ry="8" fill="#ffc63d"/>'],
'معالم':['#dbeaff','<path d="M38 84 46 46l2-20 2-12 2 12 2 20 8 38h-8q-4-14-8 0z" fill="#22285a"/><rect x="40" y="44" width="20" height="4" fill="#22285a"/><rect x="36" y="62" width="28" height="4" fill="#22285a"/><circle cx="76" cy="24" r="8" fill="#ffc63d"/>'],
'أرقام وحسابات':['#dff6f4','<rect x="24" y="14" width="52" height="72" rx="10" fill="#22285a"/><rect x="30" y="20" width="40" height="16" rx="4" fill="#bdf0ff"/><g fill="#16b3a6"><rect x="30" y="42" width="10" height="10" rx="3"/><rect x="45" y="42" width="10" height="10" rx="3"/><rect x="60" y="42" width="10" height="10" rx="3"/><rect x="30" y="56" width="10" height="10" rx="3"/><rect x="45" y="56" width="10" height="10" rx="3"/><rect x="30" y="70" width="10" height="10" rx="3"/><rect x="45" y="70" width="10" height="10" rx="3"/></g><rect x="60" y="56" width="10" height="24" rx="3" fill="#ff6b35"/>'],
'ألغاز':['#fff2c9','<path d="M24 24h22v8a6 6 0 1 0 8 0v-8h22v22h-8a6 6 0 1 0 0 8h8v22H54v-8a6 6 0 1 0-8 0v8H24V54h8a6 6 0 1 0 0-8h-8z" fill="#ff6b35"/>'],
'قصص الأنبياء':['#f3e6d2','<path d="M14 30q18-8 36 0v50q-18-8-36 0z" fill="#fff" stroke="#8a5a2b" stroke-width="3"/><path d="M86 30q-18-8-36 0v50q18-8 36 0z" fill="#fff" stroke="#8a5a2b" stroke-width="3"/><path d="M22 42h20M22 52h20M22 62h16M58 42h20M58 52h20M62 62h16" stroke="#c9a26b" stroke-width="3"/>'],
'السيرة والصحابة':['#dff6e7','<path d="M14 34q18-8 36 0v46q-18-8-36 0z" fill="#3cc46b"/><path d="M86 34q-18-8-36 0v46q18-8 36 0z" fill="#2ea85a"/><path d="M50 12a8 8 0 1 0 6 13 6 6 0 1 1-6-13z" fill="#ffc63d"/>'],
'كرة قدم عالمية':['#dbeaff','<circle cx="50" cy="48" r="28" fill="#fff" stroke="#22285a" stroke-width="3"/><path d="M50 34l12 8-4 14H42l-4-14z" fill="#22285a"/><path d="M50 34V20M62 42l13-4M58 56l8 12M42 56l-8 12M38 42l-13-4" stroke="#22285a" stroke-width="3"/><rect x="18" y="80" width="64" height="6" rx="3" fill="#3d8bff"/>'],
'الكرة السعودية':['#dff6e7','<circle cx="50" cy="48" r="28" fill="#fff" stroke="#22285a" stroke-width="3"/><path d="M50 34l12 8-4 14H42l-4-14z" fill="#22285a"/><path d="M50 34V20M62 42l13-4M58 56l8 12M42 56l-8 12M38 42l-13-4" stroke="#22285a" stroke-width="3"/><rect x="18" y="80" width="64" height="6" rx="3" fill="#3cc46b"/>'],
'أنمي':['#e6e1ff','<circle cx="50" cy="50" r="30" fill="#ffd9b8"/><path d="M20 46c0-20 14-30 30-30s30 10 30 30l-8-10-6 8-6-12-6 10-6-12-6 10-6-8z" fill="#22285a"/><ellipse cx="40" cy="54" rx="6" ry="9" fill="#7b61ff"/><ellipse cx="60" cy="54" rx="6" ry="9" fill="#7b61ff"/><circle cx="42" cy="51" r="2.5" fill="#fff"/><circle cx="62" cy="51" r="2.5" fill="#fff"/><path d="M45 68q5 4 10 0" stroke="#22285a" stroke-width="3" fill="none"/>'],
'أفلام ومسلسلات أجنبية':['#ffe0ea','<rect x="18" y="40" width="64" height="40" rx="6" fill="#22285a"/><path d="M18 30l60-12 3 14-60 12z" fill="#22285a"/><path d="M28 28l8 12M44 25l8 12M60 22l8 12" stroke="#fff" stroke-width="5"/><circle cx="50" cy="60" r="10" fill="#ff5d8f"/>'],
'ألعاب فيديو':['#e6e1ff','<path d="M26 34h48a14 14 0 0 1 14 16l-3 18a8 8 0 0 1-14 3l-6-9H35l-6 9a8 8 0 0 1-14-3l-3-18a14 14 0 0 1 14-16z" fill="#7b61ff"/><path d="M30 46v12M24 52h12" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="48" r="4" fill="#ffc63d"/><circle cx="74" cy="56" r="4" fill="#ff5d8f"/>'],
'تكنولوجيا وتطبيقات':['#dff6f4','<rect x="30" y="12" width="40" height="76" rx="10" fill="#22285a"/><rect x="35" y="20" width="30" height="56" rx="4" fill="#16b3a6"/><g fill="#fff"><rect x="39" y="26" width="9" height="9" rx="2"/><rect x="52" y="26" width="9" height="9" rx="2"/><rect x="39" y="40" width="9" height="9" rx="2"/><rect x="52" y="40" width="9" height="9" rx="2"/></g><circle cx="50" cy="82" r="3" fill="#fff"/>'],
'سيارات':['#ffe3d3','<path d="M16 62l6-16a8 8 0 0 1 8-6h40a8 8 0 0 1 8 6l6 16v12H16z" fill="#ff6b35"/><path d="M30 44h40l4 12H26z" fill="#bdf0ff"/><circle cx="30" cy="74" r="9" fill="#22285a"/><circle cx="70" cy="74" r="9" fill="#22285a"/>'],
'سياحة وطيران':['#dbeaff','<path d="M48 14c4 0 6 4 6 8v18l26 14v8l-26-8v16l8 6v6l-14-4-14 4v-6l8-6V54l-26 8v-8l26-14V22c0-4 2-8 6-8z" fill="#3d8bff"/>'],
'ألوان الأعلام':['#fff2c9','<path d="M50 14a36 36 0 1 0 0 72c6 0 8-4 6-8s0-10 8-10h8a14 14 0 0 0 14-14c0-22-16-40-36-40z" fill="#fff" stroke="#22285a" stroke-width="3"/><circle cx="32" cy="44" r="7" fill="#ff5d8f"/><circle cx="44" cy="28" r="7" fill="#ffc63d"/><circle cx="62" cy="28" r="7" fill="#3cc46b"/><circle cx="72" cy="44" r="7" fill="#3d8bff"/><circle cx="32" cy="62" r="7" fill="#7b61ff"/>'],
'مين الأكبر؟':['#dff6f4','<rect x="18" y="60" width="16" height="22" rx="4" fill="#ffc63d"/><rect x="42" y="42" width="16" height="40" rx="4" fill="#ff6b35"/><rect x="66" y="20" width="16" height="62" rx="4" fill="#16b3a6"/><path d="M14 84h72" stroke="#22285a" stroke-width="4"/>'],
'فن عربي وخليجي':['#ffe0ea','<rect x="38" y="14" width="24" height="40" rx="12" fill="#22285a"/><path d="M28 44a22 22 0 0 0 44 0" stroke="#ff5d8f" stroke-width="5" fill="none"/><path d="M50 66v14M38 82h24" stroke="#ff5d8f" stroke-width="5" stroke-linecap="round"/><path d="M78 20l4-6M82 30h7M20 20l-4-6M18 30h-7" stroke="#ffc63d" stroke-width="4" stroke-linecap="round"/>'],
'رمضان والعيد':['#e6e1ff','<path d="M50 10v8M38 24h24l4 8H34z" fill="#ffc63d" stroke="#ffc63d" stroke-width="4"/><path d="M34 32h32l-4 40H38z" fill="#7b61ff"/><path d="M40 40h20l-2 26H42z" fill="#ffc63d"/><path d="M36 72h28l-4 8H40z" fill="#ffc63d"/><path d="M78 20a8 8 0 1 0 6 13 6 6 0 1 1-6-13z" fill="#ffc63d"/>'],
'أكلات شعبية خليجية':['#ffeccf','<ellipse cx="50" cy="66" rx="36" ry="12" fill="#fff" stroke="#22285a" stroke-width="3"/><g fill="#8a5a2b"><ellipse cx="38" cy="58" rx="8" ry="5"/><ellipse cx="52" cy="54" rx="8" ry="5"/><ellipse cx="64" cy="60" rx="8" ry="5"/><ellipse cx="46" cy="64" rx="8" ry="5"/><ellipse cx="58" cy="66" rx="7" ry="4.5"/></g><path d="M30 34q20-14 40 0" stroke="#3cc46b" stroke-width="5" fill="none"/>'],
'اللهجات':['#dff6f4','<path d="M12 22h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H30l-10 8v-8h-8a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="#16b3a6"/><path d="M88 46H50a6 6 0 0 0-6 6v16a6 6 0 0 0 6 6h18l10 8v-8h10a6 6 0 0 0 6-6V52a6 6 0 0 0-6-6z" fill="#ff6b35"/><path d="M20 34h24M20 42h16M54 58h26M54 66h18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'],
'التراث الخليجي':['#f3e6d2','<path d="M60 30c10 0 14 6 18 0l-4 10c-4 4-10 4-14 4" fill="none" stroke="#c99a3d" stroke-width="4"/><path d="M34 30h26l4 50H30z" fill="#c99a3d"/><ellipse cx="47" cy="30" rx="13" ry="5" fill="#e5c58f"/><path d="M47 16l6 9H41z" fill="#c99a3d"/><path d="M34 52h30" stroke="#8a5a2b" stroke-width="3"/><rect x="26" y="80" width="42" height="6" rx="3" fill="#8a5a2b"/>'],
'الطب البسيط':['#ffe0ea','<rect x="18" y="30" width="64" height="48" rx="10" fill="#fff" stroke="#22285a" stroke-width="3"/><path d="M38 30v-8h24v8" stroke="#22285a" stroke-width="4" fill="none"/><path d="M44 42h12v10h10v12H56v10H44V64H34V52h10z" fill="#ff4b4b"/>']
};
function art(name,size){const a=ART[name]||ART['ألغاز'];return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="${a[0]}"/>${a[1]}</svg>`}

/* ---------- drawn pictures ---------- */
let mid=0;
const fl=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" class="flag" role="img" aria-label="علم"><rect width="${w}" height="${h}" fill="#fff"/>${b}<rect width="${w}" height="${h}" fill="none" stroke="rgba(0,0,0,.15)"/></svg>`;
const hs=(w,h,c)=>c.map((x,i)=>`<rect y="${i*h/c.length}" width="${w}" height="${h/c.length+.5}" fill="${x}"/>`).join('');
const vs=(w,h,c)=>c.map((x,i)=>`<rect x="${i*w/c.length}" width="${w/c.length+.5}" height="${h}" fill="${x}"/>`).join('');
const star=(cx,cy,R,n,f,rot=-90,k=.4)=>{let p=[];for(let i=0;i<n*2;i++){const r=i%2?R*k:R,a=(rot+i*180/n)*Math.PI/180;p.push((cx+r*Math.cos(a)).toFixed(2)+','+(cy+r*Math.sin(a)).toFixed(2))}return `<polygon fill="${f}" points="${p.join(' ')}"/>`};
const cres=(cx,cy,R,dx,r2,f)=>{const id='m'+(mid++);return `<mask id="${id}"><rect x="${cx-R-1}" y="${cy-R-1}" width="${2*R+2}" height="${2*R+2}" fill="#fff"/><circle cx="${cx+dx}" cy="${cy}" r="${r2}" fill="#000"/></mask><circle cx="${cx}" cy="${cy}" r="${R}" fill="${f}" mask="url(#${id})"/>`};
const teeth=(h,x1,x2,n)=>{let p=`0,0 ${x1},0`;const s=h/n;for(let i=0;i<n;i++)p+=` ${x2},${(i+.5)*s} ${x1},${(i+1)*s}`;return `<polygon fill="#fff" points="${p} 0,${h}"/>`};
const tri=(x,f)=>`<polygon points="0,0 ${x},30 0,60" fill="${f}"/>`;
const sc=b=>`<svg viewBox="0 0 200 160" class="scene" role="img" aria-label="معلم"><rect width="200" height="160" fill="#ffd7a0"/><rect width="200" height="80" fill="#ffb36b" opacity=".6"/><circle cx="160" cy="38" r="14" fill="#fff3d6"/><g fill="#2a0a14">${b}</g><rect y="150" width="200" height="10" fill="#c9a26b"/></svg>`;
const coin=t=>`<svg viewBox="0 0 160 160" class="coin" role="img" aria-label="رمز عملة"><circle cx="80" cy="80" r="74" fill="#e0b54a"/><circle cx="80" cy="80" r="62" fill="none" stroke="#a87c1c" stroke-width="4" stroke-dasharray="3 5"/><text x="80" y="82" text-anchor="middle" dominant-baseline="central" font-size="78" font-family="Arial,sans-serif" font-weight="700" fill="#5a3c00">${t}</text></svg>`;
const FQ='علم أي دولة هذا؟';
const IMG={
"أعلام":[
[1,FQ,"اليابان",["كوريا الجنوبية","بنغلاديش","الصين"],fl(150,100,`<circle cx="75" cy="50" r="30" fill="#bc002d"/>`)],
[1,FQ,"الكويت",["الإمارات","فلسطين","الأردن"],fl(120,60,hs(120,60,["#007a3d","#fff","#ce1126"])+`<polygon points="0,0 30,20 30,40 0,60" fill="#000"/>`)],
[1,FQ,"الإمارات",["الكويت","السودان","الأردن"],fl(120,60,hs(120,60,["#00732f","#fff","#000"])+`<rect width="30" height="60" fill="#ff0000"/>`)],
[1,FQ,"إيطاليا",["المكسيك","إيرلندا","فرنسا"],fl(150,100,vs(150,100,["#009246","#fff","#ce2b37"]))],
[1,FQ,"فرنسا",["روسيا","هولندا","إيطاليا"],fl(150,100,vs(150,100,["#0055a4","#fff","#ef4135"]))],
[1,FQ,"ألمانيا",["بلجيكا","إسبانيا","النمسا"],fl(150,90,hs(150,90,["#000","#dd0000","#ffce00"]))],
[1,FQ,"فلسطين",["الأردن","السودان","الكويت"],fl(120,60,hs(120,60,["#000","#fff","#007a3d"])+tri(40,"#ce1126"))],
[1,FQ,"تركيا",["تونس","الجزائر","ليبيا"],fl(150,100,`<rect width="150" height="100" fill="#e30a17"/>`+cres(55,50,25,6.5,20,"#fff")+star(83,50,12,5,"#fff",180))],
[2,FQ,"اليمن",["مصر","العراق","سوريا"],fl(150,100,hs(150,100,["#ce1126","#fff","#000"]))],
[2,FQ,"بنغلاديش",["اليابان","باكستان","السعودية"],fl(100,60,`<rect width="100" height="60" fill="#006a4e"/><circle cx="45" cy="30" r="20" fill="#f42a41"/>`)],
[2,FQ,"السودان",["فلسطين","الأردن","اليمن"],fl(120,60,hs(120,60,["#d21034","#fff","#000"])+tri(40,"#007229"))],
[2,FQ,"بلجيكا",["ألمانيا","رومانيا","إسبانيا"],fl(150,130,vs(150,130,["#000","#fdda24","#ef3340"]))],
[2,FQ,"روسيا",["هولندا","فرنسا","صربيا"],fl(150,100,hs(150,100,["#fff","#0039a6","#d52b1e"]))],
[2,FQ,"أوكرانيا",["السويد","كولومبيا","رومانيا"],fl(150,100,hs(150,100,["#0057b7","#ffd700"]))],
[2,FQ,"إيرلندا",["إيطاليا","ساحل العاج","الهند"],fl(150,75,vs(150,75,["#169b62","#fff","#ff883e"]))],
[2,FQ,"الأردن",["فلسطين","السودان","الكويت"],fl(120,60,hs(120,60,["#000","#fff","#007a3d"])+tri(60,"#ce1126")+star(20,30,6,7,"#fff",-90,.45))],
[3,FQ+" (انتبهوا للون)","البحرين",["قطر","سنغافورة","إندونيسيا"],fl(100,60,`<rect width="100" height="60" fill="#ce1126"/>`+teeth(60,25,40,5))],
[3,FQ+" (انتبهوا للون)","قطر",["البحرين","لاتفيا","تونس"],fl(112,44,`<rect width="112" height="44" fill="#8a1538"/>`+teeth(44,28,40,9))],
[3,FQ,"هولندا",["روسيا","فرنسا","كرواتيا"],fl(150,100,hs(150,100,["#ae1c28","#fff","#21468b"]))],
[3,FQ,"النمسا",["لاتفيا","بولندا","كندا"],fl(150,100,hs(150,100,["#ed2939","#fff","#ed2939"]))],
[3,FQ,"بولندا",["إندونيسيا","موناكو","اليابان"],fl(160,100,hs(160,100,["#fff","#dc143c"]))],
[3,FQ,"ليبيا",["الجزائر","تونس","تركيا"],fl(120,60,`<rect width="120" height="15" fill="#e70013"/><rect y="15" width="120" height="30" fill="#000"/><rect y="45" width="120" height="15" fill="#239e46"/>`+cres(58,30,10,3,8,"#fff")+star(67,30,4.5,5,"#fff",180))],
[3,FQ,"الجزائر",["باكستان","تونس","ليبيا"],fl(150,100,`<rect width="75" height="100" fill="#006233"/>`+cres(78,50,25,7,20,"#d21034")+star(88,50,11,5,"#d21034",180))],
[3,FQ,"تونس",["تركيا","الجزائر","ليبيا"],fl(150,100,`<rect width="150" height="100" fill="#e70013"/><circle cx="75" cy="50" r="25" fill="#fff"/>`+cres(73,50,19,5,15,"#e70013")+star(80,50,9,5,"#e70013",180))]],
"معالم":[
[1,"ما اسم هذا المعلم، وفي أي دولة؟","أهرامات الجيزة في مصر",["أهرامات المكسيك","البتراء في الأردن","مدائن صالح في السعودية"],sc(`<polygon points="15,150 70,62 125,150"/><polygon points="95,150 140,80 185,150" opacity=".85"/><polygon points="140,150 165,112 190,150" opacity=".7"/>`)],
[1,"ما اسم هذا المعلم، وفي أي مدينة؟","برج إيفل في باريس",["برج طوكيو في اليابان","ساعة بيغ بن في لندن","برج سي إن في كندا"],sc(`<path d="M62 150 L91 72 L96 32 L100 8 L104 32 L109 72 L138 150 L124 150 Q100 104 76 150 Z"/><rect x="82" y="68" width="36" height="6"/><rect x="72" y="106" width="56" height="6"/>`)],
[2,"ما اسم هذا البرج، وفي أي مدينة؟","برج خليفة في دبي",["برج المملكة في الرياض","برج الفيصلية في الرياض","برج إيفل في باريس"],sc(`<rect x="80" y="112" width="40" height="38"/><rect x="84" y="82" width="32" height="32"/><rect x="88" y="58" width="24" height="26"/><rect x="92" y="38" width="16" height="22"/><rect x="96" y="22" width="8" height="18"/><rect x="99" y="4" width="2" height="20"/>`)],
[2,"ما اسم هذا المعلم، وفي أي دولة؟","أبراج الكويت",["برج المملكة في الرياض","برج العرب في دبي","برج سي إن في كندا"],sc(`<rect x="77" y="10" width="6" height="140"/><circle cx="80" cy="62" r="17"/><circle cx="80" cy="32" r="9"/><rect x="117" y="40" width="6" height="110"/><circle cx="120" cy="80" r="13"/><rect x="142" y="58" width="3" height="92"/>`)],
[3,"ما اسم هذا المعلم، وفي أي دولة؟","تاج محل في الهند",["المسجد الأزرق في تركيا","قصر الحمراء في إسبانيا","المسجد الأموي في سوريا"],sc(`<rect x="40" y="128" width="120" height="22"/><rect x="68" y="88" width="64" height="40"/><path d="M74 90 Q74 46 100 40 Q126 46 126 90 Z"/><rect x="99" y="26" width="2" height="16"/><rect x="34" y="62" width="6" height="88"/><circle cx="37" cy="61" r="5"/><rect x="160" y="62" width="6" height="88"/><circle cx="163" cy="61" r="5"/><path d="M90 128 L90 108 Q100 96 110 108 L110 128 Z" fill="#ffd7a0"/>`)],
[3,"ما اسم هذا المعلم، وفي أي دولة؟","برج بيزا المائل في إيطاليا",["ساعة بيغ بن في لندن","برج إيفل في باريس","برج طوكيو في اليابان"],sc(`<g transform="rotate(6 100 150)"><rect x="84" y="36" width="32" height="114"/><rect x="88" y="22" width="24" height="16"/><g fill="#ffd7a0">${[50,66,82,98,114,130].map(y=>`<rect x="86" y="${y}" width="28" height="2"/>`).join('')}</g></g>`)]],
"عملات":[
[1,"رمز أي عملة هذا؟","اليورو",["الدولار","الجنيه الإسترليني","الين الياباني"],coin("€")],
[1,"رمز أي عملة هذا؟","الجنيه الإسترليني",["اليورو","الليرة التركية","الدولار"],coin("£")],
[2,"رمز أي عملة هذا؟","الين الياباني",["الوون الكوري","الروبية الهندية","الفرنك السويسري"],coin("¥")],
[2,"رمز أي عملة هذا؟","الروبية الهندية",["الروبل الروسي","الريال","الوون الكوري"],coin("₹")],
[3,"رمز أي عملة هذا؟","الليرة التركية",["الروبية الهندية","اليورو","الجنيه الإسترليني"],coin("₺")],
[3,"رمز أي عملة هذا؟","الوون الكوري",["الين الياباني","الروبل الروسي","الدولار"],coin("₩")]]
};
