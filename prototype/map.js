/* RoomMaps. Two interchangeable maps with the same small interface:
   - Google Maps, used when window.GOOGLE_MAPS_KEY is set and Google can be reached
   - a built-in street map drawn from the geo/ files (OpenStreetMap and Overture data), used otherwise */
window.RoomMap=(()=>{
const AREAS={dhk:[90.3945,23.732],ju:[90.2675,23.882],ru:[88.637,24.37],cu:[91.787,22.471],sust:[91.831,24.919],ku:[89.535,22.802]};
const CITY=[['Dhaka',90.41,23.8,1],['Chattogram',91.8,22.34,1],['Rajshahi',88.6,24.37,1],['Khulna',89.56,22.83,1],['Sylhet',91.87,24.9,1],['Barishal',90.36,22.7,1],['Rangpur',89.25,25.75,1],['Mymensingh',90.41,24.75,1],['Cumilla',91.18,23.46,2],['Bogura',89.37,24.85,2],['Cox’s Bazar',91.98,21.44,2],['Jashore',89.21,23.17,2],['Dinajpur',88.64,25.63,2],['Savar',90.26,23.85,2]];
const script=src=>new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const dec=(a,s,i=0)=>{const o=[];let x=0,y=0;for(;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/s,y/s])}return o};
const F=(type,coordinates,p={})=>({type:'Feature',properties:p,geometry:{type,coordinates}}),FC=f=>({type:'FeatureCollection',features:f});

/* ---- built-in street map ---- */
async function street(el,o){
 const css=document.createElement('link');css.rel='stylesheet';css.href='https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css';document.head.append(css);
 const[b]=await Promise.all([fetch('geo/base.json').then(r=>{if(!r.ok)throw r.status;return r.json()}),window.maplibregl||script('https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js')]);
 const D={land:b.land.map(p=>F('Polygon',[dec(p,1e4)])),div:b.div.map(p=>F('LineString',dec(p,1e4))),bw:b.w.map(p=>F('Polygon',p.map(q=>dec(q,1e4)))),br:b.r.map(p=>F('LineString',dec(p,1e4,1),{k:p[0]})),city:CITY.map(c=>F('Point',[c[1],c[2]],{n:c[0],k:c[3]})),b:[],r:[],w:[],g:[],p:[]},got={};
 const K=['match',['get','k']],w=(z,a)=>['interpolate',['exponential',1.6],['zoom'],...a.flat()];
 const style=d=>{const c=d?{sea:'#142453',land:'#1c2146',div:'#3b4378',park:'#1f4d47',edu:'#262c5a',med:'#3b2748',wat:'#1b3a7a',road:'#454c80',cas:'#14183a',big:'#8a6a2c',bigc:'#3a2d18',bld:'#343b70',t:'#eef0ff',tr:'#c3c9ec',tp:'#a9e6cf',h:'#12152e',rail:'#5a6199'}:{sea:'#a5dcf7',land:'#f4f3ee',div:'#c9c4d8',park:'#c4ebb4',edu:'#fbeecb',med:'#fde0e2',wat:'#a5dcf7',road:'#ffffff',cas:'#d9d5cb',big:'#ffd76a',bigc:'#e3a93a',bld:'#e2dccf',t:'#22264a',tr:'#5d6076',tp:'#1f6a4b',h:'#ffffff',rail:'#b5b0c4'};
  const img=(sz,col)=>['concat','T|'+sz+'|'+col+'|'+c.h+'|',['get','n']],rw=(m)=>w(0,[[11,[...K,0,1.6,1,1.4,2,1,3,.6,.2]],[14,[...K,0,6,1,5,2,4,3,3,4,1.6,7,1,.5]],[17,[...K,0,26,1,22,2,18,3,14,4,9,5,5,7,2,2.500]]].map(([z,e])=>[z,m?['+',e,m]:e]));
  return{version:8,light:{anchor:'viewport',position:[1.3,200,35],intensity:d?.25:.35},sources:Object.fromEntries(Object.entries(D).map(([k,f])=>[k,{type:'geojson',data:FC(f),tolerance:.2}])),layers:[
  {id:'sea',type:'background',paint:{'background-color':d?'#191d3d':'#e9e7e4'}},
  {id:'land',type:'fill',source:'land',paint:{'fill-color':c.land}},
  {id:'g',type:'fill',source:'g',paint:{'fill-color':[...K,1,c.edu,2,c.med,c.park]}},
  {id:'bw',type:'fill',source:'bw',paint:{'fill-color':c.wat}},{id:'w',type:'fill',source:'w',paint:{'fill-color':c.wat}},
  {id:'div',type:'line',source:'div',maxzoom:11,paint:{'line-color':c.div,'line-width':1.2,'line-dasharray':[3,2]}},
  {id:'br',type:'line',source:'br',layout:{'line-cap':'round','line-join':'round'},filter:['any',['<',['get','k'],2],['>',['zoom'],8]],paint:{'line-color':[...K,2,d?'#5d5b7c':'#f3cf7c',c.big],'line-width':w(0,[[5,.6],[9,1.8],[13,4.500],[16,14]]),'line-opacity':['interpolate',['linear'],['zoom'],13,1,14.5,0]}},
  {id:'path',type:'line',source:'r',minzoom:15,filter:['==',['get','k'],6],paint:{'line-color':c.cas,'line-width':1.4,'line-dasharray':[2,1.500]}},
  {id:'rail',type:'line',source:'r',filter:['==',['get','k'],7],paint:{'line-color':c.rail,'line-width':2,'line-dasharray':[4,2]}},
  {id:'cas',type:'line',source:'r',minzoom:12.5,layout:{'line-cap':'round','line-join':'round'},filter:['<',['get','k'],6],paint:{'line-color':['case',['<',['get','k'],2],c.bigc,c.cas],'line-width':rw(1.6)}},
  {id:'r',type:'line',source:'r',layout:{'line-cap':'round','line-join':'round','line-sort-key':['-',9,['get','k']]},filter:['<',['get','k'],6],paint:{'line-color':['case',['<',['get','k'],2],c.big,c.road],'line-width':rw(0)}},
  {id:'b',type:'fill-extrusion',source:'b',minzoom:13.5,paint:{'fill-extrusion-color':c.bld,'fill-extrusion-height':['interpolate',['linear'],['zoom'],13.5,0,15,['get','h']],'fill-extrusion-opacity':.88}},
  {id:'rn',type:'symbol',source:'r',minzoom:14.2,filter:['!=',['get','n'],''],layout:{'symbol-placement':'line','symbol-spacing':620,'icon-image':img(12,c.tr),'icon-rotation-alignment':'map','icon-pitch-alignment':'viewport','icon-keep-upright':true,'icon-padding':16}},
  {id:'p',type:'symbol',source:'p',minzoom:13.8,layout:{'icon-image':img(12.500,c.tp),'symbol-sort-key':['get','i'],'icon-padding':5}},
  {id:'city',type:'symbol',source:'city',maxzoom:12.5,filter:['any',['==',['get','k'],1],['>',['zoom'],7]],layout:{'icon-image':['case',['==',['get','k'],1],img(16,c.t),img(13,c.t)],'symbol-sort-key':['get','k'],'icon-padding':3}}]}};
 const m=new maplibregl.Map({container:el,style:style(o.dark),center:o.at,zoom:o.zoom,pitch:o.pitch,minZoom:5.2,maxZoom:18.2,maxPitch:60,maxBounds:[[86.2,19.2],[94.5,27.8]],attributionControl:false,fadeDuration:0});
 m.on('styleimagemissing',e=>{const[,s,col,h,...t]=e.id.split('|');if(!t.length||m.hasImage(e.id))return;const x=t.join('|'),c=document.createElement('canvas'),g=c.getContext('2d'),f=`600 ${s*2}px "Hind Siliguri",system-ui,sans-serif`;g.font=f;c.width=Math.ceil(g.measureText(x).width)+14;c.height=s*3.4;g.font=f;g.lineJoin='round';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle=h;g.strokeText(x,7,c.height/2);g.fillStyle=col;g.fillText(x,7,c.height/2);m.addImage(e.id,g.getImageData(0,0,c.width,c.height),{pixelRatio:2})});
 async function near(){const c=m.getCenter();if(m.getZoom()<11)return;for(const[k,[x,y]]of Object.entries(AREAS))if(!got[k]&&Math.abs(c.lng-x)<.13&&Math.abs(c.lat-y)<.13){got[k]=1;try{const a=await fetch('geo/'+k+'.json').then(r=>r.json());for(const v of a.b)D.b.push(F('Polygon',[dec(v,1e5,1)],{h:v[0]}));for(const v of a.r)D.r.push(F('LineString',dec(v,1e5,2),{k:v[0],n:v[1]}));for(const v of a.w)D.w.push(F('Polygon',v.map(q=>dec(q,1e5))));for(const v of a.g)D.g.push(F('Polygon',[dec(v,1e5,1)],{k:v[0]}));a.p.forEach((v,i)=>D.p.push(F('Point',[v[1],v[2]],{n:v[0],i})));for(const s of'brwgp')m.getSource(s)?.setData(FC(D[s]))}catch(e){got[k]=0}}}
 m.on('move',o.onMove);m.on('moveend',near);m.on('load',near);m.touchZoomRotate.enable();await new Promise(y=>m.once('load',y));
 return{kind:'street',host:m.getCanvasContainer(),xy:([x,y])=>{const p=m.project([x,y]);return[p.x,p.y]},zoom:()=>m.getZoom(),center:()=>m.getCenter().toArray(),
  fly(ll,z,off=0,fast){m[fast||calm()?'jumpTo':'flyTo']({center:ll,zoom:z,pitch:z>12.5?42:0,bearing:m.getBearing(),padding:{top:0,bottom:off*2,left:0,right:0},...(fast?{}:{duration:Math.min(2600,700+Math.hypot(m.getCenter().lng-ll[0],m.getCenter().lat-ll[1])*1500)})})},
  by(k){m.easeTo({zoom:m.getZoom()+k,duration:calm()?0:260})},dark(d){m.setStyle(style(d),{diff:false})},resize(){m.resize()},
  nameAt([x,y]){let b=null,d=.0032;for(const f of D.p){const[u,v]=f.geometry.coordinates,q=Math.hypot(u-x,v-y);if(q<d){d=q;b=f.properties.n}}return b}}}

/* ---- Google Maps ---- */
const NIGHT=[{elementType:'geometry',stylers:[{color:'#1c2146'}]},{elementType:'labels.text.fill',stylers:[{color:'#c3c9ec'}]},{elementType:'labels.text.stroke',stylers:[{color:'#12152e'}]},{featureType:'road',elementType:'geometry',stylers:[{color:'#454c80'}]},{featureType:'water',elementType:'geometry',stylers:[{color:'#1b3a7a'}]},{featureType:'poi.park',elementType:'geometry',stylers:[{color:'#1f4d47'}]}];
async function google_(el,o,key){
 await new Promise((y,n)=>{window.__gm=y;window.gm_authFailure=()=>{n('key');o.onFail()};script('https://maps.googleapis.com/maps/api/js?v=weekly&loading=async&callback=__gm&key='+encodeURIComponent(key)).catch(n);setTimeout(()=>n('slow'),12000)});
 const G=window.google.maps,L=([lng,lat])=>({lat,lng}),m=new G.Map(el,{center:L(o.at),zoom:o.zoom,disableDefaultUI:true,gestureHandling:'greedy',clickableIcons:false,isFractionalZoomEnabled:true,styles:o.dark?NIGHT:[],restriction:{latLngBounds:{north:27.8,south:19.2,west:86.2,east:94.5}}});
 const v=new G.OverlayView;let pr;v.onAdd=()=>{};v.onRemove=()=>{};const ready=new Promise(y=>{v.draw=()=>{pr=v.getProjection();y();o.onMove()}});v.setMap(m);m.addListener('bounds_changed',()=>o.onMove());await ready;
 const host=document.createElement('div');host.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';el.parentNode.append(host);
 return{kind:'google',host,xy:ll=>{const p=pr.fromLatLngToContainerPixel(new G.LatLng(L(ll)));return[p.x,p.y]},zoom:()=>m.getZoom(),center:()=>{const c=m.getCenter();return[c.lng(),c.lat()]},
  fly(ll,z,off=0){m.setZoom(z);m.panTo(L(ll));if(off)m.panBy(0,off)},by(k){m.setZoom(m.getZoom()+k)},dark(d){m.setOptions({styles:d?NIGHT:[]})},resize(){},nameAt:()=>null}}
return{async create(el,o){const key=window.GOOGLE_MAPS_KEY;if(key)try{return await google_(el,o,key)}catch(e){console.warn('Google Maps did not start, using the built-in map:',e);el.replaceChildren()}return street(el,o)}}})();
