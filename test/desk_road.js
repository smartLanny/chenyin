// 只用键盘和鼠标走一遍：标题、选人、空冢、败给当圹、义庄升级换装备读地图、上路、死在穆手里、回来打赢他。node test/desk_road.js [角色]；SHOT=1 沿途截图
const { start } = require('./n'), id = process.argv[2] || 'xun';
(async () => {
  const r = await start({ w: 1280, h: 720, desk: 1 }), p = r.p, K = p.keyboard, M = p.mouse, T0 = Date.now(), pics = [];
  process.on('unhandledRejection', e => { console.log(String(e.stack || e).slice(0, 900)); process.exit(1); });
  let step = 0; const say = async (n, v = true, x = '') => { if (!v) process.exitCode = 1; console.log(v ? 'ok  ' : 'FAIL', ((Date.now() - T0) / 1000).toFixed(0) + 's', n, x); if (process.env.SHOT) { const f = 'dr' + pics.length; await r.shot(f); pics.push(f); } if (!v) { console.log(await r.ev("JSON.stringify({p:[G.P.x,G.P.y,G.P.z].map(v=>+v.toFixed(1)),st:G.P.state,dead:G.P.dead,hp:G.P.hp,paused:G.paused,talk:!!G.talking,ctx:G.run.ctx&&G.run.ctx.n,bot:BOT.log.slice(-6),fight:G.run.fight,lk:!!document.pointerLockElement,scr:document.getElementById('scr').textContent.slice(0,60)})")); await r.b.close(); process.exit(1); } };
  const wait = ms => p.waitForTimeout(ms), has = s => r.ev(s => !!document.querySelector(s), s);
  const click = async sel => { const b = await p.locator('#scr ' + sel).first().boundingBox({ timeout: 3000 }); await M.move(b.x + b.width / 2, b.y + b.height / 2); await M.down(); await M.up(); await wait(30); await r.run(.3); };
  const key = async (c, hold = .06, after = .1) => { await K.down(c); await r.run(hold); await K.up(c); await wait(15); await r.run(after); };
  // 页面里只决定“现在想按什么”，真正按下去的是下面的 drive
  await r.ev(() => {
    const s = G.setSize; G.taa.on = false; G.setSize = (w, h) => s(w, h, .3); G.resize();
    const h2 = (a, b, c, d) => Math.hypot(a - c, b - d);
    const path = (from, to) => { const N = G.nav, s = G.nearNode(from), t = G.nearNode(to), g = new Float32Array(N.length).fill(1e9), pr = new Int32Array(N.length).fill(-1), op = [s.i], cl = new Uint8Array(N.length); g[s.i] = 0; while (op.length) { let bi = 0; for (let i = 1; i < op.length; i++) if (g[op[i]] < g[op[bi]]) bi = i; const c = op.splice(bi, 1)[0]; if (cl[c]) continue; cl[c] = 1; if (c === t.i) break; for (const e of N[c].e) if (!e.k && g[c] + e.c < g[e.n]) { g[e.n] = g[c] + e.c; pr[e.n] = c; op.push(e.n); } } if (g[t.i] > 1e8) return null; const o = []; for (let q = t.i; q !== -1; q = pr[q]) o.unshift(N[q]); return o; };
    const B = window.BOT = { log: [], stuck: 0, direct: 0, n: 0, side: 1, go: null, ease: 1, stk: 0 };
    B.to = (x, z, y, near = 1) => { B.go = { x, z, y, near }; B.path = null; B.stk = 0; };
    // 走的方向换成 WASD，按镜头算
    const walk = (o, dx, dz) => { const y = G.camYaw || 0, c = Math.cos(y), s = Math.sin(y), x = dx * c - dz * s, z = dx * s + dz * c, l = Math.hypot(x, z) || 1; if (x / l > .38) o.k.push('KeyD'); if (x / l < -.38) o.k.push('KeyA'); if (z / l > .38) o.k.push('KeyS'); if (z / l < -.38) o.k.push('KeyW'); };
    B.think = dt => {
      const o = { k: [], tap: [], l: 0, r: 0, done: 0 }, p = G.P, M = G.run; B.n += dt; if (G.paused || G.talking || G.cine()) { o.wait = 1; return o; } if (p.dead) { o.dead = 1; return o; } if (B.still) return o;
      let en = null, bd = 12; for (const a of G.actors) if (a.mon && !a.dead && !a.gone && !a.still && a.vis && Math.abs(a.y - p.y) < 3 && (a.boss ? M.fight : a.ai && (a.ai.tg || h2(a.x, a.z, p.x, p.z) < 6))) { const d = h2(a.x, a.z, p.x, p.z) - a.r; if (d < bd && !(M.R.intro === 1 && (M.R.inq.seal || 0) < 6 && (p.z - 182) * (a.z - 182) < 0)) { bd = d; en = a; } }
      if (B.ease && en && !en.boss && en.hpM > 40 && !en.eased) { en.eased = 1; en.hp = Math.min(en.hp, 60); }
      if (en) { B.path = null; if (!p.lock && B.n - (B.q || 0) > .5) { B.q = B.n; o.tap.push('KeyQ'); }
        const t = en.state === 'atk' && en.mv ? en.wt + (en.mv.at || 0) - en.t : 9, dx = en.x - p.x, dz = en.z - p.z;
        if (p.hp < p.hpM * .45 && p.heals > 0 && p.state === 'free' && t > 1.2) { o.tap.push('KeyR'); return o; }
        if (t < .2 && t > -.1 && bd < 5 && B.n - (B.dg || 0) > .5) { B.dg = B.n; B.side *= -1; walk(o, dz * B.side, -dx * B.side); o.tap.push('Space'); return o; }
        if (p.res >= 100 && bd < 3 && B.n - (B.u || 0) > 2) { B.u = B.n; o.tap.push('KeyF'); return o; }
        const re = p.M.L[0].re + .6; if (bd > re) walk(o, dx, dz); else if (p.stam > 22 && t > .3) o.l = 1; return o; }
      if (p.lock) { if (B.n - (B.q || 0) > .5) { B.q = B.n; o.tap.push('KeyQ'); } }
      const g = B.go; if (!g) return o; const gd = h2(g.x, g.z, p.x, p.z); if (gd < g.near && Math.abs(g.y - p.y) < 2.5) { o.done = 1; return o; }
      if (!B.path || (B.rt -= dt) < 0) { B.path = path(p, g) || []; B.pi = 0; B.rt = 3; if (!B.path.length) { B.direct++; B.log.push('改走直线 ' + [p.x, p.y, p.z].map(v => v.toFixed(1)) + ' → ' + [g.x, g.y, g.z]); } }
      let n = B.path[B.pi]; while (n && h2(n.x, n.z, p.x, p.z) < .8) n = B.path[++B.pi]; n = n || g; walk(o, n.x - p.x, n.z - p.z); if (gd > 8 && !p.tired) o.k.push('ShiftLeft');
      if (p.mvd < .4) { B.stk += dt; if (B.stk > 1) { B.path = null; o.k = [['KeyA', 'KeyD', 'KeyS'][Math.floor(B.n * 3) % 3]]; if (B.stk > 1.8) { B.stk = 0; B.stuck++; B.log.push('卡住 ' + [p.x, p.y, p.z].map(v => v.toFixed(1))); } } } else B.stk = 0; return o; };
  });
  const down = new Set(); let L = 0;
  const up = async () => { for (const c of down) await K.up(c); down.clear(); if (L) { await M.up(); L = 0; } };
  const drive = async (sec, until) => { for (let t = 0; t < sec; t += .1) {
      const o = await r.ev(([u]) => { const R = G.render; G.render = () => { }; for (let i = 0; i < 3; i++) G.frame(1 / 30); G.render = R; const o = BOT.think(.1); o.u = u ? !!(0, eval)(u) : false; return o; }, [until]);
      if (o.u || o.done) { await up(); return o.u ? 'u' : 'done'; } if (o.dead) { await up(); return 'dead'; }
      if (o.wait) { await up(); await r.run(.4); if (await has('#cine') && await r.ev('!!G.cine()')) await key('Space', .05, .1); continue; }
      for (const c of [...down]) if (!o.k.includes(c)) { down.delete(c); await K.up(c); } for (const c of o.k) if (!down.has(c)) { down.add(c); await K.down(c); }
      for (const c of o.tap) { await K.down(c); await K.up(c); } if (o.l) { await M.down(); await M.up(); } } await up(); return 'time'; };
  const go = async (x, z, y, near, sec, until) => { await r.ev(a => BOT.to(...a), [x, z, y, near]); return drive(sec, until); };

  await click('[data-a=sel]'); for (let i = 0; i < 5 && await r.ev(i => !G.sel && document.querySelector('.tabs .on')?.dataset.c !== i && document.querySelector('.tabs button[data-c="' + i + '"]') !== null, id); i++) await click('.tabs button[data-c="' + id + '"]'); await click('[data-go]'); await r.run(.6);
  if (await has('#scr [data-y]')) await click('[data-y]'); await r.run(1); await say('进了空冢', await r.ev('G.run.R.intro===1'));
  await drive(14, '!G.cine()&&G.P.state==="free"'); await say('开场可以按空格跳过', await r.ev('!G.cine()')); await but0();
  async function but0() { await M.move(640, 300); await M.down(); await M.up(); await wait(120); await r.run(.8); }
  // 一路往外：背刺、第一盏灯、守夜的、砖墙、斜坡、最后一盏灯
  let q = await go(0, 189, 5.5, 1.2, 90); await say('走到砖墙前', q === 'done', q); await r.ev("G.P.heals=G.P.healM;0");
  for (let i = 0; i < 8 && await r.ev('(G.run.R.inq.seal||0)<6'); i++) { await go(0, 183.4, 5.5, .5, 12); await go(0, 170, 5.5, .5, .3); await M.down(); await r.run(1.1); await M.up(); await wait(15); await r.run(1.3); } await say('按住左键蓄力，砸开砖墙', await r.ev('G.run.R.inq.seal>=6'));
  q = await go(2.6, 176, 6.2, 1.2, 30); await r.run(.1); q = await go(0, 160, 10, 1.2, 60); await say('上了坡', q === 'done', q);
  q = await go(0, 152.6, 10, .8, 60, 'G.run.fight'); await say('当圹醒了', await r.ev('G.run.fight&&G.run.boss===G.run.bs.dang.a')); await r.ev('BOT.go=null;0'); await drive(30, 'G.run.bs.dang.a.hp<G.run.bs.dang.a.hpM'); await say('和他交手', await r.ev('G.run.bs.dang.a.hp<G.run.bs.dang.a.hpM'), await r.ev("Math.round(G.run.bs.dang.a.hp)+'/'+G.run.bs.dang.a.hpM")); await r.ev("BOT.still=1;G.P.hp=1;0");
  q = await drive(60, 'G.run.R.intro!==1||G.cine()'); await r.ev("BOT.still=0;BOT.go=null;0"); for (let i = 0; i < 40 && await r.ev('G.run.R.intro===1||!!G.cine()'); i++) { await key('Space', .05, .5); } await r.run(1.5); await say('输给他，被船送到义庄', await r.ev("G.run.R.intro!==1&&!G.P.dead&&!G.cine()"));
  // 义庄：升级、行囊、地图
  await r.ev('G.run.R.souls=2500;0'); const [gx, gy, gz, gw] = await r.ev('G.HUB.guide'); q = await go(gx + Math.sin(gw) * 1.7, gz + Math.cos(gw) * 1.7, gy, .7, 40); await say('走到阿应跟前', q === 'done', q);
  for (let i = 0; i < 4 && !await r.ev('!!G.talking'); i++) await key('KeyE', .05, .7); await say('按 E 和他说话', await r.ev('!!G.talking')); for (let i = 0; i < 60 && !await has('.yg'); i++) { if (await has('#talk .kc button')) await key('Digit1', .05, .8); else i % 2 ? await key('Space', .05, .3) : (await M.down(), await M.up(), await wait(15), await r.run(.3)); } const lv = await r.ev('G.roadLv(G.run.R)'); await key('Digit1'); await key('Enter', .05, 1); await say('升了一级', await r.ev('G.roadLv(G.run.R)') === lv + 1); await key('Escape', .05, 1);
  for (let i = 0; i < 20 && await r.ev('!!G.talking'); i++) await key('Space', .05, .3);
  await r.ev("G.run.R.inv.push('brig');0"); await key('KeyI', .05, .3); await click('[data-s=body]'); await click('[data-i=brig]'); await say('打开行囊，换一件甲', await r.ev("G.run.R.eq.body==='brig'")); await key('KeyI'); if (await has('#scr.on')) await key('Escape');
  await key('KeyM', .05, .3); await say('看地图', await has('#mapc')); await key('KeyM', .05, .3); await say('都关上了', await r.ev('!G.paused'));
  // 上路，到穆的门口
  await r.ev("{const h=G.P.hurt;G.P.hurt=function(d,...a){return h.call(this,BOT.full?d:d*.35,...a)}}0"); const mb = await r.ev("(b=>[b.x,b.z,b.y])(G.bells.find(b=>b.id==='quay'))"); q = await go(...mb, 1.4, 40); await r.run(.2); await key('KeyE', .05, 1.2); await say('在归钟前坐下歇一会儿', await r.ev('G.paused')); await key('Escape', .05, .5);
  // 取风幕外的坡面高度。用庭院的高度会选中风幕里面的路点。
  const entry = await r.ev(() => {
    const x = 0, z = 15.6, floor = G.gF, y = G.ground(x, z, 12); G.gF = floor;
    if (y === null) throw Error('穆的门前没有落脚点');
    return [x, z, y];
  });
  for (const last of [0, 1]) { q = await go(0, 17, 10.5, 1.6, 150); const at = await go(...entry, .8, 3, "G.run.ctx?.k==='wind'&&G.run.ctx.f"); await say('走到穆的门口', q === 'done' && at === 'u', q + ' ' + at); await r.ev('BOT.go=null;0'); await r.run(.2); await key('KeyE', .05, 1); await drive(8, 'G.run.fight&&!G.cine()'); await say('打起来了', await r.ev('G.run.fight'));
    if (!last) { await drive(5); await r.ev('BOT.full=1;BOT.still=1;G.P.hp=1;0'); q = await drive(40); await say('死在他手里', q === 'dead', q); await r.run(1.9); await key('Space', .1, 3); await say('按空格醒过来', await r.ev('!G.P.dead')); await r.ev('BOT.full=0;BOT.still=0;0'); }
    else { await r.ev("{const b=G.run.boss;b.hp=Math.min(b.hp,b.hpM*.3)}0"); for (let i = 0; i < 6 && await r.ev('G.run.fight'); i++) { q = await drive(25, '!G.run.fight'); if (q === 'dead') break; } await say('打赢了穆', await r.ev('!!G.run.R.boss.mu'), q); } }
  console.log('全部通过', await r.ev("'卡住 '+BOT.stuck+' 次，步行图无路改走直线 '+BOT.direct+' 次 '+BOT.log.slice(0,4).join('; ')")); if (pics.length) r.grid(pics, 5, 'desk_road'); await r.b.close();
})();
