// 头目之间隔多远：在能站人的地面上从一位的场地走到另一位的场地，门都开着，不算跳。node test/far.js [最少几米]
// how far it is on foot between any two keepers, with every door open and no leaping. measured on the floor itself and not on G.nav, which has gaps. under the limit, or no way at all, fails
const { start } = require('./n'), MIN = +process.argv[2] || 50;
(async () => {
  const r = await start({ w: 300, h: 300 }); await r.go('xun', { tut: 99, gate: true, bells: { quay: 1, hub: 1 }, boss: { mu: 1, hounds: 1, heng: 1 }, doors: { basket: 1 } }); await r.run(.3);
  const out = await r.ev(() => {
    for (const d of G.doors) for (const q of d.obs) q.r = -9; for (const w of G.winds) for (const q of w.obs) q.r = -9; for (const q of G.TRAP.coffin.ob) q.r = -9;
    const st = .4, R = .38, B = Object.values(G.BOSSES).filter(b => (b.city || 'que') === 'que' && b.id !== 'dang').map(b => ({ n: b.id, k: b.k, x: b.c[0], y: b.y, z: b.c[1] })), T = [...B, ...G.bells.map(l => ({ n: '@' + l.id, x: l.x, y: l.y, z: l.z }))];
    // sixteen ways to step, so that a slanting road is not counted too long
    const D = []; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (Math.abs(a) === 1 || Math.abs(b) === 1) if (Math.abs(a) + Math.abs(b) !== 2 || a && b) D.push([a, b, Math.hypot(a, b) * st]);
    const free = (x, z, y, up, dn) => { const g = G.ground(x, z, y, up, dn); return g === null || G.blocked(x, z, g, R) ? null : g; };
    return B.map(s => {
      let sx = s.x, sz = s.z, sy = free(sx, sz, s.y, 2, 2);
      for (let q = .4; sy === null && q < 4; q += .4) for (let i = 0; sy === null && i < 16; i++) { sx = s.x + Math.sin(i * Math.PI / 8) * q; sz = s.z + Math.cos(i * Math.PI / 8) * q; sy = free(sx, sz, s.y, 2, 2); }
      const key = (a, y, b) => ((a + 400) * 2000 + b + 1000) * 200 + Math.round(y / 1.2) + 50, best = new Map(), done = new Set(), bk = [], res = {}, push = (a, y, b, d) => { const i = Math.round(d * 10); (bk[i] || (bk[i] = [])).push([a, y, b, d]); };
      push(Math.round(sx / st), sy, Math.round(sz / st), 0);
      for (let i = 0; i < bk.length; i++) { const L = bk[i]; if (!L) continue;
        for (let j = 0; j < L.length; j++) { const [a, y, b, d] = L[j], k = key(a, y, b); if (done.has(k)) continue; done.add(k); const X = a * st, Z = b * st;
          for (const t of T) if (!(t.n in res) && Math.hypot(t.x - X, t.z - Z) < 1.8 && Math.abs(t.y - y) < 1.6) res[t.n] = Math.round(d);
          for (const [u, v, c] of D) { const g = free(X + u * st, Z + v * st, y, .6, 1.6); if (g === null || Math.abs(u) + Math.abs(v) > 1 && free(X + u * st / 2, Z + v * st / 2, y, .6, 1.6) === null) continue; const e = d + Math.hypot(c, g - y), q = key(a + u, g, b + v); if ((best.get(q) ?? 1e9) <= e) continue; best.set(q, e); push(a + u, g, b + v, e); } }
        bk[i] = null; }
      return { n: s.n, L: B.filter(q => q.k !== s.k).map(q => [q.n, res[q.n] ?? 1e9]).sort((a, c) => a[1] - c[1]), bells: G.bells.map(l => [l.id, res['@' + l.id] ?? 1e9]) };
    });
  });
  const m = q => q[0] + ' ' + (q[1] < 1e9 ? q[1] : '走不到'); let bad = 0;
  for (const o of out) { const ok = o.L[0][1] >= MIN && [...o.L, ...o.bells].every(q => q[1] < 1e9); bad += !ok; console.log(ok ? 'ok  ' : 'FAIL', o.n, '最近', o.L.slice(0, 3).map(m).join('，'), '| 归钟', o.bells.map(m).join('，')); }
  if (bad) process.exitCode = 1; await r.b.close();
})();
