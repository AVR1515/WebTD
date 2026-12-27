const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1100,height:700}})).newPage();const errs=[];
pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1');localStorage.setItem('ns_lang','es')});
await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await pg.waitForTimeout(2500);
for (const diff of ['facil','normal','dificil']){
 const res=await pg.evaluate(diff=>{ setDiff(diff); startGame('tdc'); const T=run.td; let log=[]; let seed=1;
  for(let i=0;i<60*60*14 && !run.over;i++){
   if(i%45===0){ const free=T.pads.a.filter(p=>!p.s);
     if (free.length && T.en>=60 && T.built<5) tdBuildTurret(free[0], ['ligera','canon','ligera','canon','ratafa'][T.built]);
     else { const ts=structs.filter(s=>s.tm==='a'&&s.kind==='turret'&&s.lv<3); 
       if (T.fleet<2 && T.en>=tdFleetCost()+60) tdBuy('fleet');
       else if (T.baseLv<1 && T.en>=tdBaseCost()+60) tdBuy('base');
       else if (free.length && T.en>=150 && T.built<8) tdBuildTurret(free[0],'canon');
       else if (ts.length && T.en>=200) tdUpgradeTurret(ts[0]);
       else { const w=T.wave;  const ks = w>=8?['u:titan','u:bastion','u:colmena']:w>=4?['u:bastion','u:colmena','u:franco']:['u:duo','u:caza','u:franco']; for(const k of ks){ if(T.en>=150) tdBuy(k);} }
       if (T.en>350){ tdBuy('fleet'); tdBuy('base'); tdBuy('repair'); } }
   }
   { const na=enemies.filter(e=>e.tm==='a'&&e.fixed).length; if (na>=9 && T.stance==='def') tdBuy('stance'); else if (na<=3 && T.stance==='atk') tdBuy('stance'); }
   update(); if(i%(60*60)===0) log.push([i/3600|0, T.wave, Math.round(T.en), Math.round(T.baseA.hp), Math.round(T.baseB.hp), enemies.filter(e=>e.tm==='a').length, enemies.filter(e=>e.tm==='b').length, structs.filter(s=>s.tm==='a').length]); }
  return {diff, over:run.over, win:run.win, t:run.t/60|0, wave:T.wave, log, kills:T.kills, lost:T.lost}}, diff);
 console.log(JSON.stringify(res));
}
console.log('errs',JSON.stringify(errs));await b.close();})();
