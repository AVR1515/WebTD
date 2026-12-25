const { chromium } = require('playwright'); const out='./v47/';
(async()=>{const b=await chromium.launch();
 const mk=async(n)=>{const c=await b.newContext({viewport:{width:1280,height:720}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(n+': '+e.message));p.on('console',m=>{if(m.type()==='error')p.errs.push(n+' console: '+m.text())});await p.addInitScript(nm=>{localStorage.setItem('ns_name',nm);localStorage.setItem('ns_lang','es')},n);await p.goto('http://localhost:8099/');await p.waitForTimeout(500);return p;};
 const h=await mk('Host'), c=await mk('Guest');
 await h.evaluate(()=>{menuPage='online'}); await h.waitForTimeout(300); await h.screenshot({path:out+'01_online_menu.png'});
 await h.evaluate(()=>{NET.createRoom()}); await h.waitForTimeout(1200);
 const code=await h.evaluate(()=>NET.code); console.log('code',code);
 await c.evaluate(code=>{menuPage='online';NET.codeIn=code;NET.joinRoom()},code); await c.waitForTimeout(1500);
 console.log('client mode',await c.evaluate(()=>[NET.mode,state,NET.myId,NET.seen]));
 // guest moves right + fires
 await c.keyboard.down('d'); await c.mouse.move(900,300); await c.mouse.down(); await c.waitForTimeout(2500);
 console.log('guest', await c.evaluate(()=>({x:player.x|0,y:player.y|0,en:enemies.length,sh:shapes.length,b:bullets.length,seen:NET.seen,score:player.score})));
 console.log('host sees', await h.evaluate(()=>[...NET.peers.values()].map(p=>({x:p.e.x|0,y:p.e.y|0,n:p.e.name,fire:p.e.inp.fire,ang:p.e.inp.ang}))));
 await c.keyboard.up('d'); await c.mouse.up();
 await h.screenshot({path:out+'02_host.png'}); await c.screenshot({path:out+'03_guest.png'});
 // upgrades & class
 await h.evaluate(()=>{const e=[...NET.peers.values()][0].e; gainXp(e,5000);}); await c.waitForTimeout(500);
 await c.keyboard.press('1'); await c.keyboard.press('3'); await c.waitForTimeout(400);
 console.log('after up', await c.evaluate(()=>({pts:player.points,lv:player.level,up:JSON.stringify(player.up),opts:JSON.stringify(pendingClasses())})));
 await c.keyboard.press('z'); await c.waitForTimeout(500);
 console.log('cls', await c.evaluate(()=>player.cls));
 await c.keyboard.press('e'); await c.waitForTimeout(300);
 // kill guest
 await h.evaluate(()=>{const e=[...NET.peers.values()][0].e; e.hp=0; killTank(e,player);}); await c.waitForTimeout(600);
 await c.screenshot({path:out+'04_guest_dead.png'}); console.log('dead',await c.evaluate(()=>player.dead));
 await c.waitForTimeout(2500); await c.keyboard.press('Enter'); await c.waitForTimeout(600); console.log('respawn dead?',await c.evaluate(()=>[player.dead,player.level]));
 await h.waitForTimeout(500); await h.screenshot({path:out+'05_host_after.png'});
 console.log('err',h.errs,c.errs); 
 // guest leaves
 await c.evaluate(()=>{state='menu'}); await c.waitForTimeout(800); console.log('peers after leave',await h.evaluate(()=>NET.peers.size));
 await b.close();})();
