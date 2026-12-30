// A single, movable HTML file. Original script order, no remote fetches or file-origin worker requests.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),docs=path.join(root,'docs');
const read=n=>fs.readFileSync(path.join(docs,n),'utf8');
const destination=path.join(root,'tmp','沉音-离线版.html');
function element(tag,name,code,attr=''){
  if(code.toLowerCase().includes('</'+tag))throw new Error('Embedded close tag in '+name);
  return '<'+tag+' data-file="'+name+'"'+attr+'>\n'+code+'\n</'+tag+'>\n'
}
function build(){
  // The workers need script addresses. Only turn sources they actually use into Blob URLs.
  const assets=`{
    const files=new Map([...document.scripts].filter(s=>s.dataset.file).map(s=>[s.dataset.file,s])),urls=new Map();
    G.sourceText=name=>files.get(name).textContent;
    G.src=name=>{
      const el=files.get(name);if(!el)throw Error('离线包里没有 '+name);
      if(!urls.has(name))urls.set(name,URL.createObjectURL(new Blob([el.textContent],{type:'text/javascript'})));
      return urls.get(name)
    }
  }`;
  let html=read('index.html');
  html=html.replace(/<link rel="(?:stylesheet|preload)"[^>]*? href="([\w.-]+\.css)(?:\?[^"]*)?">/g,(_,n)=>element('style',n,read(n)));
  html=html.replace(/<script src="([\w.-]+\.js)(?:\?[^"]*)?"><\/script>/g,(_,n)=>{
    const base=element('script',n,read(n));
    return n==='main.js'?element('script','sfx.js',read('sfx.js'),' type="text/plain"')+element('script','archive',assets)+base:base
  });
  if(/<script src=|<link rel="(?:stylesheet|preload)"/.test(html))throw Error('Unexpected external reference');
  const license=['LICENSE','RIGHTS.md','THIRD_PARTY.md','docs/LICENSES.txt'].map(n=>fs.readFileSync(path.join(root,n),'utf8')).join('\n\n');
  html=html.replace('</body>',()=>'<pre hidden>'+license.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre></body>');
  fs.mkdirSync(path.dirname(destination),{recursive:true});
  fs.writeFileSync(destination,html);
  return destination
}
module.exports={build};
if(require.main===module)console.log('已生成 '+path.relative(root,build()));
