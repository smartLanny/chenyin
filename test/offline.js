// Open a portable copy in a browser with networking disabled, without a server or a permissive file flag.
const {launch}=require('./browser'),{build}=require('../tools/offline'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
(async()=>{
  const id=process.env.ENGINE||'chromium',touch=id!=='firefox';
  const file=pathToFileURL(build()).href,b=id==='chromium'?await launch():await require('playwright-core')[id].launch(),errors=[],workers=[];
  try{
    const c=await b.newContext({offline:true,...(touch?{hasTouch:true,isMobile:true}:{}),viewport:{width:390,height:844}}),p=await c.newPage();
    const tap=s=>p.locator(s).first()[touch?'tap':'click']();
    p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network request '+r.url().slice(0,100))});
    p.on('pageerror',e=>errors.push(e.stack?.slice(0,300)||e.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,220))});
    p.on('worker',w=>workers.push(w.url().split('#')[0].slice(0,12)));
    await p.addInitScript(()=>{
      const Native=window.Worker;
      window.mapped=[];
      window.Worker=class extends Native{
        constructor(url,...args){
          super(url,...args);const type=url.endsWith('#city')?'city':url.endsWith('#cast')?'cast':'skin';
          this.addEventListener('message',e=>{if(e.data&&typeof e.data==='object'&&!mapped.includes(type))mapped.push(type)});
          this.addEventListener('error',e=>mapped.push(e.message||'worker error'))
        }
      }
    });
    const ready=()=>p.waitForFunction(()=>G.ready&&G.SFXB&&getComputedStyle(document.getElementById('load')).opacity==='0',null,{timeout:90000});
    await p.goto(file+(process.env.WARM?'':'?cold'));await ready();
    console.log('offline title',await p.evaluate(()=>[G.mode,document.fonts.check('16px CYT'),mapped]),errors);
    await tap('[data-a=sel]');await tap('#scr [data-go]');
    await p.waitForFunction(()=>G.mode==='game'&&G.P&&G.P.hp>0);
    await p.evaluate(()=>{G.manual=true;Object.assign(G.newRoad('xun'),{intro:2,tut:99,souls:277,bells:{quay:1}});G.ui.start('xun');for(let i=0;i<24;i++)G.frame(1/30);G.run.save()});
    await p.waitForFunction(()=>mapped.includes('city')&&mapped.includes('skin'),null,{timeout:16000});
    console.log('workers',workers,await p.evaluate(()=>mapped));
    await p.screenshot({path:require('node:path').join(__dirname,'../tmp/portable-'+id+'.jpg'),quality:90});
    await p.reload();await ready();
    await tap('[data-a=go]');await p.waitForFunction(()=>G.mode==='game'&&G.P);
    assert.deepEqual(await p.evaluate(()=>[G.P.id,G.run.R.souls]),['xun',277]);
    await p.evaluate(()=>{G.manual=true;G.travel('xuan',[0,0,57.4,Math.PI])});
    await p.waitForFunction(()=>G.city==='xuan'&&G.mode==='game'&&!G.lost);
    await p.evaluate(()=>{G.frame(1/30);G.travel('que',[-5,.4,108,Math.PI])});
    await p.waitForFunction(()=>G.city==='que'&&G.mode==='game'&&!G.lost);
    assert.equal(await p.evaluate(()=>G.run.R.souls),277);
    assert.deepEqual(errors,[]);console.log('ok · one offline file, city and skin workers, real input, reload and both cities')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
