// node adapt.js: 用几种假想的手机，看画质档位怎么跟着每帧耗时变
const{start}=require('./n');(async()=>{const r=await start({w:390,h:844,dpr:3});await r.go('xun',{tut:99,gate:true});await r.run(.2);
const L=await r.ev(()=>{const out=[],rs=G.resize;const lv=G.level,ss=G.setSize;G.setSize=()=>{};
 const reset=()=>{Object.assign(G.adaptS,{w:[],skip:90,md:'',good:0,since:99,hold:0,from:0,n:0,cap:0,back:0});delete G.sv.ql;G.sv.q=0;G.applyQ()};
 const cost=[1,.8,.62,.48,.38];const phone=(name,full,o={})=>{reset();let t=0,tr=[],hist=[];for(let f=0;f<(o.sec||60)*60;f++){const l=lv();let g=full*(cost[l]*.8+.2);if(o.heat&&f>1800)g*=1.6;let ms=o.cap?Math.max(33.33,Math.ceil(g/16.67-.02)*16.67):Math.max(16.67,Math.ceil(g*(1+.08*Math.sin(f*7.3))/16.67-.02)*16.67);if(o.stall&&f<200&&f%9===0)ms=60;if(o.stall&&f<20)ms=100;G.adapt(Math.min(100,ms));if(!tr.length||tr[tr.length-1][1]!==lv())tr.push([+(t/1000).toFixed(1),lv()]);t+=ms}out.push(name+': '+tr.map(x=>x[0]+'s→'+x[1]).join('  '))};
 phone('快手机',9);phone('快手机，开局卡顿',9,{stall:1});phone('中等，满档 20 毫秒',20);phone('慢手机，满档 34 毫秒',34);phone('太慢，每帧都超过 90 毫秒',160);phone('省电模式锁 30 帧',9,{cap:1});phone('发热以后变慢',13,{heat:1,sec:120});G.setSize=ss;return out});console.log(L.join('\n'));
// 每一档实际画多少像素：先画多大，再放大到多大，单位百万
for(const[n,w,h]of[['手机 390x844',390,844],['手机横屏 844x390',844,390],['小平板 744x1133',744,1133],['大平板 1024x1366',1024,1366]]){await r.p.setViewportSize({width:w,height:h});console.log(n,await r.ev(()=>{const q=[],s=G.setSize;let a;G.setSize=(...x)=>{a=x};for(let i=0;i<5;i++){G.sv.q=0;G.sv.ql=i;G.applyQ();q.push((a[0]*a[1]*a[2]**2/1e6).toFixed(2)+'→'+(a[0]*a[1]*a[3]**2/1e6).toFixed(2))}delete G.sv.ql;G.applyQ();G.setSize=s;return q.join('  ')+'  从第 '+(G.level()+1)+' 档开始'}))}
await r.b.close()})()
