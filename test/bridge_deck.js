// GPU=1 node test/bridge_deck.js. Check the string bridge against the stone over the pipes and both landings.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
 const {b,ev,go}=await start();
 try{
  await go('xun',{tut:99,bell:'quay',gate:true,boss:{mu:1}});
  const q=await ev(()=>{
   const deck=G.floors.find(f=>f.area==='ridge'&&f.br===2),y=deck.y0,cut=[],strings=[],bottom=[];
   const a=new THREE.Vector3(),b=a.clone(),c=a.clone();
   G.scene.traverse(o=>{
    if(!o.isMesh||o.material!==G.wMat||!o.geometry.index)return;
    const {index,attributes:{position:p,aC,aL}}=o.geometry;
    for(let i=0;i<index.count;i+=3){
     const j=index.getX(i);a.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld);
     if(Math.abs(a.y-y)>.25||a.x< -23||a.x>17||a.z< -21||a.z> -13)continue;
     b.fromBufferAttribute(p,index.getX(i+1)).applyMatrix4(o.matrixWorld);
     c.fromBufferAttribute(p,index.getX(i+2)).applyMatrix4(o.matrixWorld);
     const tag=aC.array[4*j+3],m=tag>>4;
     if(m===6)strings.push([a.clone(),b.clone(),c.clone()]);
     if(Math.abs(a.y-b.y)>.0001||Math.abs(a.y-c.y)>.0001)continue;
     if(m===4&&a.y<y-.04)bottom.push([a.clone(),b.clone(),c.clone()]);
     if(Math.abs(a.y-y)<=.03)cut.push([a.clone(),b.clone(),c.clone(),m,tag,aL.getW(j)*Math.PI])
    }
   });
   const n=Math.round(deck.l/1.05),ray=new THREE.Ray(a,new THREE.Vector3(0,-1,0)),hit=b;
   const stone=new Set(),ends=new Set();let boards=0,flat=0,space=.1,error=0,grain=0;
   for(let i=0;i<n;i++)for(const s of [-1.31,0,1.31]){
    const t=deck.l*(i+.5)/n,x=deck.x0+deck.dx*t-deck.dz*s,z=deck.z0+deck.dz*t+deck.dx*s;
    ray.origin.set(x,y+1,z);
    let plank,ledge;
    for(const [u,v,w,m,tag,angle]of cut)if(ray.intersectTriangle(u,v,w,true,hit)){
     if(m===4){
      plank=hit.y;
      grain=Math.max(grain,tag===76?Math.abs(deck.dx*Math.cos(angle)-deck.dz*Math.sin(angle)):1)
     }else ledge=hit.y
    }
    if(plank==null)continue;
    boards++;error=Math.max(error,Math.abs(plank-y));
    if(ledge==null)continue;
    const gap=plank-ledge;space=Math.min(space,Math.abs(gap));
    if(Math.abs(gap)<.002)flat++;
    if(Math.abs(x)<7.2)stone.add(i);else ends.add(i)
   }
   // Probe the real underside of each plank where each of the nine strings crosses it.
   const top=faces=>{
    let h=-Infinity;
    for(const [u,v,w]of faces)if(ray.intersectTriangle(u,v,w,false,hit))h=Math.max(h,hit.y);
    return h
   };
   let floating=0,largest=0;
   for(let i=0;i<n;i++)for(let j=-4;j<=4;j++){
    const t=deck.l*(i+.5)/n,s=j*.4;
    ray.origin.set(deck.x0+deck.dx*t-deck.dz*s,y+.02,deck.z0+deck.dz*t+deck.dx*s);
    const gap=top(bottom)-top(strings);
    if(!Number.isFinite(gap))throw Error('missing board or string '+i+'/'+j);
    if(gap>0)floating++;
    largest=Math.max(largest,gap)
   }
   return {n,boards,flat,space,error,grain,floating,largest,stone:stone.size,ends:ends.size}
  });
  console.log(q);
  assert.ok(q.boards===3*q.n&&q.stone===14&&q.ends>0,'missing timber, lintel or landing samples');
  assert.ok(q.flat===0&&q.space>.002&&q.error<.012,'the timber and supporting stone share the same depth');
  assert.equal(q.floating,0,'planks must rest on the strings');
  assert.ok(q.grain<.007,'grain must follow each board across the bridge')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
