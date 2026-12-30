// GPU=1 node test/drape.js. Check the two layers against independent tangents on real combat poses.
const {start}=require('./n'),brain=require('./brain'),assert=require('node:assert/strict');
(async()=>{
 const r=await start({w:390,h:844});
 try{
  await r.ev(()=>{
    const D=G.cloth.Drape.prototype,draw=D.draw;
    G.render=()=>{};window.coats={};
    D.draw=function(){
      const attrs=[this.out.p,this.out.a,this.lin.p,this.lin.a],versions=attrs.map(a=>a.version);
      draw.call(this);
      const name=this.constructor.name,count=coats[name]=(coats[name]||0)+1;
      if(attrs.some((a,i)=>a.version!==versions[i]+1))throw Error(name+' missing upload');
      const {nc:w,nr:h,S,SN,D,sf,a0,th}=this,s=this.r.s,[outer,face,inner,back]=attrs.map(a=>a.array);
      const eq=(a,b)=>{if(!(Math.abs(a-b)<1e-5))throw Error(name+' cloth mismatch '+a+' / '+b)};
      const point=(a,i,j)=>new THREE.Vector3().fromArray(a,3*(clamp(j,0,h-1)*w+clamp(i,0,w-1)));
      const normal=(a,i,j)=>point(a,i+1,j).sub(point(a,i-1,j)).cross(
        point(a,i,j+1).sub(point(a,i,j-1))).normalize().toArray();
      // Every corner, plus a different point each frame, including the hem.
      for(const k of [0,w-1,(h-1)*w,h*w-1,count*139%(w*h)]){
        const i=k%w,j=k/w|0,n=normal(S,i,j),f=normal(outer,i,j);
        for(let a=0;a<3;a++){
          const t=3*k+a,l=4*k+a;
          eq(SN[t],n[a]);eq(outer[t],S[t]+n[a]*D[k]*s);
          eq(inner[t],outer[t]-f[a]*th*s);
          eq(face[l],lerp(f[a],n[a],sf));eq(back[l],-face[l])
        }
        eq(face[4*k+3],clamp(a0[0]+D[k]*a0[1],.45,1));eq(back[4*k+3],.55)
      }
    }
  });
  for(const [hero,boss] of [['jiang','hounds'],['zhu','heng'],['du','shades']]){
    await r.ev(([hero,boss])=>{Math.random=RNG(1432);G.startRush(hero,boss)},[hero,boss]);
    await r.ev(brain,[.82,'boss']);
    await r.ev(()=>{for(const hz of [30,60,90,120])for(let i=0;i<hz*2;i++)G.frame(1/hz)})
  }
  const v=await r.ev(()=>coats);
  for(const name of ['Scarf','Cloak','Sleeve','Capelet'])assert(v[name]>60,name);
  console.log(JSON.stringify(v))
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
