// GPU=1 node test/costumes.js    ENGINE=webkit|firefox, FILE=1, KIT=1 or SKIP=small|limited|blocked
// Real startup. Every buffer must match a synchronous build, including a saved outfit.
const assert=require('node:assert/strict'),{open}=require('./lib');
const engine=process.env.ENGINE||'chromium',file=process.env.FILE==='1',kit=process.env.KIT==='1',skip=process.env.SKIP||'';
function trace(mode){
  const Native=window.Worker;
  window.castTest={opened:0,stopped:0,made:[],errors:[]};
  Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>mode==='small'?4:8});
  Object.defineProperty(navigator,'deviceMemory',{get:()=>mode==='limited'?4:8});
  window.Worker=class extends Native{
    constructor(url,...args){
      if(!url.endsWith('#cast'))return new Native(url,...args);
      if(mode==='blocked')throw Error('worker disabled');
      super(url,...args);castTest.opened++;
      this.addEventListener('message',e=>{if(e.data)castTest.made.push(e.data.key)});
      this.addEventListener('error',e=>castTest.errors.push(e.message||'worker error'))
    }
    terminate(){castTest.stopped++;super.terminate()}
  }
}
(async()=>{
  assert(['','small','limited','blocked'].includes(skip));
  const url=file?require('node:url').pathToFileURL(require('../tools/offline').build()).href:undefined;
  const {p,b}=await open(url,{engine,warm:true,offline:file,init:'('+trace+')('+JSON.stringify(skip)+')'});
  try{
    async function ready(){
      await p.waitForFunction(()=>G.ready||G.dead,null,{timeout:90000});
      await p.evaluate(()=>{G.manual=true;if(G.dead)throw Error('startup')});
      await p.waitForFunction(()=>!G.bootLooks.busy,null,{timeout:15000})
    }
    await ready();
    if(kit){
      await p.evaluate(()=>{
        const hats=['paper','mask','helm','paper','mask'];
        for(const [i,id] of Object.keys(G.START_FOR).entries()){
          const r=G.newRoad(id);Object.assign(r,{intro:2,city:'xuan',bell:'gd',bells:{gd:1}});
          Object.assign(r.eq,{head:hats[i],body:i%2?'brig':'plate',arm:i%2?'thin':'lead'});
          r.inv=[...new Set(r.inv.concat(Object.values(r.eq).filter(Boolean)))]
        }
        G.sv.cur='jiang';G.save()
      });
      await p.reload();await ready();
      assert.equal(await p.evaluate(()=>G.city),'xuan')
    }
    const out=await p.evaluate(()=>{
      for(let i=0;i<200&&G.warmLeft();i++)G.warmTick();
      if(G.warmLeft())throw Error('warm queue stuck');
      const stamp={...castTest,bytes:0,times:[],count:G.bootLooks.size};
      function compare(id,pal,seed){
        const v=G.charGeo(id,pal,seed),g=v.geo,face=g.hum.face;
        if(face&&!G.FACES[face])throw Error(id+' missing face '+face);
        const {s,wi}=G.buildSkin(id,pal,seed),ref=s.mesh().geometry;
        const same=(x,y)=>{
          const raw=a=>new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength),a=raw(x),b=raw(y);
          if(x.itemSize!==y.itemSize||x.normalized!==y.normalized||a.length!==b.length||a.some((t,i)=>t!==b[i]))throw Error(id+' vertex data');
          stamp.bytes+=a.length
        };
        same(g.index,ref.index);for(const n in ref.attributes)same(g.attributes[n],ref.attributes[n]);
        if(JSON.stringify([g.hbk,face,g.straw,v.wi,v.d])!==JSON.stringify([ref.hbk,ref.hum.face,s.straw,wi,s.d]))throw Error(id+' attachments');
        if(pal?.hd===1){
          if(G.FACES[face]?.pic!==(pal.pp?'zhi':'tong'))throw Error(id+' wrong picture');
          G.buildSkin(id);
          if(g.hum.face!==face)throw Error(id+' face replaced by a later build')
        }
        ref.dispose()
      }
      for(const {id,k} of G.folks)if(k!=='ying')compare(k,undefined,G.folkSeed(id));
      for(const id of Object.keys(G.START_FOR)){
        const pal=G.lookOf(G.sv.road[id]?.eq||G.START_FOR[id]),t=performance.now();
        G.stage(id,pal);
        stamp.times.push([id,Math.round((performance.now()-t)*10)/10]);
        compare(id,pal,1)
      }
      stamp.left=G.bootLooks.size;
      G.ui.title();
      return stamp
    });
    console.log(engine,file?'file':'web',out);
    assert.equal(out.opened,skip?0:1);
    assert.equal(out.stopped,out.opened);
    assert.deepEqual(out.errors,[]);
    assert.equal(new Set(out.made).size,skip?0:kit?10:5);
    assert.equal(out.count,skip?0:kit?4:5);
    assert.equal(out.left,0);
    assert(out.bytes>9000000)
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
