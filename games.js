
'use strict';
/* ============ XEN GAMES — shared engine ============ */
const $=id=>document.getElementById(id),R=Math.random,TAU=Math.PI*2;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,rr=(a,b)=>a+R()*(b-a),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),dist=(x,y)=>Math.hypot(x,y);
const W=900,H=560,cv=$('gc'),g=cv.getContext('2d');
let AC;function ac(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();return AC}
function beep(f,d=.1,ty='square',v=.05,f2){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2||f,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn).connect(AC.destination);o.start();o.stop(t+d)}
let NB;function noise(d=.1,v=.1,f1=1000,f2=200,ty='lowpass'){if(!AC)return;if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=R()*2-1}const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=NB;fl.type=ty;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(gn).connect(AC.destination);s.start(t,R()*.3);s.stop(t+d)}
function rnd(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const bestKey=id=>'xen_best_'+id,getBest=id=>+(localStorage.getItem(bestKey(id))||0),setBest=(id,v)=>localStorage.setItem(bestKey(id),v);

const GAMES=[];function reg(o){GAMES.push(o)}

/* ============ player shell ============ */
let cur=null,ctrl=null,running=false,last=0,score=0,best=0,keys={};
const api={W,H,beep,noise,keys,
 setScore(n){score=Math.round(n);$('pScore').textContent=score;if(score>best){best=score;$('pBest').textContent=best;setBest(cur.id,best)}},
 add(n){api.setScore(score+n)},
 getScore(){return score},
 over(title,msg,hint){running=false;$('ovlTitle').textContent=title||'GAME OVER';$('ovlMsg').textContent=msg||('Score '+score);$('ovlHint').textContent=hint||'';$('ovlBtn').textContent='PLAY AGAIN';$('ovl').style.display='flex'}
};
function openGame(o){cur=o;ctrl=null;best=getBest(o.id);score=0;
 $('pName').textContent=o.name;$('pGen').textContent=o.genre;$('pScore').textContent=0;$('pBest').textContent=best;
 $('player').style.display='flex';
 const fw=$('frameWrap');
 if(o.iframe){fw.style.display='block';cv.style.display='none';$('frame').src=o.iframe;$('ovl').style.display='none';document.querySelectorAll('#ptop .stat,#restart').forEach(e=>e.style.display='none');return}
 fw.style.display='none';cv.style.display='';$('frame').src='';document.querySelectorAll('#ptop .stat').forEach(e=>e.style.display='');$('restart').style.display='';
 ac();ctrl={};o.make.call(ctrl,api);ctrl.start&&ctrl.start();
 $('ovlTitle').textContent=o.name;$('ovlMsg').textContent=o.genre;$('ovlHint').textContent=o.hint||'';$('ovlBtn').textContent='PLAY';$('ovl').style.display='flex';running=false;
}
function startRun(){if(!ctrl)return;score=0;api.setScore(0);$('ovl').style.display='none';ctrl.start&&ctrl.start();running=true;last=performance.now()}
function closeGame(){running=false;ctrl&&ctrl.destroy&&ctrl.destroy();ctrl=null;cur=null;$('player').style.display='none';$('frame').src='';renderCards()}
$('back').onclick=closeGame;$('restart').onclick=startRun;$('ovlBtn').onclick=startRun;
function loop(now){requestAnimationFrame(loop);if(!cur||cur.iframe||!ctrl)return;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(running){ctrl.update(dt)}g.clearRect(0,0,W,H);g.fillStyle=cur.bg||'#0a0e18';g.fillRect(0,0,W,H);ctrl.render(g)}
requestAnimationFrame(loop);
/* input */
function pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(W/r.width),(e.clientY-r.top)*(H/r.height)]}
cv.addEventListener('pointerdown',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'down')});
cv.addEventListener('pointermove',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'move')});
addEventListener('pointerup',e=>{if(!ctrl)return;const[x,y]=pt(e);ctrl.pointer&&ctrl.pointer(x,y,'up')});
addEventListener('keydown',e=>{if(!cur||cur.iframe)return;if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();
 if((e.key==='Enter'||e.key===' ')&&!running&&$('ovl').style.display==='flex'){startRun();return}
 keys[e.code]=true;ctrl&&ctrl.key&&ctrl.key(e.code,true)});
addEventListener('keyup',e=>{if(!cur||cur.iframe)return;keys[e.code]=false;ctrl&&ctrl.key&&ctrl.key(e.code,false)});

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
 desc:'You versus a sharp CPU. First to 7 takes the arena.',hint:'Move the mouse or ↑ ↓ to control your paddle. First to 7 wins.',
 thumb(g){g.fillStyle='#07110e';g.fillRect(0,0,900,560);g.strokeStyle='#ffffff30';g.lineWidth=4;g.setLineDash([16,16]);g.beginPath();g.moveTo(450,0);g.lineTo(450,560);g.stroke();g.setLineDash([]);g.fillStyle='#39e6c3';g.fillRect(40,220,16,120);g.fillStyle='#ff4d6d';g.fillRect(844,180,16,120);g.fillStyle='#fff';g.beginPath();g.arc(450,280,12,0,TAU);g.fill()},
 make(api){let py,ay,ball,ps,as,serve;
  function srv(dir){ball={x:W/2,y:H/2,vx:dir*340,vy:rr(-160,160)};serve=.6}
  function reset(){py=H/2;ay=H/2;ps=0;as=0;srv(R()<.5?1:-1);api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y)=>{py=clamp(y,60,H-60)};
  this.update=dt=>{if(keys.ArrowUp||keys.KeyW)py=clamp(py-460*dt,60,H-60);if(keys.ArrowDown||keys.KeyS)py=clamp(py+460*dt,60,H-60);
   ay+=clamp((ball.y-ay),-300*dt,300*dt)*(.7+as*.02);ay=clamp(ay,60,H-60);
   if(serve>0){serve-=dt;return}ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
   if(ball.y<10){ball.y=10;ball.vy*=-1;beep(500,.04)}if(ball.y>H-10){ball.y=H-10;ball.vy*=-1;beep(500,.04)}
   if(ball.x<64&&ball.x>44&&Math.abs(ball.y-py)<64){ball.x=64;ball.vx=Math.abs(ball.vx)*1.06;ball.vy+=(ball.y-py)*3;beep(700,.05,'square',.05,1000)}
   if(ball.x>W-64&&ball.x<W-44&&Math.abs(ball.y-ay)<64){ball.x=W-64;ball.vx=-Math.abs(ball.vx)*1.06;ball.vy+=(ball.y-ay)*3;beep(700,.05,'square',.05,1000)}
   if(ball.x<0){as++;beep(200,.2,'sawtooth',.05,80);chk(-1)}if(ball.x>W){ps++;api.setScore(ps*100);beep(900,.15,'sine',.05,1300);chk(1)}};
  function chk(dir){if(ps>=7||as>=7){api.setScore(ps*100+(ps>as?500:0));api.over(ps>as?'YOU WIN! 🏆':'CPU WINS',ps+' – '+as,'Score '+api.getScore())}else srv(dir)}
  this.render=g=>{g.strokeStyle='#ffffff20';g.lineWidth=4;g.setLineDash([16,18]);g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.stroke();g.setLineDash([]);
   g.fillStyle='#39e6c3';rnd(44,py-60,16,120,8);g.fill();g.fillStyle='#ff4d6d';rnd(W-60,ay-60,16,120,8);g.fill();
   g.save();g.shadowColor='#fff';g.shadowBlur=14;g.fillStyle='#fff';g.beginPath();g.arc(ball.x,ball.y,11,0,TAU);g.fill();g.restore();
   g.fillStyle='#ffffff30';g.font='900 70px system-ui';g.textAlign='center';g.fillText(ps,W/2-80,80);g.fillText(as,W/2+80,80);g.textAlign='left'};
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

/* ======================================================= HUB ======================================================= */
const grid=$('grid'),filterBox=$('filters');
let activeFilter='all',query='';
const genres=['all',...new Set(GAMES.map(g=>g.tag))];
const label={all:'All',arcade:'Arcade',shooter:'Shooter',puzzle:'Puzzle',rpg:'RPG',clicker:'Clicker'};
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
  card.innerHTML=`<div class="thumb"></div>${game.badge?`<span class="badge">${game.badge}</span>`:''}${best?`<span class="best">★ ${best.toLocaleString()}</span>`:''}<div class="meta"><h3>${game.name}</h3><div class="gen">${game.genre}</div></div>`;
  card.querySelector('.thumb').appendChild(thumbCanvas(game));
  card.onclick=()=>openGame(game);grid.appendChild(card)}
 $('count').textContent=GAMES.length+' games • '+list.length+' shown}'.replace('}','')}
renderCards();
