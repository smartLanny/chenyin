// finds a Chrome and opens it with a software GPU, so every test also runs on a machine without a graphics card.
// CHROME=/path/to/chrome picks one by hand
const { chromium } = require('playwright-core');
// GPU=1 uses the local driver for frame-time comparisons. CI stays on SwiftShader.
const args = process.env.GPU === '1' ? [] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
args.push('--autoplay-policy=no-user-gesture-required');
exports.launch = async (extra = []) => {
  const o = { args: [...args, ...extra] }, tries = process.env.CHROME ? [{ executablePath: process.env.CHROME }] : [{ channel: 'chrome' }, {}, { channel: 'msedge' }];
  let err;
  for (const t of tries) try { return await chromium.launch({ ...o, ...t }); } catch (e) { err = e; }
  throw new Error('没有找到 Chrome。装一个，或者 npx playwright-core install chromium，或者用 CHROME=/路径 指定\n' + err.message);
};
