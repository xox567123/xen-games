'use strict';
/* ============ XEN GAMES — shared engine ============ */
const $=id=>document.getElementById(id),R=Math.random,TAU=Math.PI*2;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,rr=(a,b)=>a+R()*(b-a),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),dist=(x,y)=>Math.hypot(x,y);
const W=900,H=560,cv=$('gc'),g=cv.getContext('2d');
let AC;function ac(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();return AC}
function beep(f,d=.1,ty='square',v=.05,f2){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2||f,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn).connect(AC.destination);o.start();o.stop(t+d)}
let NB;function noise(d=.1,v=.1,f1=1000,f2=200,ty='lowpass'){if(!AC)return;if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=R()*2-1}const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=NB;fl.type=ty;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(gn).connect(AC.destination);s.start(t,R()*.3);s.stop(t+d)}
function gLine(g,x1,y1,x2,y2){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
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
function openGame(o){if(ctrl&&ctrl.destroy)ctrl.destroy();$('domLayer').style.display='none';$('domLayer').innerHTML='';cur=o;ctrl=null;best=getBest(o.id);score=0;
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

/* ---- 16. TOWER DEFENSE: Iron Line ---- */
reg({id:'td',name:'Iron Line',genre:'Tower Defense',emoji:'🛡️',tag:'strategy',bg:'#0a1018',
 desc:'Build turrets along the path and stop the creeps before they break through.',hint:'Click open ground to build a turret (50g). Turrets auto-fire. Don’t let 20 creeps through.',
 thumb(g){g.fillStyle='#0a1018';g.fillRect(0,0,900,560);const path=[[0,120],[700,120],[700,300],[200,300],[200,440],[900,440]];g.strokeStyle='#2a3350';g.lineWidth=46;g.lineJoin='round';g.beginPath();path.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.stroke();g.strokeStyle='#39e6c3';for(const t of[[520,120],[700,220],[360,300]]){g.fillStyle='#182a46';g.beginPath();g.arc(t[0],t[1]+70,24,0,TAU);g.fill();g.fillStyle='#39e6c3';g.fillRect(t[0]-6,t[1]+40,12,40)}g.fillStyle='#ff4d6d';for(const c of[[300,120],[700,250],[260,440]]){g.beginPath();g.arc(c[0],c[1],14,0,TAU);g.fill()}},
 make(api){const PATH=[[-30,120],[700,120],[700,300],[200,300],[200,440],[930,440]];
  let towers,creeps,bullets,gold,lives,wave,spawnN,spawnT,inter,parts;
  function pathLen(){let L=0;for(let i=1;i<PATH.length;i++)L+=Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]);return L}
  const TOTAL=pathLen();
  function posAt(d){for(let i=1;i<PATH.length;i++){const seg=Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]);if(d<=seg){const t=d/seg;return[PATH[i-1][0]+(PATH[i][0]-PATH[i-1][0])*t,PATH[i-1][1]+(PATH[i][1]-PATH[i-1][1])*t]}d-=seg}return PATH[PATH.length-1]}
  function onPath(x,y){let d=0;for(let i=1;i<PATH.length;i++){const ax=PATH[i-1][0],ay=PATH[i-1][1],bx=PATH[i][0],by=PATH[i][1],dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,t=clamp(((x-ax)*dx+(y-ay)*dy)/L2,0,1),px=ax+dx*t,py=ay+dy*t;if(Math.hypot(x-px,y-py)<34)return true}return false}
  function startWave(){wave++;spawnN=5+wave*2;spawnT=0;inter=Math.max(.35,.9-wave*.04)}
  function reset(){towers=[];creeps=[];bullets=[];parts=[];gold=120;lives=20;wave=0;startWave();api.setScore(0)}
  this.start=reset;
  this.pointer=(x,y,type)=>{if(type!=='down'||!running)return;if(y<40)return;if(gold<50||onPath(x,y))return;if(towers.some(t=>Math.hypot(t.x-x,t.y-y)<42))return;
   towers.push({x,y,cd:0,range:120,rof:.55,dmg:8+wave,ang:0});gold-=50;beep(500,.08,'sine',.05,900)};
  this.update=dt=>{
   if(spawnN>0){spawnT-=dt;if(spawnT<=0){spawnT=inter;spawnN--;const boss=spawnN===0&&wave%3===0;creeps.push({d:0,hp:(14+wave*8)*(boss?4:1),mhp:(14+wave*8)*(boss?4:1),sp:46+wave*2,g:4+wave,boss})}}
   for(const c of creeps){c.d+=c.sp*dt;const p=posAt(c.d);c.x=p[0];c.y=p[1];if(c.d>=TOTAL){c.dead=true;lives--;vigFlash=.4;beep(140,.2,'sawtooth',.06,60);if(lives<=0){api.over('OVERRUN','Wave '+wave,'Score '+api.getScore())}}}
   for(const t of towers){t.cd-=dt;let best=null,bd=t.range;for(const c of creeps)if(!c.dead){const dd=Math.hypot(c.x-t.x,c.y-t.y);if(dd<bd){bd=dd;best=c}}
    if(best){t.ang=Math.atan2(best.y-t.y,best.x-t.x);if(t.cd<=0){t.cd=t.rof;bullets.push({x:t.x,y:t.y-30,tx:best,dmg:t.dmg});beep(760,.04,'square',.03,1100)}}}
   for(const b of bullets){if(b.tx.dead){b.dead=true;continue}const dx=b.tx.x-b.x,dy=b.tx.y-b.y,d=Math.hypot(dx,dy)||1;b.x+=dx/d*620*dt;b.y+=dy/d*620*dt;
    if(d<16){b.tx.hp-=b.dmg;b.dead=true;for(let i=0;i<3;i++)parts.push({x:b.x,y:b.y,vx:rr(-60,60),vy:rr(-60,60),l:.3});if(b.tx.hp<=0&&!b.tx.dead){b.tx.dead=true;gold+=b.tx.g;api.add(10+b.tx.g);beep(300,.08,'square',.04,120)}}}
   bullets=bullets.filter(b=>!b.dead);creeps=creeps.filter(c=>!c.dead);for(const p of parts)p.l-=dt,p.x+=p.vx*dt,p.y+=p.vy*dt;parts=parts.filter(p=>p.l>0);
   vigFlash=Math.max(0,(vigFlash||0)-dt);
   if(!creeps.length&&spawnN<=0){gold+=20+wave*5;api.add(50);startWave()}};
  let vigFlash=0;
  this.render=g=>{
   g.strokeStyle='#1b2338';g.lineWidth=46;g.lineJoin='round';g.lineCap='round';g.beginPath();PATH.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.stroke();
   g.strokeStyle='#2a3350';g.lineWidth=40;g.stroke();
   for(const t of towers){g.fillStyle='#223a5e';g.beginPath();g.arc(t.x,t.y,16,0,TAU);g.fill();g.save();g.translate(t.x,t.y);g.rotate(t.ang);g.fillStyle='#39e6c3';g.fillRect(0,-5,26,10);g.restore()}
   for(const c of creeps){g.fillStyle=c.boss?'#ff2d55':'#ff7a4d';const r=c.boss?18:11;g.beginPath();g.arc(c.x,c.y,r,0,TAU);g.fill();g.fillStyle='#200';g.fillRect(c.x-r,c.y-r-7,r*2,4);g.fillStyle='#4de';g.fillRect(c.x-r,c.y-r-7,r*2*clamp(c.hp/c.mhp,0,1),4)}
   g.fillStyle='#ffe9a0';for(const b of bullets){g.beginPath();g.arc(b.x,b.y,3,0,TAU);g.fill()}
   g.fillStyle='#ff9a5a';for(const p of parts){g.globalAlpha=clamp(p.l/.3);g.fillRect(p.x-2,p.y-2,4,4)}g.globalAlpha=1;
   if(vigFlash){g.fillStyle='rgba(255,40,60,'+vigFlash+')';g.fillRect(0,0,W,H)}
   g.fillStyle='#0a0f1c';g.fillRect(0,0,W,36);g.fillStyle='#ffd23a';g.font='800 16px system-ui';g.textAlign='left';g.fillText('💰 '+gold,16,25);g.fillStyle='#ff6b7d';g.fillText('♥ '+lives,120,25);g.fillStyle='#9fe6c0';g.fillText('Wave '+wave,210,25);
   g.fillStyle='#8da0c0';g.font='600 13px system-ui';g.textAlign='right';g.fillText('Click ground to build (50g)',W-16,25);g.textAlign='left'};
 }});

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
   b.textContent=txt;msgs.appendChild(b);msgs.scrollTop=msgs.scrollHdeight=msgs.scrollHeight;beep(me?520:760,.05,'sine',.03,me?700:1000)}
  const pick=a=>a[Math.floor(R()*a.length)];
  const jokes=['Why did the zombie skip school? He felt rotten!','I told my computer I needed a break — now it won’t stop sending me KitKats.','Why was the JavaScript developer sad? Because he didn’t Node how to Express himself.','What do you call a dinosaur that codes? A Megabyte-saurus!','Why did the gamer bring a ladder? To reach the next level!'];
  const facts=['XEN GAMES has 25 games packed into a few tiny files.','Dead Wave is a full 3D zombie shooter running right in your browser.','The whole arcade saves your high scores on your own device.','You can build turrets in Iron Line and race laps in Night Circuit.','Light Cycles and Duel are both two-player on one keyboard!'];
  function calc(t){const m=t.replace(/[^0-9+\-*/.() ]/g,'').trim();if(!m||!/[0-9]/.test(m)||!/[+\-*/]/.test(m))return null;try{if(/^[0-9+\-*/.() ]+$/.test(m)){const v=Function('"use strict";return('+m+')')();if(typeof v==='number'&&isFinite(v))return m+' = '+(Math.round(v*1e6)/1e6)}}catch(e){}return null}
  function reply(raw){const t=raw.toLowerCase().trim();const c=calc(t);if(c)return c;
   if(/\b(hi|hey|hello|yo|sup|hiya)\b/.test(t))return pick(['Hey'+(name?' '+name:'')+'! 👋 What’s up?','Hello there! How can I help?','Hi! Wanna hear a joke, or ask me something?']);
   if(/how are you|how r u|how are u/.test(t))return pick(['Running at a smooth 60 frames per second, thanks! You?','Feeling byte-sized and brilliant. How about you?']);
   if(/my name is|i am |i'm |im /.test(t)){const m=raw.match(/(?:my name is|i am|i'm|im)\s+([a-z]+)/i);if(m){name=m[1].replace(/^./,x=>x.toUpperCase());localStorage.setItem('xen_bot_name',name);return'Nice to meet you, '+name+'! I’ll remember that. 😊'}}
   if(/what.*my name|who am i/.test(t))return name?'You’re '+name+'! 🙂':'You haven’t told me yet — say "my name is ..."';
   if(/joke|funny|laugh/.test(t))return pick(jokes);
   if(/\b(xen|game|arcade|play)\b/.test(t))return pick(facts);
   if(/dead wave|zombie/.test(t))return'Dead Wave is our 3D zombie shooter — real guns, a sword, AND a knife. Try aiming with right-click!';
   if(/time|clock/.test(t))return'It’s '+new Date().toLocaleTimeString()+' right now.';
   if(/date|day|today/.test(t))return'Today is '+new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'.';
   if(/thank/.test(t))return pick(['Anytime! 💚','You’re welcome!','No problem at all.']);
   if(/bye|see ya|goodbye|cya/.test(t))return pick(['See you later! 👋','Bye! Go score some high scores.']);
   if(/your name|who are you|what are you/.test(t))return'I’m XenBot, the little helper that lives inside XEN GAMES. 🤖';
   if(/love|cool|awesome|great|nice/.test(t))return pick(['Aww, you’re pretty great yourself! 💚','That means a lot — thanks!']);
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
  card.innerHTML=`<div class="thumb"></div>${game.badge?`<span class="badge">${game.badge}</span>`:''}${best?`<span class="best">★ ${best.toLocaleString()}</span>`:''}<div class="meta"><h3>${game.name}</h3><div class="gen">${game.genre}</div></div>`;
  card.querySelector('.thumb').appendChild(thumbCanvas(game));
  card.onclick=()=>openGame(game);grid.appendChild(card)}
 $('count').textContent=GAMES.length+' games • '+list.length+' shown}'.replace('}','')}
renderCards();
