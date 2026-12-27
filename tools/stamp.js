// 给 index.html 里的每个文件写上内容的指纹（x.js?v=1a2b3c4d），文件变了指纹才变。
// 不然更新后的十分钟里，浏览器会把旧文件和新文件混着用，卡在载入画面。改完 docs/ 就跑一次: node tools/stamp.js
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const DOCS = path.resolve(__dirname, '../docs'), PAGE = path.join(DOCS, 'index.html');
const sum = files => { const h = createHash('sha1'); for (const f of files) h.update(fs.readFileSync(path.join(DOCS, f))); return h.digest('hex').slice(0, 8); };
exports.stamp = () => {
  const old = fs.readFileSync(PAGE, 'utf8');
  let html = old.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")([\w./-]+\.(?:js|css))(?:\?v=\w+)?(")/g, (m, a, f, z) => fs.existsSync(path.join(DOCS, f)) ? `${a}${f}?v=${sum([f])}${z}` : m);
  // 用到时才载入的（录音、每个人物的贴图）共用一个指纹
  const art = path.join(DOCS, 'art'), lazy = ['sfx.js', ...(fs.existsSync(art) ? fs.readdirSync(art).filter(f => f.endsWith('.js')).sort().map(f => 'art/' + f) : [])];
  html = html.replace(/<html\b([^>]*?)(?: data-v="\w*")?>/, (m, a) => `<html${a} data-v="${sum(lazy)}">`);
  return { old, html };
};
if (require.main === module) { const { old, html } = exports.stamp(); if (old !== html) fs.writeFileSync(PAGE, html); console.log(old === html ? '指纹没有变' : '指纹已更新'); }
