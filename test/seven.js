// 七个诅咒和「出殡」：归钟的七格、拆封、山顶的条件、阿应和补名册的人的话、演一遍、再走一轮。node seven.js，截图在 tmp/sv_*.jpg，WIDE=1 换横屏
const { start } = require('./n');
(async () => {
  const wide = process.env.WIDE, r = await start(wide ? { w: 844, h: 390 } : { w: 390, h: 844 }); let bad = 0;
  r.p.on('pageerror', e => { bad++; console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 4).join('|')); });
  const ok = (n, a, b = true) => { const y = JSON.stringify(a) === JSON.stringify(b); if (!y) bad++; console.log(y ? 'ok  ' : 'FAIL', n, y ? '' : JSON.stringify(a) + ' 应该是 ' + JSON.stringify(b)); };
  const ALL = ['thunder', 'thread', 'hunger', 'eye', 'rite', 'ember', 'shade'], BOSS = { mu: 1, hounds: 1, heng: 1, robe: 1, feng: 1, xiao: 1, shades: 1, bell: 1 };
  const go = async (o = {}, id = 'xun') => { await r.go(id, { tut: 99, gate: true, bells: { quay: 1, hub: 1 }, bell: 'quay', ...o }); await r.ev(() => { G.readInput = () => { }; for (const f of G.run.foes) if (f.a) { f.a.remove(); f.a = null; } G.run.foes = []; }); await r.run(.6); };
  const bell = async (f, at = 'quay') => { await r.ev(at => { const b = G.bells.find(b => b.id === at); G.run.rest(b); G.ui.bell(b); }, at); await r.run(.4); if (f) await r.shot(f); };
  const see = q => r.ev(q => { const e = document.querySelector('#scr ' + q); return e ? e.innerText.replace(/\s+/g, ' ').trim() : null; }, q);
  const tap = q => r.ev(q => document.querySelector('#scr ' + q).click(), q), R = f => r.ev(f);
  const cells = () => R(() => [...document.querySelectorAll('.sv7 button')].map(b => b.className.split(' ')[0]).join(' '));
  const peak = async () => { await R(() => { const M = G.run; for (const q in M.bs) if (q !== 'bell') { M.bs[q].a.remove(); for (const c of M.bs[q].kin) c.remove(); delete M.bs[q]; } G.P.reset(0, 44, -134, PI); }); await r.run(.5); await R(() => G.run.ctx.f()); await r.run(1.4); };

  // 归钟
  await go(); await bell(); ok('什么都没遇到，不出现七格', await cells(), ''); await R(() => G.ui.close());
  await go({ boss: { mu: 1, heng: 1, hounds: 1 }, sealed: ['hunger', 'rite'] }); await bell('sv_shut');
  ok('封着两样，留着一样', await cells(), 'none none shut left shut none none');
  const h0 = await R(() => G.run.p.healM); await tap('[data-k=eye]'); ok('留在原地的写明是谁', (await see('.sd7')).includes('守闸二郎')); await tap('[data-k=hunger]'); await tap('[data-u]');
  ok('第一次拆，先提醒一句', [await see('.sd7 span'), await R(() => G.run.R.sealed.length)], ['拆开就算背过。往后，钟会认得你。', 2]); await r.shot('sv_ask'); await tap('[data-u]');
  ok('拆开以后算背过，息少一口，没有背在身上', await R(() => [G.run.R.sealed, G.run.R.curses, G.run.R.curse, G.run.p.healM]), [['rite'], ['hunger'], null, h0 - 1]);
  await tap('[data-w]'); ok('能背起来', await R(() => G.run.R.curse), 'hunger'); await tap('[data-w]'); ok('能放下', await R(() => G.run.R.curse), null);
  await tap('[data-k=rite]'); await tap('[data-u]'); ok('第二次直接拆', await R(() => G.run.R.sealed.length), 0); await R(() => G.ui.close());
  await go({ boss: BOSS, curses: ['grip', ...ALL.slice(0, 5)], sealed: ['ember'], curse: 'grip' }); ok('悬关的不撒手不算人手', await R(() => G.seven.why(G.run.R)), '人手不齐，还缺两样。一样封着，一样留在原地'); await bell('sv_grip', 'hub');
  await tap('[data-k=grip]'); await tap('[data-w]'); ok('不撒手照样能放下', await R(() => G.run.R.curse), null); await tap('[data-k=ember]'); await tap('[data-u]'); await R(() => { G.ui.close(); G.run.curseTake('shade', true); }); await r.run(3);
  ok('接过第七样，有一句话', await R(() => [G.seven.full(G.run.R), document.getElementById('toast').textContent]), [true, '七样都齐了。身后像跟着一队人']);

  // 山顶
  for (const [n, o, want] of [['全封着', { sealed: ALL }, '人手不齐，还缺七样，都封着'], ['差一样', { curses: ALL.slice(1) }, '人手不齐，还缺一样，还留在原地'], ['三种都有', { curses: ALL.slice(3), sealed: ['thunder'], boss: { ...BOSS, robe: 0 } }, '人手不齐，还缺三样。一样封着，一样留在原地，一样没遇到']]) {
    await go({ boss: BOSS, ...o }); await peak(); ok('山顶，' + n, await R(() => { const b = document.querySelector('[data-e=chu]'); return [b.className, b.querySelector('span').textContent]; }), ['no', want]); if (n === '三种都有') await r.shot('sv_lack');
    await tap('[data-e=chu]'); ok('点了没有反应', await R(() => [!!document.querySelector('[data-e=chu]'), G.run.R.ended || null]), [true, null]);
    { const T = [await see('[data-e=chu] span')]; await tap('[data-e=chu]'); T.push(await see('[data-e=chu] span')); ok('点一下，写明去哪里补', T, { 全封着: ['封着的，歇息时可以在归钟前拆开', want], 差一样: ['留在原地的，回去碰它就行', want], 三种都有: ['封着的，歇息时可以在归钟前拆开', '留在原地的，回去碰它就行'] }[n]); if (n === '三种都有') await r.shot('sv_hint'); } await R(() => { G.ui.close(); G.cineOff(); });
  }

  // 演一遍
  await go({ boss: BOSS, curses: ALL, curse: 'eye', guide: { s: { met: 1, three: 1, seven: 1 } } }); await peak(); await r.shot('sv_pick'); ok('七样都背过，能选', await R(() => document.querySelector('[data-e=chu]').className), '');
  await tap('[data-e=chu]'); ok('演起来了', await R(() => !!G.cine())); await r.run(30.5, 15); ok('望全城的时候，七盏灯都在画面里', await R(() => G.seven.LIST.filter(q => { const [x, y, z] = G.BOSSES[q[1]].rem, v = V3(x, Math.max(y, 0) + 3, z).project(G.cam || G.camera); return Math.abs(v.x) > .93 || Math.abs(v.y) > .86; }).map(q => q[1])), []); await r.shot('sv_city'); await r.run(19.5, 15); await r.shot('sv_end');
  ok('演完，记下来，身上放下，背过的还在', await R(() => [!!G.cine(), G.run.R.ended, G.sv.ends.chu, G.run.R.curse, G.run.R.curses.length]), [false, 'chu', 1, null, 7]);
  ok('结局页没有名字', await R(() => { const t = document.querySelector('#scr').innerText; return [t.includes('出殡'), t.includes('城空了'), /寻，/.test(t), !!document.querySelector('.nn')]; }), [true, true, false, true]);
  await tap('[data-s]'); await r.run(1); ok('留在山顶，人还站得住', await R(() => [G.mode, G.P.state, +G.P.y.toFixed(1), G.P.posK, G.U.uFogY.value, !!G.folkAt('lao')]), ['game', 'free', 44, null, -1.4, false]);
  await R(() => G.closing('chu')); await r.run(41, 15); await R(() => G.filmEnd()); ok('坐船的时候跳过，也收拾干净', await R(() => [G.P.walkThru, G.P.posK, G.U.uFogY.value, G.folks.find(f => f.id === 'lao').when(G.run)]), [0, null, -1.4, true]);
  await R(() => { G.ui.close(); G.closing('chu'); }); await r.run(47.6, 15); ok('船开远了，不会当成到了空冢，也不掉血', await R(() => [Object.keys(G.run.bs), G.run.p.hp > G.run.p.hpM - 1]), [['bell'], true]); await R(() => { G.run.save(); G.ui.title(); }); await r.run(.5); ok('坐船的时候回标题，老船工还在岸上，不会停在水里', await R(() => [G.folks.find(f => f.id === 'lao').when({}), JSON.parse(localStorage.getItem('chenyin.save.v2')).road.xun.at.y]), [true, 44]);
  await R(() => G.ui.start('xun')); await r.run(1); await R(() => { G.readInput = () => { }; G.ui.endPage('chu'); });
  await tap('[data-n]'); await r.run(1); ok('再走一轮，从头数', await R(() => [G.run.R.cyc, G.run.R.curses.length, G.run.R.guide.s]), [1, 0, { met: 1 }]);
  ok('墙上的人有了脸', await R(() => G.seven.seen()));
  await R(() => { G.sv.ends = {}; }); await go({ boss: BOSS, sealed: ALL }); await peak(); await R(() => { G.ui.close(); G.ui.endPage('xia'); }); ok('没齐的人，高亮留在山顶', await R(() => [document.querySelector('[data-s]').className, document.querySelector('[data-n]').className, document.querySelector('[data-s] small').textContent]), ['btn m', 'btn', '人手还没齐，这一轮还补得上']); await r.shot('sv_xia');

  // 说话
  const ying = () => R(() => G.YING.talk(G.run, null).filter(l => l.t).map(l => l.t)), shan = () => R(() => G.folks.find(f => f.id === 'shan').talk(G.run, null).map(l => typeof l === 'string' ? l : l.t).filter(Boolean));
  await go({ boss: { mu: 1 }, curses: ALL.slice(0, 2), sealed: ALL.slice(2, 3), curse: 'eye' }); await ying(); ok('头一回见面以后，还会说', await ying(), ['你背上两样了。', '走路的声音，不像一个人。']);
  await go({ sealed: ALL.slice(0, 3), guide: { s: { met: 1 } } }); ok('封得多的人', (await ying())[0], '封条底下，还在响。');
  await go({ curses: ALL, curse: 'eye', guide: { s: { met: 1 } } }); ok('七样', await ying(), ['我听见一队人进门。', '……原来是你。']); ok('只说一次，也不倒回去说三样', (await ying()).some(t => /背上|进门|封条/.test(t)), false);
  await go({ boss: { ...BOSS, feng: 0, shades: 0 }, guide: { s: { met: 1, bell: 1 }, w: 1 } }); ok('天亮以后还肯指路', await R(() => { const a = G.YING.talk(G.run, null).pop().ask[1][1], L = []; for (let i = 0; i < 4; i++)L.push(a()[0].t.slice(0, 4)); return new Set(L).size; }), 3);
  await go({ folk: { k: {}, shan: 1, g1: 1, g2: 1, g3: 1 } }); ok('三张残页交齐，下一回说墙', (await shan()).slice(0, 3), ['送的人，来过五个。没有一个走到头。', '你坟里墙上那队人，都没画脸吧。', '画的人说，等人手齐了再画。']); ok('说过就不说了', (await shan()).some(t => t.includes('没画脸')), false);
  console.log(bad ? `${bad} 处不对` : '都对'); if (bad) process.exitCode = 1; await r.b.close();
})();
