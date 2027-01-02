(()=>{'use strict';
const ITEMS=window.SLAutoLifehacksExpansion?.items;if(!Array.isArray(ITEMS)||ITEMS.length!==168)return;
const MOTIFS=[["rear-glass","side-glass","mirror","headlamp","camera","roof"],["seal","handle","fuel-flap","plug-flap","tailgate","fold-mirror"],["bridge","tree-road","hill","mountain","snow","ice-rain"],["childseat","coolant","chain","tire","ev","brush"],["motorway","tunnel","bridge","curve","pin","shoulder"],["smoke","fuel","temperature","brake","steering","electric"],["triangle","vest","phone","sos","torch","medical"],["tow-point","tow","phone","ev","gear","trailer"],["brake-lamp","signal","hazard","reverse-lamp","fog-lamp","plate"],["bulge","valve","tread","puncture","rim","spare"],["oil","hose","brake-fluid","washer","fuel","steering-fluid"],["horn","buckle","child-lock","parking-brake","demist","latch"],["filter","cabin-filter","timing-belt","belt","spark","pads"],["tire-size","speed","load","axle","direction","torque"],["brake-pull","vibration","spring","pads","dim","demist"],["bumper","cracked-glass","mirror","seal","plate","hood"],["steering","buckle","powerbank","spray","camera","medicine"],["leaf","rain","splash","metal","puddle","marking"],["bridge","truck","motorway","roofbox","trailer","van"],["sap","bird","salt","pollen","bug","sensor"],["fuel","ev","accessible","map","rain","moon"],["childseat","seatbelt","headrest","airbag","pet","wheelchair"],["parking","person","bicycle","sensor","trailer","garage"],["voice","message","food","music","chat","phone"],["school","cone","bicycle","motorcycle","ambulance","merge"],["groceries","bottle","toolbox","luggage","pet","roofrack"],["pressure","escape","torch","beacon","cable","map"],["camera","blindspot","cruise","lane","pressure","limit"]];
const P=(d,fill='none',stroke='#96d9ed',sw=3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
const R=(x,y,w,h,rx=5,fill='#22445d',stroke='#9cdaed',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const C=(x,y,r,fill='none',stroke='#9cdaed',sw=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const E=(x,y,rx,ry,fill='none',stroke='#9cdaed',sw=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const A='#ffd27c',B='#78e3d9',D='#142e43',F='#eb7770',W='#d9eff5';
const G=(s,x=0,y=0,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+s+'</g>';
const check=()=>C(50,50,34,'#173f49',B,2)+P('M33 50l11 11 24-26','none',B,7);
const caution=()=>P('M50 12L90 84H10Z','#493c2a',A,4)+P('M50 35v22M50 69v1','none',A,6);
const snow=()=>[0,60,120].map(a=>'<g transform="rotate('+a+' 50 50)">'+P('M50 10v80M42 19l8 8 8-8M42 81l8-8 8 8','none',B,4)+'</g>').join('')+C(50,50,4,B,'none',0);
const drop=()=>P('M50 10C44 25 23 44 23 64a27 27 0 0 0 54 0C77 44 56 25 50 10Z','#23607c',W,3);
const cloud=()=>P('M20 57a18 18 0 0 1 12-32 24 24 0 0 1 44 2 16 16 0 0 1 4 30Z','#3d6681',W,3);
const lightning=()=>P('M53 5L21 55h25l-6 39 39-55H54Z',A,'#e7aa4b',2);
const flame=()=>P('M50 7C69 25 56 39 72 34c15 18 14 41-5 52-23 14-51-5-50-26 1-14 15-22 15-36 9 5 12 14 10 20C51 36 55 20 50 7Z','#ed8050',A,3);
const road=(mode='straight')=>{let p=mode==='curve'?'M15 100Q10 45 73 0L94 22Q40 57 51 100Z':mode==='hill'?'M0 100L93 8 100 35 50 100Z':'M10 100L35 0H65L90 100Z';return P(p,'#344b5b',W,2)+P(mode==='curve'?'M33 97Q23 51 84 12':mode==='hill'?'M27 97L96 20':'M50 100V0','none',A,3).replace('/>',' stroke-dasharray="12 9"/>')};
const car=(highlight)=>{let s=R(27,8,46,84,18,'#294b62',W,3)+R(33,23,34,20,6,'#133449',W,2)+R(34,59,32,17,5,'#133449',W,2)+R(21,17,7,13,2,D,W,1)+R(72,17,7,13,2,D,W,1)+R(22,61,7,13,2,D,W,1)+R(71,61,7,13,2,D,W,1); const points={"rear-glass":[50,67,18,8],"side-glass":[31,47,7,13],mirror:[22,29,7,7],headlamp:[41,13,8,5],camera:[50,86,6,6],roof:[50,47,17,10],seal:[29,48,5,18],handle:[28,50,4,5],"fuel-flap":[71,68,5,5],"plug-flap":[71,25,5,5],tailgate:[50,81,15,8],"fold-mirror":[78,29,7,7],"brake-lamp":[33,82,7,5],signal:[70,14,6,5],hazard:[50,47,7,7],"reverse-lamp":[67,82,6,5],"fog-lamp":[35,86,6,4],plate:[50,90,9,3],bumper:[50,91,19,5],"cracked-glass":[50,32,16,8],hood:[50,17,15,7],"tow-point":[50,92,6,5],"brake-pull":[27,61,6,14],dim:[40,13,7,5],sensor:[50,91,7,4]};if(points[highlight]){const [x,y,rx,ry]=points[highlight];s+=E(x,y,rx,ry,'#e2aa4b33',A,3)+C(x,y,2,A,'none',0);if(highlight==='cracked-glass')s+=P('M50 28l-5 5 9 4-4 4','none',F,2);if(highlight==='hazard')s+=P('M50 41l6 10H44Z',F,A,2)}return s};
const tire=()=>C(50,50,39,'#101c29',W,4)+C(50,50,22,'#284d67',B,3)+C(50,50,8,D,W,2)+[0,45,90,135,180,225,270,315].map(a=>'<g transform="rotate('+a+' 50 50)">'+P('M49 12l-5 8 4 8','none','#7baac0',2)+'</g>').join('');
const gauge=()=>P('M10 76a40 40 0 0 1 80 0Z','#21485f',W,3)+P('M50 72L73 40','none',A,5)+C(50,72,6,A,'none',0)+[0,45,90,135,180].map(a=>'<g transform="rotate('+a+' 50 72)">'+P('M50 35v10','none',B,3)+'</g>').join('');
const seat=()=>P('M22 17q13-10 27 4v38h29v15H39Q22 73 22 58Z','#31566e',W,3)+R(39,9,24,16,5,D,W,2)+P('M30 72v12M72 74v10','none',W,4);
const phone=()=>R(29,7,43,86,9,D,W,4)+R(35,17,31,59,3,'#315e79',B,2)+C(50,84,3,W,'none',0);
const person=()=>C(49,18,11,'#6ec7d6',W,2)+P('M50 31v30M26 46l24-9 24 9M50 60L32 90M50 60l18 30','none',W,6);
const bag=()=>R(20,34,60,52,8,'#39576b',A,3)+P('M36 34V20h28v14M30 53h40','none',W,4);
const box=()=>P('M18 30l32-14 32 14v48L50 92 18 78Z','#35556a',W,3)+P('M18 30l32 14 32-14M50 44v48','none',A,3);
const bottle=()=>R(38,10,24,14,3,A,W,2)+P('M37 23h26l6 12v47q0 7-7 7H38q-7 0-7-7V35Z','#2e6072',W,3)+R(35,47,30,20,2,'#72d7cf','none',0);
const lock=()=>R(25,42,50,40,8,D,A,3)+P('M34 42V29a16 16 0 0 1 32 0v13','none',W,5)+C(50,57,5,A,'none',0)+P('M50 58v13','none',A,4);
const thermometer=()=>R(42,9,16,62,8,D,W,3)+C(50,77,15,F,W,3)+P('M50 23v49M62 24h9M62 39h9M62 54h9','none',F,4);
const plug=()=>P('M27 28h45v18Q72 65 50 67v23M35 28V10M64 28V10','none',B,7)+R(26,28,48,32,7,'#29536b',W,3);
const steering=()=>C(50,50,42,D,W,5)+C(50,50,14,A,W,3)+P('M12 45h23M65 45h23M50 64v27','none',W,6);
const brake=()=>C(50,50,34,D,W,4)+P('M19 22Q-3 50 19 78M81 22Q103 50 81 78','none',F,5)+P('M50 28v29M50 69v2','none',F,6);
const camera=()=>R(14,30,72,49,9,D,W,4)+R(24,21,18,9,3,A,W,2)+C(54,54,18,'#164158',B,4)+C(54,54,7,W,'none',0);
const mirror=()=>E(48,45,35,22,'#23516b',W,4)+P('M19 60L7 77h27','none',A,4)+P('M36 38l26 10','none',B,3);
const map=()=>P('M10 20l25-9 30 9 25-9v69L65 90 35 80 10 90Z','#26465b',W,3)+P('M35 11v69M65 20v70M19 66l19-20 22 13 21-25','none',A,3).replace('/>',' stroke-dasharray="6 4"/>')+C(80,34,5,B,W,2);
const wheel=()=>C(50,50,38,D,W,4)+C(50,50,12,'#37596a',W,3)+[0,60,120,180,240,300].map(a=>'<g transform="rotate('+a+' 50 50)">'+P('M50 14v23','none',B,4)+'</g>').join('');
const trailer=()=>R(7,37,69,35,5,'#345b70',W,3)+P('M76 55h17l5 8','none',A,4)+C(23,76,10,D,W,3)+C(62,76,10,D,W,3);
const van=()=>P('M8 22h55l26 26v27H8Z','#315b72',W,3)+R(60,33,17,20,3,D,B,2)+C(25,78,11,D,W,3)+C(72,78,11,D,W,3);
const lamp=()=>P('M30 17Q13 50 30 83h23V17Z','#34617a',W,3)+P('M63 24l27-8M63 45h30M63 66l27 8','none',A,4);
const bracket=()=>R(18,24,64,55,12,D,W,3)+P('M29 58l14-16 12 12 17-17','none',B,4);
const wrench=()=>P('M20 11a24 24 0 0 0 8 35l37 41q9 9 17 1t-1-17L44 34a24 24 0 0 0-5-26L28 21Z','#536c7f',W,3)+C(75,80,4,'none',A,2);
const filter=()=>R(15,17,70,66,8,D,W,3)+[22,32,42,52,62,72].map(x=>P('M'+x+' 24v52','none',A,4)).join('');
const belt=()=>E(50,50,23,40,'none',W,9)+C(50,18,12,D,B,3)+C(50,82,12,D,B,3);
const diag={};
for(const k of Object.keys({ "rear-glass":1,"side-glass":1,"mirror":1,headlamp:1,camera:1,roof:1,seal:1,handle:1,"fuel-flap":1,"plug-flap":1,tailgate:1,"fold-mirror":1,"tow-point":1,"brake-lamp":1,signal:1,hazard:1,"reverse-lamp":1,"fog-lamp":1,plate:1,bumper:1,"cracked-glass":1,hood:1,"brake-pull":1,dim:1,sensor:1}))diag[k]=()=>car(k==='handle'?'handle':k);
Object.assign(diag,{
bridge:()=>road()+P('M0 61h100M8 61V34q42-32 84 0v27M20 61V43M80 61V43','none',B,4),
'tree-road':()=>road()+P('M9 12L0 41h19ZM89 15l-12 32h23Z','#437f70',W,2),
hill:()=>road('hill')+P('M14 28l24-17 15 10','none',B,4),
mountain:()=>P('M0 87l35-67 22 35 15-35 28 67Z','#325772',W,3)+P('M27 36l8-16 8 15M66 35l6-15 8 20','none',B,4)+G(road('curve'),23,49,.49),
snow, 'ice-rain':()=>cloud()+G(drop(),6,53,.35)+G(snow(),56,53,.38),
childseat:()=>seat()+C(55,27,9,A,W,2)+P('M43 40l24 27M66 40L45 68','none',A,4),
coolant:()=>bottle()+G(snow(),65,59,.37),
chain:()=>tire()+[0,60,120,180,240,300].map(a=>'<g transform="rotate('+a+' 50 50)">'+P('M32 20h36','none',A,4)+'</g>').join(''),
tire,ev:()=>G(car('plug-flap'),0,3,.84)+G(plug(),58,40,.46),
brush:()=>P('M14 80L75 17','none',A,9)+R(14,64,38,17,3,D,W,3)+[17,24,31,38,45].map(x=>P('M'+x+' 81v12','none',B,3)).join(''),
motorway:()=>road()+G(car('hazard'),38,43,.48),
tunnel:()=>P('M8 86V43a42 42 0 0 1 84 0v43Z','#29475d',W,5)+G(road(),23,30,.55)+G(car('hazard'),39,58,.34),
curve:()=>road('curve')+G(car('hazard'),34,55,.38),
pin:()=>map()+P('M65 6a17 17 0 0 1 17 17c0 10-17 26-17 26S48 33 48 23A17 17 0 0 1 65 6Z',A,W,2)+C(65,23,5,D,'none',0),
shoulder:()=>road()+P('M16 60h15M14 70h12M8 80h13','none',F,3)+G(car('hazard'),5,53,.38),
smoke:()=>G(car('hood'),2,31,.72)+G(cloud(),36,0,.67)+P('M53 62q-12-10 2-21q10-13-1-23','none',W,4),
fuel:()=>R(15,18,48,65,6,D,W,3)+R(23,26,33,23,3,'#356780',B,2)+P('M64 34h12l9 18v20q0 12-10 12t-10-12V60','none',A,4)+G(drop(),41,49,.38),
temperature:thermometer,brake,steering,electric:()=>lightning()+G(flame(),53,52,.45),
triangle:caution,vest:()=>P('M15 20l25-9 10 20 10-20 25 9-8 71H23Z','#e0b654',W,3)+P('M24 52h52M24 70h52','none',W,9),
phone,sos:()=>R(13,22,74,58,14,D,W,4)+C(50,51,19,F,A,3)+P('M50 39v14M50 62v2','none',W,5),
torch:()=>P('M14 33h26l35-13v60L40 67H14Z','#356178',W,3)+P('M75 28l19-9M75 50h23M75 72l19 9','none',A,4),
medical:()=>R(13,31,74,54,8,'#294e60',W,3)+P('M36 31V20h28v11','none',W,4)+P('M50 42v30M35 57h30','none',F,10),
tow:()=>van()+P('M43 18l27-7 7 20M77 31v17','none',A,4)+C(77,51,6,'none',A,3),
gear:()=>C(50,50,35,D,W,5)+[0,60,120,180,240,300].map(a=>'<g transform="rotate('+a+' 50 50)">'+R(43,4,14,16,1,A,W,2)+'</g>').join('')+C(50,50,13,B,W,3),
trailer,van,bulge:()=>tire()+E(87,59,8,14,'#8e4644',F,3),
valve:()=>tire()+P('M79 78l13 12','none',A,6)+R(88,85,11,7,3,A,W,1),
tread:()=>R(21,7,58,86,20,D,W,3)+[15,31,47,63,79].map(y=>P('M28 '+y+'l22 8 22-8','none',A,4)).join(''),
puncture:()=>tire()+P('M79 20l-9 26M73 19l13 4','none',F,5),
rim:wheel,spare:()=>G(tire(),4,2,.92)+G(check(),61,60,.39),
oil:()=>P('M17 39h40l15-17 8 6-9 22-6 34H17Z','#345c72',W,3)+P('M23 39V21h32v18','none',W,5)+G(drop(),48,50,.35),
hose:()=>P('M12 24h23q13 0 13 14v28q0 10 15 10h24','none',B,12)+R(8,17,12,14,2,A,W,2)+R(84,69,12,14,2,A,W,2)+G(drop(),44,42,.36),
'brake-fluid':()=>G(bottle(),0,0,.84)+G(brake(),54,40,.48),
washer:()=>R(17,33,61,54,10,'#23536a',W,3)+P('M35 33V17h16v16M27 57q17-20 38 0M29 67h38','none',B,4)+G(drop(),71,43,.25),
'steering-fluid':()=>G(bottle(),0,0,.84)+G(steering(),52,43,.5),
horn:()=>P('M17 33h32l28-20v74L49 67H17Z','#2e5f78',W,3)+P('M84 27q18 23 0 46M91 16q25 34 0 68','none',A,3),
buckle:()=>R(35,8,30,49,7,D,W,3)+R(23,43,54,45,8,'#31586c',W,3)+R(33,49,34,15,3,F,A,2),
'child-lock':()=>G(lock(),0,0,.8)+G(person(),54,48,.45),
'parking-brake':()=>C(50,50,34,'#253c4d',A,4)+P('M18 21Q-3 50 18 79M82 21Q103 50 82 79','none',W,4)+P('M42 73V27h17q16 0 16 16T59 59H42','none',A,6),
demist:()=>P('M15 24h70l9 57H6Z','#284e65',W,3)+[29,50,71].map(x=>P('M'+x+' 68q-9-12 0-24t0-18M'+(x-5)+' 31l5-6 5 6','none',B,3)).join(''),
latch:()=>R(20,15,60,70,7,D,W,3)+P('M35 42h30q12 0 12 12v12H55V54H35Z','#456d7a',A,3)+C(39,48,4,W,'none',0),
filter,'cabin-filter':()=>G(filter(),4,4,.85)+P('M52 91h38M80 82l10 9-10 9','none',B,3),
'timing-belt':()=>belt()+P('M33 20l34 62','none',A,2),
belt,spark:()=>P('M43 10h14v26l13 10-11 28-9 19-9-19-11-28 13-10Z','#587889',W,3)+P('M30 48h40M35 55h30M40 62h20M49 91l16 1','none',A,3),
pads:()=>P('M14 22q36-20 72 0v53q-36 18-72 0Z','#536d7c',W,3)+R(26,35,48,40,10,D,A,3)+C(50,53,9,'none',B,3),
'tire-size':()=>tire()+P('M10 96h80M15 92l-5 4 5 4M85 92l5 4-5 4','none',A,3),
speed:gauge,load:()=>box()+P('M50 11v33M43 17l7-7 7 7','none',A,4),
axle:()=>G(tire(),0,24,.5)+G(tire(),50,24,.5)+P('M25 49h50','none',A,5),
direction:()=>tire()+P('M77 24q26 22 7 49M75 68l9 5 2-11','none',A,4),
torque:wrench,vibration:()=>steering()+P('M5 15l8 8-8 8M90 15l-8 8 8 8','none',A,4),
spring:()=>P('M27 12h46M27 88h46M50 12v9l-23 7 46 9-46 9 46 9-46 9 23 7v17','none',W,6),
powerbank:()=>R(27,13,46,73,8,D,W,4)+G(lightning(),33,27,.35)+P('M39 82h22','none',B,4),
spray:()=>bottle()+P('M50 10V5h22M78 7l13-3M78 13l13 3','none',B,3),
medicine:()=>R(26,18,48,65,9,'#32566d',W,3)+R(23,9,54,14,4,A,W,2)+P('M50 40v25M37 52h26','none',B,7),
leaf:()=>P('M13 80Q15 8 91 10Q91 82 13 80Z','#3d7865',W,3)+P('M13 80L73 27M41 55l-5-17M50 47l20 3','none',A,3)+G(drop(),63,56,.37),
rain:()=>cloud()+[18,42,66].map(x=>G(drop(),x,55,.28)).join(''),
splash:()=>G(car('side-glass'),0,14,.75)+P('M50 80Q62 39 82 60Q70 66 94 48M54 90q19-10 43-9','none',B,4),
metal:()=>E(50,67,45,22,'#466478',W,4)+P('M20 65h60M30 55l40 24M70 55L30 79','none',A,3)+G(drop(),43,4,.45),
puddle:()=>E(49,79,47,14,'#277790',B,3)+G(person(),30,0,.82)+P('M11 72q18-10 30 0M60 74q22-12 34 0','none',W,3),
marking:()=>road()+P('M9 76h36M55 76h36M23 41h21M56 41h21','none',W,6),
truck:()=>van()+R(8,14,54,63,2,'#2f5971',W,3),
roofbox:()=>car('roof')+R(39,36,22,29,8,A,W,2),
sap:()=>G(diag['tree-road'](),0,0,.7)+G(drop(),53,44,.5),
bird:()=>P('M13 51Q27 30 50 48Q73 30 87 51M35 50q15 15 30 0','none',W,5)+G(drop(),37,56,.4),
salt:()=>[0,1,2,3,4,5].map((i)=>P('M'+(15+(i%3)*28)+' '+(18+Math.floor(i/3)*39)+'l10 10-10 10-10-10Z',i%2?W:A,B,2)).join(''),
pollen:()=>R(12,23,76,55,8,D,W,3)+[0,1,2,3,4,5,6,7].map(i=>C(23+(i*19)%59,31+(i*11)%36,3,A,'none',0)).join('')+P('M23 74L77 38','none',B,4),
bug:()=>E(50,53,17,27,'#30656b',A,3)+C(50,24,10,D,W,2)+P('M33 39L15 25M32 52H11M33 63L15 80M67 39l18-14M68 52h21M67 63l18 17M44 15l-6-8M56 15l6-8','none',W,3),
accessible:()=>C(60,16,10,A,W,2)+P('M56 30l-5 30h24l14 26M52 42H27','none',W,5)+C(37,68,24,'none',B,4),
map,moon:()=>C(57,43,35,A,'none',0)+C(72,29,30,D,'none',0)+G(car('roof'),5,45,.56),
seatbelt:()=>seat()+P('M49 23L25 65M25 65h50','none',A,6),
headrest:()=>seat()+R(35,6,31,23,6,A,W,3),
airbag:()=>seat()+C(76,32,19,'#77c6d8',W,3),
pet:()=>R(15,20,70,64,10,D,W,3)+P('M25 40h50M25 50h50M25 60h50M39 25v52M61 25v52','none',B,2)+C(50,48,8,A,'none',0),
wheelchair:()=>C(55,17,10,A,W,2)+P('M51 31l-3 29h24l15 25M50 45H25','none',W,5)+C(36,69,24,'none',B,4),
parking:()=>R(14,12,72,76,9,D,W,3)+P('M34 73V26h20q20 0 20 17T54 60H34','none',B,7),
person,bicycle:()=>C(20,72,19,'none',W,4)+C(80,72,19,'none',W,4)+P('M20 72L42 43 60 72H20M42 43l18 29 20-33M35 42h18M77 39h12','none',B,4),
garage:()=>P('M8 35L50 10 92 35v57H8Z','#2d4a5f',W,3)+R(26,43,48,49,2,D,W,3)+[48,60,72].map(y=>P('M28 '+y+'h44','none',B,2)).join('')+G(car('headlamp'),35,52,.3),
voice:()=>P('M10 37h19l22-18v62L29 63H10Z','#375d75',W,3)+P('M61 31q14 19 0 38M71 20q28 30 0 60','none',B,4),
message:()=>phone()+R(39,29,24,24,5,'#3d7685',W,2)+P('M42 53v7l8-7','none',W,2),
food:()=>P('M22 42h56l-7 43H29Z','#684b43',A,3)+P('M32 42V17M43 42V13M55 42V20M67 42V15','none',A,6),
music:()=>P('M42 15v58M42 19l40-10v55','none',B,6)+E(31,75,13,9,A,W,3)+E(71,64,13,9,A,W,3),
chat:()=>R(7,10,68,40,11,D,W,3)+P('M20 50v13l17-13','none',W,3)+R(31,45,61,38,10,'#3b6b7d',B,2)+P('M77 83l9 12V83','none',B,3),
school:()=>P('M10 30l40-19 40 19v58H10Z','#31566d',W,3)+R(41,58,18,30,3,A,W,2)+G(person(),10,27,.44),
cone:()=>P('M50 10L82 84H18Z','#d9863f',A,3)+P('M38 39h24M32 57h36','none',W,8)+R(8,84,84,10,3,A,W,2),
motorcycle:()=>C(20,73,19,D,W,4)+C(80,73,19,D,W,4)+P('M20 73l21-24h17l22 24M39 48l-10-12h24M57 48l10-17h15','none',B,5),
ambulance:()=>van()+P('M31 32v25M18 44h26','none',F,8)+R(34,11,22,8,3,A,W,2),
merge:()=>road()+P('M99 90Q80 62 50 36M42 45l8-9 10 4','none',B,4),
groceries:()=>bag()+C(37,28,9,B,W,2)+C(62,29,8,F,W,2),
bottle,toolbox:()=>bag()+R(14,39,72,41,4,D,W,3)+P('M14 55h72','none',A,4)+R(44,50,12,12,2,A,W,1),
luggage:bag,roofrack:()=>car('roof')+P('M31 32h38M31 59h38','none',A,4),
pressure:gauge,escape:()=>R(29,22,23,61,7,D,W,3)+P('M29 30l-14-10 13-9 15 11M52 78l18 10','none',A,4)+G(caution(),61,49,.35),
beacon:()=>R(15,62,70,24,6,D,W,3)+P('M28 62V37a22 22 0 0 1 44 0v25Z',A,W,3)+P('M50 6v8M12 30l10 6M88 30l-10 6','none',A,4),
cable:()=>G(plug(),8,0,.68)+P('M43 61q-10 31 20 32q26 0 24-21V38','none',B,5)+R(80,22,14,22,4,A,W,2),
blindspot:()=>car('mirror')+P('M79 34q18 7 18 25M79 43q9 5 9 16','none',B,3)+C(87,64,6,A,W,2),
cruise:()=>gauge()+G(car('headlamp'),40,60,.35),
lane:()=>P('M15 92V8M85 92V8','none',W,4).replaceAll('/>',' stroke-dasharray="11 8"/>')+G(car('roof'),17,6,.66),
limit:()=>C(50,50,42,'#283b4d',F,6)+G(gauge(),18,20,.64)
});
diag.handle=()=>car('seal')+P('M20 46h16','none',A,5);
diag.mirror=mirror;diag.camera=camera;
const acc=['#79d7ee','#f4b978','#a4dacc','#eeb875','#b1c4ed','#69cdd1'];
const badge=[snow,snow,snow,check,caution,caution,check,caution,check,caution,caution,check,check,check,caution,check,thermometer,drop,caution,check,map,check,caution,caution,person,check,check,steering];
const icons={};const existing=window.SLCarLifehacksImages||{};
for(const r of ITEMS){const motif=MOTIFS[r.template][r.index%6],fn=diag[motif];if(!fn)throw Error('missing motif '+motif);const accent=acc[Math.floor(r.template/5)%acc.length];const art=fn();const s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#18374c"/><stop offset="1" stop-color="#0b1c2a"/></linearGradient></defs><rect width="320" height="180" rx="15" fill="url(#bg)"/><g opacity=".18" stroke="#91bbc7" stroke-width="1"><path d="M16 30H304M16 60H304M16 90H304M16 120H304M16 150H304M40 10V170M80 10V170M120 10V170M160 10V170M200 10V170M240 10V170M280 10V170"/></g><path d="M14 30V14h23M283 14h23v16M14 150v16h23M283 166h23v-16" fill="none" stroke="'+accent+'" stroke-opacity=".6" stroke-width="2"/><circle cx="110" cy="87" r="67" fill="#23475a" opacity=".55"/>'+G(art,54,25,1.18)+G(badge[r.template](),212,48,.76)+P('M182 130h104','none',accent,3).replace('/>',' stroke-dasharray="6 5"/>')+R(1.5,1.5,317,177,14,'none','#527284',1.5)+'</svg>';icons[r.id]='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(s);}
window.SLCarLifehacksImages=Object.freeze({...existing,...icons});
})();