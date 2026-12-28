import * as THREE from 'three';

/* Original, physically shaded material details for the existing six editable
   cabins. Detail textures are generated locally; no proprietary logos or photos. */
const N=512,cache=new Map();
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const fract=x=>x-Math.floor(x);
function hash(x,y){let h=Math.imul(x+739,1597334677)^Math.imul(y+163,3812015801);h=Math.imul(h^(h>>>16),2246822519);return (h>>>0)/4294967295}
export function materialTile(kind){
 if(cache.has(kind))return cache.get(kind);
 const data=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const u=(x+.5)/N,v=(y+.5)/N,grain=(hash(x,y)-.5)*.05+(hash(x>>2,y>>2)-.5)*.035;
   let shade=.94+grain,h=.52+grain*.65;
   if(kind==='quilt'||kind==='perforated'){
     const a=fract(2*(u+v)),b=fract(2*(u-v)),da=Math.min(a,1-a),db=Math.min(b,1-b),edge=Math.min(da,db);
     const dome=Math.pow(Math.sin(Math.PI*a)*Math.sin(Math.PI*b),.45);
     // Dark thread channels and two evenly spaced rows of contrasting stitches.
     const seam=1-smooth(.009,.038,edge);
     const thread=(1-smooth(.006,.014,Math.abs(edge-.055)))*smooth(.22,.31,fract((da<db?b:a)*16))*(1-smooth(.73,.82,fract((da<db?b:a)*16)));
     shade=.87+.09*dome-seam*.23+thread*.20+grain;
     h=.29+.57*dome-seam*.055+thread*.09+grain*.4;
     if(kind==='perforated'){
       const px=fract(u*56)-.5,py=fract(v*56)-.5,rr=Math.hypot(px,py);
       const pore=(1-smooth(.11,.22,rr))*smooth(.075,.12,edge);shade-=pore*.17;h-=pore*.13;
     }
   }else if(kind==='leather'){
     const cx=fract(u*48)-.5,cy=fract(v*48)-.5;const pores=1-smooth(.11,.28,Math.hypot(cx,cy));
     shade=.95+grain*.84-pores*.055;h=.50+grain*.92-pores*.058;
   }else if(kind==='fabric'){
     const weave=Math.sin(u*Math.PI*128)*Math.sin(v*Math.PI*128);
     shade=.91+weave*.055+grain;h=.5+weave*.10+grain;
   }else if(kind==='brushed'){
     const brush=(hash(x>>1,1)-.5)*.07+Math.sin(u*2*Math.PI*160)*.025;
     shade=.93+brush;h=.51+brush*.3;
   }
   const i=(y*N+x)*4;data[i]=data[i+1]=data[i+2]=Math.round(clamp(shade)*255);data[i+3]=Math.round(clamp(h)*255);
 }
 const texture=new THREE.DataTexture(data,N,N,THREE.RGBAFormat);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.anisotropy=4;texture.needsUpdate=true;cache.set(kind,texture);return texture;
}
function physicalSurface(m,kind,{tile=8.0,amplitude=.001,roughness=.52,metalness=0,coat=.06}={}){
 const tex=materialTile(kind);
 // Keep selected material colour, not the colour baked into the original atlas.
 m.map=null;m.normalMap=null;m.bumpMap=null;m.roughness=roughness;m.metalness=metalness;
 if('clearcoat' in m){m.clearcoat=coat;m.clearcoatRoughness=.42}
 m.envMapIntensity=.77;
 m.onBeforeCompile=shader=>{
  shader.uniforms.slCabinSurface={value:tex};shader.uniforms.slCabinTile={value:tile};shader.uniforms.slCabinDepth={value:amplitude};
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSlCabinWorld;').replace('#include <project_vertex>','#include <project_vertex>\nvSlCabinWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vSlCabinWorld;
uniform sampler2D slCabinSurface;
uniform float slCabinTile;
uniform float slCabinDepth;
vec4 slCabinSample(){
 vec3 d1=dFdx(vSlCabinWorld), d2=dFdy(vSlCabinWorld);
 vec3 g=abs(cross(d1,d2));
 vec3 w=pow(max(g/max(length(g),1.e-10),vec3(.0001)),vec3(6.0));
 w/=max(w.x+w.y+w.z,.0001);
 vec3 p=vSlCabinWorld*slCabinTile;
 return texture2D(slCabinSurface,p.yz)*w.x + texture2D(slCabinSurface,p.xz)*w.y + texture2D(slCabinSurface,p.xy)*w.z;
}
vec3 slCabinBump(vec3 n, float height){
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
 vec3 r1=cross(sy,n),r2=cross(n,sx);
 float det=dot(sx,r1);
 vec3 grad=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
 return normalize(max(abs(det),1.e-9)*n-grad);
}`).replace('#include <map_fragment>','#include <map_fragment>\nvec4 slCabinDetail=slCabinSample();\ndiffuseColor.rgb*=slCabinDetail.r;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=slCabinBump(normal,(slCabinDetail.a-.5)*slCabinDepth);');
 };
 m.customProgramCacheKey=()=>('sl-cabin-hd:'+kind);m.needsUpdate=true;
}
export function enhanceCabinMaterial(m,type){
 const n=(m.name||'').toLowerCase();
 if(type==='interior')physicalSurface(m,'quilt',{tile:7.6,amplitude:.0031,roughness:.43,coat:.13});
 else if(type==='seatInsert')physicalSurface(m,'perforated',{tile:8.1,amplitude:.0034,roughness:.49,coat:.10});
 else if(type==='steer')physicalSurface(m,'leather',{tile:19,amplitude:.0008,roughness:.50,coat:.08});
 else if(type==='dashboard')physicalSurface(m,'leather',{tile:15,amplitude:.001,roughness:.52,coat:.09});
 else if(type==='trim'){
   if(n==='piano'){m.map=null;m.normalMap=null;m.roughness=.16;m.metalness=.23;if('clearcoat' in m){m.clearcoat=.65;m.clearcoatRoughness=.18}}
   else physicalSurface(m,'brushed',{tile:7.4,amplitude:.00038,roughness:.35,metalness:.18,coat:.16});
 }
 else if(type==='headliner'||type==='floor'||type==='belt')physicalSurface(m,'fabric',{tile:type==='headliner'?11:17,amplitude:.0008,roughness:.89});
 else if(n==='screen_edge'){m.roughness=.25;m.metalness=.20;}
 else if(n==='speaker'){m.roughness=.53;m.metalness=.48}
}
function screenAtlas(){
 const cv=document.createElement('canvas');cv.width=3072;cv.height=640;const c=cv.getContext('2d'),W=1024,H=640;
 function rect(x,y,w,h,fill,r=0){c.fillStyle=fill;if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)}
 function txt(s,x,y,size=32,color='#e8f3ff',align='left',weight=500){c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px system-ui,sans-serif';c.fillStyle=color;c.fillText(s,x,y)}
 function line(points,col='#476485',w=2){c.beginPath();for(let i=0;i<points.length;i++)(i?c.lineTo:c.moveTo).call(c,...points[i]);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.stroke()}
 function base(){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#142132');g.addColorStop(1,'#04080e');rect(0,0,W,H,g);rect(0,0,W,5,'#a0c6f4')}
 function gauge(x,y,r,max,unit){
  c.beginPath();c.arc(x,y,r,Math.PI*.74,Math.PI*2.26);c.strokeStyle='#273948';c.lineWidth=16;c.stroke();
  c.beginPath();c.arc(x,y,r,Math.PI*.74,Math.PI*1.17);c.strokeStyle='#a6c8f5';c.lineWidth=12;c.stroke();
  for(let i=0;i<=40;i++){const a=Math.PI*(.74+1.52*i/40),major=i%5===0;line([[x+Math.cos(a)*(r-(major?25:14)),y+Math.sin(a)*(r-(major?25:14))],[x+Math.cos(a)*(r-3),y+Math.sin(a)*(r-3)]],major?'#cce3f8':'#7b8fa4',major?3:1.5);if(major)txt(String(Math.round(max*i/40)),x+Math.cos(a)*(r-48),y+Math.sin(a)*(r-48),19,'#bccede','center')}
  const a=Math.PI*.76;line([[x,y],[x+Math.cos(a)*(r-24),y+Math.sin(a)*(r-24)]],'#ff785b',6);c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fillStyle='#d7e3f3';c.fill();txt(unit,x,y+65,22,'#9eb3c8','center')
 }
 c.save();base();txt('SUNLIGHT',512,50,22,'#e5d09a','center',700);gauge(250,326,205,280,'km/h');gauge(774,326,205,8,'×1000 rpm');txt('0',512,270,76,'#f4f8ff','center',700);txt('km/h',512,324,23,'#aabaca','center');rect(463,386,98,68,'#293949',12);txt('P',512,420,42,'#dcefff','center',700);txt('18.5°',512,555,26,'#c5d6e8','center');c.restore();
 c.save();c.translate(W,0);base();rect(0,0,66,H,'#101925');for(let i=0;i<6;i++){rect(15,35+i*86,36,36,i===0?'#4b8fd9':'#344659',8);txt(['⌂','♫','☷','☎','◉','⚙'][i],33,53+i*86,26,'#ecf6ff','center')}
 rect(66,0,650,H,'#14202a');for(let i=0;i<11;i++){let k=i*67;line([[80,k],[260,k+45],[350,k-15],[700,k+64]],'#354657',5);line([[k+70,0],[k-28,220],[k+105,640]],'#293e4f',4)}
 line([[118,535],[235,400],[356,430],[485,267],[650,160]],'#739abe',13);line([[118,535],[235,400],[356,430],[485,267],[650,160]],'#54a8ff',7);c.beginPath();c.arc(356,430,13,0,Math.PI*2);c.fillStyle='#f3f8ff';c.fill();
 rect(716,0,308,H,'#162331');txt('NAVIGATION',741,49,23,'#93afcc',undefined,700);txt('Studio',741,111,34);txt('2.4 km',741,166,32,'#66b9ff');rect(741,218,251,2,'#526675');txt('MEDIA',741,266,23,'#93afcc',undefined,700);txt('Sunlight Radio',741,323,28);txt('◀     ▷     ▶',741,390,27,'#cceaff');rect(741,460,251,2,'#526675');txt('CLIMATE  22°',741,519,23,'#e8ca8d');c.restore();
 c.save();c.translate(2*W,0);base();txt('SUNLIGHT',512,91,54,'#e9d6a9','center',700);txt('LUXURY LOUNGE',512,158,28,'#abc4df','center');for(let i=0;i<3;i++){rect(89+i*293,236,263,202,'#253b51',22);txt(['♫','◉','☷'][i],221+i*293,305,64,'#d3eafa','center');txt(['MEDIA','COMFORT','SETTINGS'][i],221+i*293,397,27,'#d9e8f8','center',700)}txt('22°     •     22°',512,540,38,'#e8cc9b','center');c.restore();
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function screenGroups(geometry,world){
 const p=geometry.attributes.position,ind=geometry.index,pts=Array.from({length:p.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(world)),parents=pts.map((_,i)=>i);
 function find(i){while(parents[i]!==i){parents[i]=parents[parents[i]];i=parents[i]}return i}
 function join(a,b){a=find(a);b=find(b);if(a!==b)parents[a]=b}
 const seen=new Map();for(let i=0;i<pts.length;i++){const k=pts[i].toArray().map(v=>Math.round(v*1500)).join();if(seen.has(k))join(i,seen.get(k));else seen.set(k,i)}
 for(let i=0;i<(ind?.count??p.count);i+=3){const a=ind?ind.getX(i):i,b=ind?ind.getX(i+1):i+1,c=ind?ind.getX(i+2):i+2;join(a,b);join(a,c)}
 const groups=new Map();pts.forEach((p,i)=>{let k=find(i),g=groups.get(k);if(!g)groups.set(k,g={ids:[],box:new THREE.Box3()});g.ids.push(i);g.box.expandByPoint(p)});
 return {pts,groups:[...groups.values()]};
}
function enhanceScreens(root,steering){
 const tex=screenAtlas(),sw=steering.getWorldPosition(new THREE.Vector3());let count=0;
 root.traverse(n=>{
  if(!n.isMesh||Array.isArray(n.material)||!/^screens$/i.test(n.material?.name||'')||!n.geometry.attributes.position)return;
  const original=n.geometry,p=original.attributes.position;if(p.count<4||p.count>10000)return;
  const {pts,groups}=screenGroups(original,n.matrixWorld),uv=new Float32Array(p.count*2);
  for(const g of groups){const s=g.box.getSize(new THREE.Vector3()),c=g.box.getCenter(new THREE.Vector3());if(s.x<.025||s.y<.025)return;const tile=s.x>.49||c.z<sw.z-.2?2:Math.abs(c.x)>.20?0:1;for(const i of g.ids){const q=pts[i];uv[i*2]=(tile+.012+.976*(g.box.max.x-q.x)/s.x)/3;uv[i*2+1]=.012+.976*(q.y-g.box.min.y)/s.y}}
  const geo=original.clone();geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));n.geometry=geo;const m=n.material;m.map=tex;m.emissiveMap=tex;m.emissive.set('#7a889a');m.emissiveIntensity=.62;m.color.set('#ffffff');m.roughness=.22;m.metalness=0;m.needsUpdate=true;count++;
 });
 if(!count)tex.dispose();
}
// Measured in metres from the actual six GLB meshes (not guessed positions).
const vents={
 offroad:[[.74,1.056,.475,.088,.087,.012],[-.74,1.056,.475,.088,.087,.012],[.12,.905,.534,.088,.087,.012],[-.12,.905,.534,.088,.087,.012]],
 sedan:[[.63,.881,.444,.124,.052,.024],[-.63,.881,.444,.124,.052,.024],[.12,.73,.502,.124,.052,.024],[-.12,.73,.502,.124,.052,.024]],
 hatch:[[.61,.856,.414,.124,.052,.024],[-.61,.856,.414,.124,.052,.024],[.12,.705,.472,.124,.052,.024],[-.12,.705,.472,.124,.052,.024]],
 suv:[[.73,1.001,.483,.124,.052,.024],[-.73,1.001,.483,.124,.052,.024],[.12,.85,.542,.124,.052,.024],[-.12,.85,.542,.124,.052,.024]],
 pickup:[[.753,1.056,.475,.062,.087,.012],[-.753,1.056,.475,.062,.087,.012],[.12,.905,.534,.088,.087,.012],[-.12,.905,.534,.088,.087,.012]],
 van:[[.83,1.095,1.412,.124,.052,.024],[-.83,1.095,1.412,.124,.052,.024],[.12,.945,1.472,.124,.052,.024],[-.12,.945,1.472,.124,.052,.024]]
};
function darkMetal(color,metalness=.4,roughness=.48){return new THREE.MeshStandardMaterial({color,metalness,roughness})}
function mesh(group,geom,mat,x,y,z){const m=new THREE.Mesh(geom,mat);m.position.set(x,y,z);group.add(m);return m}
function augmentVents(root,model){
 const list=vents[model];if(!list)return;
 const group=new THREE.Group();group.name='Atelier_HD_Vents';root.add(group);
 for(const [x,y,z,w,h,d] of list){
  const black=darkMetal(0x080e14,.1,.7),blade=darkMetal(0x252e36,.62,.33),steel=darkMetal(0xb1bec5,.91,.24),accent=new THREE.MeshStandardMaterial({color:0x7899b8,emissive:0x567dab,emissiveIntensity:.75,metalness:.3,roughness:.38});
  const round=Math.abs(w-h)<.014;
  if(round){
   const r=Math.min(w,h)*.403;
   // Recessed turbine fins inside the factory chrome ring.
   mesh(group,new THREE.CircleGeometry(r,48),black,x,y,z-d/2+.003).material.side=THREE.DoubleSide;
   for(let k=0;k<10;k++){const a=k*Math.PI/5;const fin=mesh(group,new THREE.BoxGeometry(r*.74,.004,.006),blade,x+Math.cos(a)*r*.47,y+Math.sin(a)*r*.47,z-d/2-.0009);fin.rotation.z=a+.53}
   mesh(group,new THREE.CircleGeometry(r*.28,24),steel,x,y,z-d/2-.004).material.side=THREE.DoubleSide;
   mesh(group,new THREE.CircleGeometry(r*.16,24),black,x,y,z-d/2-.0046).material.side=THREE.DoubleSide;
   mesh(group,new THREE.TorusGeometry(r*.96,.00065,6,48),accent,x,y,z-d/2-.001);
  }else{
   const wi=w*.80,hi=h*.68;
   mesh(group,new THREE.BoxGeometry(wi,hi,.003),black,x,y,z-d/2+.002);
   for(let k=-2;k<=2;k++)mesh(group,new THREE.BoxGeometry(wi*.97,.002, .005),blade,x,y+k*hi/5,z-d/2-.001);
   mesh(group,new THREE.BoxGeometry(wi*.17,.0035,.006),steel,x,y,z-d/2-.003);
   mesh(group,new THREE.BoxGeometry(wi*.94,.0014,.0015),accent,x,y-hi*.40,z-d/2-.002);
  }
 }
}
function buttonTexture(){
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d');c.fillStyle='#121a22';c.fillRect(0,0,512,128);c.strokeStyle='#415567';c.lineWidth=3;c.strokeRect(5,5,502,118);c.fillStyle='#a6cbe7';c.textAlign='center';c.textBaseline='middle';c.font='bold 52px system-ui';for(let i=0;i<4;i++){c.fillText(['◀','＋','－','☎'][i],64+i*128,64);if(i<3){c.fillStyle='#435265';c.fillRect((i+1)*128-1,15,2,98);c.fillStyle='#a6cbe7'}}const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
function augmentWheel(root,steering){
 const center=steering.getWorldPosition(new THREE.Vector3()),group=new THREE.Group();group.name='Atelier_HD_Steering_Controls';root.add(group);
 const map=buttonTexture();
 for(const side of [-1,1]){
  const x=center.x+side*.116,y=center.y-.004,z=center.z-.016;
  const housing=darkMetal(0x10161b,.1,.55);
  mesh(group,new THREE.BoxGeometry(.072,.034,.007),housing,x,y,z);
  const screen=new THREE.MeshStandardMaterial({map,color:0xffffff,emissive:0x446b9b,emissiveMap:map,emissiveIntensity:.24,roughness:.48,side:THREE.DoubleSide});
  const p=mesh(group,new THREE.PlaneGeometry(.068,.029),screen,x,y,z-.004);p.rotation.y=Math.PI;
 }
}
export function installCabinDetail(root,model,steering){
 if(!steering)return;root.updateMatrixWorld(true);enhanceScreens(root,steering);augmentVents(root,model);augmentWheel(root,steering);
}
