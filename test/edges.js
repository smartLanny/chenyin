// 30 frames of a run through the market while turning. GPU=1 [DPR=2] [NOAA=1] [PIC=1] node test/edges.js [prefix] [runner]
const {start}=require('./n'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [, ,out='edges',who='xun']=process.argv;
(async()=>{
 const r=await start(),{ev,go,run}=r;
 try{
  await ev(off=>{Math.random=RNG(673);G.sv.aa=off?0:1;G.applyQ()},!!process.env.NOAA);
  await go(who,{tut:99,gate:true,bells:{quay:1},bell:'quay',boss:{mu:1}});
  await ev(()=>{for(const a of G.actors.slice())if(a.mon)a.remove();const p=G.P;p.reset(0,2,46,Math.PI);G.snapCam()});await run(.5,60);
  const result=await ev(pic=>{
    const c=G.r.domElement,W=c.width,H=c.height,k=W/390,n=30,w=Math.ceil(120*k),h=Math.ceil(110*k);
    const buf=document.createElement('canvas'),ctx=buf.getContext('2d',{willReadFrequently:true});
    buf.width=6*w;buf.height=5*h;
    // The resolve stores the moving character mask in the high bit. Don't count the street or the highlights on tiles.
    const mask=buf.cloneNode(),mx=mask.getContext('2d',{willReadFrequently:true});
    const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),picU={value:null};
    const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
      uniforms:{pic:picU},depthTest:false,depthWrite:false,
      vertexShader:'varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:'varying vec2 tc;uniform sampler2D pic;void main(){gl_FragColor=vec4(vec3(step(.5,texture2D(pic,tc).a)),1.);}'
    }));q.frustumCulled=false;scene.add(q);
    const shot=i=>{
      const p=G.P,v=new THREE.Vector3(p.x,p.ly+1.45,p.z).project(G.cam);
      const x=Math.round((v.x*.5+.5)*W-w*.5),y=Math.round((.5-v.y*.5)*H-h*.5);
      ctx.drawImage(c,x,y,w,h,i%6*w,(i/6|0)*h,w,h);
      if(G.taa.on){
        picU.value=G.fin.uniforms.i.value;
        const auto=G.r.shadowMap.autoUpdate;G.r.shadowMap.autoUpdate=false;G.r.render(scene,cam);G.r.shadowMap.autoUpdate=auto;
        mx.drawImage(c,x,y,w,h,i%6*w,(i/6|0)*h,w,h)
      }
    };
    for(let i=0;i<10;i++)G.frame(1/60);
    const p=G.P,z=p.z;G.inp.mz=-1;
    for(let i=-8;i<n;i++){G.look(2.6,.25);G.frame(1/60);if(i>=0)shot(i)}
    let peaks=0,isolated=0,ink=0,energy=0,detail=0,moving=0;
    for(let i=0;i<n;i++){
      const a=ctx.getImageData(i%6*w,(i/6|0)*h,w,h).data,m=mx.getImageData(i%6*w,(i/6|0)*h,w,h).data;
      for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
        const j=4*(w*y+x),l=a[j+1],hue=(a[j]>l+4&&l>a[j+2]+7);
        if(G.taa.on&&!m[j])continue;
        moving++;
        const d1=l-a[j-3],d2=l-a[j+5],d3=l-a[j+1-w*4],d4=l-a[j+1+w*4];
        detail+=Math.abs(d1)+Math.abs(d3);
        if(!hue||l<65)continue;
        ink++;energy+=l;
        if(Math.min(d1,d2,d3,d4)>16)isolated++;
        if(d1+d2+d3+d4>104)peaks++
      }
    }
    return {size:[W,H,G.W],frames:n,enabled:G.taa.on,distance:Math.round((z-p.z)*100)/100,moving,peaks,isolated,ink,energy,detail,strip:pic?buf.toDataURL('image/png').split(',')[1]:null}
  },!!process.env.PIC);
  const {strip,...report}=result;console.log(who,report);
  assert.ok(report.distance>1.2&&report.detail>0&&report.moving>3000);
  if(strip)fs.writeFileSync(path.join(__dirname,'../tmp/'+out+'.png'),Buffer.from(strip,'base64'))
 }finally{await r.b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
