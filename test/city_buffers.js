// node test/city_buffers.js. Exercise city chunk boundaries, rollback and the worker's packed format without a browser.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
for(const name of ['three','util','kit']){
  const file=path.join(__dirname,'../docs',name+'.js');
  vm.runInThisContext(fs.readFileSync(file,'utf8'),{filename:name+'.js'});
}
const city=new G.Kit(),big=city.buf(-24,-.01,false),next=city.buf(-24.001,-.01,false),two=city.buf(-24,-.01,true);
assert.equal(big,city.buf(-.01,-24,false));
assert.equal(city.ch.size,3);
assert.notEqual(big,next);assert.notEqual(big,two);
const point=(b,i)=>{
  const j=b.v(i*.5,i*.25,-i,0,1,0,.4,.6,.5,3,.08);
  b.nr[4*j+3]=i%2?-111:108;
  b.l[4*j]=i%251;
  return j;
};
for(const b of [next,two])for(let i=0;i<3;i++)point(b,i+7);
next.ix.push(0,1,2);two.ix.push(2,1,0);two.layered='den';
city.lamps.push({x:-24,y:3,z:-.01});
const add=i=>big.ix.push(point(big,i),0,1);
function check(width){
  const data=structuredClone(city.pack()),copy=new G.Kit();
  assert.equal(data.ix.BYTES_PER_ELEMENT,width);
  assert.equal(data.p.length,3*(big.n+next.n+two.n));
  assert.equal(data.ix.length,big.ix.length+next.ix.length+two.ix.length);
  copy.unpack(data);
  assert.deepEqual(copy.pack(),data);
  assert.deepEqual([...copy.ch.keys()],[...city.ch.keys()]);
  for(const [id,b] of city.ch){
    const v=copy.ch.get(id),a=b.geo(),c=v.geo();
    assert.equal(v.two,b.two);assert.equal(v.layered,b.layered);
    assert.equal(v.n,b.n);assert.equal(v.ix.length,b.ix.length);
    for(const k of ['position','aN','aC','aL'])assert.deepEqual(c.attributes[k].array,a.attributes[k].array);
    assert.deepEqual(c.index.array,a.index.array);
    a.dispose();c.dispose();
  }
}
for(let i=0;i<65535;i++)add(i);
check(2);
const mark=city.mark();
add(65535);
assert.equal(big.ix.a.BYTES_PER_ELEMENT,2);
check(4);
add(65536);
assert.equal(big.ix.a.BYTES_PER_ELEMENT,4);
for(let i=65537;i<=70500;i++)add(i);
for(let i=0;i<big.n;i++){
  assert.equal(big.ix.a[3*i],i);assert.equal(big.p[3*i],i*.5);
  assert.equal(big.nr[4*i+3],i%2?-111:108);assert.equal(big.l[4*i],i%251);
}
next.ix.push(...new Array(3000).fill(2));
check(4);
city.cut(mark);
assert.equal(big.n,65535);assert.equal(next.ix.length,3);
check(2);
const actor=new G.Buf(16384);actor.grow();assert.equal(actor.cap,32768);
console.log('ok · city chunk boundaries, 16/32 bit indices, packed geometry and rollback');
