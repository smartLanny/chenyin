// 真的键盘和鼠标事件：每个键、转镜头、锁鼠标、Esc、滚轮、菜单、对话、过场、倒下。node test/desk.js [a 动作 | b 页面 | c 平板]；NOLOCK=1 假装浏览器不让锁鼠标，NOLOCK=2 假装没有这个功能
const { start } = require('./n'), part = process.argv[2];
(async () => {
  const r = await start({ w: 1280, h: 720, desk: 1 }), p = r.p, K = p.keyboard, M = p.mouse;
  let bad = 0;
  const ok = (n, v, x = '') => { if (!v) { bad++; process.exitCode = 1; } console.log(v ? 'ok  ' : 'FAIL', n, x); };
  const is = async (n, e) => { const v = await r.ev(e); ok(n, v === true, v === true ? '' : JSON.stringify(v)); };
  const wait = ms => p.waitForTimeout(ms), at = async sel => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const click = async sel => { await M.move(...await at('#scr ' + sel)); await M.down(); await M.up(); await wait(40); await r.run(.3); };
  const key = async (c, hold = .05, after = .05) => { await K.down(c); await r.run(hold); await K.up(c); await wait(20); await r.run(after); };
  const but = async (b, hold = .05, after = .05) => { await M.down({ button: b }); await r.run(hold); await M.up({ button: b }); await wait(20); await r.run(after); };
  let mx = 640, my = 360; const move = async (dx, dy, n = 6) => { for (let i = 0; i < n; i++) { mx += dx / n; my += dy / n; await M.move(mx, my); await r.run(.03); } };
  const LK = '!!document.pointerLockElement';
  // 动画不多，声音也不要，省下时间
  await r.ev(n => { const s = G.setSize; G.taa.on = false; G.setSize = (w, h) => s(w, h, .3); G.resize(); if (n === 1) HTMLCanvasElement.prototype.requestPointerLock = () => Promise.reject(new Error('no')); if (n === 2) delete Element.prototype.requestPointerLock; }, +process.env.NOLOCK || 0);
  await is('一开始就是键盘鼠标的样子', "document.body.classList.contains('kb')&&document.body.classList.contains('big')");

  await click('[data-a=sel]'); await key('ArrowRight'); await click('.tabs button:nth-child(2)'); await click('[data-go]'); await r.run(1);
  await is('选了石犁进游戏', "G.P.id==='shi'&&G.mode==='game'");
  const fresh = async (id = 'shi') => { await r.go(id, { tut: 99, gate: true, bells: { quay: 1 }, bell: 'quay' }); await r.run(1.5); await r.ev("G.ui.close();for(const a of [...G.actors])if(a.mon)a.remove();G.threat=()=>0;0"); await r.run(.2); };
  await fresh(); await M.move(640, 360); await but('left'); await wait(150); await r.run(1.5);
  const locks = await r.ev(LK); ok(process.env.NOLOCK ? '不让锁，照样能玩' : '点一下，鼠标收进游戏里', locks === !process.env.NOLOCK);
  await is('光标跟着藏起来', `document.body.classList.contains('lk')===${LK}`);

  if (!part || part === 'a') {
  // 走、跑、慢走
  const pos = () => r.ev('[G.P.x,G.P.z]'), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let a = await pos(); await key('KeyW', .8, .4); ok('W 会走', far(a, await pos()) > 1.5, far(a, await pos()).toFixed(1) + ' 米');
  await K.down('KeyS'); await K.down('ShiftLeft'); await r.run(.6); await is('Shift 是跑', 'G.P.sprint===true'); await K.up('ShiftLeft'); await r.run(.1); await is('松开就不跑', 'G.P.sprint===false'); await K.up('KeyS'); await r.run(.5);
  a = await pos(); await key('KeyW', .8, .4); const v1 = far(a, await pos()); await key('KeyC'); a = await pos(); await key('KeyS', .8, .4); const v2 = far(a, await pos()); ok('C 是慢走', v2 < v1 * .72, v1.toFixed(1) + ' → ' + v2.toFixed(1)); await is('慢走还开着', 'G.keyIn.inp.slow===true'); await K.down('ShiftLeft'); await r.run(.1); await K.up('ShiftLeft'); await is('一跑就不再慢走', '!G.keyIn.inp.slow');
  // 鼠标
  let y = await r.ev('G.camYaw'); await move(160, 0); await r.run(.1); let y2 = await r.ev('G.camYaw'); ok('鼠标往右，镜头往右', y2 < y - .1 || y2 - y > 3, (y2 - y).toFixed(2));
  y = await r.ev('G.cam.position.y'); await move(0, 120); await r.run(.3); ok('鼠标往下，镜头变化', Math.abs(await r.ev('G.cam.position.y') - y) > .2);
  if (!locks) { mx = 1279; await M.move(mx, my); await r.run(.05); y = await r.ev('G.camYaw'); await r.run(.6); ok('碰到右边缘继续转', Math.abs(await r.ev('G.camYaw') - y) > .3, (await r.ev('G.camYaw') - y).toFixed(2)); mx = 640; await M.move(mx, my); await r.run(.1); }
  // 出手
  await but('left', .05, .1); await is('左键轻击', "G.P.state==='atk'&&G.P.tag==='L'"); await r.run(1.4);
  await but('left', .6, .05); await is('按住左键是重击', "G.P.state==='atk'&&G.P.tag==='H'"); await r.run(2.2);
  await M.down({ button: 'right' }); await r.run(.5); await is('按住右键举盾', "G.P.state==='guard'"); await M.up({ button: 'right' }); await r.run(.3); await is('松开放下', "G.P.state==='free'");
  await M.down(); await M.down({ button: 'right' }); await r.run(.1); await M.up(); await M.up({ button: 'right' }); await r.run(2); await is('左右键一起按，松开以后不卡', "!G.P.hold&&!G.P.hA&&G.P.state==='free'");
  await K.down('KeyW'); await r.run(.2); await key('Space', .04, .1); await is('空格翻滚', "G.P.state==='evade'"); await K.up('KeyW'); await r.run(1);
  await r.ev('G.P.hp=40;0'); await key('KeyR', .05, 1.6); await is('R 回血', 'G.P.hp>80');
  await r.ev('G.P.res=100;0'); await key('KeyF', .05, .1); await is('F 绝技', "G.P.state==='atk'&&G.P.tag==='U'"); await r.run(2.6);
  // 第二版就有的键
  await key('KeyJ', .05, .1); await is('J 轻击', "G.P.state==='atk'&&G.P.tag==='L'"); await r.run(1.4); await K.down('KeyL'); await r.run(.5); await is('L 举盾', "G.P.state==='guard'"); await K.up('KeyL'); await r.run(.4);
  await K.down('KeyW'); await r.run(.2); await key('KeyK', .04, .1); await is('K 翻滚', "G.P.state==='evade'"); await K.up('KeyW'); await r.run(1); await r.ev('G.P.hp=40;G.P.res=100;0'); await key('KeyH', .05, 1.6); await is('H 回血', 'G.P.hp>80'); await key('KeyU', .05, .1); await is('U 绝技', "G.P.state==='atk'&&G.P.tag==='U'"); await r.run(2.6);
  y = await r.ev('G.camYaw'); await key('ArrowRight', .4, .1); ok('方向键转镜头', Math.abs(await r.ev('G.camYaw') - y) > .2);
  await K.down('KeyW'); await r.ev("window.dispatchEvent(new Event('blur'));0"); await r.run(.6); a = await pos(); await r.run(.5); ok('切到别的窗口，按住的键会松开', far(a, await pos()) < .2); await K.up('KeyW');
  // 锁定
  await r.ev("{const p=G.P,M=G.run;let n=0;for(const f of M.foes.slice(0,2)){f.bad=false;f.a&&f.a.remove();f.a=null}M.spawnAll&&M.spawnAll(1);const w=Math.atan2(p.x-G.cam.position.x,p.z-G.cam.position.z);let i=0;for(const f of M.foes)if(f.a){if(i<2){f.a.reset(p.x+Math.sin(w+(i?.35:-.35))*4.5,p.y,p.z+Math.cos(w+(i?.35:-.35))*4.5,w+Math.PI);f.a.y=p.y;f.a.ai={tick(){},reset(){},notice(){}};f.a.hp=f.a.hpM=9999;i++;n++}else f.a.remove()}p.hurt=()=>0;n}");
  await r.run(.2); await key('KeyQ', .05, .3); await is('Q 锁定', '!!G.P.lock'); await r.run(.6); const L1 = await r.ev("G.actors.indexOf(G.P.lock)");
  await move(300, 0, 8); ok('锁定时左右晃鼠标，不会换人', await r.ev("G.actors.indexOf(G.P.lock)") === L1);
  await M.wheel(0, 100); await wait(60); await r.run(.2); const L2 = await r.ev("G.actors.indexOf(G.P.lock)"); ok('滚轮换一个', L2 >= 0 && L2 !== L1, L1 + ' → ' + L2);
  await wait(300); await but('middle', .05, .2); await is('中键放开', '!G.P.lock'); await wait(300); await M.wheel(0, 100); await wait(60); await r.run(.2); await is('没锁定时滚轮就是锁定', '!!G.P.lock'); await key('KeyQ'); await is('Q 放开', '!G.P.lock'); await key('Tab'); await r.run(.2); await is('Tab 也能锁定', '!!G.P.lock');
  // 触控板一划是几十个小步，不能一路换过去；Mac 上慢慢拨一格只有 4
  await wait(300); await r.ev("{window.__n=0;const s=G.setLock;G.setLock=(a,b)=>{if(a!==G.P.lock)__n++;s(a,b)}}0"); for (let i = 0; i < 30; i++) { await M.wheel(0, Math.round(30 * Math.pow(.93, i)) + 1); await wait(8); } await wait(300); const n1 = await r.ev('__n'); ok('触控板划一下，换一两个', n1 >= 1 && n1 <= 2, n1 + ' 次'); await r.ev('__n=0;0'); for (let i = 0; i < 3; i++) { await M.wheel(0, 4); await wait(260); } await is('很小的一格也算一格', '__n===3');
  }
  if (!part || part === 'b') {
  // 页面：打开就放鼠标，关上再收回来
  const page = async (k, n, e) => { await key(k); await wait(120); await is(n, `G.paused&&!!document.querySelector('${e}')&&!document.pointerLockElement`); };
  await r.ev("for(const a of [...G.actors])if(a.mon)a.remove();0"); await r.run(.2);
  await page('KeyI', 'I 是行囊，鼠标放开', '#scr .slots'); await key('KeyI'); await wait(1450); await is('再按 I 关上', "!G.paused&&!document.querySelector('#scr.on')");
  if (locks) { await key('KeyW'); await wait(80); await is('关上以后鼠标收回来', LK); }
  await page('KeyM', 'M 是地图', '#mapc'); await key('KeyM'); await is('再按 M 关上', '!G.paused');
  if (locks) { await wait(1450); await key('KeyW'); await wait(80); await is('鼠标还在', LK); await r.ev('document.exitPointerLock();0'); await wait(150); await is('鼠标被浏览器放开（Esc），就暂停', "G.paused&&!!document.querySelector('#scr [data-q]')"); await wait(400); }
  else { await key('Escape'); await is('Esc 是暂停', "G.paused&&!!document.querySelector('#scr [data-q]')"); }
  await key('Escape'); await is('Esc 回到游戏', "!G.paused&&!document.querySelector('#scr.on')");
  // 归钟：E 打开，Esc 离开
  await fresh(); await r.ev("{const b=G.bells.find(b=>b.id==='quay');G.P.reset(b.x+1.2,b.y,b.z,0);G.snapCam()}"); await r.run(.5);
  await is('归钟旁边写着 E', "getComputedStyle(document.getElementById('ctx'),'::before').content.includes('E')"); await key('KeyE', .05, 1); await is('E 坐到归钟前', "G.paused&&!!document.querySelector('#scr.on')");
  await key('Escape'); await is('Esc 离开归钟', "!document.querySelector('#scr.on')");
  // 阿应：左键和空格往下说，数字选话，升一级，Esc 走开
  await r.go('xun', { tut: 99, gate: true, souls: 4000, deaths: 2, bells: { quay: 1 }, guide: undefined }); await r.run(1.5); await r.ev('{const[x,y,z,w]=G.HUB.guide;G.P.reset(x+Math.sin(w)*1.9,y,z+Math.cos(w)*1.9,w+Math.PI);G.snapCam()}'); await r.run(1); if (locks) { await wait(1400); await key('KeyC'); await key('KeyC'); await wait(80); }
  await key('KeyE', .05, .6); await is('E 开口说话', '!!G.talking'); let i = 0; for (; i < 24 && !await r.ev("!!document.querySelector('#talk .kc button')"); i++) { i % 2 ? await key('Space', .05, .3) : (await M.down(), await M.up(), await wait(20), await r.run(.3)); } ok('左键和空格往下说', i < 24, i + ' 下'); await r.run(.5); await wait(120);
  await is('要选话了，鼠标放开', '!document.pointerLockElement'); await key('Digit1', .05, 1.4); await is('按 1 选第一句', "!!document.querySelector('.yg')"); const lv = await r.ev('G.roadLv(G.run.R)'); await key('Digit2'); await key('Enter', .05, 1); await click('[data-buy]'); await r.run(1); const l2 = await r.ev('G.roadLv(G.run.R)'); ok('回车和点一下都能升级', l2 === lv + 2, lv + ' → ' + l2); await r.shot('desk_guide'); await key('Escape', .05, 1); await is('Esc 走开', "!document.querySelector('.yg')&&!G.paused");
  // 倒下：空格、点一下都能起来
  for (const how of ['空格', '点一下']) { await fresh(); if (locks) { await wait(1400); await but('left'); await wait(100); await r.run(1.4); } await r.ev("{const p=G.P;p.inv=0;p.hurt(9999,0,null)}"); await r.run(2.4); const d = await r.ev("G.P.dead&&getComputedStyle(document.getElementById('dead')).display+getComputedStyle(document.getElementById('dead')).opacity+document.getElementById('dead').textContent.slice(-14)"); how === '空格' ? await key('Space', .1, 3) : (await M.down(), await M.up(), await r.run(3)); ok('倒下以后' + how + '能回来', await r.ev('!G.P.dead'), JSON.stringify(d)); }
  }
  // 手指一碰，按键名就收起来；再动鼠标又出来
  const kb = () => r.ev("document.body.classList.contains('kb')");
  await r.ev("document.getElementById('touch').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:7,clientX:900,clientY:300}));0"); ok('手指一碰，按键名收起来', !await kb()); await r.ev("document.getElementById('touch').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerType:'touch',pointerId:7}));0"); await wait(950); await M.move(500, 300); await M.move(520, 300); ok('动一下鼠标又出来', await kb());
  await r.b.close();
  // 平板插着键盘：一只手按 W，一只手在屏幕上转镜头、点按钮
  if (!part || part === 'c') {
    const t = await start({ w: 1180, h: 820 }), q = t.p, cdp = await q.context().newCDPSession(q), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y, id: 3 })) }), kb = () => t.ev("document.body.classList.contains('kb')");
    await t.ev(() => { const s = G.setSize; G.taa.on = false; G.setSize = (w, h) => s(w, h, .3); G.resize(); }); await t.go('shi', { tut: 99, gate: true, bells: { quay: 1 }, bell: 'quay' }); await t.run(1.5); await t.ev("G.ui.close();for(const a of [...G.actors])if(a.mon)a.remove();G.threat=()=>0;0"); ok('平板一开始是手指的样子', !await kb());
    await q.keyboard.down('KeyW'); await t.run(.3); ok('按了键就写按键名', await kb()); await T('touchStart', [[900, 300]]); await t.run(.1); for (let i = 1; i < 6; i++) { await T('touchMove', [[900 + i * 12, 300]]); await t.run(.03); } ok('转镜头的时候，W 不会松', await t.ev('Math.hypot(G.P.mx,G.P.mz)>.9') && !await kb()); await T('touchEnd', []); await t.run(.1);
    await q.keyboard.press('KeyA'); await t.run(.1); ok('刚碰过屏幕，按键不会把圆钮换掉', !await kb()); await q.keyboard.up('KeyW'); await t.run(.5); const b = await q.locator('#kA').boundingBox(); await T('touchStart', [[b.x + b.width / 2, b.y + b.height / 2]]); await t.run(.05); await T('touchEnd', []); await t.run(.1); ok('点第一下就出手', await t.ev("G.P.state==='atk'")); await t.b.close();
  }
  console.log(bad ? bad + ' 项没过' : '全部通过');
})();
