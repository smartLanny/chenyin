// GPU=1 node test/face_query.js. Compare the depth index with an unfiltered face,
// including both sides of the bin boundaries and a painter's temporary selection.
const {start}=require('./n'),assert=require('node:assert/strict');
(async()=>{
  const {b,ev}=await start();
  try{
    const result=await ev(()=>{
      let checks=0,hits=0,selections=0,full=0,selected=0;
      for(const [i,id] of Object.keys(G.BODY.p).entries()){
        const h=new G.Human({},id,[1.64,1.86,2.07][i%3]);
        h.face(0,0);const all=h.fz,plain=all.slice(),v=h.o.v;
        const check=(x,y)=>{
          const a=h.face(x,y);
          h.fz=plain;const b=h.face(x,y);h.fz=all;
          if(!Object.is(a,b))throw Error(id+' '+x+', '+y+': '+a+' vs '+b);
          full+=all.length;selected+=all.rows[Math.floor(y*128)]?.length||0;
          checks++;if(a!=null)hits++
        };
        for(const k of Object.keys(all.rows)){
          for(const u of [-1e-9,0,1e-9]){
            check(0,k/128+u);check(-.025*h.H,k/128+u)
          }
        }
        for(let f=0;f<all.length;f+=11){
          const [a,b,c]=all[f];
          const x=(v[a]+v[b]+v[c])/3,y=(v[a+1]+v[b+1]+v[c+1])/3;
          check(x,y);check(v[a],v[a+1]);
          // The weights used by face() admit a small overlap at a triangle's edge.
          check(v[a]*1.0008-.0004*(v[b]+v[c]),v[a+1]*1.0008-.0004*(v[b+1]+v[c+1]));
          h.fz=[];
          if(h.face(x,y)!==null)throw Error('ignored selected triangles');
          h.fz=all;selections++
        }
      }
      return {checks,hits,selections,full,selected}
    });
    console.log(result);
    assert.ok(result.checks>1000&&result.hits>300&&result.selections>100);
    assert.ok(result.selected*4<result.full)
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
