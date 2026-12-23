/* The 3D library. Plain three.js (UMD global THREE). Static furniture is merged into one mesh to stay fast on phones. */
window.L3=(()=>{
let T,ren,sc,cam,world,walls=[],folk=[],me,ring,bot,cards=[],pages=[],glow,opt,raf=0,paused=false,tex,W=1,H=1,t0=0;
const view={az:.42,el:.78,d:30,x:0,y:1.5,z:-.2},want={...view},pins=[],bubs=[];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* k, label height, where you stand, which way you face, camera focus */
const ST={
 read:{p:[3.9,2.5,-6],s:[2.7,-5.3],f:.9,c:[3,1,-5.2]},
 practice:{p:[-4.1,2.5,.2],s:[-4.1,-.42],f:0,y:.3,c:[-3.6,.8,.4]},
 mock:{p:[5.3,3.1,.4],s:[2.7,1.5],f:1.6,c:[3.8,1,.8]},
 cards:{p:[-3.7,2.5,5.5],s:[-2.3,5.5],f:-1.57,c:[-3.2,.8,5]},
 battle:{p:[1.4,2.9,4.1],s:[.2,4.1],f:1.57,y:.18,c:[1.3,.9,4]},
 forum:{p:[-5.7,3.7,2.9],s:[-4.4,2.9],f:-1.57,c:[-4.8,1.5,2.8]},
 ai:{p:[4.5,3.1,5.6],s:[3.1,6],f:1.4,c:[4,1.2,5.4]},
 stats:{p:[0,5.1,-6.8],s:[-.9,-5.6],f:3.14,c:[0,2.2,-6.4]},
 group:{p:[2.5,3,-3.2],s:[.75,-1.5],f:1.9,c:[2.4,.8,-2.6]}};
const lin=h=>new T.Color(h).convertSRGBToLinear();
const mix=(a,b,t)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));a=f(a);b=f(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const G={};const geo=(k,f)=>G[k]||(G[k]=(g=>g.index?g.toNonIndexed():g)(f()));
const BX=()=>geo('bx',()=>new T.BoxGeometry(1,1,1));
const CY=(a,b,h,s=20)=>geo('cy'+[a,b,h,s],()=>new T.CylinderGeometry(a,b,h,s));
const SP=(r,s=16)=>geo('sp'+[r,s],()=>new T.SphereGeometry(r,s,s*.7|0));
const TO=(r,q,a=6.2832)=>geo('to'+[r,q,a],()=>new T.TorusGeometry(r,q,8,28,a));
const CP=(r,l)=>geo('cp'+[r,l],()=>new T.CapsuleGeometry(r,l,6,18));
const RB=(w,h,d,r=.08,b=.03)=>geo('rb'+[w,h,d,r],()=>{const x=w/2-b,z=d/2-b,s=new T.Shape;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.quadraticCurveTo(x,-z,x,-z+r);s.lineTo(x,z-r);s.quadraticCurveTo(x,z,x-r,z);s.lineTo(-x+r,z);s.quadraticCurveTo(-x,z,-x,z-r);s.lineTo(-x,-z+r);s.quadraticCurveTo(-x,-z,-x+r,-z);const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:5});g.center();g.rotateX(-Math.PI/2);return g});
function Kit(){
 const P=[],N=[],C=[],m=new T.Matrix4,q=new T.Quaternion,e=new T.Euler,v=new T.Vector3,nm=new T.Matrix3;let base=new T.Matrix4;
 return{at(x=0,z=0,ry=0,y=0){base=new T.Matrix4().makeRotationY(ry).setPosition(x,y,z);return this},
 add(g,c,x,y,z,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){m.compose(v.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz)).premultiply(base);nm.getNormalMatrix(m);const p=g.attributes.position,n=g.attributes.normal,k=lin(c);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);C.push(k.r,k.g,k.b)}return this},
 box(c,x,y,z,w,h,d,ry=0,rx=0,rz=0){return this.add(BX(),c,x,y,z,ry,rx,rz,w,h,d)},
 mesh(kind,o){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const M=new T.Mesh(g,new(kind==='lit'?T.MeshBasicMaterial:T.MeshLambertMaterial)({vertexColors:true,...o}));M.castShadow=kind!=='lit'&&!o;M.receiveShadow=M.castShadow;return M}}}
/* ---- one student ---- */
function student(p,book){
 const k=Kit(),c=p.c,ink='#1c1f45',dk='#2b2f63';
 k.add(CP(.33,.42),c,0,.55,0);
 k.add(SP(.085,10),mix(c,'#ffffff',.25),-.33,.42,.16).add(SP(.085,10),mix(c,'#ffffff',.25),.33,.42,.16);
 let fz=.31;
 if(p.h===2){k.add(SP(.385,20),mix(c,'#171a3a',.35),0,.78,-.03).add(CP(.37,.1),mix(c,'#171a3a',.35),0,.52,-.03,0,0,0,1,.7,1).add(SP(.27,18),'#f7cfa8',0,.79,.135);fz=.385}
 k.add(SP(.045,8),ink,-.115,.82,fz).add(SP(.045,8),ink,.115,.82,fz).add(TO(.06,.014,3.1416),ink,0,.735,fz+.005,0,0,3.1416);
 k.add(SP(.04,8),'#ff8f9c',-.2,.74,fz-.045).add(SP(.04,8),'#ff8f9c',.2,.74,fz-.045);
 if(p.h===0)k.add(TO(.37,.035,3.1416),dk,0,.8,0).add(CY(.11,.11,.09,14),dk,-.37,.8,0,0,0,1.571).add(CY(.11,.11,.09,14),dk,.37,.8,0,0,0,1.571);
 if(p.h===1)k.add(CY(.27,.3,.14,18),dk,0,1.05,0).box('#3c418a',0,1.14,0,.72,.05,.72,.785).add(SP(.05,8),'#ffc20a',.36,1.03,.1).box('#ffc20a',.36,1.09,.1,.02,.12,.02);
 if(p.h===3)k.add(TO(.095,.018),dk,-.115,.82,fz+.02).add(TO(.095,.018),dk,.115,.82,fz+.02).box(dk,0,.82,fz+.03,.05,.02,.02);
 if(p.h===4)k.add(geo('hs',()=>new T.SphereGeometry(.36,18,8,0,6.2832,0,1.45)),mix(c,'#ffffff',.55),0,.86,0).add(TO(.34,.055),'#ffffff',0,.9,0,0,1.571).add(SP(.1,10),'#ffffff',0,1.27,0);
 if(p.h===5)k.add(geo('hs2',()=>new T.SphereGeometry(.355,18,8,0,6.2832,0,1.35)),'#33264d',0,.84,-.03).add(SP(.16,12),'#33264d',0,1.27,-.05);
 if(book)k.at(0,.42,0,.5).box(book,-.13,0,0,.26,.03,.34,0,-.75,.22).box(book,.13,0,0,.26,.03,.34,0,-.75,-.22).box('#ffffff',-.125,.02,-.012,.23,.03,.3,0,-.75,.22).box('#ffffff',.125,.02,-.012,.23,.03,.3,0,-.75,-.22);
 const m=k.mesh(),g=new T.Group;g.add(m);m.receiveShadow=false;
 const s=new T.Mesh(new T.CircleGeometry(.4,20),new T.MeshBasicMaterial({color:0x171a3a,transparent:true,opacity:.2,depthWrite:false}));s.rotation.x=-1.571;s.position.y=.015;g.add(s);g.body=m;g.sh=s;g.p=p;return g}
/* ---- furniture ---- */
const WOOD='#c98a55',TOP='#ffd9a3';
function desk(k,l,x,z,ry,on){k.at(x,z,ry).add(RB(1.8,.09,.95),TOP,0,.76,0);for(const a of[-.75,.75])k.box(WOOD,a,.37,0,.09,.74,.75);k.box(WOOD,0,.5,-.3,1.45,.35,.05);
 k.add(RB(.6,.08,.55),'#ff7a5c',0,.38,-.8).add(CY(.05,.05,.36,8),'#2b2f63',0,.18,-.8).add(RB(.6,.5,.07,.03),'#ff7a5c',0,.75,-1.12);
 k.add(CY(.12,.14,.04),'#2b2f63',.66,.82,-.1).box('#2b2f63',.66,1.02,-.1,.03,.4,.03).add(CY(.1,.2,.17),'#00b894',.66,1.27,-.05,0,.25);l.at(x,z,ry).add(SP(.075,8),'#fff2b0',.66,1.18,-.03);
 k.box('#0a7cff',-.62,.83,.1,.34,.06,.26,.2).box('#ff4d5e',-.6,.89,.1,.3,.06,.24,-.1);
 if(on)k.box('#ffffff',-.115,.815,-.05,.22,.02,.3,0,0,.06).box('#ffffff',.115,.815,-.05,.22,.02,.3,0,0,-.06)}
function plant(k,x,z,s=1){k.at(x,z).add(CY(.26*s,.19*s,.4*s),'#ff7a5c',0,.2*s,0);for(let i=0;i<7;i++){const a=i*.9;k.add(SP(.17,10),i%2?'#1fb978':'#35d391',Math.cos(a)*.2*s,(.72+i%3*.13)*s,Math.sin(a)*.2*s,-a,0,-.55,.7*s,2*s,.4*s)}k.add(SP(.17,10),'#2ccb87',0,.95*s,0,0,0,0,.7*s,2.300*s,.7*s)}
function shelf(k,x,w,seed){const C=['#ff4d5e','#ffb300','#00b894','#0a7cff','#7c3aed','#ec4899','#ff7a2f','#00a9c7','#fff3d6'];k.at(x,-6.75);k.box('#8a5a3c',0,2.35,-.18,w,4.7,.06).box(WOOD,-w/2,2.35,0,.12,4.7,.52).box(WOOD,w/2,2.35,0,.12,4.7,.52).add(RB(w+.3,.18,.66),WOOD,0,4.75,0);
 for(let j=0;j<6;j++){const y=.12+j*.78;k.box(WOOD,0,y,0,w,.08,.5);if(j===5)break;let u=-w/2+.12,i=0;while(u<w/2-.2){const n=(seed*7+j*13+i*29)%17,b=.09+n%4*.022,h=.44+n%5*.045;if(n!==3)k.box(C[(n+i+j*2)%9],u+b/2,y+.04+h/2,.02,b*.92,h,.34,0,0,n===7?-.14:0);u+=b+(n===3?.14:.006);i++}}}
function build(){
 walls=[];folk=[];cards=[];
 if(world){sc.remove(world);world.traverse(o=>{o.geometry&&!Object.values(G).includes(o.geometry)&&o.geometry.dispose();o.material&&(o.material.map?.dispose(),o.material.dispose())})}
 world=new T.Group;sc.add(world);const{r,dark,level}=opt,k=Kit(),l=Kit(),wc=r.w,nightly=dark;
 sc.background=lin(dark?mix(wc,'#10132e',.86):mix(wc,'#ffffff',.55));
 /* garden outside */
 const o=Kit();o.add(CY(12.5,12.5,.3,64),dark?'#24605a':'#a9e59d',0,-.62,0);o.add(CY(12.5,12.2,.7,64),dark?'#17464a':'#76c982',0,-1.1,0);o.box(dark?'#4a4f86':'#fff0c4',-1.2,-.46,9.4,1.8,.04,4.2);
 for(const[x,z,s,c]of[[-8,-7,1.5,'#3cc47c'],[-8.6,-2,1.1,'#ff9fc0'],[-8.3,3.5,1.3,'#5fd08a'],[7.6,-7.6,1.3,'#2fb58e'],[2,-9.8,1.4,'#5fd08a'],[8.4,-1.6,.9,'#ff9fc0'],[8,6,1,'#3cc47c'],[-7.4,7.6,.9,'#2fb58e']])o.at(x,z).add(CY(.14*s,.18*s,1.4*s,8),'#a06a43',0,.1,0).add(SP(1,16),c,0,1.7*s,0,0,0,0,s,s*1.05,s).add(SP(.6,14),mix(c,'#ffffff',.25),-.35*s,2.1*s,.3*s,0,0,0,s,s,s);
 const om=o.mesh();om.castShadow=false;world.add(om);
 /* floor */
 k.box(mix(wc,'#8a5a3c',.5),0,-.28,0,12.6,.5,14.9);
 k.box('#d9a066',0,-.03,0,12,.05,14.7);
 for(let i=0;i<16;i++)for(let j=0;j<4;j++){const n=(i*5+j*11)%7;k.box(mix('#f2c48d','#d99a62',n/9),-5.625+i*.75,-.01,-5.5+j*3.7+(i%2?.6:-.6)*(j>0&&j<3?1:0),.735,.04,3.69)}
 k.add(CY(2.15,2.15,.03,48),mix(wc,'#ffffff',.25),2.5,.03,-2.8).add(TO(2,.05),'#ffffff',2.5,.045,-2.8,0,1.571,0,1,1,.3).box(mix(wc,'#ffffff',.42),-1.2,.02,.4,1.15,.02,13).box(wc,-1.72,.025,.4,.06,.02,13).box(wc,-.68,.025,.4,.06,.02,13);
 k.add(RB(2.7,.03,2.500,.5,.01),'#ffd23f',-3.7,.03,5.5);
 k.box('#ffffff',6.15,.12,0,.18,.42,14.600).box('#ffffff',-3.9,.12,7.3,4.6,.42,.18).box('#ffffff',2.95,.12,7.3,6.5,.42,.18);
 /* desks, group table, cosy corner */
 [-4.6,-2.2,.3].forEach((z,i)=>desk(k,l,-4.1,z,0,i<2||1));
 k.at(2.5,-2.8).add(CY(1.15,1.15,.09,40),TOP,0,.76,0).add(CY(.16,.4,.74),WOOD,0,.37,0).box('#ffffff',-.4,.815,.2,.4,.015,.3,.4).box('#e9edff',.35,.815,.35,.4,.015,.3,-.5).box('#ff4d5e',.1,.84,-.4,.34,.07,.26,.7).box('#00c9a0',.1,.91,-.4,.3,.07,.24,.3).add(CY(.07,.06,.14,12),'#ffc20a',-.55,.87,-.3).add(RB(.62,.03,.42),'#2b2f63',.55,.82,-.1,1.4).box('#8fd0ff',.76,1,-.14,.03,.36,.56,-.17);
 for(let i=0;i<4;i++){const a=i*1.571+.785;k.at(2.5+Math.cos(a)*1.55,-2.8+Math.sin(a)*1.55).add(CY(.3,.26,.36),['#ff9fae','#9be4f2','#c3a6ff','#ffe08a'][i],0,.18,0)}
 for(const[x,z,c]of[[.35,-5.1,'#ff7a5c'],[1.35,-5.9,'#7c5cf0']])k.at(x,z).add(SP(.62,18),c,0,.24,0,0,0,0,1,.55,1).add(SP(.45,16),mix(c,'#ffffff',.12),0,.52,-.34,0,.3,0,1.1,.9,.5);
 /* new arrivals table: one standing book for each material */
 k.at(3.9,-5.75).add(RB(2.7,.1,.8),TOP,0,.72,0).box(WOOD,-1.15,.34,0,.1,.7,.6).box(WOOD,1.15,.34,0,.1,.7,.6);
 r.mats.slice(0,10).forEach((m,i)=>{const x=-1.08+i%5*.54,z=i<5?-.12:.24,c={file:'#0a6cf0',link:'#7c3aed',video:'#e5364a',note:'#ffc20a'}[m.k];k.box(c,x,1.02-(i<5?0:.05),z,.4,.52,.07,0,-.18).box('#ffffff',x,1.08-(i<5?0:.05),z+.035,.26,.12,.02,0,-.18)});
 /* exam booth */
 k.at(4.4,.7).add(RB(2.7,.1,2.5,.2),'#7c5cf0',0,.05,0);desk(k,l,4.4,.95,0,1);k.at(4.4,.7);for(const[x,z]of[[-1.25,-1.1],[1.25,-1.1],[-1.25,1.1],[1.25,1.1]])k.box('#ffffff',x,1.300,z,.08,2.500,.08);k.add(RB(2.7,.14,2.4,.2),'#7c5cf0',0,2.600,0,0,0,0,1,1,.16).box('#ffffff',0,2.5,-1.1,2.500,.08,.08);
 k.add(CY(.42,.42,.1,30),'#ffffff',0,2.62,1.05,0,1.571).add(CY(.36,.36,.11,30),'#fff3d6',0,2.62,1.06,0,1.571).box('#2b2f63',0,2.72,1.13,.04,.24,.02).box('#ff4d5e',.09,2.62,1.13,.2,.035,.02);
 const gl=Kit().at(4.4,.7).box('#9be4ff',-1.25,1.3,0,.04,2.300,2.100).box('#9be4ff',1.25,1.3,0,.04,2.3,2.1).box('#9be4ff',0,1.300,-1.1,2.4,2.3,.04).mesh('x',{transparent:true,opacity:.24,depthWrite:false});
 /* battle stage */
 k.at(1.4,4.1).add(CY(1.75,1.85,.18,48),'#2b2f63',0,.09,0).add(CY(1.6,1.6,.03,48),'#3c418a',0,.19,0);for(const s of[-1,1]){const c=s<0?'#ffb300':'#ff4d5e';k.box(c,s*.5,.6,0,.34,.82,.62).add(RB(.5,.07,.8),'#ffffff',s*.5,1.04,0,0,0,s*.22)}
 l.at(1.4,4.1).add(TO(1.68,.045),'#4de1ff',0,.2,0,0,1.571).box('#ffe15a',0,.215,0,.09,.02,2.7,.3);
 /* flash card table */
 k.at(-3.7,5.5).add(CY(.85,.85,.09,36),'#ffffff',0,.56,0).add(CY(.12,.4,.52),'#ff7a5c',0,.27,0);for(const a of[2.2,3.7,5.2])k.add(CY(.3,.33,.26),'#ff9fae',Math.cos(a)*1.25,.13,Math.sin(a)*1.05);
 for(let i=0;i<6;i++){const m=Kit().add(RB(.46,.035,.64,.07,.01),['#ff4d5e','#ffb300','#00b894','#0a7cff','#7c3aed','#ec4899'][i],0,0,0).add(RB(.34,.04,.5,.05,.01),'#ffffff',0,0,0).mesh();m.position.set(-3.7,1.2,5.5);m.receiveShadow=false;m.castShadow=false;world.add(m);cards.push(m)}
 /* CampusMate counter and robot */
 k.at(4.5,5.6,-.3).add(RB(2,.95,.75,.2),'#0a6cf0',0,.48,0).add(RB(2.2,.1,.95,.25),'#ffffff',0,.99,0).add(CY(.1,.09,.18,12),'#ff4d5e',-.7,1.12,.1);
 const b=Kit();b.add(SP(.5,24),'#ffffff',0,.62,0,0,0,0,1.15,.92,.95).add(SP(.42,22),'#171a3a',0,.62,.14,0,0,0,1.08,.78,.9).add(CP(.26,.12),'#ffffff',0,-.02,0).add(SP(.11,12),'#ff4757',-.6,.62,0).add(SP(.11,12),'#00cfb4',.6,.62,0).box('#c9d2f5',0,1.14,0,.04,.22,.04).add(SP(.09,10),'#0a6cf0',0,.05,.24);
 const be=Kit().add(SP(.075,10),'#5fe8ff',-.17,.66,.5,0,0,0,1,1.35,.5).add(SP(.075,10),'#5fe8ff',.17,.66,.5,0,0,0,1,1.35,.5).add(TO(.09,.02,3.1416),'#5fe8ff',0,.55,.505,0,0,3.1416).add(geo('oct',()=>new T.OctahedronGeometry(.17)),'#ffb60a',0,1.36,0);
 bot=new T.Group;const bm=b.mesh();bm.receiveShadow=false;bot.add(bm,be.mesh('lit'));bot.position.set(4.62,1.5,5.2);bot.rotation.y=.25;world.add(bot);
 /* plants and prizes */
 plant(k,-5.4,6.7,1.2);plant(k,5.4,2.900,1.1);plant(k,5.5,-6.500,1);plant(k,.2,-6.7,.8);plant(k,-2.4,-6.6,.8);
 if(level>=4){k.at(-.2,-1.1,.6).add(SP(.3,16),'#ff9b45',0,.2,0,0,0,0,1.35,.72,.9).add(SP(.2,14),'#ffae63',.4,.32,.1).add(CY(0,.07,.14,6),'#ff9b45',.32,.52,.1).add(CY(0,.07,.14,6),'#ff9b45',.48,.52,.1).add(TO(.22,.05,3),'#ff9b45',-.38,.15,.1,0,1.571)}
 if(level>=5)k.at(5.2,-3.900).add(CY(.05,.3,.6),WOOD,0,.3,0).add(SP(.42,22),'#2f9bff',0,1,0).add(SP(.24,12),'#4be08a',.2,1.12,.22,0,0,0,1,.8,.8).add(TO(.5,.03),'#ffc20a',0,1,0,.4);
 world.add(k.mesh());
 /* walls: hidden when the camera is behind them */
 const bw=Kit(),bl=Kit(),wa=mix(wc,'#ffffff',.18);bw.box(wa,0,2.6,-7.15,12.500,5.4,.2).box('#ffffff',0,5.36,-7.12,12.6,.16,.34).box(mix(wc,'#ffffff',.65),0,.35,-7.02,12.300,.7,.08);
 shelf(bw,-4.05,3.300,1);shelf(bw,4.05,3.3,2);bw.at();bw.add(RB(4,.12,2.5,.14),'#2b2f63',0,3.1,-6.98,0,1.571);
 bw.at(-2.9,-6.2);for(const s of[-.24,.24])bw.box('#ffb970',s,2,0,.07,4.2,.07,0,-.14);for(let i=0;i<8;i++)bw.box('#ffb970',0,.35+i*.48,.23-i*.068,.48,.06,.06);
 if(level>=6)for(let i=0;i<16;i++)bl.add(SP(.07,8),['#ff4d5e','#ffd23f','#4de1ff','#7dffb0'][i%4],-5.8+i*.77,5.15-Math.abs(i%4-1.5)*.1,-6.95);
 const cv=document.createElement('canvas');cv.width=512;cv.height=320;tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;const scr=new T.Mesh(new T.PlaneGeometry(3.76,2.300),new T.MeshBasicMaterial({map:tex}));scr.position.set(0,3.1,-6.9);screen();
 const gb=new T.Group;gb.add(bw.mesh(),scr);if(level>=6)gb.add(bl.mesh('lit'));walls.push([gb,()=>cam.position.z>-7]);
 const lw=Kit(),ll=Kit(),sky=nightly?'#2a3a86':'#bdeaff';lw.box(mix(wc,'#ffffff',.3),-6.15,2.6,0,.2,5.4,14.500).box('#ffffff',-6.12,5.36,0,.34,.16,14.6).box(mix(wc,'#ffffff',.65),-6.02,.35,0,.08,.7,14.3);
 for(const z of[-5,-2.4,.2]){lw.box('#ffffff',-6.02,2.3,z,.1,2.1,1.8).add(CY(.9,.9,.1,32),'#ffffff',-6.02,3.35,z,0,0,1.571);ll.box(sky,-5.98,2.3,z,.05,1.9,1.55).add(CY(.77,.77,.05,32),sky,-5.98,3.35,z,0,0,1.571);lw.box('#ffffff',-5.94,2.7,z,.05,2.8,.07).box('#ffffff',-5.94,2.5,z,.05,.07,1.6).add(RB(.4,.1,2,.05),'#ffffff',-5.9,1.2,z);ll.add(SP(.2,14),nightly?'#fff3b8':'#ffffff',-5.96,3.3,z+.36,0,0,0,.1,1,1);}
 lw.add(RB(2.6,.1,1.9,.1),'#fff3d6',-5.99,2.2,2.9,1.571,1.571).add(RB(2.4,.12,1.7,.08),'#d9a066',-5.99,2.2,2.9,1.571,1.571);
 [['#ffd84a',2,2.6],['#ff9ec4',2.6,2.7],['#9be8ff',3.2,2.55],['#b9f0a0',3.75,2.68],['#ffffff',2.1,1.9],['#ffc58f',2.75,1.85],['#c9b5ff',3.4,1.88]].forEach(([c,z,y],i)=>lw.box(c,-5.9,y,z,.02,.44,.44,0,(i%3-1)*.12).add(SP(.04,8),'#ff4d5e',-5.87,y+.17,z));
 const gb2=new T.Group;gb2.add(lw.mesh(),ll.mesh('lit'));walls.push([gb2,()=>cam.position.x>-6]);walls.forEach(w=>world.add(w[0]));
 world.add(l.mesh('lit'),gl);
 /* students */
 const seats=[];for(let i=0;i<4;i++){const a=[3,0,2,1][i]*1.571+.785;seats.push({x:2.5+Math.cos(a)*1.55,z:-2.8+Math.sin(a)*1.55,y:.3,f:Math.atan2(-Math.cos(a),-Math.sin(a)),g:1})}
 const order=[{x:-4.1,z:-5.4,y:.3,f:0,b:1},seats[0],seats[1],{x:-4.1,z:-3,y:.3,f:0,b:1},seats[2],{x:.35,z:-4.98,y:.36,f:.5,b:1},{x:4.4,z:.15,y:.36,f:0},seats[3],{walk:1,x:-1.2,z:2,y:0,f:0}];
 opt.people.slice(0,9).forEach((p,i)=>{const s=order[i],g=student(p,s.b?['#ff4d5e','#0a6cf0','#7c3aed'][i%3]:null);g.position.set(s.x,s.y,s.z);g.rotation.y=s.f;g.s=s;g.i=i;if(s.y)g.sh.visible=false;folk.push(g);world.add(g)});
 me=student(opt.me);me.position.set(-1.2,0,6.2);me.rotation.y=Math.PI;world.add(me);
 ring=new T.Mesh(new T.RingGeometry(.44,.54,32),new T.MeshBasicMaterial({color:lin('#0a7cff'),transparent:true,opacity:.9}));ring.rotation.x=-1.571;ring.position.y=.05;me.add(ring);
 const hemi=new T.HemisphereLight(lin(nightly?'#8f9cff':'#ffffff'),lin(nightly?'#3a2f5a':'#ffdcb8'),nightly?.55:.64),sun=new T.DirectionalLight(lin(nightly?'#a9b6ff':'#fff1da'),nightly?.22:.6);sun.position.set(8,15,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:2,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;world.add(hemi,sun);
 if(nightly)for(const[x,z]of[[-3,-3],[2.500,-1.5],[0,4.500]]){const q=new T.PointLight(lin('#ffc46b'),.85,11,1.6);q.position.set(x,3.6,z);world.add(q)}
 ren.shadowMap.needsUpdate=true}
function screen(){if(!tex)return;const c=tex.image.getContext('2d'),d=opt.week(),m=Math.max(30,...d.map(x=>x.v));c.fillStyle='#171a3a';c.fillRect(0,0,512,320);c.fillStyle='#fff';c.font='700 38px "Baloo Da 2",sans-serif';c.fillText('My week',34,58);c.textAlign='right';c.fillStyle='#ffd23f';c.fillText('Level '+opt.level,478,58);c.textAlign='center';d.forEach((x,i)=>{const h=Math.max(8,x.v/m*165),X=40+i*64;c.fillStyle=i===6?'#ffd23f':'#4d8dff';c.beginPath();c.moveTo(X,262);c.lineTo(X,262-h+10);c.quadraticCurveTo(X,262-h,X+10,262-h);c.lineTo(X+34,262-h);c.quadraticCurveTo(X+44,262-h,X+44,262-h+10);c.lineTo(X+44,262);c.fill();c.fillStyle='#c9cef0';c.font='600 24px "Hind Siliguri",sans-serif';c.fillText(x.d,X+22,296)});c.textAlign='left';tex.needsUpdate=true}
/* ---- movement ---- */
function route(o,x,z,f,y=0,done){const a=-1.2,p=[[o.position.x,o.position.z]];if(Math.abs(o.position.z-z)>.8||Math.abs(o.position.x-x)>3){p.push([a,o.position.z],[a,z])}p.push([x,z]);let L=0;const s=p.map((q,i)=>i?(L+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])):0);o.mv={p,s,L,t:0,D:Math.min(1.25,Math.max(.35,L/9)),f,y,y0:o.position.y,done}}
function step(o,dt,slow){const m=o.mv;if(!m)return;m.t+=dt/(slow?m.L/1.1:m.D);const u=Math.min(1,m.t),d=(slow?u:u*u*(3-2*u))*m.L;let i=1;while(i<m.s.length-1&&m.s[i]<d)i++;const a=m.p[i-1],b=m.p[i],g=m.s[i]-m.s[i-1],w=g?(d-m.s[i-1])/g:1;o.position.x=a[0]+(b[0]-a[0])*w;o.position.z=a[1]+(b[1]-a[1])*w;o.position.y=u>.85?m.y0*0+m.y*(u-.85)/.15:Math.max(0,m.y0*(1-u*6));if(g>.01)turn(o,Math.atan2(b[0]-a[0],b[1]-a[1]),dt*14);o.body.position.y=Math.abs(Math.sin(d*5))*.13;if(u>=1){o.mv=null;o.position.y=m.y;o.rotation.y=m.f;o.body.position.y=0;m.done&&m.done()}}
function turn(o,f,k){let d=(f-o.rotation.y)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;o.rotation.y+=d*Math.min(1,k)}
const base=()=>{const a=W/H;return Math.min(46,Math.max(17,7.1/(Math.tan(.305)*Math.min(a,1.15))))};
function place(){cam.position.set(want.x*0+view.x+view.d*Math.sin(view.az)*Math.cos(view.el),view.y+view.d*Math.sin(view.el),view.z+view.d*Math.cos(view.az)*Math.cos(view.el));cam.lookAt(view.x,view.y,view.z);cam.updateMatrixWorld();walls.forEach(w=>w[0].visible=w[1]())}
const v3=()=>new T.Vector3;let _v;
function put(e,x,y,z){_v.set(x,y,z).project(cam);const X=(_v.x+1)/2*W,Y=(1-_v.y)/2*H;e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(-50%,-100%)`;return[X,Y]}
function frame(now){raf=requestAnimationFrame(frame);if(paused||document.hidden)return;const dt=Math.min(.05,(now-t0)/1000||.016),t=now/1000,q=calm();t0=now;
 const e=q?1:1-Math.exp(-dt*5);for(const k in view)view[k]+=(want[k]-view[k])*e;place();
 step(me,q?9:dt);
 for(const g of folk){if(g.s.walk){if(g.mv)step(g,dt,1);else if(!q&&(g.w=(g.w||0)-dt)<0){const s=[[2.4,-5.6,1.2],[-4.3,2.4,-1.57],[-1.2,6,3.14],[-1.2,-5.4,3.14]][Math.random()*4|0];g.w=5+Math.random()*3;route(g,s[0],s[1],s[2])}}
  else if(!q){g.body.position.y=Math.sin(t*2+g.i*1.7)*.018;g.rotation.y=g.s.f+(g.s.g?Math.sin(t*.7+g.i*2.1)*.55:Math.sin(t*.4+g.i)*.1);g.body.rotation.x=g.s.b?.1+Math.sin(t*.8+g.i)*.03:Math.sin(t*1.4+g.i)*.03}}
 if(!q&&!me.mv)me.body.position.y=Math.abs(Math.sin(t*2))*.035;
 cards.forEach((c,i)=>{const a=(q?0:t*.6)+i*1.047;c.position.set(-3.7+Math.cos(a)*.62,1.25+(q?0:Math.sin(t*1.6+i)*.1),5.5+Math.sin(a)*.62);c.rotation.set(1.2,0,-a)});
 if(!q){bot.position.y=1.52+Math.sin(t*1.8)*.09;bot.rotation.y=.25+Math.sin(t*.6)*.3}
 for(const p of pins){const s=ST[p.dataset.pin].p;put(p,...s)}
 for(let i=bubs.length;i--;){const b=bubs[i];if(now>b.end){b.e.remove();bubs.splice(i,1)}else put(b.e,b.g.position.x,b.g.position.y+1.5,b.g.position.z)}
 ren.render(sc,cam)}
function size(){if(!opt)return;const e=opt.el;W=e.clientWidth||1;H=e.clientHeight||1;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();if(!opt.at)want.d=base()}
function wire(c){const P=new Map;let mv=0,pd=0;
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)mv=0;pd=0});
 c.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);mv+=Math.abs(dx)+Math.abs(dy);if(P.size===1){want.az-=dx*.007;want.el=Math.min(1.35,Math.max(.22,want.el+dy*.005))}else{const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)want.d=Math.min(60,Math.max(7,want.d*pd/d));pd=d}});
 const up=e=>{if(!P.delete(e.pointerId))return;pd=0;if(e.type==='pointerup'&&mv<9&&!P.size){const b=c.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;let best=null,bd=34;for(const g of folk){_v.set(g.position.x,g.position.y+.6,g.position.z).project(cam);const d=Math.hypot((_v.x+1)/2*W-x,(1-_v.y)/2*H-y);if(d<bd){bd=d;best=g}}if(best)opt.onPerson(best.p)}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('wheel',e=>{e.preventDefault();want.d=Math.min(60,Math.max(7,want.d*(1+Math.sign(e.deltaY)*.09)))},{passive:false})}
return{ST,
 open(o){T=window.THREE;_v=v3();opt=o;if(!ren){ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.outputEncoding=T.sRGBEncoding;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;sc=new T.Scene;cam=new T.PerspectiveCamera(35,1,1,140);wire(ren.domElement);addEventListener('resize',()=>{if(raf)size()})}
  o.el.prepend(ren.domElement);pins.length=0;pins.push(...o.el.querySelectorAll('[data-pin]'));bubs.length=0;opt.at=null;size();Object.assign(want,{az:.42,el:.78,x:0,y:1.5,z:-.2,d:base()});Object.assign(view,want,calm()?{}:{az:-.5,el:1.2,d:base()*1.7});build();paused=false;if(!raf){t0=performance.now();raf=requestAnimationFrame(frame)}},
 go(k,done,open){const s=ST[k];opt.at=k;const D=Math.max(14,base()*.52);Object.assign(want,{x:s.c[0],y:s.c[1]-D*(open?0:k==='practice'||k==='mock'?.13:.225),z:s.c[2],d:D,el:.62,az:k==='forum'?.95:k==='stats'?.05:.42});if(calm()){me.position.set(s.s[0],s.y||0,s.s[1]);me.rotation.y=s.f;return done&&done()}route(me,s.s[0],s.s[1],s.f,s.y||0,done)},
 home(){opt.at=null;Object.assign(want,{x:0,y:1.5,z:-.2,d:base(),el:.78,az:.42})},zoom(k){want.d=Math.min(60,Math.max(7,want.d*k))},
 bubble(n,html){const g=[...folk,me].find(g=>g.p.n===n);if(!g||!opt||!raf)return;const e=document.createElement('div');e.className='b3';e.innerHTML=html;opt.el.append(e);bubs.push({e,g,end:performance.now()+3200})},
 rebuild(o){if(!raf)return;const p=me.position.clone(),f=me.rotation.y;Object.assign(opt,o);build();me.position.copy(p);me.rotation.y=f},
 screen,pause(b){paused=b},close(){cancelAnimationFrame(raf);raf=0;opt&&(bubs.length=0)},get on(){return!!raf}}})();
