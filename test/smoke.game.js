// smoke.js 用：从标题页点到能动
exports.enter = async p => {
  await p.tap('[data-a=sel]');
  await p.tap('#scr [data-go]');
  await p.waitForFunction('G.mode==="game"&&G.P&&G.P.hp>0', null, { timeout: 30000 });
  await p.waitForTimeout(1500);
  // 新手关开头是黑屏字幕。换到渡口的归钟旁边，截图才看得到场景
  await p.evaluate(() => { const R = G.newRoad('xun'); Object.assign(R, { intro: 2, tut: 99, bells: { quay: 1 } }); G.ui.start('xun'); });
};
