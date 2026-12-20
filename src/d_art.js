/* ================= art: shared ================= */
const INK='#5e4136';
function rr(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);}
function oval(g,x,y,rx,ry,fill,stroke,lw){g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,7);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();}}
function starPath(g,cx,cy,R,r,rot=0){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+rot+i*Math.PI/5,q=i%2?r:R;g.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q);}g.closePath();}
function canvasOf(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g);return c;}

/* ================= icons ================= */
function drawFishIcon(g,x,y,s){g.save();g.translate(x,y);g.lineJoin='round';g.lineWidth=s*.06;g.strokeStyle='#c98a1e';
  g.beginPath();g.moveTo(s*.18,0);g.lineTo(s*.5,-s*.26);g.quadraticCurveTo(s*.42,0,s*.5,s*.26);g.closePath();g.fillStyle='#f7c948';g.fill();g.stroke();
  g.beginPath();g.ellipse(-s*.08,0,s*.34,s*.24,0,0,7);g.fillStyle='#ffd65a';g.fill();g.stroke();
  g.strokeStyle='#e0a72e';g.lineWidth=s*.04;g.beginPath();g.arc(-s*.02,0,s*.16,-1,1);g.stroke();
  oval(g,-s*.24,-s*.06,s*.045,s*.05,'#5e4136');g.strokeStyle='#5e4136';g.lineWidth=s*.03;g.beginPath();g.arc(-s*.3,s*.06,s*.05,0,2.4);g.stroke();g.restore();}
function drawCoinIcon(g,x,y,s){oval(g,x,y+s*.05,s*.42,s*.4,'#d99a1e');oval(g,x,y,s*.42,s*.4,'#ffd04a','#c98a1e',s*.05);oval(g,x,y,s*.3,s*.28,null,'#f0b43a',s*.04);
  g.fillStyle='#f08c2e';oval(g,x,y+s*.07,s*.11,s*.09,'#f08c2e');[[-.12,-.04],[-.05,-.12],[.05,-.12],[.12,-.04]].forEach(([a,b])=>oval(g,x+a*s,y+b*s,s*.045,s*.05,'#f08c2e'));}
function drawStarIcon(g,x,y,s,on=true){starPath(g,x,y,s*.46,s*.22);g.fillStyle=on?'#ffd85a':'#6b524a';g.fill();if(on){g.strokeStyle='#e6b02e';g.lineWidth=s*.05;g.lineJoin='round';g.stroke();}}
function drawHeartIcon(g,x,y,s,on=true){g.beginPath();g.moveTo(x,y+s*.36);g.bezierCurveTo(x-s*.55,y,x-s*.4,y-s*.42,x,y-s*.14);g.bezierCurveTo(x+s*.4,y-s*.42,x+s*.55,y,x,y+s*.36);g.fillStyle=on?'#4a3530':'rgba(74,53,48,.25)';g.fill();}
const ICO={};
function makeIcons(){
  ICO.fish=canvasOf(128,128,g=>drawFishIcon(g,64,64,120)).toDataURL();
  ICO.coin=canvasOf(128,128,g=>drawCoinIcon(g,64,64,120)).toDataURL();
  ICO.star=canvasOf(128,128,g=>drawStarIcon(g,64,64,124)).toDataURL();
  ICO.card=canvasOf(96,128,g=>{rr(g,10,6,76,116,12);g.fillStyle='#d8ecff';g.fill();g.strokeStyle='#6ea6d8';g.lineWidth=5;g.stroke();drawCat(g,CATS[6],'idle',48,104,40,0,{});}).toDataURL();
  document.querySelectorAll('img[data-ico]').forEach(i=>i.src=ICO[i.dataset.ico]);
}
const STAR_SVG=on=>`<svg viewBox="0 0 64 64"><path d="M32 5 l8.6 17.5 19.3 2.8-14 13.6 3.3 19.2L32 49l-17.2 9.1 3.3-19.2-14-13.6 19.3-2.8z" fill="${on?'#ffd85a':'#6b524a'}" stroke="${on?'#e6b02e':'#6b524a'}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const LOCK_SVG='<svg viewBox="0 0 64 64"><rect x="12" y="28" width="40" height="30" rx="7" fill="#fff"/><path d="M20 28 V20 a12 12 0 0 1 24 0 V28" fill="none" stroke="#fff" stroke-width="7"/><circle cx="32" cy="41" r="5" fill="#6b4a3e"/><rect x="30" y="42" width="4" height="9" fill="#6b4a3e"/></svg>';
const SONG_ICON={
  paw:'<svg viewBox="0 0 64 64"><g fill="#fff6e0"><ellipse cx="32" cy="42" rx="14" ry="11"/><circle cx="14" cy="28" r="6"/><circle cx="25" cy="16" r="6.5"/><circle cx="39" cy="16" r="6.5"/><circle cx="50" cy="28" r="6"/></g></svg>',
  claw:'<svg viewBox="0 0 64 64"><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M14 54 Q20 30 36 8"/><path d="M28 58 Q34 34 50 12"/><path d="M42 60 Q48 40 60 22"/></g></svg>',
  moon:'<svg viewBox="0 0 64 64"><path d="M40 6 A26 26 0 1 0 58 44 A20 20 0 1 1 40 6Z" fill="#fff3d0"/></svg>',
  bolt:'<svg viewBox="0 0 64 64"><path d="M38 3 L12 36 H29 L22 61 L53 24 H35 Z" fill="#ffd257"/></svg>',
  sun:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="15" fill="#ffd257"/><g stroke="#ffd257" stroke-width="5" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g></svg>',
  crown:'<svg viewBox="0 0 64 64"><path d="M6 50 L10 16 L24 32 L32 8 L40 32 L54 16 L58 50 Z" fill="#ffd257"/></svg>'};

/* ================= cats ================= */
function drawCatOld(g,c,pose,x,y,s,t,o){
  o=o||{};const side=o.side===undefined?1:o.side,lw=Math.max(1.5,s*.032);
  g.save();g.translate(x,y);
  const b=o.bounce||0;g.scale(1+b*.04,1-b*.05);
  g.lineJoin='round';g.lineCap='round';g.strokeStyle=INK;g.lineWidth=lw;
  const dk=c.dk,fur=c.fur;
  // shadow
  oval(g,0,s*.02,s*.55,s*.1,'rgba(90,60,45,.18)');
  // tail
  const sw=Math.sin((t||0)*2.4+(o.ph||0))*s*.05;
  const tail=()=>{g.beginPath();g.moveTo(side*s*.3,-s*.08);g.quadraticCurveTo(side*s*.78,-s*.02,side*s*.72,-s*.34+sw);g.quadraticCurveTo(side*s*.68,-s*.52+sw,side*s*.56,-s*.5+sw);};
  tail();g.lineWidth=s*.16+lw*2;g.strokeStyle=INK;g.stroke();tail();g.lineWidth=s*.16;g.strokeStyle=c.pat==='points'?dk:fur;g.stroke();
  if(c.pat==='tabby'){g.save();tail();g.lineWidth=s*.16;g.setLineDash([s*.06,s*.1]);g.strokeStyle=dk;g.stroke();g.restore();}
  g.lineWidth=lw;g.strokeStyle=INK;
  // body
  const body=()=>{g.beginPath();g.moveTo(-s*.4,-s*.02);g.bezierCurveTo(-s*.46,-s*.5,-s*.3,-s*.78,0,-s*.78);g.bezierCurveTo(s*.3,-s*.78,s*.46,-s*.5,s*.4,-s*.02);g.closePath();};
  body();g.fillStyle=fur;g.fill();
  g.save();body();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.07;for(const e of[-1,1])for(let k=0;k<3;k++){g.beginPath();g.moveTo(e*s*.46,-s*(.55-k*.15));g.lineTo(e*s*.28,-s*(.5-k*.15));g.stroke();}}
  if(c.pat==='calico'){oval(g,-s*.28,-s*.55,s*.2,s*.16,dk);oval(g,s*.3,-s*.2,s*.16,s*.18,c.dk2);}
  if(c.pat==='tux'||c.chest){oval(g,0,-s*.42,s*.2,s*.26,c.chest||c.belly);}
  if(c.pat!=='tux'&&!c.chest)oval(g,0,-s*.3,s*.2,s*.26,c.belly);
  g.restore();body();g.strokeStyle=INK;g.lineWidth=lw;g.stroke();
  // front legs
  for(const e of[-1,1]){const lx=e*s*.15;g.beginPath();g.moveTo(lx-s*.08,-s*.4);g.lineTo(lx-s*.08,-s*.04);g.quadraticCurveTo(lx,s*.03,lx+s*.08,-s*.04);g.lineTo(lx+s*.08,-s*.4);
    g.fillStyle=c.pat==='points'?dk:(c.pat==='tux'?c.belly:fur);g.fill();g.stroke();}
  // head
  g.save();g.translate(0,-s*1.02);
  const tilt=pose==='eat'?-.04:0;g.rotate(tilt*side);
  for(const e of[-1,1]){
    g.beginPath();g.moveTo(e*s*.56,-s*.18);g.quadraticCurveTo(e*s*.56,-s*.5,e*s*.48,-s*.62);g.quadraticCurveTo(e*s*.36,-s*.56,e*s*.14,-s*.42);g.closePath();
    g.fillStyle=(c.pat==='points'||c.pat==='tux')?dk:(c.pat==='calico'&&e>0?c.dk2:fur);g.fill();g.stroke();
    g.beginPath();g.moveTo(e*s*.48,-s*.24);g.quadraticCurveTo(e*s*.48,-s*.46,e*s*.45,-s*.54);g.quadraticCurveTo(e*s*.36,-s*.5,e*s*.24,-s*.4);g.closePath();g.fillStyle=c.ear;g.fill();}
  const puff=pose==='chew'?.04:0;
  const head=()=>{g.beginPath();g.ellipse(0,0,s*(.62+puff),s*.48,0,0,7);};
  head();g.fillStyle=fur;g.fill();
  g.save();head();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.055;for(const dx of[-.12,0,.12]){g.beginPath();g.moveTo(dx*s,-s*.48);g.lineTo(dx*s*.9,-s*.3);g.stroke();}
    for(const e of[-1,1])for(const k of[0,1]){g.beginPath();g.moveTo(e*s*.63,-s*(.02-k*.12));g.lineTo(e*s*.5,-s*(.0-k*.12));g.stroke();}}
  if(c.cheek){oval(g,-s*.3,s*.02,s*.17,s*.14,c.cheek);oval(g,s*.3,s*.02,s*.17,s*.14,c.cheek);}
  if(c.pat==='points'){g.globalAlpha=.75;oval(g,0,s*.12,s*.3,s*.24,dk);g.globalAlpha=1;}
  if(c.pat==='tux'){oval(g,0,s*.2,s*.3,s*.2,c.belly);}
  if(c.pat==='calico'){oval(g,-s*.42,-s*.3,s*.26,s*.2,dk);oval(g,s*.42,-s*.32,s*.24,s*.2,c.dk2);}
  g.restore();head();g.strokeStyle=INK;g.lineWidth=lw;g.stroke();
  // face
  const ey=pose==='eat'?-s*.04:0,ex=s*.24;g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=lw*1.15;
  const happy=pose==='happy'||pose==='chew';
  for(const e of[-1,1]){const X=e*ex;
    if(pose==='cry'){g.beginPath();g.moveTo(X-s*.07,ey-s*.03);g.lineTo(X+s*.02*e,ey);g.lineTo(X-s*.07,ey+s*.03);g.stroke();}
    else if(happy){g.beginPath();g.arc(X,ey+s*.04,s*.065,Math.PI*1.15,Math.PI*1.85);g.stroke();}
    else if(o.blink){g.beginPath();g.moveTo(X-s*.05,ey);g.lineTo(X+s*.05,ey);g.stroke();}
    else{oval(g,X,ey,s*.052,s*.065,INK);oval(g,X+s*.018,ey-s*.025,s*.018,s*.02,'#fff');}
    if(pose==='sad'){g.beginPath();g.moveTo(X-e*s*.08,ey-s*.13);g.lineTo(X+e*s*.05,ey-s*.09);g.stroke();oval(g,X+e*s*.02,ey+s*.09,s*.02,s*.03,'#7ec8f0');}}
  // blush
  if(c.blush||1){g.fillStyle='rgba(247,150,160,.45)';oval(g,-s*.4,s*.12,s*.09,s*.055,'rgba(247,150,160,.45)');oval(g,s*.4,s*.12,s*.09,s*.055,'rgba(247,150,160,.45)');}
  if(pose==='chew'){oval(g,-s*.4,s*.12,s*.13,s*.1,'rgba(247,150,160,.55)');oval(g,s*.4,s*.12,s*.13,s*.1,'rgba(247,150,160,.55)');}
  // nose + mouth
  g.fillStyle=c.pat==='tux'?'#e08a9a':INK;g.beginPath();g.moveTo(-s*.03,s*.07);g.lineTo(s*.03,s*.07);g.lineTo(0,s*.105);g.closePath();g.fill();
  g.lineWidth=lw;g.strokeStyle=INK;
  const op=o.open||0;
  if(pose==='eat'||op>.05){const k=Math.max(op,pose==='eat'?.8:0);oval(g,0,s*.18,s*(.06+.06*k),s*(.03+.09*k),'#7a3348',INK,lw);oval(g,0,s*(.2+.04*k),s*.05*k,s*.03*k,'#f39ab0');}
  else if(pose==='cry'){g.beginPath();g.moveTo(-s*.09,s*.25);g.quadraticCurveTo(0,s*.08,s*.09,s*.25);g.closePath();g.fillStyle='#7a3348';g.fill();g.stroke();oval(g,0,s*.22,s*.04,s*.02,'#f39ab0');}
  else if(pose==='sad'){g.beginPath();g.arc(0,s*.22,s*.05,Math.PI*1.15,Math.PI*1.85);g.stroke();}
  else if(pose==='happy'){g.beginPath();g.moveTo(-s*.06,s*.13);g.quadraticCurveTo(0,s*.24,s*.06,s*.13);g.closePath();g.fillStyle='#7a3348';g.fill();g.stroke();}
  else{g.beginPath();g.arc(-s*.035,s*.12,s*.035,.2,Math.PI-.2);g.moveTo(s*.07,s*.13);g.arc(s*.035,s*.12,s*.035,.2,Math.PI-.2);g.stroke();}
  // whiskers
  g.lineWidth=lw*.7;for(const e of[-1,1]){g.beginPath();g.moveTo(e*s*.48,s*.04);g.lineTo(e*s*.74,s*.0);g.moveTo(e*s*.48,s*.1);g.lineTo(e*s*.74,s*.13);g.stroke();}
  // accessories
  const A=c.acc,AC=c.accC;
  if(A==='bow'){g.save();g.translate(s*.38,-s*.4);g.rotate(.3);for(const e of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(e*s*.17,-s*.1);g.lineTo(e*s*.17,s*.1);g.closePath();g.fillStyle=AC;g.fill();g.stroke();}oval(g,0,0,s*.05,s*.05,AC,INK,lw);g.restore();}
  if(A==='flower'){g.save();g.translate(s*.36,-s*.4);for(let k=0;k<5;k++){const a=k*1.2566;oval(g,Math.cos(a)*s*.07,Math.sin(a)*s*.07,s*.06,s*.06,AC,INK,lw*.7);}oval(g,0,0,s*.04,s*.04,'#ffd257');g.restore();}
  if(A==='star'){starPath(g,s*.34,-s*.42,s*.12,s*.055,.2);g.fillStyle=AC;g.fill();g.stroke();}
  if(A==='leaf'){g.save();g.translate(s*.05,-s*.5);g.rotate(-.5);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(s*.14,-s*.1,0,-s*.24);g.quadraticCurveTo(-s*.14,-s*.1,0,0);g.fillStyle=AC;g.fill();g.stroke();g.restore();}
  if(A==='beret'){g.beginPath();g.ellipse(s*.08,-s*.42,s*.42,s*.13,-.15,0,7);g.fillStyle=AC;g.fill();g.stroke();oval(g,s*.1,-s*.56,s*.04,s*.04,AC,INK,lw);}
  if(A==='phones'){g.beginPath();g.arc(0,-s*.05,s*.6,Math.PI*1.08,Math.PI*1.92);g.lineWidth=s*.07;g.strokeStyle=INK;g.stroke();g.lineWidth=s*.045;g.strokeStyle=AC;g.stroke();g.lineWidth=lw;
    for(const e of[-1,1])rr(g,e*s*.62-s*.08,-s*.12,s*.16,s*.24,s*.06),g.fillStyle=AC,g.fill(),g.strokeStyle=INK,g.stroke();}
  g.restore();
  if(A==='scarf'){g.beginPath();g.ellipse(0,-s*.66,s*.36,s*.09,0,0,7);g.fillStyle=AC;g.fill();g.stroke();rr(g,s*.1,-s*.66,s*.12,s*.26,s*.04);g.fill();g.stroke();}
  // tears
  if(pose==='cry'){const tt=(t||0)*6;for(const e of[-1,1]){const X=e*s*.24;g.save();
    g.beginPath();g.moveTo(X-s*.06,-s*1.0);g.quadraticCurveTo(X-s*.12,-s*.5,X-s*.16+e*0,0);g.lineTo(X+s*.14,0);g.quadraticCurveTo(X+s*.1,-s*.5,X+s*.06,-s*1.0);g.closePath();
    const gr=g.createLinearGradient(0,-s,0,0);gr.addColorStop(0,'rgba(140,210,250,.95)');gr.addColorStop(1,'rgba(90,180,240,.95)');g.fillStyle=gr;g.fill();
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=lw;g.setLineDash([s*.08,s*.08]);g.lineDashOffset=-tt*s*.08;g.beginPath();g.moveTo(X,-s*.9);g.lineTo(X,-s*.05);g.stroke();g.setLineDash([]);
    for(let k=0;k<3;k++){const a=Math.PI+k*.5+.3;oval(g,X+Math.cos(a)*s*.2*(e),-s*.02+Math.sin(a)*s*.06,s*.05,s*.035,'rgba(120,200,245,.9)');}g.restore();}}
  g.restore();
}
const catCache={};
function catImg(id,pose='idle',sz=200){const k=STYLE+id+pose+sz;if(catCache[k])return catCache[k];
  return catCache[k]=canvasOf(sz,sz,g=>drawCat(g,catById(id),pose,sz/2,sz*.93,sz*.5,0,{side:1})).toDataURL();}
function profImg(){const c=catById(S.duet[0]);return canvasOf(220,220,g=>{
  oval(g,110,118,92,88,'#e2c7b5');g.strokeStyle='#a5826d';g.lineWidth=8;
  for(const e of[-1,1]){g.beginPath();g.moveTo(110+e*60,56);g.lineTo(110+e*82,6);g.lineTo(110+e*94,70);g.closePath();g.fillStyle='#e2c7b5';g.fill();g.stroke();}
  oval(g,110,118,92,88,null,'#a5826d',8);oval(g,110,118,74,70,'#fdf3ea');
  g.save();g.beginPath();g.ellipse(110,118,72,68,0,0,7);g.clip();drawCat(g,c,'happy',110,232,92,0,{});g.restore();
  g.strokeStyle='#a5826d';g.lineWidth=5;for(const e of[-1,1])for(const k of[-1,1]){g.beginPath();g.moveTo(110+e*96,118+k*10);g.lineTo(110+e*118,114+k*18);g.stroke();}}).toDataURL();}

/* ================= food ================= */
const FOOD_VAR={ice:3,donut:3,sushi:3,cupcake:3,cookie:2,fruit:3};
function drawFood(g,id,v,x,y,r){g.save();g.translate(x,y);g.lineJoin='round';g.lineCap='round';g.lineWidth=Math.max(2,r*.08);g.strokeStyle=INK;
  const S2=f=>{g.fillStyle=f;g.fill();g.stroke();};
  if(id==='ice'){const sc=['#f7a8bf','#8a5a44','#a8e3c4'][v],dr=['#e9849f','#6e4433','#86cfa8'][v];
    g.beginPath();g.moveTo(-r*.5,-r*.05);g.lineTo(0,r*1.0);g.lineTo(r*.5,-r*.05);g.closePath();S2('#f2c27a');
    g.strokeStyle='#d69c4e';g.lineWidth=r*.05;for(const k of[-.25,0,.25]){g.beginPath();g.moveTo(k*r-r*.2,r*.05);g.lineTo(k*r+r*.25,r*.6);g.stroke();}g.strokeStyle=INK;g.lineWidth=Math.max(2,r*.08);
    g.beginPath();g.arc(0,-r*.3,r*.55,Math.PI*.95,Math.PI*2.05);g.quadraticCurveTo(r*.55,r*.05,r*.4,r*.02);g.quadraticCurveTo(r*.3,r*.28,r*.18,r*.04);g.quadraticCurveTo(0,r*.12,-r*.15,r*.04);g.quadraticCurveTo(-r*.3,r*.22,-r*.42,r*.0);g.closePath();S2(sc);
    oval(g,-r*.2,-r*.5,r*.12,r*.08,'rgba(255,255,255,.5)');}
  else if(id==='donut'){const ic=['#f7a8bf','#8a5a44','#9fd4f5'][v];oval(g,0,0,r*.82,r*.72,'#e9b06a',INK,g.lineWidth);
    g.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,q=r*(.64+(i%2)*.05);g.lineTo(Math.cos(a)*q,Math.sin(a)*q*.88-r*.04);}g.closePath();S2(ic);
    oval(g,0,-r*.02,r*.22,r*.18,'#fff3e6',INK,g.lineWidth);
    [['#fff',.4,-.3],['#ffd257',-.45,.1],['#7ec8f0',.1,.45],['#94de8f',.42,.25],['#fff',-.2,-.45]].forEach(([c,a,b])=>{g.save();g.translate(a*r,b*r);g.rotate(a*4);g.fillStyle=c;g.fillRect(-r*.09,-r*.03,r*.18,r*.06);g.restore();});}
  else if(id==='sushi'){const top=['#ff9a6b','#e8475a','#ffd65a'][v];rr(g,-r*.75,-r*.15,r*1.5,r*.7,r*.3);S2('#fffaf3');
    g.beginPath();g.moveTo(-r*.85,-r*.05);g.quadraticCurveTo(0,-r*.85,r*.85,-r*.05);g.quadraticCurveTo(0,-r*.3,-r*.85,-r*.05);g.closePath();S2(top);
    if(v<2){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=r*.07;for(const d of[-.35,0,.35]){g.beginPath();g.moveTo(d*r-r*.08,-r*.45+Math.abs(d)*r*.2);g.lineTo(d*r+r*.1,-r*.25+Math.abs(d)*r*.15);g.stroke();}g.strokeStyle=INK;g.lineWidth=Math.max(2,r*.08);}
    rr(g,-r*.16,-r*.38,r*.32,r*.92,r*.04);S2('#3d5a44');}
  else if(id==='cupcake'){const fr=['#f7a8bf','#fff3e6','#c8b2f0'][v];g.beginPath();g.moveTo(-r*.55,0);g.lineTo(r*.55,0);g.lineTo(r*.4,r*.75);g.lineTo(-r*.4,r*.75);g.closePath();S2('#8fcdf0');
    g.beginPath();g.moveTo(-r*.62,r*.02);g.quadraticCurveTo(-r*.75,-r*.4,-r*.3,-r*.42);g.quadraticCurveTo(-r*.2,-r*.85,r*.15,-r*.7);g.quadraticCurveTo(r*.65,-r*.6,r*.62,r*.02);g.closePath();S2(fr);
    oval(g,r*.05,-r*.85,r*.15,r*.15,'#ef5a6f',INK,g.lineWidth);}
  else if(id==='cookie'){g.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,q=r*(.8+Math.sin(a*3)*.04);g.lineTo(Math.cos(a)*q,Math.sin(a)*q);}g.closePath();S2(v?'#f0c98c':'#dca468');
    g.fillStyle=v?'#f7a8bf':'#6b3d2a';[[-.3,-.3],[.3,-.35],[.08,.05],[-.38,.3],[.38,.3],[-.05,.5]].forEach(([a,b])=>oval(g,a*r,b*r,r*.1,r*.1,g.fillStyle));}
  else{if(v===0){g.beginPath();g.moveTo(0,r*.85);g.bezierCurveTo(-r,r*.2,-r*.78,-r*.6,0,-r*.42);g.bezierCurveTo(r*.78,-r*.6,r,r*.2,0,r*.85);S2('#ef4f63');
      g.fillStyle='#ffe066';[[-.3,-.1],[.3,-.1],[0,.15],[-.3,.3],[.3,.3],[0,.5]].forEach(([a,b])=>oval(g,a*r,b*r,r*.04,r*.06,'#ffe066'));
      g.beginPath();g.moveTo(-r*.4,-r*.52);g.lineTo(0,-r*.3);g.lineTo(r*.4,-r*.52);g.lineTo(r*.1,-r*.55);g.lineTo(0,-r*.8);g.lineTo(-r*.1,-r*.55);g.closePath();S2('#6cc46a');}
    else if(v===1){oval(g,0,r*.05,r*.75,r*.72,'#ffa94d',INK,g.lineWidth);g.beginPath();g.moveTo(0,-r*.6);g.quadraticCurveTo(r*.35,-r*.95,r*.5,-r*.7);g.quadraticCurveTo(r*.25,-r*.55,0,-r*.6);S2('#6cc46a');oval(g,-r*.25,-r*.2,r*.12,r*.08,'rgba(255,255,255,.45)');}
    else{g.beginPath();g.moveTo(-r*.85,-r*.3);g.quadraticCurveTo(0,r*1.1,r*.85,-r*.3);g.closePath();S2('#5bbf5a');g.beginPath();g.moveTo(-r*.7,-r*.3);g.quadraticCurveTo(0,r*.85,r*.7,-r*.3);g.closePath();g.fillStyle='#ff6b7d';g.fill();
      g.fillStyle=INK;[[-.3,0],[0,.2],[.3,0],[0,-.1]].forEach(([a,b])=>oval(g,a*r,b*r,r*.04,r*.07,INK));}}
  g.restore();}
const foodCache={};
function foodSprite(id,v,r,scale){const k=STYLE+id+v+'_'+Math.round(r*scale);if(foodCache[k])return foodCache[k];const sz=Math.ceil(r*2.6*scale);
  if(STYLE==='pixel'){const f=Math.max(1,Math.round(r*scale/9)),n=Math.ceil(sz/f);const small=canvasOf(n,n,g=>{g.scale(scale/f,scale/f);drawFood(g,id,v,r*1.3,r*1.3,r);
      const im=g.getImageData(0,0,n,n),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;g.putImageData(im,0,0);});
    return foodCache[k]=canvasOf(sz,sz,g=>{g.imageSmoothingEnabled=false;g.drawImage(small,0,0,n*f,n*f);});}
  return foodCache[k]=canvasOf(sz,sz,g=>{g.scale(scale,scale);drawFood(g,id,v,r*1.3,r*1.3,r);});}
function foodPackImg(id){return canvasOf(300,300,g=>{oval(g,150,170,120,110,'#fff4e6');const n=FOOD_VAR[id];
  const pos=n===2?[[105,160],[195,160]]:[[90,180],[210,180],[150,120]];pos.forEach(([x,y],i)=>drawFood(g,id,i%n,x,y,52));}).toDataURL();}

/* ================= themes ================= */
const TH={
  cafe:{wall:'#fdebd6',floor:'#fde3b5',fl:'#f1c98e',top:'#f39b58',front:'#d7652a',leg:'#4a3029',text:'#6b4a3e'},
  snow:{wall:'#e4f0f7',floor:'#d9bf9f',fl:'#c29f78',top:'#c48a5a',front:'#9a6236',leg:'#4a3029',text:'#4f5f7a',snow:1},
  pumpkin:{wall:'#fbe1bb',floor:'#e9bf8c',fl:'#d29e66',top:'#b5713f',front:'#8c4f25',leg:'#4a3029',text:'#6b4a3e'},
  candy:{wall:'#ffe3f0',floor:'#c9f2e3',fl:'#a6e2cd',top:'#ff9cc4',front:'#e06c9e',leg:'#a14d72',text:'#8a3f63'},
  night:{wall:'#2f3768',floor:'#3a335e',fl:'#4e4680',top:'#9a86d9',front:'#6c58b0',leg:'#2b2450',text:'#fff3e6'},
  bloom:{wall:'#ffeef0',floor:'#f6d9c6',fl:'#e8bea4',top:'#dca57d',front:'#b57d58',leg:'#4a3029',text:'#7a4a55'}};
function shelf(g,th,xa,xb,sy,legs){const T=TH[th];
  g.fillStyle='rgba(80,50,35,.12)';g.fillRect(xa,sy+26,xb-xa,14);
  g.beginPath();g.moveTo(xa,sy);g.lineTo(xb,sy);g.lineTo(xb-24,sy-30);g.lineTo(xa+24,sy-30);g.closePath();g.fillStyle=T.top;g.fill();
  g.fillStyle='rgba(255,255,255,.15)';g.fillRect(xa+30,sy-24,(xb-xa)*.5,5);
  g.fillStyle=T.front;g.fillRect(xa,sy,xb-xa,26);
  if(th==='candy'){g.save();g.beginPath();g.rect(xa,sy,xb-xa,26);g.clip();g.fillStyle='rgba(255,255,255,.7)';for(let x=xa-30;x<xb;x+=36){g.beginPath();g.moveTo(x,sy+26);g.lineTo(x+14,sy+26);g.lineTo(x+40,sy);g.lineTo(x+26,sy);g.closePath();g.fill();}g.restore();}
  if(th==='snow'){g.fillStyle='#fff';g.beginPath();g.moveTo(xa,sy-28);for(let x=xa;x<=xb;x+=30)g.quadraticCurveTo(x+15,sy-40+(x%60?4:-2),x+30,sy-28);g.lineTo(xb,sy+8);for(let x=xb;x>=xa;x-=40)g.quadraticCurveTo(x-20,sy+20,x-40,sy+6);g.closePath();g.fill();}
  if(typeof STYLE!=='undefined'&&STYLE==='vintage'){g.save();g.strokeStyle='rgba(70,40,20,.35)';g.lineWidth=1.5;
    for(let k=0;k<3;k++){g.beginPath();g.moveTo(xa,sy+6+k*7);for(let x=xa;x<=xb;x+=40)g.quadraticCurveTo(x+20,sy+4+k*7+(x%80?3:-3),x+40,sy+6+k*7);g.stroke();}
    for(let x=xa+60;x<xb;x+=140){g.beginPath();g.moveTo(x,sy-28);g.lineTo(x-12,sy);g.stroke();}
    g.beginPath();g.moveTo(xa+30,sy-15);g.lineTo(xb-30,sy-15);g.stroke();g.restore();}
  g.fillStyle=T.leg;for(const lx of legs){g.beginPath();g.moveTo(lx-7,sy+26);g.lineTo(lx+7,sy+26);g.lineTo(lx+4,sy+74);g.lineTo(lx-4,sy+74);g.closePath();g.fill();}}
function paintTheme(g,th,geo){const T=TH[th],{x0,x1,h,sy,fy}=geo;let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  g.fillStyle=T.wall;g.fillRect(x0,0,x1-x0,h);
  if(th==='night'){const gr=g.createLinearGradient(0,0,0,fy);gr.addColorStop(0,'#232a55');gr.addColorStop(1,'#4a4384');g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fy);
    for(let i=0;i<90;i++){g.globalAlpha=.4+rnd()*.6;oval(g,x0+rnd()*(x1-x0),rnd()*fy*.95,rnd()*2+.8,rnd()*2+.8,'#fff');}g.globalAlpha=1;
    oval(g,110,140,44,44,'#fff2c4');oval(g,132,128,40,40,'#2c3462');}
  if(th==='snow'){g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<70;i++){const x=x0+rnd()*(x1-x0),y=rnd()*fy;g.save();g.translate(x,y);g.strokeStyle='rgba(170,200,225,.7)';g.lineWidth=2;for(let k=0;k<3;k++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(-6,0);g.lineTo(6,0);g.stroke();}g.restore();}}
  if(th==='candy'){for(let y=20;y<fy;y+=70)for(let x=x0+((y/70)%2?35:0);x<x1;x+=70)oval(g,x,y,10,10,'#ffc8de');}
  if(th==='pumpkin'){for(let i=0;i<26;i++){const x=x0+rnd()*(x1-x0),y=rnd()*fy*.9;g.save();g.translate(x,y);g.rotate(rnd()*6);g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(9,0,0,9);g.quadraticCurveTo(-9,0,0,-9);g.fillStyle=['#f2a65a','#e0703c','#e8c25a'][i%3];g.globalAlpha=.35;g.fill();g.globalAlpha=1;g.restore();}}
  if(th==='bloom'){for(let i=0;i<40;i++){const x=x0+rnd()*(x1-x0),y=rnd()*fy;g.save();g.translate(x,y);g.rotate(rnd()*6);oval(g,0,0,7,4,'rgba(255,170,190,.55)');g.restore();}
    g.strokeStyle='#8a5a4a';g.lineWidth=10;g.beginPath();g.moveTo(x1,30);g.quadraticCurveTo(x1-140,40,x1-260,110);g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(x1-120,50);g.quadraticCurveTo(x1-170,90,x1-180,140);g.stroke();
    [[x1-80,32],[x1-150,60],[x1-220,90],[x1-260,112],[x1-180,140],[x1-120,48],[x1-30,40]].forEach(([x,y])=>{for(let k=0;k<5;k++){const a=k*1.2566;oval(g,x+Math.cos(a)*9,y+Math.sin(a)*9,8,8,'#ffc2d1','#e98fa8',1.5);}oval(g,x,y,5,5,'#ffe08a');});}
  // floor
  g.fillStyle=T.floor;g.fillRect(x0,fy,x1-x0,h-fy);g.strokeStyle=T.fl;g.lineWidth=4;
  g.beginPath();g.moveTo(x0,fy);g.lineTo(x1,fy);g.stroke();
  for(const yy of[fy+70,fy+170,fy+300]){g.lineWidth=3;g.beginPath();g.moveTo(x0,yy);g.lineTo(x1,yy);g.stroke();}
  for(let i=-6;i<=6;i++){g.beginPath();g.moveTo(400+i*150,fy);g.lineTo(400+i*290,h);g.stroke();}
  if(th==='pumpkin')[[60,fy+70],[740,fy+90]].forEach(([x,y])=>{for(const d of[-22,0,22])oval(g,x+d,y,26,32,'#f0913f',INK,3);rr(g,x-5,y-44,10,16,3);g.fillStyle='#5c8a3c';g.fill();});
  if(th==='candy')[[60,fy+40],[740,fy+60]].forEach(([x,y])=>{g.fillStyle='#fff';g.fillRect(x-4,y,8,90);oval(g,x,y,34,34,'#ff9cc4',INK,3);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(x,y,18,0,4.5);g.stroke();});
  if(th==='snow'){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x0,fy-6,x1-x0,8);}
  if(geo.divider){g.strokeStyle='rgba(120,90,70,.15)';g.lineWidth=3;g.beginPath();g.moveTo(400,0);g.lineTo(400,fy);g.stroke();}
  if(geo.split){shelf(g,th,x0-40,385,sy,[140,340]);shelf(g,th,415,x1+40,sy,[460,660]);}
  else shelf(g,th,x0-40,x1+40,sy,[140,660]);
}
function themeThumb(id){return canvasOf(300,300,g=>{g.scale(300/800,300/800);paintTheme(g,id,{x0:0,x1:800,h:800,sy:520,fy:650,split:true});
  drawCat(g,catById(S.duet[0]),'idle',200,490,130,0,{side:-1});drawCat(g,catById(S.duet[1]),'idle',600,490,130,0,{side:1});}).toDataURL();}

/* ================= room ================= */
function roomGeo(){const fy=Math.round(SH*.5);return{fy,win:[560,fy-300],pic:[200,fy-330],lamp:[90,fy+40],plant:[720,fy+70],sofa:[290,fy+150],rug:[420,fy+250],bed:[610,fy+180],buddy:[430,fy+250],wall:[400,fy-470]};}
function drawRoomItem(g,slot,id,x,y,k=1){g.save();g.translate(x,y);g.scale(k,k);g.lineJoin='round';g.lineCap='round';g.strokeStyle=INK;g.lineWidth=4;
  const S2=f=>{g.fillStyle=f;g.fill();g.stroke();};
  switch(id){
    case 'n0':case 'n1':case 'n2':{rr(g,-115,-115,230,230,10);S2('#fffaf3');rr(g,-100,-100,200,200,6);const gr=g.createLinearGradient(0,-100,0,100);gr.addColorStop(0,'#9fd6f5');gr.addColorStop(1,'#d6f0ff');g.fillStyle=gr;g.fill();g.stroke();
      oval(g,-40,-40,34,18,'#fff');oval(g,-10,-46,26,16,'#fff');g.beginPath();g.moveTo(0,-100);g.lineTo(0,100);g.moveTo(-100,0);g.lineTo(100,0);g.stroke();
      if(id==='n1'){for(const e of[-1,1]){g.beginPath();g.moveTo(e*128,-128);g.quadraticCurveTo(e*70,-40,e*110,110);g.lineTo(e*128,110);g.closePath();S2('#f6a9c8');}rr(g,-140,-140,280,18,8);S2('#c9805a');}
      if(id==='n2'){g.beginPath();g.moveTo(-130,-125);g.quadraticCurveTo(0,-80,130,-125);g.strokeStyle='#6b8a3c';g.stroke();for(let i=0;i<9;i++){const t=i/8,xx=-130+260*t,yy=-125+Math.sin(t*Math.PI)*42*.5+ (t*(1-t))*40;oval(g,xx,yy+6,7,9,['#ffd257','#f6a9c8','#9fd6f5','#94de8f'][i%4]);}}break;}
    case 'p1':rr(g,-80,-60,160,120,8);S2('#c9805a');rr(g,-66,-46,132,92,4);S2('#e8f6ff');drawFishIcon(g,0,0,100);break;
    case 'p2':rr(g,-80,-60,160,120,8);S2('#e0b04a');rr(g,-66,-46,132,92,4);S2('#fff1e0');g.save();g.beginPath();g.rect(-66,-46,132,92);g.clip();drawCat(g,catById(S.duet[1]),'happy',0,100,60,0,{});g.restore();break;
    case 'l1':g.fillStyle='#8a6a5c';g.fillRect(-5,-230,10,230);oval(g,0,0,40,10,'#8a6a5c',INK,4);g.beginPath();g.moveTo(-55,-230);g.lineTo(55,-230);g.lineTo(35,-300);g.lineTo(-35,-300);g.closePath();S2('#ffe6a8');break;
    case 'l2':g.fillStyle='#8a6a5c';g.fillRect(-5,-200,10,200);oval(g,0,0,40,10,'#8a6a5c',INK,4);g.globalAlpha=.3;oval(g,0,-250,80,80,'#fff1b8');g.globalAlpha=1;oval(g,0,-250,48,48,'#fff1b8',INK,4);oval(g,20,-262,40,40,'#fdebd6');break;
    case 't1':g.beginPath();g.moveTo(-38,0);g.lineTo(38,0);g.lineTo(46,-70);g.lineTo(-46,-70);g.closePath();S2('#d98a5a');for(const [a,l] of[[-.6,120],[-.2,150],[.25,140],[.65,110]]){g.save();g.translate(0,-70);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(40,-l*.5,0,-l);g.quadraticCurveTo(-40,-l*.5,0,0);S2('#6cc46a');g.restore();}break;
    case 't2':g.beginPath();g.moveTo(-34,0);g.lineTo(34,0);g.lineTo(42,-60);g.lineTo(-42,-60);g.closePath();S2('#8fcdf0');g.strokeStyle='#5aa05a';g.lineWidth=5;[[-30,-130],[0,-150],[30,-125]].forEach(([a,b])=>{g.beginPath();g.moveTo(0,-60);g.lineTo(a,b);g.stroke();});g.strokeStyle=INK;g.lineWidth=4;
      [[-30,-130,'#ff8fb1'],[0,-150,'#ffd257'],[30,-125,'#c8b2f0']].forEach(([a,b,c])=>{for(let i=0;i<5;i++){const t=i*1.2566;oval(g,a+Math.cos(t)*12,b+Math.sin(t)*12,10,10,c,INK,2);}oval(g,a,b,7,7,'#fff3c0');});break;
    case 's1':case 's2':{const c=id==='s1'?['#a9c6e8','#8aaed6']:['#f6a9c8','#e98fb4'];rr(g,-180,-120,360,110,30);S2(c[1]);rr(g,-170,-40,340,70,20);S2(c[0]);rr(g,-200,-80,50,120,24);S2(c[1]);rr(g,150,-80,50,120,24);S2(c[1]);g.fillStyle=INK;g.fillRect(-170,30,10,22);g.fillRect(160,30,10,22);break;}
    case 'r1':oval(g,0,0,220,62,'#f6c28a',INK,4);oval(g,0,0,170,44,null,'#e9a566',5);break;
    case 'r2':oval(g,0,0,220,62,'#cfe8ff',INK,4);for(const [a,b] of[[-110,0],[0,-10],[110,4]]){oval(g,a,b+6,22,15,'#fff');[[-20,-12],[-8,-20],[8,-20],[20,-12]].forEach(([c,d])=>oval(g,a+c,b+d*.7,7,6,'#fff'));}break;
    case 'r3':{const cs=['#ff9aa8','#ffc78a','#ffe78a','#b6eba0','#9fd6f5','#c8b2f0'];for(let i=0;i<6;i++)oval(g,0,0,220-i*30,62-i*9,cs[i],i?null:INK,4);break;}
    case 'b1':oval(g,0,0,110,44,'#c9805a',INK,4);oval(g,0,-6,86,28,'#f6dcc6',INK,3);break;
    case 'b2':for(const [a,b,r] of[[-70,-10,46],[-20,-30,54],[40,-26,50],[80,-6,40],[0,6,70]])oval(g,a,b,r,r*.7,'#fff');g.beginPath();g.ellipse(0,-6,110,46,0,0,7);g.strokeStyle='#c7d8e8';g.stroke();oval(g,0,-4,70,22,'#e8f2fb');break;
    case 'd1':oval(g,0,-30,34,32,'#ffe06a',INK,4);oval(g,-10,-38,4,5,INK);oval(g,10,-38,4,5,INK);g.beginPath();g.moveTo(-7,-28);g.lineTo(7,-28);g.lineTo(0,-20);g.closePath();S2('#f39a3a');g.beginPath();g.moveTo(-6,-62);g.quadraticCurveTo(0,-74,6,-62);g.stroke();break;
    case 'd2':oval(g,0,-24,48,26,'#7ec46a',INK,4);g.beginPath();g.ellipse(0,-28,36,20,0,Math.PI,0);g.fillStyle='#5a9a4a';g.fill();oval(g,52,-24,16,14,'#a8dc8e',INK,4);oval(g,56,-27,3,3,INK);for(const e of[-30,30])oval(g,e,-4,10,7,'#a8dc8e',INK,3);break;
  }
  g.restore();}
function paintRoom(g,use){const G=roomGeo();const W0=-OX/K,W1=(W-OX)/K;
  const wc={w0:['#fdebd6',null],w1:['#fde3cf','#f8d3bb'],w2:['#fff0f4','#ffc8d8'],w3:['#e9ecfb','#ffd96b']}[use.wall]||['#fdebd6',null];
  g.fillStyle=wc[0];g.fillRect(W0,0,W1-W0,G.fy);
  if(use.wall==='w1'){g.fillStyle=wc[1];for(let x=Math.floor(W0/60)*60;x<W1;x+=60)g.fillRect(x,0,28,G.fy);}
  if(use.wall==='w2'){for(let y=40;y<G.fy;y+=90)for(let x=Math.floor(W0/90)*90+((y/90|0)%2?45:0);x<W1;x+=90){g.save();g.translate(x,y);g.scale(.5,.5);drawHeartIcon(g,0,0,60);g.fillStyle=wc[1];g.fill();g.restore();}}
  if(use.wall==='w3'){for(let y=40;y<G.fy;y+=100)for(let x=Math.floor(W0/100)*100+((y/100|0)%2?50:0);x<W1;x+=100){starPath(g,x,y,14,6);g.fillStyle=wc[1];g.fill();}}
  g.fillStyle='#e2b98a';g.fillRect(W0,G.fy,W1-W0,SH-G.fy);g.strokeStyle='#cf9f6c';g.lineWidth=3;for(let y=G.fy+40;y<SH;y+=60){g.beginPath();g.moveTo(W0,y);g.lineTo(W1,y);g.stroke();}
  g.fillStyle='#c98f5a';g.fillRect(W0,G.fy-14,W1-W0,18);
  drawRoomItem(g,'window',use.window,G.win[0],G.win[1]);
  if(use.pic!=='p0')drawRoomItem(g,'pic',use.pic,G.pic[0],G.pic[1]);
  if(use.rug!=='r0')drawRoomItem(g,'rug',use.rug,G.rug[0],G.rug[1]);
  if(use.lamp!=='l0')drawRoomItem(g,'lamp',use.lamp,G.lamp[0],G.lamp[1]);
  if(use.plant!=='t0')drawRoomItem(g,'plant',use.plant,G.plant[0],G.plant[1]);
  if(use.sofa!=='s0')drawRoomItem(g,'sofa',use.sofa,G.sofa[0],G.sofa[1]);
  if(use.bed!=='b0')drawRoomItem(g,'bed',use.bed,G.bed[0],G.bed[1]);}
function roomItemImg(slot,id){return canvasOf(280,260,g=>{const sc={window:.5,pic:.75,lamp:.6,plant:.8,sofa:.55,rug:.55,bed:.9,buddy:1.4,wall:1}[slot];
  if(slot==='wall'){const c={w0:['#fdebd6'],w1:['#fde3cf','#f8d3bb'],w2:['#fff0f4','#ffc8d8'],w3:['#e9ecfb','#ffd96b']}[id];g.fillStyle=c[0];g.fillRect(0,0,280,260);
    if(id==='w1'){g.fillStyle=c[1];for(let x=0;x<280;x+=56)g.fillRect(x,0,26,260);}if(id==='w2')for(let y=40;y<260;y+=80)for(let x=40;x<280;x+=90){g.save();g.translate(x,y);drawHeartIcon(g,0,0,50);g.fillStyle=c[1];g.fill();g.restore();}
    if(id==='w3')for(let y=40;y<260;y+=80)for(let x=40;x<280;x+=90){starPath(g,x,y,18,8);g.fillStyle=c[1];g.fill();}return;}
  if(id.endsWith('0')&&slot!=='window'){g.strokeStyle='#c9a98f';g.lineWidth=10;g.beginPath();g.arc(140,130,60,0,7);g.moveTo(98,172);g.lineTo(182,88);g.stroke();return;}
  const yy={window:130,pic:130,lamp:240,plant:230,sofa:170,rug:140,bed:160,buddy:200}[slot];drawRoomItem(g,slot,id,140,yy,sc);}).toDataURL();}
