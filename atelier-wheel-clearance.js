import * as THREE from 'three';

// Narrow only the solid floor/undertray around the actual tyre footprints.
// All source surfaces remain connected; notches are reshaped rather than
// hidden. Brake, hub, damper, spring, exhaust and chassis meshes are untouched.
const MODEL_WHEEL=/^Wheel_(?:FL|FR|RL|RR|Front_L|Front_R|Rear_L|Rear_R)$/i;
const CARCASS=/^tyre$/i;
const UNDER=/^under(?:_|$)/i;
const eps=1e-7;
function tyreBounds(node){
 const b=new THREE.Box3();
 node.traverse(o=>{
  if(!o.isMesh||!o.geometry||Array.isArray(o.material)||!CARCASS.test(o.material?.name||''))return;
  o.geometry.computeBoundingBox();if(o.geometry.boundingBox)b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
 });
 return b.isEmpty()?null:b;
}
function wheelZones(wheelRecords){
 let zones=[];
 for(const w of wheelRecords){
  const b=tyreBounds(w.node);if(!b)continue;
  const c=b.getCenter(new THREE.Vector3()),size=b.getSize(new THREE.Vector3());
  const side=Math.sign(c.x),inner=side>0?b.min.x:-b.max.x,rad=Math.max(size.y,size.z)*.5;
  if(!side||inner<.2||rad<.15||rad>.7||size.x<.08||size.x>.48)continue;
  // 25 mm inboard safety and 35 mm longitudinal margin include tread and
  // all ride-height settings; tyres themselves are never rescaled.
  zones.push({side,limit:inner-.025,lo:b.min.z-.035,hi:b.max.z+.035,ramp:.105});
 }
 return zones;
}
function valueAt(zone,z){
 if(z>=zone.lo&&z<=zone.hi)return [1,0];
 if(z<=zone.lo-zone.ramp||z>=zone.hi+zone.ramp)return [0,0];
 const before=z<zone.lo,t=before?(z-zone.lo+zone.ramp)/zone.ramp:(zone.hi+zone.ramp-z)/zone.ramp;
 return [t*t*(3-2*t),(before?1:-1)*6*t*(1-t)/zone.ramp];
}
function crossing(poly,axis,at){
 let low=[],high=[];
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],av=a.p.getComponent(axis)-at,bv=b.p.getComponent(axis)-at;
  if(av<=eps)low.push(a);if(av>=-eps)high.push(a);
  if((av<-eps&&bv>eps)||(av>eps&&bv<-eps)){
   const t=av/(av-bv),p=a.p.clone().lerp(b.p,t),other=a.other.map((v,k)=>v+(b.other[k]-v)*t);
   const v={p,other};low.push(v);high.push(v);
  }
 }
 return [low,high].filter(p=>p.length>=3);
}
const get=(a,i,k)=>[a.getX(i),a.itemSize>1?a.getY(i):0,a.itemSize>2?a.getZ(i):0,a.itemSize>3?a.getW(i):0][k];
function reshape(o,zones){
 const geo=o.geometry,at=geo.attributes.position;
 if(!at||!at.count||geo.morphAttributes.position?.length)return false;
 const mat=o.matrixWorld,inv=mat.clone().invert(),normalToWorld=new THREE.Matrix3().getNormalMatrix(mat),normalToLocal=new THREE.Matrix3().getNormalMatrix(inv);
 const points=Array.from({length:at.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(at,i).applyMatrix4(mat));
 const ext={1:0,'-1':0};for(const p of points)ext[Math.sign(p.x)||1]=Math.max(ext[Math.sign(p.x)||1],Math.abs(p.x));
 let active=zones.filter(z=>ext[z.side]>z.limit+.005&&points.some(p=>z.side*p.x>z.limit&&p.z>=z.lo-z.ramp&&p.z<=z.hi+z.ramp));
 // A long-spanning face may cross a wheel opening without any original
 // vertices inside it. Include all intersecting Z extents as well.
 const bounds=new THREE.Box3().setFromPoints(points);
 for(const z of zones)if(!active.includes(z)&&ext[z.side]>z.limit+.005&&bounds.min.z<z.hi+z.ramp&&bounds.max.z>z.lo-z.ramp)active.push(z);
 if(!active.length)return false;
 const anchors={};for(const side of [-1,1]){const a=active.filter(z=>z.side===side);anchors[side]=a.length?Math.min(...a.map(z=>z.limit))*.72:0}
 const cutZ=[...new Set(active.flatMap(z=>[z.lo,z.hi,...[.25,.5,.75,1].flatMap(f=>[z.lo-z.ramp*f,z.hi+z.ramp*f])]).map(x=>Math.round(x*1e6)/1e6))].sort((a,b)=>a-b);
 const cuts=[{axis:0,at:-anchors[-1]},{axis:0,at:anchors[1]},...cutZ.map(at=>({axis:2,at}))];
 const attrs=Object.entries(geo.attributes).filter(([name,a])=>name!=='position'&&a.itemSize>=1&&a.itemSize<=4);
 const offsets={};let count=0;for(const [name,a] of attrs){offsets[name]=count;count+=a.itemSize}
 const otherArrays=Object.fromEntries(attrs.map(([name])=>[name,[]])),position=[];
 const index=geo.index,vertices=Array.from({length:at.count},(_,i)=>({p:points[i],other:attrs.flatMap(([,a])=>Array.from({length:a.itemSize},(_,k)=>get(a,i,k)))}));
 function emit(v){
  let p=v.p.clone(),side=Math.sign(p.x)||1,u=Math.abs(p.x),anchor=anchors[side],k=0,kz=0;
  if(anchor>0&&u>anchor){
   for(const z of active){if(z.side!==side)continue;
    const [a,deriv]=valueAt(z,p.z),ratio=(ext[side]-z.limit)/(ext[side]-anchor),reduction=a*ratio;
    if(reduction>k){k=reduction;kz=deriv*ratio}
   }
  }
  const dx=1-k,dxz=-side*(u-anchor)*kz;
  if(k>0)p.x=side*(u-(u-anchor)*k);
  const local=p.applyMatrix4(inv);position.push(local.x,local.y,local.z);
  for(const [name,a] of attrs){
   const offset=offsets[name];let values=v.other.slice(offset,offset+a.itemSize);
   if(name==='normal'&&a.itemSize===3){
    const n=new THREE.Vector3(...values).applyMatrix3(normalToWorld).normalize();
    n.set(n.x/dx,n.y,n.z-dxz*n.x/dx).normalize().applyMatrix3(normalToLocal).normalize();
    values=[n.x,n.y,n.z];
   }
   otherArrays[name].push(...values);
  }
 }
 for(let i=0;i<(index?.count??at.count);i+=3){
  const tri=[vertices[index?index.getX(i):i],vertices[index?index.getX(i+1):i+1],vertices[index?index.getX(i+2):i+2]];
  if(tri.some(v=>!v))continue;
  let polys=[tri];
  // Subdivide only triangles crossing a deformation boundary; this preserves
  // narrow wheel pockets even when the original floor is one long triangle.
  for(const cut of cuts){
   const next=[];for(const poly of polys){const coords=poly.map(v=>v.p.getComponent(cut.axis));
    if(Math.min(...coords)<cut.at-eps&&Math.max(...coords)>cut.at+eps)next.push(...crossing(poly,cut.axis,cut.at));else next.push(poly)
   }polys=next;
  }
  for(const poly of polys)for(let k=1;k+1<poly.length;k++){const a=poly[0],b=poly[k],c=poly[k+1];if(b.p.clone().sub(a.p).cross(c.p.clone().sub(a.p)).lengthSq()<1e-15)continue;emit(a);emit(b);emit(c)}
 }
 if(position.length<9||position.some(x=>!Number.isFinite(x)))return false;
 const result=new THREE.BufferGeometry();result.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
 for(const [name,a] of attrs)result.setAttribute(name,new THREE.Float32BufferAttribute(otherArrays[name],a.itemSize));
 if(!result.attributes.normal)result.computeVertexNormals();
 result.computeBoundingBox();result.computeBoundingSphere();o.geometry=result;
 o.userData.atelierWheelClearance=true;
 return true;
}
export function fixUndertrayClearance(root,wheelRecords){
 root.updateMatrixWorld(true);const zones=wheelZones(wheelRecords);
 if(!zones.length)return 0;let changed=0;
 root.traverse(o=>{
  if(!o.isMesh||!o.geometry||Array.isArray(o.material)||!UNDER.test(o.material?.name||'')||o.userData.atelierWheelClearance)return;
  for(let n=o.parent;n;n=n.parent)if(MODEL_WHEEL.test(n.name||'')||/^Spare_Wheel$/i.test(n.name||''))return;
  if(reshape(o,zones))changed++;
 });
 root.updateMatrixWorld(true);return changed;
}

// Keep the original two-tone machining of factory alloys when the user
// chooses a colour; a single flat colour on every surface looks plastic.
export function applyRealisticRimFinish(entries,colour){
 for(const a of entries||[]){
  if(!a.m?.color)continue;
  const n=String(a.m.name||'').toLowerCase(),c=new THREE.Color(colour);
  let shade=1,metalness=.83,roughness=.28;
  if(/dark|barrel/.test(n)){shade=.44;metalness=.82;roughness=.39}
  else if(/polished|gun|chrome/.test(n)){shade=.98;metalness=.93;roughness=.18}
  else if(/black/.test(n)){shade=.82;metalness=.83;roughness=.32}
  else if(n==='cap'){shade=.66;metalness=.70;roughness=.30}
  a.m.color.copy(c.multiplyScalar(shade));a.m.metalness=metalness;a.m.roughness=roughness;
 }
}
export function makeDetailedRim(w,style,root,colour,model){
 const wheel=w.node;wheel.updateMatrixWorld(true);
 const tyre=tyreBounds(wheel),rimBox=new THREE.Box3();
 if(!tyre)return null;
 wheel.traverse(o=>{
  if(!o.isMesh||!o.geometry||Array.isArray(o.material)||!/^alloy|^rim|^cap$/i.test(o.material?.name||''))return;
  o.geometry.computeBoundingBox();if(o.geometry.boundingBox)rimBox.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
 });
 if(rimBox.isEmpty())return null;
 const size=rimBox.getSize(new THREE.Vector3()),tc=tyre.getCenter(new THREE.Vector3()),ws=wheel.getWorldScale(new THREE.Vector3()),inv=1/Math.max(1e-6,Math.abs(ws.y));
 const radius=Math.min(size.y,size.z)*.5*inv;
 if(!Number.isFinite(radius)||radius<.10||radius>.45)return null;
 const side=tc.x>=root.getWorldPosition(new THREE.Vector3()).x?1:-1;
 const center=tc.clone();center.x=side>0?rimBox.max.x:rimBox.min.x;
 const grp=new THREE.Group();grp.name='Atelier_Custom_Rim';grp.position.copy(wheel.worldToLocal(center));
 const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(side,0,0));
 grp.quaternion.copy(wheel.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q));
 const alloy=new THREE.MeshStandardMaterial({color:colour,metalness:.87,roughness:.25});
 const inside=new THREE.MeshStandardMaterial({color:'#252a30',metalness:.79,roughness:.37,side:THREE.DoubleSide});
 const boltMetal=new THREE.MeshStandardMaterial({color:'#5a6067',metalness:.93,roughness:.24});
 const rr=radius,depth=Math.min(size.x*inv*.86,rr*.9);
 function make(geometry,material,x=0,y=0,z=0){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);grp.add(o);return o}
 // Real hollow wheel barrel, not a cosmetic filled brake disc. The original
 // GLB brake rotors, calipers, and pads remain visible behind the new spokes.
 const profile=[[.89,-depth/rr],[.925,-depth/rr*.87],[.965,-depth/rr*.28],[.965,-.039],[.93,-.006],[.89,0]].map(([x,y])=>new THREE.Vector2(x*rr,y*rr));
 const barrel=make(new THREE.LatheGeometry(profile,72),inside);barrel.rotation.x=Math.PI/2;
 make(new THREE.TorusGeometry(rr*.965,rr*.024,12,80),alloy);
 const hub=make(new THREE.CylinderGeometry(rr*.255,rr*.273,rr*.125,48),alloy,0,0,-rr*.018);hub.rotation.x=Math.PI/2;
 const sport=style==='sport',spokes=sport?10:6;
 const s=new THREE.Shape(),a=sport?.042:.102,b=sport?.032:.070,sweep=sport?.045:.035;
 s.moveTo(-a*rr,rr*.22);s.quadraticCurveTo(-a*.8*rr,rr*.54,(-b+sweep)*rr,rr*.89);
 s.lineTo((b+sweep)*rr,rr*.91);s.quadraticCurveTo(a*rr,rr*.54,a*rr,rr*.22);s.closePath();
 const spokeGeo=new THREE.ExtrudeGeometry(s,{depth:rr*.055,bevelEnabled:true,bevelThickness:rr*.012,bevelSize:rr*.014,bevelSegments:3,curveSegments:10,steps:1});
 for(let i=0;i<spokes;i++){const spoke=make(spokeGeo,alloy,0,0,-rr*.058);spoke.rotation.z=2*Math.PI*i/spokes}
 const lugCount=['offroad','pickup','van'].includes(model)?6:5;
 for(let i=0;i<lugCount;i++){
  const t=2*Math.PI*i/lugCount,px=rr*.172*Math.cos(t),py=rr*.172*Math.sin(t);
  const lug=make(new THREE.CylinderGeometry(rr*.042,rr*.042,rr*.032,6),boltMetal,px,py,rr*.054);lug.rotation.x=Math.PI/2;
 }
 grp.userData.atelierAlloy=alloy;wheel.add(grp);return grp;
}
