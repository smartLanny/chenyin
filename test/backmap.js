// GPU=1 node test/backmap.js. Compare the cloth contact grid with the rig's own bone transforms.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start();
  try{
    await r.ev(()=>{
      const next=G.backMap,counts=window.checked={grids:0,bytes:0,edge:0,cache:0,ids:{}};
      G.render=()=>{};G.readInput=()=>{};Math.random=RNG(34544);
      const ref=new Float32Array(15*20),v=new THREE.Vector3();
      G.backMap=(rig,at)=>{
        if(rig.bkg){counts.cache++;return next(rig,at)}
        const g=next(rig,at),h=rig.hm,c=Math.cos(rig.yaw),s=Math.sin(rig.yaw);
        if(next(rig,at)!==g||g.length!==ref.length||g.H!==h.H*.88)throw Error('grid cache');
        // The first call fills h.tb with the same skin samples the clothes touch.
        ref.fill(9);
        for(const [p,w] of h.tb.concat(rig.mesh.geometry.hbk||[])){
          const [a,b,t]=typeof w==='number'?[w,w,0]:w;
          const pose=i=>{
            const o=h.c[i]||h.c[1];
            return rig.world(i,p[0]-o[0],p[1]-o[1],p[2]-o[2],v)
          };
          const u=pose(a).clone().multiplyScalar(1-t);
          if(t>0)u.addScaledVector(pose(b),t);
          const dx=u.x-at.x,dz=u.z-at.z;
          const i=Math.round(((dx*c-dz*s)/rig.s/.45+1)/2*14),j=Math.round((u.y-rig.wy)/rig.s/g.H*19);
          const z=(dx*s+dz*c)/rig.s;
          for(let y=j-1;y<=j+1;y++)for(let x=i-1;x<=i+1;x++){
            if(y<0||y>=20||x<0||x>=15)continue;
            const value=z+(x===i&&y===j?0:.012);
            if(value<ref[y*15+x])ref[y*15+x]=value
          }
        }
        for(let k=0;k<g.length;k++)if(!Object.is(g[k],ref[k]))throw Error('cell '+k+' at grid '+counts.grids);
        counts.grids++;counts.bytes+=g.byteLength;
        return g
      };
      const p=new THREE.Vector3(),s=Object.create(G.Rig.prototype);
      Object.assign(s,{s:1,wx:0,wy:0,wz:0,yaw:0,q:[new THREE.Quaternion()],pos:[new THREE.Vector3()]});
      for(let j=-3;j<=22;j++)for(let i=-3;i<=17;i++)for(const f of [0,.499999999999,.5,.500000000001]){
        // A single sample makes an extra or missing neighbour observable.
        const b=[((i+f)*2/14-1)*.45,(j+f)*1.76/19,(i+j)%3===0?-0:-.11];
        s.mesh={geometry:{}};s.hm={c:[[0,0,0]],H:2,tb:[[b,0]]};s.bkg=null;
        G.backMap(s,p);counts.edge++
      }
    });
    for(const id of ['xun','shi','jiang','du','zhu']){
      await r.go(id,{tut:99,gate:true,bells:{quay:1},inv:['head0','helm','body0','plate','arm0']});
      await r.ev(id=>{
        const M=G.run,P=G.P,point=new THREE.Vector3();
        for(const f of M.foes)if(f.a)f.a.remove();M.foes=[];
        const start=checked.grids;
        for(const [j,body] of ['body0','plate','plate','body0'].entries()){
          M.R.eq.head=j>1?'helm':'head0';M.R.eq.body=body;M.refit();
          const hz=[30,60,90,120][j],dt=1/hz;
          for(let n=0;n<hz*2;n++){
            if(!n){P.reset(-35.5,1,57,Math.PI);P.stam=P.stM}
            if(n===Math.floor(hz*.55))P.attack(1);
            P.yaw+=dt*2.7;G.frame(dt);
            const r=P.rig;if(!r.hm)throw Error('no human rig');
            r.world(0,0,0,0,point);r.bkg=null;G.backMap(r,point)
          }
        }
        checked.ids[id]=checked.grids-start;
      },id)
    }
    const totals=await r.ev(()=>checked);
    assert(Object.values(totals.ids).every(q=>q>=600));
    console.log(JSON.stringify(totals))
  }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
