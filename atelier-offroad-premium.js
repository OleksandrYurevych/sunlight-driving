import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Original premium road-style conversion of the CC BY 4.0 Boxy Off-Roader.
// No manufacturer logos or branded geometry are used. The source cabin,
// chassis, doors, glazing, lamps at the rear and naming contract stay intact.
const WHEEL=/^Wheel_(?:FL|FR|RL|RR|Front_L|Front_R|Rear_L|Rear_R)$/i;
const mat=(name,color,metalness=0,roughness=.5,extra={})=>new THREE.MeshStandardMaterial({name,color,metalness,roughness,...extra});
const pbr=(name,color,metalness=.35,roughness=.17)=>new THREE.MeshPhysicalMaterial({name,color,metalness,roughness,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.1});
function mesh(parent,geometry,material,x=0,y=0,z=0,name=''){const o=new THREE.Mesh(geometry,material);o.name=name;o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function box(parent,w,h,d,material,x,y,z,r=.015,name=''){return mesh(parent,new RoundedBoxGeometry(w,h,d,3,Math.min(r,w*.23,h*.23,d*.23)),material,x,y,z,name)}
function torus(parent,r,t,material,x,y,z,axis='z'){const o=mesh(parent,new THREE.TorusGeometry(r,t,10,64),material,x,y,z);if(axis==='x')o.rotation.y=Math.PI/2;else if(axis==='y')o.rotation.x=Math.PI/2;return o}
function cylinder(parent,r1,r2,h,material,x,y,z,axis='z',segments=64,open=false){const o=mesh(parent,new THREE.CylinderGeometry(r1,r2,h,segments,1,open),material,x,y,z);if(axis==='x')o.rotation.z=-Math.PI/2;else if(axis==='z')o.rotation.x=Math.PI/2;return o}
function circle(parent,r,material,x,y,z,axis='z'){const o=mesh(parent,new THREE.CircleGeometry(r,48),material,x,y,z);if(axis==='x')o.rotation.y=Math.PI/2;return o}
function group(parent,name){const g=new THREE.Group();g.name=name;parent.add(g);return g}
function rr(path,x,y,w,h,r){const L=x-w/2,R=x+w/2,B=y-h/2,T=y+h/2;r=Math.min(r,w*.5,h*.5);path.moveTo(L+r,B);path.lineTo(R-r,B);path.quadraticCurveTo(R,B,R,B+r);path.lineTo(R,T-r);path.quadraticCurveTo(R,T,R-r,T);path.lineTo(L+r,T);path.quadraticCurveTo(L,T,L,T-r);path.lineTo(L,B+r);path.quadraticCurveTo(L,B,L+r,B);path.closePath();return path}
function polygon(parent,pts,material,z,depth=.025,bevel=.006,holes=[]){const shape=new THREE.Shape();shape.moveTo(...pts[0]);for(const v of pts.slice(1))shape.lineTo(...v);shape.closePath();for(const h of holes){shape.holes.push(rr(new THREE.Path(),...h))}return mesh(parent,new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:10}),material,0,0,z)}
function grilleBacking(parent,x,y,w,h,z,material){return box(parent,w,h,.036,material,x,y,z,.009)}
function makeMeshGrid(parent,x,y,w,h,z,material){
 const positions=[],indices=[],r=.017,dx=r*1.5,dy=r*Math.sqrt(3);
 function edge(a,b){const vx=b[0]-a[0],vy=b[1]-a[1],len=Math.hypot(vx,vy);if(len<1e-6)return;const nx=-vy/len*.0015,ny=vx/len*.0015,k=positions.length/3;positions.push(a[0]+nx,a[1]+ny,z,a[0]-nx,a[1]-ny,z,b[0]-nx,b[1]-ny,z,b[0]+nx,b[1]+ny,z);indices.push(k,k+1,k+2,k,k+2,k+3)}
 for(let a=x-w/2+r;a<x+w/2-r;a+=dx)for(let b=y-h/2+r+(Math.round((a-x)/dx)%2?dy*.5:0);b<y+h/2-r;b+=dy){for(let j=0;j<6;j++){const u=j*Math.PI/3,v=(j+1)*Math.PI/3;const p=[a+Math.cos(u)*r,b+Math.sin(u)*r],q=[a+Math.cos(v)*r,b+Math.sin(v)*r];if([p,q].every(k=>Math.abs(k[0]-x)<=w/2&&Math.abs(k[1]-y)<=h/2))edge(p,q)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();return mesh(parent,g,material);
}
function ownedBy(n,pattern){for(let p=n;p;p=p.parent)if(pattern.test(p.name||''))return true;return false}
function retainTriangles(o,predicate,removeComponent){
 const g=o.geometry,pos=g.attributes.position;if(!pos||!pos.count||g.morphAttributes.position?.length)return false;
 const points=Array.from({length:pos.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld));
 const idx=g.index,count=idx?.count??pos.count,kept=[];let removed=0;
 // Source mesh primitives merge many disconnected physical pieces. For
 // expedition accessories remove entire connected components, never chop
 // tubes or rack posts at an arbitrary plane.
 let obsolete=null,find=null;
 if(removeComponent){
  const par=Array.from({length:pos.count},(_,i)=>i);find=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};const union=(a,b)=>{par[find(a)]=find(b)},weld=new Map();
  for(let i=0;i<points.length;i++){const key=points[i].toArray().map(x=>Math.round(x*2000)).join(':');if(weld.has(key))union(i,weld.get(key));else weld.set(key,i)}
  for(let i=0;i+2<count;i+=3){const a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,c=idx?idx.getX(i+2):i+2;union(a,b);union(b,c)}
  const components=new Map();for(let i=0;i<points.length;i++){const k=find(i);if(!components.has(k))components.set(k,new THREE.Box3());components.get(k).expandByPoint(points[i])}
  obsolete=new Set([...components].filter(([,box])=>removeComponent(box)).map(([k])=>k));
 }
 for(let i=0;i+2<count;i+=3){const a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,c=idx?idx.getX(i+2):i+2;const q=points[a].clone().add(points[b]).add(points[c]).multiplyScalar(1/3);if((obsolete?.has(find(a)))||predicate(q)){removed++;continue}kept.push(a,b,c)}
 if(!removed)return false;if(!kept.length){o.removeFromParent();return true}
 const map=new Map(),old=[];for(const k of kept)if(!map.has(k)){map.set(k,old.length);old.push(k)}
 const newg=new THREE.BufferGeometry();for(const [name,a] of Object.entries(g.attributes)){if(a.itemSize<1||a.itemSize>4)continue;const out=[];for(const k of old){out.push(a.getX(k));if(a.itemSize>1)out.push(a.getY(k));if(a.itemSize>2)out.push(a.getZ(k));if(a.itemSize>3)out.push(a.getW(k))}newg.setAttribute(name,new THREE.Float32BufferAttribute(out,a.itemSize))}
 newg.setIndex(kept.map(k=>map.get(k)));newg.computeBoundingBox();newg.computeBoundingSphere();o.geometry=newg;return true;
}
function removeOffroadAccessories(root){
 const sub=[];root.traverse(n=>{if(n.isMesh&&n.geometry&&!ownedBy(n,/^(?:Wheel_|Spare_Wheel|Steering_Wheel)/))sub.push(n)});
 for(const n of sub){if(Array.isArray(n.material))continue;const m=String(n.material?.name||'').toLowerCase();
 retainTriangles(n,q=>{
  // Roof rack, ladder rails and expedition accessories, not the cabin shell.
  if(q.y>1.965)return true;
  if(/^(plastic|steel|gap|bolt)$/.test(m)&&Math.abs(q.x)>.79&&q.z>.70&&q.y>1.40)return true;
  if(/^grille_frame$|^mesh_square$/.test(m)&&q.z>1.8)return true;
  // Complete front face replacement, preserving the underlying hood/fenders.
  if(q.z>1.88&&/^(lens|lens_dim|lamp_black|lamp_wall|lamp_chrome|projector|led)$/.test(m))return true;
  if(q.z>1.94&&q.y<.77&&/^(plastic|under|gap|chrome|steel|caliper_red|alu|lens_dim|lamp_amber)$/.test(m))return true;
  if(Math.abs(q.x)>.902&&q.y<.448&&Math.abs(q.z)<.94&&/^(plastic|rubber|under)$/.test(m))return true;
  if(q.z>2.135&&q.y<1.12&&/^(plastic|steel|chrome|bolt)$/.test(m))return true;
  if(q.z<-1.99&&q.y<.78&&/^(plastic|under|gap|chrome|steel|caliper_red|alu)$/.test(m))return true;
  if(/^plate(?:_back)?$/.test(m))return true;
  // Four brake calipers and wheels are now wholly attached to their wheel
  // nodes, so ride-height and rim swaps stay coherent.
  if(/^caliper_grey$/.test(m)&&Math.abs(q.x)>.67&&Math.abs(Math.abs(q.z)-1.43)<.35)return true;
  return false;
 },/^(plastic|gap|steel|paint_grey)$/.test(m)?b=>{
  const a=b.min,z=b.max;
  if(a.y>1.89&&z.y>1.98)return true; // full rack rails, posts and roof cargo
  if(m==='plastic'){
   if(a.x<-.84&&z.x<-.83&&a.y>.89&&z.y>1.87&&a.z>.34&&z.z<1.22)return true; // complete snorkel
   if(a.x>.44&&z.x<.80&&a.y>.70&&a.z<-2.13&&z.z<-1.94)return true; // complete rear expedition ladder
  }
  return false;
 }:null);
 // These original exterior brightwork surfaces are monochrome graphite,
 // not a chrome-plated toy. Preserve their original mesh topology.
 if(m==='chrome'){n.material.color.set('#485057');n.material.metalness=.82;n.material.roughness=.28}
 if(m==='plastic'){n.material.color.set('#41454a');n.material.roughness=.48}
 }
 root.updateMatrixWorld(true);
}
function carbonMaterial(){
 const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#1d2126';ctx.fillRect(0,0,64,64);
 for(let y=0;y<64;y+=8)for(let x=0;x<64;x+=8){const f=(x/8+y/8)%2;ctx.fillStyle=f?'#30343b':'#252a30';ctx.fillRect(x,y,8,8);ctx.fillStyle=f?'#3c4147':'#30353a';if(f)for(let q=0;q<8;q+=2)ctx.fillRect(x+q,y,1,8);else for(let q=0;q<8;q+=2)ctx.fillRect(x,y+q,8,1)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(8,6);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshPhysicalMaterial({name:'Carbon_Weave',color:0x636971,map:t,metalness:.35,roughness:.3,clearcoat:.7,clearcoatRoughness:.17})
}
function premiumTyre(w,r,width,m){
 const a=width/2, profile=[[r*.75,-a*.85],[r*.79,-a*.97],[r*.87,-a],[r*.95,-a*.89],[r*.985,-a*.73],[r,-a*.46],[r,0],[r,a*.46],[r*.985,a*.73],[r*.95,a*.89],[r*.87,a],[r*.79,a*.97],[r*.75,a*.85],[r*.74,a*.75],[r*.74,-a*.75],[r*.75,-a*.85]].map(([x,y])=>new THREE.Vector2(x,y));
 const o=mesh(w,new THREE.LatheGeometry(profile,96),m.tyre);o.rotation.z=-Math.PI/2;
 // Four road tread rows with shallow swept blocks cut by genuine channels;
 // the existing tread selector can replace this "factory" material.
 const positions=[],indices=[],rows=4,N=76,span=width*.72,rw=span/rows;
 function point(x,t,rad){return[x,Math.sin(t)*rad,Math.cos(t)*rad]}
 for(let i=0;i<rows;i++){const x=(i-(rows-1)/2)*rw,sweep=(i<2?-1:1)*.015;
  for(let j=0;j<N;j++){const t=2*Math.PI*(j+(i%2)*.5)/N,a0=t-.033,b=t+.033,half=rw*.44,rr=r-.0015*Math.abs(x)/(span/2),k=positions.length/3;for(const rad of [rr-.003,rr+.0018])for(const [px,az] of [[x-half,a0-sweep],[x+half,a0+sweep],[x+half,b+sweep],[x-half,b-sweep]])positions.push(...point(px,az,rad));for(const tri of [[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]])indices.push(...tri.map(q=>q+k))}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();mesh(w,geo,m.tread);
 for(const side of [-1,1]){torus(w,r*.858,.0019,m.sidewall,side*a*.995,0,0,'x');torus(w,r*.803,.0022,m.sidewall,side*a*.965,0,0,'x')}
}
function premiumWheel(w,front,m){
 // Preserve node name, parent and orientation: local +X is outward on all
 // four wheels (right-side wheels already have the source 180 deg yaw).
 for(const c of [...w.children])w.remove(c);
 const sign=Math.sign(w.position.x)||1;w.position.x=sign*(front?.900:.894);
 const r=.405,width=front?.315:.349,rr=.306;
 premiumTyre(w,r,width,m);
 // Ventilated steel rotor with drilled, dark reliefs and actual caliper body.
 cylinder(w,.225,.225,.026,m.disc,.031,0,0,'x');cylinder(w,.088,.088,.045,m.discHat,.058,0,0,'x');
 torus(w,.224,.0025,m.discEdge,.047,0,0,'x');torus(w,.167,.0017,m.discEdge,.047,0,0,'x');
 {const pos=[],ind=[],steps=9;for(let i=0;i<34;i++){const a=i*Math.PI*2/34;for(const [rad,phase] of [[.184,0],[.205,.043]]){const yy=Math.sin(a+phase)*rad,zz=Math.cos(a+phase)*rad,k=pos.length/3;pos.push(.0475,yy,zz);for(let j=0;j<steps;j++){const th=j*2*Math.PI/steps;pos.push(.0475,yy+.0041*Math.cos(th),zz+.0041*Math.sin(th))}for(let j=0;j<steps;j++)ind.push(k,k+1+j,k+1+(j+1)%steps)}}const drillGeo=new THREE.BufferGeometry();drillGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));drillGeo.setIndex(ind);drillGeo.computeVertexNormals();m.drill.side=THREE.DoubleSide;mesh(w,drillGeo,m.drill,0,0,0,'Drilled_Rotor_Reliefs')}
 box(w,.067,.145,.097,m.caliper,.043,.045,-.201,.012,'Brake_Caliper_Premium');box(w,.058,.113,.045,m.caliper,.043,.045,-.247,.009);
 // Hollow machined barrel; not a solid fake wheel disk. The front face is
 // a complete original forged-style ten-pair multi-spoke design.
 const barrelProf=[[rr*.96,-width*.48],[rr*.99,-width*.43],[rr*.99,width*.42],[rr*.95,width*.46],[rr*.925,width*.39],[rr*.925,-width*.39],[rr*.96,-width*.48]].map(([x,y])=>new THREE.Vector2(x,y));
 const barrel=mesh(w,new THREE.LatheGeometry(barrelProf,96),m.alloyDark);barrel.rotation.z=-Math.PI/2;
 const fa=width*.47;torus(w,rr*.993,.0065,m.alloyPolished,fa,0,0,'x');torus(w,rr*.936,.0048,m.alloyDark,fa-.013,0,0,'x');
 const spokes=group(w,'Factory_Forged_Wheel');spokes.position.x=fa-.023;spokes.rotation.y=Math.PI/2;
 cylinder(spokes,.082,.086,.037,m.alloyDark,0,0,-.010,'z');
 const pairedSpokes=[];for(let i=0;i<10;i++)for(const branch of [-1,1]){
  const sh=new THREE.Shape();sh.moveTo(-.019,.063);sh.quadraticCurveTo(-.016,.136,branch*.037-.010,.276);sh.lineTo(branch*.037+.010,.294);sh.quadraticCurveTo(.013,.142,.019,.069);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:.018,bevelEnabled:true,bevelThickness:.0035,bevelSize:.003,bevelSegments:2,curveSegments:7});g.rotateZ(i*Math.PI/5);pairedSpokes.push(g);
 }const forged=mergeGeometries(pairedSpokes,false);if(forged)mesh(spokes,forged,m.alloy,0,0,0,'Ten_Pair_Forged_Spokes');for(const x of pairedSpokes)x.dispose();
 cylinder(spokes,.045,.045,.016,m.cap,0,0,.014,'z');torus(spokes,.043,.0028,m.alloyPolished,0,0,.024);
 for(let i=0;i<6;i++){const t=i*Math.PI/3;cylinder(spokes,.009,.009,.014,m.bolt,Math.sin(t)*.057,Math.cos(t)*.057,.015,'z',6)}
}
function spareWheel(w,m){
 for(const c of [...w.children])w.remove(c);
 w.position.x=0;const r=.38;premiumTyre(w,r,.28,m);
 cylinder(w,r*.94,r*.94,.095,m.paint,.125,0,0,'x');torus(w,r*.945,.012,m.carbon,.173,0,0,'x');cylinder(w,r*.86,r*.88,.030,m.paint,.173,0,0,'x');torus(w,r*.82,.0025,m.alloyDark,.191,0,0,'x');
}
function flare(root,side,z0,m){
 const g=group(root,'Wide_Fender_Flare'),cy=.405,steps=58,sections=[[.496,.930],[.496,1.065],[.515,1.086],[.555,1.075],[.574,.950]];
 const positions=[],indices=[],N=steps+1;
 for(let a=0;a<sections.length;a++){const [r,x]=sections[a];for(let i=0;i<=steps;i++){const t=-.15+(Math.PI+.30)*i/steps;const y=cy+Math.sin(t)*r,zz=z0+Math.cos(t)*r;const taper=1-.14*Math.pow(Math.abs(i/steps-.5)*2,4);positions.push(side*(.93+(x-.93)*taper),y,zz)}}
 for(let a=0;a<sections.length-1;a++)for(let i=0;i<steps;i++){const p=a*N+i,q=p+N;if(side>0)indices.push(p,p+1,q,p+1,q+1,q);else indices.push(p,q,p+1,p+1,q,q+1)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();mesh(g,geo,m.arch);
 // Fine moulded inner return, revealing the wheel opening and giving the
 // fender a shadow line without inserting a plate across the tyre.
 const path=[];for(let i=0;i<=50;i++){const t=-.13+(Math.PI+.26)*i/50;path.push(new THREE.Vector3(side*(1.071-.02*Math.pow(Math.abs(i/50-.5)*2,4)),cy+Math.sin(t)*.507,z0+Math.cos(t)*.507))}
 mesh(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),50,.006,7,false),m.carbon);
}
function curveBumper(lower){
 // The lower nose is a genuine curved shell: its outside cheeks sweep
 // rearward into the fender flares rather than hanging like a flat panel.
 lower.traverse(o=>{if(!o.isMesh||!o.geometry)return;const g=o.geometry, p=g.attributes.position,n=g.attributes.normal;if(!p)return;o.updateMatrix();const M=o.matrix.clone(),I=M.clone().invert(),N=new THREE.Matrix3().getNormalMatrix(M),NI=new THREE.Matrix3().getNormalMatrix(I),v=new THREE.Vector3(),normal=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);const x=v.x,u=Math.abs(x)/1.06,amount=.108*Math.pow(u,2.6),derivative=.108*2.6/1.06*Math.pow(u,1.6)*Math.sign(x);v.z-=amount;v.applyMatrix4(I);p.setXYZ(i,v.x,v.y,v.z);if(n){normal.fromBufferAttribute(n,i).applyMatrix3(N).normalize();normal.x+=derivative*normal.z;normal.normalize().applyMatrix3(NI).normalize();n.setXYZ(i,normal.x,normal.y,normal.z)}}
 p.needsUpdate=true;if(n)n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()});
}

function front(root,m){
 const g=group(root,'Premium_Front_Fascia'),lower=group(g,'Sculpted_Front_Bumper');
 // Sculpted, paintable shell with through-openings for three recessed intakes.
 const outer=[[-1.06,.405],[-1.045,.637],[-.95,.736],[-.69,.752],[-.53,.696],[.53,.696],[.69,.752],[.95,.736],[1.045,.637],[1.06,.405],[.94,.351],[-.94,.351]];
 polygon(lower,outer,m.paint,2.116,.164,.020,[[0,.526,.94,.218,.025],[-.760,.573,.39,.230,.035],[.760,.573,.39,.230,.035]]);
 for(const [x,y,w,h] of [[0,.526,.945,.222],[-.760,.573,.393,.233],[.760,.573,.393,.233]]){grilleBacking(lower,x,y,w,h,2.236,m.intake);makeMeshGrid(lower,x,y,w*.97,h*.91,2.258,m.mesh)}
 polygon(lower,[[-1.071,.354],[-1.027,.318],[1.027,.318],[1.071,.354],[.985,.391],[-.985,.391]],m.carbon,2.235,.088,.008);
 for(const side of [-1,1]){box(lower,.314,.027,.025,m.led,side*.750,.653,2.286,.007,'LED_Front_Bumper');box(lower,.318,.012,.035,m.dark,side*.750,.679,2.275,.005)}
 // Radiator surround and recessed panel. Thirteen real vertical ribs.
 box(g,1.064,.284,.059,m.carbon,0,.907,2.139,.023,'Radiator_Surround');
 box(g,.988,.229,.045,m.intake,0,.907,2.175,.018);
 makeMeshGrid(g,0,.907,.958,.204,2.198,m.mesh);
 for(let i=-6;i<=6;i++){const x=i*.071, h=.203-.025*Math.pow(Math.abs(i)/6,3);box(g,.025,h,.027,m.grille,x,.908,2.209,.006,'Vertical_Grille_Rib');box(g,.009,h*.92,.007,m.grilleEdge,x+.004,.908,2.226,.002)}
 // Small, original geometric centre medallion, deliberately not an
 // automaker or tuner identity.
 cylinder(g,.046,.046,.012,m.dark,0,.908,2.237,'z');torus(g,.044,.004,m.grilleEdge,0,.908,2.245);
 for(const side of [-1,1]){
  const x=side*.648,y=.884,z=2.141;
  box(g,.268,.260,.073,m.dark,x,y,z,.028,'Headlamp_Housing');
  cylinder(g,.119,.119,.030,m.headBezel,x,y,z+.038,'z');
  cylinder(g,.100,.100,.022,m.intake,x,y,z+.056,'z');
  torus(g,.101,.0058,m.led,x,y,z+.079,'z');
  torus(g,.113,.004,m.grilleEdge,x,y,z+.068,'z');
  cylinder(g,.043,.043,.025,m.projector,x,y,z+.066,'z');
  const optic=mesh(g,new THREE.SphereGeometry(.035,24,16),m.lens,x,y,z+.084);optic.scale.z=.43;
  circle(g,.106,m.lens,x,y,z+.085);
 }
 box(lower,.474,.127,.014,m.dark,0,.561,2.305,.005,'Number_Plate_Frame');
 mesh(lower,new THREE.PlaneGeometry(.448,.111),m.plate,0,.561,2.315,'Premium_Front_Plate');curveBumper(lower);
}
function rear(root,m){
 const g=group(root,'Premium_Rear_Fascia');
 box(g,2.10,.23,.24,m.paint,0,.448,-2.230,.035);
 box(g,1.89,.10,.18,m.carbon,0,.353,-2.295,.014);
 box(g,1.39,.086,.019,m.intake,0,.418,-2.358,.012);
 for(let i=-3;i<=3;i++)box(g,.03,.076,.072,m.carbon,i*.193,.384,-2.372,.004);
 for(const side of [-1,1])box(g,.23,.027,.024,m.redLED,side*.819,.468,-2.362,.005,'LED_Rear_Bumper');
 box(g,.474,.127,.018,m.dark,.34,.582,-2.373,.006);
 const p=mesh(g,new THREE.PlaneGeometry(.448,.111),m.plate,.34,.582,-2.385,'Premium_Rear_Plate');p.rotation.y=Math.PI;
}
function hood(root,m){
 root.updateMatrixWorld(true);const paint=[];root.traverse(o=>{if(o.isMesh&&/^paint/i.test(o.material?.name||'')&&!ownedBy(o,/Wheel_|Spare_Wheel/))paint.push(o)});
 const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0);
 function h(x,z){ray.set(new THREE.Vector3(x,3,z),down);const hit=ray.intersectObjects(paint,false).find(v=>v.point.y<1.5&&v.point.y>.75);return hit?hit.point.y:1.082}
 const g=group(root,'Premium_Hood_Dome');const nx=16,nz=24,vertices=[],index=[];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/nz,x=(u-.5)*.76,z=1.06+v*.77,edge=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);vertices.push(x,h(x,z)+.004+.073*Math.pow(Math.max(0,edge),.76),z)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;index.push(a,b,a+1,a+1,b,b+1)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(index);geo.computeVertexNormals();mesh(g,geo,m.paint);
 for(const side of [-1,1]){const x=side*.260,z=1.475,y=h(x,z)+.046;box(g,.118,.014,.334,m.carbon,x,y,z,.006,'Hood_Vent');for(let j=0;j<6;j++)box(g,.092,.008,.018,m.intake,x,y+.009,z-.127+j*.051,.002)}
}

// Reduce the number of GPU draw calls without losing material slots or
// customization. Only independently authored trim pieces of the same
// material within the same parent are batched; variant groups stay separate.
function batchAuthored(root,materials){
 const parents=[];root.traverse(o=>{if(!o.isMesh&&o.children?.length)parents.push(o)});
 const allowed=new Set(materials);
 for(const parent of parents){const groups=new Map();for(const o of parent.children){if(!o.isMesh||!allowed.has(o.material)||!o.geometry)continue;const key=o.material.uuid+'|'+!!o.geometry.index+'|'+Object.keys(o.geometry.attributes).sort().join(',');(groups.get(key)||groups.set(key,[]).get(key)).push(o)}
  for(const list of groups.values()){if(list.length<2)continue;const geos=list.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix)}),merged=mergeGeometries(geos,false);for(const g of geos)g.dispose();if(!merged)continue;mesh(parent,merged,list[0].material,0,0,0,'Premium_Batched_'+list[0].material.name);for(const o of list){o.removeFromParent();o.geometry.dispose()}}
 }
}

export function installPremiumOffroad(root){
 root.updateMatrixWorld(true);removeOffroadAccessories(root);
 const m={paint:pbr('Paint_Premium',0x191a1e),arch:pbr('Arch_Premium',0x24272b,.30,.25),carbon:carbonMaterial(),dark:mat('Housing_Satin',0x090c10,.28,.43),intake:mat('Air_Intake_Recess',0x030405,.1,.84),mesh:mat('Air_Intake_Mesh',0x32373b,.72,.5,{side:THREE.DoubleSide}),grille:mat('Grille_Vertical_Satin',0x15191d,.76,.28),grilleEdge:mat('Grille_Machined_Edge',0x545b62,.93,.21),headBezel:mat('Optic_Bezel',0x22262c,.83,.22),led:mat('LED_Premium',0xdceaff,.05,.18,{emissive:0xcde8ff,emissiveIntensity:1.35}),redLED:mat('LED_Red_Premium',0x9f1217,0,.28,{emissive:0xe01019,emissiveIntensity:1.05}),lens:new THREE.MeshPhysicalMaterial({name:'Optic_Lens',color:0xcbd8e3,transparent:true,opacity:.19,roughness:.08,metalness:.06,clearcoat:1,depthWrite:false,side:THREE.DoubleSide}),projector:mat('Optic_Projector',0x7d8998,.8,.13),plate:mat('Plate',0xffffff,0,.55),tyre:mat('Tyre',0x151719,0,.82),tread:mat('Tread_Road',0x17191b,0,.92),sidewall:mat('Sidewall_Moulded',0x202326,0,.92),alloyDark:mat('Alloy_Dark',0x15171a,.88,.35),alloy:mat('Alloy_Black',0x30343a,.88,.24),alloyPolished:mat('Alloy_Polished',0x595f64,.95,.19),cap:mat('Cap',0x1f2226,.75,.27),bolt:mat('Bolt_Metal',0x676d73,.95,.25),disc:mat('Disc',0x858b90,.92,.39),discHat:mat('Disc_Hat',0x303338,.82,.39),discEdge:mat('Disc_Edge',0x555b60,.88,.42),drill:mat('Rotor_Drill',0x17191c,.25,.72),caliper:mat('Caliper_Premium',0xb62a29,.37,.32),mirror:pbr('Mirror_Case_Premium',0x18191c,.2,.2),exhaust:mat('Exhaust_Premium',0x969ca0,.95,.23),rubber:mat('Rocker_Grip',0x111416,0,.79),sunroof:new THREE.MeshPhysicalMaterial({name:'Glass_Sunroof',color:0x333c44,roughness:.12,metalness:.15,clearcoat:1})};
 m.arch.side=THREE.DoubleSide;m.tyre.side=THREE.DoubleSide;
 const wheels=[],spares=[];root.traverse(n=>{if(WHEEL.test(n.name))wheels.push(n);if(n.name==='Spare_Wheel')spares.push(n)});
 for(const w of wheels)premiumWheel(w,w.position.z>0,m);for(const w of spares)spareWheel(w,m);
 hood(root,m);front(root,m);rear(root,m);
 for(const side of [-1,1]){
  flare(root,side,1.44,m);flare(root,side,-1.42,m);
  const skirt=group(root,'Side_Skirt_Premium');box(skirt,.272,.095,1.82,m.paint,side*.977,.386,-.010,.014);
  box(skirt,.244,.036,1.72,m.carbon,side*1.010,.350,-.010,.008);
  for(let j=0;j<12;j++)box(skirt,.174,.009,.055,m.rubber,side*1.014,.438,-.756+j*.137,.002);
  // Twin sidepipes ahead of the rear wheel with open cylindrical tips.
  for(const z of [-.853,-.728]){const pipe=cylinder(root,.049,.049,.14,m.exhaust,side*1.015,.341,z,'x',48,true);pipe.material.side=THREE.DoubleSide;torus(root,.046,.005,m.exhaust,side*1.087,.341,z,'x');const d=circle(root,.043,m.intake,side*.957,.341,z,'x');d.material.side=THREE.DoubleSide}
  box(root,.220,.155,.134,m.mirror,side*1.029,1.303,.656,.028,'Mirror_Case_Premium');
  box(root,.135,.011,.016,m.led,side*1.067,1.282,.722,.004,'LED_Mirror_Indicator');
 }
 box(root,.936,.071,.136,m.carbon,0,1.975,.285,.013,'Aerodynamic_Roof_Light_Bar');
 for(const side of [-1,1]){box(root,.378,.035,.013,m.intake,side*.218,1.979,.355,.007);for(let j=0;j<7;j++)box(root,.040,.013,.007,m.led,side*.218-.144+j*.048,1.979,.363,.003,'LED_Roof_Detail')}
 box(root,.69,.012,.62,m.sunroof,0,1.947,-.645,.003,'Sunroof_Premium');
 const factory=group(root,'Kit_Factory'),sport=group(root,'Kit_Sport'),race=group(root,'Kit_Race');
 for(const side of [-1,1]){box(sport,.124,.035,.220,m.carbon,side*.992,.343,2.324,.005);box(race,.148,.043,.260,m.carbon,side*.993,.341,2.338,.005);box(race,.087,.027,.138,m.carbon,side*1.001,.704,2.276,.006)}
 const sf=group(root,'Spoiler_Factory'),ss=group(root,'Spoiler_Sport'),sr=group(root,'Spoiler_Race');
 box(sf,1.53,.057,.17,m.paint,0,1.926,-2.080,.010);
 box(ss,1.56,.071,.245,m.paint,0,1.935,-2.124,.011);
 box(sr,1.62,.069,.260,m.paint,0,1.994,-2.133,.012);for(const x of [-.59,.59])box(sr,.095,.12,.12,m.carbon,x,1.934,-2.105,.008);
 sport.visible=race.visible=ss.visible=sr.visible=false;factory.visible=sf.visible=true;
 // Premium dark glass retains the original transparent mesh and all tint
 // controls; neutral reflection values avoid a toy-like cyan windshield.
 root.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){const n=String(o.material?.name||'').toLowerCase();if(n==='glass'){const original=o.material;o.material=new THREE.MeshPhysicalMaterial({name:original.name,color:original.color.clone(),map:original.map||null,metalness:.05,roughness:.11,clearcoat:1,clearcoatRoughness:.09,transparent:true,opacity:original.opacity,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.18})}}});
 batchAuthored(root,[m.led,m.redLED,m.dark,m.intake,m.mesh,m.grille,m.grilleEdge,m.rubber,m.sidewall,m.discEdge,m.bolt,m.caliper]);
 root.updateMatrixWorld(true);
}
