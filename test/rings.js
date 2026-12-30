// The seal as worn, plus two deaths away from the bell without recovering the first drop. node test/rings.js
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const r=await start(),{go,ev,run}=r;
  try{
    for(const item of ['brand','coin','doll']){
      await go('xun',{tut:99,gate:true,bells:{quay:1},bell:'quay',souls:1000,lv:{vit:6,str:4,end:3}});
      await run(2);
      await ev(k=>{const M=G.run,R=M.R;R.inv.push(k);R.eq.ring=k;M.refit();M.save()},item);
      if(item==='brand'){
        const [plain,seal]=await ev(()=>[null,'brand'].map(k=>{
          const M=G.run,p=G.P;M.R.eq.ring=k;M.refit();p.reset(-3,1,93,Math.PI);p.inv=0;
          const h=p.hp;p.hurt(40,0,null);
          return{hp:p.hpM,loss:h-p.hp,dmg:p.b.dmg,st:p.stM,cap:M.sheet.cap}
        }));
        assert.equal(seal.hp-plain.hp,27);assert.equal(seal.st-plain.st,21);assert.equal(seal.cap-plain.cap,9);
        assert.ok(Math.abs(seal.dmg-plain.dmg-.18)<1e-6&&Math.abs(seal.loss/plain.loss-1.25)<1e-6);
        assert.ok(seal.hp/seal.loss<plain.hp/plain.loss);
        console.log('ok  坐名印',plain,seal);continue
      }
      const actual=[];
      for(let i=0;i<2;i++){
        actual.push(await ev(k=>{
          const p=G.P;p.reset(-35.5,1,57,Math.PI);p.safe={x:p.x,y:p.y,z:p.z};p.inv=0;p.hurt(9999,0,null);
          const R=JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun;
          return [R.souls,R.drop?.n||0,R.eq.ring,R.inv.includes(k)]
        },item));
        await run(5.6);assert.equal(await ev('!G.P.dead'),true);
      }
      assert.deepEqual(actual,item==='coin'?[[700,300,'coin',true],[490,210,'coin',true]]:[[1000,0,null,false],[0,1000,null,false]]);
      console.log('ok ',item,actual)
    }
  }finally{await r.b.close()}
})()
