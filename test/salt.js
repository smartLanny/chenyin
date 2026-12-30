// Interrupt a real swing. Check the rendered torso during slow motion. GPU=1 [PIC=1] node test/salt.js
const {start}=require('./n'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
  const r=await start({w:440,h:510});
  try{
    for(const d of [2.1,3.8,6.4]){
      await r.go('du',{tut:99,gate:true,bells:{quay:1},bell:'quay'});await r.run(1.4);
      const {rows,jpg}=await r.ev(([d,pic])=>{
        const p=G.P,M=G.run,b=M.foes.find(f=>f.k==='husk').a;
        for(const f of M.foes)if(f.a&&f.a!==b)f.a.remove();
        M.foes=M.foes.filter(f=>f.a===b);
        p.reset(-35.5,1,57,Math.PI);b.reset(p.x,p.y,p.z-d,0);b.act=true;b.ai.tick=b.ai.next=()=>{};
        G.setLock(b,1);G.snapCam();Math.random=RNG(514);
        const draw=G.render,frame=()=>G.frame(1/60);G.render=()=>{};
        for(let i=0;i<30;i++)frame();
        b.begin(b.M.L[0],'L');for(let i=0;i<60&&b.t<b.wt-.19;i++)frame();
        p.skill();for(let i=0;i<6;i++)frame();
        const src=G.r.domElement,buf=document.createElement('canvas'),ctx=buf.getContext('2d',{willReadFrequently:true});
        buf.width=120*4;buf.height=120*4;
        const rows=[];for(let i=0;i<16;i++){
          frame();draw();
          const pos=(k,y)=>b.rig.world(k,0,y,0,V3()).project(G.cam);
          const center=pos(1,.05),hi=pos(2,.16),h=Math.min(116,Math.max(12,Math.round((hi.y-center.y)*src.height))),w=Math.round(h*.46);
          const x=Math.round((.5+center.x/2)*src.width),y=Math.round((.5-center.y/2)*src.height);
          const u=i%4*120,v=Math.floor(i/4)*120;
          ctx.drawImage(src,x-60,y-60,120,120,u,v,120,120);
          // Count white, not the coloured sparks. No DOM, text or target marker is drawn onto this canvas.
          const px=ctx.getImageData(u+60-(w>>1),v+60-(h>>1),w,h).data;
          let white=0;for(let q=0;q<px.length;q+=4)if(Math.min(px[q],px[q+1],px[q+2])>215)white++;
          rows.push([b.state,p.res,b.flash,+((white*4)/px.length).toFixed(3)])
        }
        G.render=draw;return{rows,jpg:pic?buf.toDataURL('image/jpeg',.96).split(',')[1]:null}
      },[d,!!process.env.PIC]);
      if(jpg)fs.writeFileSync(path.join(__dirname,'../tmp/salt-'+d+'.jpg'),Buffer.from(jpg,'base64'));
      const max=Math.max(...rows.map(a=>a[3]));
      console.log(d+' m',rows.map(a=>a[3]).join(' '));
      assert.ok(rows.every(([s,res,flash])=>s==='broken'&&res===20&&flash===0),'the gun opened the enemy');
      assert.ok(max<.22,'a white flash concealed the opening at '+d+' m');
    }
  }finally{await r.b.close()}
})()
