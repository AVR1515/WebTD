const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
 await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1')});await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(400);
 const r=await pg.evaluate(()=>{
  const AP=()=>{ if(player.dead){ if(state==='play') { try{respawn&&respawn()}catch(e){} } return; }
    for(let i=0;i<6&&player.points>0;i++)doUpgrade(i); for(let i=0;i<6;i++)pickClass(i%3);
    const near=(a,r)=>{let bs=null,bd=r;for(const o of a){const d=Math.hypot(o.x-player.x,o.y-player.y);if(d<bd){bd=d;bs=o}}return bs};
    const tg=bosses[0]||near(enemies,700)||near(shapes,900)||near(enemies,1e9); if(!tg)return;
    const dx=tg.x-player.x,dy=tg.y-player.y,d=Math.hypot(dx,dy)||1; mouse.x=W/2+dx/d*200;mouse.y=H/2+dy/d*200;mouse.down=true;
    keys.w=keys.a=keys.s=keys.d=false; const want=d>380?1:d<240?-1:0; if(want){if(dx*want>40)keys.d=true;if(dx*want<-40)keys.a=true;if(dy*want>40)keys.s=true;if(dy*want<-40)keys.w=true}
    if(player.abilCd<=0&&Math.random()<.02)useAbility(); };
  const out={};
  for(const m of ['infinito','reloj','jefes','ultimo','oleadas','equipos']){
    setMode(m);startGame(); const t0=performance.now(); let f=0,bad=0,ended=-1,mx=0,ms=0,deaths=0,wasD=false;
    for(;f<14000;f++){ AP(); update(); if(!isFinite(player.x)||!isFinite(player.hp))bad++; mx=Math.max(mx,player.level);ms=Math.max(ms,player.score);if(player.dead&&!wasD)deaths++;wasD=player.dead; if(state==='end'){ended=f;break;} }
    out[m]={frames:f,ended,state,maxLvl:mx,maxScore:Math.round(ms),deaths,bad,msPerFrame:+((performance.now()-t0)/f).toFixed(2),result:run.result&&{win:run.result.win,stars:run.result.stars}};
  }
  return out;});
 console.log(JSON.stringify(r,null,1));console.log(errs.slice(0,5));await b.close();})();
