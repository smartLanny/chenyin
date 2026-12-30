// GPU=1 node test/particles.js. PIC=1 saves actual WebGL frames. BASE=path/to/old/fx.js compares the same simulation and images.
const {start}=require('./n'),fs=require('node:fs'),assert=require('node:assert/strict');
function run({code,pic,bench}){
 const r=G.r,gl=r.getContext(),cam=new THREE.PerspectiveCamera(54,gl.drawingBufferWidth/gl.drawingBufferHeight,.1,20);
 const orig=Math.random,sub=gl.bufferSubData,draw=gl.drawArrays,w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
 const make=src=>{
   // Run a real pool without letting the rest of the city emit ambient particles.
   const f=Object.create(G);f.scene=new THREE.Scene();f.drafts=[];f.focus=null;
   f.U={...G.U,uT:{value:4},uLP:{value:G.U.uLP.value.map(x=>x.clone())},uLC:{value:G.U.uLC.value.map(x=>x.clone())}};
   new Function('G',src+'\nG.initFx()')(f);
   f.fxTick(.016);
   const pts=f.scene.children.find(o=>o.material===f.pMat);
   return {f,pts,g:pts.geometry}
 };
 const pack=g=>{
   const out=[],{position:p,col:c,sz:s}=g.attributes,n=Math.min(g.drawRange.count,p.count);
   for(let i=0;i<n;i++)if(s.getX(i)>0)out.push(p.getX(i),p.getY(i),p.getZ(i),c.getX(i),c.getY(i),c.getZ(i),c.getW(i),s.getX(i),s.getY(i));
   return out
 };
 const changed=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])n++;return n};
 const images={},reports={},reference={},color=[1.8,1.3,.8],timing=[];
 let bytes=0,calls=0,points=0,targets,blank;
 gl.bufferSubData=function(...a){if(targets?.has(a[2])){calls++;bytes+=(a[4]||a[2].length)*a[2].BYTES_PER_ELEMENT}return sub.apply(this,a)};
 gl.drawArrays=function(mode,start,n){if(mode===gl.POINTS)points+=n;return draw.apply(this,arguments)};
 try{
   for(const [name,src] of Object.entries(code)){
     Math.random=RNG(121);
     const {f,g}=make(src),report=reports[name]={initRandom:Math.random()},states=[];
     targets=new Set(Object.values(g.attributes).map(x=>x.array));
     const show=label=>{
       calls=bytes=points=0;r.setRenderTarget(null);r.render(f.scene,cam);
       const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
       if(!label){blank=a;return}
       const frame=report[label]={calls,bytes,points,pixels:changed(a,blank),error:gl.getError()};
       if(!reference[label])reference[label]=a;else frame.diff=changed(a,reference[label]);
       if(pic)images[name+'-'+label]=gl.canvas.toDataURL()
     };
     show();f.fxTick(.016);show('empty');
     Math.random=RNG(122);
     for(let i=0;i<26;i++){const p=f.spark(-1.6+i*.12,.2,-9,0,0,0,.08,.4,color,4);p.rt=.1;p.sp=1.1}
     for(let i=0;i<7;i++)f.dropNote(-1.2+i*.4,-1,-9,1,{still:true});
     f.fxTick(.01);states.push(pack(g));show('live');
     f.notes.length=0;f.fxTick(.09);show('gone');f.fxTick(.016);show('later');
     f.spark(.2,.7,-9,0,0,0,1,.6,color,4);f.fxTick(.01);report.kind=pack(g)[8];show('chip');
     const ring=f.teleFx(.4,0,-9,1,.2);ring.hold=1;ring.by={};f.light(0,0,-9,color,4,.3);f.fxTick(.01);
     f.clearFx();show('clear');report.cleared=!ring.on&&!ring.m.visible&&!ring.hold&&!ring.by&&f.U.uLC.value.every(c=>!c.lengthSq());
     Math.random=RNG(123);
     const dense=make(src),x=dense.f;
     for(let i=0;i<657;i++)x.spark(i,1,-9,0,0,0,.5,.1,color,0);
     x.fxTick(.01);const wrap=pack(dense.g);states.push(wrap);
     report.wrapped=wrap.length===640*9&&Array.from({length:640},(_,i)=>wrap[9*i]===(i<17?640+i:i)).every(Boolean);
     for(let i=0;i<300;i++)x.dropNote(.2,0,-9,2);
     x.fxTick(.01);for(const n of x.notes)n.x+=.5;
     x.fxTick(.01);const full=pack(dense.g);states.push(full,x.notes.map(n=>n.x0));
     report.full=[x.notes.length,full.length/9,dense.g.drawRange.count];
     x.clearFx();
     const chip=x.spark(0,.025,-8,1,-1.5,2,2,.09,color,4,{dr:1.1,g:12.5,fl:0});chip.rt=.3;chip.sp=2;
     x.fxTick(.1);states.push([chip.t,chip.x,chip.y,chip.z,chip.vx,chip.vy,chip.vz,chip.rt,chip.sp]);report.bounce=[chip.y,chip.vy,chip.rt,chip.sp];
     for(let i=1;i<640;i++)x.spark(0,0,-8,0,0,0,.1,.1,color);
     const again=x.spark(0,0,-8,0,0,0,1,.1,color,4);report.reused=[again===chip,again.rt,again.sp];
     // Compare live rows in draw order, including smoke over a wrap, a skipped pickup and two trail samples.
     const smoke=make(src),mix=smoke.f;r.render(mix.scene,cam);Math.random=RNG(124);
     for(let i=0;i<620;i++)mix.spark(.4,.2,-9,0,0,0,.001,.1,color);
     mix.fxTick(.02);mix.dust(0,-1,-9,60,2);mix.flakes(.1,0,-9,17,.3,.2,3,1,-1);
     mix.burst(0,.3,-9,34,1,[1,.72,.3],{life:1,size:.2});mix.focus={x:0,y:0,z:-9};
     mix.dropNote(1,0,-9,2);mix.dropNote(80,0,-9,1);
     mix.fxTick(.01);mix.notes[0].x+=.6;mix.fxTick(.12);
     states.push(pack(smoke.g),mix.notes,Math.random());
     report.finite=pack(smoke.g).every(Number.isFinite);
     report.notes=[mix.notes[0].x0,mix.notes[1].x0??null];
     if(!reference.states)reference.states=JSON.stringify(states);
     report.match=reference.states===JSON.stringify(states);
     targets=new Set(Object.values(smoke.g.attributes).map(a=>a.array));
     calls=bytes=points=0;r.render(mix.scene,cam);
     const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);
     report.mixed={calls,bytes,points,live:pack(smoke.g).length/9,error:gl.getError()};
     if(!reference.mixed)reference.mixed=a;else report.mixed.diff=changed(a,reference.mixed);
     if(pic)images[name+'-mixed']=gl.canvas.toDataURL()
     mix.fxTick(.001);r.render(mix.scene,cam);
     const end=new Uint8Array(a.length);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,end);
     if(!reference.end)reference.end=end;else report.trailDiff=changed(end,reference.end)
   }
   if(bench)for(const count of [0,25,150,640]){
     const kits=Object.entries(code).map(([name,src])=>[name,make(src).f,[]]);
     for(const [,f]of kits)for(let i=0;i<count;i++)f.spark(.2,.7,-9,.15,.1,.12,1e6,.6,color,i%4,{dr:0});
     for(let n=-3;n<11;n++)for(const [,f,s]of kits.reverse()){
       const t=performance.now(),reps=count===640?550:2400;
       for(let i=0;i<reps;i++)f.fxTick(.016);
       if(n>=0)s.push((performance.now()-t)*1000/reps)
     }
     const line={count};for(const [name,,s]of kits)line[name]=+s.sort((a,b)=>a-b)[s.length>>1].toFixed(3);timing.push(line)
   }
   return {reports,images,timing}
 }finally{gl.bufferSubData=sub;gl.drawArrays=draw;Math.random=orig}
}
(async()=>{
 const read=p=>fs.readFileSync(p,'utf8'),code={};if(process.env.BASE)code.before=read(process.env.BASE);
 code.after=read(__dirname+'/../docs/fx.js');
 const r=await start();
 try{
   const {reports,images,timing}=await r.ev(run,{code,pic:!!process.env.PIC,bench:!!process.env.BENCH});
   for(const [k,v]of Object.entries(images))fs.writeFileSync(__dirname+'/../tmp/particles-'+k+'.png',Buffer.from(v.split(',')[1],'base64'));
   console.log(JSON.stringify({reports,tickMicroseconds:timing}));
   const a=reports.after;
   assert.ok(a.finite&&a.cleared&&a.wrapped&&a.match);assert.deepEqual(a.full,[231,890,890]);assert.deepEqual(a.notes,[1.6,null]);
   assert.ok(a.kind>=4&&a.kind<5);assert.deepEqual(a.reused,[true,0,0]);
   assert.ok(a.bounce[0]===0&&a.bounce[1]>0&&Math.abs(a.bounce[2]-2.77)<1e-8&&Math.abs(a.bounce[3]-.7)<1e-8);
   for(const k of ['empty','gone','later','clear'])assert.deepEqual([a[k].pixels,a[k].bytes,a[k].points,a[k].error],[0,0,0,0]);
   for(const [f,n]of [[a.live,33],[a.mixed,a.mixed.live]])assert.deepEqual([f.points,f.bytes,f.error],[n,n*36,0]);
   assert.ok(a.live.pixels>200&&a.chip.pixels>10);
   if(reports.before){assert.equal(a.initRandom,reports.before.initRandom);assert.equal(a.live.diff,0);assert.equal(a.mixed.diff,0)}
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
