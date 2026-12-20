/* ================= layout ================= */
const cv=$('cv'),ctx=cv.getContext('2d');
let W=1,H=1,dpr=1,K=1,OX=0,SH=1280,DW=800,SY=810,FY=950,CS=108,MY=720;
let bgHome=null,bgPlay=null,bgRoom=null,mode='home';
function layout(){
  dpr=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,innerWidth);H=Math.max(1,innerHeight);
  DW=Math.min(W,H*.64);K=DW/800;OX=(W-DW)/2;SH=H/K;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const r=document.documentElement.style;r.setProperty('--k',K);r.setProperty('--sh',SH+'px');r.setProperty('--oxz',OX/K+'px');
  SY=Math.round(SH-470);FY=Math.round(SH-330);CS=112;MY=SY-14-CS*1.0;
  const set=(id,top)=>{const e=$(id);if(e)e.style.top=top+'px';};
  set('bubble',Math.max(SY-140,662));set('tray',SY+70);set('hint',SH-240);
  $('bubble').style.left='290px';
  set('cdBox',SY-660);set('contBub',SY-420);$('contDark').style.top=(SY+40)+'px';$('contBtns').style.top=(SY+140)+'px';
  set('resCloud',SY-700);$('resDark').style.top=(SY+40)+'px';$('resBtns').style.top=(SY+120)+'px';set('bResHome',SY+90);
  bgHome=bgPlay=bgRoom=null;for(const k in foodCache)delete foodCache[k];
}
function offscreen(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.setTransform(dpr*K,0,0,dpr*K,dpr*OX,0);return [c,g];}
function getBg(which){
  if(which==='home'&&bgHome)return bgHome;if(which==='play'&&bgPlay)return bgPlay;if(which==='room'&&bgRoom)return bgRoom;
  const [c,g]=offscreen();
  if(which==='room')paintRoom(g,S.room.use);
  else paintTheme(g,S.theme,{x0:-OX/K,x1:(W-OX)/K,h:SH,sy:SY,fy:FY,split:which==='play',divider:which==='play'});
  stylize(c);
  if(which==='home')bgHome=c;else if(which==='play')bgPlay=c;else bgRoom=c;return c;}
function invalidateBg(){bgHome=bgPlay=bgRoom=null;}
function stylize(c){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);
  if(STYLE==='pixel'){const f=Math.max(2,Math.round(5*K*dpr)),sm=document.createElement('canvas');sm.width=Math.ceil(c.width/f);sm.height=Math.ceil(c.height/f);
    sm.getContext('2d').drawImage(c,0,0,sm.width,sm.height);g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;g.drawImage(sm,0,0,sm.width*f,sm.height*f);g.imageSmoothingEnabled=true;}
  if(STYLE==='vintage'){let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const m=Math.max(c.width,c.height);
    for(let i=0;i<40;i++){const r=m*(.04+rnd()*.12);const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,rnd()<.5?'rgba(150,115,70,.035)':'rgba(255,252,240,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');
      g.save();g.translate(rnd()*c.width,rnd()*c.height);g.fillStyle=gr;g.fillRect(-r,-r,r*2,r*2);g.restore();}
    for(let i=0;i<c.width*c.height/2500;i++){g.fillStyle='rgba(120,90,55,.06)';g.fillRect(rnd()*c.width,rnd()*c.height,dpr,dpr);}
    const vg=g.createRadialGradient(c.width/2,c.height*.45,Math.min(c.width,c.height)*.45,c.width/2,c.height*.45,m*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(140,105,60,.12)');g.fillStyle=vg;g.fillRect(0,0,c.width,c.height);}}
function applyStyle(){STYLE=S.style||'cartoon';cv.style.filter=STYLE==='vintage'?'sepia(.45) saturate(.8)':'none';
  for(const k in catCache)delete catCache[k];for(const k in foodCache)delete foodCache[k];invalidateBg();}
const toDesign=(cx,cy)=>[(cx-OX)/K,cy/K];

/* ================= cats on screen ================= */
const cats=[{x:200,pose:'idle',pt:0,blink:0,nb:2,bounce:0,open:0,chew:0,sad:0},{x:600,pose:'idle',pt:0,blink:0,nb:3.1,bounce:0,open:0,chew:0,sad:0}];
function catTick(dt){for(const c of cats){c.bounce=Math.max(0,c.bounce-dt*4);c.chew=Math.max(0,c.chew-dt);c.sad=Math.max(0,c.sad-dt);c.pt=Math.max(0,c.pt-dt);
  c.nb-=dt;if(c.nb<=0){c.blink=.13;c.nb=2+Math.random()*3;}c.blink=Math.max(0,c.blink-dt);}}
function catPose(i,fallback){const c=cats[i];if(c.chew>0)return'chew';if(c.sad>0)return'sad';if(c.pt>0)return c.pose;return fallback||'idle';}
function drawDuet(t,poseOverride){
  for(let i=0;i<2;i++){const c=cats[i],pose=poseOverride||catPose(i);
    drawCat(ctx,catById(S.duet[i]),pose,c.x,SY-14,CS,t,{side:i?1:-1,blink:c.blink>0,bounce:c.bounce,open:pose==='idle'?c.open:0,ph:i*2});}}

/* ================= effects ================= */
const parts=[],floaters=[];
function crumbs(x,y,col,n){for(let i=0;i<n&&parts.length<300;i++){const a=-Math.PI*Math.random(),v=80+Math.random()*220;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:1,col:col[i%col.length],r:3+Math.random()*4});}}
function floatTxt(x,y,txt,col){floaters.push({x,y,txt,col,life:1});}
function drawFx(dt){
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt*1.5;if(p.life<=0){parts.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=600*dt;
    ctx.globalAlpha=Math.min(1,p.life*1.5);oval(ctx,p.x,p.y,p.r,p.r,p.col);}
  ctx.textAlign='center';ctx.font='40px "Patrick Hand",cursive';
  for(let i=floaters.length-1;i>=0;i--){const f=floaters[i];f.life-=dt*1.2;if(f.life<=0){floaters.splice(i,1);continue;}f.y-=dt*70;
    ctx.globalAlpha=Math.min(1,f.life*2);ctx.lineWidth=6;ctx.strokeStyle='#fffaf3';ctx.strokeText(f.txt,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y);}
  ctx.globalAlpha=1;}
const CRUMB={ice:['#f7a8bf','#f2c27a','#8a5a44'],donut:['#e9b06a','#f7a8bf','#ffd257'],sushi:['#fffaf3','#ff9a6b','#3d5a44'],cupcake:['#f7a8bf','#8fcdf0','#ef5a6f'],cookie:['#dca468','#6b3d2a'],fruit:['#ef4f63','#ffa94d','#6cc46a']};

/* ================= game ================= */
let game=null,clockOff=null;
function songT(){const a=ac.currentTime-(ac.outputLatency||0),p=performance.now()/1000,want=a-p;
  if(clockOff===null||Math.abs(want-clockOff)>.05)clockOff=want;else clockOff+=(want-clockOff)*.03;return p+clockOff-game.t0;}
function buildItems(song,diff){const out=[],n0=song.charts[diff];let vi=0;const nv=FOOD_VAR[S.food];
  for(const [t,s,x,ty,te,x2] of n0){const px=a=>s*400+50+a*300;
    out.push({t,s,x:px(x),head:true,v:(vi++)%nv,state:0});
    if(te>t){const n=Math.max(1,Math.floor((te-t)/.16));for(let k=1;k<=n;k++){const tt=t+(te-t)*k/n,u=k/n,e=u*u*(3-2*u);
      out.push({t:tt,s,x:px(ty===2?x+(x2-x)*e:x),head:false,state:0});}}}
  return out.sort((a,b)=>a.t-b.t);}
async function startGame(idx,diff){
  initAudio();if(!ac)return;stopGame();const song=SONGS[idx];S.song=idx;S.diff=diff;
  const D=DIFFS[diff],boost={};
  for(const b of BOOSTS)if(S.boost[b.id]){if(S.fish>=b.cost){S.fish-=b.cost;boost[b.id]=true;}S.boost[b.id]=false;}
  persist();
  showScreen('load');
  let bf;try{bf=await loadSong(song);}catch(e){toast('Could not load the song');showScreen('home');return;}
  const D2=Object.assign({},D);if(boost.magnet)D2.catchR*=1.45;
  const mg=ac.createGain(),vg=ac.createGain();mg.gain.value=S.vol.mus;vg.gain.value=S.vol.meow;mg.connect(master);vg.connect(master);
  const lead=Math.max(D.fall+.6,2.8),t0=ac.currentTime+lead;
  const ms=ac.createBufferSource(),vs=ac.createBufferSource();ms.buffer=bf.music;vs.buffer=bf.meow;ms.connect(mg);vs.connect(vg);ms.start(t0);vs.start(t0);
  const hearts=D.hearts+(boost.heart?1:0);
  game={idx,song,diff,D:D2,items:buildItems(song,diff),t0,mg,vg,srcs:[ms,vs],hearts,maxH:hearts,stars:0,eaten:[0,0],bits:0,miss:0,cont:0,first:0,
    over:false,paused:false,frozen:false,countdown:0,tgt:[200,600],ptr:new Map(),boost,lastSt:-9,shake:0,spd:(MY+80)/D.fall,end:song.length};
  cats[0].x=200;cats[1].x=600;clockOff=null;parts.length=floaters.length=0;
  showScreen('play');
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>game&&(game.wl=w)).catch(()=>{});}catch(e){}
}
function stopGame(){if(!game)return;try{game.srcs.forEach(s=>s.stop());}catch(e){}try{game.mg.disconnect();game.vg.disconnect();}catch(e){}
  try{game.wl&&game.wl.release();}catch(e){}game=null;if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});}
function duck(){const g=game.vg.gain,t=ac.currentTime,v=S.vol.meow;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v*.12,t+.03);g.linearRampToValueAtTime(v,t+.5);}
function update(st,dt){
  const G=game,R=G.D.catchR;
  for(let s=0;s<2;s++){cats[s].x+=(G.tgt[s]-cats[s].x)*Math.min(1,dt*22);cats[s].open=0;}
  for(let i=G.first;i<G.items.length;i++){const it=G.items[i];if(it.t>st+.45)break;
    if(it.state)continue;const c=cats[it.s];
    if(it.head&&it.t-st<.42)c.open=Math.max(c.open,1-(it.t-st)/.42);
    if(st>=it.t-.045&&Math.abs(it.x-c.x)<=R){it.state=1;
      if(it.head){G.eaten[it.s]++;c.chew=.32;c.bounce=.6;c.sad=0;SFX.nom();crumbs(c.x,MY,CRUMB[S.food],8);}
      else{G.bits++;SFX.bit();crumbs(c.x,MY,['#fff3b0','#ffd257'],3);}}
    else if(st>it.t+.07){it.state=2;it.mt=st;
      if(it.head){G.miss++;G.hearts--;G.shake=.4;c.sad=.9;c.chew=0;SFX.miss();duck();
        if(G.hearts<=0){fail();return;}}}}
  while(G.first<G.items.length){const it=G.items[G.first];if(it.state===1||it.state===3||(it.state===2&&st>it.mt+.8))G.first++;else break;}
  const p=st/G.end;while(G.stars<2&&p>=STARS_AT[G.stars]){G.stars++;SFX.star();floatTxt(400,140,'★','#f0b83a');}
  if(!G.over&&st>G.end+.4)finish(true);
}
function fail(){const G=game;G.frozen=true;ac.suspend().catch(()=>{});cats[0].sad=cats[1].sad=99;setTimeout(()=>{if(game===G&&!G.over)openCont();},700);}
function continueGame(){const G=game;if(!G)return;G.cont++;G.hearts=G.maxH;const st=G.lastSt;
  for(const it of G.items)if(it.state===0&&it.t<st+1.1)it.state=3;
  cats[0].sad=cats[1].sad=0;G.countdown=3;showScreen('play');}
function finish(win){const G=game;if(!G||G.over)return;G.over=true;G.frozen=false;
  const D=DIFFS[G.diff],stars=win?3:G.stars,id=G.song.id;
  const b=S.best[id]||(S.best[id]={});b[G.diff]=Math.max(b[G.diff]|0,stars);
  let fish=0,coins=0,card=0,newCat=null,lvUps=0;
  if(win){const perfect=G.miss===0&&G.cont===0;fish=Math.round(D.fish*(perfect?1.5:1)*(G.boost.gold?2:1))+Math.floor(G.bits/4);coins=D.coins+(perfect?10:0);card=D.card;
    const fc=featuredCat();if(fc){S.cards[fc.id]=(S.cards[fc.id]|0)+card;if(S.cards[fc.id]>=100){S.cards[fc.id]=100;S.owned.push(fc.id);newCat=fc;}}}
  for(let s=0;s<2;s++){const cid=S.duet[s],l0=lvlOf(cid);S.xp[cid]=xpOf(cid)+G.eaten[s];lvUps+=lvlOf(cid)-l0;}
  coins+=lvUps*20;S.fish+=fish;S.coins+=coins;S.plays++;persist();
  if(win){SFX.win();setTimeout(()=>SFX.mew(1.1),500);}else SFX.sad();
  try{ac.state==='suspended'&&ac.resume();}catch(e){}
  try{G.srcs.forEach(s=>s.stop(ac.currentTime+.3));}catch(e){}
  G.result={win,stars,fish,coins,card,newCat,lvUps};
  setTimeout(()=>{if(game===G)openResult();},win?500:300);}
function pauseGame(){const G=game;if(!G||G.over||G.paused||G.frozen)return;G.paused=true;G.ptr.clear();ac.suspend().catch(()=>{});$('mPause').classList.remove('hide');}
function resumeGame(){const G=game;$('mPause').classList.add('hide');if(!G)return;G.countdown=3;G.frozen=true;G.paused=false;}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&mode==='play')pauseGame();});

/* ================= input ================= */
function sideRange(s){return s?[450,750]:[50,350];}
cv.addEventListener('pointerdown',e=>{
  if(mode==='play'&&game&&!game.over){e.preventDefault();const [x]=toDesign(e.clientX,e.clientY),s=x<400?0:1;game.ptr.set(e.pointerId,s);const [a,b]=sideRange(s);game.tgt[s]=Math.min(b,Math.max(a,x));return;}
  if(mode==='room'){const [x,y]=toDesign(e.clientX,e.clientY);roomTap(x,y);}
});
cv.addEventListener('pointermove',e=>{if(mode!=='play'||!game)return;const s=game.ptr.get(e.pointerId);if(s===undefined)return;const [x]=toDesign(e.clientX,e.clientY),[a,b]=sideRange(s);game.tgt[s]=Math.min(b,Math.max(a,x));});
const lift=e=>{if(game)game.ptr.delete(e.pointerId);};
cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
document.addEventListener('contextmenu',e=>e.preventDefault());

/* ================= drawing ================= */
function drawBowl(t){const x=400,y=SY-12;
  const items=[[-34,-38],[34,-38],[0,-58]];const nv=FOOD_VAR[S.food];
  items.forEach(([a,b],i)=>ctx.drawImage(foodSprite(S.food,i%nv,30,dpr*K),x+a-39,y+b-39,78,78));
  ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x-82,y-26);ctx.lineTo(x+82,y-26);ctx.lineTo(x+62,y+12);ctx.lineTo(x-62,y+12);ctx.closePath();ctx.fillStyle='#f0942e';ctx.fill();ctx.stroke();
  oval(ctx,x,y-26,82,12,'#f7ad55',INK,4);oval(ctx,x,y-4,10,7,'#ffd9a8');[[-9,-11],[-3,-15],[3,-15],[9,-11]].forEach(([a,b])=>oval(ctx,x+a,y+b,3.5,3.5,'#ffd9a8'));}
function drawBuddy(x,y,t){const id=S.room.use.buddy;if(!id||id==='d0')return;ctx.save();ctx.translate(x,y+Math.abs(Math.sin(t*2))*-6);drawRoomItem(ctx,'buddy',id,0,0,1.5);ctx.restore();}
function drawHud(st){const G=game;
  // progress track
  const x0=176,x1=486,y=86;rr(ctx,x0,y-8,x1-x0,16,8);ctx.fillStyle='rgba(107,74,62,.35)';ctx.fill();
  const p=Math.max(0,Math.min(1,st/G.end));rr(ctx,x0,y-8,(x1-x0)*p,16,8);ctx.fillStyle='rgba(107,74,62,.75)';ctx.fill();
  const sp=foodSprite(S.food,0,26,dpr*K);ctx.drawImage(sp,x0-34-6,y-34,68,68);
  STARS_AT.forEach((f,i)=>drawStarIcon(ctx,x0+(x1-x0)*f,y,52,G.stars>i||(i===2&&G.over&&G.result&&G.result.win)));
  // hearts
  const sh=G.shake>0?Math.sin(G.shake*60)*6:0;for(let i=0;i<G.maxH;i++)drawHeartIcon(ctx,750-i*42+sh,84,50,i<G.hearts);
  if(G.countdown>0){const n=Math.ceil(G.countdown);oval(ctx,400,SY-520,90,90,'#7e6052');ctx.fillStyle='#fff';ctx.font='130px "Patrick Hand",cursive';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,400,SY-512);ctx.textBaseline='alphabetic';}}
function drawItems(st){const G=game,r=G.D.r,sz=r*2.6;
  for(let i=G.first;i<G.items.length;i++){const it=G.items[i];if(it.t-st>G.D.fall+.25)break;if(it.state===1||it.state===3)continue;
    const y=MY-(it.t-st)*G.spd;let a=1;if(it.state===2){a=1-(st-it.mt)/.8;if(a<=0)continue;}ctx.globalAlpha=a;
    if(it.head){ctx.drawImage(foodSprite(S.food,it.v,r,dpr*K),it.x-sz/2,y-sz/2,sz,sz);}
    else{starPath(ctx,it.x,y,r*.36,r*.18,st*3);ctx.fillStyle='#ffe27a';ctx.fill();ctx.strokeStyle='#e0a72e';ctx.lineWidth=2;ctx.stroke();}}
  ctx.globalAlpha=1;}
let lastT=0,homeIdle=3;
function frame(now){requestAnimationFrame(frame);
  const t=now/1000,dt=Math.min(.05,Math.max(0,t-lastT));lastT=t;
  ctx.setTransform(1,0,0,1,0,0);
  const playing=game&&(mode==='play'||mode==='cont'||mode==='res');
  ctx.drawImage(getBg(mode==='room'?'room':playing?'play':'home'),0,0);
  ctx.setTransform(dpr*K,0,0,dpr*K,dpr*OX,0);
  catTick(dt);
  if(mode==='room'){drawRoomScene(t);return;}
  if(playing&&ac){const G=game;let st=G.lastSt;
    if(!G.paused&&!G.over&&!G.frozen){st=songT();G.lastSt=st;update(st,dt);}
    if(G.countdown>0&&!G.paused){G.countdown-=dt;if(G.countdown<=0){G.countdown=0;G.frozen=false;clockOff=null;ac.resume().catch(()=>{});}}
    G.shake=Math.max(0,G.shake-dt);
    if(game){
      // dashed catch line
      ctx.strokeStyle='rgba(120,90,70,.3)';ctx.lineWidth=3;ctx.setLineDash([22,16]);ctx.beginPath();ctx.moveTo(20,MY);ctx.lineTo(380,MY);ctx.moveTo(420,MY);ctx.lineTo(780,MY);ctx.stroke();ctx.setLineDash([]);
      const res=G.result,ov=res?(res.win?'happy':'cry'):(G.hearts<=0?'sad':null);
      drawDuet(t,ov);
      if(!res)drawItems(st);
      drawFx(dt);if(mode!=='res')drawHud(st);}
    return;}
  // home
  homeIdle-=dt;if(homeIdle<=0){const i=Math.random()<.5?0:1;cats[i].pose='happy';cats[i].pt=1.2;cats[i].bounce=.5;homeIdle=2.5+Math.random()*3;}
  cats[0].x+=(200-cats[0].x)*.2;cats[1].x+=(600-cats[1].x)*.2;
  drawBowl(t);drawDuet(t);drawBuddy(400,SH-110,t);drawFx(dt);
}
