// all-class sanity + modes sweep + NaN check
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1100,height:640}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
 await pg.addInitScript(()=>{localStorage.setItem('ns_tut','1')});await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(400);
 const r=await pg.evaluate(()=>{
  const out={bad:[],modes:{}};
  const chk=(tag)=>{for(const t of [player,...enemies]){if(!isFinite(t.x)||!isFinite(t.y)||!isFinite(t.hp)) out.bad.push(tag+':tank '+t.cls);} for(const bu of bullets) if(!isFinite(bu.x)||!isFinite(bu.y)){out.bad.push(tag+':bullet');break;}};
  for(const k of Object.keys(CLASSES)){
    setMode('lab');startGame();setLabShip(k);labRival&&labRival();mouse.x=W/2+200;mouse.y=H/2;mouse.down=true;
    for(let i=0;i<240;i++){update();if(i%60==0)useAbility();} chk(k);
    // enemy of that class
    mouse.down=false;
  }
  for(const m of Object.keys(MODES)){ if(m==='lab')continue; setMode(m);startGame();for(const k in CLASSES)shipsOwn[k]=1;boostPlayer(10);mouse.down=true;mouse.x=W/2+100;mouse.y=H/2;
    for(let i=0;i<1500;i++){update();} chk(m); out.modes[m]=[state,enemies.length,Math.round(player.score)]; }
  return out;});
 console.log(JSON.stringify(r));console.log(errs.slice(0,5));await b.close();})();
