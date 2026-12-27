// 老存档还能不能接着玩：test/saves/ 里每个文件都是玩家浏览器里真实存过的样子。改了存档结构就往里加一份新的，旧的不要删
const { start } = require('./n'), fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'saves');
(async () => {
  const r = await start(), p = r.p; let bad = 0;
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json'))) {
    const was = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), id = was.cur, R = was.road[id];
    await p.evaluate(s => { addEventListener('pagehide', e => e.stopImmediatePropagation(), true); G.save = () => {}; localStorage.setItem('chenyin.save.v2', s); }, JSON.stringify(was));
    await p.reload(); await p.waitForFunction('G.ready===true'); await p.evaluate('G.manual=true');
    await r.ev("document.querySelector('[data-a=go]').click()"); await r.run(2);
    const now = await r.ev(id => { G.run.save(); return { mode: G.mode, id: G.P.id, R: JSON.parse(localStorage.getItem('chenyin.save.v2')).road[id] }; }, id);
    const miss = [];
    if (now.mode !== 'game' || now.id !== id) miss.push('没有接着玩');
    for (const k of ['lv', 'souls', 'bell', 'curse', 'curses', 'sealed', 'cyc', 'eq']) if (JSON.stringify(now.R[k]) !== JSON.stringify(R[k])) miss.push(`${k}: ${JSON.stringify(R[k])} -> ${JSON.stringify(now.R[k])}`);
    for (const k of ['boss', 'bells', 'doors', 'got']) for (const q in R[k]) if (R[k][q] && !now.R[k][q]) miss.push(`${k}.${q} 丢了`);
    for (const i of R.inv) if (!now.R.inv.includes(i)) miss.push(`行囊里的 ${i} 丢了`);
    // 掉下的遗声要躺在走得到的地方，数目不变
    if (R.drop) { const d = now.R.drop, g = d && await r.ev(d => G.ground(d.x, d.z, d.y, 1, 1), d); if (!d || d.n !== R.drop.n || g === null) miss.push('掉下的遗声捡不到了'); else console.log('     遗声', JSON.stringify(R.drop), '->', JSON.stringify(d)); }
    // 先去过另一座城再回来，也一样
    if (R.drop) { await r.ev(async d => { await G.toCity('xuan'); await G.toCity('que'); const R = G.road(G.sv.cur); R.drop = d; await G.ui.start(G.sv.cur); }, R.drop); await r.run(.5); if (await r.ev(() => { const d = G.run.R.drop; return !d || G.ground(d.x, d.z, d.y, 1, 1) === null; })) miss.push('换过城以后，掉下的遗声捡不到了'); }
    if (await r.ev('G.ground(G.P.x,G.P.z,G.P.y,1,1)===null')) miss.push('人站在空处');
    // 第二版的结局页停在老的山顶。那块地后来是登钟路，山顶往后往上挪了，人要跟着过去，身边不能有敌人
    if (R.at && R.boss.bell && (R.fv || 0) < 5 && R.at.y > 28 && R.at.z < -64) { const q = await r.ev(() => ({ z: G.P.z, hp: G.P.hp, n: G.run.foes.filter(f => f.a && !f.a.dead && f.a.ai && f.a.ai.tg).length })); if (q.z > -100 || q.hp < R.at.h || q.n) miss.push('通关的人没有醒在山顶 ' + JSON.stringify(q)); }
    console.log(miss.length ? 'FAIL' : 'ok  ', f, miss.join('；')); bad += miss.length;
  }
  if (bad) process.exitCode = 1; await r.b.close();
})();
