// 贾's shelf: what lies nowhere in the city any more is his to sell, more of it with every great one that falls. node shop.js [w h]
const { S, talk } = require('./fk1');
(async () => {
  const W = +process.argv[2] || 390, H = +process.argv[3] || 844, r = await S.start({ w: W, h: H }), n = []; let bad = 0;
  const ok = (t, v, x = '') => { console.log(v ? 'ok  ' : 'BAD ', t, x); if (!v) bad++ }; r.p.on('pageerror', e => { console.log('ERR', e.message); bad++ });
  const road = async o => { await r.go('xun', { souls: 999, tut: 99, gate: true, bells: { quay: 1 }, ...o, folk: { ji: 1, ji_1: 1, k: {}, ...o.folk } }); await r.ev("for(const f of G.run.foes)if(f.a){f.a.remove();f.a=null}") };
  const rows = () => r.ev(() => [...document.querySelectorAll('.its [data-b]')].map(b => [b.dataset.b, b.querySelector('i').textContent, b.classList.contains('no')]));
  const tap = s => r.ev(s => document.querySelector(s).click(), s), shot = async k => { await r.run(.4); await r.shot('shop_' + k); n.push('shop_' + k) };
  const five = { mu: 1, heng: 1, hounds: 1, xiao: 1, shades: 1 }, ids = q => q.map(x => x[0]).filter(x => x !== 'news').join();
  await road({}); let q = await talk(r, 'ji', ['看看货']); ok('头一回不说有新到的', !/有新到的/.test(q.said.join()));
  let g = await rows(); ok('一位都没打倒：五样', ids(g) === 'doll,luban,quilt,rope,salt', ids(g)); await shot('a');
  await tap('[data-b=rope]'); g = await rows(); let s = await r.ev(() => [G.run.R.souls, G.run.R.inv.filter(i => i === 'rope').length]);
  ok('买下挑夫绳', s[0] === 909 && s[1] === 1, s); ok('买下的留在原位，变灰，连点两下不会买到下一件', ids(g) === 'doll,luban,quilt,rope,salt' && g.find(x => x[0] === 'rope').join() === 'rope,已经有了,true', JSON.stringify(g)); ok('消息排第二', g[1][0] === 'news');
  await tap('[data-b=rope]'); s = await r.ev(() => [G.run.R.souls, G.run.R.inv.filter(i => i === 'rope').length]); ok('不能再买一次', s[0] === 909 && s[1] === 1, s);
  await r.ev(() => { G.run.R.souls = 999; }); { const b = await r.ev(() => { const q = document.querySelector('[data-b=luban]').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }), hit = () => r.ev(([x, y]) => document.elementFromPoint(x, y).closest('button').click(), b); await hit(); await hit(); ok('同一个地方点两下，只买一件', await r.ev(() => G.run.R.souls) === 839); }
  await tap('[data-x]'); await r.run(.5); await talk(r, 'ji', ['看看货']); g = await rows(); ok('再打开，买过的排到最后', ids(g) === 'doll,quilt,salt,luban,rope', ids(g));
  await road({ boss: { mu: 1 }, folk: { ji_1: 0 } }); q = await talk(r, 'ji', ['走了']); ok('头一回见面，倒过头目也不说有新到的', !/有新到的/.test(q.said.join()), q.said.slice(-1)[0]);
  await road({ boss: { mu: 1 }, folk: { sf: 2 } }); q = await talk(r, 'ji', ['看看货']); ok('打倒一位以后，他说有新到的', /有新到的/.test(q.said.join()), q.said.slice(-2).join('|')); g = await rows(); ok('多三样', ids(g) === 'doll,luban,quilt,rope,salt,hush,thread,hemp', ids(g));
  await road({ boss: five, inv: ['arm0', 'head0', 'body0', 'coin'], folk: { ji_a: 2 } }); await talk(r, 'ji', ['看看货']); g = await rows(); ok('打倒五位：全到了，已有的在最后', g.length === 14 && ids(g).endsWith(',brand,coin'), g.length+' '+ids(g)); ok('八折', g.find(x => x[0] === 'brand')[1] === '240 遗声'); await shot('b');
  await r.ev(() => { const e = document.querySelector('#scr .in'); e && (e.scrollTop = 9e3) }); await shot('c');
  await road({ folk: { sf: 10 } }); q = await talk(r, 'ji', ['看看货']); g = await rows(); ok('下一轮，摆出来过的货还在', g.length === 14 && !/没收来/.test(await r.ev(() => document.querySelector('.nt').textContent)), ids(g));
  // anything that is in the book of things has to be somewhere
  const lost = await r.ev(() => { const has = new Set([...document.querySelectorAll('.its [data-b]')].map(b => b.dataset.b)); for (const c in G.CAST) { for (const l of G.CAST[c].loot) has.add(l.it); for (const f of G.CAST[c].foes) f[5] && has.add(f[5].it) } return Object.keys(G.ITEMS).filter(i => !has.has(i)) });
  const other = ['arm0', 'head0', 'body0', 'wunail', 'wuhood', 'zhen', 'lingt', 'plume', 'duanjiao', 'chanma']; // worn from the start, or given by somebody
  const none = lost.filter(i => !other.includes(i)); ok('除了合葬环，没有哪一件是拿不到的', none.join() === 'pair', none.join());
  r.grid(n, 3, 'shop'); console.log(bad ? bad + ' bad' : 'all passed'); await r.b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log(e); process.exit(1) });
