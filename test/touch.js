// 真的触摸事件：摇杆、转镜头、每个按键、长按、归钟、行囊、暂停、地图
const { start } = require('./n');
(async () => {
  const r = await start(), p = r.p, cdp = await p.context().newCDPSession(p);
  let bad = 0;
  const ok = (n, v, x = '') => { if (!v) { bad++; process.exitCode = 1; } console.log(v ? 'ok  ' : 'FAIL', n, x); };
  const is = async (n, e) => { const v = await r.ev(e); ok(n, v === true, v === true ? '' : JSON.stringify(v)); };
  const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  const at = async sel => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const tap = async (id, hold = .05, after = .05) => { const [x, y] = await at('#' + id); await T('touchStart', [[x, y, 5]]); await r.run(hold); await T('touchEnd', []); await r.run(after); };
  const btn = async sel => { await p.touchscreen.tap(...await at('#scr ' + sel)); await r.run(.2); };

  // 标题到选人到开始
  await btn('[data-a=sel]'); await btn('.tabs button:nth-child(2)'); await r.run(.6); await btn('[data-go]'); await r.run(1);
  await is('选了石犁进游戏', "G.P.id==='shi'&&G.mode==='game'&&!G.paused");
  // 站到沉市归钟旁边再试按键
  await r.go('shi', { tut: 99, gate: true, bells: { quay: 1 }, bell: 'quay' }); await r.run(1.5);
  await r.ev("for(const a of [...G.actors])if(a.mon)a.remove();G.threat=()=>0;0");
  const a = await r.ev('[G.P.x,G.P.z]');
  await T('touchStart', [[86, 740, 1]]); await T('touchMove', [[86, 680, 1]]); await r.run(.8);
  const b = await r.ev('[G.P.x,G.P.z]'), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
  ok('推摇杆会走', d > 1, d.toFixed(1) + ' 米');
  const D = await at('#kD');
  await T('touchStart', [[86, 680, 1], [...D, 2]]); await r.run(.6);
  await is('推着摇杆按住闪避是疾跑', 'G.P.sprint===true');
  await T('touchEnd', [[...D, 2]]); await r.run(.3); await is('松开就不跑了', 'G.P.sprint===false');
  await T('touchStart', [[86, 680, 1], [...D, 2]]); await r.run(.05); await T('touchEnd', [[...D, 2]]); await r.run(.1);
  await is('短按是翻滚', "G.P.state==='evade'"); await r.run(1);
  const y0 = await r.ev('G.camYaw'); await T('touchStart', [[86, 680, 1], [250, 350, 3]]);
  for (let i = 1; i < 9; i++) { await T('touchMove', [[86, 680, 1], [250 + i * 10, 350, 3]]); await r.run(.03); }
  ok('右边拖动转镜头', Math.abs(await r.ev('G.camYaw') - y0) > .1); await T('touchEnd', []); await r.run(.6);
  await is('松手站住', 'Math.hypot(G.P.vx,G.P.vz)<.2');
  await tap('kA'); await is('轻击', "G.P.state==='atk'&&G.P.tag==='L'"); await r.run(1.4);
  await tap('kA', .5); await is('按住是蓄力重击', "G.P.state==='atk'&&G.P.tag==='H'"); await r.run(2);
  const S = await at('#kS'); await T('touchStart', [[...S, 5]]); await r.run(.5); await is('按住技是举盾', "G.P.state==='guard'");
  await T('touchEnd', []); await r.run(.2); await is('松开放下', "G.P.state==='free'");
  await r.ev('G.P.hp=40;0'); await tap('kH'); await r.run(1.4); await is('息回血', 'G.P.hp>80');
  await r.ev('G.P.res=100;0'); await tap('kU'); await is('绝技', "G.P.state==='atk'&&G.P.tag==='U'"); await r.run(2.5);
  await r.go('shi', { tut: 99, gate: true, bells: { quay: 1 }, bell: 'quay' }); await r.run(.5);
  await r.ev("{const b=G.bells.find(b=>b.id==='quay');G.P.reset(b.x+1.2,b.y,b.z,0);G.snapCam()}"); await r.run(.5);
  await is('归钟旁边有提示', "!!(G.run.ctx&&G.run.ctx.k==='bell')"); await tap('ctx', .05, 1); await is('归钟的页面', "G.paused&&!!document.querySelector('#scr.on')");
  await r.ev('G.ui.close();0'); await r.run(.2); await tap('bPack'); await is('行囊', "G.paused&&!!document.querySelector('#scr .slots')");
  await r.ev('G.ui.close();0'); await r.run(.2); await tap('bPause'); await is('暂停', 'G.paused'); await btn('[data-m]'); await is('地图', "!!document.getElementById('mapc')");
  // 手机上不写按键名，插了键盘也一样
  await r.ev('G.ui.close();0'); await r.run(.2); await p.keyboard.press('KeyQ'); await r.run(.2);
  await is('手机上按过键盘，也不出现按键名', "!document.body.classList.contains('kb')&&[...document.querySelectorAll('kbd,k-w,.kw')].every(e=>getComputedStyle(e).display==='none')");
  await r.ev('G.ui.how(G.ui.close);0'); await is('玩法里没有左键、空格', "!/左键|右键|空格|WASD/.test(document.querySelector('#scr').innerText)");
  console.log(bad ? bad + ' 项没过' : '全部通过'); await r.b.close();
})();
