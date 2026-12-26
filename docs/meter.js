// a small reading of how smoothly the game runs, for whoever wants to tell us about it. nothing at all unless it is switched on in the settings
'use strict';
{
let el=null,W=[],n=0,t=0,top=0,hit=0,md='',skip=0;
G.meter=ms=>{if(!G.sv.fps){if(el){el.remove();el=null;md=''}return}
  if(!el){el=document.createElement('div');el.id='meter';document.body.appendChild(el)}
  if(md!==G.mode){md=G.mode;W=[];n=t=top=hit=0;skip=30}if(skip>0){skip--;return}if(G.paused){skip=2;return}if(ms>2000)return;
  n++;t+=ms;top=Math.max(top,ms);if(ms>50)hit++;if(t<500)return;
  W.push([n,t,top]);if(W.length>10)W.shift();n=t=top=0;const l=W.slice(-2),s=i=>l.reduce((a,q)=>a+q[i],0),w=G.warmed,c=G.r.domElement;
  // the last second; the longest frame of the last five; how often it stuck since this road began
  el.textContent=`每秒 ${Math.round(s(0)/s(1)*1000)} 帧，最慢 ${Math.round(Math.max(...W.map(q=>q[2])))} 毫秒\n顿过 ${hit} 次，画质第 ${G.level()+1} 档，共 5 档\n画 ${G.W}×${G.H}，放大到 ${c.width}×${c.height}${w?`\n载入时预备了 ${(w.ms/1000).toFixed(1)} 秒，还剩 ${w.left} 件`:''}`};
}
