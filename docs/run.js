// One journey: the road, its bells and gate, what lies on it, dying and coming back, the boss and his curse
'use strict';
{
const T=THREE,U=G.U;
// ---- light over the city
G.NIGHTS=[{id:'mu',sun:[1.42,.95,.62],sky:[.088,.122,.2],gnd:[.05,.078,.09],fc:[.108,.148,.186],fd:[.034,.048,.090],ts:[.93,1,1.08],th:[1.03,1,.95],dir:[-.74,.78,.3]}];
G.applyNight=n=>{U.uSunC.value.set(...n.sun);U.uSky.value.set(...n.sky);U.uGnd.value.set(...n.gnd);U.uFogC.value.set(...n.fc);U.uFogD.value.set(...n.fd);G.fin.uniforms.tintS.value.set(...n.ts);G.fin.uniforms.tintH.value.set(...n.th);G.sunDir.set(...n.dir).normalize()};
// ---- who waits where. [kind, x, y, z, facing, options]
const FOES=[
 ['husk',-3,0,62.4,PI],['husk',3.3,0,62.2,-1.2],['piper',5.4,0,63,-1.6],
 // two people live round the market, so nobody hunts in it: what did stands in the lanes, on the landing above, in the room over the bellows
 ['husk',5,.9,57,0],['husk',-36.6,6,8.8,PI/2,{once:'mask',it:'mask',n:'戴铜面的寂民',hpK:1.9,dK:1.15}],['husk',1.7,7,22.2,0],['hound',.4,7,24,0],['hound',13.4,5.7,25.7,1.3],
 ['husk',23,3.4,37.4,0],['piper',24.6,2,44.9,-1.4],
 // two who lie beside something that shines. nobody in this city is dead
 ['husk',14.7,2,49.5,1.9,{ph:'dead',at:[15.9,47.7,1.7]}],['husk',14.5,2,45.6,-.6,{ph:'dead',prn:1,at:[15.9,47.7,1.7],wt:.45}],
 // the washers' road, and the one behind its gate
 ['husk',31.1,4.42,39.2,-1.7,{ph:'corner',at:[29.4,39.4,1.95],n:'蹲门的寂民',dK:1.25}],['husk',30,3,56.4,3.1],['hound',29.6,1,82,-1.4],
 // the reed bridge
 ['piper',0,0,0,0,{ph:'cross',s:1}],['piper',0,0,0,0,{ph:'cross',s:-1}],
 ['husk',21.4,5,30.6,.6],['husk',27.4,5,27.4,-.6],['piper',26,5,23.6,0],['drum',24,5,25,0,{once:'brig',it:'brig',n:'守染缸的鼓甲',hpK:1.3}],
 ['hound',11,6,25.1,1.3],['husk',-1.5,7,22,1.5],
 ['husk',-22,1.4,37.6,1],['hound',-29,1,34,1],['hound',-30.5,1,31.5,1.2],['husk',-35,1,33,1.2],['drum',-38.5,1,26,1,{once:'elite',n:'守炉的鼓甲',it:'lead',hpK:1.5,dK:1.15,sc:1}],
 ['husk',-34,1,50,0,{off:'xiao'}],['piper',-30,1,60,-.5,{off:'xiao'}],['husk',-39,1,57,1,{off:'xiao'}],
 ['husk',-33,6,8,0],['piper',-36,6,3.4,.4],
 // the drowned canal
 ['husk',-20,-6,66,.4,{once:'string',it:'string',n:'缠着线的寂民',hpK:1.6}],['husk',-10,-6,62,1],['hound',-5,-6,65,1.5],
 // up the ridge
 ['husk',-19,18,-8.6,0],['guard',-21.6,22,-18.6,.5],['guard',-18.4,21.5,-30,0,{once:'nail',it:'nail',n:'守脊的执伞人',hpK:1.25}],['piper',-16,21,-35,0],
 // the long hall and the pipes
 ['guard',0,14,-24.5,PI],['bearer',-1.3,20,-42.4,PI,{pair:1}],['bearer',1.5,20,-42,PI,{pair:1}],['piper',7.4,20,-45,-1],
 ['drum',0,26,-60,0,{once:'helm',it:'helm',n:'守钟的鼓甲',hpK:1.3,dK:1.1}],
 // the house of white clothes
 ['hound',22.5,12,-6,-1.6],['guard',28.8,12,-10.5,-1],['husk',25,16,-19,0],['husk',19.2,18,-27.6,.6],['husk',31,18,-35,-.6],['bearer',24,18,-37,0,{pair:2}],['bearer',25.2,18,-37.4,0,{pair:2}],['piper',30.4,18,-41.5,-.3],
 // the tower of names
 ['guard',38,12,-5.4,-1.57],['husk',38,14.35,-11.5,0],['husk',38,17,-18.2,0,{once:'paper',it:'paper',n:'戴纸脸的寂民',hpK:1.7,dK:1.1}],
 // a box that was never filled. one for the whole city
 ['jiguan',-16.9,12,9.1,PI,{once:'mim2',it:'back',hpK:1.35,dK:1.15}],
 // the roads that were paced out later. added at the end, so that a save still knows who lies where. nobody within twenty metres of a great one
 ['guard',3.6,30,-79.4,0],['husk',-4.2,30,-80.4,.4],['piper',18.6,35,-95.4,-.6],['bearer',20.6,35,-91.8,-2.6],
 ['husk',-27.4,25.5,-53.4,.6],['piper',-30.2,25.5,-54.2,.5],
 ['hound',46,3,23,-1.5],['hound',43.6,3,25.8,-1.6],['husk',20.6,9,9.6,1.2],['husk',25.4,9,14.4,-1.4],
 ['husk',50.5,2.4,56.6,.6],['husk',55,2.4,64,-2.2],['hound',57.4,2.4,58.6,-1.6]];
// little lies on the ground here. most things are still on whoever wore them last, or were left where a great one fell
// one thing to a quarter, never on the road itself: it has to be fought for, or walked out of the way for. what no longer lies here is on 贾's shelf (road.js), all but 合葬环, and old bags may still hold any of it
const LOOT=[
 {k:'rust',it:'rust',x:15.9,y:2,z:47.7},{k:'tendon',it:'tendon',x:60.6,y:2.4,z:63.4},{k:'wick',it:'wick',x:18.85,y:22,z:-15.55},
 {k:'thin',it:'thin',x:69.5,y:9,z:12.6,c:-PI/2,b:'hounds'},{k:'first',it:'first',x:-41.8,y:22,z:-10.4,b:'heng'},{k:'hoof',it:'hoof',x:16.3,y:-6.5,z:61,c:0,b:'shades'},{k:'tear',it:'tear',x:-46.3,y:1,z:59.6,c:PI/2,b:'xiao'},
 // the ones laid down with some care, in boxes
 {k:'plate',it:'plate',x:-42.5,y:1,z:21.5,c:PI/2},{k:'doll1',it:'doll',x:-21.2,y:1,z:97.3,c:2.4},
 // under the bell that never got to the top
 {k:'shard',it:'shard',x:23.4,y:35,z:-92.6},
 // nobody is told about this one. see pair_map.js
 {k:'pair',it:'pair',x:1,y:21,z:-54.7}];
// each city has its own: G.CAST[id]={foes,loot}. G.city says which of them stands
const CAST=G.CAST=Object.assign(G.CAST||{},{que:{foes:FOES,loot:LOOT}}),foesOf=()=>(CAST[G.city]||CAST.que).foes,lootOf=()=>(CAST[G.city]||CAST.que).loot;
// ---- who carries what for the whole city. x y z where they stand, c the middle of the place, in: where a night of fights sets you down
// how much life the great ones have. chosen once, changed whenever
G.DIFF=[{n:'简单',d:'一半',k:.5},{n:'中等',d:'三分之二',k:2/3},{n:'最难',d:'全部',k:1}];G.diff=()=>{const d=G.sv.diff;return d===0||d===2?d:1};G.bossHp=()=>G.DIFF[G.diff()].k;
G.setDiff=d=>{const k0=G.bossHp();G.sv.diff=d;const k=G.bossHp()/k0,M=G.run;if(M&&M.rush)M.rush.setDiff(d);G.save();if(k===1||!M||G.mode!=='game')return;for(const i in M.bs){const B=M.bs[i];for(const a of new Set([B.a,...B.kin])){if(!a||a.dead)continue;a.hpK=(a.hpK||1)*k;a.hpM=Math.max(1,Math.round(a.hpM*k));a.hp=clamp(a.hp*k,1,a.hpM);if(a.hpS)a.hpS=Math.round(a.hpS*k);if(a.floor>1)a.floor*=k}}};
G.BOSSES={
 hounds:{ord:0,k:'er',x:62,y:9,z:10.2,yaw:0,c:[63.6,11.6],cut:[63.6,11.6,8.8,0],in:[62,9,17.4,PI],back:[62,6.4,20.6],curse:'eye',line:'灯没人点，狗没人喂',word:'他睁开了额上的眼',down:'神像碎了',rem:[62,9,13.6],sr:6.3,qr:13,open:1,view:'yard',
  kin:[['xiao',59.5,12.2],['zhi',64.5,12]]},
 heng:{ord:1,k:'heng',x:-37,y:22,z:-5.7,yaw:2.22,c:[-34,-8],in:[-26.9,22,-13.4,-.92],curse:'rite',line:'停灵九日，礼不可废',word:'他把孝布扯了下来',down:'礼成了',rem:[-34,22,-8]},
 bell:{ord:6,k:'bao',dK:.88,x:0,y:44,z:-138.9,yaw:0,c:[0,-131],in:[0,44,-120.8,PI],line:'每个人的名字，都在他怀里',word:'他把头抬起来了',down:'天亮了',rem:[0,44,-131],view:'titan'},
 mu:{ord:2,k:'mu',x:0,y:12,z:1.5,yaw:0,c:[0,4],cut:[0,4,12.3,0]/* the houses round the court are taken away, the lens stays low */,in:[0,12,12.4,PI],curse:'hunger',line:'阕城的风，都在他肚子里',word:'风箱裂开了',down:'风停了',rem:[0,12,7.5]}};
const BO=G.BOSSES;for(const k in BO)BO[k].id=k;
G.bossName=id=>BO[id].nd||G.MONSTERS[BO[id].k].n;G.bossList=()=>Object.values(BO).filter(D=>(D.city||'que')===G.city).sort((a,b)=>a.ord-b.ord);
// ---- saved progress, one road per fighter
const fresh=id=>({lv:{vit:0,str:0,end:0},souls:0,eq:{...G.START_FOR[id]},inv:[...new Set(Object.values(G.START_FOR[id]).filter(Boolean))],got:{},bell:'quay',bells:{},gate:false,boss:{},curse:null,curses:[],sealed:[],drop:null,deaths:0,time:0,cyc:0,tut:0,kills:0,doors:{},fv:5});
G.road=id=>G.sv.road[id]||(G.sv.road[id]=fresh(id));G.newRoad=id=>(G.sv.road[id]=fresh(id));
G.roadLv=R=>1+R.lv.vit+R.lv.str+R.lv.end;
G.sheetFor=(id,R,eq)=>{const s=G.sheet(id,eq||R.eq,R.lv,R.curse);if(R.curse!=='hunger')s.heals+=R.sealed.length;return s};
G.lookOf=eq=>{const I=G.ITEMS,o={};const a=I[eq.head]?.look,b=I[eq.body]?.look;if(a)o.hd=a;if(b)o.bd=b;if(eq.arm==='lead')o.wv=1;if(eq.arm==='thin')o.wv=2;return o};
// ---- things on the road that move: bells, gate, wind, loot
const props={},BSAG=0;
G.buildProps=()=>{const sc=G.scene,W=()=>G.fadeMat();
  { // a bell in a plain timber frame on a worn step
    const k=new G.Kit();k.single=new G.Buf();k.vox=false;k.lathe(0,0,0,[[.95,0],[.97,.12],[.82,.15],[.8,.26],[.4,.27]],22,0x8d8472,0,{smooth:false});for(const s of[-1,1]){k.box(s*.62,.2,0,.15,2.15,.17,0x5a4334,4);k.box(s*.62,.2,0,.26,.2,.34,0x4a4e55,6);k.box(s*.42,1.92,0,.42,.08,.09,0x5a4334,4,{tp:.9})}k.box(0,2.3,0,1.72,.17,.2,0x4a3629,4);k.box(0,2.47,0,1.98,.09,.36,0x3a3f4e,5);k.box(0,2.56,0,1.7,.08,.22,0x3a3f4e,5);
    const b=new G.Kit();b.single=new G.Buf();b.vox=false;b.lathe(0,-.92,0,[[.37,0],[.375,.03],[.325,.1],[.27,.3],[.245,.52],[.2,.66],[.1,.74],[.03,.76]],24,0x9a7a40,6,{cap:false});for(const y of[-.86,-.6,-.42])b.lathe(0,y,0,[[y<-.8?.355:y<-.5?.285:.255,0],[(y<-.8?.355:y<-.5?.285:.255)+.016,.012],[y<-.8?.35:y<-.5?.28:.25,.03]],24,0x6b5028,6,{cap:false});b.lathe(0,-.18,0,[[.02,0],[.045,.06],[.02,.14]],8,0x4a4e55,6);b.lathe(0,-1.02,0,[[.001,0],[.06,.04],[.06,.09],[.014,.13],[.014,.6]],9,0x3a3a40,6);
    const g=k.single.geo(),g2=b.single.geo();for(const q of G.bells){const m=new T.Mesh(g,W()),n=new T.Mesh(g2,W());m.position.set(q.x,q.y+.03,q.z);n.position.set(q.x,q.y+2.33,q.z);m.rotation.y=n.rotation.y=q.yaw;for(const o of[m,n]){o.castShadow=o.receiveShadow=true;sc.add(o)}q.bm=m;q.bn=n;q.sw=0;q.sk=q.boss?1:0;q.ob=G.addOb(q.x,q.y,q.z,.78);q.or=.78;if(q.boss)q.ob.r=-9}}
  for(const g of G.doors){ // iron doors: the great one under the stair, the others cut from the same bars
    const k=new G.Kit();k.single=new G.Buf();k.vox=false;const n=Math.round(g.w/.39);for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*g.w,h=3.1+Math.sqrt(Math.max(0,1-(x/(g.w/2+.05))**2))*2.1;k.box(x,0,0,.075,h,.075,0x3a3f4a,6,{j:0});k.lathe(x,h,0,[[.05,0],[.001,.2]],5,0x3a3f4a,6)}for(const y of[.35,1.75,3.0])k.box(0,y,0,g.w,.1,.11,0x2f333c,6,{j:0});const f=g.s<0?-1:1;k.box(0,1.5,.06*-f,.55,.5,.12,0x6b5028,6);k.lathe(0,1.62,.13*-f,[[.001,0],[.11,.01],[.11,.05],[.001,.06]],10,0x2a2622,6);if(g.s)k.box(0,1.28,.12*f,g.w*.72,.16,.14,0x5a4334,4);
    if(g.id==='top')for(let i=0;i<9;i++){const x=(i-4)*.86;k.box(x,1.9-Math.abs(i-4)*.05,.1,.34,1.5,.02,0xd8cfba,7,{j:.06});k.box(x,2.2-Math.abs(i-4)*.05,.115,.05,1,.012,0x2a1f1c,0,{j:0})}
    const m=g.m=new T.Mesh(k.single.geo(),W());m.position.set(g.x,g.y,g.z);m.rotation.y=g.a;m.castShadow=m.receiveShadow=true;sc.add(m);g.obs=[];const c=Math.max(4,Math.ceil(g.w/.85));for(let i=0;i<c;i++){const o=(i/(c-1)-.5)*g.w;g.obs.push(G.addOb(g.x+Math.cos(g.a)*o,g.y,g.z-Math.sin(g.a)*o,.5,6));g.obs[i].bar=1}g.k=0}
  { // the basket and its rope, from the tower down to the quay
    const b=G.basket,k=new G.Kit();k.single=new G.Buf();k.vox=false;const L=[],h=3.1;for(let i=0;i<=30;i++){const t=i/30;L.push([lerp(b.x0,b.x1,t),lerp(b.y0,b.y1,t)-Math.sin(t*PI)*BSAG+h,lerp(b.z0,b.z1,t)])}k.tube(L,.05,5,0x4a4038,4);for(const[x,y,z]of[[b.x0,b.y0,b.z0],[b.x1,b.y1,b.z1]]){for(const s of[-1,1])k.tube([[x+s*1.25,y-.2,z+s*.3],[x+s*.9,y+2.2,z+s*.2],[x,y+h+.35,z]],.09,6,0x4a3629,4);k.box(x,y+h+.2,z,.5,.3,.5,0x3a3f4a,6);for(const s of[-1,1])G.addOb(x+s*1.13,y,z+s*.27,.09,2.4)/* its legs stand in the road */}
    // Let just the length between the lens and the player fade, like a beam of the city.
    const r=b.rope=new T.Mesh(k.single.geo(),G.wMat);r.castShadow=true;r.frustumCulled=false;sc.add(r);
    const q=new G.Kit();q.single=new G.Buf();q.vox=false;q.lathe(0,0,0,[[.78,0],[.86,.05],[.92,.5],[.95,.86]],14,0x74594a,4,{cap:false});q.lathe(0,.04,0,[[.8,0]],14,0x4a3629,4);q.lathe(0,.8,0,[[.93,0],[1.0,.03],[1.0,.1],[.93,.13]],14,0x4a3629,4,{cap:false});for(let i=0;i<4;i++){const a=i/4*TAU+.4;q.tube([[Math.cos(a)*.95,.9,Math.sin(a)*.95],[Math.cos(a)*.5,2.1,Math.sin(a)*.5],[0,h-.05,0]],.022,4,0x9a8a6a,4)}q.box(0,h-.1,0,.3,.22,.12,0x3a3f4a,6);
    const m=b.m=new T.Mesh(q.single.geo(),W());m.castShadow=true;sc.add(m)}
  { // the wind he leaks: a curtain across each way into his court
    // the sheet itself and the two tongues it puts out over the floor: y in the shader goes on below nothing there
    const sheet=w=>{const P=[],V=[],I=[],row=(y,z,v,t)=>{for(const s of[0,1]){P.push((s-.5)*w,y,z);V.push(s+t,v)}},strip=(L,t)=>{const o=P.length/3;L.forEach(l=>row(...l,t));for(let i=0;i<L.length-1;i++){const a=o+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}};
      strip([[4.5,0,1],[0,0,0]],0);for(const q of[1,-1])strip([[.42,0,.09],[.17,q*.34,-.02],[.07,q*.85,-.15],[.05,q*1.7,-.34]],2);
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);return g};
    const mat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,/* no ink on what stands behind it */uniforms:{uT:U.uT,uN:U.uN,k:{value:1},d:{value:0},w:{value:5},pc:{value:0}},vertexShader:'varying vec2 v;varying float z;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec2 v;varying float z;uniform sampler2D uN;uniform float uT,k,d,w,pc;void main(){float tg=step(1.5,v.x),vx=v.x-2.*tg;vec2 q=vec2(vx*w,v.y*4.6);
    // mist that never stops falling: three sheets of it, drawn out tall, each sinking at its own pace and bent by a slow swirl. frayed at the sides, thin at the top, spilling out over the floor
    float sw=texture2D(uN,q*vec2(.045,.030)+vec2(uT*.012,uT*.020)).g-.5;
    float a=texture2D(uN,vec2(q.x*.085+sw*.20,q.y*.024+uT*.030)).r,b=texture2D(uN,vec2(q.x*.21+sw*.34+.3,q.y*.055+uT*.062)).r,c=texture2D(uN,vec2(q.x*.47+sw*.5+.7,q.y*.12+uT*.115)).g;
    float n=a*.46+b*.34+c*.20,sd=min(vx,1.-vx)*w,body=smoothstep(.36,.62,n);
    float edge=smoothstep(.0,1.15,sd+(n-.5)*2.6)*smoothstep(.0,.42,sd)*smoothstep(4.55,2.3,q.y+(n-.5)*3.4),foot=smoothstep(.9,.0,q.y+(n-.5)*.8);
    /* below nothing the sheet runs out along the floor, both ways, and thins */ edge*=smoothstep(-1.5,-.15,q.y+(b-.5)*1.5)*mix(1.,smoothstep(.42,-.35,q.y),tg);
    vec3 lo=mix(vec3(.170,.140,.115),vec3(.140,.170,.190),pc),hi=mix(vec3(.54,.45,.35),vec3(.47,.53,.55),pc);
    vec3 col=mix(lo,hi,clamp(body*.80+foot*.35,0.,1.));col+=hi*.30*smoothstep(.60,.74,b*.6+c*.4);/* across a court it is one more grey thing in the night, not a lamp */float far=smoothstep(6.,17.,z);col*=1.-.52*far;edge*=1.-.25*far;
    float al=clamp(edge*(mix(.50,.72,d)+.44*body+.2*foot),0.,.96)*k*smoothstep(1.2,4.6,z);gl_FragColor=vec4(col*al,al);}`});
    for(const w of G.winds){const m=new T.Mesh(sheet(w.w),mat());m.position.set(w.x,w.y,w.z);m.rotation.y=w.a;m.renderOrder=4;m.material.uniforms.w.value=w.w;m.material.uniforms.d.value=w.go?0:1;m.material.uniforms.pc.value=w.c?1:0;sc.add(m);w.m=m;w.k=1;w.on=true;w.obs=[];const n=Math.ceil(w.w/.8);for(let i=0;i<=n;i++){const o=(i/n-.5)*w.w;w.obs.push(G.addOb(w.x+Math.cos(w.a)*o,w.y,w.z-Math.sin(w.a)*o,.42,5));w.obs[i].bar=1}}}
  // A city switch disposes these meshes. Keep the old smoke and lid ticks in the same random sequence.
  for(const {m} of G.chests)if(!m.parent&&m.geometry)m.geometry=m.material=m.customDepthMaterial=null;
  props.loot=lootOf().map(l=>{const g=G.ground(l.x,l.z,l.y,1,1);l.y=g===null?l.y:g;return l});G.buildChests(lootOf());G.emit('props',sc)};
const setObs=(o,on,r)=>{for(const q of o)q.r=on?r:-9};
G.windOn=(w,on)=>{w.on=on;setObs(w.obs,on,.42)};
// ---- the journey itself
const setMany=(o,b)=>{for(const d of G.doors){const on=b(d);d.k=on?1:0;setObs(d.obs,!on,.5)}};
// A borrowed kit and an empty road. Neither trials nor their checkpoints own the traveller's gear.
G.trialRoad=(eq,lv,curse)=>({lv:{...lv},souls:0,eq:{...eq},inv:[],got:{},bell:'quay',bells:{quay:1},gate:true,boss:{},curse:curse||null,curses:[],sealed:[],drop:null,deaths:0,time:0,cyc:0,tut:99,kills:0,doors:{},fv:5});
// The two cities use independent coordinate systems. A legacy drop still belongs to the road it was loaded on.
G.dropHere=R=>R.drop&&(!R.drop.city||R.drop.city===G.city)?R.drop:null;
class Run{
  get recording(){return this.rush?.study?.film||(this.fight?this.reel:null)}
  constructor(id,rush){this.id=id;this.rush=rush||null;const R=this.R=rush?rush.R:G.road(id);if(!R.doors)R.doors={};/* he left on ground that has moved: the summit went back and up, anywhere else he wakes at his bell */if(R.fv!==5){const q=R.at;if(q&&G.wasFloor(q.x,q.z,q.y))R.at=R.boss.bell&&q.z<-64?{...q,y:q.y+14,z:q.z-48}:null;R.fv=5;R.down=[]}
    // what was dropped where there is no road any more lies at the nearest place that can still be walked to
    if(!rush&&R.drop&&!R.drop.city)R.drop.city=G.city;
    {const d=G.dropHere(R);if(d&&!rush&&G.wasFloor(d.x,d.z,d.y)&&G.ground(d.x,d.z,d.y,1.5,1.5)===null){const n=G.nearNode(d);if(n)R.drop={...d,x:n.x,y:n.y,z:n.z}}}
    this.time=0;this.fight=false;this.hitT=0;this.ctx=null;this.ctxT=0;this.seen=new Set();/* what the map may show: places walked, keepers met */if(!rush&&!R.sa){R.sa={};if(R.time>240)R.all=1}this.shots=0;this.bs={};this.boss=null;this.B=null;this.rem=[];G.applyNight(G.NIGHTS[0]);U.uFogY.value=-1.4;
    const s=this.sheet=G.sheetFor(id,R),look=G.lookOf(R.eq);const B=this.bell();const p=this.p=G.P=new G.Actor(id,{isP:1,pal:look,x:B.x,y:B.y,z:B.z,yaw:PI,name:'你'});p.palK=look;G.applySheet(p,s);p.tier=G.tierOf(id,G.roadLv(R));p.curse=R.curse;this.place(B);if(!rush)this.resume();
    this.foes=rush?[]:foesOf().map(([k,x,y,z,yaw,o={}])=>{let g=G.ground(x,z,y,1.6,1.6);
      // nobody starts the night inside a vat or a stall
      if(g!==null&&!o.ph&&k!=='jiguan'&&G.blocked(x,z,g,.5))out:for(const d of[.5,.9,1.3,1.8,2.4])for(let i=0;i<12;i++){const s=x+Math.sin(i*PI/6)*d,c=z+Math.cos(i*PI/6)*d,h=G.ground(s,c,g,.7,.7);if(h!==null&&Math.abs(h-g)<.3&&!G.blocked(s,c,h,.5)){x=s;z=c;g=h;break out}}
      return{k,x,y:g===null?y:g,z,yaw,o,a:null,bad:g===null}});this.spawnAll(1);
    setMany(0,d=>this.doorOpen(d));this.layWinds();for(const b of G.bells){const on=!b.boss||R.boss[b.boss]&&!rush;b.sk=on?0:1;b.ob.r=on?b.or:-9}
    if(rush)return;for(const D of G.bossList()){if(!R.boss[D.id]){if(!D.lazy)this.mkBoss(D.id)}else{if(D.id==='bell')this.still();if(D.curse&&!this.settled(D.curse))this.rem.push({c:D.curse,x:D.rem[0],y:D.rem[1],z:D.rem[2]})}}G.emit('run',this);
    // A refresh during the death screen skips the usual respawn. A blank
    // location alone could also be a new cycle, so only restore a pending fall.
    const w=R.wake;
    if(w!==undefined){
      if(R.at===null&&R.intro!==1&&R.deaths>0&&Number.isFinite(w)&&w>=0&&w<=50){p.res=w;p.inv=1.2;p.emerge=1;this.recovered()}
      else delete R.wake
    }
  }
  settled(c){return this.R.curses.includes(c)||this.R.sealed.includes(c)}
  doorOpen(d){const R=this.R;return d.id==='gate'?!!R.gate:d.id==='top'?!!(this.rush||R.boss.heng&&(R.boss.robe||!BO.robe)||this.p&&this.p.y>25&&this.p.z<-65.4&&this.p.x>-12):!!R.doors[d.id]}
  bell(){return G.bells.find(b=>b.id===this.R.bell)||G.bells[0]}
  place(B){{const q=G.ask('place',this,B);if(q){const p=this.p;p.reset(q.x,G.ground(q.x,q.z,q.y,1,1)??q.y,q.z,q.yaw??PI);p.safe={x:p.x,y:p.y,z:p.z};return}}const a=B.yaw,p=this.p;let x=B.x+Math.sin(a)*1.7,z=B.z+Math.cos(a)*1.7;const y=G.ground(x,z,B.y,1,1);if(y===null){x=B.x;z=B.z+1.6}p.reset(x,y??B.y,z,a+PI);p.safe={x:p.x,y:p.y,z:p.z};if(B.id==='quay'&&!this.R.bells.quay){const q=G.ground(-4,77.5,0,1,1);p.reset(-4,q??0,77.5,PI)}}
  // leaving is not an escape: place, wounds and breath are kept exactly
  resume(){const q=this.R.at,p=this.p;
    // Older roads could save Stone in midair. Correct height only over a single clear, level floor.
    if(this.id==='shi')for(const a of [G.dropHere(this.R),q?.r===0&&q])if(a){
      const {x,y,z}=a,fs=G.floors.filter(f=>G.inF(f,x,z,p.r)),f=fs[0];
      if(fs.length!==1||f.t==='s'||f.hid||f.was||y-f.y<=2||y-f.y>2.8)continue;
      if(G.inF(f,x,z,-p.r)&&!G.wasFloor(x,z,y)&&!G.blocked(x,z,f.y,p.r))a.y=f.y
    }
    if(!q)return;const y=G.ground(q.x,q.z,q.y,2,2);if(y===null)return;p.reset(q.x,y,q.z,q.a);p.safe={x:p.x,y:p.y,z:p.z};p.hp=clamp(q.h,1,p.hpM);p.heals=Math.min(p.healM,q.b);p.res=q.r;p.inv=1.5;
    // A drink costs one breath when it starts. Finish the part before recovery without charging twice.
    if(Number.isFinite(q.drink)&&q.drink>=0&&q.drink<=G.HEAL_AT&&p.heals<p.healM&&p.hp<p.hpM){p.state='heal';p.t=q.drink;p.did=0}
    // The canal uses game time. Its level may still be falling, or already rising.
    if(G.city!=='que')return;
    const e=q.ebb;
    if(e&&Number.isFinite(e.left)&&e.left>=0&&e.left<=100&&Number.isFinite(e.level)&&e.level>=-9.4&&e.level<=-1.4){
      this.ebb=e.left;this.sunk=e.left>0||e.level< -1.4;U.uFogY.value=e.level
    }else if(e===undefined&&q.y< -1.4+.55&&y< -1.4+.55){
      // Older saves only recorded dry ground. Give an old canal arrival time to reach the stairs.
      this.ebb=15;this.sunk=1;U.uFogY.value=-9.4
    }
  }
  keepAt(){const p=this.p,s=this.fight&&this.fightAt||p.safe;if(p.dead||!s)return;this.R.at={x:+s.x.toFixed(2),y:+s.y.toFixed(2),z:+s.z.toFixed(2),a:+p.yaw.toFixed(2),h:Math.round(p.hp),b:p.heals,r:Math.round(p.res)};
    if(p.state==='heal'&&!p.did)this.R.at.drink=p.t;
    // Persist even an expired timer if the last safe point is now under the mist.
    if(G.city==='que'&&(this.ebb>0||this.sunk||this.R.at.y< -1.4+.55))this.R.at.ebb={left:Math.max(0,this.ebb||0),level:U.uFogY.value}}
  layWinds(){for(const w of G.winds)G.windOn(w,this.rush?w.b===this.at:!w.r&&!(this.R.boss[w.b]&&!(this.again&&w.b==='mu')))}
  // before he digs he drives off whatever else was standing there
  swept(f){const R=this.R;return f.o.off&&BO[f.o.off]&&R.boss.mu&&!R.boss[f.o.off]}
  spawnAll(keep){const R=this.R;if(!keep||!R.down)R.down=[];for(const f of this.foes){if(f.bad)continue;const o=f.o;if(this.swept(f)||o.once&&R.got[o.once]||keep&&R.down.includes(this.foes.indexOf(f))){if(f.a){f.a.remove();f.a=null}continue}let a=f.a;if(!a){a=f.a=new G.Actor(f.k,{x:f.x,y:f.y,z:f.z,yaw:f.yaw,name:o.n,seed:(f.x*7+f.z*3|0)&15});a.ai=new(G.MINDS[f.k]||G.MonBrain)(a);a.f0=f}const hi=f.y>=11.5&&!G.MINDS[f.k]?1:0;a.hpK=(o.hpK||1)*(hi?1.45:1)*(1+this.R.cyc*.2);a.dK=(o.dK||1)*(hi?1.2:1)*(1+this.R.cyc*.12);a.reset(f.x,f.y,f.z,f.yaw);a.home=f;a.homeYaw=f.yaw;a.once=o.once;a.pair=o.pair;a.ai.reset()}G.shots.length=G.shocks.length=G.echoes.length=0;G.notes.length=0}
  mkBoss(id){const D=BO[id],c=this.R.cyc,o=this.bs[id];if(o){o.a.remove();for(const k of o.kin)k.remove()}const one=(k,x,z,yaw)=>{const g=G.ground(x,z,D.y,1.5,1.5)??D.y,a=new(G.MONSTERS[k].cls?G[G.MONSTERS[k].cls]:G.MONSTERS[k].titan?G.Titan:G.Actor)(k,{x,y:g,z,yaw,seed:(x*3|0)&3,pal:G.MONSTERS[k].base&&!G.MONSTERS[k].shade?this.p.palK:undefined});a.hpK=(1+c*.3)*G.bossHp();a.dK=(D.dK??1)*.93+c*.14;a.reset(x,g,z,yaw);a.home={x,y:g,z};a.homeYaw=yaw;a.D=D;return a};
    const B=this.bs[id]={id,D,a:one(D.k,D.x,D.z,D.yaw),kin:[]};B.a.ai=new(G.MINDS[D.k]||G.BossBrain)(B.a);if(D.kin)for(const[k,x,z,yw]of D.kin){const d=one(k,x,z,yw??D.yaw);d.ai=new G.MINDS[k](d,B.a);d.lord=B.a;B.kin.push(d)}B.a.kin=B.kin;if(this.B&&this.B.id===id){this.B=null;this.boss=null;this.fight=false}if(id==='mu')G.bells.find(b=>b.boss==='mu').ob.r=-9;return B}
  // which of them this body belongs to
  bossOf(v){for(const k in this.bs)if(this.bs[k].a===v)return this.bs[k];return null}
  save(){if(this.rush){this.rush.time+=this.time;this.time=0;return}this.R.time=(this.R.time||0)+this.time;this.time=0;this.keepAt();G.save()}
  // ---- body and gear
  refit(){const R=this.R,p=this.p;this.sheet=G.sheetFor(this.id,R);G.applySheet(p,this.sheet);p.tier=G.tierOf(this.id,G.roadLv(R));p.curse=R.curse;const look=G.lookOf(R.eq);if(JSON.stringify(look)!==JSON.stringify(p.palK))p.dress(look)}
  gain(n,count=1){n=Math.round(n*(1+(this.sheet.sl||0)))*count;this.R.souls+=n;G.ui.gain(n)}
  // what the curse he carries does to the next blow
  curseK(o,q){const c=this.R.curse,p=this.p;let k=1;if(c==='rite'&&p.rite>0&&!q.shock){k*=1.3;p.rite=0}return k}
  onHit(by,o,d,q){this.rush?.onHit?.(by,o,d,q);if(this.R.curse==='hunger'){by.hp=Math.min(by.hpM,by.hp+d*(q.exec?.0:q.shock?.03:.065)+(q.exec===2?by.hpM*.15:0));this.hitT=0}if(q.exec===2&&this.sheet.xh)by.hp=Math.min(by.hpM,by.hp+by.hpM*this.sheet.xh);if(!by.lock&&G.sv.auto&&!q.shock&&!q.echo&&o.hp>0&&!(this.noLock>0)&&!G.covered(by,o))G.setLock(o,1)}
  onDeath(v,by){const R=this.R;if(G.ask('fall',this,v,by))return;
    if(v===this.p){R.deaths++;const m=by&&(v.lastMove||by.lm),D=this.fight&&this.B&&this.B.D;this.deadT=0;this.ctx=null;G.setLock(null);G.audio.section('off');if(this.rush){this.rush.fell(by,m);G.ui.dead(by,0,m);return}
      const at=D&&D.open&&D.back?{x:D.back[0],y:D.back[1],z:D.back[2]}:v.safe||v,dl=this.sheet.doll,n=dl?0:Math.round(R.souls*(1-(this.sheet.keep||0)));if(n>0)R.drop={x:at.x,y:at.y,z:at.z,n,city:G.city};else if(!dl)R.drop=null;R.souls-=n;if(dl)this.burnDoll();R.at=null;R.wake=Math.min(v.res,50);R.down=[];this.save();G.ui.dead(by,dl?-1:n,m);return}
    const B=this.bossOf(v);if(B){this.bossDown(B);return}
    if(v.lord){v.lord.ai.kinDown&&v.lord.ai.kinDown(v);if(G.P.lock===v)G.setLock(v.lord.dead?null:v.lord,1);return}
    R.kills++;const fi=this.foes.findIndex(f=>f.a===v);if(fi>=0)R.down.push(fi);
    // A foe that never returns must pay before the kill is saved. Keep the original split for rounding.
    const fixed=!!v.once,total=Math.round(v.def.notes*(fixed?2.5:1)*(1+R.cyc*.35));
    const drop=pay=>{let n=total;while(n>0){const c=n>12?5:n>4?2:1;if(pay)this.gain(c);else G.dropNote(v.x,v.y,v.z,c,{paid:fixed});n-=c}};
    if(fixed)drop(true);
    // two who carried together: the one who is left does not take it well
    if(v.pair)for(const f of this.foes)if(f.a&&f.a!==v&&f.a.pair===v.pair&&!f.a.dead)G.after(.45,()=>f.a.ai.grieve&&f.a.ai.grieve(v));
    // after a finishing blow the voices wait until the picture has been seen
    if(v.ex)G.after(.5,drop);else drop();
    const it=v.f0?.o.it;
    if(it)this.take({k:v.once,it},v,v.ex?1.5:1);
    else{if(v.once){R.got[v.once]=1;this.save()}if((v.id==='bearer'||v.id==='guard')&&!R.inv.includes('doll')&&Math.random()<.06)G.after(v.ex?1.5:1,()=>this.take({it:'doll',x:v.x,y:v.y,z:v.z}))}
    if(G.P.lock===v)G.relock(v)}
  // the paper man with his name on it goes instead
  burnDoll(){const R=this.R,p=this.p;if(R.more>0)R.more--;else{R.inv=R.inv.filter(i=>i!=='doll');for(const k of['ring','ring2'])if(R.eq[k]==='doll')R.eq[k]=null;this.refit()}G.after(.35,()=>{for(let i=0;i<40;i++)G.spark(p.x+(Math.random()-.5)*.7,p.y+.2+Math.random()*.9,p.z+(Math.random()-.5)*.7,(Math.random()-.5)*.6,.8+Math.random()*1.6,(Math.random()-.5)*.6,.9+Math.random()*.8,.1+Math.random()*.16,i%3?[2.2,1.1,.35]:[.5,.45,.4],i%3?0:1,{dr:.4,a:.8});G.light(p.x,p.y+.8,p.z,[2.2,1.1,.4],7,1.4,1.4)})}
  bossDown(B){const R=this.R,v=B.a,D=B.D;this.fight=false;G.shots.length=G.shocks.length=0;G.slow(.2,1.3);G.setLock(null);G.audio.section('result');G.sfx&&G.sfx.bossDie();for(const k of B.kin)if(!k.dead)k.lieDown&&k.lieDown();this.after=2.4;this.fell=B;if(D.k==='bao'){this.after=0;G.after(1.15,()=>G.endFall(this,B))}
    if(this.rush){this.rush.won?.();this.save();return}
    R.boss[B.id]=1;R.bt=R.bt||{};R.bt[B.id]=R.bt[B.id]||Math.round(R.time+this.time);if(B.id==='mu'){R.bossT=R.bossT||R.bt.mu;R.bossD=R.bossD??R.deaths}
    // The win and its reward share one save. Round each note before multiplying, as on pickup.
    const n=Math.max(1,Math.round(v.def.notes*(1+R.cyc*.35)/30));this.gain(n,30);
    for(let i=0;i<30;i++)G.dropNote(v.x+(Math.random()-.5)*3,v.y,v.z+(Math.random()-.5)*3,n,{paid:true});
    if(D.curse&&!this.settled(D.curse))this.remAt={c:D.curse,x:v.x,y:v.y,z:v.z};G.emit('down',this,B.id);this.save()}
  enrage(a){G.ringFx(a.x,a.y,a.z,1,13,1,a.glow,2);G.shakeAt(a,.55);G.sfx&&G.sfx.rage(a);G.ui.toast(a.D?a.D.word:'')}
  startBoss(id){const B=this.bs[id];if(this.fight||!B||B.a.dead)return;if(!this.rush)(this.R.sb||(this.R.sb={}))[id]=1;this.B=B;this.boss=B.a;this.fight=true;G.trackFight(this,true);B.a.ai.start?B.a.ai.start():B.a.ai.cd=1.5;G.audio.section('boss');G.sfx&&G.sfx.rage(B.a);G.ui.banner(this.rush&&!this.rush.only?this.rush.label():'',B.D.n||B.a.name,this.rush?B.D.line:this.R.cyc?'第 '+(this.R.cyc+1)+' 轮':B.D.line);B.a.ai.intro?B.a.ai.intro():G.introCam(B.a)}
  // a great one who is not fighting yet, or one of his. nobody whittles him down from the doorway
  idleBoss(a){if(!a.boss&&!a.lord)return null;for(const k in this.bs){const B=this.bs[k];if(B.a===a||B.kin.includes(a)||a.lord===B.a)return this.fight&&this.B===B?null:B}return null}
  // struck before it began: with nothing between them he comes, otherwise it slides off and he only looks up
  poke(a,by){const p=this.p,B=this.idleBoss(a),D=B.D;if(this.rush||B.a.dead)return true;const d=hyp(p.x-D.c[0],p.z-D.c[1]);if(D.open&&!this.fight&&!p.dead&&d<(D.qr||11)-.6&&p.y-D.y>-2.6&&p.y-D.y<2.1){this.fightAt={x:D.back[0],y:D.back[1],z:D.back[2]};this.startBoss(B.id);return true}
    if(!(G.time-(a.pkT||-9)<.25)){a.pkT=G.time;const dx=p.x-a.x,dz=p.z-a.z,l=hyp(dx,dz)||1,x=a.x+dx/l*a.r,z=a.z+dz/l*a.r,y=a.y+1.3*Math.min(2,a.s);G.burst(x,y,z,12,5,[2.1,1.5,.6],{life:.3,size:.1,kind:3});G.sfx&&G.sfx.block(a);a.ai&&(a.ai.seen=G.time)}return false}
  // one of the two nails in his guard has come loose
  pried(a){G.ui.nail&&G.ui.nail();const R=this.R;if(R.les&&!R.les.pz){R.les.pz=1;G.ui.toast('再这样接住他一次，他就会跪倒')}}
  // he cannot get to whoever is throwing things at him: he does not stand there and take it
  siege(dt){const p=this.p,a=this.boss;if(!a||a.dead||!a.act)return false;const e=hyp(p.x-a.x,p.z-a.z)-a.r-p.r;this.sg=a.state==='free'&&e>3.4&&(a.mvd||0)<.3&&G.time-(a.lastT||-9)<2.6?(this.sg||0)+dt:Math.max(0,(this.sg||0)-dt*(a.state==='free'?1:.25));if(this.sg>2.4){this.sg=0;G.ui.toast('他退回去了');return true}return false}
  // he does not follow far. whoever runs finds him whole again
  quitBoss(){const B=this.B;this.fight=false;this.fightAt=null;G.setLock(null);G.audio.section('hunt');G.shots.length=G.shocks.length=0;const N=this.mkBoss(B.id);for(const a of[N.a,...N.kin])a.emerge=1}
  // ---- the bell: rest, refill, and the dead stand up again
  rest(b){const R=this.R,p=this.p,first=!R.bells[b.id];R.bells[b.id]=1;R.bell=b.id;b.sw=1;G.sfx&&G.sfx.bell(b);G.ringFx(b.x,b.y,b.z,.6,6,1.6,[1.2,.95,.5],.6);if(first){G.ui.banner('',b.n+'的归钟','死了，会从这里醒来')}
    p.hp=p.hpM;p.stam=p.stM;p.heals=p.healM;if(p.iron)p.iron=0;this.spawnAll();for(const k in this.bs)if(!this.bs[k].a.dead)this.mkBoss(k);this.layWinds();G.emit('rest',this,b,first);this.save();G.setLock(null)}
  respawn(){const p=this.p;this.deadT=null;this.place(this.bell());p.res=Math.min(p.res,50);this.spawnAll();for(const k in this.bs)if(!this.bs[k].a.dead)this.mkBoss(k);if(this.again)this.rematch(1);this.fight=false;this.layWinds();p.inv=1.2;p.emerge=1;G.ui.alive();G.audio.section('hunt');G.snapCam();const b=this.bell();b.sw=1;G.sfx&&G.sfx.bell(b);this.recovered()}
  recovered(){G.emit('respawn',this);if(this.R.wake!==undefined){delete this.R.wake;this.save()}}
  rematch(q){this.again=1;this.mkBoss('mu');this.layWinds();const p=this.p;if(!q&&hyp(p.x,p.z-4)<11){const y=12;p.reset(0,y,17,PI);const g=G.ground(0,17.4,10.2,2,2);p.y=p.ly=g??y;p.z=17.4;p.safe={x:p.x,y:p.y,z:p.z};G.snapCam()}G.bells.find(b=>b.boss==='mu').wantDown=1}
  curseTake(id,wear){const R=this.R;if(!this.settled(id)){if(wear)R.curses.push(id);else R.sealed.push(id)}if(wear)R.curse=id;this.rem=this.rem.filter(m=>m.c!==id);this.refit();this.p.heals=this.p.healM;this.hitT=0;const p=this.p;G.ringFx(p.x,p.y,p.z,.3,wear?5:3.4,1,wear?[1.4,.35,2.4]:[.5,1.4,1.6],.8);G.sfx&&(wear?G.sfx.curse(p):G.sfx.pillar(p));this.save()}
  openDoor(d){if(d.id==='gate')this.R.gate=true;else this.R.doors[d.id]=1;setObs(d.obs,false);G.sfx&&G.sfx.gate();G.ui.toast(d.say);this.save()}
  // ---- what the round button above the thumb would do here
  look(){const p=this.p;if(p.dead||p.state!=='free'||this.fight||this.rush||G.cine())return null;const nr=(o,r,dy=1.6)=>hyp(o.x-p.x,o.z-p.z)<r&&Math.abs(o.y-p.y)<dy;const R=this.R,act=(f,P2=G.REACH,t=.5,face)=>()=>{if(p.state!=='free')return;p.state='act';p.t=0;p.aT=t;p.aP=P2;p.aF=f;if(face)p.yaw=Math.atan2(face.x-p.x,face.z-p.z);p.vx=p.vz=0};{const q=G.ask('look',this,p,act,nr);if(q)return q}
    for(const m of this.rem)if(nr(m,1.9))return{k:'rem',n:'触碰诅咒',f:act(()=>G.ui.curse(m.c),G.REACH,.7,m)};
    for(const b of G.bells)if(b.sk<.1&&nr(b,2.35)&&!G.threat())return{k:'bell',n:R.bells[b.id]?'歇息':'敲响归钟',f:act(()=>{this.rest(b);G.ui.bell(b)},G.PRAY,.8,b)};
    for(const l of lootOf())if(l.ch&&this.lies(l)&&G.atChest(l.ch,p))return l.ch.op?{k:'loot',n:'拾取',f:act(()=>this.take(l),G.REACH,.42,l)}:{k:'box',n:'打开',f:()=>{act(()=>this.take(l),G.REACH,1.15,l)();if(p.state==='act')G.openChest(l.ch)}};
    for(const f of this.foes)if(f.a&&f.a.hid&&!f.a.trap&&G.atChest({x:f.a.x,y:f.a.y,z:f.a.z,yaw:f.a.homeYaw},p))return{k:'box',n:'打开',f:()=>{const a=f.a;act(()=>{},G.REACH,1.15,a)();if(p.state==='act'&&a.hid)a.trap=.01}};
    for(const l of lootOf())if(!l.ch&&this.lies(l)&&nr(l,1.6))return{k:'loot',n:'拾取',f:act(()=>this.take(l),G.REACH,.42,l)};
    for(const g of G.doors)if(!this.doorOpen(g)&&hyp(p.x-g.x,p.z-g.z)<Math.max(2.6,g.w*.42)&&Math.abs(p.y-g.y)<2.2){const s=(p.x-g.x)*Math.sin(g.a)+(p.z-g.z)*Math.cos(g.a);
      if(g.id==='top'){const n=R.boss.heng?'线头在东边的百衣堂':R.boss.robe||!BO.robe?'西边塔脊，礼还未成':'西边守灵，东边牵线';return{k:'gate',n,f:null}}
      return g.s&&s*g.s>0?{k:'gate',n:'开门',f:act(()=>this.openDoor(g),G.REACH,.8,g)}:{k:'gate',n:g.why||'从另一侧闩着',f:null}}
    {const b=G.basket,top=hyp(p.x-b.x0,p.z-b.z0)<2&&Math.abs(p.y-b.y0)<1.5,low=hyp(p.x-b.x1,p.z-b.z1)<2&&Math.abs(p.y-b.y1)<1.5;if(top||low&&R.doors.basket)return{k:'bask',n:R.doors.basket?'坐吊篮':'放下吊篮',f:act(()=>{if(!R.doors.basket){R.doors.basket=1;G.sfx&&G.sfx.gate();G.ui.toast('吊篮通了雾堤');this.save()}else this.ride(top)},G.REACH,.6,{x:top?b.x0:b.x1,z:top?b.z0:b.z1})};if(low)return{k:'bask',n:'绳子另一头没有放下来',f:null}}
    {const e=this.bs.bell;if(e&&e.a.dead&&hyp(p.x,p.z+136)<5.2&&Math.abs(p.y-44)<2)return{k:'end',n:'碰他怀里的钟',f:act(()=>G.ui.ending(),G.REACH,.7,{x:0,z:-139})}}
    for(const w of G.winds)if(w.on&&hyp(p.x-w.x,p.z-w.z)<(w.w>8?3.6:3.2)&&Math.abs(p.y-w.y)<2.9){const B=this.bs[w.b];if(w.go&&B&&!B.a.dead)return{k:'wind',n:w.b==='bell'?'走上山顶':w.b==='heng'?'走进灵堂':'穿过风幕',f:()=>this.cross(w)};if(w.go||this.fight)continue;return{k:'wind',n:'风太硬，过不去',f:null}}
    return null}
  lies(l){return!this.R.got[l.k]&&(!l.b||this.R.boss[l.b])}
  cross(w){const p=this.p,D=BO[w.b];if(p.state!=='free')return;this.fightAt={x:p.x,y:p.y,z:p.z};const dx=D.c[0]-w.x,dz=D.c[1]-w.z,l=hyp(dx,dz);p.state='leap';p.lp={x0:p.x,y0:p.y,z0:p.z,x1:w.x+dx/l*2.1,y1:D.y,z1:w.z+dz/l*2.1,T:.9};p.t=0;p.walkThru=1;p.yaw=Math.atan2(dx,dz);G.sfx&&G.sfx.draft(p);this.enter=w.b}
  // over the roofs in a basket
  ride(top){const p=this.p,b=G.basket,A=[b.x0,b.y0,b.z0],Z=[b.x1,b.y1,b.z1],[f,t]=top?[A,Z]:[Z,A];p.state='leap';p.lp={x0:f[0],y0:f[1],z0:f[2],x1:t[0],y1:t[1],z1:t[2],T:9.5,sag:BSAG,ease:1};p.t=0;p.walkThru=1;p.yaw=Math.atan2(t[0]-f[0],t[2]-f[2]);this.riding=1;G.sfx&&G.sfx.gate();G.setLock(null)}
  take(l,from,delay){this.award(l,from,delay);this.save()}
  // Save the item with the kill. Only the announcement waits for the animation.
  // Boss drops use award directly because bossDown saves after the down hooks.
  award(l,from=l,delay=0){const R=this.R,i=G.ITEMS[l.it];if(l.k)R.got[l.k]=1
    let msg;if(!i){this.gain(l.n);msg='一包没人认的遗声，'+l.n+' 份'}else if(i.doll&&R.inv.includes(l.it))R.more=(R.more||0)+1;
    else if(R.inv.includes(l.it)){const n=45;this.gain(n);msg=i.n+'，已经有了，换成 '+n+' 遗声'}
    else{R.inv.push(l.it);R.fresh=[...(R.fresh||[]),l.it]}
    const show=()=>{if(G.run!==this)return;G.sfx&&G.sfx.pick();G.burst(from.x,from.y+.6,from.z,14,2,[1.4,1.1,.5],{life:.7,size:.1,up:1.2});if(msg)G.ui.toast(msg);else G.ui.item(i)};
    if(delay)G.after(delay,show);else show()}
  tick(dt){const p=this.p,R=this.R;if(this.boss&&this.boss.state==='broken')this.boss.pz=0;G.dawnTick(dt);G.emit('tick',this,dt);if(this.rush)this.rush.tick(dt);this.time+=dt;if((this.svT=(this.svT??5)-dt)<0&&!p.dead){this.svT=4;this.save()}this.hitT+=dt;if(this.noLock>0)this.noLock-=dt;
    if(!p.dead&&!p.inFog&&p.state!=='leap'&&!(p.sj&&p.air>0))p.safe={x:p.x,y:p.y,z:p.z};
    if(!!this.riding!==this.rdC){this.rdC=!!this.riding;document.body.classList.toggle('ride',this.rdC)}
    if(this.riding&&p.state!=='leap'){this.riding=0;p.walkThru=0;G.shake(.2)}
    if(this.enter&&p.state!=='leap'){const w=this.enter;this.enter=0;p.walkThru=0;this.startBoss(w)}
    if(p.dead){this.deadT+=dt;if(this.deadT>4.2&&!this.hold){if(this.rush){if(!this.over){this.over=1;G.rushLost()}}else this.respawn()}return}
    G.sinkTick(this,dt);
    if(!this.rush)for(const k in this.bs){const B=this.bs[k],D=B.D;if(!D.open||B.a.dead)continue;const d=hyp(p.x-D.c[0],p.z-D.c[1]),dy=p.y-D.y;if(!this.fight){if((D.sr?d<D.sr||hyp(p.x-B.a.x,p.z-B.a.z)<4.4:Math.max(Math.abs(p.x-D.c[0]),Math.abs(p.z-D.c[1]))<4.75)&&Math.abs(dy)<.7&&p.state!=='leap'){this.fightAt={x:D.back[0],y:D.back[1],z:D.back[2]};this.startBoss(k)}}else if(this.B===B&&!p.sj&&!(p.air>0)&&p.state!=='leap'&&(d>(D.qr||11)||dy<-3||dy>2.4||this.siege(dt,d)))this.quitBoss()}
    if(!this.rush&&!this.fight&&!p.dead)for(const D of G.bossList())if(D.due&&!this.bs[D.id]&&!R.boss[D.id]&&D.due(this,p)){this.mkBoss(D.id);for(const f of this.foes)if(f.a&&this.swept(f)){f.a.remove();f.a=null}}
    if(this.after>0&&(this.after-=dt)<=0){const B=this.fell;if(this.rush){this.rush.next();return}else{this.layWinds();G.ui.banner('',B.D.down,this.R.cyc&&B.id==='mu'||this.again?'他又倒下了一次':(B.D.nd||B.D.n||B.a.name)+' 倒下了');if(B.id==='mu'){const h=G.bells.find(b=>b.boss==='mu');h.wantDown=0;h.ob.r=h.or;if(p.x*p.x+(p.z-4)**2<2.2){p.z=6.6}this.again=0}if(this.remAt){const q=this.remAt;let x=q.x,z=q.z;if(B.id==='mu'&&hyp(x,z-4)<2.4)z=7.4;this.rem.push({c:q.c,x,y:B.D.y,z});this.remAt=null}G.audio.section('hunt')}}
    for(const k in this.bs){const B=this.bs[k];if(B.a.dead&&B.a.gone&&!(this.after>0)){B.a.remove();for(const q of B.kin)if(q.still)this.left=q;else q.remove();delete this.bs[k];if(this.B===B){this.B=null;this.boss=null}}}
    if(this.left&&hyp(p.x-this.left.x,p.z-this.left.z)>45){this.left.remove();this.left=null}
    // hunger bites whoever stops swinging
    if(R.curse==='hunger'&&G.inFight()&&p.state!=='exec'){if(this.hitT>4){p.hp=Math.max(1,p.hp-p.hpM*.05*dt);this.starve=1}else this.starve=0}else{this.starve=0;if(!G.inFight())this.hitT=Math.min(this.hitT,2)}
    if(R.curse&&!p.dead&&p.vis&&Math.random()<dt*(this.starve?26:7)){const a=Math.random()*TAU,c=G.CURSES[R.curse].c||[1.1,.35,2];G.spark(p.x+Math.cos(a)*.45,p.y+.3+Math.random()*1.1,p.z+Math.sin(a)*.45,0,.7,0,1,this.starve?.16:.1,c,0)}
    const d=G.dropHere(R);if(d&&!this.rush&&hyp(d.x-p.x,d.z-p.z)<1.3&&Math.abs(d.y-p.y)<2){R.drop=null;this.R.souls+=d.n;G.ui.gain(d.n);G.ui.toast('找回了 '+d.n+' 遗声');G.sfx&&G.sfx.pillar(p);G.ringFx(p.x,p.y,p.z,.3,3,.8,[.6,1.5,1.3],.5);this.save()}
    if((this.ctxT-=dt)<0){this.ctxT=.08;this.ctx=this.look()}}
}
G.Run=Run;
G.propTick=dt=>{const M=G.run,p=G.P,R=M&&M.R,rush=M&&M.rush;G.emit('prop',M,dt);
  for(const b of G.bells){const dn=rush?(b.boss?1:0):M?(b.boss&&(!R.boss[b.boss]||M.after>0&&M.fell&&M.fell.id===b.boss)||b.wantDown?1:0):b.boss?1:0;if(b.sk!==dn){b.sk=dn?Math.min(1,b.sk+dt*1.2):Math.max(0,b.sk-dt*.7);if(b.sk>=1)b.ob.r=-9}const y=-b.sk*3.4;b.bm.position.y=b.y+.03+y;b.bn.position.y=b.y+2.33+y;b.bm.visible=b.bn.visible=b.sk<1;b.sw=Math.max(0,b.sw-dt*.22);b.bn.rotation.x=Math.sin(G.time*3.4)*.34*b.sw*b.sw;
    const lit=R&&R.bells[b.id]&&b.sk<.1;if(lit&&p&&hyp(b.x-p.x,b.z-p.z)<40){G.light(b.x,b.y+1.5,b.z,[1.5,1.05,.5],7.5,0,.95);if(Math.random()<dt*7){const a=Math.random()*TAU;G.spark(b.x+Math.cos(a)*.7,b.y+.3,b.z+Math.sin(a)*.7,0,.7+Math.random()*.5,0,1.8,.09,[1.5,1,.45],0,{dr:.2})}}
    // a frame standing between the lens and the fighter thins out
    let hide=0;if(p&&b.sk<1){const c=G.cam.position,lx=p.x-c.x,lz=p.z-c.z,L=lx*lx+lz*lz,t=((b.x-c.x)*lx+(b.z-c.z)*lz)/L;if(t>0&&t<.985&&hyp(c.x+lx*t-b.x,c.z+lz*t-b.z)<1.1&&Math.abs(b.y-p.y)<3)hide=1}for(const m of[b.bm,b.bn]){const u=m.material.uniforms.uFade;u.value=damp(u.value,hide?.2:1,7,dt)}}
  for(const g of G.doors){const open=M&&M.doorOpen(g);g.k=open?Math.min(1,g.k+dt*.55):g.k*(M?1:0);g.m.position.y=g.y+EASE.io(g.k)*5.2;g.m.visible=g.k<1;if(p&&g.m.visible){const n=q=>(q.x-g.x)*Math.sin(g.a)+(q.z-g.z)*Math.cos(g.a),c=G.cam.position,u=g.m.material.uniforms.uFade;u.value=damp(u.value,n(c)*n(p)<0&&hyp(c.x-g.x,c.z-g.z)<9&&Math.abs(p.y-g.y)<4?.16:1,8,dt)}if(open&&g.obs[0].r>0)setObs(g.obs,false)}
  {const b=G.basket,on=R&&R.doors&&R.doors.basket,q=b.m;b.rope.visible=!(M&&M.fight&&M.boss&&M.boss.D&&M.boss.D.view==='yard');if(M&&M.riding&&p&&G.city==='que'){/* the coffin and the cable over there have boxes of their own */q.position.set(p.x,p.y-.05,p.z);q.rotation.z=Math.sin(G.time*1.6)*.03;b.low=hyp(p.x-b.x1,p.z-b.z1)<hyp(p.x-b.x0,p.z-b.z0)}else{const l=on&&p?(hyp(p.x-b.x1,p.z-b.z1)<hyp(p.x-b.x0,p.z-b.z0)):0;q.position.set(l?b.x1:b.x0,l?b.y1:b.y0,l?b.z1:b.z0);q.rotation.z=0}}
  for(const w of G.winds){const on=w.on?1:0;w.k=damp(w.k,on,2.4,dt);w.m.visible=w.k>.02&&!!M;{const n=(q,s)=>(q.x-w.x)*Math.sin(w.a)+(q.z-w.z)*Math.cos(w.a),c=G.cam.position,bt=p&&n(c)*n(p)<0&&p.state!=='leap'&&hyp(p.x-w.x,p.z-w.z)<16;w.v=damp(w.v??1,bt?.14:1,6,dt);w.m.material.uniforms.k.value=w.k*w.v}if(w.k>.3&&p&&hyp(w.x-p.x,w.z-p.z)<24&&Math.random()<dt*16){const o=(Math.random()-.5)*w.w;if(w.c)G.spark(w.x+Math.cos(w.a)*o,w.y+2.8,w.z-Math.sin(w.a)*o,Math.sin(w.a)*.3,-.7,Math.cos(w.a)*.3,2,.1,[.8,.8,.76],1,{a:.8,dr:.3});else G.spark(w.x+Math.cos(w.a)*o,w.y+.2+Math.random()*3,w.z-Math.sin(w.a)*o,Math.cos(w.a)*3,.5,-Math.sin(w.a)*3,.7,.09,[1.8,.7,.2],0)}}
  G.chestTick(dt,M);if(!M||!p||rush)return;const near=(o,r)=>hyp(o.x-p.x,o.z-p.z)<r;
  for(const l of lootOf())if(!l.ch&&M.lies(l)&&near(l,34)){const q=.75+.25*Math.sin(G.time*3+l.x),c=l.it?[1.5,1.15,.5]:[.7,1.5,1.3];G.spark(l.x,l.y+.55,l.z,0,0,0,.05,.75*q,c,2);G.spark(l.x,l.y+.55,l.z,0,0,0,.05,.32,[1.7,1.5,1],0);if(near(l,18))G.light(l.x,l.y+.7,l.z,[1.4,1,.45],3.2,0,.5);if(Math.random()<dt*4)G.spark(l.x+(Math.random()-.5)*.4,l.y+.5,l.z+(Math.random()-.5)*.4,0,.7,0,1.1,.07,[1.4,1,.4],0)}
  const d=G.dropHere(R);if(d&&near(d,50)){const q=.8+.2*Math.sin(G.time*4);for(let i=0;i<3;i++)G.spark(d.x+Math.sin(G.time*1.7+i*2.1)*.3,d.y+.7+Math.sin(G.time*2.3+i)*.2,d.z+Math.cos(G.time*1.7+i*2.1)*.3,0,0,0,.05,.6*q,[.7,1.7,1.4],2);G.light(d.x,d.y+1,d.z,[.5,1.5,1.2],5,0,.9);if(Math.random()<dt*14)G.spark(d.x+(Math.random()-.5)*.5,d.y+.3,d.z+(Math.random()-.5)*.5,0,1.5,0,1.4,.09,[.5,1.5,1.2],0,{dr:.2})}
  // what a dead bearer leaves standing: a thin column of dark flame with something small and bright in it
  for(const m of M.rem)if(near(m,46)){const t=G.time,C=G.CURSES[m.c].c||[1.1,.35,2];if(Math.random()<dt*46){const a=Math.random()*TAU,r=.34*Math.sqrt(Math.random());G.spark(m.x+Math.cos(a)*r,m.y+.1,m.z+Math.sin(a)*r,-Math.cos(a)*.25,1.5+Math.random(),-Math.sin(a)*.25,1.15,.5+Math.random()*.3,[.045,.03,.06],1,{a:.75,dr:.4})}if(Math.random()<dt*20){const a=t*3+Math.random()*.6;G.spark(m.x+Math.cos(a)*.42,m.y+.15,m.z+Math.sin(a)*.42,-Math.sin(a)*.8,1.1+Math.random()*.9,Math.cos(a)*.8,1.2,.12,C,0,{dr:.3})}
    const h=m.y+1.12+.07*Math.sin(t*1.9);G.spark(m.x,h,m.z,0,0,0,.05,.95+.1*Math.sin(t*3.1),C.map(v=>v*.55),0);G.spark(m.x,h,m.z,0,0,0,.05,.3,C.map(v=>v*.6+.7),0);G.light(m.x,m.y+1.2,m.z,C,8,0,1.3);if((m.r=(m.r||0)-dt)<0){m.r=2.2;G.ringFx(m.x,m.y,m.z,1.5,.2,1.5,C.map(v=>v*.5),.12)}}};
// from wherever this body is, back to where every road starts, with nothing lost
G.toHub=(M,o={})=>{const R=M.R,p=M.p;if(o.intro)R.intro=2;R.at=null;R.bell=G.HUB.bell;R.bells[G.HUB.bell]=1;M.fight=false;M.boss=M.B=null;M.deadT=null;M.hold=0;G.setLock(null);M.place(M.bell());p.hp=p.hpM;p.stam=p.stM;p.heals=p.healM;M.spawnAll();for(const k in M.bs)if(!M.bs[k].a.dead)M.mkBoss(k);M.layWinds();p.inv=1.2;p.emerge=1;G.ui.alive();G.ui.black();{const y=G.HUB.guide;if(y&&!(R.guide&&R.guide.s&&R.guide.s.met)){/* the first thing to be seen here is she */const d=angDiff(p.yaw,Math.atan2(y[0]-p.x,y[2]-p.z));p.yaw+=clamp(d*.6,-.44,.44)}}G.audio.section('hunt');G.snapCam();M.save()};
G.LOOT=LOOT;G.FOES=FOES;
}
