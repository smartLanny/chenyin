// 拆招 · 挑一招. The opponent keeps its body, timing and attack logic. Only the decision is rehearsed.
'use strict';
{
const menu={
  dang:[0,2,3],hounds:[1,0,3],heng:[0,2,6],mu:[0,2,6],bandit:[0,2,9],shades:[0,2,4],
  xie:[0,2,3],ding:[0,2,5],xiao:[1,2,5],feng:[0,2,3],robe:[0,2,3],bell:[0,1,5]
};
const list=(id,hero)=>id==='robe'?G.RMOVES:G.MOVES[id==='shades'?'me_'+hero:G.BOSSES[id].k].L;
G.singleMoves=id=>menu[id]||[];
G.singleMove=(id,hero,i)=>list(id,hero)[i];
const foeShot=q=>q.by!==G.P;
const moves={xun:'弹开',shi:'巧挡',jiang:'缠住',zhu:'吞下',du:'打断'};
G.Single=class{
  constructor(i){this.pick=i;this.tries=[]}
  enter(B){
    const {a,id}=B,M=G.run;
    this.B=M.B=B;M.boss=a;M.fight=true;
    for(const k of B.kin)k.remove();
    B.kin.length=0;
    const pool=menu[id].slice();
    this.order=this.pick<0?Array.from({length:3},()=>pool.splice(Math.random()*pool.length|0,1)[0]):Array(3).fill(this.pick);
    a.ai.tick=()=>{};
    // Heng can otherwise launch a riposte just from blocking blows during the countdown.
    a.ai.answered=a.ai.guarded=null;
    G.audio.section('boss');this.reset()
  }
  get turn(){return Math.min(3,this.tries.length+(this.result?0:1))}
  reset(){
    const {a,id,D}=this.B,p=G.P,ai=a.ai;
    G.clearActions();G.clearHaz();
    const yaw=Math.atan2(D.in[0]-D.c[0],D.in[2]-D.c[1]);
    const dx=Math.sin(yaw),dz=Math.cos(yaw),d=id==='robe'?3.9:a.r+p.r+1.5;
    const x=D.c[0]-dx*d*.45,z=D.c[1]-dz*d*.45;
    // The giant cannot leave his foundations. His hands play further down the steps.
    const X=id==='bell'?D.x:x+dx*d,Z=id==='bell'?D.c[1]+1:z+dz*d;
    if(id==='bell')a.reset(D.x,D.y,D.z,D.yaw);
    else a.reset(x,G.ground(x,z,D.y,1,1)??D.y,z,yaw);
    ai.reset?.();a.act=true;ai.tg=p;
    if(id==='shades'){a.hide=a.thin=0;ai.i=4;a.name='五影  你'}
    if(id==='dang')ai.wake=1;
    if(id==='ding'||id==='xie')ai.wk=1;
    if(a.ho){a.asleep=0;ai.wk=1}
    p.reset(X,G.ground(X,Z,D.y,1,1)??D.y,Z,yaw+PI);
    p.safe=G.run.fightAt={x:p.x,y:p.y,z:p.z};
    p.res=0;p.perf=false;
    this.i=this.order[this.tries.length];this.move=G.singleMove(id,p.id,this.i);
    this.delay=this.tries.length?.64:.95;this.sent=false;this.result=null;
    this.hurt=this.perfect=false;this.how=this.action=this.damage=null;
    G.setLock(a);G.snapCam()
  }
  swing(){
    const {a,id}=this.B,m=this.move;
    if(id==='bell')a.ai.set(m.id);
    else if(a.ho)a.ai.go(this.i);
    else a.begin(m.nx?{...m,nx:0}:m,'L');
    this.sent=true
  }
  contact(r,state,action,t,q){
    // Record what the player was doing *before* hurt() cancelled it. A follow-up wave can
    // catch someone who timed the first step perfectly. Keep the first damaging contact.
    if(this.damage||this.result)return;
    const p=G.P,clock={evade:'闪',blink:'绕',guard:'举盾',ward:'吞招',parry:'架刀'}[state];
    if(clock)action=clock+'后 '+t.toFixed(2)+' 秒';
    if(r===1)this.damage=q.shock?'震波击中':this.move.grab?'被抓住':
      state==='evade'?'闪早了':state==='parry'&&G.blowLight(this.move)===2?'弹不开':this.perfect?'又中招':'中招';
    if(r===4&&p.hp<p.hpM)this.damage=p.state==='broken'?'破盾':'硬挡';
    if(!this.action||this.damage)this.action=action;
    if(r===3||r===5)this.how=state==='blink'?'看破':moves[p.id];
    if(r===4&&!this.damage)this.how='巧挡'
  }
  judge(){
    const p=G.P,a=this.B.a;
    const clean=!this.hurt&&!this.damage&&!p.dead&&p.hp>=p.hpM;
    const ok=this.how||(this.perfect?'险避':a.dead||a.state==='broken'||a.state==='reel'?'打断':'避开');
    this.result={move:this.move,action:this.action,how:clean?ok:this.damage||'中招',clean};
    this.tries.push(this.result);
    this.delay=.62
  }
  tick(dt){
    const a=this.B.a,p=G.P;
    if(this.result){
      if((this.delay-=dt)>0)return;
      if(this.tries.length===3){this.done=true;return}
      this.reset();G.ui.dip();return
    }
    if(!this.sent&&!a.dead&&!p.dead){
      if((this.delay-=dt)<=0&&a.state==='free')this.swing();
      return
    }
    if(!(p.dead||a.dead)&&(a.state==='atk'||p.state==='held'||G.shots.some(foeShot)||G.shocks.some(foeShot)))return;
    this.judge()
  }
};
G.hook('fall',M=>!!M.rush?.study?.single,'*');
}
