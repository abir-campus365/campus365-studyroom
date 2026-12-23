/* Bridge between the Flutter app and the 3D library in lib3d.js.
   Flutter to page: SR.open(options), SR.rebuild(options), SR.go(tool), SR.home(), SR.bubble(name, icon), SR.pause(bool), SR.close()
   Page to Flutter, as JSON on the "StudyRoom" channel: ready, opened, tool, arrived, person, error
   options: {room:{wall, materials:[{kind}]}, dark, level, people:[{name,color,style}], me:{name,color,style}, week:[{label,minutes}]} */
window.SR=(()=>{
const TOOLS=[{"key":"read","label":"Read","icon":"book","color":"#0a6cf0"},{"key":"practice","label":"Practice","icon":"edit","color":"#008f70"},{"key":"mock","label":"Mock test","icon":"clock","color":"#7c3aed"},{"key":"cards","label":"Flash cards","icon":"cards","color":"#d92f78"},{"key":"battle","label":"Battle","icon":"bolt","color":"#e5364a"},{"key":"forum","label":"Doubts","icon":"ask","color":"#b35c00"},{"key":"ai","label":"CampusMate","icon":"bot","color":"#00829b"},{"key":"stats","label":"Progress","icon":"chart","color":"#4a4fc4"},{"key":"group","label":"Group study","icon":"folk","color":"#c9471b"}];
const ICONS={
 "book": "<path d=\"M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14\"/>",
 "edit": "<path d=\"m4 20 1-5L16 4l4 4L9 19z\"/>",
 "clock": "<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l3 2M9 2h6\"/>",
 "cards": "<rect x=\"3\" y=\"7\" width=\"11\" height=\"14\" rx=\"2.500\"/><path d=\"M8 4l10-1.500a2 2 0 0 1 2.300 1.700L22 15\"/>",
 "bolt": "<path d=\"M13 3 5 14h6l-1 7 8-11h-6z\"/>",
 "ask": "<path d=\"M4 5h16v11h-8l-5 4v-4H4zM10 9a2 2 0 1 1 2 2.500\"/>",
 "bot": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"4\"/><path d=\"M12 8V4M9 13v1.500M15 13v1.500M2 13v3M22 13v3\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/>",
 "chart": "<path d=\"M5 20v-6M12 20V5M19 20v-9\"/>",
 "folk": "<circle cx=\"8\" cy=\"8\" r=\"3.500\"/><circle cx=\"17\" cy=\"9\" r=\"2.500\"/><path d=\"M2 20c0-4 3-6 6-6s6 2 6 6M16 14c3 0 6 1.500 6 5\"/>",
 "check": "<path d=\"m5 13 5 5 9-11\"/>",
 "fire": "<path d=\"M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2.500-5 .5 2 1.500 2.500 2 2.500C11 9 10.500 6 12 3z\"/>",
 "note": "<path d=\"M4 4h16v10l-6 6H4zM20 14h-6v6M8 9h8M8 13h3\"/>",
 "clap": "<path d=\"M12 3l2.400 5.600L20 9.300l-4.300 3.900L17 19l-5-3-5 3 1.300-5.800L4 9.300l5.600-.7z\"/>"
};
const send=(type,data={})=>window.StudyRoom?.postMessage(JSON.stringify({type,...data}));
const guard=f=>(...a)=>{try{return f(...a)}catch(e){send('error',{message:String(e&&e.message||e)})}};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[k]||ICONS.check)+'</svg>';
const person=p=>({n:p.name,c:p.color,h:p.style,id:p.id});
const convert=o=>({r:{w:o.room.wall,mats:o.room.materials.map(m=>({k:m.kind}))},dark:!!o.dark,level:o.level,people:o.people.map(person),me:person(o.me),week:()=>o.week.map(d=>({d:d.label,v:d.minutes})),onPerson:p=>send('person',{name:p.n,id:p.id})});
const stage=document.getElementById('stage');
for(const t of TOOLS){const b=document.createElement('button');b.className='p3';b.dataset.pin=t.key;b.style.setProperty('--c',t.color);b.setAttribute('aria-label',t.label);b.innerHTML=icon(t.icon);b.addEventListener('click',()=>send('tool',{tool:t.key}));stage.append(b)}
addEventListener('error',e=>send('error',{message:e.message}));
document.fonts?.load('700 20px "Baloo Da 2"').then(()=>L3.on&&L3.screen()).catch(()=>{});
setTimeout(()=>send('ready'));
return{open:guard(o=>{L3.open({el:stage,...convert(o)});send('opened')}),rebuild:guard(o=>L3.rebuild(convert(o))),go:guard(k=>L3.go(k,()=>send('arrived',{tool:k}))),home:guard(()=>L3.home()),bubble:guard((n,i)=>L3.bubble(n,icon(i))),pause:guard(b=>L3.pause(b)),close:guard(()=>L3.close())}})();
