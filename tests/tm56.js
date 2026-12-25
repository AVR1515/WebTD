const { chromium } = require('playwright'); const out='./v56/';
(async()=>{const b=await chromium.launch();
 const mk=async(n)=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(n+': '+e.message));await p.addInitScript(nm=>{localStorage.setItem('ns_name',nm);localStorage.setItem('ns_lang','es');localStorage.setItem('ns_tut','1')},n);await p.goto('http://localhost:8099/');await p.waitForTimeout(500);return p;};
 const h=await mk('Host'), c=await mk('Guest'), d=await mk('Tres');
 await h.evaluate(()=>{menuPage='online';NET.teams=true}); await h.waitForTimeout(300); await h.screenshot({path:out+'01_menu.png'});
 await h.evaluate(()=>{NET.createRoom()}); await h.waitForTimeout(1200);
 const code=await h.evaluate(()=>NET.code); console.log('code',code,await h.evaluate(()=>run.mode));
 for (const p of [c,d]){ await p.evaluate(code=>{menuPage='online';NET.codeIn=code;NET.joinRoom()},code); await p.waitForTimeout(1500); }
 console.log('guest', await c.evaluate(()=>[NET.mode,run.mode,player.tm,player.level,player.x|0,player.y|0,JSON.stringify(run.tk),enemies.length]));
 console.log('third', await d.evaluate(()=>[player.tm,player.level]));
 console.log('host teams', await h.evaluate(()=>[player.tm,enemies.map(e=>e.tm+(e.remote?'R':'')).join(',')]));
 await c.mouse.move(900,300); await c.mouse.down(); await c.keyboard.down('d'); await c.waitForTimeout(2000); await c.keyboard.up('d'); await c.mouse.up();
 await c.screenshot({path:out+'02_guest.png'}); await h.screenshot({path:out+'03_host.png'});
 // kill guest -> respawn at team base
 await h.evaluate(()=>{const e=[...NET.peers.values()][0].e; e.hp=0; killTank(e,player);}); await c.waitForTimeout(800);
 console.log('dead',await c.evaluate(()=>[player.dead,run.rez,JSON.stringify(run.tk)]));
 await c.screenshot({path:out+'04_guest_dead.png'});
 await c.waitForTimeout(4500); console.log('resp',await c.evaluate(()=>[player.dead,player.level,player.x|0,player.y|0]));
 // finish match
 await h.evaluate(()=>{run.tk.a=run.tkTarget; }); await c.waitForTimeout(800); await h.waitForTimeout(300);
 console.log('end',await h.evaluate(()=>state),await c.evaluate(()=>[state,run.result&&run.result.title]),await d.evaluate(()=>[state,run.result&&run.result.title]));
 await c.screenshot({path:out+'05_guest_end.png'});
 console.log(h.errs,c.errs,d.errs); await b.close();})();
