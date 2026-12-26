// opens the game in a phone-sized page. Uses PORT if a server is already running there, otherwise starts its own
const { launch } = require('./browser'), { listen, BASE } = require('./serve');
exports.open = async (url, { warm = process.env.WARM, init, ...o } = {}, args = []) => {
  const s = url ? null : await listen();
  const b = await launch(args), close = b.close.bind(b);
  b.close = async () => { s && s.close(); await close(); };
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, ...o }), p = await c.newPage();
  p.on('console', m => { const t = m.text(); if (!/INVALID_OP|GL_CLOSE|GPU stall|Automatic fallback/.test(t)) console.log('>', t.slice(0, 700)); });
  p.on('pageerror', e => { console.log('ERR', e.stack.slice(0, 900)); process.exitCode = 1; });
  if (init) await p.addInitScript(init);
  await p.goto((url || s.url) + (warm ? '' : '?cold')); // ?cold skips what docs/warm.js does while loading, so tests start sooner
  return { b, p, c };
};
exports.url = port => `http://localhost:${port}${BASE}`;
