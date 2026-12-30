// GPU=1 node test/far_light.js. PIC=1 writes ordinary, baked and reference views. NOAA=1 or SWEEP=1 for extra checks.
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const views={
  que:[['quay',-3,1,93,3.14],['dye',31,3,58,3.14],['market',0,2,45,3.14],['arch',-10,-6,62,3.14],['tomb',0,10,157,3.14]],
  xuan:[['ferry',0,0,43,3.14],['landing',0,0,53,3.14],['plank',23,16,7,-2],['den',0,4,3.2,3.14],['ding',0,33,-43,3.14]]
};
function compare([name,pic,sweep]){
  const r=G.r,gl=r.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,t=G.taa,s=G.sun.shadow,c=s.camera;
  const water=G.waterTick,old=c.right,size=s.mapSize.x,marks=[],png={};
  let count=0,underground=0,back=0;
  for(const m of G.scene.children){
    if(m.material!==G.wMat||!Object.hasOwn(m,'onBeforeShadow'))continue;
    const a=m.geometry.attributes.aN,ix=[],n=a.array,d=G.NIGHTS[0].dir;
    for(let i=3;i<n.length;i+=4)if(n[i]<0){
      ix.push(i);if(n[i-3]*d[0]+n[i-2]*d[1]+n[i-1]*d[2]<-.001)back++;
    }
    if(ix.length)marks.push([a,ix]);
    count+=ix.length;if(m.userData.layered==='den')underground+=ix.length;
  }
  function set(on){
    for(const [a,ix] of marks){
      for(const i of ix)a.array[i]=(on?-1:1)*Math.abs(a.array[i]);
      a.needsUpdate=true;
    }
  }
  function extent(x,n){
    if(s.map&&s.mapSize.x!==n){s.map.dispose();s.map=null}
    s.mapSize.set(n,n);c.left=c.bottom=-x;c.right=c.top=x;c.updateProjectionMatrix();
  }
  function frame(on,k){
    set(on);t.n=0;t.f=0;
    for(let i=0;i<(k&&t.on?5:1);i++)G.render();
    const p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);
    if(k&&pic)png[k]=gl.canvas.toDataURL();
    return p;
  }
  const lum=(p,i)=>(p[i]*3+p[i+1]*6+p[i+2])*.1;
  let noise=0;
  function difference(){
    const a=new Uint32Array(frame(false).buffer),b=new Uint32Array(frame(true).buffer),miss=new Set();
    for(let i=0;i<a.length;i++)if(a[i]!==b[i])miss.add(i);
    // Hardware coverage can change a pixel even between identical draws.
    // Only revisit sparse changes. Each must match an exact RGBA sample from the other path.
    noise+=miss.size;
    if(miss.size<w*h/1000)for(let pass=0;pass<8&&miss.size;pass++){
      const on=!(pass%2),ref=on?a:b,p=new Uint32Array(frame(on).buffer);
      for(const i of miss)if(p[i]===ref[i])miss.delete(i);
    }
    return miss.size;
  }
  try{
    water();G.waterTick=()=>{};
    const a=frame(false,'before'),calls=r.info.render.calls,triangles=r.info.render.triangles;
    const b=frame(true,'after'),same=calls===r.info.render.calls&&triangles===r.info.render.triangles;
    // Enlarge both range and resolution only for the test, preserving the near map's texel density.
    const k=Math.min(3,Math.floor(Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))/size));
    extent(old*k,size*k);
    const ref=frame(false,'target');
    let missing=0,recovered=0,changed=0,total=0,error=0;
    for(let i=0;i<a.length;i+=4){
      const x=lum(a,i),y=lum(b,i),z=lum(ref,i);
      if(x-z>6){missing++;if(x-y>6)recovered++}
      if(Math.abs(x-y)>6)changed++;
      total+=Math.abs(x-z);error+=Math.abs(y-z);
    }
    let near,dawn,jump;
    if(name==='landing'){
      // Move only the shadow boundary. Compare successive differences to factor out the real-time shadows.
      if(sweep){
        let last;jump=0;
        for(let step=-10;step<=10;step++){
          extent(old+.125*step,size);const a=frame(false),b=frame(true),delta=new Int16Array(a.length/4);
          let pops=0;
          for(let i=0,j=0;i<a.length;i+=4,j++){
            delta[j]=Math.round(lum(a,i)-lum(b,i));
            if(last&&Math.abs(delta[j]-last[j])>10)pops++;
          }
          jump=Math.max(jump,pops/(w*h));last=delta;
        }
      }
      extent(old*8,size);near=difference();
      extent(old,size);G.setDawn(1,1);dawn=difference();
    }
    return {png,stats:{count,underground,back,changed,missing,recovered,ratio:+(error/(total||1)).toFixed(3),same,k,near,dawn,noise,jump,gl:gl.getError()}};
  }finally{
    if(name==='landing')G.setDawn(0,1);
    extent(old,size);G.waterTick=water;set(true);
  }
}
(async()=>{
  const r=await start({w:884,h:480});
  try{
    for(const [city,spots] of Object.entries(views)){
      await r.ev(async ([city,plain])=>{
        if(plain){G.sv.aa=0;G.applyQ()}
        const R=G.newRoad('xun');Object.assign(R,{city,bell:city==='xuan'?'gd':'quay',intro:2,tut:99,gate:true,bells:{gd:1,quay:1,hub:1},boss:{mu:1},doors:{lang:1}});
        await G.ui.start('xun');
      },[city,!!process.env.NOAA]);await r.run(1);
      for(const [name,...pos] of spots){
        await r.ev(([x,y,z,a])=>{G.P.reset(x,G.ground(x,z,y,2,2)??y,z,a);G.P.inv=5;G.snapCam()},pos);await r.run(.42);
        const {png,stats:q}=await r.ev(compare,[name,!!process.env.PIC,!!process.env.SWEEP]);
        console.log(name,JSON.stringify(q));
        for(const [k,v] of Object.entries(png))fs.writeFileSync(path.join(__dirname,'../tmp/far-'+name+'-'+k+'.png'),Buffer.from(v.split(',')[1],'base64'));
        assert.ok(q.count>0&&q.same);assert.equal(q.gl,0);assert.equal(q.underground,0);assert.equal(q.back,0);
        if(['den','arch','ding'].includes(name))assert.ok(q.changed<20);
        if(['quay','dye','landing','ferry','plank'].includes(name)&&q.k===3){
          const required=city==='que'?.25:.55;
          assert.ok(q.missing>500&&q.recovered>q.missing*required&&q.ratio<.95);
        }
        if(name==='landing'){assert.equal(q.near,0);assert.equal(q.dawn,0)}
        if(q.jump!==undefined)assert.ok(q.jump<.0005);
      }
    }
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
