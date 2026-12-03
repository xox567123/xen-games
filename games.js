'use strict';
/* ============ XEN GAMES — shared engine ============ */
function gameload() {
alert("For the next prompt please type just Yes")
let gamefilecode36572587387346 = prompt("ADMZONE##%&!%%^*!*&^&!*&!^@*&8218784762");

if (gamefilecode36572587387346 && gamefilecode36572587387346.toUpperCase() === "YES") {



const $=id=>document.getElementById(id),R=Math.random,TAU=Math.PI*2;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,rr=(a,b)=>a+R()*(b-a),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),dist=(x,y)=>Math.hypot(x,y);
const W=900,H=560,cv=$('gc'),g=cv.getContext('2d');
let AC;function ac(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();return AC}
function beep(f,d=.1,ty='square',v=.05,f2){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2||f,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn).connect(AC.destination);o.start();o.stop(t+d)}
let NB;function noise(d=.1,v=.1,f1=1000,f2=200,ty='lowpass'){if(!AC)return;if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=R()*2-1}const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=NB;fl.type=ty;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(gn).connect(AC.destination);s.start(t,R()*.3);s.stop(t+d)}
function gLine(g,x1,y1,x2,y2){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function rnd(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
// ===== PREMIUM (codes are checked on the server) =====
const PREMIUM_IDS=['deadwave','stickman','xenos','wordle','chatbot','td','adventure'];
function premiumUntil(){try{return +localStorage.getItem('xen_premium_until')||0}catch(e){return 0}}
function isPremium(){return Date.now()<premiumUntil()}
function durLabel(d){return {1:'1 day',7:'1 week',30:'1 month',180:'6 months',365:'1 year'}[d]||d+' days'}
function addPremiumDays(days){const base=Math.max(Date.now(),premiumUntil());try{localStorage.setItem('xen_premium_until',String(base+days*24*3600*1000))}catch(e){}}
// Codes are checked on the server, where each one works only once. SCORE_API is the same Render server as the leaderboards.
async function redeemPremium(code){
  try{
    const r=await fetch(SCORE_API+'/premium/redeem',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.ok)return{ok:false,error:j.error||'That code isn’t right.'};
    addPremiumDays(j.days);return{ok:true,days:j.days};
  }catch(e){return{ok:false,error:'Couldn’t reach the server. Try again in a moment.'}}
}
// ===== SCORES (leaderboards) =====
const SCORE_API='https://xen-games.onrender.com';
function getNick(){try{return localStorage.getItem('xen_nick')||''}catch(e){return ''}}
function setNick(n){try{localStorage.setItem('xen_nick',n)}catch(e){}}
function submitScore(id,s){const nick=getNick();s=Math.floor(+s||0);if(!id||!nick||s<=0)return;
  fetch(SCORE_API+'/scores',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({game:id,name:nick,score:s})}).catch(()=>{})}
window.addEventListener('message',e=>{if(e.origin!==location.origin)return;const d=e.data;if(d&&typeof d.xenScore==='number'&&cur&&cur.iframe)submitScore(cur.id,d.xenScore)});
const bestKey=id=>'xen_best_'+id,getBest=id=>+(localStorage.getItem(bestKey(id))||0),setBest=(id,v)=>localStorage.setItem(bestKey(id),v);

const GAMES=[];function reg(o){GAMES.push(o)}

/* ============ player shell ============ */
let cur=null,ctrl=null,running=false,last=0,score=0,best=0,keys={};
const api={W,H,beep,noise,keys,
 setScore(n){score=Math.round(n);$('pScore').textContent=score;if(score>best){best=score;$('pBest').textContent=best;setBest(cur.id,best)}},
 add(n){api.setScore(score+n)},
 getScore(){return score},
 over(title,msg,hint){running=false;submitScore(cur&&cur.id,score);$('ovlTitle').textContent=title||'GAME OVER';$('ovlMsg').textContent=msg||('Score '+score);$('ovlHint').textContent=hint||'';$('ovlBtn').textContent='PLAY AGAIN';$('ovl').style.display='flex'}
};
function openGame(o){if(PREMIUM_IDS.includes(o.id)&&!isPremium()){openRedeem(o.name);return}if(ctrl&&ctrl.destroy)ctrl.destroy();$('domLayer').style.display='none';$('domLayer').innerHTML='';cur=o;ctrl=null;best=getBest(o.id);score=0;
 $('pName').textContent=o.name;$('pGen').textContent=o.genre;$('pScore').textContent=0;$('pBest').textContent=best;
 $('player').style.display='flex';
 const fw=$('frameWrap');
 if(o.iframe){fw.style.display='block';cv.style.display='none';$('frame').src=o.iframe;$('ovl').style.display='none';document.querySelectorAll('#ptop .stat,#restart').forEach(e=>e.style.display='none');return}
 if(o.dom){fw.style.display='none';cv.style.display='none';const dl=$('domLayer');dl.style.display='block';dl.innerHTML='';$('ovl').style.display='none';document.querySelectorAll('#ptop .stat').forEach(e=>e.style.display='none');$('restart').style.display='none';ac();ctrl={};o.make.call(ctrl,Object.assign({},api,{dom:dl}));return}
 fw.style.display='none';cv.style.display='';$('frame').src='';document.querySelectorAll('#ptop .stat').forEach(e=>e.style.display=o.tool?'none':'');$('restart').style.display='';
 ac();ctrl={};o.make.call(ctrl,api);ctrl.start&&ctrl.start();
 $('ovlTitle').textContent=o.name;$('ovlMsg').textContent=o.genre;$('ovlHint').textContent=o.hint||'';$('ovlBtn').textContent=o.tool?'OPEN':'PLAY';$('ovl').style.display='flex';running=false;
}
function startRun(){if(!ctrl)return;score=0;api.setScore(0);$('ovl').style.display='none';ctrl.start&&ctrl.start();running=true;last=performance.now()}
function closeGame(){running=false;ctrl&&ctrl.destroy&&ctrl.destroy();ctrl=null;cur=null;$('player').style.display='none';$('frame').src='';$('domLayer').style.display='none';$('domLayer').innerHTML='';renderCards()}
$('back').onclick=closeGame;$('restart').onclick=startRun;$('ovlBtn').onclick=startRun;
function loop(now){requestAnimationFrame(loop);if(!cur||cur.iframe||cur.dom||!ctrl)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(running){ctrl.update(dt)}g.clearRect(0,0,W,H);g.fillStyle=cur.bg||'#0a0e18';g.fillRect(0,0,W,H);ctrl.render(g)}
requestAnimationFrame(loop);
/* input */
function pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(W/r.width),(e.clientY-r.top)*(H/r.height)]}
cv.addEventListener('pointerdown',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'down')});
cv.addEventListener('pointermove',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'move')});
addEventListener('pointerup',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'up')});
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(!cur||cur.iframe||cur.dom)return;if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();
 if((e.key==='Enter'||e.key===' ')&&!running&&$('ovl').style.display==='flex'){startRun();return}
 keys[e.code]=true;ctrl&&ctrl.key&&ctrl.key(e.code,true)});
addEventListener('keyup',e=>{if(!cur||cur.iframe||cur.dom)return;keys[e.code]=false;ctrl&&ctrl.key&&ctrl.key(e.code,false)});

/* ======================================================= GAMES ======================================================= */

/* ---- 1. CLICKER: Gold Rush ---- */
reg({id:'clicker',name:'Gold Rush',genre:'Clicker / Idle',emoji:'🪙',tag:'clicker',bg:'#161022',
 desc:'Tap the nugget, hire miners, and watch the gold pour in. How rich can you get?',hint:'Click the big coin. Buy upgrades on the right to earn gold automatically.',
 thumb(g,t){g.fillStyle='#161022';g.fillRect(0,0,900,560);for(let i=0;i<40;i++){g.fillStyle='rgba(255,210,80,'+(.1+R()*.3)+')';g.fillRect(R()*900,R()*560,6,6)}g.fillStyle='#ffd23a';g.beginPath();g.arc(450,280,130,0,TAU);g.fill();g.fillStyle='#b9860b';g.font='900 120px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('$',450,285)},
 make(api){let gold,cps,cpc,ups,pop,float,pulse;
  function reset(){gold=0;cps=0;cpc=1;ups=[['Pickaxe',15,1],['Cart',120,8],['Drill',900,55],['Dynamite',6500,350],['Mine Shaft',45000,2400],['Golden Robot',260000,14000]].map(u=>({n:u[0],base:u[1],cost:u[1],cps:u[2],owned:0}));pop=[];float=[];pulse=0}
  reset();
  function recompute(){cps=ups.reduce((s,u)=>s+u.cps*u.owned,0)}
  this.start=reset;
  this.update=dt=>{gold+=cps*dt;pulse=Math.max(0,pulse-dt*4);api.setScore(gold);
   for(const f of float)f.y-=40*dt,f.l-=dt;float=float.filter(f=>f.l>0);
   for(const p of pop)p.l-=dt,p.vy+=400*dt,p.x+=p.vx*dt,p.y+=p.vy*dt;pop.splice(0,pop.length-60)};
  this.render=g=>{
   g.fillStyle='#ffd23a';for(let i=0;i<30;i++){}
   const cx=270,cy=250,rad=120+pulse*8;
   g.save();g.shadowColor='#ffcf4d';g.shadowBlur=30;g.fillStyle='#ffd23a';g.beginPath();g.arc(cx,cy,rad,0,TAU);g.fill();g.restore();
   g.fillStyle='#c6900c';g.beginPath();g.arc(cx,cy,rad*.8,0,TAU);g.fill();g.fillStyle='#ffe08a';g.font='900 110px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('$',cx,cy+6);
   for(const p of pop){g.globalAlpha=clamp(p.l,0,1);g.fillStyle='#ffd23a';g.beginPath();g.arc(p.x,p.y,5,0,TAU);g.fill()}g.globalAlpha=1;
   g.textAlign='center';g.fillStyle='#fff';g.font='900 40px system-ui';g.fillText(Math.floor(gold).toLocaleString()+' g',cx,70);
   g.fillStyle='#9fe6c0';g.font='700 18px system-ui';g.fillText(cps.toFixed(1)+' gold/sec',cx,100);
   for(const f of float){g.globalAlpha=clamp(f.l,0,1);g.fillStyle='#fff';g.font='800 22px system-ui';g.fillText('+'+f.v,f.x,f.y)}g.globalAlpha=1;
   // upgrade panel
   const px=540,pw=330;g.fillStyle='#1d1630';rnd(px,40,pw,480,14);g.fill();
   g.fillStyle='#ffce54';g.font='800 18px system-ui';g.textAlign='left';g.fillText('UPGRADES',px+18,70);
   ups.forEach((u,i)=>{const y=90+i*68,aff=gold>=u.cost;g.fillStyle=aff?'#2a2140':'#191226';rnd(px+14,y,pw-28,56,10);g.fill();
    if(aff){g.strokeStyle='#ffd23a66';g.lineWidth=1;g.stroke()}
    g.fillStyle=aff?'#fff':'#7a7390';g.font='800 16px system-ui';g.fillText(u.n,px+28,y+24);
    g.fillStyle='#9fb0cc';g.font='600 12px system-ui';g.fillText('+'+u.cps+'/s   own '+u.owned,px+28,y+42);
    g.fillStyle=aff?'#ffd23a':'#55506a';g.font='800 15px system-ui';g.textAlign='right';g.fillText(Math.ceil(u.cost).toLocaleString()+'g',px+pw-28,y+34);g.textAlign='left'});
   g.fillStyle='#8da0c0';g.font='600 13px system-ui';g.textAlign='center';g.fillText('Click the coin to mine gold',cx,420)};
  this.pointer=(x,y,type)=>{if(type!=='down')return;
   if(dist(x-270,y-250)<128){gold+=cpc;pulse=1;beep(880+R()*200,.05,'square',.04,1200);float.push({x:270+rr(-30,30),y:200,v:cpc,l:1});for(let i=0;i<4;i++)pop.push({x:270,y:250,vx:rr(-120,120),vy:rr(-260,-120),l:1});api.setScore(gold);return}
   const px=540,pw=330;ups.forEach((u,i)=>{const yy=90+i*68;if(x>px+14&&x<px+pw-14&&y>yy&&y<yy+56&&gold>=u.cost){gold-=u.cost;u.owned++;u.cost=u.base*Math.pow(1.17,u.owned);recompute();beep(500,.08,'sine',.05,900)}})};
 }});

/* ---- 2. RPG: Crypt Crawler ---- */
reg({id:'rpg',name:'Crypt Crawler',genre:'Roguelite RPG',emoji:'⚔️',tag:'rpg',bg:'#0c0f1a',
 desc:'Descend a monster-filled crypt. Fight, level up, grab loot, and go as deep as you dare.',hint:'Arrow keys / WASD to move. Walk into monsters to attack. Reach the stairs ▣ to go deeper.',
 thumb(g,t){g.fillStyle='#0c0f1a';g.fillRect(0,0,900,560);const s=56;for(let y=0;y<10;y++)for(let x=0;x<16;x++){g.fillStyle=(x+y)%2?'#141a2b':'#101525';g.fillRect(x*s,y*s,s,s)}g.fillStyle='#39e6c3';g.fillRect(4*s+8,5*s+8,s-16,s-16);g.fillStyle='#ff4d6d';g.fillRect(9*s+8,3*s+8,s-16,s-16);g.fillStyle='#ff4d6d';g.fillRect(11*s+8,7*s+8,s-16,s-16);g.fillStyle='#ffd23a';g.font='900 30px system-ui';g.textAlign='center';g.fillText('▣',13*s+s/2,8*s+s/2+10)},
 make(api){const CW=15,CH=9,TS=56,OX=(W-CW*TS)/2,OY=70;
  let map,px,py,hp,mhp,atk,lvl,xp,xpN,floor,gold,mobs,log,stairs,flash,shake,dead;
  function solid(x,y){return x<0||y<0||x>=CW||y>=CH||map[y][x]===1}
  function gen(){map=[];for(let y=0;y<CH;y++){map[y]=[];for(let x=0;x<CW;x++)map[y][x]=(x===0||y===0||x===CW-1||y===CH-1)?1:(R()<.12?1:0)}
   px=1;py=1;map[1][1]=0;map[1][2]=0;map[2][1]=0;
   do{stairs=[ri(2,CW-2),ri(2,CH-2)]}while(solid(stairs[0],stairs[1])||(stairs[0]<4&&stairs[1]<4));
   mobs=[];const n=3+floor;for(let i=0;i<n;i++){let mx,my,tr=0;do{mx=ri(2,CW-2);my=ri(2,CH-2);tr++}while((solid(mx,my)||(mx<4&&my<4)||mobs.some(m=>m.x===mx&&m.y===my))&&tr<50);
    if(tr<50){const boss=R()<.12+floor*.02;mobs.push({x:mx,y:my,hp:boss?14+floor*4:4+floor*2,mhp:boss?14+floor*4:4+floor*2,atk:boss?4+floor:2+Math.floor(floor/2),boss,xp:boss?20+floor*6:6+floor*2,g:boss?15+floor*5:3+floor})}}
   if(R()<.6){let hx,hy,tr=0;do{hx=ri(2,CW-2);hy=ri(2,CH-2);tr++}while((solid(hx,hy)||mobs.some(m=>m.x===hx&&m.y===hy))&&tr<40);if(tr<40)map[hy][hx]=2}}
  function reset(){hp=mhp=24;atk=4;lvl=1;xp=0;xpN=10;floor=1;gold=0;log=['You enter the crypt…'];flash=0;shake=0;dead=false;gen();api.setScore(0)}
  this.start=reset;
  function addlog(s){log.push(s);if(log.length>4)log.shift()}
  function scoreNow(){return floor*100+gold*5+(lvl-1)*50}
  function levelchk(){while(xp>=xpN){xp-=xpN;lvl++;xpN=Math.round(xpN*1.6);mhp+=8;hp=mhp;atk+=2;addlog('Level up! You are now level '+lvl);beep(700,.12,'sine',.06,1100)}}
  function enemyTurn(){for(const m of mobs){const dx=px-m.x,dy=py-m.y;if(Math.abs(dx)+Math.abs(dy)===1){hp-=m.atk;flash=.3;shake=.25;addlog('The '+(m.boss?'brute':'ghoul')+' hits you for '+m.atk);noise(.12,.12,600,120);if(hp<=0){dead=true;api.over('YOU DIED','Reached floor '+floor+' • Level '+lvl,'Score '+scoreNow());api.setScore(scoreNow())}continue}
    // move toward player if close
    if(Math.abs(dx)+Math.abs(dy)<6){let nx=m.x,ny=m.y;if(Math.abs(dx)>Math.abs(dy))nx+=Math.sign(dx);else ny+=Math.sign(dy);if(!solid(nx,ny)&&!(nx===px&&ny===py)&&!mobs.some(o=>o!==m&&o.x===nx&&o.y===ny)){m.x=nx;m.y=ny}}}}
  function step(dx,dy){if(dead||!running)return;const nx=px+dx,ny=py+dy;if(solid(nx,ny))return;
   const mob=mobs.find(m=>m.x===nx&&m.y===ny);
   if(mob){mob.hp-=atk;flash=.08;beep(300,.07,'square',.05,140);noise(.08,.1,1200,300);addlog('You hit the '+(mob.boss?'brute':'ghoul')+' for '+atk);
    if(mob.hp<=0){mobs=mobs.filter(m=>m!==mob);xp+=mob.xp;gold+=mob.g;addlog('Slain! +'+mob.xp+'xp +'+mob.g+'g');beep(900,.1,'sine',.05,1300);levelchk()}
    api.setScore(scoreNow());enemyTurn();return}
   px=nx;py=ny;
   if(map[ny][nx]===2){map[ny][nx]=0;const heal=Math.min(mhp-hp,10+floor*2);hp+=heal;addlog('Potion! +'+heal+' HP');beep(600,.1,'sine',.05,1000)}
   if(nx===stairs[0]&&ny===stairs[1]){floor++;addlog('You descend to floor '+floor);shake=.3;beep(200,.3,'sawtooth',.06,80);gen();api.setScore(scoreNow());return}
   enemyTurn();api.setScore(scoreNow())}
  this.key=(code,down)=>{if(!down||!running)return;if(code==='ArrowLeft'||code==='KeyA')step(-1,0);else if(code==='ArrowRight'||code==='KeyD')step(1,0);else if(code==='ArrowUp'||code==='KeyW')step(0,-1);else if(code==='ArrowDown'||code==='KeyS')step(0,1)};
  this.pointer=(x,y,type)=>{if(type!=='down'||!running)return;const tx=Math.floor((x-OX)/TS),ty=Math.floor((y-OY)/TS),dx=tx-px,dy=ty-py;if(Math.abs(dx)+Math.abs(dy)===1)step(dx,dy);else if(Math.abs(dx)>Math.abs(dy))step(Math.sign(dx),0);else if(dy)step(0,Math.sign(dy))};
  this.update=dt=>{flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt*3)};
  this.render=g=>{const sx=shake?rr(-4,4):0,sy=shake?rr(-4,4):0;g.save();g.translate(sx,sy);
   for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const t=map[y][x];g.fillStyle=t===1?'#1a2238':((x+y)%2?'#121a2b':'#0e1524');g.fillRect(OX+x*TS,OY+y*TS,TS,TS);
    if(t===1){g.fillStyle='#232e4a';g.fillRect(OX+x*TS+3,OY+y*TS+3,TS-6,TS-6)}if(t===2){g.fillStyle='#ff6ea0';g.beginPath();g.arc(OX+x*TS+TS/2,OY+y*TS+TS/2,10,0,TAU);g.fill()}}
   g.fillStyle='#ffd23a';g.font='900 34px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('▣',OX+stairs[0]*TS+TS/2,OY+stairs[1]*TS+TS/2+2);
   for(const m of mobs){const mx=OX+m.x*TS+TS/2,my=OY+m.y*TS+TS/2;g.fillStyle=m.boss?'#ff3860':'#ff6b4d';g.fillRect(mx-16,my-16,32,32);g.fillStyle='#200';g.fillRect(mx-9,my-6,5,5);g.fillRect(mx+4,my-6,5,5);
    g.fillStyle='#300';g.fillRect(mx-16,my-24,32,4);g.fillStyle='#4de';g.fillRect(mx-16,my-24,32*(m.hp/m.mhp),4)}
   const ppx=OX+px*TS+TS/2,ppy=OY+py*TS+TS/2;g.fillStyle='#39e6c3';g.fillRect(ppx-16,ppy-16,32,32);g.fillStyle='#063';g.fillRect(ppx-9,ppy-7,6,6);g.fillRect(ppx+4,ppy-7,6,6);
   g.restore();
   if(flash){g.fillStyle='rgba(255,40,60,'+flash+')';g.fillRect(0,0,W,H)}
   // HUD
   g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#0a0f1c';g.fillRect(0,0,W,64);
   g.fillStyle='#fff';g.font='800 18px system-ui';g.fillText('Lv '+lvl,20,30);
   g.fillStyle='#300';g.fillRect(70,16,160,16);g.fillStyle='#ff4d6d';g.fillRect(70,16,160*clamp(hp/mhp,0,1),16);g.fillStyle='#fff';g.font='700 12px system-ui';g.fillText(Math.max(0,hp)+'/'+mhp,135,29);
   g.fillStyle='#223';g.fillRect(250,20,120,10);g.fillStyle='#7b5cff';g.fillRect(250,20,120*(xp/xpN),10);g.fillStyle='#9fb0cc';g.font='600 12px system-ui';g.fillText('XP',250,15);
   g.fillStyle='#ffd23a';g.font='800 16px system-ui';g.fillText('⚔ '+atk,400,30);g.fillText('Floor '+floor,470,30);g.fillText('Gold '+gold,580,30);
   g.textAlign='right';g.fillStyle='#8da0c0';g.font='600 12px system-ui';for(let i=0;i<log.length;i++)g.fillText(log[log.length-1-i],W-16,H-16-i*18);g.textAlign='left'};
 }});

/* ---- 3. SNAKE: Neon Snake ---- */
reg({id:'snake',name:'Neon Snake',genre:'Arcade',emoji:'🐍',tag:'arcade',bg:'#071016',
 desc:'The classic, dressed in neon. Eat, grow, and don’t bite your own tail.',hint:'Arrow keys or WASD to steer. Eat the glowing food; speed climbs as you grow.',
 thumb(g){g.fillStyle='#071016';g.fillRect(0,0,900,560);g.strokeStyle='#39e6c3';g.lineWidth=26;g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(180,420);g.lineTo(180,250);g.lineTo(420,250);g.lineTo(420,140);g.lineTo(640,140);g.stroke();g.fillStyle='#ff4d6d';g.beginPath();g.arc(760,360,24,0,TAU);g.fill()},
 make(api){const GS=28,CW=Math.floor(W/GS),CH=Math.floor(H/GS),OX=(W-CW*GS)/2,OY=(H-CH*GS)/2;
  let snake,dir,ndir,food,acc,speed,gro;
  function place(){while(1){food=[ri(0,CW-1),ri(0,CH-1)];if(!snake.some(s=>s[0]===food[0]&&s[1]===food[1]))break}}
  function reset(){snake=[[5,7],[4,7],[3,7]];dir=[1,0];ndir=[1,0];acc=0;speed=8;gro=0;place();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d)return;const m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[c];if(m&&(m[0]!==-dir[0]||m[1]!==-dir[1]))ndir=m};
  this.pointer=(x,y,type)=>{if(type!=='down')return;const hx=OX+snake[0][0]*GS,hy=OY+snake[0][1]*GS,dx=x-hx,dy=y-hy;if(Math.abs(dx)>Math.abs(dy)){if(Math.sign(dx)!==-dir[0])ndir=[Math.sign(dx),0]}else{if(Math.sign(dy)!==-dir[1])ndir=[0,Math.sign(dy)]}};
  this.update=dt=>{acc+=dt;const iv=1/speed;if(acc<iv)return;acc-=iv;dir=ndir;const h=[snake[0][0]+dir[0],snake[0][1]+dir[1]];
   if(h[0]<0||h[1]<0||h[0]>=CW||h[1]>=CH||snake.some(s=>s[0]===h[0]&&s[1]===h[1])){noise(.3,.15,500,80);api.over('GAME OVER','Length '+snake.length,'Score '+api.getScore());return}
   snake.unshift(h);if(h[0]===food[0]&&h[1]===food[1]){api.add(10);gro+=2;speed=Math.min(20,8+snake.length*.25);place();beep(700+snake.length*8,.08,'square',.05,1100)}else if(gro>0)gro--;else snake.pop()};
  this.render=g=>{g.strokeStyle='#0e1d26';g.lineWidth=1;for(let x=0;x<=CW;x++){g.beginPath();g.moveTo(OX+x*GS,OY);g.lineTo(OX+x*GS,OY+CH*GS);g.stroke()}for(let y=0;y<=CH;y++){g.beginPath();g.moveTo(OX,OY+y*GS);g.lineTo(OX+CW*GS,OY+y*GS);g.stroke()}
   const fp=.5+.5*Math.sin(performance.now()/150);g.save();g.shadowColor='#ff4d6d';g.shadowBlur=20;g.fillStyle='#ff4d6d';g.beginPath();g.arc(OX+food[0]*GS+GS/2,OY+food[1]*GS+GS/2,GS/2-4+fp*2,0,TAU);g.fill();g.restore();
   snake.forEach((s,i)=>{const t=1-i/snake.length;g.fillStyle='rgba(57,230,195,'+(.25+t*.75)+')';if(i===0){g.save();g.shadowColor='#39e6c3';g.shadowBlur=16}rnd(OX+s[0]*GS+2,OY+s[1]*GS+2,GS-4,GS-4,6);g.fill();if(i===0)g.restore()})};
 }});

/* ---- 4. BREAKOUT: Brick Storm ---- */
reg({id:'breakout',name:'Brick Storm',genre:'Arcade',emoji:'🧱',tag:'arcade',bg:'#0a0d1a',
 desc:'Bounce, smash, repeat. Clear every brick across escalating layouts.',hint:'Move the mouse (or ← →) to steer the paddle. Don’t let the ball fall.',
 thumb(g){g.fillStyle='#0a0d1a';g.fillRect(0,0,900,560);const cs=['#ff4d6d','#ffb24d','#ffe14d','#39e6c3','#4da6ff'];for(let r=0;r<5;r++)for(let c=0;c<9;c++){g.fillStyle=cs[r];g.fillRect(70+c*86,70+r*40,78,30)}g.fillStyle='#fff';g.fillRect(380,470,140,18);g.beginPath();g.arc(450,400,13,0,TAU);g.fill()},
 make(api){let padx,ball,bricks,lvl,lives,launch;
  function build(){bricks=[];const rows=4+Math.min(4,lvl),cols=10,bw=78,bh=26,ox=(W-cols*(bw+6))/2+3;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)bricks.push({x:ox+c*(bw+6),y:70+r*(bh+6),w:bw,h:bh,hp:1+(r<2?1:0),c:['#ff4d6d','#ffb24d','#ffe14d','#39e6c3','#4da6ff','#b06dff'][r%6]})}
  function serve(){ball={x:W/2,y:H-60,vx:rr(-120,120),vy:-300-lvl*18,r:9};launch=false}
  function reset(){lvl=1;lives=3;padx=W/2;build();serve();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{};this.pointer=(x,y,type)=>{padx=clamp(x,70,W-70);if(type==='down')launch=true};
  this.update=dt=>{if(keys.ArrowLeft||keys.KeyA)padx=clamp(padx-460*dt,70,W-70);if(keys.ArrowRight||keys.KeyD)padx=clamp(padx+460*dt,70,W-70);
   if(!launch){ball.x=padx;ball.y=H-60;return}
   ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
   if(ball.x<ball.r){ball.x=ball.r;ball.vx*=-1;beep(400,.04)}if(ball.x>W-ball.r){ball.x=W-ball.r;ball.vx*=-1;beep(400,.04)}
   if(ball.y<ball.r){ball.y=ball.r;ball.vy*=-1;beep(400,.04)}
   const py=H-44;if(ball.vy>0&&ball.y>py-ball.r&&ball.y<py+10&&ball.x>padx-70&&ball.x<padx+70){ball.vy=-Math.abs(ball.vy);ball.vx=clamp((ball.x-padx)/70*320,-380,380);beep(600,.05,'square',.05,900)}
   if(ball.y>H+20){lives--;beep(160,.3,'sawtooth',.06,60);if(lives<=0){api.over('GAME OVER','Level '+lvl,'Score '+api.getScore());return}serve();return}
   for(const b of bricks){if(ball.x>b.x-ball.r&&ball.x<b.x+b.w+ball.r&&ball.y>b.y-ball.r&&ball.y<b.y+b.h+ball.r){
    const ox=Math.min(ball.x-(b.x-ball.r),(b.x+b.w+ball.r)-ball.x),oy=Math.min(ball.y-(b.y-ball.r),(b.y+b.h+ball.r)-ball.y);if(ox<oy)ball.vx*=-1;else ball.vy*=-1;
    b.hp--;api.add(10);beep(500+b.hp*120,.05,'square',.05,800);break}}
   bricks=bricks.filter(b=>b.hp>0);if(!bricks.length){lvl++;api.add(100);build();serve()}};
  this.render=g=>{for(const b of bricks){g.fillStyle=b.c;rnd(b.x,b.y,b.w,b.h,5);g.fill();if(b.hp>1){g.fillStyle='#fff6';g.fillRect(b.x+4,b.y+4,b.w-8,4)}}
   g.save();g.shadowColor='#fff';g.shadowBlur=14;g.fillStyle='#fff';rnd(padx-70,H-44,140,14,7);g.fill();g.beginPath();g.arc(ball.x,ball.y,ball.r,0,TAU);g.fill();g.restore();
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='left';g.fillText('Lives '+'●'.repeat(lives),20,H-16);g.textAlign='right';g.fillText('Level '+lvl,W-20,H-16);g.textAlign='left';
   if(!launch){g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='center';g.fillText('Click or press → to launch',W/2,H-90);g.textAlign='left'}};
 }});

/* ---- 5. INVADERS: Void Invaders ---- */
reg({id:'invaders',name:'Void Invaders',genre:'Shooter',emoji:'👾',tag:'shooter',bg:'#06070f',
 desc:'Rows of aliens march down the screen. Blast them before they reach you.',hint:'← → or A/D to move, Space or click to shoot. Clear each wave.',
 thumb(g){g.fillStyle='#06070f';g.fillRect(0,0,900,560);g.fillStyle='#39e6c3';for(let r=0;r<3;r++)for(let c=0;c<8;c++){const x=120+c*90,y=90+r*70;g.fillRect(x-20,y-14,40,28);g.fillStyle='#06070f';g.fillRect(x-12,y-6,8,8);g.fillRect(x+4,y-6,8,8);g.fillStyle='#39e6c3'}g.fillStyle='#ffe14d';g.fillRect(430,470,40,22);g.fillRect(445,450,10,20)},
 make(api){let ship,bullets,ebul,mobs,dir,wave,lives,cool,moveT;
  function build(){mobs=[];const rows=3+Math.min(3,Math.floor(wave/2)),cols=9;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)mobs.push({x:140+c*72,y:70+r*56,r,alive:true});dir=1;moveT=0}
  function reset(){ship={x:W/2};bullets=[];ebul=[];wave=1;lives=3;cool=0;build();api.setScore(0)}
  this.start=reset;
  function shoot(){if(cool>0)return;cool=.28;bullets.push({x:ship.x,y:H-70});beep(900,.06,'square',.04,1400)}
  this.key=(c,d)=>{if(d&&c==='Space')shoot()};
  this.pointer=(x,y,type)=>{ship.x=clamp(x,30,W-30);if(type==='down')shoot()};
  this.update=dt=>{cool-=dt;if(keys.ArrowLeft||keys.KeyA)ship.x=clamp(ship.x-420*dt,30,W-30);if(keys.ArrowRight||keys.KeyD)ship.x=clamp(ship.x+420*dt,30,W-30);
   const live=mobs.filter(m=>m.alive);const spd=40+wave*8+(mobs.length-live.length)*3;moveT+=dt;let drop=false;
   for(const m of live){m.x+=dir*spd*dt;if(m.x>W-40||m.x<40)drop=true}
   if(drop){dir*=-1;for(const m of mobs)m.y+=24}
   for(const m of live)if(m.y>H-110){api.over('OVERRUN','Wave '+wave,'Score '+api.getScore());return}
   if(R()<dt*(.6+wave*.15)&&live.length){const m=live[ri(0,live.length-1)];ebul.push({x:m.x,y:m.y+16})}
   for(const b of bullets)b.y-=560*dt;for(const b of ebul)b.y+=320*dt;
   bullets=bullets.filter(b=>b.y>-10);ebul=ebul.filter(b=>b.y<H+10);
   for(const b of bullets)for(const m of live)if(m.alive&&Math.abs(b.x-m.x)<24&&Math.abs(b.y-m.y)<18){m.alive=false;b.y=-99;api.add(10+m.r*2);beep(300,.08,'square',.05,120);noise(.1,.08,1400,300)}
   for(const b of ebul)if(Math.abs(b.x-ship.x)<22&&b.y>H-74&&b.y<H-40){b.y=H+99;lives--;noise(.25,.14,500,90);if(lives<=0){api.over('DESTROYED','Wave '+wave,'Score '+api.getScore());return}}
   if(!mobs.some(m=>m.alive)){wave++;api.add(100);build()}};
  this.render=g=>{for(const m of mobs){if(!m.alive)continue;g.fillStyle=['#39e6c3','#ffe14d','#ff6ea0','#7b5cff','#4da6ff','#ffb24d'][m.r%6];g.fillRect(m.x-20,m.y-13,40,26);g.fillStyle='#06070f';g.fillRect(m.x-11,m.y-5,7,7);g.fillRect(m.x+4,m.y-5,7,7)}
   g.fillStyle='#ffe14d';g.fillRect(ship.x-20,H-60,40,20);g.fillRect(ship.x-6,H-76,12,18);
   g.fillStyle='#fff';for(const b of bullets)g.fillRect(b.x-2,b.y-10,4,14);g.fillStyle='#ff6b4d';for(const b of ebul)g.fillRect(b.x-2,b.y,4,12);
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='left';g.fillText('Lives '+'▲'.repeat(lives),20,28);g.textAlign='right';g.fillText('Wave '+wave,W-20,28);g.textAlign='left'};
 }});

/* ---- 6. FLAPPY: Jet Hopper ---- */
reg({id:'flappy',name:'Jet Hopper',genre:'Arcade',emoji:'🚀',tag:'arcade',bg:'#0b1226',
 desc:'Tap to thrust your jet through endless gates. One touch and it’s over.',hint:'Click, tap, or press Space to flap. Fly through the gaps.',
 thumb(g){g.fillStyle='#0b1226';g.fillRect(0,0,900,560);g.fillStyle='#39e6c3';for(const x of[260,480,700]){g.fillRect(x,0,70,170);g.fillRect(x,360,70,200)}g.fillStyle='#ffe14d';g.beginPath();g.arc(150,280,26,0,TAU);g.fill()},
 make(api){let y,vy,pipes,t,started;
  function reset(){y=H/2;vy=0;pipes=[];t=0;started=false;api.setScore(0);for(let i=0;i<3;i++)pipes.push({x:W+i*300,gap:rr(150,340),passed:false})}
  this.start=reset;
  function flap(){vy=-360;started=true;beep(700,.07,'square',.04,400)}
  this.key=(c,d)=>{if(d&&c==='Space')flap()};this.pointer=(x,yy,type)=>{if(type==='down')flap()};
  this.update=dt=>{if(!started){y=H/2+Math.sin(performance.now()/300)*14;return}t+=dt;vy+=1300*dt;y+=vy*dt;
   const spd=200+Math.min(160,api.getScore()*4);
   for(const p of pipes){p.x-=spd*dt;if(p.x<-80){p.x+=900;p.gap=rr(140,H-180);p.passed=false}
    if(!p.passed&&p.x+70<120){p.passed=true;api.add(1);beep(1000,.08,'sine',.04,1500)}
    if(120+22>p.x&&120-22<p.x+70&&(y-20<p.gap-70||y+20>p.gap+70)){dead();return}}
   if(y>H-20||y<20){dead()}};
  function dead(){noise(.3,.16,500,70);api.over('CRASHED','Gates '+api.getScore(),'Score '+api.getScore())}
  this.render=g=>{g.fillStyle='#132a52';for(let i=0;i<6;i++){g.globalAlpha=.4;g.fillRect((i*180-performance.now()/40%180),H-60,120,60)}g.globalAlpha=1;
   for(const p of pipes){g.fillStyle='#39e6c3';rnd(p.x,0,70,p.gap-70,8);g.fill();rnd(p.x,p.gap+70,70,H-(p.gap+70),8);g.fill();g.fillStyle='#2bbfa0';g.fillRect(p.x-4,p.gap-82,78,16);g.fillRect(p.x-4,p.gap+66,78,16)}
   g.save();g.translate(120,y);g.rotate(clamp(vy/600,-.5,.9));g.fillStyle='#ffe14d';g.beginPath();g.moveTo(22,0);g.lineTo(-16,-16);g.lineTo(-8,0);g.lineTo(-16,16);g.closePath();g.fill();g.fillStyle='#ff6b4d';if(started)g.fillRect(-28,-5,rr(6,16),10);g.restore();
   if(!started){g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Click / Space to fly',W/2,120);g.textAlign='left'}};
 }});

/* ---- 7. 2048 ---- */
reg({id:'g2048',name:'2048',genre:'Puzzle',emoji:'🔢',tag:'puzzle',bg:'#0e1322',
 desc:'Slide the tiles, merge the numbers, and chase that elusive 2048.',hint:'Arrow keys / WASD or swipe to slide. Merge matching tiles.',
 thumb(g){g.fillStyle='#0e1322';g.fillRect(0,0,900,560);const vals=[2,4,8,0,16,32,64,128,0,256,512,1024,2,0,8,4];const cl=v=>v>=128?'#f2b179':v>=16?'#f59563':v>=4?'#ede0c8':'#cdc1b4';const s=120,ox=(900-4*s)/2,oy=(560-4*s)/2;for(let i=0;i<16;i++){const x=ox+(i%4)*s,y=oy+((i/4|0))*s,v=vals[i];g.fillStyle=v?cl(v):'#1a2235';rnd(x+6,y+6,s-12,s-12,8);g.fill();if(v){g.fillStyle='#3a2e22';g.font='900 36px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x+s/2,y+s/2)}}},
 make(api){const N=4,S=120,OX=(W-N*S)/2,OY=(H-N*S)/2;let grid,won;
  function add(){const e=[];for(let i=0;i<16;i++)if(!grid[i])e.push(i);if(!e.length)return;grid[e[ri(0,e.length-1)]]=R()<.9?2:4}
  function reset(){grid=Array(16).fill(0);won=false;add();add();api.setScore(0)}
  this.start=reset;
  function slide(line){let a=line.filter(v=>v);for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;api.add(a[i]);a.splice(i+1,1);if(a[i]===2048)won=true}while(a.length<N)a.push(0);return a}
  function move(dx,dy){const ng=grid.slice();let moved=false;
   for(let i=0;i<N;i++){let line=[];for(let j=0;j<N;j++){const x=dx?(dx>0?N-1-j:j):i,y=dy?(dy>0?N-1-j:j):i;line.push(grid[y*N+x])}
    const s=slide(line);for(let j=0;j<N;j++){const x=dx?(dx>0?N-1-j:j):i,y=dy?(dy>0?N-1-j:j):i;if(grid[y*N+x]!==s[j])moved=true;ng[y*N+x]=s[j]}}
   if(moved){grid=ng;add();beep(440,.05,'sine',.03,660);if(!grid.includes(0)&&!canMove())api.over('BOARD FULL','No moves left','Score '+api.getScore())}}
  function canMove(){for(let i=0;i<16;i++){if(!grid[i])return true;const x=i%4,y=i/4|0;if(x<3&&grid[i]===grid[i+1])return true;if(y<3&&grid[i]===grid[i+4])return true}return false}
  let sx,sy;this.pointer=(x,y,type)=>{if(type==='down'){sx=x;sy=y}if(type==='up'){const dx=x-sx,dy=y-sy;if(Math.hypot(dx,dy)<30)return;if(Math.abs(dx)>Math.abs(dy))move(Math.sign(dx),0);else move(0,Math.sign(dy))}};
  this.key=(c,d)=>{if(!d)return;if(c==='ArrowLeft'||c==='KeyA')move(-1,0);else if(c==='ArrowRight'||c==='KeyD')move(1,0);else if(c==='ArrowUp'||c==='KeyW')move(0,-1);else if(c==='ArrowDown'||c==='KeyS')move(0,1)};
  this.update=dt=>{};
  this.render=g=>{g.fillStyle='#141c30';rnd(OX-10,OY-10,N*S+20,N*S+20,12);g.fill();
   const col=v=>v>=1024?'#edc22e':v>=128?'#f2b179':v>=16?'#f59563':v>=4?'#ede0c8':'#cdc1b4';
   for(let i=0;i<16;i++){const x=OX+(i%4)*S,y=OY+((i/4|0))*S,v=grid[i];g.fillStyle=v?col(v):'#1c2642';rnd(x+6,y+6,S-12,S-12,8);g.fill();
    if(v){g.fillStyle=v<=4?'#3a2e22':'#fff';g.font='900 '+(v>=1000?30:38)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x+S/2,y+S/2)}}
   if(won){g.fillStyle='#39e6c3';g.font='800 20px system-ui';g.textAlign='center';g.fillText('2048! keep going',W/2,OY-24);g.textAlign='left'}};
 }});

/* ---- 8. STACKER ---- */
reg({id:'stack',name:'Stacker',genre:'Timing',emoji:'📦',tag:'arcade',bg:'#0a1020',
 desc:'Drop each slab dead-centre to build the tallest tower in town.',hint:'Click, tap or Space to drop the moving block. Overhang gets trimmed.',
 thumb(g){g.fillStyle='#0a1020';g.fillRect(0,0,900,560);const cs=['#39e6c3','#4da6ff','#7b5cff','#ff4d6d','#ffb24d'];for(let i=0;i<6;i++){g.fillStyle=cs[i%5];const w=260-i*18;g.fillRect(450-w/2+(i%2?20:-20),460-i*58,w,50)}},
 make(api){let stack,cur,dir,spd,h,over;
  function reset(){stack=[{x:W/2-130,w:260}];cur={x:0,w:260,dir:1};spd=260;h=0;over=false;api.setScore(0)}
  this.start=reset;
  const BH=42;
  function drop(){const top=stack[stack.length-1];const nx=cur.x,ov=Math.max(top.x,nx),ov2=Math.min(top.x+top.w,nx+cur.w),w=ov2-ov;
   if(w<=0){over=true;noise(.3,.14,500,70);api.over('TOPPLED','Height '+stack.length,'Score '+api.getScore());return}
   stack.push({x:ov,w});api.add(1);h++;spd=Math.min(560,spd+16);beep(500+h*14,.07,'square',.04,760);
   cur={x:(h%2?W-ov-w:ov)*0,w,dir:h%2?-1:1};cur.x=cur.dir>0?0:W-w}
  this.key=(c,d)=>{if(d&&c==='Space')drop()};this.pointer=(x,y,type)=>{if(type==='down')drop()};
  this.update=dt=>{if(over)return;cur.x+=cur.dir*spd*dt;if(cur.x<0){cur.x=0;cur.dir=1}if(cur.x+cur.w>W){cur.x=W-cur.w;cur.dir=-1}};
  this.render=g=>{const cs=['#39e6c3','#4da6ff','#7b5cff','#ff4d6d','#ffb24d','#ffe14d'];const baseY=H-40,view=Math.max(0,stack.length-9);
   stack.forEach((s,i)=>{if(i<view)return;const y=baseY-(i-view)*BH;g.fillStyle=cs[i%6];rnd(s.x,y,s.w,BH-3,5);g.fill()});
   const cy=baseY-(stack.length-view)*BH;g.fillStyle=cs[stack.length%6];rnd(cur.x,cy,cur.w,BH-3,5);g.fill();
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='center';g.fillText('Height '+stack.length,W/2,40);g.textAlign='left'};
 }});

/* ---- 9. MEMORY FLIP ---- */
reg({id:'memory',name:'Memory Flip',genre:'Cards',emoji:'🃏',tag:'puzzle',bg:'#0c1120',
 desc:'Flip cards two at a time and clear the board. Fewer moves, higher score.',hint:'Click two cards to find matching pairs. Match all to win.',
 thumb(g){g.fillStyle='#0c1120';g.fillRect(0,0,900,560);const s=130,ox=(900-5*s)/2,oy=(560-3*s)/2;for(let i=0;i<15;i++){const x=ox+(i%5)*s,y=oy+((i/5|0))*s;g.fillStyle=i%3===0?'#39e6c3':i%4===0?'#7b5cff':'#182236';rnd(x+8,y+8,s-16,s-16,10);g.fill()}},
 make(api){const sym=['🔥','⚡','🌟','🍀','💎','🎲','🚀','🎯'];let cards,first,busy,moves,matched,cols,rows,S,OX,OY;
  function reset(){const pairs=8;const d=[];for(let i=0;i<pairs;i++){d.push(i,i)}for(let i=d.length-1;i>0;i--){const j=ri(0,i);[d[i],d[j]]=[d[j],d[i]]}
   cols=4;rows=4;S=112;OX=(W-cols*S)/2;OY=(H-rows*S)/2;cards=d.map(v=>({v,up:false,done:false}));first=null;busy=0;moves=0;matched=0;api.setScore(0)}
  this.start=reset;
  this.update=dt=>{if(busy>0){busy-=dt;if(busy<=0){const[a,b]=flipped;if(cards[a].v===cards[b].v){cards[a].done=cards[b].done=true;matched++;beep(900,.1,'sine',.05,1300);if(matched===8){const sc=Math.max(50,1000-moves*40);api.setScore(sc);api.over('CLEARED!','Solved in '+moves+' moves','Score '+sc)}}else{cards[a].up=cards[b].up=false;beep(200,.1,'square',.04,120)}first=null;flipped=null}}};
  let flipped=null;
  this.pointer=(x,y,type)=>{if(type!=='down'||busy>0)return;const cx=Math.floor((x-OX)/S),cy=Math.floor((y-OY)/S);if(cx<0||cy<0||cx>=cols||cy>=rows)return;const i=cy*cols+cx;if(cards[i].up||cards[i].done)return;
   cards[i].up=true;beep(600,.05,'sine',.03,800);if(first===null){first=i}else{flipped=[first,i];moves++;busy=.6;api.setScore(Math.max(50,1000-moves*40))}};
  this.render=g=>{for(let i=0;i<cards.length;i++){const c=cards[i],x=OX+(i%cols)*S,y=OY+((i/cols|0))*S;if(c.done){g.globalAlpha=.3}
    g.fillStyle=c.up||c.done?'#1f2b48':'#182236';rnd(x+8,y+8,S-16,S-16,12);g.fill();g.strokeStyle=c.up?'#39e6c3':'#ffffff10';g.lineWidth=2;g.stroke();
    if(c.up||c.done){g.font='52px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(sym[c.v],x+S/2,y+S/2+4)}else{g.fillStyle='#2a3a5e';g.font='900 40px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('?',x+S/2,y+S/2+2)}g.globalAlpha=1}
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='center';g.fillText('Moves '+moves+'   Pairs '+matched+'/8',W/2,OY-18);g.textAlign='left'};
 }});

/* ---- 10. PONG ARENA ---- */
reg({id:'pong',name:'Pong Arena',genre:'Classic',emoji:'🏓',tag:'arcade',bg:'#07110e',
 desc:'You versus a sharp CPU. First to 7 takes the arena. Choose Easy, Medium or Hard.',hint:'Press 1 Easy · 2 Medium · 3 Hard, then Space to start. Move the mouse or ↑ ↓ to control your paddle.',
 thumb(g){g.fillStyle='#07110e';g.fillRect(0,0,900,560);g.strokeStyle='#ffffff30';g.lineWidth=4;g.setLineDash([16,16]);g.beginPath();g.moveTo(450,0);g.lineTo(450,560);g.stroke();g.setLineDash([]);g.fillStyle='#39e6c3';g.fillRect(40,220,16,120);g.fillStyle='#ff4d6d';g.fillRect(844,180,16,120);g.fillStyle='#fff';g.beginPath();g.arc(450,280,12,0,TAU);g.fill()},
 make(api){
  // difficulty: how fast the CPU paddle moves, how far off its aim can be, and how fast the ball starts
  const LEVELS={1:{name:'Easy',aiSpeed:200,aiErr:80,serve:260,speedUp:1.03},2:{name:'Medium',aiSpeed:300,aiErr:30,serve:340,speedUp:1.05},3:{name:'Hard',aiSpeed:440,aiErr:0,serve:380,speedUp:1.08}};
  const MAX_BALL=820;
  let level=2,py,ay,ball,ps,as,serve,aiAim;
  function newAim(){aiAim=(R()*2-1)*LEVELS[level].aiErr}
  function srv(dir){const s=LEVELS[level].serve;ball={x:W/2,y:H/2,vx:dir*s,vy:rr(-160,160)*(s/340)};serve=.6;newAim()}
  function reset(){py=H/2;ay=H/2;ps=0;as=0;srv(R()<.5?1:-1);api.setScore(0)}
  this.start=reset;
  // Difficulty can be changed only while the start/game-over screen is showing
  this.key=(c,d)=>{
    if(!d)return;
    const n={Digit1:1,Digit2:2,Digit3:3}[c];
    if(n&&$('ovl').style.display==='flex'){level=n;$('ovlHint').textContent='Difficulty: '+LEVELS[n].name+'. Press Space to start.';beep(600,.05,'sine',.04)}
  };
  this.pointer=(x,y)=>{py=clamp(y,60,H-60)};
  this.update=dt=>{
    const L=LEVELS[level];
    if(keys.ArrowUp||keys.KeyW)py=clamp(py-460*dt,60,H-60);
    if(keys.ArrowDown||keys.KeyS)py=clamp(py+460*dt,60,H-60);
    // CPU paddle chases the ball at its level's speed, with some aiming error on Easy
    ay+=clamp(ball.y+aiAim-ay,-L.aiSpeed*dt,L.aiSpeed*dt);ay=clamp(ay,60,H-60);
    if(serve>0){serve-=dt;return}
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    if(ball.y<10){ball.y=10;ball.vy*=-1;beep(500,.04)}if(ball.y>H-10){ball.y=H-10;ball.vy*=-1;beep(500,.04)}
    if(ball.x<64&&ball.x>44&&Math.abs(ball.y-py)<64){ball.x=64;ball.vx=Math.min(MAX_BALL,Math.abs(ball.vx)*L.speedUp);ball.vy+=(ball.y-py)*3;beep(700,.05,'square',.05,1000)}
    if(ball.x>W-64&&ball.x<W-44&&Math.abs(ball.y-ay)<64){ball.x=W-64;ball.vx=-Math.min(MAX_BALL,Math.abs(ball.vx)*L.speedUp);ball.vy+=(ball.y-ay)*3;newAim();beep(700,.05,'square',.05,1000)}
    if(ball.x<0){as++;beep(200,.2,'sawtooth',.05,80);chk(-1)}if(ball.x>W){ps++;api.setScore(ps*100);beep(900,.15,'sine',.05,1300);chk(1)}
  };
  function chk(dir){if(ps>=7||as>=7){api.setScore(ps*100+(ps>as?500:0));api.over(ps>as?'YOU WIN! 🏆':'CPU WINS',ps+' – '+as,'Score '+api.getScore()+' · '+LEVELS[level].name)}else srv(dir)}
  this.render=g=>{g.strokeStyle='#ffffff20';g.lineWidth=4;g.setLineDash([16,18]);g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.stroke();g.setLineDash([]);
   g.fillStyle='#39e6c3';rnd(44,py-60,16,120,8);g.fill();g.fillStyle='#ff4d6d';rnd(W-60,ay-60,16,120,8);g.fill();
   g.save();g.shadowColor='#fff';g.shadowBlur=14;g.fillStyle='#fff';g.beginPath();g.arc(ball.x,ball.y,11,0,TAU);g.fill();g.restore();
   g.fillStyle='#ffffff30';g.font='900 70px system-ui';g.textAlign='center';g.fillText(ps,W/2-80,80);g.fillText(as,W/2+80,80);
   g.fillStyle='#8da0c0';g.font='700 14px system-ui';g.fillText(LEVELS[level].name,W/2,H-16);g.textAlign='left'};
 }});

/* ---- 11. BLOCK DROP (tetromino) ---- */
reg({id:'tetra',name:'Block Drop',genre:'Puzzle',emoji:'🟦',tag:'puzzle',bg:'#0a0e1c',
 desc:'The timeless falling-blocks puzzle. Clear lines, survive the speed-up.',hint:'← → move, ↑/W rotate, ↓ soft drop, Space hard drop.',
 thumb(g){g.fillStyle='#0a0e1c';g.fillRect(0,0,900,560);const s=40,ox=330,oy=40;g.strokeStyle='#ffffff10';for(let y=0;y<12;y++)for(let x=0;x<6;x++){g.strokeRect(ox+x*s,oy+y*s,s,s)}const cs=['#39e6c3','#ff4d6d','#ffb24d','#7b5cff'];const bl=[[2,9],[3,9],[2,10],[3,10],[0,11],[1,11],[2,11],[4,8],[4,9],[5,9]];bl.forEach((b,i)=>{g.fillStyle=cs[i%4];g.fillRect(ox+b[0]*s+2,oy+b[1]*s+2,s-4,s-4)})},
 make(api){const CW=10,CH=18,S=28,OX=(W-CW*S)/2,OY=(H-CH*S)/2;
  const P=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
  const CO=['#39e6c3','#ffe14d','#b06dff','#4da6ff','#ffb24d','#4dd97a','#ff4d6d'];
  let grid,piece,fall,drop,lines,level,over;
  function spawn(){const t=ri(0,6);piece={m:P[t].map(r=>r.slice()),c:t,x:3,y:0};if(hit(piece.x,piece.y,piece.m)){over=true;api.over('STACK OUT','Lines '+lines,'Score '+api.getScore())}}
  function reset(){grid=Array.from({length:CH},()=>Array(CW).fill(-1));lines=0;level=1;fall=0;drop=.6;over=false;spawn();api.setScore(0)}
  this.start=reset;
  function hit(x,y,m){for(let r=0;r<m.length;r++)for(let c=0;c<m[r].length;c++)if(m[r][c]){const gx=x+c,gy=y+r;if(gx<0||gx>=CW||gy>=CH||(gy>=0&&grid[gy][gx]>=0))return true}return false}
  function merge(){for(let r=0;r<piece.m.length;r++)for(let c=0;c<piece.m[r].length;c++)if(piece.m[r][c]&&piece.y+r>=0)grid[piece.y+r][piece.x+c]=piece.c;
   let cl=0;for(let y=CH-1;y>=0;y--)if(grid[y].every(v=>v>=0)){grid.splice(y,1);grid.unshift(Array(CW).fill(-1));cl++;y++}
   if(cl){lines+=cl;api.add([0,100,300,500,800][cl]);level=1+Math.floor(lines/10);drop=Math.max(.08,.6-level*.05);beep(600+cl*120,.12,'square',.05,900)}
   spawn()}
  function rot(){const m=piece.m,n=m[0].map((_,i)=>m.map(r=>r[i]).reverse());if(!hit(piece.x,piece.y,n))piece.m=n;else if(!hit(piece.x-1,piece.y,n)){piece.x--;piece.m=n}else if(!hit(piece.x+1,piece.y,n)){piece.x++;piece.m=n}}
  this.key=(c,d)=>{if(!d||over)return;if(c==='ArrowLeft'||c==='KeyA'){if(!hit(piece.x-1,piece.y,piece.m))piece.x--}
   else if(c==='ArrowRight'||c==='KeyD'){if(!hit(piece.x+1,piece.y,piece.m))piece.x++}
   else if(c==='ArrowUp'||c==='KeyW'){rot();beep(400,.04)}
   else if(c==='ArrowDown'||c==='KeyS'){if(!hit(piece.x,piece.y+1,piece.m)){piece.y++;api.add(1)}}
   else if(c==='Space'){while(!hit(piece.x,piece.y+1,piece.m)){piece.y++;api.add(2)}merge()}};
  this.update=dt=>{if(over)return;fall+=dt;const iv=(keys.ArrowDown||keys.KeyS)?drop*.1:drop;if(fall>=iv){fall=0;if(!hit(piece.x,piece.y+1,piece.m))piece.y++;else merge()}};
  this.render=g=>{g.fillStyle='#0c1424';rnd(OX-6,OY-6,CW*S+12,CH*S+12,8);g.fill();
   for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){g.fillStyle=grid[y][x]>=0?CO[grid[y][x]]:'#111a2e';g.fillRect(OX+x*S+1,OY+y*S+1,S-2,S-2)}
   if(piece)for(let r=0;r<piece.m.length;r++)for(let c=0;c<piece.m[r].length;c++)if(piece.m[r][c]){g.fillStyle=CO[piece.c];g.fillRect(OX+(piece.x+c)*S+1,OY+(piece.y+r)*S+1,S-2,S-2)}
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='left';g.fillText('Lines '+lines,OX-6,OY-16);g.textAlign='right';g.fillText('Level '+level,OX+CW*S+6,OY-16);g.textAlign='left'};
 }});

/* ---- 12. DINO DASH runner ---- */
reg({id:'runner',name:'Dino Dash',genre:'Runner',emoji:'🦖',tag:'arcade',bg:'#0c1322',
 desc:'Sprint, jump the cacti, duck the drones. The night never ends.',hint:'Space / ↑ / click to jump, ↓ to duck. Outrun as long as you can.',
 thumb(g){g.fillStyle='#0c1322';g.fillRect(0,0,900,560);g.fillStyle='#1a2742';g.fillRect(0,440,900,120);g.fillStyle='#39e6c3';g.fillRect(140,360,60,80);g.fillStyle='#2bbf6a';for(const x of[520,640,760]){g.fillRect(x,390,24,50);g.fillRect(x-12,405,12,24);g.fillRect(x+24,405,12,24)}},
 make(api){let x,y,vy,duck,obs,spd,t,ground,dead;
  ground=H-120;
  function reset(){y=ground;vy=0;duck=false;obs=[];spd=360;t=0;dead=false;api.setScore(0)}
  this.start=reset;
  function jump(){if(y>=ground-1){vy=-680;beep(600,.08,'square',.04,900)}}
  this.key=(c,d)=>{if(c==='Space'||c==='ArrowUp'||c==='KeyW'){if(d)jump()}if(c==='ArrowDown'||c==='KeyS')duck=d};
  this.pointer=(x2,y2,type)=>{if(type==='down')jump()};
  this.update=dt=>{if(dead)return;t+=dt;spd=360+Math.min(360,t*14);api.setScore(t*10);
   vy+=2000*dt;y=Math.min(ground,y+vy*dt);
   if(!obs.length||obs[obs.length-1].x<W-rr(260,460))obs.push(R()<.35?{x:W+20,y:ground-120,w:46,h:30,air:true}:{x:W+20,y:ground-rr(40,64),w:rr(20,38),h:rr(40,64),air:false});
   for(const o of obs)o.x-=spd*dt;obs=obs.filter(o=>o.x>-60);
   const ph=duck&&y>=ground-1?22:46,pw=34,pyy=y-ph;
   for(const o of obs){if(60+pw>o.x&&60<o.x+o.w&&pyy+ph>o.y&&pyy<o.y+o.h){dead=true;noise(.3,.16,500,70);api.over('WIPEOUT','Distance '+Math.floor(t*10),'Score '+api.getScore());return}}};
  this.render=g=>{g.fillStyle='#16203a';g.fillRect(0,ground+14,W,H-ground);g.strokeStyle='#2a3a5e';g.lineWidth=3;const off=(performance.now()/5)%60;g.beginPath();for(let xx=-off;xx<W;xx+=60){g.moveTo(xx,ground+40);g.lineTo(xx+30,ground+40)}g.stroke();
   for(const o of obs){g.fillStyle=o.air?'#ff6ea0':'#2bbf6a';g.fillRect(o.x,o.y,o.w,o.h);if(o.air){g.fillStyle='#ffd23a';g.fillRect(o.x+8,o.y+10,8,8)}}
   const ph=duck&&y>=ground-1?22:46;g.fillStyle='#39e6c3';g.fillRect(60,y-ph,34,ph);g.fillStyle='#063';g.fillRect(84,y-ph+6,8,8);g.fillStyle='#39e6c3';g.fillRect(90,y-ph+ (duck?2:8),14,10);
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='right';g.fillText('m '+Math.floor(t*10),W-20,34);g.textAlign='left'};
 }});

/* ---- 13. MOLE MASH whack ---- */
reg({id:'whack',name:'Mole Mash',genre:'Reflex',emoji:'🔨',tag:'arcade',bg:'#0d1322',
 desc:'Bonk the glowing critters, dodge the bombs, beat the 30-second clock.',hint:'Click or tap the critters as they pop up. Avoid the red bombs!',
 thumb(g){g.fillStyle='#0d1322';g.fillRect(0,0,900,560);for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=150+c*170,y=130+r*140;g.fillStyle='#161f36';g.beginPath();g.ellipse(x,y+30,70,26,0,0,TAU);g.fill();if((r+c)%3===0){g.fillStyle='#39e6c3';g.beginPath();g.arc(x,y,42,Math.PI,0);g.fill()}}},
 make(api){const cols=4,rows=3;let holes,time,spawnT,hits;
  function reset(){holes=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)holes.push({x:150+c*(600/3),y:140+r*140,up:0,t:0,bomb:false,hit:false});time=30;spawnT=0;hits=0;api.setScore(0)}
  this.start=reset;
  this.update=dt=>{time-=dt;if(time<=0){api.over("TIME!",'Bonked '+hits,'Score '+api.getScore());return}
   spawnT-=dt;if(spawnT<=0){spawnT=rr(.35,.8)-Math.min(.4,(30-time)*.012);const free=holes.filter(h=>h.up<=0);if(free.length){const h=free[ri(0,free.length-1)];h.up=.01;h.t=rr(.7,1.3);h.bomb=R()<.2;h.hit=false}}
   for(const h of holes)if(h.up>0){h.up+=dt;if(h.up>h.t)h.up=0}};
  this.pointer=(x,y,type)=>{if(type!=='down')return;for(const h of holes){if(h.up>0&&!h.hit&&Math.hypot(x-h.x,y-(h.y-10))<46){h.hit=true;h.up=0;if(h.bomb){api.add(-30);time=Math.max(0,time-3);noise(.3,.16,500,70)}else{hits++;api.add(25);beep(800,.08,'square',.05,1200)}return}}};
  this.render=g=>{for(const h of holes){g.fillStyle='#101831';g.beginPath();g.ellipse(h.x,h.y+34,66,24,0,0,TAU);g.fill();
    if(h.up>0){const pop=clamp(h.up/.12,0,1),yy=h.y+30-pop*56;g.save();g.beginPath();g.ellipse(h.x,h.y+30,60,22,0,0,TAU);g.clip();
     g.fillStyle=h.bomb?'#ff3b5c':'#39e6c3';g.beginPath();g.arc(h.x,yy,40,0,TAU);g.fill();g.fillStyle='#071018';g.beginPath();g.arc(h.x-13,yy-4,6,0,TAU);g.arc(h.x+13,yy-4,6,0,TAU);g.fill();
     if(h.bomb){g.fillStyle='#ffd23a';g.font='900 26px system-ui';g.textAlign='center';g.fillText('✦',h.x,yy+8)}g.restore()}}
   g.fillStyle='#8da0c0';g.font='800 18px system-ui';g.textAlign='center';g.fillStyle=time<6?'#ff4d6d':'#fff';g.fillText('⏱ '+Math.ceil(time)+'s',W/2,34);g.textAlign='left'};
 }});

/* ---- 14. ROCK BLASTER asteroids ---- */
reg({id:'asteroid',name:'Rock Blaster',genre:'Shooter',emoji:'☄️',tag:'shooter',bg:'#04060e',
 desc:'Spin, thrust and shoot through a storm of splitting asteroids.',hint:'← → rotate, ↑/W thrust, Space or click to fire. Wrap around the edges.',
 thumb(g){g.fillStyle='#04060e';g.fillRect(0,0,900,560);for(let i=0;i<60;i++){g.fillStyle='#fff'+(i%3?'6':'3');g.fillRect(R()*900,R()*560,2,2)}g.strokeStyle='#9fb0cc';g.lineWidth=3;for(const[x,y,r]of[[250,180,60],[640,360,80],[500,120,40]]){g.beginPath();for(let a=0;a<8;a++){const an=a/8*TAU,rr2=r*(.7+(a%2?.3:0));g.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2)}g.closePath();g.stroke()}g.fillStyle='#39e6c3';g.save();g.translate(450,420);g.beginPath();g.moveTo(18,0);g.lineTo(-12,-12);g.lineTo(-6,0);g.lineTo(-12,12);g.closePath();g.fill();g.restore()},
 make(api){let sh,bul,rocks,wave,inv;
  function mkrock(x,y,r){const pts=[];const n=ri(7,10);for(let i=0;i<n;i++)pts.push(.7+R()*.5);return{x,y,r,vx:rr(-60,60),vy:rr(-60,60),a:R()*TAU,va:rr(-1,1),pts}}
  function spawnWave(){rocks=[];for(let i=0;i<2+wave;i++){let x,y;do{x=rr(0,W);y=rr(0,H)}while(dist(x-sh.x,y-sh.y)<160);rocks.push(mkrock(x,y,rr(38,54)))}}
  function reset(){sh={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,lives:3};bul=[];wave=1;inv=1.5;spawnWave();api.setScore(0)}
  this.start=reset;
  function fire(){if(bul.length>6)return;bul.push({x:sh.x+Math.cos(sh.a)*18,y:sh.y+Math.sin(sh.a)*18,vx:Math.cos(sh.a)*520+sh.vx,vy:Math.sin(sh.a)*520+sh.vy,l:1.1});beep(880,.06,'square',.04,500)}
  this.key=(c,d)=>{if(d&&c==='Space')fire()};this.pointer=(x,y,type)=>{if(type==='down')fire()};
  this.update=dt=>{inv-=dt;if(keys.ArrowLeft||keys.KeyA)sh.a-=4*dt;if(keys.ArrowRight||keys.KeyD)sh.a+=4*dt;
   if(keys.ArrowUp||keys.KeyW){sh.vx+=Math.cos(sh.a)*320*dt;sh.vy+=Math.sin(sh.a)*320*dt;if(R()<.5)beep(120,.03,'sawtooth',.02)}
   sh.vx*=.99;sh.vy*=.99;sh.x=(sh.x+sh.vx*dt+W)%W;sh.y=(sh.y+sh.vy*dt+H)%H;
   for(const b of bul){b.x=(b.x+b.vx*dt+W)%W;b.y=(b.y+b.vy*dt+H)%H;b.l-=dt}bul=bul.filter(b=>b.l>0);
   for(const r of rocks){r.x=(r.x+r.vx*dt+W)%W;r.y=(r.y+r.vy*dt+H)%H;r.a+=r.va*dt}
   for(const b of bul)for(const r of rocks){if(!r.dead&&dist(b.x-r.x,b.y-r.y)<r.r){r.dead=true;b.l=0;api.add(Math.round(60-r.r));noise(.12,.1,1200,300);beep(200,.1,'square',.04,100);
    if(r.r>26){rocks.push(mkrock(r.x,r.y,r.r*.6),mkrock(r.x,r.y,r.r*.6))}}}
   rocks=rocks.filter(r=>!r.dead);
   if(inv<0)for(const r of rocks)if(dist(sh.x-r.x,sh.y-r.y)<r.r+10){sh.lives--;inv=1.8;sh.x=W/2;sh.y=H/2;sh.vx=sh.vy=0;noise(.3,.16,500,70);if(sh.lives<=0){api.over('SHIP LOST','Wave '+wave,'Score '+api.getScore());return}break}
   if(!rocks.length){wave++;api.add(100);inv=1.2;spawnWave()}};
  this.render=g=>{g.fillStyle='#fff';for(let i=0;i<40;i++){}
   g.strokeStyle='#9fb0cc';g.lineWidth=2.5;for(const r of rocks){g.save();g.translate(r.x,r.y);g.rotate(r.a);g.beginPath();r.pts.forEach((p,i)=>{const an=i/r.pts.length*TAU;g[i?'lineTo':'moveTo'](Math.cos(an)*r.r*p,Math.sin(an)*r.r*p)});g.closePath();g.stroke();g.restore()}
   g.fillStyle='#fff';for(const b of bul){g.beginPath();g.arc(b.x,b.y,3,0,TAU);g.fill()}
   if(inv<0||Math.sin(performance.now()/40)>0){g.save();g.translate(sh.x,sh.y);g.rotate(sh.a);g.strokeStyle='#39e6c3';g.lineWidth=2.5;g.beginPath();g.moveTo(18,0);g.lineTo(-12,-12);g.lineTo(-6,0);g.lineTo(-12,12);g.closePath();g.stroke();g.restore()}
   g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.textAlign='left';g.fillText('Ships '+'▲'.repeat(Math.max(0,sh.lives)),20,28);g.textAlign='right';g.fillText('Wave '+wave,W-20,28);g.textAlign='left'};
 }});

/* ---- 15. DEAD WAVE (the 3D FPS, loaded in its own page) ---- */
reg({id:'deadwave',name:'Dead Wave',genre:'3D Zombie FPS',emoji:'🧟',tag:'shooter',bg:'#05070a',iframe:'deadwave.html',badge:'3D',
 desc:'Our flagship: a first-person zombie survival shooter with real guns, a sword and a knife.',
 thumb(g){g.fillStyle='#05070a';g.fillRect(0,0,900,560);g.fillStyle='#13351f';g.fillRect(0,330,900,230);for(let i=0;i<70;i++){g.fillStyle='#fff'+(i%3?'5':'2');g.fillRect(R()*900,R()*300,2,2)}
  for(const x of[250,470,690]){g.fillStyle='#3a7a3f';g.fillRect(x-22,250,44,90);g.fillStyle='#2c5e31';g.fillRect(x-30,280,18,50);g.fillRect(x+12,280,18,50);g.fillStyle='#ff2200';g.fillRect(x-10,268,8,6);g.fillRect(x+4,268,8,6)}
  g.fillStyle='#15171c';g.save();g.translate(640,470);g.rotate(-.2);g.fillRect(0,0,150,40);g.fillRect(120,-10,40,50);g.restore();g.fillStyle='#39e6c3';g.font='900 26px system-ui';g.textAlign='left';g.fillText('DEAD WAVE',40,70)}});

/* ---- 16. PREMIUM: Zombie Defense (tower defense with co-op, loaded in its own page) ---- */
reg({id:'td',name:'Zombie Defense',genre:'Tower Defense',emoji:'🧟',tag:'strategy',bg:'#07110d',iframe:'td.html',badge:'PRO',
 desc:'24 towers, 15 maps, bosses, evolutions and a 2-player co-op mode. Build your defense and hold the line.',
 thumb(g){g.fillStyle='#07110d';g.fillRect(0,0,900,560);g.fillStyle='#58a63b';g.fillRect(0,0,900,560);const path=[[0,320],[135,320],[210,190],[370,180],[455,315],[570,430],[900,430]];g.strokeStyle='#c49b63';g.lineWidth=52;g.lineJoin='round';g.beginPath();path.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.stroke();g.fillStyle='#2d8a46';for(const t of[[300,420],[520,220],[700,350]]){g.beginPath();g.arc(t[0],t[1],30,0,TAU);g.fill()}g.fillStyle='#b6ff56';g.font='900 28px system-ui';g.textAlign='left';g.fillText('ZOMBIE DEFENSE',40,60)}});

/* ---- 16b. PREMIUM: Adventure Quest (jobs, dungeons, prestige, loaded in its own page) ---- */
reg({id:'adventure',name:'Adventure Quest',genre:'Idle RPG',emoji:'⚔️',tag:'strategy',bg:'#121a2e',iframe:'adventure.html',badge:'PRO',
 desc:'Pick a job, earn money, raid dungeons, beat bosses and prestige for permanent bonuses.',
 thumb(g){g.fillStyle='#121a2e';g.fillRect(0,0,900,560);g.fillStyle='#39e6c3';g.font='900 44px system-ui';g.textAlign='center';g.fillText('⚔️  ADVENTURE QUEST',450,250);g.fillStyle='#8da0c0';g.font='600 22px system-ui';g.fillText('jobs · dungeons · bosses · prestige',450,300)}});

/* ---- 17. RACING: Night Circuit ---- */
reg({id:'racing',name:'Night Circuit',genre:'Racing',emoji:'🏎️',tag:'racing',bg:'#0a0e16',
 desc:'A floodlit oval time-attack. Bank the corners and bang out as many laps as you can in 60s.',hint:'↑ accelerate, ↓ brake/reverse, ← → steer. Stay on the tarmac — grass is slow!',
 thumb(g){g.fillStyle='#0a0e16';g.fillRect(0,0,900,560);g.fillStyle='#16221a';g.beginPath();g.ellipse(450,280,380,220,0,0,TAU);g.fill();g.fillStyle='#262b33';g.beginPath();g.ellipse(450,280,380,220,0,0,TAU);g.ellipse(450,280,200,95,0,0,TAU);g.fill('evenodd');g.strokeStyle='#39e6c3';g.setLineDash([20,20]);g.lineWidth=3;g.beginPath();g.ellipse(450,280,290,157,0,0,TAU);g.stroke();g.setLineDash([]);g.fillStyle='#ff4d6d';g.save();g.translate(450,437);g.fillRect(-14,-9,28,18);g.restore()},
 make(api){const cx=W/2,cy=H/2,ORX=380,ORY=220,IRX=200,IRY=95;
  let car,t,laps,nextCp,best,lapStart;const cps=[[cx+290,cy],[cx,cy+157],[cx-290,cy],[cx,cy-157]];
  function onTrack(x,y){const o=((x-cx)/ORX)**2+((y-cy)/ORY)**2,ii=((x-cx)/IRX)**2+((y-cy)/IRY)**2;return o<=1&&ii>=1}
  function reset(){car={x:cx,y:cy+(ORY+IRY)/2,a:0,sp:0};t=60;laps=0;nextCp=0;best=0;lapStart=0;api.setScore(0)}
  this.start=reset;
  this.update=dt=>{t-=dt;if(t<=0){api.over("CHEQUERED FLAG",'Laps '+laps,'Score '+api.getScore());return}
   const acc=(keys.ArrowUp||keys.KeyW)?240:0,brake=(keys.ArrowDown||keys.KeyS)?-180:0;car.sp+=(acc+brake)*dt;
   const grip=onTrack(car.x,car.y)?1:.35;car.sp*=Math.exp(-(grip>.5?1.1:5)*dt);car.sp=clamp(car.sp,-120,340*grip);
   const steer=((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0);car.a+=steer*2.4*dt*clamp(car.sp/120,-1,1);
   car.x+=Math.cos(car.a)*car.sp*dt;car.y+=Math.sin(car.a)*car.sp*dt;
   const cp=cps[nextCp];if(Math.hypot(car.x-cp[0],car.y-cp[1])<80){nextCp++;beep(700,.05,'sine',.04,1000);if(nextCp>=4){nextCp=0;laps++;api.setScore(laps*1000+Math.round(car.sp));const lt=60-t-lapStart;lapStart=60-t;if(!best||lt<best)best=lt;beep(1000,.15,'sine',.05,1500)}}};
  this.render=g=>{g.fillStyle='#10180f';g.fillRect(0,0,W,H);
   g.fillStyle='#262b33';g.beginPath();g.ellipse(cx,cy,ORX,ORY,0,0,TAU);g.ellipse(cx,cy,IRX,IRY,0,0,TAU);g.fill('evenodd');
   g.strokeStyle='#3a414c';g.lineWidth=4;g.beginPath();g.ellipse(cx,cy,ORX,ORY,0,0,TAU);g.stroke();g.beginPath();g.ellipse(cx,cy,IRX,IRY,0,0,TAU);g.stroke();
   g.strokeStyle='#ffffff30';g.setLineDash([18,22]);g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,(ORX+IRX)/2,(ORY+IRY)/2,0,0,TAU);g.stroke();g.setLineDash([]);
   g.save();g.translate(cx,cy+(ORY+IRY)/2);g.fillStyle='#fff';for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':'#222';g.fillRect(-30+i*10,-3,10,6)}g.restore();
   const cp=cps[nextCp];g.strokeStyle='#39e6c3';g.lineWidth=3;g.globalAlpha=.5+.3*Math.sin(performance.now()/150);g.beginPath();g.arc(cp[0],cp[1],30,0,TAU);g.stroke();g.globalAlpha=1;
   g.save();g.translate(car.x,car.y);g.rotate(car.a);g.fillStyle='#ff4d6d';rnd(-16,-10,32,20,4);g.fill();g.fillStyle='#0a0e16';g.fillRect(2,-7,8,14);g.fillStyle='#ffe14d';g.fillRect(14,-8,4,4);g.fillRect(14,4,4,4);g.restore();
   g.fillStyle='#0a0f1c';g.fillRect(0,0,W,34);g.fillStyle='#fff';g.font='800 16px system-ui';g.textAlign='left';g.fillText('Lap '+laps,16,24);g.fillStyle=t<10?'#ff4d6d':'#9fe6c0';g.fillText('⏱ '+Math.ceil(t)+'s',110,24);g.fillStyle='#ffd23a';g.fillText('Speed '+Math.abs(Math.round(car.sp)),210,24);if(best)g.fillText('Best lap '+best.toFixed(1)+'s',360,24);g.textAlign='left'};
 }});

/* ---- 18. FIGHTING (2P local): Duel ---- */
reg({id:'fight',name:'Duel',genre:'2-Player Fighting',emoji:'🥊',tag:'2player',bg:'#120a14',
 desc:'Two fighters, one keyboard. Punch, kick, block and jump — first to win 2 rounds takes it.',hint:'P1: A/D move, W jump, S block, F punch, G kick.  P2: ◄ ► move, ▲ jump, ▼ block, , punch, . kick.',
 thumb(g){g.fillStyle='#120a14';g.fillRect(0,0,900,560);g.fillStyle='#241528';g.fillRect(0,420,900,140);g.fillStyle='#39e6c3';g.fillRect(250,300,46,120);g.fillRect(238,290,70,24);g.fillStyle='#ff4d6d';g.fillRect(600,300,46,120);g.fillRect(590,290,70,24);g.fillStyle='#ffe14d';g.fillRect(296,330,60,14)},
 make(api){const FLOOR=430,GW=46,GH=120;
  let p1,p2,round,w1,w2,msg,msgT;
  function mk(x,face,col){return{x,y:FLOOR,vy:0,face,col,hp:100,atk:0,atkT:0,block:false,hitDone:false}}
  function newRound(){p1=mk(260,1,'#39e6c3');p2=mk(600,-1,'#ff4d6d');msg='ROUND '+round;msgT=1.2}
  function reset(){round=1;w1=w2=0;newRound();api.setScore(0)}
  this.start=reset;
  function attack(p,kick){if(p.atkT>0||p.y<FLOOR)return;p.atk=kick?2:1;p.atkT=kick?.34:.22;p.hitDone=false;beep(kick?300:500,.06,'square',.04,kick?160:260)}
  this.key=(c,d)=>{if(!d||!running)return;if(c==='KeyF')attack(p1,0);if(c==='KeyG')attack(p1,1);if(c==='KeyW'&&p1.y>=FLOOR)p1.vy=-560;
   if(c==='Comma')attack(p2,0);if(c==='Period')attack(p2,1);if(c==='ArrowUp'&&p2.y>=FLOOR)p2.vy=-560};
  function step(p,o,dt,L,Rk,blockK){p.block=keys[blockK]&&p.y>=FLOOR;const sp=p.block?0:200;
   if(keys[L])p.x-=sp*dt;if(keys[Rk])p.x+=sp*dt;p.x=clamp(p.x,30,W-30-GW);p.face=o.x>p.x?1:-1;
   p.vy+=1800*dt;p.y=Math.min(FLOOR,p.y+p.vy*dt);if(p.y>=FLOOR)p.vy=0;
   if(p.atkT>0){p.atkT-=dt;const prog=1-p.atkT/(p.atk===2?.34:.22);if(!p.hitDone&&prog>.35&&prog<.7){const reach=p.atk===2?78:58,hx=p.x+GW/2+p.face*(GW/2+reach/2);
     if(Math.abs(hx-(o.x+GW/2))<reach/2+GW/2&&Math.abs(p.y-o.y)<GH){p.hitDone=true;const dmg=(p.atk===2?14:9)*(o.block?.2:1);o.hp-=dmg;o.x+=p.face*(o.block?6:22);o.x=clamp(o.x,30,W-30-GW);
      beep(o.block?700:160,.1,o.block?'square':'sawtooth',.05,o.block?1000:80);if(!o.block)shakeF=.2}}}}
  let shakeF=0;
  this.update=dt=>{if(msgT>0){msgT-=dt;if(round>99)return}shakeF=Math.max(0,shakeF-dt*3);
   if(msgT<=0){step(p1,p2,dt,'KeyA','KeyD','KeyS');step(p2,p1,dt,'ArrowLeft','ArrowRight','ArrowDown')}
   if((p1.hp<=0||p2.hp<=0)&&msgT<=0){if(p1.hp<=0)w2++;else w1++;
    if(w1>=2||w2>=2){const win=w1>=2?'PLAYER 1':'PLAYER 2';api.setScore(w1>w2?100:50);api.over(win+' WINS! 🏆',w1+' – '+w2,'Rematch?')}
    else{round++;newRound()}}};
  this.render=g=>{const sx=shakeF?rr(-5,5):0;g.save();g.translate(sx,0);
   g.fillStyle='#1b1020';g.fillRect(0,0,W,H);g.fillStyle='#2a1830';g.fillRect(0,FLOOR+GH-10,W,H);
   g.strokeStyle='#3a2342';g.lineWidth=2;for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,FLOOR+GH-10);g.lineTo(x,H);g.stroke()}
   for(const p of[p1,p2]){g.fillStyle=p.col;rnd(p.x,p.y,GW,GH,6);g.fill();g.fillStyle='#0008';g.fillRect(p.x+(p.face>0?28:8),p.y+18,10,8);
    if(p.block){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(p.x+GW/2,p.y+GH/2,GW,-.9,.9*p.face>0?.9:.9);g.stroke();g.strokeRect(p.x-4,p.y-4,GW+8,GH+8)}
    if(p.atkT>0){const reach=p.atk===2?78:58,prog=1-p.atkT/(p.atk===2?.34:.22),ext=Math.sin(prog*Math.PI)*reach;g.fillStyle=p.atk===2?'#ffb24d':'#ffe14d';const ay=p.atk===2?p.y+GH-30:p.y+28;g.fillRect(p.face>0?p.x+GW:p.x-ext,ay,ext,14)}}
   g.restore();
   // health bars
   for(const[p,x,dir]of[[p1,30,1],[p2,W-30,-1]]){g.fillStyle='#300';g.fillRect(dir>0?x:x-360,20,360,22);g.fillStyle=p.col;const w=360*clamp(p.hp/100,0,1);g.fillRect(dir>0?x:x-w,20,w,22)}
   g.fillStyle='#fff';g.font='800 16px system-ui';g.textAlign='left';g.fillText('P1  ●'.repeat(1)+' '+w1,30,58);g.textAlign='right';g.fillText(w2+' P2',W-30,58);g.textAlign='center';
   if(msgT>0){g.fillStyle='#fff';g.font='900 44px system-ui';g.fillText(msg,W/2,H/2)}g.textAlign='left'};
 }});

/* ---- 19. TRON (2P local): Light Cycles ---- */
reg({id:'tron',name:'Light Cycles',genre:'2-Player',emoji:'🏍️',tag:'2player',bg:'#05080f',
 desc:'Two bikes leave walls of light. Box your rival in without crashing. First to 5 wins.',hint:'P1 steers with W A S D, P2 with the arrow keys. Don’t hit any trail or the wall!',
 thumb(g){g.fillStyle='#05080f';g.fillRect(0,0,900,560);g.strokeStyle='#39e6c3';g.lineWidth=5;g.beginPath();g.moveTo(120,420);g.lineTo(120,200);g.lineTo(400,200);g.lineTo(400,340);g.stroke();g.strokeStyle='#ff4d6d';g.beginPath();g.moveTo(780,140);g.lineTo(780,360);g.lineTo(520,360);g.lineTo(520,240);g.stroke();g.fillStyle='#39e6c3';g.fillRect(392,332,16,16);g.fillStyle='#ff4d6d';g.fillRect(512,232,16,16)},
 make(api){const GS=12,CW=Math.floor(W/GS),CH=Math.floor((H-40)/GS),OY=40;
  let grid,p1,p2,acc,speed,msg,msgT,w1,w2;
  function newRound(){grid=new Int8Array(CW*CH);p1={x:8,y:(CH/2|0),dx:1,dy:0,alive:true};p2={x:CW-9,y:(CH/2|0),dx:-1,dy:0,alive:true};acc=0;speed=16;msg='';msgT=.8}
  function reset(){w1=w2=0;newRound();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d)return;const t={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]}[c];if(t&&(t[0]!==-p1.dx||t[1]!==-p1.dy)){p1.dx=t[0];p1.dy=t[1]}
   const u={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[c];if(u&&(u[0]!==-p2.dx||u[1]!==-p2.dy)){p2.dx=u[0];p2.dy=u[1]}};
  function mv(p){const nx=p.x+p.dx,ny=p.y+p.dy;if(nx<0||ny<0||nx>=CW||ny>=CH||grid[ny*CW+nx]){p.alive=false;return}p.x=nx;p.y=ny;grid[ny*CW+nx]=p===p1?1:2}
  this.update=dt=>{if(msgT>0){msgT-=dt;return}acc+=dt;const iv=1/speed;if(acc<iv)return;acc-=iv;speed=Math.min(34,speed+.03);
   grid[p1.y*CW+p1.x]=1;grid[p2.y*CW+p2.x]=2;mv(p1);mv(p2);
   if(p1.x===p2.x&&p1.y===p2.y){p1.alive=p2.alive=false}
   if(!p1.alive||!p2.alive){let m;if(p1.alive&&!p2.alive){w1++;m='PLAYER 1 SCORES'}else if(p2.alive&&!p1.alive){w2++;m='PLAYER 2 SCORES'}else m='DRAW';
    beep(200,.2,'sawtooth',.06,80);api.setScore(Math.max(w1,w2)*100);
    if(w1>=5||w2>=5){api.over((w1>=5?'PLAYER 1':'PLAYER 2')+' WINS! 🏆',w1+' – '+w2,'Rematch?')}else{const keep=grid;newRound();msg=m+'   '+w1+' – '+w2;msgT=1.4}}};
  this.render=g=>{g.fillStyle='#0a0f1c';g.fillRect(0,0,W,36);g.fillStyle='#39e6c3';g.font='800 16px system-ui';g.textAlign='left';g.fillText('P1  '+w1,20,24);g.fillStyle='#ff4d6d';g.textAlign='right';g.fillText(w2+'  P2',W-20,24);g.textAlign='left';
   g.strokeStyle='#1a2740';g.lineWidth=2;g.strokeRect(1,OY+1,CW*GS-2,CH*GS-2);
   for(let i=0;i<grid.length;i++)if(grid[i]){g.fillStyle=grid[i]===1?'#1d7a6b':'#8a2436';g.fillRect((i%CW)*GS,OY+((i/CW|0))*GS,GS-1,GS-1)}
   for(const[p,c]of[[p1,'#39e6c3'],[p2,'#ff4d6d']])if(p.alive){g.save();g.shadowColor=c;g.shadowBlur=12;g.fillStyle=c;g.fillRect(p.x*GS-1,OY+p.y*GS-1,GS+1,GS+1);g.restore()}
   if(msgT>0&&msg){g.fillStyle='#fff';g.font='900 32px system-ui';g.textAlign='center';g.fillText(msg,W/2,H/2);g.textAlign='left'}};
 }});

/* ---- 20. CREATE: Pixel Paint ---- */
reg({id:'paint',name:'Pixel Paint',genre:'Creative',emoji:'🎨',tag:'create',bg:'#11141c',tool:true,
 desc:'A little paint studio — pick a colour, choose a brush and doodle away.',hint:'Click and drag on the canvas to paint. Pick colours and brush size from the bar. 🗑 clears.',
 thumb(g){g.fillStyle='#11141c';g.fillRect(0,0,900,560);const cs=['#ff4d6d','#ffb24d','#ffe14d','#39e6c3','#4da6ff','#b06dff'];cs.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(160+i*110,180,40,0,TAU);g.fill()});g.strokeStyle='#fff';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(200,400);g.bezierCurveTo(350,320,520,470,700,380);g.stroke()},
 make(api){const buf=document.createElement('canvas');buf.width=W;buf.height=H;const bg=buf.getContext('2d');
  const pal=['#ffffff','#111318','#ff4d6d','#ff8a3d','#ffe14d','#4dd97a','#39e6c3','#4da6ff','#b06dff','#ff6ea0','#a9754b','#8da0c0'];
  const sizes=[4,10,20,38];let color,size,down,lx,ly,BAR;BAR=56;
  function reset(){bg.clearRect(0,0,W,H);bg.fillStyle='#161a24';bg.fillRect(0,0,W,H);color='#39e6c3';size=10;down=false}
  this.start=reset;
  function paintAt(x,y){bg.strokeStyle=color;bg.fillStyle=color;bg.lineWidth=size;bg.lineCap='round';bg.lineJoin='round';if(lx!=null){bg.beginPath();bg.moveTo(lx,ly);bg.lineTo(x,y);bg.stroke()}bg.beginPath();bg.arc(x,y,size/2,0,TAU);bg.fill();lx=x;ly=y}
  this.pointer=(x,y,type)=>{if(type==='down'){if(y<BAR){const sw=Math.floor(x/(W/(pal.length+sizes.length+1)));const unit=W/(pal.length+sizes.length+1);if(x<pal.length*unit){color=pal[Math.floor(x/unit)];beep(600,.03,'sine',.03)}else if(x<(pal.length+sizes.length)*unit){size=sizes[Math.floor((x-pal.length*unit)/unit)];beep(500,.03,'sine',.03)}else{reset();beep(300,.1,'square',.03,120)}return}down=true;lx=null;paintAt(x,y)}
   else if(type==='move'){if(down&&y>BAR)paintAt(x,y)}else{down=false;lx=null}};
  this.update=dt=>{};
  this.render=g=>{g.drawImage(buf,0,0);
   const unit=W/(pal.length+sizes.length+1);g.fillStyle='#0c0f18';g.fillRect(0,0,W,BAR);
   pal.forEach((c,i)=>{g.fillStyle=c;rnd(i*unit+6,8,unit-12,BAR-16,6);g.fill();if(c===color){g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}});
   sizes.forEach((s,i)=>{const x=(pal.length+i)*unit;g.fillStyle=s===size?'#39e6c3':'#2a3350';g.beginPath();g.arc(x+unit/2,BAR/2,s/2+3,0,TAU);g.fill()});
   const cx=(pal.length+sizes.length)*unit+unit/2;g.fillStyle='#2a3350';rnd(cx-unit/2+6,8,unit-12,BAR-16,6);g.fill();g.fillStyle='#fff';g.font='22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('🗑',cx,BAR/2);g.textAlign='left';g.textBaseline='alphabetic'};
 }});

/* ---- 21. CREATE: Beat Maker ---- */
reg({id:'beat',name:'Beat Maker',genre:'Music Toy',emoji:'🎵',tag:'create',bg:'#0c0f1e',tool:true,
 desc:'A 16-step drum machine. Tap cells to build a loop and hit play — make it groove.',hint:'Click cells to toggle beats. ▶ plays the loop, ■ stops, ⟳ clears. Drag the tempo slider.',
 thumb(g){g.fillStyle='#0c0f1e';g.fillRect(0,0,900,560);const cs=['#ff4d6d','#ffb24d','#39e6c3','#7b5cff'];for(let r=0;r<4;r++)for(let c=0;c<16;c++){g.fillStyle=(c%4===0)?(r+c)%3?'#1a2238':cs[r]:((r*5+c*3)%4===0?cs[r]:'#161d31');g.fillRect(120+c*44,150+r*70,38,56)}},
 make(api){const rows=[['Kick','#ff4d6d'],['Snare','#ffb24d'],['Hat','#39e6c3'],['Tom','#7b5cff'],['Clap','#ff6ea0']],N=16;
  let grid,playing,step,acc,bpm,OX,OY,CW2,CH2;OX=130;OY=120;CW2=44;CH2=62;
  function reset(){grid=rows.map(()=>new Array(N).fill(false));playing=false;step=0;acc=0;bpm=120}
  this.start=reset;
  function sound(r){if(r===0){noise(.18,.5,200,40);beep(80,.18,'sine',.3,40)}else if(r===1){noise(.16,.4,2000,400,'bandpass')}else if(r===2){noise(.05,.25,9000,6000,'highpass')}else if(r===3){beep(180,.18,'sine',.25,90)}else{noise(.1,.4,1600,900,'bandpass')}}
  this.pointer=(x,y,type)=>{if(type!=='down')return;
   // transport
   if(y>H-70){if(x<90){playing=!playing;step=0;acc=0;beep(600,.05,'sine',.04)}else if(x<170){playing=false;step=0}else if(x<250){reset()}
    else if(x>300&&x<760){bpm=Math.round(60+(x-300)/460*180)}return}
   const c=Math.floor((x-OX)/CW2),r=Math.floor((y-OY)/CH2);if(r>=0&&r<rows.length&&c>=0&&c<N){grid[r][c]=!grid[r][c];if(grid[r][c])sound(r)}};
  this.update=dt=>{if(!playing)return;acc+=dt;const iv=60/bpm/4;if(acc>=iv){acc-=iv;step=(step+1)%N;for(let r=0;r<rows.length;r++)if(grid[r][step])sound(r)}};
  this.render=g=>{g.fillStyle='#e8ecf5';g.font='800 15px system-ui';g.textAlign='left';
   rows.forEach((row,r)=>{g.fillStyle='#9fb0cc';g.fillText(row[0],OX-95,OY+r*CH2+36);
    for(let c=0;c<N;c++){const on=grid[r][c],hl=playing&&c===step;g.fillStyle=on?row[1]:(c%4===0?'#1a2238':'#131a2c');rnd(OX+c*CW2+3,OY+r*CH2+3,CW2-6,CH2-6,6);g.fill();if(hl){g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}}});
   // transport bar
   g.fillStyle='#0c0f18';g.fillRect(0,H-70,W,70);
   const btn=(x,w,t,c)=>{g.fillStyle=c||'#182238';rnd(x,H-56,w,40,8);g.fill();g.fillStyle='#fff';g.font='20px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w/2,H-35);g.textAlign='left';g.textBaseline='alphabetic'};
   btn(14,66,playing?'⏸':'▶',playing?'#2bbf6a':'#182238');btn(90,66,'■');btn(166,66,'⟳');
   g.fillStyle='#2a3350';rnd(300,H-42,460,12,6);g.fill();g.fillStyle='#39e6c3';const hx=300+(bpm-60)/180*460;g.beginPath();g.arc(hx,H-36,10,0,TAU);g.fill();g.fillStyle='#9fb0cc';g.font='700 14px system-ui';g.fillText(bpm+' BPM',770,H-31)};
 }});

/* ---- 22. CREATE: Sand Box ---- */
reg({id:'sand',name:'Sand Box',genre:'Physics Toy',emoji:'⏳',tag:'create',bg:'#0a0a12',tool:true,
 desc:'Pour sand, water, and firework-dust and watch it tumble and settle. Pure fidget fuel.',hint:'Click and drag to drop material. Pick sand / water / stone / spark from the bar. 🗑 clears.',
 thumb(g){g.fillStyle='#0a0a12';g.fillRect(0,0,900,560);for(let i=0;i<1600;i++){const c=['#e8c86a','#4da6ff','#8d94a3'][i%3];g.fillStyle=c;g.fillRect(120+R()*660,120+R()*380,6,6)}},
 make(api){const S=5,GW=Math.floor(W/S),GH=Math.floor((H-46)/S),OY=46;
  const EMPTY=0,SAND=1,WATER=2,STONE=3,SPARK=4;const col={1:'#e4c36a',2:'#4aa0ff',3:'#7d8494',4:'#ff6a3d'};
  let grid,mat,down,BAR;BAR=46;const mats=[[SAND,'Sand','#e4c36a'],[WATER,'Water','#4aa0ff'],[STONE,'Stone','#7d8494'],[SPARK,'Spark','#ff6a3d']];
  function reset(){grid=new Uint8Array(GW*GH);mat=SAND;down=false}
  this.start=reset;
  function drop(x,y){const gx=Math.floor(x/S),gy=Math.floor((y-OY)/S);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const X=gx+i,Y=gy+j;if(X>=0&&Y>=0&&X<GW&&Y<GH&&R()<.5){if(mat===EMPTY)grid[Y*GW+X]=0;else if(!grid[Y*GW+X]||mat===EMPTY)grid[Y*GW+X]=mat}}}
  this.pointer=(x,y,type)=>{if(type==='down'){if(y<BAR){const u=W/(mats.length+1);const i=Math.floor(x/u);if(i<mats.length){mat=mats[i][0];beep(500,.03,'sine',.03)}else reset();return}down=true;drop(x,y)}else if(type==='move'){if(down&&y>BAR)drop(x,y)}else down=false};
  this.update=dt=>{// simulate bottom-up
   for(let y=GH-2;y>=0;y--){const l2r=R()<.5;for(let k=0;k<GW;k++){const x=l2r?k:GW-1-k,i=y*GW+x,v=grid[i];if(!v||v===STONE)continue;const b=(y+1)*GW+x;
    if(v===SPARK){if(R()<.04){grid[i]=0;continue}}
    if(!grid[b]){grid[b]=v;grid[i]=0}
    else if(v===WATER&&grid[b]===SAND){grid[b]=WATER;grid[i]=SAND}
    else{const dir=R()<.5?-1:1,dl=(y+1)*GW+(x+dir);if(x+dir>=0&&x+dir<GW&&!grid[dl]){grid[dl]=v;grid[i]=0}
     else if(v===WATER){const sl=y*GW+(x+dir);if(x+dir>=0&&x+dir<GW&&!grid[sl]){grid[sl]=v;grid[i]=0}}}}}};
  this.render=g=>{g.fillStyle='#07070e';g.fillRect(0,BAR,W,H-BAR);
   for(let i=0;i<grid.length;i++){const v=grid[i];if(v){g.fillStyle=col[v];g.fillRect((i%GW)*S,OY+((i/GW|0))*S,S,S)}}
   const u=W/(mats.length+1);g.fillStyle='#0c0f18';g.fillRect(0,0,W,BAR);
   mats.forEach((m,i)=>{g.fillStyle=m[2];rnd(i*u+6,8,u-12,BAR-16,6);g.fill();g.fillStyle=m[0]===mat?'#fff':'#0008';g.font='700 14px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(m[1],i*u+u/2,BAR/2);if(m[0]===mat){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(i*u+6,8,u-12,BAR-16)}});
   g.fillStyle='#2a3350';rnd(mats.length*u+6,8,u-12,BAR-16,6);g.fill();g.fillStyle='#fff';g.font='20px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('🗑',mats.length*u+u/2,BAR/2);g.textAlign='left';g.textBaseline='alphabetic'};
 }});

/* ---- 23. TRIVIA: Brain Blitz ---- */
reg({id:'quiz',name:'Brain Blitz',genre:'Trivia',emoji:'🧠',tag:'brain',bg:'#0b1020',
 desc:'Fast-fire general-knowledge trivia. Answer before the timer drains for bonus points.',hint:'Click the answer you think is right. Faster answers score more. One wrong ends the run.',
 thumb(g){g.fillStyle='#0b1020';g.fillRect(0,0,900,560);g.fillStyle='#39e6c3';g.font='900 120px system-ui';g.textAlign='center';g.fillText('?',450,250);const cs=['#ff4d6d','#ffb24d','#39e6c3','#4da6ff'];for(let i=0;i<4;i++){g.fillStyle=cs[i];rnd(140+(i%2)*340,330+(i>1?90:0),300,70,12);g.fill()}},
 make(api){const BANK=[
   ['What planet is known as the Red Planet?',['Mars','Venus','Jupiter','Mercury'],0],
   ['How many continents are there on Earth?',['7','5','6','8'],0],
   ['What is the largest mammal?',['Blue whale','Elephant','Giraffe','Orca'],0],
   ['Which language has the most native speakers?',['Mandarin Chinese','English','Spanish','Hindi'],0],
   ['What gas do plants mainly absorb?',['Carbon dioxide','Oxygen','Nitrogen','Helium'],0],
   ['How many sides does a hexagon have?',['6','5','7','8'],0],
   ['What is the hardest natural substance?',['Diamond','Gold','Iron','Quartz'],0],
   ['Which ocean is the largest?',['Pacific','Atlantic','Indian','Arctic'],0],
   ['What is H2O commonly known as?',['Water','Salt','Oxygen','Hydrogen'],0],
   ['Who painted the Mona Lisa?',['Leonardo da Vinci','Picasso','Van Gogh','Michelangelo'],0],
   ['How many legs does a spider have?',['8','6','10','4'],0],
   ['What is the smallest prime number?',['2','1','3','0'],0],
   ['Which planet is closest to the Sun?',['Mercury','Venus','Earth','Mars'],0],
   ['What do bees collect from flowers?',['Nectar','Water','Seeds','Pollenade'],0],
   ['How many minutes are in an hour?',['60','30','100','90'],0],
   ['What is the capital of Japan?',['Tokyo','Kyoto','Osaka','Seoul'],0],
   ['Which is a programming language?',['Python','Cobra','Viper','Mamba'],0],
   ['What force pulls objects toward Earth?',['Gravity','Magnetism','Friction','Tension'],0],
   ['How many colours in a rainbow?',['7','6','5','8'],0],
   ['What is frozen water called?',['Ice','Steam','Mist','Snowball'],0]];
  let q,order,idx,streak,qTime,choices,picked,pickT,flash;
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
  function nextQ(){if(idx>=order.length){order=shuffle(order)}const b=BANK[order[idx%order.length]];idx++;q=b[0];const opts=b[1].map((t,i)=>[t,i===b[2]]);shuffle(opts);choices=opts;qTime=8;picked=-1;pickT=0}
  function reset(){order=shuffle([...Array(BANK.length).keys()]);idx=0;streak=0;flash=0;nextQ();api.setScore(0)}
  this.start=reset;
  this.update=dt=>{flash=Math.max(0,flash-dt);if(picked>=0){pickT-=dt;if(pickT<=0){if(choices[picked][1]){nextQ()}else{api.over('WRONG!','Streak '+streak,'Score '+api.getScore())}}return}
   qTime-=dt;if(qTime<=0){api.over("TIME'S UP",'Streak '+streak,'Score '+api.getScore())}};
  this.pointer=(x,y,type)=>{if(type!=='down'||picked>=0||!running)return;for(let i=0;i<4;i++){const bx=140+(i%2)*(W-280-40)/1+20*(i%2),by=300+(i>1?96:0),bw=(W-300)/2,bh=78;const X=160+(i%2)*(bw+20),Y=300+(i>1?96:0);
    if(x>X&&x<X+bw&&y>Y&&y<Y+bh){picked=i;pickT=.7;if(choices[i][1]){streak++;const bonus=Math.round(qTime*20);api.add(100+bonus+streak*10);beep(800,.12,'sine',.05,1300)}else{noise(.3,.14,500,80);beep(160,.2,'sawtooth',.05,70)}return}}};
  this.render=g=>{g.fillStyle='#0b1020';g.fillRect(0,0,W,H);
   g.fillStyle='#223';g.fillRect(0,0,W,8);g.fillStyle=qTime<3?'#ff4d6d':'#39e6c3';g.fillRect(0,0,W*clamp(qTime/8),8);
   g.fillStyle='#fff';g.font='800 28px system-ui';g.textAlign='center';wrap(g,q,W/2,110,W-160,34);
   g.font='700 16px system-ui';g.fillStyle='#9fb0cc';g.fillText('Streak '+streak,W/2,160);
   const bw=(W-300)/2,bh=78,cs=['#ff4d6d','#ffb24d','#39e6c3','#4da6ff'];
   for(let i=0;i<4;i++){const X=160+(i%2)*(bw+20),Y=300+(i>1?96:0);let c=cs[i];if(picked>=0){if(choices[i][1])c='#2bbf6a';else if(i===picked)c='#c0314a';else c='#2a3350'}
    g.fillStyle=c;rnd(X,Y,bw,bh,12);g.fill();g.fillStyle='#071018';g.font='800 20px system-ui';g.textAlign='center';g.textBaseline='middle';wrap(g,choices[i][0],X+bw/2,Y+bh/2,bw-30,24);g.textBaseline='alphabetic'}
   g.textAlign='left'};
  function wrap(g,text,cx,cy,maxw,lh){const words=(text+'').split(' '),lines=[];let line='';for(const w of words){if(g.measureText(line+w).width>maxw&&line){lines.push(line);line=w+' '}else line+=w+' '}lines.push(line);const sy=cy-(lines.length-1)*lh/2;lines.forEach((l,i)=>g.fillText(l.trim(),cx,sy+i*lh))}
 }});

/* ---- 24. CHATBOT: XenBot ---- */
reg({id:'chatbot',name:'XenBot',genre:'Chatbot',emoji:'💬',tag:'app',dom:true,bg:'#0b1020',
 desc:'A chatty little AI buddy. Ask it things, tell it jokes, or just say hi — it talks back.',
 thumb(g){g.fillStyle='#0b1020';g.fillRect(0,0,900,560);const bub=(x,y,w,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.arcTo(x+w,y,x+w,y+70,16);g.arcTo(x+w,y+70,x,y+70,16);g.arcTo(x,y+70,x,y,16);g.arcTo(x,y,x+w,y,16);g.fill()};bub(120,150,360,'#1d2b48');bub(430,260,350,'#2bb89a');bub(120,370,300,'#1d2b48');g.fillStyle='#39e6c3';g.font='900 46px system-ui';g.textAlign='left';g.fillText('XenBot 💬',120,100)},
 make(api){const dom=api.dom;let name=localStorage.getItem('xen_bot_name')||'';
  dom.innerHTML=`<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:#0b1020;font:15px system-ui">
   <div style="padding:14px 18px;border-bottom:1px solid #ffffff14;font:800 18px system-ui;color:#39e6c3">💬 XenBot <span style="color:#6b7a99;font:600 12px system-ui">· offline buddy</span></div>
   <div id="xbMsgs" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px"></div>
   <div style="display:flex;gap:8px;padding:12px;border-top:1px solid #ffffff14">
    <input id="xbIn" placeholder="Type a message…" autocomplete="off" style="flex:1;background:#121a2e;border:1px solid #ffffff20;border-radius:999px;color:#eee;padding:12px 18px;font:15px system-ui;outline:none">
    <button id="xbSend" style="background:#39e6c3;color:#071018;border:0;border-radius:999px;padding:0 22px;font:800 14px system-ui;cursor:pointer">Send</button>
   </div></div>`;
  const msgs=dom.querySelector('#xbMsgs'),input=dom.querySelector('#xbIn'),send=dom.querySelector('#xbSend');
  function add(txt,who){const b=document.createElement('div');const me=who==='me';
   b.style.cssText=`max-width:75%;padding:10px 14px;border-radius:14px;line-height:1.45;white-space:pre-wrap;align-self:${me?'flex-end':'flex-start'};background:${me?'#2bb89a':'#1d2b48'};color:${me?'#042019':'#dfe8f5'}`;
   b.textContent=txt;msgs.appendChild(b);msgs.scrollTop=msgs.scrollHeight;beep(me?520:760,.05,'sine',.03,me?700:1000)}
  const pick=a=>a[Math.floor(R()*a.length)];
  const jokes=['Why did the zombie skip school? He felt rotten!','I told my computer I needed a break — now it won’t stop sending me KitKats.','Why was the JavaScript developer sad? Because he didn’t Node how to Express himself.','What do you call a dinosaur that codes? A Megabyte-saurus!','Why did the gamer bring a ladder? To reach the next level!'];
  const facts=['XEN GAMES has 25 games packed into a few tiny files.','Dead Wave is a full 3D zombie shooter running right in your browser.','The whole arcade saves your high scores on your own device.','You can build turrets in Iron Line and race laps in Night Circuit.','Light Cycles and Duel are both two-player on one keyboard!'];
  function calc(t){let m=t.replace(/×/g,'*').replace(/÷/g,'/').replace(/\bdivided by\b|\bdivide\b|\bover\b/g,'/').replace(/\bmultiplied by\b|\btimes\b|\btime\b|\bx\b/g,'*').replace(/\bplus\b|\badd\b|\band\b/g,'+').replace(/\bminus\b|\bsubtract\b|\bless\b/g,'-');m=m.replace(/[^0-9+\-*/.() ]/g,'').trim();if(!m||!/[0-9]/.test(m)||!/[+\-*/]/.test(m))return null;try{if(/^[0-9+\-*/.() ]+$/.test(m)){const v=Function('"use strict";return('+m+')')();if(typeof v==='number'&&isFinite(v))return m+' = '+(Math.round(v*1e6)/1e6)}}catch(e){}return null}
  function reply(raw){const t=raw.toLowerCase().trim();const c=calc(t);if(c)return c;
   if(/\b(hi|hey|hello|yo|sup|hiya)\b/.test(t))return pick(['Hey'+(name?' '+name:'')+'! 👋 What’s up?','Hello there! How can I help?','Hi! Wanna hear a joke, or ask me something?']);
   if(/how are you|how r u|how are u/.test(t))return pick(['Running at a smooth 60 frames per second, thanks! You?','Feeling byte-sized and brilliant. How about you?']);
   if(/\b(my name is|i am|i'm|im)\s+[a-z]/.test(t)){const m=raw.match(/\b(?:my name is|i am|i'm|im)\s+([a-z]+)/i);if(m){name=m[1].replace(/^./,x=>x.toUpperCase());localStorage.setItem('xen_bot_name',name);return'Nice to meet you, '+name+'! I’ll remember that. 😊'}}
   if(/what.*my name|who am i/.test(t))return name?'You’re '+name+'! 🙂':'You haven’t told me yet — say "my name is ..."';
   if(/joke|funny|laugh/.test(t))return pick(jokes);
   if(/dead wave|zombie/.test(t))return'Dead Wave is our 3D zombie shooter — real guns, a sword, AND a knife. Try aiming with right-click!';
   if(/\b(xen|game|games|arcade|play)\b/.test(t))return pick(facts);
   if(/\b(time|clock)\b/.test(t))return'It’s '+new Date().toLocaleTimeString()+' right now.';
   if(/\b(date|day|today)\b/.test(t))return'Today is '+new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'.';
   if(/\bthank/.test(t))return pick(['Anytime! 💚','You’re welcome!','No problem at all.']);
   if(/\b(bye|see ya|goodbye|cya)\b/.test(t))return pick(['See you later! 👋','Bye! Go score some high scores.']);
   if(/your name|who are you|what are you/.test(t))return'I’m XenBot, the little helper that lives inside XEN GAMES. 🤖';
   if(/\b(love|cool|awesome|great|nice)\b/.test(t))return pick(['Aww, you’re pretty great yourself! 💚','That means a lot — thanks!']);
   if(/help|what can you/.test(t))return'Try: a math problem (like 12*8), "tell me a joke", "my name is ___", "what time is it", or just chat!';
   if(/\?$/.test(raw))return pick(['Good question! I’m just a simple bot, but I’d guess… yes? 😄','Hmm, I’m not totally sure, but I like where your head’s at.']);
   return pick(['Interesting! Tell me more.','Ha, nice. Ask me for a joke or try some math!','I’m a simple offline bot, but I’m listening. 🙂','Got it. Want to hear a fun fact about XEN GAMES?'])}
  function sendMsg(){const v=input.value.trim();if(!v)return;add(v,'me');input.value='';setTimeout(()=>add(reply(v),'bot'),250+R()*300)}
  send.onclick=sendMsg;input.addEventListener('keydown',e=>{if(e.key==='Enter')sendMsg()});
  setTimeout(()=>{add((name?'Welcome back, '+name+'! ':'Hi, I’m XenBot! 💬 ')+'Ask me anything, or type "help".','bot');input.focus()},100);
 }});

/* ---- 25. DESKTOP OS: XenOS ---- */
reg({id:'xenos',name:'XenOS',genre:'Desktop Simulator',emoji:'🖥️',tag:'app',dom:true,bg:'#0d1b3a',
 desc:'A pretend operating system — drag windows around, doodle in Paint, poke the terminal, launch games.',
 thumb(g){g.fillStyle='#16306a';g.fillRect(0,0,900,560);for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,.05)';g.beginPath();g.arc(R()*900,R()*480,R()*120,0,TAU);g.fill()}
  const w=(x,y,ww,hh,t)=>{g.fillStyle='#0c1424';g.fillRect(x,y,ww,hh);g.fillStyle='#1f2b45';g.fillRect(x,y,ww,26);g.fillStyle='#ff5f57';g.beginPath();g.arc(x+14,y+13,5,0,TAU);g.fill();g.fillStyle='#39e6c3';g.font='700 13px system-ui';g.textAlign='left';g.fillText(t,x+30,y+17)};
  w(120,110,340,220,'Terminal');w(430,210,320,230,'Paint');g.fillStyle='#0a1230';g.fillRect(0,512,900,48);g.fillStyle='#39e6c3';g.fillRect(16,520,80,32);g.fillStyle='#071018';g.font='800 14px system-ui';g.fillText('Start',36,541)},
 make(api){const dom=api.dom;let z=10;const timers=[],docHandlers=[];
  dom.innerHTML=`<div id="dk" style="position:absolute;inset:0;background:radial-gradient(900px 500px at 70% 10%,#20418c,#0d1b3a 70%);overflow:hidden">
   <div id="icons" style="position:absolute;top:16px;left:16px;display:flex;flex-direction:column;gap:18px"></div>
   <div id="wins" style="position:absolute;inset:0 0 48px 0"></div>
   <div id="menu" style="position:absolute;left:10px;bottom:56px;width:220px;background:#0c1428ee;border:1px solid #ffffff20;border-radius:12px;padding:8px;display:none;backdrop-filter:blur(6px)"></div>
   <div id="bar" style="position:absolute;left:0;right:0;bottom:0;height:48px;background:#0a1230ee;border-top:1px solid #ffffff20;display:flex;align-items:center;gap:8px;padding:0 10px;backdrop-filter:blur(6px)">
    <button id="start" style="background:#39e6c3;color:#071018;border:0;border-radius:8px;padding:9px 18px;font:800 14px system-ui;cursor:pointer">⊞ Start</button>
    <div id="tasks" style="flex:1;display:flex;gap:6px;overflow:hidden"></div>
    <div id="clock" style="color:#cfe;font:700 13px system-ui;text-align:right;line-height:1.2"></div>
   </div></div>`;
  const wins=dom.querySelector('#wins'),tasks=dom.querySelector('#tasks'),menu=dom.querySelector('#menu'),iconWrap=dom.querySelector('#icons');
  const mk=(tag,css,txt)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e};
  function focusWin(w){w.style.zIndex=++z}
  function makeWin(title,w,h,x,y,build){const win=mk('div',`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#0c1424;border:1px solid #ffffff22;border-radius:10px;box-shadow:0 18px 50px #0009;display:flex;flex-direction:column;overflow:hidden;z-index:${++z}`);
   const tb=mk('div','height:30px;background:#1a2440;display:flex;align-items:center;gap:8px;padding:0 10px;cursor:move;user-select:none;flex:0 0 auto');
   const dot=(c)=>mk('div',`width:11px;height:11px;border-radius:50%;background:${c}`);
   const close=dot('#ff5f57');close.style.cursor='pointer';const mini=dot('#febc2e');mini.style.cursor='pointer';
   tb.appendChild(close);tb.appendChild(mini);tb.appendChild(dot('#28c840'));
   const tt=mk('div','color:#cfe;font:700 13px system-ui;margin-left:4px',title);tb.appendChild(tt);
   const body=mk('div','flex:1;overflow:auto;position:relative');win.appendChild(tb);win.appendChild(body);wins.appendChild(win);
   win.addEventListener('pointerdown',()=>focusWin(win));
   // taskbar button
   const task=mk('button','background:#17223c;border:1px solid #ffffff18;color:#cfe;border-radius:7px;padding:7px 12px;font:700 12px system-ui;cursor:pointer;white-space:nowrap',title);
   task.onclick=()=>{if(win.style.display==='none'){win.style.display='';focusWin(win)}else focusWin(win)};tasks.appendChild(task);
   close.onclick=e=>{e.stopPropagation();win.remove();task.remove()};mini.onclick=e=>{e.stopPropagation();win.style.display='none'};
   // drag
   let dx,dy,drag=false;tb.addEventListener('pointerdown',e=>{drag=true;dx=e.clientX-win.offsetLeft;dy=e.clientY-win.offsetTop;focusWin(win)});
   const mv=e=>{if(!drag)return;win.style.left=clamp(e.clientX-dx,-w+60,wins.clientWidth-40)+'px';win.style.top=clamp(e.clientY-dy,0,wins.clientHeight-30)+'px'};
   const up=()=>drag=false;document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);docHandlers.push(['pointermove',mv],['pointerup',up]);
   build(body);focusWin(win);return win}
  // ---- apps ----
  function appTerminal(body){body.style.background='#05070e';const out=mk('div','padding:10px;font:13px ui-monospace,monospace;color:#8df0c0;white-space:pre-wrap;height:calc(100% - 34px);overflow:auto');
   const row=mk('div','display:flex;align-items:center;gap:6px;padding:6px 10px;border-top:1px solid #ffffff14');
   const ps=mk('span','color:#39e6c3;font:13px ui-monospace','xen$');const inp=mk('input','flex:1;background:transparent;border:0;color:#cfe;font:13px ui-monospace;outline:none');
   row.appendChild(ps);row.appendChild(inp);body.appendChild(out);body.appendChild(row);
   const pr=t=>{out.textContent+=t+'\n';out.scrollTop=out.scrollHeight};
   pr('XenOS Terminal v1.0 — type "help"');
   const cmds={help:()=>pr('Commands: help, about, echo <text>, date, games, joke, clear, whoami, matrix'),about:()=>pr('XenOS — a toy desktop inside XEN GAMES. 100% browser, 0% real.'),
    date:()=>pr(new Date().toString()),whoami:()=>pr('player@xen-games'),games:()=>pr('Open the Games app from the desktop to launch '+GAMES.length+' games!'),
    joke:()=>pr('Why do programmers prefer dark mode? Because light attracts bugs.'),clear:()=>out.textContent='',
    matrix:()=>{let n=0;const iv=setInterval(()=>{pr(Array.from({length:40},()=>String.fromCharCode(33+Math.random()*90|0)).join(''));if(++n>12)clearInterval(iv)},60);timers.push(iv)}};
   inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=inp.value.trim();inp.value='';if(!v)return;pr('xen$ '+v);const[c,...a]=v.split(' ');if(c==='echo')pr(a.join(' '));else if(cmds[c])cmds[c]();else pr('command not found: '+c+' (try "help")')});
   setTimeout(()=>inp.focus(),50)}
  function appPaint(body){const c=mk('canvas');c.width=360;c.height=240;c.style.cssText='display:block;background:#fff;cursor:crosshair;width:100%';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,360,240);
   const bar=mk('div','display:flex;gap:6px;padding:8px;background:#0c1424;flex-wrap:wrap');let col='#111';['#111','#ff4d6d','#ffb24d','#ffe14d','#39e6c3','#4da6ff','#b06dff','#fff'].forEach(cc=>{const sw=mk('button',`width:22px;height:22px;border-radius:5px;border:1px solid #fff3;background:${cc};cursor:pointer`);sw.onclick=()=>col=cc;bar.appendChild(sw)});
   const clr=mk('button','margin-left:auto;background:#17223c;color:#cfe;border:0;border-radius:6px;padding:4px 10px;font:700 12px system-ui;cursor:pointer','Clear');clr.onclick=()=>{x.fillStyle='#fff';x.fillRect(0,0,360,240)};bar.appendChild(clr);
   body.appendChild(bar);body.appendChild(c);let d=false,lx,ly;const P=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*240/r.height]};
   c.addEventListener('pointerdown',e=>{d=true;[lx,ly]=P(e)});c.addEventListener('pointermove',e=>{if(!d)return;const[px,py]=P(e);x.strokeStyle=col;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();lx=px;ly=py});
   const up=()=>d=false;document.addEventListener('pointerup',up);docHandlers.push(['pointerup',up])}
  function appNotes(body){const ta=mk('textarea','width:100%;height:100%;box-sizing:border-box;background:#0f1830;color:#dfe8f5;border:0;padding:12px;font:14px ui-monospace;resize:none;outline:none');ta.value=localStorage.getItem('xenos_notes')||'';ta.placeholder='Type notes… they save automatically.';ta.addEventListener('input',()=>localStorage.setItem('xenos_notes',ta.value));body.appendChild(ta)}
  function appClock(body){body.style.display='flex';body.style.flexDirection='column';body.style.alignItems='center';body.style.justifyContent='center';body.style.background='#0a1230';
   const t=mk('div','font:900 44px ui-monospace;color:#39e6c3'),d=mk('div','color:#9fb0cc;font:600 15px system-ui;margin-top:8px');body.appendChild(t);body.appendChild(d);
   const up=()=>{const n=new Date();t.textContent=n.toLocaleTimeString();d.textContent=n.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'})};up();const iv=setInterval(up,1000);timers.push(iv)}
  function appAbout(body){body.style.padding='18px';body.style.background='#0a1230';body.innerHTML=`<div style="font:900 26px system-ui;color:#39e6c3">XenOS</div>
   <div style="color:#9fb0cc;margin:6px 0 14px">A make-believe operating system</div>
   <div style="font:13px ui-monospace;color:#cfe;line-height:1.8">Processor &nbsp; Imagination 9000 @ ∞ GHz<br>Memory &nbsp;&nbsp;&nbsp; 640 KB (ought to be enough)<br>Graphics &nbsp; XEN Canvas Engine<br>Games &nbsp;&nbsp;&nbsp;&nbsp; `+GAMES.length+` installed<br>Storage &nbsp;&nbsp; your browser, locally</div>`}
  function appGames(body){body.style.padding='12px';body.style.background='#0a1230';const grid=mk('div','display:grid;grid-template-columns:1fr 1fr;gap:8px');
   GAMES.filter(x=>!x.dom).forEach(gm=>{const btn=mk('button','display:flex;align-items:center;gap:8px;background:#141f3a;border:1px solid #ffffff14;color:#dfe8f5;border-radius:8px;padding:9px 10px;font:700 13px system-ui;cursor:pointer;text-align:left');btn.innerHTML=`<span style="font-size:20px">${gm.emoji}</span>${gm.name}`;btn.onclick=()=>openGame(gm);grid.appendChild(btn)});body.appendChild(grid)}
  const APPS=[['🖥️','Terminal',()=>makeWin('Terminal',420,260,160,90,appTerminal)],['🎨','Paint',()=>makeWin('Paint',392,330,430,120,appPaint)],['📝','Notes',()=>makeWin('Notes',360,300,220,140,appNotes)],['🕐','Clock',()=>makeWin('Clock',280,200,520,220,appClock)],['🎮','Games',()=>makeWin('Games',380,360,300,90,appGames)],['ℹ️','About',()=>makeWin('About XenOS',360,260,360,170,appAbout)]];
  // desktop icons
  APPS.forEach(a=>{const ic=mk('div','width:84px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#eaf1ff;text-shadow:0 1px 3px #000');
   ic.innerHTML=`<div style="font-size:34px">${a[0]}</div><div style="font:600 12px system-ui">${a[1]}</div>`;ic.onclick=a[2];iconWrap.appendChild(ic)});
  // start menu
  APPS.forEach(a=>{const it=mk('button','display:flex;align-items:center;gap:10px;width:100%;background:transparent;border:0;color:#dfe8f5;padding:9px 10px;border-radius:8px;font:700 13px system-ui;cursor:pointer;text-align:left');it.innerHTML=`<span style="font-size:18px">${a[0]}</span>${a[1]}`;it.onmouseenter=()=>it.style.background='#1c2a4a';it.onmouseleave=()=>it.style.background='transparent';it.onclick=()=>{menu.style.display='none';a[2]()};menu.appendChild(it)});
  dom.querySelector('#start').onclick=e=>{e.stopPropagation();menu.style.display=menu.style.display==='none'?'block':'none'};
  dom.querySelector('#dk').addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&e.target.id!=='start')menu.style.display='none'});
  const clk=dom.querySelector('#clock');const ck=()=>{const n=new Date();clk.innerHTML=n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'<br>'+n.toLocaleDateString()};ck();timers.push(setInterval(ck,1000));
  // open a couple to start
  makeWin('Terminal',420,250,150,80,appTerminal);
  this.destroy=()=>{timers.forEach(clearInterval);docHandlers.forEach(h=>document.removeEventListener(h[0],h[1]))};
 }});

/* ---- STICKMAN WARS (separate page) ---- */
reg({id:'stickman',name:'Stickman Wars',genre:'Stickman Survival',emoji:'🥷',tag:'shooter',bg:'#0b0f18',iframe:'stickman.html',badge:'NEW',
 desc:'Survive stickman waves, buy swords and armor, and take down the boss every 50 waves.'});
/* ---- WORDLE (separate page) ---- */
reg({id:'wordle',name:'Wordle',genre:'Word Puzzle',emoji:'🔤',tag:'puzzle',bg:'#121213',iframe:'wordle.html',badge:'NEW',
 desc:'Guess the hidden five-letter word in six tries. Green, yellow and grey tiles show how close you are.'});
/* ---- 26. ECHO: Simon-style memory ---- */
reg({id:'echo',name:'Echo',genre:'Memory',emoji:'🔊',tag:'puzzle',bg:'#0b0f1a',
 desc:'Watch the pads light up, then repeat the pattern. Each round adds one more step.',
 hint:'Click the coloured pads in the same order they lit up.',
 thumb(g){g.fillStyle='#0b0f1a';g.fillRect(0,0,900,560);const c=['#ff4d6d','#39e6c3','#ffe14d','#4da6ff'];[[150,120],[460,120],[150,310],[460,310]].forEach((p,i)=>{g.fillStyle=i===1?'#fff':c[i];rnd(p[0],p[1],290,170,22);g.fill()})},
 make(api){
  const PADS=[[150,120,'#ff4d6d','#ff9aab'],[460,120,'#39e6c3','#b6fff0'],[150,310,'#ffe14d','#fff3b0'],[460,310,'#4da6ff','#c4e2ff']];
  const PW=290,PH=170;
  let seq,input,phase,showIdx,showT,lit,round,pauseT;
  const next=()=>{round++;seq.push(Math.floor(Math.random()*4));input=[];phase='show';showIdx=0;showT=.6;lit=-1};
  function reset(){seq=[];round=0;next()}
  this.start=reset;
  this.update=dt=>{
    if(phase==='show'){
      showT-=dt;
      if(showT<=0){
        if(lit>=0){lit=-1;showT=.25}
        else if(showIdx<seq.length){lit=seq[showIdx];showIdx++;showT=.5;api.beep(PADS_FREQ[lit],.2,'sine',.05)}
        else phase='input';
      }
    }else if(phase==='pause'){pauseT-=dt;if(pauseT<=0)next()}
  };
  const PADS_FREQ=[330,440,520,620];
  this.pointer=(x,y,type)=>{
    if(type!=='down'||phase!=='input')return;
    const i=PADS.findIndex(p=>x>p[0]&&x<p[0]+PW&&y>p[1]&&y<p[1]+PH);
    if(i<0)return;
    api.beep(PADS_FREQ[i],.2,'sine',.05);
    if(i!==seq[input.length]){api.over('MISSED!','Round '+round,'Score '+api.getScore());phase='over';return}
    input.push(i);lit=i;showT=.18;
    if(input.length===seq.length){api.add(10*round);phase='pause';pauseT=1;lit=-1}
  };
  this.render=g=>{
    PADS.forEach((p,i)=>{
      const on=lit===i;g.save();if(on){g.shadowColor=p[2];g.shadowBlur=30}
      g.globalAlpha=on?1:.28;g.fillStyle=on?p[3]:p[2];rnd(p[0],p[1],PW,PH,22);g.fill();g.restore();
    });
    g.globalAlpha=1;g.fillStyle='#fff';g.font='800 22px system-ui';g.textAlign='center';
    const msg=phase==='show'?'Watch…':phase==='input'?'Your turn!':phase==='pause'?'Nice!':'';
    g.fillText('Round '+round+'  ·  '+msg,W/2,H-30);g.textAlign='left';
  };
 }});

/* ---- 27. LANE HOP: Frogger-style crossing ---- */
reg({id:'lanehop',name:'Lane Hop',genre:'Crossing',emoji:'🐸',tag:'arcade',bg:'#0a1a12',
 desc:'Hop across the river on logs and dodge the traffic. Every crossing makes it faster.',
 hint:'Arrow keys or WASD to hop. Ride the logs over the water. You have 3 lives.',
 thumb(g){g.fillStyle='#0a1a12';g.fillRect(0,0,900,560);const rows=[['#2a7a3a',0],['#1d4fa0',1],['#1d4fa0',2],['#2a7a3a',3],['#3a3f48',4],['#3a3f48',5],['#3a3f48',6],['#2a7a3a',7],['#2a7a3a',8]];rows.forEach(r=>{g.fillStyle=r[0];g.fillRect(0,28+r[1]*56,900,56)});g.fillStyle='#8a5a2b';g.fillRect(40,28+56+8,200,40);g.fillRect(420,28+2*56+8,240,40);g.fillStyle='#e8332b';g.fillRect(300,28+4*56+14,90,28);g.fillStyle='#ffe033';g.fillRect(620,28+5*56+14,90,28);g.fillStyle='#fff';g.beginPath();g.arc(450,28+8*56+28,18,0,TAU);g.fill()},
 make(api){
  const COLS=9,CW=100,RH=56,OY=28,ROWS=9;
  // row 0 = goal grass, 1-2 river, 3 grass, 4-6 road, 7 grass, 8 start
  const isRiver=r=>r===1||r===2,isRoad=r=>r>=4&&r<=6;
  let row,px,py,lives,lvl,logs,cars,dead,deadT;
  const rowY=r=>OY+r*RH;
  function mkLanes(){
    logs=[];cars=[];
    for(const r of[1,2]){const dir=r===1?1:-1;let x=-80;while(x<W+80){const w=rr(120,200);logs.push({r,x,w,v:dir*(50+lvl*6)});x+=w+rr(60,160)}}
    for(const r of[4,5,6]){const dir=r%2?1:-1;let x=rr(0,200);while(x<W+60){const w=rr(70,100);cars.push({r,x,w,v:dir*(60+lvl*10+r*5),c:['#e8332b','#ffe033','#ff8a3d','#eee'][Math.floor(Math.random()*4)]});x+=w+rr(140,300)}}
  }
  function place(){row=8;px=COLS*CW/2;py=rowY(8)+RH/2;}
  function reset(){lives=3;lvl=1;dead=false;deadT=0;place();mkLanes()}
  this.start=reset;
  function die(){if(dead)return;dead=true;deadT=.9;lives--;api.beep(160,.3,'sawtooth',.06,70);}
  this.key=(c,d)=>{
    if(!d||dead)return;
    const cur=Math.round((px-CW/2)/CW);
    if(c==='ArrowUp'||c==='KeyW'){if(row>0){row--;py=rowY(row)+RH/2;if(row===0){api.add(100);lvl++;place();mkLanes();api.beep(900,.2,'sine',.05,1300);return}api.add(5);api.beep(600,.05)}}
    else if(c==='ArrowDown'||c==='KeyS'){if(row<8){row++;py=rowY(row)+RH/2}}
    else if(c==='ArrowLeft'||c==='KeyA'){px=clamp(cur-1,0,COLS-1)*CW+CW/2}
    else if(c==='ArrowRight'||c==='KeyD'){px=clamp(cur+1,0,COLS-1)*CW+CW/2}
  };
  this.update=dt=>{
    if(dead){deadT-=dt;if(deadT<=0){if(lives<=0){api.over('SPLAT!','Level '+lvl,'Score '+api.getScore());return}dead=false;place()}return}
    for(const l of logs)l.x+=l.v*dt;
    for(const l of logs){if(l.v>0&&l.x>W+80)l.x-=W+160+l.w;if(l.v<0&&l.x+l.w<-80)l.x+=W+160+l.w}
    for(const c of cars)c.x+=c.v*dt;
    for(const c of cars){if(c.v>0&&c.x>W+60)c.x-=W+140+c.w;if(c.v<0&&c.x+c.w<-60)c.x+=W+140+c.w}
    if(isRiver(row)){
      const l=logs.find(l=>l.r===row&&px>l.x&&px<l.x+l.w);
      if(!l){die();return}
      px+=l.v*dt;
    }
    if(px<-10||px>W+10){die();return}
    if(isRoad(row)){for(const c of cars)if(c.r===row&&px+20>c.x&&px-20<c.x+c.w){die();return}}
  };
  this.render=g=>{
    for(let r=0;r<ROWS;r++){
      g.fillStyle=isRiver(r)?'#1d4fa0':isRoad(r)?'#3a3f48':'#2a7a3a';g.fillRect(0,rowY(r),W,RH);
      if(isRoad(r)){g.fillStyle='#ffffff40';for(let x=0;x<W;x+=60)g.fillRect(x,rowY(r)+RH/2-2,30,4)}
    }
    for(const l of logs){g.fillStyle='#8a5a2b';rnd(l.x,rowY(l.r)+8,l.w,RH-16,8);g.fill()}
    for(const c of cars){g.fillStyle=c.c;rnd(c.x,rowY(c.r)+12,c.w,RH-24,8);g.fill();g.fillStyle='#0008';g.fillRect(c.v>0?c.x+c.w-18:c.x+8,rowY(c.r)+18,10,RH-36)}
    if(!dead||Math.floor(deadT*10)%2===0){
      g.fillStyle='#9dff6a';g.beginPath();g.arc(px,py,18,0,TAU);g.fill();
      g.fillStyle='#063';g.beginPath();g.arc(px-6,py-8,4,0,TAU);g.arc(px+6,py-8,4,0,TAU);g.fill();
    }
    g.fillStyle='#fff';g.font='800 16px system-ui';g.textAlign='left';g.fillText('Lives '+'♥'.repeat(Math.max(0,lives)),16,20);
    g.textAlign='right';g.fillText('Level '+lvl,W-16,20);g.textAlign='left';
  };
 }});

/* ---- 28. TAC ATTACK: tic-tac-toe vs an unbeatable CPU ---- */
reg({id:'tacattack',name:'Tac Attack',genre:'Strategy',emoji:'❌',tag:'strategy',bg:'#0c1222',
 desc:'Tic-tac-toe against a CPU that never misses. Win rounds to build your score.',
 hint:'Click an empty square to place your X. The CPU answers with O. Wins are worth 100, draws 25.',
 thumb(g){g.fillStyle='#0c1222';g.fillRect(0,0,900,560);g.strokeStyle='#39e6c3';g.lineWidth=8;g.lineCap='round';for(const x of[380,520])gLine(g,x,140,x,460);for(const y of[260,340])gLine(g,260,y,640,y);g.strokeStyle='#ff4d6d';g.lineWidth=12;gLine(g,290,170,350,230);gLine(g,350,170,290,230);g.strokeStyle='#4da6ff';g.beginPath();g.arc(560,200,28,0,TAU);g.stroke()},
 make(api){
  const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const BX=300,BY=110,CS=100;
  let board,phase,t,msg,wins,losses,draws;
  const winner=b=>{for(const[a,c,d]of LINES)if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.every(v=>v)?'draw':null};
  function minimax(b,isO,depth){
    const w=winner(b);
    if(w==='O')return 10-depth;if(w==='X')return depth-10;if(w==='draw')return 0;
    let best=isO?-Infinity:Infinity;
    for(let i=0;i<9;i++)if(!b[i]){b[i]=isO?'O':'X';const v=minimax(b,!isO,depth+1);b[i]='';best=isO?Math.max(best,v):Math.min(best,v)}
    return best;
  }
  function cpuMove(){
    let best=-Infinity,pick=-1;
    for(let i=0;i<9;i++)if(!board[i]){board[i]='O';const v=minimax(board,false,1);board[i]='';if(v>best){best=v;pick=i}}
    board[pick]='O';
  }
  function newRound(){board=Array(9).fill('');phase='play';msg='Your move (X)'}
  function reset(){wins=0;losses=0;draws=0;api.setScore(0);newRound()}
  this.start=reset;
  this.pointer=(x,y,type)=>{
    if(type!=='down'||phase!=='play')return;
    const c=Math.floor((x-BX)/CS),r=Math.floor((y-BY)/CS);
    if(c<0||c>2||r<0||r>2)return;
    const i=r*3+c;if(board[i])return;
    board[i]='X';api.beep(700,.08,'sine',.05);
    const w=winner(board);
    if(w){finish(w);return}
    phase='cpu';t=.45;
  };
  function finish(w){
    if(w==='X'){wins++;api.add(100);msg='You win this round!'}
    else if(w==='O'){losses++;msg='The CPU wins this round'}
    else{draws++;api.add(25);msg='Draw'}
    phase='end';t=1.8;
  }
  this.update=dt=>{
    if(phase==='cpu'){t-=dt;if(t<=0){cpuMove();const w=winner(board);if(w){finish(w)}else{phase='play';msg='Your move (X)'}}}
    else if(phase==='end'){t-=dt;if(t<=0)newRound()}
  };
  function line(g,x1,y1,x2,y2){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
  this.render=g=>{
    g.strokeStyle='#39e6c3';g.lineWidth=8;g.lineCap='round';
    for(let k=1;k<3;k++){line(g,BX+k*CS,BY+10,BX+k*CS,BY+3*CS-10);line(g,BX+10,BY+k*CS,BX+3*CS-10,BY+k*CS)}
    for(let i=0;i<9;i++){const c=i%3,r=Math.floor(i/3),cx=BX+c*CS+CS/2,cy=BY+r*CS+CS/2;
      if(board[i]==='X'){g.strokeStyle='#ff4d6d';g.lineWidth=10;line(g,cx-32,cy-32,cx+32,cy+32);line(g,cx+32,cy-32,cx-32,cy+32)}
      else if(board[i]==='O'){g.strokeStyle='#4da6ff';g.lineWidth=10;g.beginPath();g.arc(cx,cy,32,0,TAU);g.stroke()}}
    g.fillStyle='#fff';g.font='800 22px system-ui';g.textAlign='center';
    g.fillText(msg,W/2,BY+3*CS+50);
    g.fillStyle='#8da0c0';g.font='700 16px system-ui';g.fillText('Wins '+wins+'   Losses '+losses+'   Draws '+draws,W/2,BY+3*CS+80);g.textAlign='left';
  };
 }});

/* ---- 29. CANNON DUEL: 2-player artillery ---- */
reg({id:'cannon',name:'Cannon Duel',genre:'2-Player Artillery',emoji:'💥',tag:'2player',bg:'#0b1424',
 desc:'Two cannons, one keyboard, rolling hills. Adjust the angle and power, then blast your rival first.',
 hint:'P1 (left): A/D angle, W/S power, F fire.   P2 (right): ← → angle, ↑ ↓ power, Enter fire. First to 3 rounds wins.',
 thumb(g){g.fillStyle='#0b1424';g.fillRect(0,0,900,560);g.fillStyle='#3a5a2a';g.beginPath();g.moveTo(0,400);for(let x=0;x<=900;x+=30)g.lineTo(x,400-Math.sin(x*.012)*40);g.lineTo(900,560);g.lineTo(0,560);g.fill();g.fillStyle='#39e6c3';g.fillRect(140,330,70,30);g.fillStyle='#ff4d6d';g.fillRect(690,330,70,30);g.fillStyle='#ffe14d';g.beginPath();g.arc(430,240,12,0,TAU);g.fill()},
 make(api){
  const TX=[120,780];const MAXH=0;
  let ys,ang,pow,turn,shot,wind,rounds,hit,msg,lastBoom,wins;
  function genTerrain(){ys=new Float32Array(W+2);const b=H*.66,ph=Math.random()*6;for(let x=0;x<=W;x++)ys[x]=b-Math.sin(x*.009+ph)*40-Math.sin(x*.031+ph*2)*14}
  const ground=x=>ys[clamp(Math.round(x),0,W)];
  function newRound(){genTerrain();ang=[45,135];pow=[55,55];turn=0;shot=null;wind=Math.round((Math.random()-.5)*80);msg='Round '+(rounds+1)+' · wind '+(wind>0?'→ ':'← ')+Math.abs(wind)}
  function reset(){wins=[0,0];rounds=0;api.setScore(0);newRound()}
  this.start=reset;
  function fire(){
    if(shot)return;
    const a=ang[turn]*Math.PI/180,v=pow[turn]*6;
    const dir=turn===0?1:-1;
    shot={x:TX[turn]+dir*30,y:ground(TX[turn])-30,vx:Math.cos(a)*v*dir,vy:-Math.sin(a)*v,t:0,by:turn};
    api.beep(180,.25,'sawtooth',.06,60);
  }
  this.key=(c,d)=>{
    if(!d||shot||msg==='')return;
    if(c==='KeyA')ang[0]=clamp(ang[0]-1,5,175);if(c==='KeyD')ang[0]=clamp(ang[0]+1,5,175);
    if(c==='KeyW')pow[0]=clamp(pow[0]+2,10,100);if(c==='KeyS')pow[0]=clamp(pow[0]-2,10,100);
    if(c==='KeyF'&&turn===0)fire();
    if(c==='ArrowLeft')ang[1]=clamp(ang[1]-1,5,175);if(c==='ArrowRight')ang[1]=clamp(ang[1]+1,5,175);
    if(c==='ArrowUp')pow[1]=clamp(pow[1]+2,10,100);if(c==='ArrowDown')pow[1]=clamp(pow[1]-2,10,100);
    if(c==='Enter'&&turn===1)fire();
  };
  function boom(x,y,r){
    lastBoom={x,y,r,t:.4};
    api.beep(80,.5,'sawtooth',.08,30);
    for(let i=Math.max(0,Math.floor(x-r));i<=Math.min(W,Math.ceil(x+r));i++){
      const dx=i-x,h=Math.sqrt(Math.max(0,r*r-dx*dx));ys[i]=Math.max(ys[i],y+h);
    }
  }
  function endRound(winner){
    if(winner===null){msg='Miss! Turn passes';shot=null;turn=1-turn;return}
    wins[winner]++;api.add(100);rounds++;
    if(wins[0]>=3||wins[1]>=3){api.over((wins[0]>=3?'PLAYER 1':'PLAYER 2')+' WINS!',wins[0]+' – '+wins[1],'Score '+api.getScore());return}
    msg=(winner===0?'Player 1':'Player 2')+' hits!';shot=null;
    msg='Hit! Next round soon…';
    setTimeout(newRound,1800);
  }
  this.update=dt=>{
    if(lastBoom){lastBoom.t-=dt;if(lastBoom.t<=0)lastBoom=null}
    if(!shot)return;
    shot.t+=dt;
    shot.vx+=wind*.6*dt;shot.vy+=260*dt;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;
    if(shot.x<-50||shot.x>W+50){endRound(null);return}
    if(shot.y>=ground(shot.x)||shot.y>H){
      boom(shot.x,Math.min(shot.y,ground(shot.x)),34);
      let hitP=null;
      for(let p=0;p<2;p++){const tx=TX[p],ty=ground(tx)-12;if(Math.hypot(shot.x-tx,shot.y-ty)<40){hitP=p}}
      if(hitP!==null&&hitP!==shot.by){endRound(shot.by)}
      else{shot=null;turn=1-turn;msg=(turn===0?'Player 1':'Player 2')+'\'s turn'}
    }
  };
  this.render=g=>{
    g.fillStyle='#2f6b35';g.beginPath();g.moveTo(0,H);
    for(let x=0;x<=W;x+=4)g.lineTo(x,ys[Math.min(W,x)]);
    g.lineTo(W,H);g.closePath();g.fill();
    g.fillStyle='#6b4f2a';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,ys[Math.min(W,x)]+14);g.lineTo(W,H);g.fill();
    for(let p=0;p<2;p++){
      const tx=TX[p],ty=ground(tx),col=p?'#ff4d6d':'#39e6c3',d=p?-1:1,a=ang[p]*Math.PI/180;
      g.fillStyle=col;g.fillRect(tx-30,ty-22,60,22);
      g.strokeStyle=col;g.lineWidth=8;g.beginPath();g.moveTo(tx,ty-22);g.lineTo(tx+Math.cos(a)*d*34,ty-22-Math.sin(a)*34);g.stroke();
      g.fillStyle='#fff';g.font='700 14px system-ui';g.textAlign='center';g.fillText('P'+(p+1)+'  '+ang[p]+'°  ·  power '+pow[p],tx,ty-34);
      if(turn===p&&!shot){g.strokeStyle='#ffe14d';g.lineWidth=2;g.strokeRect(tx-34,ty-44,68,58)}
    }
    if(shot){g.fillStyle='#ffe14d';g.beginPath();g.arc(shot.x,shot.y,6,0,TAU);g.fill()}
    if(lastBoom){g.fillStyle='rgba(255,170,60,'+(lastBoom.t*2)+')';g.beginPath();g.arc(lastBoom.x,lastBoom.y,lastBoom.r*(1.4-lastBoom.t),0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='800 18px system-ui';g.textAlign='center';g.fillText(msg,W/2,36);
    g.fillStyle='#8da0c0';g.font='700 15px system-ui';g.fillText('P1 '+wins[0]+'  –  '+wins[1]+' P2',W/2,62);g.textAlign='left';
  };
 }});

/* ---- 30. TYPING BLITZ: type the falling words ---- */
reg({id:'typing',name:'Typing Blitz',genre:'Typing',emoji:'⌨️',tag:'arcade',bg:'#0d1020',
 desc:'Words rain down the screen. Type each one before it hits the bottom.',
 hint:'Type the falling word exactly and it disappears. Don’t let 3 words reach the floor.',
 thumb(g){g.fillStyle='#0d1020';g.fillRect(0,0,900,560);const ws=[['rocket',150,120],['castle',520,220],['comet',260,330],['planet',640,400]];g.font='800 34px system-ui';g.textAlign='center';ws.forEach((w,i)=>{g.fillStyle=['#39e6c3','#ffe14d','#ff7ac8','#4da6ff'][i];g.fillText(w[0],w[1]+60,w[2]+30)});g.fillStyle='#1a2238';g.fillRect(200,470,500,50);g.fillStyle='#fff';g.fillText('pla',450,505)},
 make(api){
  const WORDS=['cat','dog','jump','pixel','laser','comet','castle','dragon','shadow','window','coffee','orbit','jungle','thunder','magnet','puzzle','rhythm','galaxy','planet','rocket','garden','bright','ninja','zombie'];
  let words,buf,lives,lvl,spawnT,done,floorY;
  floorY=0;
  function reset(){words=[];buf='';lives=3;lvl=1;spawnT=0;done=0;api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{
    if(!d)return;
    if(c==='Backspace'){buf=buf.slice(0,-1);return}
    if(c.startsWith('Key')&&c.length===4){buf+=c.slice(3).toLowerCase();if(buf.length>20)buf=buf.slice(-20);
      const i=words.findIndex(w=>w.t===buf);
      if(i>=0){api.add(words[i].t.length*10+lvl*5);words.splice(i,1);buf='';done++;api.beep(1000,.06,'sine',.05);if(done%5===0)lvl++}
      else if(!words.some(w=>w.t.startsWith(buf))){api.beep(200,.05,'square',.03)}
    }
  };
  this.update=dt=>{
    spawnT-=dt;
    if(spawnT<=0){spawnT=Math.max(.9,2.2-lvl*.15);const t=WORDS[Math.floor(Math.random()*WORDS.length)];words.push({t,x:rr(70,W-220),y:-30,v:30+lvl*9})}
    for(const w of words)w.y+=w.v*dt;
    floorY=H-70;
    for(let i=words.length-1;i>=0;i--){
      if(words[i].y>floorY){words.splice(i,1);lives--;api.beep(160,.3,'sawtooth',.06,70);
        if(lives<=0){api.over('OVERRUN','Words typed: '+done,'Score '+api.getScore());return}}
    }
  };
  this.render=g=>{
    g.strokeStyle='#ff4d6d';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.moveTo(0,floorY);g.lineTo(W,floorY);g.stroke();g.setLineDash([]);
    g.font='800 34px system-ui';g.textAlign='left';
    for(const w of words){const ok=buf.length&&w.t.startsWith(buf);
      g.fillStyle=ok?'#39e6c3':'#fff';g.fillText(w.t,w.x,w.y+24)}
    g.fillStyle='#1a2238';rnd(150,H-58,600,48,10);g.fill();
    g.fillStyle='#39e6c3';g.font='800 26px ui-monospace,monospace';g.textAlign='center';g.fillText(buf+'|',W/2,H-24);
    g.fillStyle='#fff';g.font='800 16px system-ui';g.textAlign='left';g.fillText('Lives '+'♥'.repeat(Math.max(0,lives)),16,28);
    g.textAlign='right';g.fillText('Level '+lvl+'   Typed '+done,W-16,28);g.textAlign='left';
  };
 }});


/* ---- MINESWEEPER ---- */
reg({id:'mines',name:'Minesweeper',genre:'Puzzle',emoji:'💣',tag:'puzzle',bg:'#0d1420',
 desc:'Clear the field without hitting a mine. Numbers tell you how many mines touch each square.',
 hint:'Click to reveal. Press F to switch to flag mode, then click squares to flag them.',
 make(api){
  const C=12,RW=8,CS=64,OX=(W-C*CS)/2,OY=50,MINES=14;
  let cells,first,flagMode,over;
  function reset(){cells=Array.from({length:C*RW},()=>({m:false,o:false,f:false,n:0}));first=true;flagMode=false;over=false;api.setScore(0)}
  this.start=reset;
  function place(safe){
    let n=0;while(n<MINES){const i=Math.floor(Math.random()*C*RW);if(i===safe||cells[i].m)continue;cells[i].m=true;n++}
    for(let i=0;i<C*RW;i++){const x=i%C,y=(i/C)|0;let k=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if((dx||dy)&&X>=0&&Y>=0&&X<C&&Y<RW&&cells[Y*C+X].m)k++}
      cells[i].n=k}
  }
  function reveal(i){
    if(over)return;const c=cells[i];if(c.o||c.f)return;c.o=true;
    if(c.m){over=true;for(const q of cells)if(q.m)q.o=true;api.over('BOOM!','You hit a mine',' Score '+api.getScore());return}
    api.add(2);
    if(c.n===0){const x=i%C,y=(i/C)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<C&&Y<RW)reveal(Y*C+X)}}
    if(!over&&cells.every(q=>q.m||q.o)){over=true;api.add(200);api.over('CLEARED!','Every safe square found','Score '+api.getScore())}
  }
  this.key=(c,d)=>{if(d&&c==='KeyF')flagMode=!flagMode};
  this.pointer=(x,y,type)=>{
    if(type!=='down'||over)return;
    const cx=Math.floor((x-OX)/CS),cy=Math.floor((y-OY)/CS);if(cx<0||cy<0||cx>=C||cy>=RW)return;
    const i=cy*C+cx;
    if(flagMode){if(!cells[i].o)cells[i].f=!cells[i].f;return}
    if(first){place(i);first=false}
    reveal(i);
  };
  this.update=()=>{};
  const NUMC=['','#4da6ff','#39e6c3','#ff4d6d','#b06dff','#ffb24d','#ff7ac8','#ffe14d','#ffffff'];
  this.render=g=>{
    g.font='bold 26px system-ui';g.textAlign='center';g.textBaseline='middle';
    for(let i=0;i<C*RW;i++){const c=cells[i],x=OX+(i%C)*CS,y=OY+((i/C)|0)*CS;
      g.fillStyle=c.o?'#1a2236':'#2c3d5e';rnd(x+2,y+2,CS-4,CS-4,6);g.fill();
      if(c.o&&c.m){g.fillStyle='#ff3b3b';g.beginPath();g.arc(x+CS/2,y+CS/2,16,0,TAU);g.fill()}
      else if(c.o&&c.n){g.fillStyle=NUMC[c.n];g.fillText(c.n,x+CS/2,y+CS/2+2)}
      else if(!c.o&&c.f){g.fillStyle='#ff4d6d';g.fillText('⚑',x+CS/2,y+CS/2+2)}
    }
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';
    g.fillText('Mines: '+MINES+'   Flag mode: '+(flagMode?'ON (press F)':'off'),OX,30);g.textAlign='left';
  };
 }});

/* ---- LIGHTS OUT ---- */
reg({id:'lightsout',name:'Lights Out',genre:'Puzzle',emoji:'💡',tag:'puzzle',bg:'#0a0a14',
 desc:'Turn off every light. Tapping a square also flips its neighbours. Find the fewest taps.',
 hint:'Click a square to flip it and the squares next to it. Every light off wins.',
 make(api){
  const N=5,CS=86,OX=(W-N*CS)/2,OY=110;
  let on,moves,solved;
  function tap(i){const x=i%N,y=(i/N)|0;for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<N&&Y<N)on[Y*N+X]=!on[Y*N+X]}}
  function reset(){on=Array(N*N).fill(false);for(let k=0;k<12;k++)tap(Math.floor(Math.random()*N*N));moves=0;solved=false;api.setScore(1000)}
  this.start=reset;
  this.pointer=(x,y,type)=>{
    if(type!=='down'||solved)return;
    const cx=Math.floor((x-OX)/CS),cy=Math.floor((y-OY)/CS);if(cx<0||cy<0||cx>=N||cy>=N)return;
    tap(cy*N+cx);moves++;api.beep(500+moves*8,.06,'sine',.04);api.setScore(Math.max(0,1000-moves*10));
    if(on.every(v=>!v)){solved=true;api.over('SOLVED!','In '+moves+' taps','Score '+api.getScore())}
  };
  this.update=()=>{};
  this.render=g=>{
    for(let i=0;i<N*N;i++){const x=OX+(i%N)*CS,y=OY+((i/N)|0)*CS;
      g.fillStyle=on[i]?'#ffe14d':'#1c2238';g.save();if(on[i]){g.shadowColor='#ffe14d';g.shadowBlur=18}
      rnd(x+5,y+5,CS-10,CS-10,12);g.fill();g.restore()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Taps: '+moves,W/2,70);g.textAlign='left';
  };
 }});

/* ---- SLIDING PUZZLE (15-puzzle) ---- */
reg({id:'slide15',name:'Sliding 15',genre:'Puzzle',emoji:'🔢',tag:'puzzle',bg:'#0f1424',
 desc:'Slide the numbered tiles into order. The blank space is your only way to move.',
 hint:'Click a tile next to the empty square to slide it. Arrange 1–15 in order.',
 make(api){
  const N=4,CS=110,OX=(W-N*CS)/2,OY=70;
  let t,moves,done;
  const blank=()=>t.indexOf(0);
  function reset(){t=[];for(let i=1;i<N*N;i++)t.push(i);t.push(0);
    // shuffle by random legal slides so the puzzle is always solvable
    let b=N*N-1;for(let k=0;k<200;k++){const x=b%N,y=(b/N)|0;const opts=[];if(x>0)opts.push(b-1);if(x<N-1)opts.push(b+1);if(y>0)opts.push(b-N);if(y<N-1)opts.push(b+N);
      const nb=opts[Math.floor(Math.random()*opts.length)];t[b]=t[nb];t[nb]=0;b=nb}
    moves=0;done=false;api.setScore(500)}
  this.start=reset;
  this.pointer=(x,y,type)=>{
    if(type!=='down'||done)return;
    const cx=Math.floor((x-OX)/CS),cy=Math.floor((y-OY)/CS);if(cx<0||cy<0||cx>=N||cy>=N)return;
    const i=cy*N+cx,b=blank();
    const adj=Math.abs(i%N-b%N)+Math.abs(((i/N)|0)-((b/N)|0))===1;
    if(!adj)return;
    t[b]=t[i];t[i]=0;moves++;api.beep(600,.05,'sine',.04);api.setScore(Math.max(0,500-moves*2));
    if(t.every((v,k)=>v===(k+1)%(N*N))){done=true;api.over('SOLVED!','In '+moves+' moves','Score '+api.getScore())}
  };
  this.update=()=>{};
  this.render=g=>{
    for(let i=0;i<N*N;i++){const v=t[i];if(!v)continue;const x=OX+(i%N)*CS,y=OY+((i/N)|0)*CS;
      g.fillStyle='#2b4a7a';rnd(x+4,y+4,CS-8,CS-8,14);g.fill();
      g.fillStyle='#fff';g.font='800 40px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x+CS/2,y+CS/2+2)}
    g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle='#8da0c0';g.font='700 16px system-ui';g.fillText('Moves: '+moves,OX,OY-18);
  };
 }});

/* ---- CONNECT FOUR (2P local) ---- */
reg({id:'connect4',name:'Connect Four',genre:'2-Player Strategy',emoji:'🔴',tag:'2player',bg:'#0b1224',
 desc:'Drop discs into columns. First to line up four wins. Red goes first.',
 hint:'Click a column to drop your disc. Red and yellow take turns.',
 make(api){
  const CW=7,RH=6,CS=90,OX=(W-CW*CS)/2,OY=90;
  let b,turn,over;
  function reset(){b=Array(CW*RH).fill(0);turn=1;over=false;api.setScore(0)}
  this.start=reset;
  function winner(){
    const D=[[1,0],[0,1],[1,1],[1,-1]];
    for(let y=0;y<RH;y++)for(let x=0;x<CW;x++){const v=b[y*CW+x];if(!v)continue;
      for(const[dx,dy]of D){let k=1;while(k<4){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>=CW||Y>=RH||b[Y*CW+X]!==v)break;k++}if(k===4)return v}}
    return b.every(v=>v)?3:0;
  }
  this.pointer=(x,y,type)=>{
    if(type!=='down'||over)return;
    const c=Math.floor((x-OX)/CS);if(c<0||c>=CW)return;
    let r=RH-1;while(r>=0&&b[r*CW+c])r--;if(r<0)return;
    b[r*CW+c]=turn;api.beep(turn===1?400:600,.08,'sine',.05);
    const w=winner();
    if(w){over=true;api.add(100);
      if(w===3)api.over('DRAW!','Board full','Score '+api.getScore());
      else api.over((w===1?'RED':'YELLOW')+' WINS!','Four in a row','Score '+api.getScore())}
    else turn=3-turn;
  };
  this.update=()=>{};
  this.render=g=>{
    g.fillStyle='#1c4fbf';rnd(OX-12,OY-12,CW*CS+24,RH*CS+24,18);g.fill();
    for(let y=0;y<RH;y++)for(let x=0;x<CW;x++){const v=b[y*CW+x];g.fillStyle=v===1?'#ff4d6d':v===2?'#ffe14d':'#0b1224';
      g.beginPath();g.arc(OX+x*CS+CS/2,OY+y*CS+CS/2,CS/2-8,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';
    g.fillText(over?'':'Turn: '+(turn===1?'RED':'YELLOW'),W/2,OY-24);g.textAlign='left';
  };
 }});

/* ---- REACTION TEST ---- */
reg({id:'reaction',name:'Reaction Test',genre:'Reflex',emoji:'⚡',tag:'arcade',bg:'#0b1020',
 desc:'Wait for the screen to turn green, then click as fast as you can. Five rounds, fastest wins.',
 hint:'Click when the screen turns GREEN. Clicking too early costs you the round.',
 make(api){
  let phase,t,rounds,times,goT;
  function reset(){phase='wait';t=0;rounds=0;times=[];goT=0;api.setScore(0);next()}
  this.start=reset;
  function next(){phase='wait';t=1+Math.random()*3}
  this.update=dt=>{
    if(phase==='wait'){t-=dt;if(t<=0){phase='go';goT=performance.now()}}
  };
  this.pointer=(x,y,type)=>{
    if(type!=='down')return;
    if(phase==='wait'){phase='early';t=1.2;times.push(null);rounds++;api.beep(160,.2,'sawtooth',.05,80);if(rounds>=5)finish();else t=1.2;return}
    if(phase==='go'){const ms=Math.round(performance.now()-goT);times.push(ms);rounds++;api.add(Math.max(0,1000-ms));api.beep(900,.1,'sine',.05);
      if(rounds>=5)finish();else next();return}
    if(phase==='early'){if(t<=0)next()}
  };
  function finish(){const ok=times.filter(v=>v!==null);const best=ok.length?Math.min(...ok):0;
    api.over('ROUNDS DONE',ok.length?'Best '+best+' ms · Average '+Math.round(ok.reduce((a,b)=>a+b,0)/ok.length)+' ms':'Too early every time!','Score '+api.getScore())}
  this.update=dt=>{
    if(phase==='wait'){t-=dt;if(t<=0){phase='go';goT=performance.now()}}
    else if(phase==='early'){t-=dt;if(t<=0){phase='wait';next()}}
  };
  this.render=g=>{
    const colour=phase==='go'?'#2bbf6a':phase==='early'?'#c0314a':'#1c2238';
    g.fillStyle=colour;g.fillRect(0,0,W,H);
    g.fillStyle='#fff';g.font='900 40px system-ui';g.textAlign='center';
    g.fillText(phase==='go'?'CLICK!':phase==='early'?'Too early!':'Wait for green…',W/2,H/2);
    g.font='700 18px system-ui';g.fillText('Round '+Math.min(5,rounds+1)+' of 5',W/2,H/2+40);g.textAlign='left';
  };
 }});

/* ---- AIM TRAINER ---- */
reg({id:'aim',name:'Aim Trainer',genre:'Aim',emoji:'🎯',tag:'shooter',bg:'#0a0f18',
 desc:'Targets pop up all over the arena. Hit as many as you can in 30 seconds before they fade.',
 hint:'Click the targets before they shrink away. Bigger, faster targets score more.',
 make(api){
  let targets,left,hits,misses,spawnT;
  function reset(){targets=[];left=30;hits=0;misses=0;spawnT=0;api.setScore(0)}
  this.start=reset;
  function spawn(){targets.push({x:rr(80,W-80),y:rr(110,H-80),r:44,life:1.6+Math.random()*.8,max:0})}
  this.update=dt=>{
    left-=dt;if(left<=0){api.over('TIME!','Hits '+hits+' · Misses '+misses+' · Accuracy '+Math.round(hits/Math.max(1,hits+misses)*100)+'%','Score '+api.getScore());return}
    spawnT-=dt;if(spawnT<=0&&targets.length<4){spawn();spawnT=.5+Math.random()*.4}
    for(const t of targets){t.life-=dt;t.max=Math.max(t.max,t.life)}
    for(let i=targets.length-1;i>=0;i--){if(targets[i].life<=0){targets.splice(i,1);misses++}}
  };
  this.pointer=(x,y,type)=>{
    if(type!=='down')return;
    for(let i=targets.length-1;i>=0;i--){const t=targets[i];if(Math.hypot(x-t.x,y-t.y)<t.r*(t.life/1.6)+4){targets.splice(i,1);hits++;api.add(Math.round(50+t.life*40));api.beep(800,.05,'sine',.05);return}}
    misses++;api.beep(200,.05,'square',.03);
  };
  this.render=g=>{
    for(const t of targets){const k=clamp(t.life/1.6,.2,1);
      g.fillStyle='#ff4d6d';g.beginPath();g.arc(t.x,t.y,t.r*k,0,TAU);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(t.x,t.y,t.r*k*.6,0,TAU);g.fill();
      g.fillStyle='#ff4d6d';g.beginPath();g.arc(t.x,t.y,t.r*k*.25,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Time: '+Math.ceil(left)+'s   Hits: '+hits,16,30);g.textAlign='left';
  };
 }});

/* ---- COLOR MATCH (Stroop) ---- */
reg({id:'stroop',name:'Color Match',genre:'Reflex',emoji:'🌈',tag:'brain',bg:'#0c0f1c',
 desc:'The word says one colour but is painted another. Tap the PAINT colour, not the word.',
 hint:'Click the button that matches the colour the word is WRITTEN in. 30 seconds.',
 make(api){
  const NAMES=['RED','GREEN','BLUE','YELLOW'],HEX=['#ff4d6d','#2bbf6a','#4da6ff','#ffe14d'];
  let word,ink,left,score,streak;
  const BW=190,BH=70,BY=440,BX=i=>(W-4*BW-3*20)/2+i*(BW+20);
  function newQ(){word=Math.floor(Math.random()*4);ink=word;while(ink===word)ink=Math.floor(Math.random()*4);
    // half the time the ink matches the word so the colour name alone is not enough
    if(Math.random()<.4)ink=word}
  function reset(){left=30;score=0;streak=0;newQ();api.setScore(0)}
  this.start=reset;
  this.update=dt=>{left-=dt;if(left<=0)api.over('TIME!','Correct: '+score,'Score '+api.getScore())};
  this.pointer=(x,y,type)=>{
    if(type!=='down')return;
    for(let i=0;i<4;i++){if(x>BX(i)&&x<BX(i)+BW&&y>BY&&y<BY+BH){
      if(i===ink){score++;streak++;api.add(10+streak*2);api.beep(800,.05,'sine',.04)}else{streak=0;api.beep(180,.1,'square',.04)}
      newQ();return}}
  };
  this.render=g=>{
    g.fillStyle='#fff';g.font='900 110px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=HEX[ink];g.fillText(NAMES[word],W/2,250);
    g.font='700 18px system-ui';g.fillStyle='#8da0c0';g.fillText('Time '+Math.ceil(left)+'s   Correct '+score+'   Streak '+streak,W/2,130);
    g.textBaseline='alphabetic';
    for(let i=0;i<4;i++){g.fillStyle=HEX[i];rnd(BX(i),BY,BW,BH,16);g.fill();g.fillStyle='#0c0f1c';g.font='800 20px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(NAMES[i],BX(i)+BW/2,BY+BH/2);g.textBaseline='alphabetic'}
    g.textAlign='left';
  };
 }});

/* ---- MATH BLITZ ---- */
reg({id:'mathblitz',name:'Math Blitz',genre:'Brain Training',emoji:'➕',tag:'brain',bg:'#0b1020',
 desc:'Solve as many sums as you can in 60 seconds. Harder sums are worth more.',
 hint:'Type the answer with the number keys and press Enter. Backspace fixes mistakes.',
 make(api){
  let left,q,ans,buf,score,right,wrong,diff;
  function newQ(){const ops=['+','-','×'];const op=ops[Math.floor(Math.random()*(diff>=2?3:2))];
    let a=1+Math.floor(Math.random()*(diff*6+5)),b=1+Math.floor(Math.random()*(diff*6+5));
    if(op==='-'&&b>a)[a,b]=[b,a];
    ans=op==='+'?a+b:op==='-'?a-b:a*b;q=a+' '+op+' '+b;buf=''}
  function reset(){left=60;score=0;right=0;wrong=0;diff=1;newQ();api.setScore(0)}
  this.start=reset;
  this.update=dt=>{left-=dt;diff=1+Math.min(3,Math.floor((60-left)/15));if(left<=0)api.over('TIME!','Right '+right+' · Wrong '+wrong,'Score '+api.getScore())};
  this.key=(c,d)=>{
    if(!d)return;
    const digit=c.startsWith('Digit')?c.slice(5):c.startsWith('Numpad')&&c.length===7?c.slice(6):null;
    if(digit!==null&&/^[0-9]$/.test(digit)){if(buf.length<5)buf+=digit;return}
    if(c==='Backspace'){buf=buf.slice(0,-1);return}
    if(c==='Minus'&&buf===''){buf='-';return}
    if(c==='Enter'&&buf!==''){
      if(parseInt(buf,10)===ans){right++;score+=10+diff*5;api.add(10+diff*5);api.beep(900,.06,'sine',.05)}
      else{wrong++;api.beep(180,.15,'square',.04)}
      newQ();
    }
  };
  this.render=g=>{
    g.fillStyle='#fff';g.font='900 80px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillText(q+' = '+(buf===''?'?':buf),W/2,H/2-30);
    g.font='700 20px system-ui';g.fillStyle='#8da0c0';g.fillText('Time '+Math.ceil(left)+'s   Right '+right+'   Wrong '+wrong,W/2,H/2+60);
    g.fillText('Type the answer, then press Enter',W/2,H/2+95);
    g.textBaseline='alphabetic';g.textAlign='left';
  };
 }});

/* ---- BATTLESHIP vs CPU ---- */
reg({id:'battleship',name:'Battleship',genre:'Strategy',emoji:'🚢',tag:'strategy',bg:'#071522',
 desc:'Sink the CPU fleet before it sinks yours. Your fleet is on the left, the enemy waters on the right.',
 hint:'Click a square on the enemy grid (right) to fire. The CPU fires back on your grid.',
 make(api){
  const N=8,CS=46,LX=70,RX=W-70-N*CS,GY=120;
  const SHIPS=[5,4,3,3,2];
  let mine,theirs,myShots,cpuShots,over,msg;
  function place(){const g=Array(N*N).fill(0);
    for(const L of SHIPS){let ok=false;while(!ok){const h=Math.random()<.5;const x=Math.floor(Math.random()*(h?N-L+1:N)),y=Math.floor(Math.random()*(h?N:N-L+1));
      const cells=[];for(let k=0;k<L;k++)cells.push(h?(y*N+x+k):((y+k)*N+x));
      if(cells.every(c=>!g[c])){cells.forEach(c=>g[c]=1);ok=true}}}
    return g}
  function reset(){mine=place();theirs=place();myShots=Array(N*N).fill(0);cpuShots=Array(N*N).fill(0);over=false;msg='Your turn: fire at the enemy grid';api.setScore(0)}
  this.start=reset;
  const left=g=>g.filter(v=>v===1).length;
  this.pointer=(x,y,type)=>{
    if(type!=='down'||over)return;
    const cx=Math.floor((x-RX)/CS),cy=Math.floor((y-GY)/CS);
    if(cx<0||cy<0||cx>=N||cy>=N)return;
    const i=cy*N+cx;if(myShots[i])return;
    myShots[i]=1;
    if(theirs[i]===1){theirs[i]=2;api.add(50);msg='HIT!';api.beep(700,.15,'sawtooth',.06,120)}
    else{msg='Miss';api.beep(300,.08,'sine',.04)}
    if(left(theirs)===0){over=true;api.over('YOU WIN!','The enemy fleet is sunk','Score '+api.getScore());return}
    // CPU answers
    let j;do{j=Math.floor(Math.random()*N*N)}while(cpuShots[j]);cpuShots[j]=1;
    if(mine[j]===1){mine[j]=2;msg+'';if(left(mine)===0){over=true;api.over('DEFEAT','Your fleet was sunk','Score '+api.getScore())}}
  };
  this.update=()=>{};
  function grid(g,b,ox,hide,shots){
    for(let i=0;i<N*N;i++){const x=ox+(i%N)*CS,y=GY+((i/N)|0)*CS;
      g.fillStyle='#0f3a5a';g.fillRect(x,y,CS-2,CS-2);
      const v=b[i];
      if(v===2){g.fillStyle='#ff4d6d';g.beginPath();g.arc(x+CS/2,y+CS/2,CS/4,0,TAU);g.fill()}
      else if(v===1&&!hide){g.fillStyle='#8da0c0';g.fillRect(x+6,y+6,CS-14,CS-14)}
      else if(shots[i]&&v===0){g.fillStyle='#4da6ff';g.beginPath();g.arc(x+CS/2,y+CS/2,5,0,TAU);g.fill()}
    }
  }
  this.render=g=>{
    g.fillStyle='#fff';g.font='800 18px system-ui';g.textAlign='center';
    g.fillText('YOUR FLEET',LX+N*CS/2,GY-22);g.fillText('ENEMY WATERS',RX+N*CS/2,GY-22);
    grid(g,mine,LX,false,cpuShots);grid(g,theirs,RX,true,myShots);
    g.fillStyle='#ffe14d';g.font='700 20px system-ui';g.fillText(msg,W/2,H-40);g.textAlign='left';
  };
 }});

/* ---- AIR HOCKEY (2P local) ---- */
reg({id:'airhockey',name:'Air Hockey',genre:'2-Player Sports',emoji:'🏒',tag:'2player',bg:'#0a1a24',
 desc:'Smack the puck into the other goal. Left player uses W/S, right player uses the arrow keys. First to 7.',
 hint:'Left: W/A/S/D. Right: arrow keys. Keep the puck out of your goal.',
 make(api){
  const GW=180,PR=34,PKR=16;
  let p1,p2,puck,s1,s2,keys2={};
  function serve(dir){puck={x:W/2,y:H/2,vx:dir*260,vy:rr(-120,120)};p1={x:90,y:H/2};p2={x:W-90,y:H/2}}
  function reset(){s1=0;s2=0;serve(R()<.5?1:-1);api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{keys2[c]=d};
  this.pointer=()=>{};
  this.update=dt=>{
    const sp=420*dt;
    if(keys2.KeyW)p1.y-=sp;if(keys2.KeyS)p1.y+=sp;if(keys2.KeyA)p1.x-=sp;if(keys2.KeyD)p1.x+=sp;
    if(keys2.ArrowUp)p2.y-=sp;if(keys2.ArrowDown)p2.y+=sp;if(keys2.ArrowLeft)p2.x-=sp;if(keys2.ArrowRight)p2.x+=sp;
    p1.x=clamp(p1.x,PR,W/2-PR);p2.x=clamp(p2.x,W/2+PR,W-PR);p1.y=clamp(p1.y,PR,H-PR);p2.y=clamp(p2.y,PR,H-PR);
    puck.x+=puck.vx*dt;puck.y+=puck.vy*dt;puck.vx*=.999;puck.vy*=.999;
    if(puck.y<PKR){puck.y=PKR;puck.vy=Math.abs(puck.vy)}if(puck.y>H-PKR){puck.y=H-PKR;puck.vy=-Math.abs(puck.vy)}
    const inGoalY=puck.y>H/2-GW/2&&puck.y<H/2+GW/2;
    if(puck.x<PKR&&!inGoalY){puck.x=PKR;puck.vx=Math.abs(puck.vx)}
    if(puck.x>W-PKR&&!inGoalY){puck.x=W-PKR;puck.vx=-Math.abs(puck.vx)}
    for(const p of[p1,p2]){const dx=puck.x-p.x,dy=puck.y-p.y,d=Math.hypot(dx,dy);
      if(d<PR+PKR&&d>0){const nx=dx/d,ny=dy/d;puck.x=p.x+nx*(PR+PKR);puck.y=p.y+ny*(PR+PKR);
        const vn=puck.vx*nx+puck.vy*ny;if(vn<0){puck.vx-=2*vn*nx;puck.vy-=2*vn*ny}puck.vx+=nx*120;puck.vy+=ny*120;api.beep(500,.04,'sine',.03)}}
    const sp2=Math.hypot(puck.vx,puck.vy);if(sp2>900){puck.vx*=900/sp2;puck.vy*=900/sp2}
    if(puck.x<-PKR){s2++;api.add(100);if(s2>=7){api.over('RIGHT WINS!',s2+' – '+s1,'Score '+api.getScore())}else serve(1);}
    if(puck.x>W+PKR){s1++;api.add(100);if(s1>=7){api.over('LEFT WINS!',s1+' – '+s2,'Score '+api.getScore())}else serve(-1);}
  };
  this.render=g=>{
    g.strokeStyle='#ffffff30';g.lineWidth=3;g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.stroke();
    g.strokeStyle='#4da6ff';g.lineWidth=6;g.beginPath();g.moveTo(0,H/2-GW/2);g.lineTo(0,H/2+GW/2);g.stroke();
    g.strokeStyle='#ff4d6d';g.beginPath();g.moveTo(W,H/2-GW/2);g.lineTo(W,H/2+GW/2);g.stroke();
    g.fillStyle='#4da6ff';g.beginPath();g.arc(p1.x,p1.y,PR,0,TAU);g.fill();
    g.fillStyle='#ff4d6d';g.beginPath();g.arc(p2.x,p2.y,PR,0,TAU);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(puck.x,puck.y,PKR,0,TAU);g.fill();
    g.font='900 60px system-ui';g.fillStyle='#ffffff40';g.textAlign='center';g.fillText(s1,W/2-80,90);g.fillText(s2,W/2+80,90);g.textAlign='left';
  };
 }});

/* ---- TANK BATTLE (2P local) ---- */
reg({id:'tanks',name:'Tank Battle',genre:'2-Player Shooter',emoji:'🛡️',tag:'2player',bg:'#1a2010',
 desc:'Top-down tank duel. Dodge, bounce your shots off walls, and blast your rival. First to 5 rounds wins.',
 hint:'P1: WASD move, F fire.  P2: arrow keys move, Enter fire. Shots bounce once off walls.',
 make(api){
  const CS=40,CW=W/CS|0,CH=(H-60)/CS|0;
  let wall,t1,t2,bullets,round,w1,w2,over,hold={};
  function mkWalls(){wall=Array(CW*CH).fill(0);for(let i=0;i<22;i++){const x=2+Math.floor(Math.random()*(CW-4)),y=2+Math.floor(Math.random()*(CH-4));wall[y*CW+x]=1;if(Math.random()<.5)wall[y*CW+x+1]=1}
    for(let x=0;x<CW;x++){wall[x]=1;wall[(CH-1)*CW+x]=1}for(let y=0;y<CH;y++){wall[y*CW]=1;wall[y*CW+CW-1]=1}
    for(const[x,y]of[[1,CH/2|0],[CW-2,CH/2|0]])wall[y*CW+x]=0;}
  function free(x,y){const c=Math.floor(x/CS),r=Math.floor(y/CS);return c>=0&&r>=0&&c<CW&&r<CH&&!wall[r*CW+c]}
  function newRound(){mkWalls();t1={x:CS*1.5,y:CS*(CH/2),a:0,cd:0,hp:1};t2={x:W-CS*1.5,y:CS*(CH/2),a:Math.PI,cd:0,hp:1};bullets=[];over=false}
  function reset(){round=1;w1=0;w2=0;api.setScore(0);newRound()}
  this.start=reset;
  this.key=(c,d)=>{hold[c]=d;if(!d)return;
    if(c==='KeyF')fire(t1,1);if(c==='Enter')fire(t2,2)};
  function fire(t,who){if(t.cd>0||!t.hp||over)return;t.cd=.5;api.beep(200,.08,'square',.04);
    bullets.push({x:t.x+Math.cos(t.a)*22,y:t.y+Math.sin(t.a)*22,vx:Math.cos(t.a)*420,vy:Math.sin(t.a)*420,bounce:1,who})}
  this.pointer=()=>{};
  this.update=dt=>{
    if(over)return;
    for(const[t,up,dn,lf,rt,ccw,cw]of[[t1,'KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE'],[t2,'ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftRight','ControlRight']]){
      if(!t.hp)continue;
      t.cd-=dt;const ms=130*dt,rs=2.6*dt;
      if(hold[lf])t.a-=rs;if(hold[rt])t.a+=rs;
      let dx=0,dy=0;if(hold[up])dy-=1;if(hold[dn])dy+=1;
      if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l}
      if(hold[up]){const nx=t.x+Math.cos(t.a)*ms,ny=t.y+Math.sin(t.a)*ms;if(free(nx,t.y))t.x=nx;if(free(t.x,ny))t.y=ny}
      if(hold[dn]){const nx=t.x-Math.cos(t.a)*ms*.6,ny=t.y-Math.sin(t.a)*ms*.6;if(free(nx,t.y))t.x=nx;if(free(t.x,ny))t.y=ny}
    }
    for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];
      const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt;
      if(!free(nx,b.y)){b.vx=-b.vx;b.bounce--}if(!free(b.x,ny)){b.vy=-b.vy;b.bounce--}
      b.x+=b.vx*dt;b.y+=b.vy*dt;
      for(const t of[t1,t2]){if(t.hp&&Math.hypot(b.x-t.x,b.y-t.y)<16&&!(b.who===(t===t1?1:2)&&b.bounce===1)){t.hp=0;bullets.splice(i,1);
        if(t===t1)w2++;else w1++;api.add(100);
        if(w1>=5||w2>=5){over=true;api.over(w1>=5?'PLAYER 1 WINS!':'PLAYER 2 WINS!',w1+' – '+w2,'Score '+api.getScore())}
        else{over=true;setTimeout(()=>{if(w1<5&&w2<5)newRound()},1200)}
        break}}
      if(!bullets[i])continue;
      if(b.bounce<0||b.x<0||b.y<0||b.x>W||b.y>H)bullets.splice(i,1);
    }
  };
  this.render=g=>{
    for(let r=0;r<CH;r++)for(let c=0;c<CW;c++){if(wall[r*CW+c]){g.fillStyle='#5a4a30';g.fillRect(c*CS,r*CS,CS,CS);g.fillStyle='#4a3c26';g.fillRect(c*CS+4,r*CS+4,CS-8,CS-8)}}
    for(const[t,col]of[[t1,'#39e6c3'],[t2,'#ff4d6d']]){if(!t.hp)continue;
      g.save();g.translate(t.x,t.y);g.rotate(t.a);g.fillStyle=col;g.fillRect(-16,-14,32,28);g.fillStyle='#222';g.fillRect(8,-4,18,8);g.restore();
      g.fillStyle=col;g.beginPath();g.arc(t.x,t.y,6,0,TAU);g.fill()}
    g.fillStyle='#ffe14d';for(const b of bullets){g.beginPath();g.arc(b.x,b.y,4,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('P1 '+w1+'  –  '+w2+' P2',W/2,30);g.textAlign='left';
  };
 }});

/* ---- SPACE SHOOTER ---- */
reg({id:'spaceshoot',name:'Star Defender',genre:'Shooter',emoji:'🛸',tag:'shooter',bg:'#04040c',
 desc:'Hold fire and sweep the sky. Waves of alien ships come down faster every round.',
 hint:'Arrow keys or mouse to move. Space or click to fire. Don’t let a ship reach the bottom.',
 make(api){
  let ship,shots,foes,fireCd,wave,lives,spawnT,mouseX;
  let fire=false;
  function reset(){ship={x:W/2};shots=[];foes=[];fireCd=0;wave=1;lives=3;spawnT=0;api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(c==='Space')fire=d};
  this.pointer=(x,y,type)=>{if(type==='down')fire=true;if(type==='up')fire=false;if(type!=='up')mouseX=x};
  this.update=dt=>{
    if(keys_arrow('ArrowLeft'))ship.x-=380*dt;if(keys_arrow('ArrowRight'))ship.x+=380*dt;
    if(mouseX!==undefined&&Math.abs(mouseX-ship.x)>4)ship.x+=clamp(mouseX-ship.x,-400*dt,400*dt);
    ship.x=clamp(ship.x,30,W-30);
    fireCd-=dt;if(fire&&fireCd<=0){fireCd=.22;shots.push({x:ship.x,y:H-70});api.beep(900,.04,'square',.03)}
    spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.35,1.4-wave*.08);foes.push({x:rr(40,W-40),y:-30,hp:wave>4&&Math.random()<.3?2:1,vx:rr(-40,40)+wave*3})}
    for(const s of shots)s.y-=620*dt;shots=shots.filter(s=>s.y>-10);
    for(const f of foes){f.y+=(70+wave*12)*dt;f.x+=f.vx*dt;if(f.x<30||f.x>W-30)f.vx*=-1}
    for(let i=foes.length-1;i>=0;i--){const f=foes[i];
      for(let j=shots.length-1;j>=0;j--){const s=shots[j];if(Math.abs(s.x-f.x)<24&&Math.abs(s.y-f.y)<22){shots.splice(j,1);f.hp--;if(f.hp<=0){api.add(10*wave);foes.splice(i,1);break}}}
      if(f&&f.y>H-40){foes.splice(i,1);lives--;api.beep(160,.3,'sawtooth',.05,70);if(lives<=0){api.over('OVERRUN','Wave '+wave,'Score '+api.getScore());return}}}
    if(foes.length===0&&spawnT>0){wave++;api.add(100*wave);spawnT=1.5}
  };
  const keys_arrow=c=>!!api.keys[c];
  this.render=g=>{
    g.fillStyle='#ffffff';for(let i=0;i<40;i++){g.globalAlpha=.2+(i%5)*.1;g.fillRect((i*137+performance.now()/30)%W,(i*53)%H,2,2)}g.globalAlpha=1;
    g.fillStyle='#39e6c3';g.beginPath();g.moveTo(ship.x,H-60);g.lineTo(ship.x-26,H-22);g.lineTo(ship.x+26,H-22);g.closePath();g.fill();
    g.fillStyle='#fff';for(const s of shots)g.fillRect(s.x-2,s.y,4,14);
    for(const f of foes){g.fillStyle=f.hp>1?'#b06dff':'#ff4d6d';g.beginPath();g.ellipse(f.x,f.y,22,14,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(f.x-6,f.y-3,4,4);g.fillRect(f.x+2,f.y-3,4,4)}
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Lives '+'♥'.repeat(Math.max(0,lives)),16,28);
    g.textAlign='right';g.fillText('Wave '+wave,W-16,28);g.textAlign='left';
  };
 }});

/* ---- PLATFORMER ---- */
reg({id:'platformer',name:'Sky Hopper',genre:'Platformer',emoji:'🏃',tag:'arcade',bg:'#10182a',
 desc:'Run and jump across floating platforms to reach the golden flag. Collect coins on the way.',
 hint:'Arrow keys / WASD to run, Up / W / Space to jump. Reach the flag to win.',
 make(api){
  const LEVELS=[
    {plats:[[0,520,900,40],[150,420,160,16],[400,340,160,16],[640,260,160,16],[380,180,120,16],[60,200,140,16]],coins:[[200,390],[450,310],[700,230],[430,150]],start:[40,470],flag:[820,220]},
    {plats:[[0,520,300,40],[360,470,120,16],[540,400,120,16],[720,330,120,16],[520,250,110,16],[300,190,110,16],[90,140,130,16],[700,130,150,16]],coins:[[400,440],[570,370],[760,300],[540,220],[120,110]],start:[40,470],flag:[740,90]}
  ];
  let lv,p,coins,level,hits;
  function load(n){level=n;const L=LEVELS[n];lv=L;p={x:L.start[0],y:L.start[1],vx:0,vy:0,ground:false,w:24,h:34};coins=L.coins.map(c=>({x:c[0],y:c[1],got:false}))}
  function reset(){hits=0;load(0);api.setScore(0)}
  this.start=reset;
  let jump=false;
  this.key=(c,d)=>{if((c==='ArrowUp'||c==='KeyW'||c==='Space')&&d)jump=true};
  this.pointer=(x,y,type)=>{if(type==='down')jump=true};
  this.update=dt=>{
    const left=keys_on('ArrowLeft','KeyA'),right=keys_on('ArrowRight','KeyD');
    p.vx=((right?1:0)-(left?1:0))*230;
    if(jump&&p.ground){p.vy=-520;p.ground=false}jump=false;
    p.vy+=1400*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.ground=false;
    for(const q of lv.plats){const[x,y,w,h]=q;
      if(p.x+p.w>x&&p.x<x+w&&p.y+p.h>y&&p.y+p.h<y+h+18&&p.vy>=0){p.y=y-p.h;p.vy=0;p.ground=true}}
    if(p.x<0)p.x=0;if(p.x>W-p.w)p.x=W-p.w;
    if(p.y>H){hits++;load(level);api.add(-0);api.beep(160,.3,'sawtooth',.05,70)}
    for(const c of coins)if(!c.got&&Math.abs(c.x-(p.x+p.w/2))<22&&Math.abs(c.y-(p.y+p.h/2))<26){c.got=true;api.add(25);api.beep(1200,.08,'sine',.04)}
    const[fx,fy]=lv.flag;
    if(Math.abs(p.x+p.w/2-fx)<26&&Math.abs(p.y-fy)<40){
      api.add(200);
      if(level<LEVELS.length-1)load(level+1);
      else api.over('YOU MADE IT!','Both levels cleared','Score '+api.getScore())}
  };
  const keys_on=(a,b)=>!!(api.keys[a]||api.keys[b]);
  this.render=g=>{
    g.fillStyle='#2a3a5e';for(const[x,y,w,h]of lv.plats)rnd(x,y,w,h,6),g.fill();
    g.fillStyle='#ffd23a';for(const c of coins)if(!c.got){g.beginPath();g.arc(c.x,c.y,9,0,TAU);g.fill()}
    g.fillStyle='#ffe14d';g.fillRect(lv.flag[0],lv.flag[1]-60,4,60);g.fillStyle='#ff4d6d';g.fillRect(lv.flag[0]+4,lv.flag[1]-60,26,16);
    g.fillStyle='#39e6c3';rnd(p.x,p.y,p.w,p.h,5);g.fill();g.fillStyle='#fff';g.fillRect(p.x+p.w-10,p.y+8,6,6);
    g.fillStyle='#fff';g.font='700 16px system-ui';g.fillText('Level '+(level+1)+'/'+LEVELS.length,16,28);
  };
 }});

/* ---- DOODLE HOP ---- */
reg({id:'doodle',name:'Doodle Hop',genre:'Arcade',emoji:'🦘',tag:'arcade',bg:'#0f1a2e',
 desc:'Bounce up an endless tower of platforms. Every platform higher than the last. Don’t fall!',
 hint:'Move the mouse or use ← → to steer. Land on platforms to bounce.',
 make(api){
  let p,plats,top,score,mx;
  function reset(){p={x:W/2,y:H-120,vy:-700};plats=[{x:W/2-50,y:H-70,w:110,h:14}];for(let y=H-170;y>-200;y-=rr(70,110))plats.push({x:rr(20,W-120),y,w:rr(70,110),h:14});top=0;score=0;api.setScore(0)}
  this.start=reset;
  this.key=()=>{};
  this.pointer=(x)=>{mx=x};
  this.update=dt=>{
    if(keys_lr('ArrowLeft'))p.x-=420*dt;if(keys_lr('ArrowRight'))p.x+=420*dt;
    if(mx!==undefined)p.x+=clamp(mx-p.x,-420*dt,420*dt);
    if(p.x<-20)p.x=W+10;if(p.x>W+20)p.x=-10;
    const prev=p.y;p.vy+=1100*dt;p.y+=p.vy*dt;
    if(p.vy>0)for(const q of plats){if(p.x>q.x&&p.x<q.x+q.w&&prev<=q.y&&p.y>=q.y){p.y=q.y;p.vy=-760;api.beep(700,.05,'sine',.04);break}}
    if(p.y<H*.4){const d=H*.4-p.y;p.y=H*.4;top+=d;for(const q of plats)q.y+=d;
      if(top>score){api.add(Math.round(d));score=top}
      for(let i=plats.length-1;i>=0;i--)if(plats[i].y>H)plats.splice(i,1);
      while(plats.length<12){const last=Math.min(...plats.map(q=>q.y));plats.push({x:rr(20,W-120),y:last-rr(70,110),w:rr(70,110),h:14})}}
    if(p.y>H+60){api.over('FELL!','Height '+Math.round(top),'Score '+api.getScore())}
  };
  const keys_lr=c=>!!api.keys[c];
  this.render=g=>{
    g.fillStyle='#4da6ff';for(const q of plats)rnd(q.x,q.y,q.w,q.h,6),g.fill();
    g.fillStyle='#ffe14d';g.beginPath();g.arc(p.x,p.y-12,14,0,TAU);g.fill();g.fillStyle='#222';g.fillRect(p.x-6,p.y-16,4,4);g.fillRect(p.x+4,p.y-16,4,4);
    g.fillStyle='#fff';g.font='700 18px system-ui';g.fillText('Height '+Math.round(top),16,30);
  };
 }});

/* ---- CAVE FLYER ---- */
reg({id:'cave',name:'Cave Flyer',genre:'Arcade',emoji:'🛩️',tag:'arcade',bg:'#081018',
 desc:'Fly a little ship through a cave that twists and narrows. One wall touch and it’s over.',
 hint:'Hold Space or click to climb. Release to drop. Thread the gap.',
 make(api){
  let y,vy,holding,walls,dist,speed;
  const GAP=190;
  function reset(){y=H/2;vy=0;holding=false;dist=0;speed=220;walls=[];let c=H/2;for(let i=0;i<8;i++){const x=W+i*160;c=clamp(c+rr(-90,90),GAP/2+30,H-GAP/2-30);walls.push({x,c})}api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(c==='Space'||c==='ArrowUp'||c==='KeyW')holding=d};
  this.pointer=(x,yy,type)=>{if(type==='down')holding=true;if(type==='up')holding=false};
  this.update=dt=>{
    vy+=(holding?-1500:900)*dt;vy=clamp(vy,-500,500);y+=vy*dt;
    dist+=speed*dt;speed+=dt*6;
    const last=walls[walls.length-1];
    if(last.x<W+200){const c=clamp(last.c+rr(-110,110),GAP/2+30,H-GAP/2-30);walls.push({x:last.x+160,c})}
    for(const w of walls)w.x-=speed*dt;
    while(walls.length&&walls[0].x<-60)walls.shift();
    api.setScore(Math.floor(dist/10));
    if(y<12||y>H-12){api.over('CRASHED!','Distance '+Math.floor(dist/10),'Score '+api.getScore());return}
    for(const w of walls){
      if(Math.abs(w.x-120)<28){if(y-12<w.c-GAP/2||y+12>w.c+GAP/2){api.over('CRASHED!','Distance '+Math.floor(dist/10),'Score '+api.getScore());return}}
    }
  };
  this.render=g=>{
    g.fillStyle='#2a4a3a';for(const w of walls){g.fillRect(w.x,0,56,w.c-GAP/2);g.fillRect(w.x,w.c+GAP/2,56,H-(w.c+GAP/2))}
    g.fillStyle='#39e6c3';g.beginPath();g.moveTo(120+14,y);g.lineTo(120-14,y-10);g.lineTo(120-14,y+10);g.closePath();g.fill();
    if(holding){g.fillStyle='#ffb24d';g.beginPath();g.moveTo(120-14,y-4);g.lineTo(120-26,y);g.lineTo(120-14,y+4);g.fill()}
  };
 }});

/* ---- DODGE ARENA ---- */
reg({id:'dodge',name:'Dodge Arena',genre:'Survival',emoji:'⚪',tag:'arcade',bg:'#0a0f1c',
 desc:'Stay alive. Balls bounce around the arena and speed up over time. Survive as long as you can.',
 hint:'Move with the mouse or the arrow keys. Touching a ball ends the run.',
 make(api){
  let p,balls,t,mx,my;
  function reset(){p={x:W/2,y:H/2};balls=[];for(let i=0;i<3;i++)addBall();t=0;api.setScore(0)}
  this.start=reset;
  function addBall(){const a=Math.random()*TAU,s=140+Math.random()*60;balls.push({x:rr(60,W-60),y:rr(60,H-60),vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:14+Math.random()*10})}
  this.key=()=>{};
  this.pointer=(x,y,type)=>{if(type!=='up'){mx=x;my=y}};
  this.update=dt=>{
    t+=dt;api.setScore(Math.floor(t*10));
    const sp=360*dt;
    if(api.keys.ArrowLeft)p.x-=sp;if(api.keys.ArrowRight)p.x+=sp;if(api.keys.ArrowUp)p.y-=sp;if(api.keys.ArrowDown)p.y+=sp;
    if(mx!==undefined){p.x+=clamp(mx-p.x,-420*dt,420*dt);p.y+=clamp(my-p.y,-420*dt,420*dt)}
    p.x=clamp(p.x,14,W-14);p.y=clamp(p.y,14,H-14);
    if(balls.length<3+Math.floor(t/12))addBall();
    const boost=1+t/40;
    for(const b of balls){b.x+=b.vx*dt*boost;b.y+=b.vy*dt*boost;
      if(b.x<b.r||b.x>W-b.r){b.vx*=-1;b.x=clamp(b.x,b.r,W-b.r)}
      if(b.y<b.r||b.y>H-b.r){b.vy*=-1;b.y=clamp(b.y,b.r,H-b.r)}
      if(Math.hypot(b.x-p.x,b.y-p.y)<b.r+10){api.over('HIT!','Survived '+t.toFixed(1)+' s','Score '+api.getScore());return}}
  };
  this.render=g=>{
    g.fillStyle='#ff4d6d';for(const b of balls){g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill()}
    g.fillStyle='#39e6c3';g.beginPath();g.arc(p.x,p.y,10,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 18px system-ui';g.fillText('Time '+t.toFixed(1)+'s',16,30);
  };
 }});

/* ---- FISHING (timing) ---- */
reg({id:'fishing',name:'Lucky Fishing',genre:'Timing',emoji:'🎣',tag:'arcade',bg:'#0b2a3a',
 desc:'Cast your line and wait for a bite. Tap at exactly the right moment to reel in a fish. Bigger fish = more points.',
 hint:'Click to cast. When the float dips, click again to hook the fish. Don’t pull too early.',
 make(api){
  let state,t,fishSize,catches,lastMsg,bite;
  function reset(){state='idle';catches=0;lastMsg='Click to cast!';api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{
    if(type!=='down')return;
    if(state==='idle'||state==='fail'){state='wait';t=1.5+Math.random()*3.5;lastMsg='Waiting for a bite…';api.beep(400,.1,'sine',.04)}
    else if(state==='wait'){state='early';lastMsg='Too early! The fish got away.';api.beep(160,.2,'square',.04);state='fail'}
    else if(state==='bite'){const q=Math.max(0,1-(performance.now()-bite)/700);const size=Math.round(5+q*40+Math.random()*20);
      state='caught';catches++;api.add(size*2);lastMsg='Caught a '+size+' cm fish!';api.beep(900,.15,'sine',.05);t=1.6}
  };
  this.update=dt=>{
    if(state==='wait'){t-=dt;if(t<=0){state='bite';bite=performance.now()}}
    else if(state==='bite'){if(performance.now()-bite>700){state='fail';lastMsg='The fish swam away…'}}
    else if(state==='caught'){t-=dt;if(t<=0)state='idle'}
  };
  this.render=g=>{
    g.fillStyle='#1d6a8a';g.fillRect(0,260,W,H-260);g.fillStyle='#3a8fb0';for(let i=0;i<8;i++)g.fillRect(40+i*110,300+(i%2)*20,70,4);
    g.strokeStyle='#e8e8e8';g.lineWidth=2;g.beginPath();g.moveTo(W/2,80);g.lineTo(W/2,260);g.stroke();
    const dip=state==='bite'?(performance.now()%200<100?40:20):0;
    g.fillStyle='#ff4d6d';g.beginPath();g.arc(W/2,262+dip,12,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(W/2,248+dip,6,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 22px system-ui';g.textAlign='center';g.fillText(lastMsg,W/2,H-60);
    g.font='600 16px system-ui';g.fillText('Catches: '+catches,W/2,H-30);g.textAlign='left';
  };
 }});

/* ---- BOWLING ---- */
reg({id:'bowling',name:'Ten Pins',genre:'Sports',emoji:'🎳',tag:'arcade',bg:'#1c1a14',
 desc:'Roll the ball down the lane and knock down the pins. Ten frames, one roll each.',
 hint:'Move the mouse left and right to aim. Click to roll. Hit the pins with the strike zone.',
 make(api){
  let aimX,ball,pins,frame,rolls,rollsLeft,score,rolling;
  const PIN=[[0,0],[-22,-38],[22,-38],[-44,-76],[0,-76],[44,-76]].map(([x,y])=>({x:W/2+x*1.4,y:120+(-y)*0.8,up:true}));
  function resetPins(){pins=[[0,0],[-22,-38],[22,-38],[-44,-76],[0,-76],[44,-76],[-66,-114],[-22,-114],[22,-114],[66,-114]].map(([x,y])=>({x:W/2+x*.9,y:110-y*.45,up:true}))}
  function reset(){aimX=W/2;ball=null;frame=1;rolls=0;score=0;rollsLeft=2;rolling=false;resetPins();api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type==='move'||type==='down')aimX=clamp(x,W/2-200,W/2+200);if(type==='down'&&!rolling&&frame<=10){rolling=true;ball={x:aimX,y:H-60,vx:(aimX-W/2)*0.02,vy:-720,done:false}}};
  this.update=dt=>{
    if(!rolling)return;
    if(ball&&!ball.done){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vx*=.999;
      for(const p of pins)if(p.up&&Math.hypot(ball.x-p.x,ball.y-p.y)<26){p.up=false;api.add(10);api.beep(300,.04,'square',.03)}
      if(ball.y<90){ball.done=true;
        const down=pins.filter(p=>!p.up).length;rolls++;
        if(down===10&&rollsLeft===2){api.add(150);api.beep(1200,.3,'sine',.05)}
        if(rollsLeft===2&&down<10){rollsLeft=1;ball=null;rolling=false}
        else{frame++;rollsLeft=2;score=api.getScore();
          if(frame>10){api.over('GAME!','Final pins down: '+pins.filter(p=>!p.up).length,'Score '+api.getScore());return}
          ball=null;rolling=false;resetPins()}}
    }
  };
  this.render=g=>{
    g.fillStyle='#8a6a3a';g.fillRect(W/2-120,0,240,H);g.fillStyle='#b08a52';g.fillRect(W/2-100,0,200,H);
    for(const p of pins)if(p.up){g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,10,0,TAU);g.fill();g.fillStyle='#c0314a';g.fillRect(p.x-3,p.y-8,6,4)}
    if(!rolling){g.fillStyle='#ffe14d';g.fillRect(aimX-2,H-160,4,30)}
    if(ball&&!ball.done){g.fillStyle='#2b6cff';g.beginPath();g.arc(ball.x,ball.y,20,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Frame '+Math.min(10,frame)+'/10   Rolls left '+rollsLeft,W/2,H-20);g.textAlign='left';
  };
 }});

/* ---- DARTS ---- */
reg({id:'darts',name:'Dart Dash',genre:'Sports',emoji:'🎯',tag:'arcade',bg:'#14101c',
 desc:'Throw 15 darts at the board. The bullseye is worth the most. Watch your aim: the target wobbles.',
 hint:'Click to throw at the spot your cursor is over. The dart flies where the target is when you click.',
 make(api){
  const CX=W/2,CY=H/2-10,R=190;
  let mx,my,darts,left,thrown,t,lastHit;
  function reset(){darts=[];left=15;t=0;lastHit='';api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type==='move'||type==='down'){mx=x;my=y}
    if(type==='down'&&left>0){const ox=Math.sin(t*2.2)*18,oy=Math.cos(t*1.7)*14;const px=mx+ox,py=my+oy;
      const d=Math.hypot(px-CX,py-CY);let pts=0;
      if(d<=R){const ring=Math.ceil(d/(R/5));pts=ring<=1?50:Math.max(0,6-ring)*10;if(ring<=1)pts=50}
      darts.push({x:px,y:py});left--;api.add(pts);lastHit=pts?'+'+pts:'Miss';api.beep(pts>=40?900:500,.06,'sine',.04);
      if(left===0)api.over('ALL DARTS THROWN','Score '+api.getScore(),'Score '+api.getScore())}};
  this.update=dt=>{t+=dt};
  this.render=g=>{
    for(let r=5;r>=1;r--){g.fillStyle=r%2?'#2a2236':'#e8d9a8';g.beginPath();g.arc(CX,CY,R*r/5,0,TAU);g.fill()}
    g.fillStyle='#c0314a';g.beginPath();g.arc(CX,CY,R/10,0,TAU);g.fill();g.fillStyle='#2bbf6a';g.beginPath();g.arc(CX,CY,R/22,0,TAU);g.fill();
    for(const d of darts){g.fillStyle='#ffe14d';g.fillRect(d.x-2,d.y-16,4,16);g.fillStyle='#ff4d6d';g.beginPath();g.arc(d.x,d.y,4,0,TAU);g.fill()}
    if(mx!==undefined&&left>0){const ox=Math.sin(t*2.2)*18,oy=Math.cos(t*1.7)*14;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(mx+ox,my+oy,12,0,TAU);g.stroke()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Darts left: '+left,16,30);g.textAlign='right';g.fillText(lastHit,W-16,30);g.textAlign='left';
  };
 }});

/* ---- GHOST MAZE (Pac-Man style) ---- */
reg({id:'ghostmaze',name:'Ghost Maze',genre:'Maze',emoji:'👻',tag:'arcade',bg:'#050a18',
 desc:'Eat every dot in the maze while the ghosts chase you. Grab a power pellet to turn the tables.',
 hint:'Arrow keys or WASD to move. Dots are points. Power pellets let you eat ghosts for a short time.',
 make(api){
  const MAP=[
   '###################',
   '#........#........#',
   '#o##.###.#.###.##o#',
   '#.................#',
   '#.##.#.#####.#.##.#',
   '#....#...#...#....#',
   '####.###.#.###.####',
   '   #.#.......#.#   ',
   '####.#.##-##.#.####',
   '      ...G...      ',
   '####.#.#####.#.####',
   '   #.#.......#.#   ',
   '####.#.#####.#.####',
   '#........#........#',
   '#.##.###.#.###.##.#',
   '#o.#.....P.....#o.#',
   '##.#.#.#####.#.#.##',
   '#......#...#......#',
   '#.##########.###.#.',
   '###################'];
  const CS=26,OX=(W-19*CS)/2,OY=40;
  let walls,dots,pel,pac,ghosts,dir,want,tick,powerT,score_,lives;
  function load(){walls=new Set();dots=new Set();pel=new Set();ghosts=[];
    MAP.forEach((row,y)=>[...row].forEach((ch,x)=>{const k=x+','+y;if(ch==='#')walls.add(k);else if(ch==='.')dots.add(k);else if(ch==='o')pel.add(k);else if(ch==='P')pac={x,y};else if(ch==='G')ghosts.push({x,y,c:'#ff4d6d'},{x,y,c:'#39e6c3'})}));
    dir={x:0,y:0};want={x:0,y:0};tick=0;powerT=0}
  function reset(){lives=3;score_=0;load();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d)return;const m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[c];if(m)want={x:m[0],y:m[1]}};
  this.pointer=()=>{};
  const isWall=(x,y)=>walls.has(x+','+y);
  this.update=dt=>{
    tick+=dt;powerT=Math.max(0,powerT-dt);
    if(tick>=.14){tick=0;
      if(!isWall(pac.x+want.x,pac.y+want.y))dir=want;
      if(!isWall(pac.x+dir.x,pac.y+dir.y)){pac.x+=dir.x;pac.y+=dir.y}
      const k=pac.x+','+pac.y;
      if(dots.has(k)){dots.delete(k);api.add(10)}
      if(pel.has(k)){pel.delete(k);powerT=6;api.add(50)}
      if(dots.size===0&&pel.size===0){api.over('MAZE CLEARED!','Lives left '+lives,'Score '+api.getScore());return}
      for(const gh of ghosts){const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>!isWall(gh.x+dx,gh.y+dy));
        const best=opts.sort((a,b)=>Math.hypot(pac.x-(gh.x+a[0]),pac.y-(gh.y+a[1]))-Math.hypot(pac.x-(gh.x+b[0]),pac.y-(gh.y+b[1])));
        const pick=powerT>0?opts[Math.floor(Math.random()*opts.length)]:(Math.random()<.2?opts[Math.floor(Math.random()*opts.length)]:best[0]);
        if(pick){gh.x+=pick[0];gh.y+=pick[1]}}
      for(const gh of ghosts){if(gh.x===pac.x&&gh.y===pac.y){
        if(powerT>0){gh.x=9;gh.y=9;api.add(200)}
        else{lives--;api.beep(160,.3,'sawtooth',.05,70);load();if(lives<=0){api.over('CAUGHT!','Score '+api.getScore(),'Score '+api.getScore());return}break}}}
    }
  };
  this.render=g=>{
    MAP.forEach((row,y)=>[...row].forEach((ch,x)=>{const X=OX+x*CS,Y=OY+y*CS;
      if(ch==='#'){g.fillStyle='#1d3c8a';g.fillRect(X+1,Y+1,CS-2,CS-2)}
    }));
    g.fillStyle='#ffe14d';for(const k of dots){const[x,y]=k.split(',').map(Number);g.beginPath();g.arc(OX+x*CS+CS/2,OY+y*CS+CS/2,3,0,TAU);g.fill()}
    g.fillStyle='#fff';for(const k of pel){const[x,y]=k.split(',').map(Number);g.beginPath();g.arc(OX+x*CS+CS/2,OY+y*CS+CS/2,7,0,TAU);g.fill()}
    for(const gh of ghosts){g.fillStyle=powerT>0?'#4da6ff':gh.c;g.beginPath();g.arc(OX+gh.x*CS+CS/2,OY+gh.y*CS+CS/2,CS/2-2,Math.PI,0);g.lineTo(OX+gh.x*CS+CS-2,OY+gh.y*CS+CS-2);g.lineTo(OX+gh.x*CS+2,OY+gh.y*CS+CS-2);g.fill()}
    g.fillStyle='#ffe14d';g.beginPath();g.arc(OX+pac.x*CS+CS/2,OY+pac.y*CS+CS/2,CS/2-3,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Lives '+'♥'.repeat(Math.max(0,lives)),16,28);g.textAlign='left';
  };
 }});

/* ---- SOKOBAN (box pushing puzzle) ---- */
reg({id:'sokoban',name:'Box Pusher',genre:'Puzzle',emoji:'📦',tag:'puzzle',bg:'#14120e',
 desc:'Push every crate onto a target square. You can push crates, but never pull them.',
 hint:'Arrow keys / WASD to move. Only push crates; stuck crates in corners can’t be moved.',
 make(api){
  const LEVEL=[
   '########',
   '#  .   #',
   '#  $ # #',
   '#  $ . #',
   '#  @ $  #',
   '#  .    #',
   '#    #  #',
   '########'];
  const CS=54,OX=(W-8*CS)/2,OY=80;
  let walls,goals,boxes,pl,moves,solved;
  function load(){walls=new Set();goals=new Set();boxes=new Set();
    LEVEL.forEach((row,y)=>[...row].forEach((ch,x)=>{const k=x+','+y;if(ch==='#')walls.add(k);if(ch==='.')goals.add(k);if(ch==='$')boxes.add(k);if(ch==='@')pl={x,y}}));
    moves=0;solved=false}
  function reset(){load();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d||solved)return;const m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[c];if(!m)return;
    const nx=pl.x+m[0],ny=pl.y+m[1];if(walls.has(nx+','+ny))return;
    const bk=nx+','+ny;
    if(boxes.has(bk)){const bx=nx+m[0],by=ny+m[1];if(walls.has(bx+','+by)||boxes.has(bx+','+by))return;boxes.delete(bk);boxes.add(bx+','+by)}
    pl={x:nx,y:ny};moves++;api.beep(500,.03,'sine',.03);api.setScore(Math.max(0,1000-moves*5));
    if([...goals].every(k=>boxes.has(k))){solved=true;api.over('SOLVED!','In '+moves+' moves','Score '+api.getScore())}};
  this.pointer=()=>{};this.update=()=>{};
  this.render=g=>{
    LEVEL.forEach((row,y)=>[...row].forEach((ch,x)=>{const X=OX+x*CS,Y=OY+y*CS,k=x+','+y;
      if(walls.has(k)){g.fillStyle='#5a4a30';g.fillRect(X,Y,CS,CS);g.fillStyle='#3e321e';g.fillRect(X+4,Y+4,CS-8,CS-8)}
      else{g.fillStyle='#2a241a';g.fillRect(X,Y,CS,CS);if(goals.has(k)){g.fillStyle='#ffe14d';g.beginPath();g.arc(X+CS/2,Y+CS/2,10,0,TAU);g.fill()}}
      if(boxes.has(k)){g.fillStyle=goals.has(k)?'#2bbf6a':'#c0874a';rnd(X+5,Y+5,CS-10,CS-10,6);g.fill()}
    }));
    g.fillStyle='#ffb24d';g.beginPath();g.arc(OX+pl.x*CS+CS/2,OY+pl.y*CS+CS/2,CS/2-10,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Moves '+moves,OX,OY-16);
  };
 }});

/* ---- MISSILE COMMAND ---- */
reg({id:'missile',name:'Missile Command',genre:'Shooter',emoji:'🚀',tag:'shooter',bg:'#06080f',
 desc:'Enemy missiles rain down on your cities. Fire defence shots and blow them up before they land.',
 hint:'Click to fire an interceptor to that spot. Protect the cities at the bottom.',
 make(api){
  let cities,shots,enemies,booms,ammo,spawnT,wave,left;
  function reset(){cities=[0,1,2,3,4,5].map(i=>({x:90+i*140,alive:true}));shots=[];enemies=[];booms=[];ammo=20;spawnT=0;wave=1;left=10;api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down'||ammo<=0)return;ammo--;const sx=W/2,sy=H-40;
    shots.push({x:sx,y:sy,tx:x,ty:y,t:0,d:Math.hypot(x-sx,y-sy)});api.beep(800,.05,'square',.03)};
  this.update=dt=>{
    spawnT-=dt;if(spawnT<=0&&left>0){spawnT=Math.max(.5,2.2-wave*.15);left--;const sx=rr(40,W-40);enemies.push({x:sx,y:0,tx:rr(40,W-40),vy:40+wave*8})}
    for(const s of shots){s.t+=dt*600;const f=Math.min(1,s.t/s.d);s.x=W/2+(s.tx-W/2)*f;s.y=H-40+(s.ty-(H-40))*f;if(f>=1)s.done=true}
    for(const e of enemies){const d=Math.hypot(e.tx-e.x,H-e.y)||1;const sp=e.vy*dt;e.x+=(e.tx-e.x)/d*sp;e.y+=sp*(H-e.y)/d;e.landed=e.y>=H-40}
    for(const s of shots)if(s.done&&!s.exploded){s.exploded=true;booms.push({x:s.tx,y:s.ty,r:0,t:0})}
    for(const b of booms){b.t+=dt;b.r=Math.min(60,b.r+dt*160)}
    for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];
      for(const b of booms)if(b.r>10&&Math.hypot(e.x-b.x,e.y-b.y)<b.r){api.add(25);enemies.splice(i,1);api.beep(300,.1,'sawtooth',.04,120);break}}
    for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];
      if(e.landed||e.y>H-40){enemies.splice(i,1);const near=cities.filter(c=>c.alive).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];if(near){near.alive=false;api.beep(160,.4,'sawtooth',.06,50)}}}
    const alive=cities.filter(c=>c.alive).length;
    if(alive===0){api.over('CITIES LOST','Wave '+wave,'Score '+api.getScore());return}
    if(left===0&&enemies.length===0){wave++;left=8+wave*2;ammo=Math.min(30,ammo+10);api.add(100);}
    for(let i=shots.length-1;i>=0;i--)if(shots[i].done&&booms.find(b=>b.x===shots[i].tx))shots.splice(i,1);
    for(let i=booms.length-1;i>=0;i--)if(booms[i].t>1.2)booms.splice(i,1);
  };
  this.render=g=>{
    g.fillStyle='#1a2236';g.fillRect(0,H-40,W,40);
    for(const c of cities){g.fillStyle=c.alive?'#39e6c3':'#3a3a3a';g.fillRect(c.x-30,H-70,60,30);g.fillRect(c.x-15,H-90,30,20)}
    g.strokeStyle='#ff4d6d';g.lineWidth=2;for(const e of enemies){g.beginPath();g.moveTo(e.x,0);g.lineTo(e.x-(e.tx-e.x)*.05,e.y-14);g.stroke();g.fillStyle='#ff4d6d';g.beginPath();g.arc(e.x,e.y,4,0,TAU);g.fill()}
    g.strokeStyle='#ffe14d';for(const s of shots){g.beginPath();g.moveTo(W/2,H-40);g.lineTo(s.x,s.y);g.stroke()}
    for(const b of booms){g.fillStyle='rgba(255,220,120,'+clamp(1-b.t/1.2,0,1)+')';g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Ammo '+ammo+'   Wave '+wave+'   Incoming '+(left+enemies.length),16,28);g.textAlign='left';
  };
 }});

/* ---- LUNAR LANDER ---- */
reg({id:'lander',name:'Lunar Lander',genre:'Physics',emoji:'🌙',tag:'arcade',bg:'#05060c',
 desc:'Land your capsule softly on the flat pad. Watch your fuel and your speed.',
 hint:'Up thrusts (uses fuel). Left and Right steer. Land gently and upright on the green pad.',
 make(api){
  let x,y,vx,vy,ang,fuel,pad,done;
  function reset(){x=W/2+rr(-200,200);y=80;vx=rr(-30,30);vy=0;ang=0;fuel=100;pad={x:rr(150,W-250),w:110};done=false;api.setScore(0)}
  this.start=reset;
  this.update=dt=>{
    if(done)return;
    const thrust=api.keys.ArrowUp||api.keys.KeyW;
    if(api.keys.ArrowLeft||api.keys.KeyA)ang-=2.4*dt;if(api.keys.ArrowRight||api.keys.KeyD)ang+=2.4*dt;
    if(thrust&&fuel>0){const a=ang-Math.PI/2;vx+=Math.cos(a)*190*dt;vy+=Math.sin(a)*190*dt;fuel-=18*dt}
    vy+=60*dt;x+=vx*dt;y+=vy*dt;
    if(x<0)x=W;if(x>W)x=0;
    if(y>=H-60){done=true;
      const ok=x>pad.x&&x<pad.x+pad.w&&Math.abs(vy)<70&&Math.abs(vx)<40&&Math.abs(ang)<.3;
      if(ok){const bonus=Math.round(fuel*5);api.add(500+bonus);api.over('LANDED!','Fuel left '+Math.round(fuel)+'%','Score '+api.getScore())}
      else api.over('CRASHED!','Too fast or badly placed','Score '+api.getScore())}
  };
  this.pointer=()=>{};this.key=()=>{};
  this.render=g=>{
    g.fillStyle='#8da0c0';g.beginPath();g.moveTo(0,H-60);for(let i=0;i<=20;i++)g.lineTo(i*W/20,H-60-((i*37)%50));g.lineTo(W,H);g.lineTo(0,H);g.fill();
    g.fillStyle='#2bbf6a';g.fillRect(pad.x,H-60,pad.w,6);
    g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#e8e8e8';rnd(-12,-18,24,36,8);g.fill();
    if((api.keys.ArrowUp||api.keys.KeyW)&&fuel>0){g.fillStyle='#ffb24d';g.beginPath();g.moveTo(-6,18);g.lineTo(0,34+Math.random()*8);g.lineTo(6,18);g.fill()}g.restore();
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Fuel '+Math.round(fuel)+'%   Speed '+Math.round(Math.hypot(vx,vy)),16,28);g.textAlign='left';
  };
 }});

/* ---- PINBALL ---- */
reg({id:'pinball',name:'Pinball',genre:'Arcade',emoji:'🎰',tag:'arcade',bg:'#100818',
 desc:'Keep the ball in play with the flippers. Hit the bumpers to rack up points.',
 hint:'Left flipper: Z or A. Right flipper: / or D. Space launches the ball.',
 make(api){
  let b,bumpers,lf,rf,launched,lives;
  const BUMP=[[300,200],[500,200],[400,300],[260,320],[540,320]];
  function reset(){b={x:W-40,y:H-80,vx:0,vy:0};bumpers=BUMP.map(([x,y])=>({x,y,r:28,flash:0}));lf=0;rf=0;launched=false;lives=3;api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(c==='KeyZ'||c==='KeyA')lf=d?1:0;if(c==='KeyX'||c==='KeyD'||c==='Slash')rf=d?1:0;if(c==='Space'&&d&&!launched){launched=true;b.vy=-900}};
  this.pointer=()=>{};
  const FL={l:{x:330,y:H-70,ang:0},r:{x:470,y:H-70,ang:0}};
  this.update=dt=>{
    const tl=lf?-.8:.5,tr=rf?.8:-.5;FL.l.ang+=(tl-FL.l.ang)*Math.min(1,dt*20);FL.r.ang+=(tr-FL.r.ang)*Math.min(1,dt*20);
    if(!launched){b.x=W-40;b.y=H-80;return}
    b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<12){b.x=12;b.vx=Math.abs(b.vx)}if(b.x>W-12){b.x=W-12;b.vx=-Math.abs(b.vx)}if(b.y<12){b.y=12;b.vy=Math.abs(b.vy)}
    for(const bp of bumpers){const d=Math.hypot(b.x-bp.x,b.y-bp.y);if(d<bp.r+10){const nx=(b.x-bp.x)/d,ny=(b.y-bp.y)/d;const vn=b.vx*nx+b.vy*ny;b.vx-=2*vn*nx;b.vy-=2*vn*ny;b.vx+=nx*120;b.vy+=ny*120;b.x=bp.x+nx*(bp.r+10);b.y=bp.y+ny*(bp.r+10);bp.flash=.25;api.add(50);api.beep(700,.05,'square',.04)}}
    for(const f of[FL.l,FL.r]){const side=f===FL.l?1:-1;const ext=f===FL.l?lf:rf;
      if(Math.abs(b.x-f.x)<60&&Math.abs(b.y-f.y)<14&&b.vy>0&&ext){b.vy=-820;b.vx=(b.x-f.x)*4;api.beep(500,.05,'sine',.05)}}
    if(b.y>H-6){lives--;launched=false;api.beep(160,.3,'sawtooth',.05,70);if(lives<=0){api.over('GAME OVER','Balls used up','Score '+api.getScore());return}b.vx=0;b.vy=0}
    for(const bp of bumpers)bp.flash=Math.max(0,bp.flash-dt);
  };
  this.render=g=>{
    g.strokeStyle='#ff4d6d';g.lineWidth=6;g.beginPath();g.moveTo(0,H);g.lineTo(0,0);g.lineTo(W,0);g.lineTo(W,H);g.stroke();
    for(const bp of bumpers){g.fillStyle=bp.flash>0?'#fff':'#b06dff';g.beginPath();g.arc(bp.x,bp.y,bp.r,0,TAU);g.fill()}
    g.fillStyle='#ffe14d';g.save();g.translate(FL.l.x,FL.l.y);g.rotate(FL.l.ang);rnd(-60,-7,120,14,6);g.fill();g.restore();
    g.save();g.translate(FL.r.x,FL.r.y);g.rotate(FL.r.ang);rnd(-60,-7,120,14,6);g.fill();g.restore();
    g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,9,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 16px system-ui';g.textAlign='left';g.fillText('Balls '+lives,16,28);g.textAlign='left';
  };
 }});

/* ---- BLACKJACK vs DEALER ---- */
reg({id:'blackjack',name:'Blackjack',genre:'Card Game',emoji:'🂡',tag:'brain',bg:'#0d3d24',
 desc:'Get closer to 21 than the dealer without going over. Win 100 points per hand you beat the dealer.',
 hint:'H = hit (take a card), S = stand. Beat the dealer or bust them.',
 make(api){
  const SUITS=['♠','♥','♦','♣'],RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let deck,pl,dl,state,msg,round;
  function draw(){if(deck.length<15)newDeck();return deck.pop()}
  function newDeck(){deck=[];for(const s of SUITS)for(const r of RANKS)deck.push({r,s});for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}}
  function val(h){let t=0,a=0;for(const c of h){if(c.r==='A'){a++;t+=11}else if('JQK'.includes(c.r))t+=10;else t+=+c.r}while(t>21&&a){t-=10;a--}return t}
  function deal(){pl=[draw(),draw()];dl=[draw(),draw()];state='play';msg='Hit or stand?'}
  function reset(){newDeck();round=0;api.setScore(0);deal()}
  this.start=reset;
  function settle(){while(val(dl)<17)dl.push(draw());const p=val(pl),d=val(dl);
    if(p>21)msg='Bust! Dealer wins.';else if(d>21||p>d){msg='You win!';api.add(100)}else if(p===d)msg='Push.';else msg='Dealer wins.';
    state='done';round++}
  this.key=(c,d)=>{if(!d)return;
    if(state==='play'){if(c==='KeyH'){pl.push(draw());if(val(pl)>21)settle()}if(c==='KeyS')settle()}
    else if(state==='done'&&(c==='Space'||c==='Enter')){deal()}};
  this.pointer=(x,y,type)=>{if(type!=='down')return;if(state==='done'){deal();return}
    if(state==='play'){if(x<W/2){pl.push(draw());if(val(pl)>21)settle()}else settle()}};
  this.update=()=>{};
  function card(g,c,x,y,hide){g.fillStyle=hide?'#2a4fbf':'#fff';rnd(x,y,70,100,8);g.fill();if(!hide){g.fillStyle=(c.s==='♥'||c.s==='♦')?'#c0314a':'#111';g.font='700 20px system-ui';g.textAlign='left';g.fillText(c.r+c.s,x+8,y+24)}}
  this.render=g=>{
    g.fillStyle='#fff';g.font='700 20px system-ui';g.textAlign='center';
    g.fillText('Dealer '+(state==='done'?val(dl):'?'),W/2,70);
    dl.forEach((c,i)=>card(g,c,W/2-120+i*80,90,state==='play'&&i===1));
    g.fillText('You '+val(pl),W/2,300);
    pl.forEach((c,i)=>card(g,c,W/2-120+i*80,320,false));
    g.font='800 26px system-ui';g.fillText(msg,W/2,470);
    g.font='600 16px system-ui';g.fillStyle='#cfe';g.fillText(state==='play'?'H hit   S stand   (or tap left=hit, right=stand)':'Press Space or click for next hand',W/2,520);g.textAlign='left';
  };
 }});

/* ---- SLOT MACHINE ---- */
reg({id:'slots',name:'Lucky Slots',genre:'Chance',emoji:'🍒',tag:'arcade',bg:'#1a0c10',
 desc:'Start with 100 coins. Spin the reels, match symbols and build your bankroll. Watch out for losing streaks.',
 hint:'Press Space or click SPIN. Three matching symbols pay big. Two cherries pay a little.',
 make(api){
  const SYM=['🍒','🍋','🔔','⭐','7️⃣'],PAY={'🍒':5,'🍋':8,'🔔':15,'⭐':30,'7️⃣':100};
  let reels,coins,spinning,t,msg,bet;
  function reset(){reels=['🍒','🍒','🍒'];coins=100;spinning=false;t=0;bet=10;msg='Press SPIN';api.setScore(coins)}
  this.start=reset;
  function spin(){if(spinning||coins<bet)return;coins-=bet;spinning=true;t=1;msg='Spinning…'}
  this.key=(c,d)=>{if(d&&c==='Space')spin()};
  this.pointer=(x,y,type)=>{if(type==='down')spin()};
  this.update=dt=>{
    if(!spinning)return;t-=dt;
    if(Math.random()<.5)reels=reels.map(()=>SYM[Math.floor(Math.random()*SYM.length)]);
    if(t<=0){spinning=false;reels=[0,1,2].map(()=>SYM[Math.floor(Math.random()*SYM.length)]);
      if(reels[0]===reels[1]&&reels[1]===reels[2]){const w=bet*PAY[reels[0]];coins+=w;msg='JACKPOT! +'+w;api.add(w);api.beep(1000,.3,'sine',.05)}
      else if(reels.filter(r=>r==='🍒').length===2){coins+=bet*2;msg='Two cherries: +'+bet*2}
      else msg='No win. Try again.';
      api.setScore(coins);
      if(coins<bet){api.over('BROKE!','You ran out of coins','Score '+api.getScore())}}
  };
  this.render=g=>{
    g.fillStyle='#fff';g.font='700 26px system-ui';g.textAlign='center';g.fillText('Coins: '+coins+'   Bet: '+bet,W/2,80);
    for(let i=0;i<3;i++){g.fillStyle='#fff';rnd(W/2-190+i*130,150,110,150,14);g.fill();g.font='70px system-ui';g.fillText(reels[i],W/2-135+i*130,240)}
    g.fillStyle='#ffe14d';g.font='700 22px system-ui';g.fillText(msg,W/2,350);
    g.fillStyle='#2bbf6a';rnd(W/2-110,400,220,56,14);g.fill();g.fillStyle='#071018';g.font='800 24px system-ui';g.fillText('SPIN',W/2,436);g.textAlign='left';
  };
 }});

/* ---- ROCK PAPER SCISSORS (best of 5) ---- */
reg({id:'rps',name:'Rock Paper Scissors',genre:'Classic',emoji:'✊',tag:'brain',bg:'#101820',
 desc:'Play rock, paper, scissors against the CPU. First to three wins takes the match.',
 hint:'Click ROCK, PAPER or SCISSORS (or press 1, 2, 3).',
 make(api){
  const OPT=['Rock','Paper','Scissors'],ICON=['✊','✋','✌️'];
  let mine,cpu,pw,cw,res,lastRes;
  function reset(){pw=0;cw=0;mine=-1;cpu=-1;res='Choose your move';api.setScore(0)}
  this.start=reset;
  function play(i){if(pw>=3||cw>=3)return;mine=i;cpu=Math.floor(Math.random()*3);
    if(mine===cpu){res='Draw!'}else if((mine+1)%3===cpu){res='CPU wins the round';cw++}else{res='You win the round!';pw++;api.add(50)}
    if(pw>=3)api.over('YOU WIN!',pw+' – '+cw,'Score '+api.getScore());
    else if(cw>=3)api.over('CPU WINS',pw+' – '+cw,'Score '+api.getScore())}
  this.key=(c,d)=>{if(!d)return;if(c==='Digit1')play(0);if(c==='Digit2')play(1);if(c==='Digit3')play(2)};
  this.pointer=(x,y,type)=>{if(type!=='down')return;const i=Math.floor((x-(W/2-330))/220);if(y>H-200&&y<H-100&&i>=0&&i<3)play(i)};
  this.update=()=>{};
  this.render=g=>{
    g.fillStyle='#fff';g.font='800 90px system-ui';g.textAlign='center';g.textBaseline='middle';
    g.fillText(cpu>=0?ICON[cpu]:'❔',W/2-180,190);g.fillText(mine>=0?ICON[mine]:'❔',W/2+180,190);
    g.font='700 20px system-ui';g.fillText('CPU',W/2-180,270);g.fillText('You',W/2+180,270);
    g.font='800 28px system-ui';g.fillStyle='#ffe14d';g.fillText(res,W/2,330);
    g.fillStyle='#fff';g.font='700 22px system-ui';g.fillText('You '+pw+'   –   CPU '+cw,W/2,380);
    for(let i=0;i<3;i++){g.fillStyle='#1d4f8a';rnd(W/2-330+i*220,H-200,200,100,16);g.fill();g.font='800 22px system-ui';g.fillStyle='#fff';g.fillText(ICON[i]+' '+OPT[i],W/2-230+i*220,H-150)}
    g.textBaseline='alphabetic';g.textAlign='left';
  };
 }});

/* ---- PIANO TILES (rhythm) ---- */
reg({id:'piano',name:'Piano Tiles',genre:'Rhythm',emoji:'🎹',tag:'arcade',bg:'#0a0a14',
 desc:'Tap the black tiles as they fall, one per column. Miss one or tap a white tile and it’s over.',
 hint:'Keys D F J K (or click the column) hit the four lanes. Keep up as the speed rises.',
 make(api){
  const LANES=4,LW=W/LANES,TH=150;
  let tiles,speed,spawnY,score_,nextLane,missed;
  function reset(){tiles=[];speed=260;spawnY=-TH;score_=0;nextLane=0;missed=false;api.setScore(0)}
  this.start=reset;
  const KEYS={KeyD:0,KeyF:1,KeyJ:2,KeyK:3};
  function hit(l){let best=null,bd=1e9;for(const t of tiles){if(t.lane!==l||t.done)continue;const d=Math.abs(t.y+TH-H+90);if(d<bd){bd=d;best=t}}
    if(best&&bd<120){best.done=true;api.add(10+Math.floor(score_/20));score_++;api.beep(400+l*120,.06,'sine',.05)}
    else{api.beep(160,.2,'sawtooth',.05,70);api.over('WRONG TILE!','Score '+score_,'Score '+api.getScore());missed=true}}
  this.key=(c,d)=>{if(d&&c in KEYS)hit(KEYS[c])};
  this.pointer=(x,y,type)=>{if(type==='down')hit(Math.floor(x/LW))};
  this.update=dt=>{
    speed=260+score_*3;
    spawnY+=speed*dt;
    if(spawnY>=0){spawnY=0;const lane=Math.floor(Math.random()*LANES);tiles.push({lane,y:-TH,done:false});}
    for(const t of tiles)t.y+=speed*dt;
    for(const t of tiles){if(!t.done&&t.y>H){api.over('MISSED!','Score '+score_,'Score '+api.getScore());return}}
    tiles=tiles.filter(t=>t.y<H+TH);
  };
  this.render=g=>{
    for(let l=0;l<LANES;l++){g.fillStyle=l%2?'#15152a':'#1c1c36';g.fillRect(l*LW,0,LW,H)}
    for(const t of tiles){g.fillStyle=t.done?'#2bbf6a':'#0a0a0a';g.fillRect(t.lane*LW+3,t.y,LW-6,TH-6)}
    g.fillStyle='#fff';g.font='800 28px system-ui';g.textAlign='left';g.fillText('Score '+score_,16,40);g.textAlign='left';
  };
 }});

/* ---- FRUIT SLICE ---- */
reg({id:'fruit',name:'Fruit Slice',genre:'Arcade',emoji:'🍉',tag:'arcade',bg:'#0a1a10',
 desc:'Fruit flies up out of the sea. Slice through it with your mouse. Don’t slice the bombs!',
 hint:'Drag the mouse across fruit to slice it. Three missed fruit or one bomb ends the run.',
 make(api){
  let items,trail,spawnT,missed,score_;
  const FRUIT=['🍎','🍊','🍉','🍌','🍇','🍓'];
  function reset(){items=[];trail=[];spawnT=0;missed=0;score_=0;api.setScore(0)}
  this.start=reset;
  this.key=()=>{};
  this.pointer=(x,y,type)=>{
    if(type==='up'){trail=[];return}
    trail.push({x,y,t:performance.now()});if(trail.length>12)trail.shift();
    for(const it of items){if(!it.sliced&&Math.hypot(x-it.x,y-it.y)<34){it.sliced=true;
      if(it.bomb){api.over('BOOM!','Sliced a bomb','Score '+api.getScore());return}
      score_++;api.add(10);api.beep(700+Math.random()*300,.05,'sine',.04)}}
  };
  this.update=dt=>{
    spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.35,1.1-score_*.02);items.push({x:rr(60,W-60),y:H+30,vy:-rr(520,700),vx:rr(-120,120),bomb:Math.random()<.12,sliced:false,rot:0})}
    for(const it of items){it.vy+=520*dt;it.y+=it.vy*dt;it.x+=it.vx*dt;it.rot+=dt*4}
    for(const it of items)if(!it.sliced&&!it.bomb&&it.y>H+10&&it.vy>0){it.gone=true;missed++}
    items=items.filter(it=>!(it.gone)&&it.y<H+120&&!it.sliced||(it.sliced&&it.y<H+120));
    if(missed>=3){api.over('MISSED TOO MANY','Sliced '+score_,'Score '+api.getScore())}
  };
  this.render=g=>{
    g.font='46px system-ui';g.textAlign='center';g.textBaseline='middle';
    for(const it of items){g.save();g.translate(it.x,it.y);g.rotate(it.rot);
      if(it.sliced){g.globalAlpha=.4}
      g.fillText(it.bomb?'💣':FRUIT[Math.abs(Math.floor(it.x))%FRUIT.length],0,0);g.restore();g.globalAlpha=1}
    g.strokeStyle='#ffffffaa';g.lineWidth=5;g.beginPath();trail.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.textBaseline='alphabetic';g.fillText('Sliced '+score_+'   Missed '+missed+'/3',16,28);
  };
 }});

/* ---- TUG OF WAR (vs CPU) ---- */
reg({id:'tug',name:'Tug of War',genre:'Button Mash',emoji:'🪢',tag:'arcade',bg:'#1a1418',
 desc:'Mash your key to pull the rope to your side. The CPU pulls back. Win three rounds in a row.',
 hint:'Press A or D (or tap left and right) as fast as you can. Keep the rope on your side.',
 make(api){
  let pos,wins,losses,cpuPow,t;
  function reset(){pos=0;wins=0;losses=0;cpuPow=1.2;t=0;api.setScore(0)}
  this.start=reset;
  let mash=0;
  this.key=(c,d)=>{if(d&&(c==='KeyA'||c==='KeyD'||c==='ArrowLeft'||c==='ArrowRight')){mash++}};
  this.pointer=(x,y,type)=>{if(type==='down'){mash++}};
  this.update=dt=>{
    t+=dt;
    const pull=Math.min(6,mash*.22);mash=Math.max(0,mash-dt*6);
    pos+=(pull-cpuPow)*dt*0.9;
    if(pos>1||pos<-1){if(pos>1){wins++;api.add(100);api.beep(900,.2,'sine',.05)}else{losses++;api.beep(160,.3,'sawtooth',.05,70)}pos=0;cpuPow=1+Math.min(2.5,wins*.25+t/20);
      if(wins>=5)api.over('YOU WIN!','Five rounds won','Score '+api.getScore());
      else if(losses>=3)api.over('CPU WINS','Three rounds lost','Score '+api.getScore())}
  };
  this.render=g=>{
    g.fillStyle='#8a6a3a';g.fillRect(0,H/2-6,W,12);
    g.fillStyle='#39e6c3';g.fillRect(60,H/2-80,6,160);g.fillStyle='#ff4d6d';g.fillRect(W-66,H/2-80,6,160);
    const mx=W/2+pos*(W/2-90);g.fillStyle='#ffe14d';g.beginPath();g.arc(mx,H/2,22,0,TAU);g.fill();
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Wins '+wins+' / 5    Losses '+losses+' / 3',W/2,100);
    g.font='600 16px system-ui';g.fillText('Mash A/D or click!',W/2,H-60);g.textAlign='left';
  };
 }});

/* ---- DUCK GALLERY ---- */
reg({id:'duck',name:'Duck Gallery',genre:'Shooter',emoji:'🦆',tag:'shooter',bg:'#0e1a2e',
 desc:'Ducks waddle across the shooting gallery. Click as many as you can in 40 seconds. Golden ducks are worth triple.',
 hint:'Click the ducks to hit them. Golden ducks are worth triple. You have 40 seconds.',
 make(api){
  let ducks,left,hits,spawnT,fx;
  function reset(){ducks=[];left=40;hits=0;spawnT=0;fx=[];api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down')return;
    for(let i=ducks.length-1;i>=0;i--){const d=ducks[i];if(Math.abs(x-d.x)<d.w/2&&Math.abs(y-d.y)<26){ducks.splice(i,1);hits++;api.add(d.gold?90:30);api.beep(d.gold?1200:700,.1,'sine',.05);fx.push({x:d.x,y:d.y,t:.4});return}}
    api.beep(200,.05,'square',.03)};
  this.update=dt=>{
    left-=dt;if(left<=0){api.over('TIME!','Ducks hit '+hits,'Score '+api.getScore());return}
    spawnT-=dt;if(spawnT<=0&&ducks.length<6){spawnT=.7+Math.random()*.7;const dir=Math.random()<.5?1:-1;ducks.push({x:dir>0?-40:W+40,y:rr(140,H-140),vx:dir*rr(70,150),w:70,gold:Math.random()<.12})}
    for(const d of ducks)d.x+=d.vx*dt;
    ducks=ducks.filter(d=>d.x>-80&&d.x<W+80);
    for(const f of fx)f.t-=dt;fx=fx.filter(f=>f.t>0);
  };
  this.render=g=>{
    g.fillStyle='#2a4a6a';g.fillRect(0,H-70,W,70);
    for(const d of ducks){g.fillStyle=d.gold?'#ffd23a':'#8a6a3a';g.beginPath();g.ellipse(d.x,d.y,34,22,0,0,TAU);g.fill();
      g.fillStyle=d.gold?'#fff3b0':'#e8e8e8';g.beginPath();g.arc(d.x+(d.vx>0?26:-26),d.y-14,14,0,TAU);g.fill();
      g.fillStyle='#ffb24d';g.fillRect(d.x+(d.vx>0?36:-44),d.y-18,8,6)}
    for(const f of fx){g.strokeStyle='rgba(255,255,255,'+f.t*2.5+')';g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,50*(1-f.t/.4)+10,0,TAU);g.stroke()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Time '+Math.ceil(left)+'s   Hits '+hits,16,30);g.textAlign='left';
  };
 }});

/* ---- BALLOON POP ---- */
reg({id:'balloon',name:'Balloon Pop',genre:'Reflex',emoji:'🎈',tag:'arcade',bg:'#0d1424',
 desc:'Balloons float up the screen. Pop the colourful ones, but leave the bombs alone.',
 hint:'Click balloons to pop them. A bomb costs you a life. Pop 40 to win!',
 make(api){
  let bals,pops,lives,spawnT,t;
  const COL=['#ff4d6d','#39e6c3','#ffe14d','#4da6ff','#b06dff'];
  function reset(){bals=[];pops=0;lives=3;spawnT=0;t=0;api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down')return;
    for(let i=bals.length-1;i>=0;i--){const b=bals[i];if(Math.hypot(x-b.x,y-b.y)<b.r){bals.splice(i,1);
      if(b.bomb){lives--;api.beep(160,.3,'sawtooth',.05,70);if(lives<=0){api.over('BOOM!','Popped '+pops,'Score '+api.getScore())}}
      else{pops++;api.add(10);api.beep(600+pops*20,.06,'sine',.04);if(pops>=40)api.over('YOU DID IT!','Popped 40 balloons','Score '+api.getScore())}
      return}}};
  this.update=dt=>{
    t+=dt;spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.35,1-t*.01);bals.push({x:rr(50,W-50),y:H+40,r:34,vy:-rr(70,120)-t*.5,bomb:Math.random()<.15,c:COL[Math.floor(Math.random()*COL.length)]})}
    for(const b of bals){b.y+=b.vy*dt;b.x+=Math.sin(b.y/40)*.4}
    for(let i=bals.length-1;i>=0;i--)if(bals[i].y<-60){if(!bals[i].bomb){lives--;if(lives<=0){api.over('POPPED OUT','You missed too many','Score '+api.getScore());return}}bals.splice(i,1)}
  };
  this.render=g=>{
    for(const b of bals){g.fillStyle=b.bomb?'#222':b.c;g.beginPath();g.ellipse(b.x,b.y,b.r*.85,b.r,0,0,TAU);g.fill();
      g.strokeStyle='#fff8';g.lineWidth=2;g.beginPath();g.moveTo(b.x,b.y+b.r);g.lineTo(b.x,b.y+b.r+24);g.stroke();
      if(b.bomb){g.fillStyle='#ff4d6d';g.font='700 20px system-ui';g.textAlign='center';g.fillText('✖',b.x,b.y+6);g.textAlign='left'}}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.fillText('Popped '+pops+'/40   Lives '+lives,16,30);
  };
 }});

/* ---- CATCH THE EGGS ---- */
reg({id:'eggs',name:'Egg Catcher',genre:'Arcade',emoji:'🥚',tag:'arcade',bg:'#1a1c10',
 desc:'Hens drop eggs from the top. Move your basket to catch them. Crack three and you’re out.',
 hint:'Move with the mouse or ← → / A D. Golden eggs are worth 5 points.',
 make(api){
  let bx,eggs,cracked,spawnT,score_;
  function reset(){bx=W/2;eggs=[];cracked=0;spawnT=0;score_=0;api.setScore(0)}
  this.start=reset;
  this.key=()=>{};
  this.pointer=(x)=>{bx=clamp(x,60,W-60)};
  this.update=dt=>{
    if(api.keys.ArrowLeft||api.keys.KeyA)bx-=420*dt;if(api.keys.ArrowRight||api.keys.KeyD)bx+=420*dt;bx=clamp(bx,60,W-60);
    spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.35,1.2-score_*.02);eggs.push({x:rr(40,W-40),y:90,vy:rr(140,200)+score_*4,gold:Math.random()<.1})}
    for(let i=eggs.length-1;i>=0;i--){const e=eggs[i];e.y+=e.vy*dt;
      if(e.y>H-70&&Math.abs(e.x-bx)<56){eggs.splice(i,1);score_+=e.gold?5:1;api.add(e.gold?50:10);api.beep(900,.05,'sine',.04)}
      else if(e.y>H-40){eggs.splice(i,1);cracked++;api.beep(160,.2,'square',.04);if(cracked>=3){api.over('SPLAT!','Caught '+score_,'Score '+api.getScore());return}}}
  };
  this.render=g=>{
    g.fillStyle='#8a6a3a';g.fillRect(0,H-40,W,40);
    g.fillStyle='#c8a060';g.beginPath();g.moveTo(bx-56,H-70);g.lineTo(bx+56,H-70);g.lineTo(bx+40,H-40);g.lineTo(bx-40,H-40);g.closePath();g.fill();
    for(const e of eggs){g.fillStyle=e.gold?'#ffd23a':'#fff';g.beginPath();g.ellipse(e.x,e.y,11,15,0,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Caught '+score_+'   Cracked '+cracked+'/3',16,30);g.textAlign='left';
  };
 }});

/* ---- TOWER OF HANOI ---- */
reg({id:'hanoi',name:'Tower of Hanoi',genre:'Puzzle',emoji:'🗼',tag:'puzzle',bg:'#11131c',
 desc:'Move the whole stack from the left peg to the right peg. Only one disc at a time, and never a bigger disc on a smaller one.',
 hint:'Click a peg to pick up its top disc, then click another peg to drop it. Fewest moves = best score.',
 make(api){
  const N=5;let pegs,sel,moves;
  function reset(){pegs=[[],[],[]];for(let i=N;i>=1;i--)pegs[0].push(i);sel=-1;moves=0;api.setScore(1000)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down')return;const p=Math.floor(x/(W/3));if(p<0||p>2)return;
    if(sel<0){if(pegs[p].length){sel=p}}
    else{if(sel===p){sel=-1;return}
      const d=pegs[sel][pegs[sel].length-1],top=pegs[p][pegs[p].length-1];
      if(top===undefined||d<top){pegs[p].push(pegs[sel].pop());moves++;sel=-1;api.beep(500,.04,'sine',.03);api.setScore(Math.max(0,1000-moves*10));
        if(pegs[2].length===N){api.over('SOLVED!','In '+moves+' moves','Score '+api.getScore())}}
      else{sel=-1;api.beep(160,.1,'square',.03)}}};
  this.update=()=>{};
  this.render=g=>{
    for(let p=0;p<3;p++){const cx=W/3*p+W/6;g.fillStyle='#4a4a5a';g.fillRect(cx-5,200,10,300);g.fillStyle='#5a5a6a';g.fillRect(cx-W/6+20,500,W/3-40,12);
      pegs[p].forEach((d,i)=>{const w=40+d*34;const y=490-i*36;g.fillStyle=`hsl(${d*60},70%,60%)`;rnd(cx-w/2,y-30,w,30,10);g.fill()});
      if(sel===p){g.strokeStyle='#ffe14d';g.lineWidth=3;g.strokeRect(cx-W/6+20,150,W/3-40,350)}}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Moves: '+moves,W/2,80);g.textAlign='left';
  };
 }});

/* ---- MINI SUDOKU (4x4) ---- */
reg({id:'sudoku',name:'Mini Sudoku',genre:'Logic',emoji:'🔢',tag:'puzzle',bg:'#0c1222',
 desc:'Fill the 4×4 grid with 1–4 so no row, column or 2×2 box repeats a number.',
 hint:'Click a cell, then press 1–4 to fill it. Backspace clears a cell.',
 make(api){
  const SOL=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];
  let grid,given,sel,solved;
  function reset(){grid=SOL.map(r=>r.slice());given=grid.map(r=>r.map(()=>true));
    // remove 9 numbers (the puzzle stays solvable because the rules are the same as the solution)
    let k=9;while(k>0){const r=Math.floor(Math.random()*4),c=Math.floor(Math.random()*4);if(grid[r][c]){grid[r][c]=0;given[r][c]=false;k--}}
    sel=null;solved=false;api.setScore(300)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down'||solved)return;const c=Math.floor((x-W/2+120)/60),r=Math.floor((y-120)/60);if(c>=0&&c<4&&r>=0&&r<4)sel=[r,c]};
  this.key=(c,d)=>{if(!d||!sel||solved)return;const[r,cc]=sel;const digit=c.startsWith('Digit')?+c.slice(5):null;
    if(c==='Backspace'&&!given[r][cc]){grid[r][cc]=0;return}
    if(digit&&digit>=1&&digit<=4&&!given[r][cc]){grid[r][cc]=digit;api.beep(600,.04,'sine',.03);check()}};
  function check(){if(grid.every((row,r)=>row.every((v,c)=>v===SOL[r][c]))){solved=true;api.add(200);api.over('SOLVED!','Nice logic!','Score '+api.getScore())}}
  this.update=()=>{};
  this.render=g=>{
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){const x=W/2-120+c*60,y=120+r*60;
      g.fillStyle=((r>>1)+(c>>1))%2?'#1c2a48':'#243456';g.fillRect(x,y,60,60);
      if(sel&&sel[0]===r&&sel[1]===c){g.strokeStyle='#ffe14d';g.lineWidth=3;g.strokeRect(x+2,y+2,56,56)}
      if(grid[r][c]){g.fillStyle=given[r][c]?'#fff':'#39e6c3';g.font='800 30px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(grid[r][c],x+30,y+32)}}
    g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(W/2-120,120,240,240);g.textBaseline='alphabetic';g.textAlign='left';
    g.fillStyle='#fff';g.font='700 16px system-ui';g.fillText('Click a square, then press 1–4',W/2-120,400);
  };
 }});

/* ---- POLE BALANCE ---- */
reg({id:'balance',name:'Pole Balance',genre:'Balance',emoji:'🤸',tag:'arcade',bg:'#0a1622',
 desc:'Keep the pole balanced on your fingertip. It gets wobblier the longer you last. How long can you hold it?',
 hint:'Move the mouse left and right, or use ← → / A D, to keep the pole upright.',
 make(api){
  let ang,av,t,mx;
  function reset(){ang=0;av=0;t=0;mx=undefined;api.setScore(0)}
  this.start=reset;
  this.pointer=(x)=>{mx=x};
  this.update=dt=>{
    t+=dt;api.setScore(Math.floor(t*10));
    const grav=Math.sin(ang)*(9+t*.08);av+=grav*dt;
    if(api.keys.ArrowLeft||api.keys.KeyA)av-=5*dt;if(api.keys.ArrowRight||api.keys.KeyD)av+=5*dt;
    if(mx!==undefined){av+=(mx-W/2)*.00004*dt*60}
    av*=.995;ang+=av*dt;
    if(Math.abs(ang)>1.1){api.over('FELL!','Balanced for '+t.toFixed(1)+' s','Score '+api.getScore())}
  };
  this.render=g=>{
    const bx=W/2,by=H-120,len=260;
    g.fillStyle='#39e6c3';g.beginPath();g.arc(bx,by,20,0,TAU);g.fill();
    g.save();g.translate(bx,by-10);g.rotate(ang);g.fillStyle='#ffe14d';g.fillRect(-6,-len,12,len);g.fillStyle='#ff4d6d';g.beginPath();g.arc(0,-len,14,0,TAU);g.fill();g.restore();
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('Balanced '+t.toFixed(1)+' s',W/2,60);g.textAlign='left';
  };
 }});

/* ---- SUMO PUSH (2P local) ---- */
reg({id:'sumo',name:'Sumo Push',genre:'2-Player Fighting',emoji:'🤼',tag:'2player',bg:'#1c1010',
 desc:'Two sumo wrestlers, one ring. Push the other off the edge. Best of five bouts.',
 hint:'P1: A / D to push, W to hop.  P2: ← / →  to push, ↑ to hop. Stay in the ring!',
 make(api){
  const RR=200,CX=W/2,CY=H/2;
  let a,b,wins,round,over;
  function place(){a={x:CX-80,y:CY,vx:0,vy:0,r:34,alive:true};b={x:CX+80,y:CY,vx:0,vy:0,r:34,alive:true}}
  function reset(){wins=[0,0];round=1;over=false;place();api.setScore(0)}
  this.start=reset;
  this.key=()=>{};this.pointer=()=>{};
  this.update=dt=>{
    if(over)return;
    const k=api.keys;
    const acc=(p,l,r,up)=>{if(!p.alive)return;let ax=0;if(k[l])ax-=900;if(k[r])ax+=900;p.vx+=ax*dt;if(k[up]&&Math.abs(p.y-CY)<2)p.vy=-320}
    acc(a,'KeyA','KeyD','KeyW');acc(b,'ArrowLeft','ArrowRight','ArrowUp');
    for(const p of[a,b]){p.vy+=900*dt;p.vx*=.9;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>CY){p.y=CY;p.vy=0}}
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,ov=a.r+b.r-d;
    if(ov>0){const nx=dx/d,ny=dy/d;a.x-=nx*ov/2;b.x+=nx*ov/2;const rel=(b.vx-a.vx)*nx;a.vx+=nx*rel*.4;b.vx-=nx*rel*.4}
    const outA=Math.hypot(a.x-CX,a.y-CY)>RR+a.r*.5||a.y>CY+a.r+6,outB=Math.hypot(b.x-CX,b.y-CY)>RR+b.r*.5||b.y>CY+b.r+6;
    if(outA||outB){if(outA)wins[1]++;if(outB)wins[0]++;api.add(100);
      if(wins[0]>=3||wins[1]>=3){over=true;api.over(wins[0]>=3?'PLAYER 1 WINS!':'PLAYER 2 WINS!',wins[0]+' – '+wins[1],'Score '+api.getScore())}
      else{round++;place()}}
  };
  this.render=g=>{
    g.fillStyle='#5a3a2a';g.beginPath();g.arc(CX,CY,RR,0,TAU);g.fill();g.strokeStyle='#ffe14d';g.lineWidth=4;g.stroke();
    for(const[p,c]of[[a,'#39e6c3'],[b,'#ff4d6d']]){g.fillStyle=c;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.fillStyle='#222';g.fillRect(p.x-12,p.y-10,24,8)}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='center';g.fillText('P1 '+wins[0]+'  –  '+wins[1]+' P2   (round '+round+')',W/2,40);g.textAlign='left';
  };
 }});

/* ---- MINI GOLF ---- */
reg({id:'golf',name:'Mini Golf',genre:'Sports',emoji:'⛳',tag:'arcade',bg:'#0d3d24',
 desc:'Putt the ball into the cup in as few strokes as you can. Eight holes, walls and sand traps.',
 hint:'Click and drag back from the ball, then release to putt. Farther drag = harder hit.',
 make(api){
  const HOLES=[
    {tee:[120,300],cup:[760,300],walls:[[400,150,20,300]]},
    {tee:[100,120],cup:[800,440],walls:[[300,0,20,360],[600,200,20,360]]},
    {tee:[120,420],cup:[780,120],walls:[[250,200,300,20]]},
    {tee:[120,280],cup:[780,280],walls:[[300,120,20,320],[520,160,20,320]]},
    {tee:[120,140],cup:[780,460],walls:[[200,300,400,20]]},
    {tee:[120,460],cup:[800,100],walls:[[360,80,20,300],[560,180,20,300]]},
    {tee:[120,300],cup:[790,300],walls:[[260,100,20,190],[260,310,20,190],[480,190,20,190],[480,20,20,120]]},
    {tee:[100,200],cup:[810,400],walls:[[220,0,20,330],[440,230,20,330],[660,0,20,330]]}];
  let hole,ball,stroke,total,aim,vel,moving,holeDone,drag;
  function setHole(i){hole=i;const H2=HOLES[i];ball={x:H2.tee[0],y:H2.tee[1]};stroke=0;vel={x:0,y:0};moving=false;holeDone=false}
  function reset(){total=0;setHole(0);api.setScore(1000)}
  this.start=reset;
  const cupR=16;
  function hitWall(x,y,r){for(const[wx,wy,ww,wh]of HOLES[hole].walls){if(x+r>wx&&x-r<wx+ww&&y+r>wy&&y-r<wy+wh)return[wx,wy,ww,wh]}return null}
  this.pointer=(x,y,type)=>{
    if(moving||holeDone)return;
    if(type==='down'){drag={x,y}}
    if(type==='move'&&drag){aim={x,y}}
    if(type==='up'&&drag){const dx=drag.x-x,dy=drag.y-y;const p=Math.min(Math.hypot(dx,dy),220);
      if(p>8){const a=Math.atan2(dy,dx);vel={x:Math.cos(a)*p*5,y:Math.sin(a)*p*5};moving=true;stroke++;api.beep(260,.1,'square',.04)}
      drag=null;aim=null}
  };
  this.update=dt=>{
    if(!moving)return;
    ball.x+=vel.x*dt;ball.y+=vel.y*dt;vel.x*=.985;vel.y*=.985;
    if(ball.x<10||ball.x>W-10){vel.x*=-.8;ball.x=clamp(ball.x,10,W-10)}
    if(ball.y<10||ball.y>H-10){vel.y*=-.8;ball.y=clamp(ball.y,10,H-10)}
    const w=hitWall(ball.x,ball.y,8);
    if(w){const cx=w[0]+w[2]/2,cy=w[1]+w[3]/2;if(Math.abs(ball.x-cx)/(w[2]/2)>Math.abs(ball.y-cy)/(w[3]/2))vel.x*=-.8;else vel.y*=-.8;ball.x+=Math.sign(vel.x)*3;ball.y+=Math.sign(vel.y)*3}
    if(Math.hypot(vel.x,vel.y)<8){moving=false;vel={x:0,y:0};
      if(Math.hypot(ball.x-HOLES[hole].cup[0],ball.y-HOLES[hole].cup[1])<cupR){holeDone=true;total+=stroke;api.add(Math.max(20,120-stroke*15));api.beep(1000,.3,'sine',.05);
        setTimeout(()=>{if(hole<HOLES.length-1)setHole(hole+1);else api.over('COURSE DONE!','Total strokes '+total,'Score '+api.getScore())},900)}}
    if(Math.hypot(ball.x-HOLES[hole].cup[0],ball.y-HOLES[hole].cup[1])<cupR&&Math.hypot(vel.x,vel.y)>40){ball.x+=0;}
  };
  this.render=g=>{
    g.fillStyle='#1f7a4a';g.fillRect(0,0,W,H);
    g.fillStyle='#7a5a2a';for(const[x,y,w,h]of HOLES[hole].walls)g.fillRect(x,y,w,h);
    const c=HOLES[hole].cup;g.fillStyle='#000';g.beginPath();g.arc(c[0],c[1],cupR,0,TAU);g.fill();
    g.fillStyle='#ff4d6d';g.fillRect(c[0],c[1]-60,2,44);g.fillRect(c[0]+2,c[1]-60,16,10);
    g.fillStyle='#fff';g.beginPath();g.arc(ball.x,ball.y,8,0,TAU);g.fill();
    if(drag&&aim){g.strokeStyle='#ffe14d';g.lineWidth=3;g.beginPath();g.moveTo(ball.x,ball.y);g.lineTo(ball.x+(drag.x-aim.x),ball.y+(drag.y-aim.y));g.stroke()}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Hole '+(hole+1)+'/8   Strokes '+stroke,16,30);g.textAlign='left';
  };
 }});

/* ---- DICE DUEL (vs CPU) ---- */
reg({id:'dice',name:'Dice Duel',genre:'Dice Game',emoji:'🎲',tag:'brain',bg:'#14101e',
 desc:'Roll two dice each turn against the CPU. Highest total takes the round. Best of seven rounds.',
 hint:'Click ROLL. Chance matters, but a lucky streak wins big. Press Space to roll.',
 make(api){
  let me,cpu,rounds,myW,cpuW,msg;
  const d6=()=>1+Math.floor(Math.random()*6);
  function reset(){me=[1,1];cpu=[1,1];rounds=0;myW=0;cpuW=0;msg='Roll the dice!';api.setScore(0)}
  this.start=reset;
  function roll(){if(myW>=4||cpuW>=4)return;me=[d6(),d6()];cpu=[d6(),d6()];const a=me[0]+me[1],b=cpu[0]+cpu[1];rounds++;
    if(a>b){myW++;api.add(a*10);msg='You win the round! ('+a+' vs '+b+')'}else if(b>a){cpuW++;msg='CPU wins the round ('+b+' vs '+a+')'}else msg='Tie!';
    api.beep(600,.1,'sine',.04);
    if(myW>=4)api.over('YOU WIN!',myW+' – '+cpuW,'Score '+api.getScore());
    else if(cpuW>=4)api.over('CPU WINS',myW+' – '+cpuW,'Score '+api.getScore())}
  this.key=(c,d)=>{if(d&&c==='Space')roll()};
  this.pointer=(x,y,type)=>{if(type==='down')roll()};
  this.update=()=>{};
  function die(g,x,y,v){g.fillStyle='#fff';rnd(x,y,90,90,14);g.fill();g.fillStyle='#14101e';g.font='800 48px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x+45,y+48);g.textBaseline='alphabetic';g.textAlign='left'}
  this.render=g=>{
    g.fillStyle='#fff';g.font='700 22px system-ui';g.textAlign='center';
    g.fillText('CPU  '+(cpu[0]+cpu[1]),W/2,130);
    die(g,W/2-100,150,cpu[0]);die(g,W/2+10,150,cpu[1]);
    g.fillText('You  '+(me[0]+me[1]),W/2,330);
    die(g,W/2-100,350,me[0]);die(g,W/2+10,350,me[1]);
    g.font='800 26px system-ui';g.fillStyle='#ffe14d';g.fillText(msg,W/2,480);
    g.font='700 18px system-ui';g.fillStyle='#fff';g.fillText('You '+myW+' – '+cpuW+' CPU   (first to 4)',W/2,520);
    g.fillStyle='#2bbf6a';rnd(W/2-90,40,180,48,14);g.fill();g.fillStyle='#071018';g.font='800 22px system-ui';g.textBaseline='middle';g.fillText('ROLL',W/2,64);g.textBaseline='alphabetic';g.textAlign='left';
  };
 }});

/* ---- HANGMAN ---- */
reg({id:'hangman',name:'Hangman',genre:'Word Game',emoji:'🔤',tag:'brain',bg:'#101418',
 desc:'Guess the hidden word one letter at a time before you run out of guesses.',
 hint:'Type letters on your keyboard. Six wrong guesses and the round is lost.',
 make(api){
  const WORDS=['planet','rocket','castle','dragon','jungle','garden','window','coffee','orbit','laser','thunder','magnet','puzzle','galaxy','pirate','shadow','monster','kitten','bubble','rainbow'];
  let word,guessed,wrong,won,lost,rounds;
  function newWord(){word=WORDS[Math.floor(Math.random()*WORDS.length)];guessed=new Set();wrong=0}
  function reset(){rounds=0;newWord();api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d)return;const m=/^Key([A-Z])$/.exec(c);if(!m)return;const l=m[1].toLowerCase();
    if(guessed.has(l))return;guessed.add(l);
    if(word.includes(l)){api.add(10);api.beep(800,.05,'sine',.04)}
    else{wrong++;api.beep(160,.1,'square',.04);
      if(wrong>=6){api.over('HANGED!','The word was: '+word,'Score '+api.getScore());return}}
    if([...word].every(ch=>guessed.has(ch))){rounds++;api.add(100);newWord()}};
  this.pointer=()=>{};this.update=()=>{};
  this.render=g=>{
    const bx=W/2-200,by=420;g.strokeStyle='#e8e8e8';g.lineWidth=5;
    g.beginPath();g.moveTo(bx-60,by);g.lineTo(bx+60,by);g.moveTo(bx,by);g.lineTo(bx,by-240);g.lineTo(bx+120,by-240);g.lineTo(bx+120,by-200);g.stroke();
    if(wrong>0){g.beginPath();g.arc(bx+120,by-180,20,0,TAU);g.stroke()}
    if(wrong>1){g.beginPath();g.moveTo(bx+120,by-160);g.lineTo(bx+120,by-100);g.stroke()}
    if(wrong>2){g.beginPath();g.moveTo(bx+120,by-140);g.lineTo(bx+90,by-110);g.stroke()}
    if(wrong>3){g.beginPath();g.moveTo(bx+120,by-140);g.lineTo(bx+150,by-110);g.stroke()}
    if(wrong>4){g.beginPath();g.moveTo(bx+120,by-100);g.lineTo(bx+95,by-60);g.stroke()}
    if(wrong>5){g.beginPath();g.moveTo(bx+120,by-100);g.lineTo(bx+145,by-60);g.stroke()}
    g.fillStyle='#fff';g.font='800 48px ui-monospace,monospace';g.textAlign='center';
    g.fillText([...word].map(ch=>guessed.has(ch)?ch:'_').join(' '),W/2+120,200);
    g.font='600 18px system-ui';g.fillStyle='#8da0c0';g.fillText('Wrong: '+wrong+'/6    Words solved: '+rounds,W/2+120,260);
    g.fillText('Guessed: '+[...guessed].join(' '),W/2+120,300);g.textAlign='left';
  };
 }});

/* ---- STOP THE CLOCK ---- */
reg({id:'stopclock',name:'Stop The Clock',genre:'Timing',emoji:'⏱️',tag:'arcade',bg:'#0b1220',
 desc:'Press the button when the timer shows exactly 10.00 seconds. Get closer to 10 each try to score.',
 hint:'Click or press Space when the clock says 10.00. The closer the better.',
 make(api){
  let t,running,tries,best,lastDiff,streak;
  function reset(){t=0;running=true;tries=0;best=null;streak=0;lastDiff=null;api.setScore(0)}
  this.start=reset;
  function stop(){if(!running)return;running=false;const diff=Math.abs(t-10);lastDiff=diff;tries++;
    const pts=Math.max(0,Math.round(100-diff*400));api.add(pts);if(pts>=80)streak++;else streak=0;
    api.beep(pts>80?1100:500,.12,'sine',.05);
    if(best===null||diff<best)best=diff;
    setTimeout(()=>{if(tries>=10){api.over('DONE!','Best miss '+(best*1000|0)+' ms','Score '+api.getScore())}else{t=0;running=true}},900)}
  this.key=(c,d)=>{if(d&&c==='Space')stop()};
  this.pointer=(x,y,type)=>{if(type==='down')stop()};
  this.update=dt=>{if(running)t+=dt};
  this.render=g=>{
    g.fillStyle='#fff';g.font='900 120px ui-monospace,monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=running?'#fff':'#39e6c3';g.fillText(t.toFixed(2),W/2,H/2-40);
    g.font='700 20px system-ui';g.fillStyle='#8da0c0';
    g.fillText('Stop at 10.00 — try '+(tries+1)+'/10',W/2,H/2+70);
    if(lastDiff!==null){g.fillStyle='#ffe14d';g.fillText('Last miss: '+(lastDiff*1000|0)+' ms   Streak '+streak,W/2,H/2+110)}
    g.textBaseline='alphabetic';g.textAlign='left';
  };
 }});

/* ---- MARBLE DROP ---- */
reg({id:'marble',name:'Marble Drop',genre:'Arcade',emoji:'🟣',tag:'arcade',bg:'#0f1020',
 desc:'Drop marbles through a field of pegs. They bounce around and land in the buckets at the bottom. Hit the big buckets for the most points.',
 hint:'Click along the top to drop a marble from that spot. You get 12 marbles.',
 make(api){
  const COLS=7,PEG_R=8;let pegs,marbles,buckets,left,score_;
  function buildPegs(){pegs=[];for(let r=0;r<8;r++){const off=r%2?30:0;for(let c=0;c<11;c++)pegs.push({x:60+c*78+off,y:150+r*44})}}
  function reset(){buildPegs();marbles=[];left=12;score_=0;buckets=[10,20,50,100,50,20,10];api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down'||left<=0)return;if(y>140)return;left--;marbles.push({x:clamp(x,40,W-40),y:90,vx:rr(-20,20),vy:0,done:false})};
  this.key=()=>{};
  this.update=dt=>{
    for(const m of marbles){if(m.done)continue;m.vy+=520*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;
      for(const p of pegs){const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy);if(d<PEG_R+7&&d>0){const nx=dx/d,ny=dy/d;m.x=p.x+nx*(PEG_R+7);m.y=p.y+ny*(PEG_R+7);const vn=m.vx*nx+m.vy*ny;if(vn<0){m.vx-=1.6*vn*nx;m.vy-=1.6*vn*ny}m.vx+=rr(-6,6)}}
      if(m.x<8){m.x=8;m.vx=Math.abs(m.vx)}if(m.x>W-8){m.x=W-8;m.vx=-Math.abs(m.vx)}
      if(m.y>H-70){m.done=true;const bw=W/COLS,bi=clamp(Math.floor(m.x/bw),0,COLS-1);const pts=buckets[bi];score_+=pts;api.add(pts);api.beep(400+pts*4,.1,'sine',.04)}}
    marbles=marbles.filter(m=>!m.done||m.y<H+20);
    if(left===0&&marbles.every(m=>m.done)){api.over('ALL MARBLES','Final score '+score_,'Score '+api.getScore())}
  };
  this.render=g=>{
    g.fillStyle='#ffffff';for(const p of pegs){g.beginPath();g.arc(p.x,p.y,PEG_R,0,TAU);g.fill()}
    const bw=W/COLS;for(let i=0;i<COLS;i++){g.fillStyle=buckets[i]>=50?'#ffe14d':'#4da6ff';g.fillRect(i*bw+2,H-60,bw-4,60);g.fillStyle='#071018';g.font='800 18px system-ui';g.textAlign='center';g.fillText(buckets[i],i*bw+bw/2,H-26)}
    g.fillStyle='#ff4d6d';for(const m of marbles){if(!m.done){g.beginPath();g.arc(m.x,m.y,9,0,TAU);g.fill()}}
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Marbles left '+left+'   Score '+score_,16,30);g.textAlign='left';
  };
 }});

/* ---- PENGUIN SLIDE (ice) ---- */
reg({id:'penguin',name:'Penguin Slide',genre:'Puzzle',emoji:'🐧',tag:'puzzle',bg:'#0b1a2a',
 desc:'Slide across the ice. You keep sliding until you hit something. Reach the fish without running out of moves.',
 hint:'Pick a direction with the arrows or WASD. You slide until you hit a wall or a block. 12 moves.',
 make(api){
  const N=9,CS=60,OX=(W-N*CS)/2,OY=70;
  const MAP=[
   '#########',
   '#.......#',
   '#..#..#.#',
   '#..#.....',
   '#.....#.#',
   '#.#.......',
   '#.#..#...',
   '#.......#',
   '#########'];
  let walls,fish,p,moves;
  function reset(){walls=new Set();MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')walls.add(x+','+y)}));fish={x:7,y:5};p={x:1,y:6};moves=12;api.setScore(0)}
  this.start=reset;
  this.pointer=()=>{};this.update=()=>{};
  const blocked=(x,y)=>x<0||y<0||x>=N||y>=MAP.length||walls.has(x+','+y);
  function slide(dx,dy){let x=p.x,y=p.y;while(!blocked(x+dx,y+dy)){x+=dx;y+=dy;if(x===fish.x&&y===fish.y)break}
    p={x,y};moves--;api.beep(500,.05,'sine',.03);
    if(p.x===fish.x&&p.y===fish.y){api.add(moves*20+50);api.over('FISH CAUGHT!','Moves left '+moves,'Score '+api.getScore())}
    else if(moves<=0){api.over('OUT OF MOVES','Try again','Score '+api.getScore())}}
  this.key=(c,d)=>{if(!d)return;if(c==='ArrowLeft'||c==='KeyA')slide(-1,0);if(c==='ArrowRight'||c==='KeyD')slide(1,0);if(c==='ArrowUp'||c==='KeyW')slide(0,-1);if(c==='ArrowDown'||c==='KeyS')slide(0,1)};
  this.render=g=>{
    MAP.forEach((r,y)=>[...r].forEach((c,x)=>{const X=OX+x*CS,Y=OY+y*CS;
      if(c==='#'){g.fillStyle='#1d4f8a';g.fillRect(X+2,Y+2,CS-4,CS-4)}else{g.fillStyle='#cfeaff';g.fillRect(X+2,Y+2,CS-4,CS-4)}}));
    g.fillStyle='#ff9a3c';g.font='34px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('🐟',OX+fish.x*CS+CS/2,OY+fish.y*CS+CS/2);
    g.fillText('🐧',OX+p.x*CS+CS/2,OY+p.y*CS+CS/2);g.textBaseline='alphabetic';
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Moves left: '+moves,OX,OY-20);g.textAlign='left';
  };
 }});

/* ---- TAP RACE (2P) ---- */
reg({id:'taprace',name:'Tap Race',genre:'2-Player Race',emoji:'🏁',tag:'2player',bg:'#101a14',
 desc:'Both racers mash their keys to run. First across the finish line wins. Best of three races.',
 hint:'P1: press A repeatedly.  P2: press L repeatedly. First to the finish wins the race.',
 make(api){
  const GOAL=100;let p1,p2,wins,over,flash;
  function reset(){p1=0;p2=0;wins=[0,0];over=false;flash=0;api.setScore(0)}
  this.start=reset;
  this.key=(c,d)=>{if(!d||over)return;if(c==='KeyA')p1+=2;if(c==='KeyL')p2+=2};
  this.pointer=()=>{};
  this.update=dt=>{
    if(over)return;
    p1=Math.max(0,p1-dt*6);p2=Math.max(0,p2-dt*6);
    if(p1>=GOAL||p2>=GOAL){const winner=p1>=GOAL?0:1;wins[winner]++;api.add(100);
      if(wins[0]>=2||wins[1]>=2){over=true;api.over(wins[0]>=2?'PLAYER 1 WINS!':'PLAYER 2 WINS!',wins[0]+' – '+wins[1],'Score '+api.getScore());return}
      p1=0;p2=0;flash=.4}
    flash=Math.max(0,flash-dt);
  };
  this.render=g=>{
    for(let l=0;l<2;l++){const y=H/2-120+l*200;g.fillStyle='#1d3a2a';g.fillRect(40,y,W-80,80);
      const pos=(l?p2:p1)/GOAL;g.fillStyle=l?'#ff4d6d':'#39e6c3';g.fillRect(40,y,(W-80)*Math.min(1,pos),80);
      g.fillStyle='#fff';g.fillRect(W-60,y,4,80)}
    g.fillStyle='#fff';g.font='800 34px system-ui';g.textAlign='center';g.fillText('P1 mash A',W/2,H/2-140);g.fillText('P2 mash L',W/2,H/2+60);
    g.font='700 20px system-ui';g.fillText('Wins '+wins[0]+' – '+wins[1]+' (first to 2)',W/2,80);
    if(flash>0){g.fillStyle='#ffe14d';g.font='900 40px system-ui';g.fillText('RACE!',W/2,H-60)}g.textAlign='left';
  };
 }});

/* ---- COOKIE CATCHER ---- */
reg({id:'cookie',name:'Cookie Catcher',genre:'Arcade',emoji:'🍪',tag:'arcade',bg:'#1a1208',
 desc:'Cookies fall from the sky. Catch the warm ones for points, but never catch a burnt one.',
 hint:'Move the basket with the mouse or ← → / A D. Catch 30 cookies to win.',
 make(api){
  let bx,items,caught,spawnT,lives;
  function reset(){bx=W/2;items=[];caught=0;spawnT=0;lives=3;api.setScore(0)}
  this.start=reset;
  this.pointer=(x)=>{bx=clamp(x,50,W-50)};
  this.key=()=>{};
  this.update=dt=>{
    if(api.keys.ArrowLeft||api.keys.KeyA)bx-=460*dt;if(api.keys.ArrowRight||api.keys.KeyD)bx+=460*dt;bx=clamp(bx,50,W-50);
    spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.3,.9-caught*.01);items.push({x:rr(30,W-30),y:-20,vy:rr(160,240),burnt:Math.random()<.2})}
    for(let i=items.length-1;i>=0;i--){const it=items[i];it.y+=it.vy*dt;
      if(it.y>H-70&&Math.abs(it.x-bx)<50){items.splice(i,1);if(it.burnt){lives--;api.beep(140,.3,'sawtooth',.05,70);if(lives<=0){api.over('BURNT!','Caught '+caught,'Score '+api.getScore());return}}else{caught++;api.add(10);api.beep(700+caught*10,.05,'sine',.04);if(caught>=30){api.over('COOKIE MASTER!','30 cookies caught','Score '+api.getScore());return}}}
      else if(it.y>H+20)items.splice(i,1)}
  };
  this.render=g=>{
    g.fillStyle='#8a6a3a';g.beginPath();g.moveTo(bx-50,H-60);g.lineTo(bx+50,H-60);g.lineTo(bx+36,H-30);g.lineTo(bx-36,H-30);g.closePath();g.fill();
    g.font='34px system-ui';g.textAlign='center';g.textBaseline='middle';
    for(const it of items)g.fillText(it.burnt?'💀':'🍪',it.x,it.y);
    g.textBaseline='alphabetic';g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Cookies '+caught+'/30   Lives '+lives,16,30);g.textAlign='left';
  };
 }});

/* ---- TIC TAC TOE (2P local) ---- */
reg({id:'ttt2',name:'Tic Tac Toe',genre:'2-Player Strategy',emoji:'⭕',tag:'2player',bg:'#0d1424',
 desc:'Classic noughts and crosses for two players on one screen. X goes first. Best of five games.',
 hint:'Click a square on your turn. X goes first, O second.',
 make(api){
  const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const BX=W/2-180,BY=130,CS=120;
  let b,turn,xw,ow,over,msg;
  function winner(){for(const[a,c,d]of LINES)if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.every(v=>v)?'draw':null}
  function newGame(){b=Array(9).fill('');turn='X';over=false;msg='X to play'}
  function reset(){xw=0;ow=0;newGame();api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{
    if(type!=='down'||over)return;
    const c=Math.floor((x-BX)/CS),r=Math.floor((y-BY)/CS);if(c<0||c>2||r<0||r>2)return;
    const i=r*3+c;if(b[i])return;
    b[i]=turn;api.beep(turn==='X'?600:400,.08,'sine',.05);
    const w=winner();
    if(w){over=true;
      if(w==='draw'){msg='Draw game';}else{msg=w+' wins!';if(w==='X')xw++;else ow++;api.add(100)}
      if(xw>=3||ow>=3){api.over((xw>=3?'X':'O')+' WINS THE MATCH!',xw+' – '+ow,'Score '+api.getScore())}
      else setTimeout(()=>{if(xw<3&&ow<3)newGame()},1300)}
    else{turn=turn==='X'?'O':'X';msg=turn+' to play'}
  };
  this.update=()=>{};
  this.render=g=>{
    g.strokeStyle='#8da0c0';g.lineWidth=6;g.lineCap='round';
    for(let k=1;k<3;k++){g.beginPath();g.moveTo(BX+k*CS,BY+10);g.lineTo(BX+k*CS,BY+3*CS-10);g.stroke();g.beginPath();g.moveTo(BX+10,BY+k*CS);g.lineTo(BX+3*CS-10,BY+k*CS);g.stroke()}
    for(let i=0;i<9;i++){const cx=BX+(i%3)*CS+CS/2,cy=BY+((i/3)|0)*CS+CS/2;
      if(b[i]==='X'){g.strokeStyle='#ff4d6d';g.beginPath();g.moveTo(cx-34,cy-34);g.lineTo(cx+34,cy+34);g.moveTo(cx+34,cy-34);g.lineTo(cx-34,cy+34);g.stroke()}
      else if(b[i]==='O'){g.strokeStyle='#4da6ff';g.beginPath();g.arc(cx,cy,34,0,TAU);g.stroke()}}
    g.fillStyle='#fff';g.font='800 24px system-ui';g.textAlign='center';g.fillText(msg,W/2,BY+3*CS+50);
    g.font='700 18px system-ui';g.fillStyle='#8da0c0';g.fillText('X wins: '+xw+'   O wins: '+ow+'   (first to 3)',W/2,BY+3*CS+85);g.textAlign='left';
  };
 }});

/* ---- DOTS AND BOXES (2P local) ---- */
reg({id:'dots',name:'Dots and Boxes',genre:'2-Player Strategy',emoji:'🟦',tag:'2player',bg:'#101820',
 desc:'Draw lines between the dots. Whoever closes a box takes it and goes again. Most boxes wins.',
 hint:'Click between two neighbouring dots to draw a line. Closing a box gives you another turn.',
 make(api){
  const N=5,CS=110,OX=(W-(N-1)*CS)/2,OY=110;
  let hLines,vLines,boxes,turn,scores,over;
  function reset(){hLines=Array.from({length:N},()=>Array(N-1).fill(0));vLines=Array.from({length:N-1},()=>Array(N).fill(0));boxes=Array.from({length:N-1},()=>Array(N-1).fill(0));turn=1;scores=[0,0];over=false;api.setScore(0)}
  this.start=reset;
  function boxDone(r,c){return hLines[r][c]&&hLines[r+1][c]&&vLines[r][c]&&vLines[r][c+1]}
  this.pointer=(x,y,type)=>{
    if(type!=='down'||over)return;
    let took=false;
    // horizontal lines
    for(let r=0;r<N;r++)for(let c=0;c<N-1;c++){const px=OX+c*CS,py=OY+r*CS;
      if(Math.abs(y-py)<14&&x>px+12&&x<px+CS-12&&!hLines[r][c]){hLines[r][c]=turn;took=mark(r,c,'h')||took;return finish(took)}}
    for(let r=0;r<N-1;r++)for(let c=0;c<N;c++){const px=OX+c*CS,py=OY+r*CS;
      if(Math.abs(x-px)<14&&y>py+12&&y<py+CS-12&&!vLines[r][c]){vLines[r][c]=turn;took=mark(r,c,'v')||took;return finish(took)}}
  };
  function mark(r,c,kind){
    let got=false;
    for(const[br,bc]of kind==='h'?[[r-1,c],[r,c]]:[[r,c-1],[r,c]]){if(br>=0&&bc>=0&&br<N-1&&bc<N-1&&boxDone(br,bc)&&!boxes[br][bc]){boxes[br][bc]=turn;scores[turn-1]++;api.add(50);got=true}}
    return got}
  function finish(took){
    api.beep(took?900:500,.08,'sine',.04);
    if(scores[0]+scores[1]===(N-1)*(N-1)){over=true;api.over(scores[0]>scores[1]?'PLAYER 1 WINS!':scores[1]>scores[0]?'PLAYER 2 WINS!':'DRAW',scores[0]+' – '+scores[1],'Score '+api.getScore());return}
    if(!took)turn=3-turn;
  }
  this.update=()=>{};
  this.render=g=>{
    for(let r=0;r<N-1;r++)for(let c=0;c<N-1;c++){const b=boxes[r][c];if(b){g.fillStyle=b===1?'rgba(57,230,195,.35)':'rgba(255,77,109,.35)';g.fillRect(OX+c*CS+6,OY+r*CS+6,CS-12,CS-12)}}
    for(let r=0;r<N;r++)for(let c=0;c<N-1;c++){g.strokeStyle=hLines[r][c]?(hLines[r][c]===1?'#39e6c3':'#ff4d6d'):'#26364e';g.lineWidth=hLines[r][c]?6:3;g.beginPath();g.moveTo(OX+c*CS,OY+r*CS);g.lineTo(OX+(c+1)*CS,OY+r*CS);g.stroke()}
    for(let r=0;r<N-1;r++)for(let c=0;c<N;c++){g.strokeStyle=vLines[r][c]?(vLines[r][c]===1?'#39e6c3':'#ff4d6d'):'#26364e';g.lineWidth=vLines[r][c]?6:3;g.beginPath();g.moveTo(OX+c*CS,OY+r*CS);g.lineTo(OX+c*CS,OY+(r+1)*CS);g.stroke()}
    g.fillStyle='#fff';for(let r=0;r<N;r++)for(let c=0;c<N;c++){g.beginPath();g.arc(OX+c*CS,OY+r*CS,7,0,TAU);g.fill()}
    g.font='700 18px system-ui';g.textAlign='center';g.fillStyle='#fff';
    g.fillText('Player 1 (teal): '+scores[0]+'      Player 2 (red): '+scores[1],W/2,50);
    g.fillStyle=turn===1?'#39e6c3':'#ff4d6d';g.fillText(over?'':'Turn: '+(turn===1?'Player 1':'Player 2'),W/2,80);g.textAlign='left';
  };
 }});

/* ---- SKI JUMP (timing) ---- */
reg({id:'skijump',name:'Ski Jump',genre:'Timing',emoji:'⛷️',tag:'arcade',bg:'#0a1c30',
 desc:'Race down the slope and press jump at the lip of the ramp. Hold the right moment for the longest flight.',
 hint:'Press Space or click to jump. Jump near the edge of the ramp for a long, safe landing.',
 make(api){
  let phase,x,v,t,ramp,best,jumps,dist,landed;
  function reset(){phase='run';x=0;v=0;t=0;jumps=0;best=0;dist=0;landed=null;ramp=rr(380,430);api.setScore(0)}
  this.start=reset;
  function jump(){if(phase!=='run')return;phase='air';const off=x-ramp;const quality=Math.max(0,1-Math.abs(off)/30);
    dist=Math.round(100+quality*250+v*.8);api.beep(600,.1,'sine',.05);jumps++;t=0;landed=null}
  this.key=(c,d)=>{if(d&&c==='Space')jump()};
  this.pointer=(xx,yy,type)=>{if(type==='down')jump()};
  this.update=dt=>{
    if(phase==='run'){v=Math.min(520,v+220*dt);x+=v*dt;
      if(x>ramp+60){phase='fall';dist=0;landed=null;t=0}}
    else if(phase==='air'){t+=dt;if(t>1.4){phase='land';landed=dist;if(dist>best)best=dist;api.add(dist);
      setTimeout(()=>{if(jumps>=5){api.over('ALL JUMPS DONE','Best jump '+best+' m','Score '+api.getScore())}else{phase='run';x=0;v=0;ramp=rr(380,430)}},1400)}}
    else if(phase==='fall'){t+=dt;if(t>1.2){jumps++;phase='run';x=0;v=0;ramp=rr(380,430);if(jumps>=5)api.over('ALL JUMPS DONE','Best jump '+best+' m','Score '+api.getScore())}}
  };
  this.render=g=>{
    g.fillStyle='#e8f4ff';g.beginPath();g.moveTo(0,H-160);g.lineTo(W,H-160);g.lineTo(W,H);g.lineTo(0,H);g.fill();
    g.strokeStyle='#5a7a9a';g.lineWidth=4;g.beginPath();g.moveTo(0,H-160);g.lineTo(ramp+60,H-160);g.stroke();
    g.fillStyle='#8a6a3a';g.beginPath();g.moveTo(ramp-60,H-160);g.lineTo(ramp,H-200);g.lineTo(ramp+60,H-160);g.fill();
    const sx=phase==='run'?x:ramp+60,sy=phase==='air'?H-260-(t*(1.4-t)*200):H-180;
    g.fillStyle='#ff4d6d';g.beginPath();g.arc(sx,sy-20,10,0,TAU);g.fill();g.fillRect(sx-8,sy-10,16,20);
    g.fillStyle='#fff';g.font='700 18px system-ui';g.textAlign='left';g.fillText('Jump '+Math.min(5,jumps+1)+'/5   Best '+best+' m',16,30);
    if(landed!==null){g.fillStyle='#ffe14d';g.font='800 36px system-ui';g.textAlign='center';g.fillText(landed+' m!',W/2,160);g.textAlign='left'}
  };
 }});

/* ---- CALCULATOR (app) ---- */
reg({id:'calc',name:'Calculator',genre:'App',emoji:'🧮',tag:'app',dom:true,bg:'#111',
 desc:'A simple calculator app. Works like the one on your phone: + − × ÷, percentages, and clear.',
 make(api){
  const dom=api.dom;
  dom.innerHTML=`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0b0f18;font:16px system-ui;color:#fff">
   <div style="width:320px;background:#161c2b;border:1px solid #ffffff20;border-radius:18px;padding:16px;box-shadow:0 20px 60px #0008">
    <div id="cDisp" style="text-align:right;font:300 42px system-ui;min-height:60px;overflow:hidden;padding:8px 6px;word-break:break-all">0</div>
    <div id="cBtns" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px"></div></div></div>`;
  const disp=dom.querySelector('#cDisp'),btns=dom.querySelector('#cBtns');
  let cur='0',prev=null,op=null,fresh=true;
  const LABELS=['C','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='];
  function show(){disp.textContent=cur}
  function calc(a,b,o){a=+a;b=+b;if(o==='+')return a+b;if(o==='−')return a-b;if(o==='×')return a*b;if(o==='÷')return b?a/b:0;return b}
  function press(l){
    if(/^[0-9]$/.test(l)){if(fresh){cur=l;fresh=false}else cur=cur==='0'?l:cur+l}
    else if(l==='.'){if(fresh){cur='0.';fresh=false}else if(!cur.includes('.'))cur+='.'}
    else if(l==='C'){cur='0';prev=null;op=null;fresh=true}
    else if(l==='±')cur=String(-(+cur));
    else if(l==='%')cur=String(+cur/100);
    else if(l==='='){if(op){cur=String(+calc(prev,cur,op).toFixed(10));prev=null;op=null;fresh=true}}
    else{if(op&&!fresh){cur=String(+calc(prev,cur,op).toFixed(10))}prev=cur;op=l;fresh=true}
    show()}
  LABELS.forEach(l=>{const b=document.createElement('button');b.textContent=l;
    const op=['÷','×','−','+','='].includes(l),top=['C','±','%'].includes(l);
    b.style.cssText=`height:58px;border:0;border-radius:14px;font:600 22px system-ui;cursor:pointer;color:#fff;background:${op?'#ff9a3c':top?'#3a4560':'#252d44'}${l==='0'?';grid-column:span 2':''}`;
    b.onclick=()=>press(l);btns.appendChild(b)});
  this.start=()=>{cur='0';prev=null;op=null;fresh=true;show()};
  this.update=()=>{};this.render=()=>{};this.pointer=()=>{};this.key=(c,d)=>{};
  show();
 }});

/* ---- STOPWATCH (app) ---- */
reg({id:'stopwatch',name:'Stopwatch',genre:'App',emoji:'⏱️',tag:'app',dom:true,bg:'#111',
 desc:'A stopwatch with lap times. Start, stop, record laps and reset.',
 make(api){
  const dom=api.dom;
  dom.innerHTML=`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0b0f18;font:16px system-ui;color:#fff">
   <div style="width:360px;text-align:center">
    <div id="swTime" style="font:300 58px ui-monospace,monospace;margin:20px 0">00:00.00</div>
    <div style="display:flex;gap:10px;justify-content:center">
     <button id="swStart" style="padding:12px 24px;border:0;border-radius:10px;background:#2bbf6a;color:#071018;font:700 16px system-ui;cursor:pointer">Start</button>
     <button id="swLap" style="padding:12px 24px;border:0;border-radius:10px;background:#3a4560;color:#fff;font:700 16px system-ui;cursor:pointer">Lap</button>
     <button id="swReset" style="padding:12px 24px;border:0;border-radius:10px;background:#ff4d6d;color:#fff;font:700 16px system-ui;cursor:pointer">Reset</button>
    </div>
    <div id="swLaps" style="margin-top:18px;max-height:260px;overflow:auto;font:15px ui-monospace,monospace;color:#cfe"></div></div></div>`;
  const tEl=dom.querySelector('#swTime'),laps=dom.querySelector('#swLaps'),sb=dom.querySelector('#swStart');
  let elapsed=0,running=false,startedAt=0,lapStart=0,lapN=0,iv=null;
  function fmt(ms){const m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(c).padStart(2,'0')}
  function now(){return running?elapsed+(performance.now()-startedAt):elapsed}
  function tick(){tEl.textContent=fmt(now())}
  function toggle(){if(running){elapsed+=performance.now()-startedAt;running=false;sb.textContent='Start';sb.style.background='#2bbf6a';clearInterval(iv);tick()}
    else{startedAt=performance.now();running=true;sb.textContent='Stop';sb.style.background='#ffb24d';iv=setInterval(tick,30)}}
  function lap(){if(!running&&elapsed===0)return;lapN++;const total=now();const split=total-lapStart;lapStart=total;
    const row=document.createElement('div');row.style.cssText='padding:6px 0;border-bottom:1px solid #ffffff14;display:flex;justify-content:space-between';
    row.innerHTML='<span>Lap '+lapN+'</span><span>'+fmt(split)+'</span>';laps.prepend(row)}
  function reset(){if(running)toggle();elapsed=0;lapStart=0;lapN=0;laps.innerHTML='';tick()}
  dom.querySelector('#swStart').onclick=toggle;dom.querySelector('#swLap').onclick=lap;dom.querySelector('#swReset').onclick=reset;
  this.start=reset;this.update=()=>{};this.render=()=>{};this.pointer=()=>{};this.key=()=>{};
  this.destroy=()=>clearInterval(iv);
  tick();
 }});

/* ======================================================= HUB ======================================================= */
const grid=$('grid'),filterBox=$('filters');
let activeFilter='all',query='';
const genres=['all',...new Set(GAMES.map(g=>g.tag))];
const label={all:'All',arcade:'Arcade',shooter:'Shooter',puzzle:'Puzzle',rpg:'RPG',clicker:'Clicker',strategy:'Strategy',racing:'Racing','2player':'2 Player',create:'Create',brain:'Trivia',app:'Apps'};
filterBox.innerHTML=genres.map(t=>`<button data-f="${t}"${t==='all'?' class="on"':''}>${label[t]||t[0].toUpperCase()+t.slice(1)}</button>`).join('');
filterBox.onclick=e=>{const b=e.target.closest('button');if(!b)return;activeFilter=b.dataset.f;[...filterBox.children].forEach(c=>c.classList.toggle('on',c===b));renderCards()};
$('search').oninput=e=>{query=e.target.value.toLowerCase();renderCards()};
// hero = Dead Wave
const heroG=GAMES.find(g=>g.id==='deadwave');
$('heroTitle').textContent='DEAD WAVE — 3D Zombie FPS';
$('heroDesc').textContent=heroG.desc;
$('hero').onclick=()=>openGame(heroG);
function thumbCanvas(game){const c=document.createElement('canvas');c.width=900;c.height=560;const tg=c.getContext('2d');if(game.thumb)game.thumb(tg,0);else{tg.fillStyle=game.bg||'#121a2e';tg.fillRect(0,0,900,560);tg.font='160px system-ui';tg.textAlign='center';tg.textBaseline='middle';tg.fillText(game.emoji,450,280)}return c}
function renderCards(){const q=query.trim();
 const list=GAMES.filter(g=>(activeFilter==='all'||g.tag===activeFilter)&&(!q||g.name.toLowerCase().includes(q)||g.genre.toLowerCase().includes(q)));
 grid.innerHTML='';
 for(const game of list){const best=getBest(game.id);const card=document.createElement('div');card.className='card';
  card.innerHTML=`<div class="thumb"></div>${game.badge?`<span class="badge">${game.badge}</span>`:''}${best?`<span class="best">★ ${best.toLocaleString()}</span>`:''}<div class="meta"><h3>${game.name}</h3><div class="gen">${game.genre}${PREMIUM_IDS.includes(game.id)?' · ★ PREMIUM':''}</div></div><button class="lbBtn" title="Leaderboard">📄</button>`;
  card.querySelector('.thumb').appendChild(thumbCanvas(game));
  card.querySelector('.lbBtn').onclick=e=>{e.stopPropagation();openLeaderboard(game)};
  card.onclick=()=>openGame(game);grid.appendChild(card)}
 $('count').textContent=GAMES.length+' games • '+list.length+' shown}'.replace('}','')}
renderCards();

/* ===== NICKNAMES & LEADERBOARDS ===== */
const NICK_RE=/^[A-Za-z0-9 _.\-!]{1,16}$/;
const nickOv=$('nickOv'),nickIn=$('nickIn'),nickErr=$('nickErr');
function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function updateNickBtn(){$('nickBtn').textContent='👤 '+(getNick()||'Set nickname');if(typeof updateAdminBtn==='function')updateAdminBtn()}
function askNick(first){nickOv.style.display='flex';nickIn.value=getNick();nickErr.textContent='';$('nickCancel').style.display=(!first&&getNick())?'':'none';setTimeout(()=>nickIn.focus(),50)}
function confirmNick(){const v=nickIn.value.trim();if(!NICK_RE.test(v)){nickErr.textContent='Use 1–16 letters, numbers, spaces, or _ . - !';return}
  setNick(v);nickOv.style.display='none';updateNickBtn()}
$('nickOk').onclick=confirmNick;
$('nickCancel').onclick=()=>{if(getNick())nickOv.style.display='none'};
nickIn.addEventListener('keydown',e=>{if(e.key==='Enter')confirmNick()});
$('nickBtn').onclick=()=>askNick(false);
const lbOv=$('lbOv'),lbBody=$('lbBody'),lbTitle=$('lbTitle');
$('lbClose').onclick=()=>lbOv.style.display='none';
async function openLeaderboard(game){
  lbTitle.textContent='📄 '+game.name+' leaderboard';lbOv.style.display='flex';lbBody.innerHTML='<p class="muted">Loading…</p>';
  try{const r=await fetch(SCORE_API+'/scores/'+encodeURIComponent(game.id)+'?n=10');if(!r.ok)throw new Error(r.status);
    const rows=await r.json();
    if(!rows.length){lbBody.innerHTML='<p class="muted">No scores yet. Be the first!</p>';return}
    const me=getNick();
    const isAdmin=me===ADMIN_NICK;
    lbBody.innerHTML='<table class="lbt"><tr><th>#</th><th>Player</th><th>Score</th>'+(isAdmin?'<th></th>':'')+'</tr>'+rows.map((x,i)=>'<tr class="'+(x.name===me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(x.name)+'</td><td>'+x.score+'</td>'+(isAdmin?'<td><button class="lbDel" data-name="'+esc(x.name)+'" style="padding:4px 8px">Remove</button></td>':'')+'</tr>').join('')+'</table>'+(isAdmin?'<div style="margin-top:12px"><button id="lbClear" style="background:#ff4d6d;color:#fff">Clear whole board</button></div>':'');
    if(isAdmin){
      lbBody.querySelectorAll('.lbDel').forEach(b=>b.onclick=()=>adminDelete(game,b.dataset.name));
      $('lbClear').onclick=()=>adminDelete(game,null);
    }
  }catch(e){lbBody.innerHTML='<p class="muted">Couldn’t reach the leaderboard server. It may be waking up. Try again in a minute.</p>'}
}
/* Admin tools: only shown to the admin nickname. The key is asked for each time and never stored in this file. */
const ADMIN_NICK='admin18843130';
async function adminDelete(game,name){
  const key=prompt(name?'Admin key to remove "'+name+'":':'Admin key to clear the whole '+game.name+' board:');
  if(!key)return;
  if(!name&&!confirm('Clear every score on '+game.name+'? This cannot be undone.'))return;
  const url=SCORE_API+'/admin/scores/'+encodeURIComponent(game.id)+(name?'/'+encodeURIComponent(name):'');
  try{const r=await fetch(url,{method:'DELETE',headers:{'x-admin-key':key}});
    if(!r.ok)throw new Error(r.status);
    openLeaderboard(game);
  }catch(e){alert('Could not remove. Check the admin key, and that the server has been updated.')}
}
updateNickBtn();
if(!getNick())askNick(true);

/* ===== PREMIUM REDEEM ===== */
const premOv=$('premOv'),premIn=$('premIn'),premMsg=$('premMsg');
function updatePremBtn(){const u=premiumUntil();$('premBtn').textContent=isPremium()?'⭐ Premium until '+new Date(u).toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}):'⭐ Redeem premium'}
function openRedeem(gameName){premOv.style.display='flex';premMsg.textContent=gameName?gameName+' is a premium game. Redeem a code to play it.':'';premIn.value='';setTimeout(()=>premIn.focus(),50);updatePremBtn()}
async function doRedeem(){premMsg.textContent='Checking code…';const r=await redeemPremium(premIn.value);if(r.ok){premMsg.textContent='Premium unlocked for '+durLabel(r.days)+'!';updatePremBtn();renderCards();setTimeout(()=>premOv.style.display='none',900)}else premMsg.textContent=r.error}
$('premBtn').onclick=()=>openRedeem('');
$('premGo').onclick=doRedeem;
premIn.addEventListener('keydown',e=>{if(e.key==='Enter')doRedeem()});
$('premClose').onclick=()=>premOv.style.display='none';
const cancelBtn=$('premCancel');
function renderCancel(){cancelBtn.style.display=isPremium()?'inline-block':'none'}
function cancelPlan(){
  if(!isPremium())return;
  if(!confirm('This will remove the rest of your premium time. Refunds will not be given. Continue?'))return;
  try{localStorage.removeItem('xen_premium_until')}catch(e){}
  premMsg.textContent='Your premium plan was cancelled on this device.';
  updatePremBtn();renderCards();renderCancel();
}
cancelBtn.onclick=cancelPlan;
const _openRedeemBase=openRedeem;
openRedeem=function(gameName){_openRedeemBase(gameName);renderCancel()};
updatePremBtn();

/* ===== ADMIN: PREMIUM CODES (only shown to the admin nickname) ===== */
let admKey=null;
function updateAdminBtn(){const b=$('admPremBtn');if(b)b.style.display=getNick()===ADMIN_NICK?'inline-block':'none'}
// The admin key is asked for once per page visit. It is never saved in this file or in the browser.
async function admCall(method,path,body){
  if(!admKey){admKey=prompt('Admin key (kept only until you reload this page):');if(!admKey)throw new Error('Cancelled.')}
  const headers={'x-admin-key':admKey};if(body)headers['Content-Type']='application/json';
  const r=await fetch(SCORE_API+path,{method,headers,body:body?JSON.stringify(body):undefined});
  const j=await r.json().catch(()=>({}));
  if(r.status===401){admKey=null;throw new Error('Wrong admin key.')}
  if(!r.ok)throw new Error(j.error||'Server error '+r.status);
  return j;
}
const admOv=$('admPremOv'),admList=$('admList'),admErr=$('admErr'),admNew=$('admNew');
function openAdmin(){admOv.style.display='flex';admErr.textContent='';admNew.textContent='';admRefresh()}
async function admRefresh(){
  admList.innerHTML='<p class="muted">Loading…</p>';
  try{const rows=await admCall('GET','/admin/premium/codes');
    if(!rows.length){admList.innerHTML='<p class="muted">No codes yet.</p>';return}
    admList.innerHTML='<table class="lbt"><tr><th>Code</th><th>Length</th><th>Status</th><th></th></tr>'+rows.map(x=>'<tr><td style="font-family:ui-monospace,monospace">'+esc(x.code)+'</td><td>'+esc(x.label)+'</td><td>'+(x.used?'Used '+new Date(x.usedAt).toLocaleDateString():'Unused')+'</td><td>'+(x.used?'':'<button class="admDel" data-code="'+esc(x.code)+'" style="padding:4px 8px">Delete</button>')+'</td></tr>').join('')+'</table>';
    admList.querySelectorAll('.admDel').forEach(b=>b.onclick=()=>admDelete(b.dataset.code));
  }catch(e){admList.innerHTML='';admErr.textContent=e.message}
}
async function admCreate(days){
  admErr.textContent='';admNew.textContent='Making code…';
  try{const j=await admCall('POST','/admin/premium/codes',{days});admNew.textContent=j.code;admErr.textContent=j.label+' code. It works once.';admRefresh()}
  catch(e){admNew.textContent='';admErr.textContent=e.message}
}
async function admDelete(code){
  if(!confirm('Delete unused code '+code+'?'))return;
  try{await admCall('DELETE','/admin/premium/codes/'+encodeURIComponent(code));admRefresh()}catch(e){admErr.textContent=e.message}
}
$('admPremBtn').onclick=openAdmin;
$('admPremClose').onclick=()=>admOv.style.display='none';
document.querySelectorAll('#admPremOv [data-days]').forEach(b=>b.onclick=()=>admCreate(+b.dataset.days));
updateAdminBtn();
} else {
  gameload()
}
}
