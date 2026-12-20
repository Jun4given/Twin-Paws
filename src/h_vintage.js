/* ================= vintage storybook cats (friendly sketch style) ================= */
const VINK='#3a2f29';
const VCOL={mocha:{fur:'#bba893',dk:'#6e5d50',belly:'#e8dfd0',ear:'#dcc8b8'},mochi:{fur:'#f7f2e8',dk:'#cbc1b2',belly:'#fffdf7',ear:'#ecd6cf'}};
function vintCol(c){if(VCOL[c.id])return Object.assign({},c,VCOL[c.id],{chest:null});const v=vintageCat(c);return v;}
function drawCatVintage(g,c0,pose,x,y,s,t,o){
  o=o||{};const c=vintCol(c0),side=o.side===undefined?1:o.side,lw=Math.max(1.5,s*.03)*(o.lwMul||1);t=t||0;
  g.save();g.translate(x,y);const b=o.bounce||0;g.scale(1+b*.04,1-b*.05);g.lineJoin='round';g.lineCap='round';
  const fur=c.fur,dk=c.dk,belly=c.belly;
  // pencil line: a firm stroke plus a faint second pass, like a re-traced sketch
  const ink=(w)=>{g.strokeStyle=VINK;g.lineWidth=w||lw;g.globalAlpha=.9;g.stroke();g.save();g.translate(s*.006,s*.004);g.globalAlpha=.28;g.lineWidth=(w||lw)*.6;g.stroke();g.restore();g.globalAlpha=1;};
  const hatch=(x0,y0,n,dx,dy,len)=>{g.save();g.strokeStyle=VINK;g.globalAlpha=.22;g.lineWidth=Math.max(1,lw*.45);for(let i=0;i<n;i++){g.beginPath();g.moveTo(x0+i*dx,y0+i*dy);g.lineTo(x0+i*dx+len*.5,y0+i*dy-len);g.stroke();}g.restore();};
  const wave=(pose==='idle'||pose==='happy')&&!o.noWave&&!(typeof mode!=='undefined'&&(mode==='play'||mode==='cont'));
  oval(g,0,s*.01,s*.56,s*.09,'rgba(70,50,35,.16)');
  // tail
  const tw=Math.sin(t*2+(o.ph||0))*s*.04;
  const tail=()=>{g.beginPath();g.moveTo(side*s*.34,-s*.16);g.bezierCurveTo(side*s*.78,-s*.16,side*s*.8,-s*.5,side*s*.62+tw,-s*.72);};
  tail();g.lineWidth=s*.14+lw*2;g.strokeStyle=VINK;g.stroke();tail();g.lineWidth=s*.14;g.strokeStyle=fur;g.stroke();
  if(c.pat==='tabby'||c.pat==='patch'){g.save();tail();g.lineWidth=s*.14;g.setLineDash([s*.045,s*.085]);g.strokeStyle=dk;g.stroke();g.restore();}
  // round sitting body
  const body=()=>{g.beginPath();g.ellipse(0,-s*.42,s*.46,s*.43,0,0,7);};
  body();g.fillStyle=fur;g.fill();
  g.save();body();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.05;for(let k=0;k<4;k++){const yy=-s*(.68-k*.15);for(const e of[-1,1]){g.beginPath();g.moveTo(e*s*.5,yy);g.quadraticCurveTo(e*s*.36,yy+s*.04,e*s*.27,yy-s*.01);g.stroke();}}}
  if(c.pat==='calico'){oval(g,-s*.3,-s*.6,s*.2,s*.16,dk);oval(g,s*.3,-s*.3,s*.17,s*.18,c.dk2);}
  if(c.pat==='tux'||c.pat==='points'){}
  oval(g,0,-s*.36,s*.27,s*.29,c.chest||belly);
  g.restore();body();ink();
  hatch(-side*s*.42,-s*.2,5,side*s*.0,-s*.08,s*.06);
  // hind feet with paw pads, toes toward us
  for(const e of[-1,1]){const fx=e*s*.21,fy=-s*.07;
    oval(g,fx,fy,s*.14,s*.1,c.pat==='points'?dk:(c.pat==='tux'?belly:fur));g.beginPath();g.ellipse(fx,fy,s*.14,s*.1,0,0,7);ink();
    oval(g,fx,fy+s*.02,s*.055,s*.04,'#9b8a80');[-1,0,1].forEach(k=>oval(g,fx+k*s*.05,fy-s*.045+Math.abs(k)*s*.01,s*.022,s*.02,'#9b8a80'));}
  // arms (rubber-hose tubes with mitten paws)
  const arm=(e,raised)=>{const sx=e*s*.3,sy=-s*.66;let hx,hy,cx,cy;
    if(raised){const a=Math.sin(t*5+(o.ph||0))*.18;hx=e*s*(.62+.04*Math.sin(t*5))+0;hy=-s*(1.0+.03*a);cx=e*s*.58;cy=-s*.62;}
    else{hx=e*s*.12;hy=-s*.42;cx=e*s*.36;cy=-s*.42;}
    g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(cx,cy,hx,hy);g.lineWidth=s*.11+lw*2;g.strokeStyle=VINK;g.stroke();
    g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(cx,cy,hx,hy);g.lineWidth=s*.11;g.strokeStyle=c.pat==='points'?dk:fur;g.stroke();
    g.beginPath();g.arc(hx,hy,s*.075,0,7);g.fillStyle=c.pat==='tux'?belly:(c.pat==='points'?dk:fur);g.fill();ink();
    if(raised){for(const k of[-1,0,1]){g.beginPath();g.arc(hx+k*s*.045,hy-s*.06,s*.028,Math.PI,0);g.fillStyle=g.fillStyle;g.fill();g.strokeStyle=VINK;g.lineWidth=lw*.8;g.stroke();}}
    else{g.beginPath();g.moveTo(hx-s*.02,hy+s*.03);g.lineTo(hx-s*.02,hy+s*.065);g.moveTo(hx+s*.02,hy+s*.03);g.lineTo(hx+s*.02,hy+s*.065);g.strokeStyle=VINK;g.lineWidth=lw*.7;g.stroke();}};
  arm(side,false);arm(-side,wave);
  // ---- head ----
  g.save();g.translate(0,-s*1.1);if(pose==='eat')g.rotate(-.05*side);
  for(const e of[-1,1]){
    g.beginPath();g.moveTo(e*s*.44,-s*.16);g.quadraticCurveTo(e*s*.47,-s*.44,e*s*.37,-s*.58);g.quadraticCurveTo(e*s*.25,-s*.5,e*s*.1,-s*.37);g.closePath();
    g.fillStyle=c.pat==='points'||c.pat==='tux'?dk:(c.pat==='calico'&&e>0?c.dk2:fur);g.fill();ink();
    g.beginPath();g.moveTo(e*s*.37,-s*.22);g.quadraticCurveTo(e*s*.39,-s*.4,e*s*.34,-s*.48);g.quadraticCurveTo(e*s*.26,-s*.43,e*s*.18,-s*.35);g.closePath();g.fillStyle=c.ear;g.fill();}
  const puff=pose==='chew'?.05:0;
  const head=()=>{g.beginPath();g.ellipse(0,0,s*(.5+puff),s*.42,0,0,7);};
  head();g.fillStyle=fur;g.fill();
  g.save();head();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.045;g.beginPath();g.moveTo(-s*.1,-s*.4);g.lineTo(-s*.06,-s*.27);g.moveTo(0,-s*.43);g.lineTo(0,-s*.29);g.moveTo(s*.1,-s*.4);g.lineTo(s*.06,-s*.27);g.stroke();
    for(const e of[-1,1])for(const k of[0,1]){g.beginPath();g.moveTo(e*s*.52,s*(.0+k*.09));g.lineTo(e*s*.38,s*(.02+k*.09));g.stroke();}}
  if(c.cheek){oval(g,-s*.3,s*.04,s*.15,s*.12,c.cheek);oval(g,s*.3,s*.04,s*.15,s*.12,c.cheek);}
  if(c.pat==='calico'){oval(g,-s*.36,-s*.26,s*.22,s*.18,dk);oval(g,s*.36,-s*.27,s*.2,s*.16,c.dk2);}
  if(c.pat==='points'){g.globalAlpha=.55;oval(g,0,s*.12,s*.22,s*.18,dk);g.globalAlpha=1;}
  oval(g,-s*.08,s*.14,s*.11,s*.085,belly);oval(g,s*.08,s*.14,s*.11,s*.085,belly);
  g.restore();
  // cheek fluff tufts
  for(const e of[-1,1]){g.beginPath();g.moveTo(e*s*.46,s*.08);g.lineTo(e*s*.55,s*.12);g.lineTo(e*s*.47,s*.17);g.lineTo(e*s*.53,s*.22);g.lineTo(e*s*.42,s*.24);g.fillStyle=fur;g.fill();g.strokeStyle=VINK;g.lineWidth=lw*.9;g.stroke();}
  head();ink();
  // eyes: big friendly ovals with round pupils
  const ex=s*.17,ey=-s*.05,closed=pose==='happy'||pose==='chew'||pose==='cry';
  for(const e of[-1,1]){const X=e*ex;
    if(closed){g.beginPath();if(pose==='cry'){g.moveTo(X-s*.08,ey+s*.02);g.quadraticCurveTo(X,ey-s*.04,X+s*.08,ey+s*.02);}else g.arc(X,ey+s*.05,s*.08,Math.PI*1.12,Math.PI*1.88);ink(lw*1.2);}
    else if(o.blink){g.beginPath();g.moveTo(X-s*.08,ey+s*.01);g.quadraticCurveTo(X,ey+s*.05,X+s*.08,ey+s*.01);ink(lw*1.2);}
    else{const look=pose==='sad'?s*.035:pose==='eat'?-s*.03:0;
      g.beginPath();g.ellipse(X,ey,s*.095,s*.115,0,0,7);g.fillStyle='#fffdf6';g.fill();ink();
      oval(g,X-e*s*.008,ey+s*.012+look,s*.074,s*.094,'#2e2622');oval(g,X-e*s*.008+s*.028,ey-s*.028+look,s*.026,s*.028,'#fff');oval(g,X-e*s*.008-s*.022,ey+s*.045+look,s*.012,s*.012,'#fff');}
    // brows
    g.beginPath();if(pose==='sad'){g.moveTo(X-e*s*.09,ey-s*.2);g.lineTo(X+e*s*.05,ey-s*.16);}else{g.moveTo(X-s*.07,ey-s*.17);g.quadraticCurveTo(X,ey-s*.22,X+s*.07,ey-s*.17);}
    g.strokeStyle=VINK;g.lineWidth=lw*.9;g.stroke();}
  oval(g,-s*.3,s*.1,s*.07,s*.04,'rgba(200,120,110,.28)');oval(g,s*.3,s*.1,s*.07,s*.04,'rgba(200,120,110,.28)');
  // nose
  g.beginPath();g.moveTo(-s*.045,s*.065);g.quadraticCurveTo(0,s*.05,s*.045,s*.065);g.quadraticCurveTo(s*.01,s*.11,0,s*.115);g.quadraticCurveTo(-s*.01,s*.11,-s*.045,s*.065);g.fillStyle='#4a3a33';g.fill();
  // mouth
  const op=o.open||0,my=s*.16,mouthF='#7a554c',tongue='#d49a92';g.strokeStyle=VINK;g.lineWidth=lw;
  if(pose==='eat'||op>.05){const k=Math.max(op,pose==='eat'?.85:0);g.beginPath();g.ellipse(0,my+s*.04,s*(.06+.05*k),s*(.03+.08*k),0,0,7);g.fillStyle=mouthF;g.fill();ink();oval(g,0,my+s*(.06+.04*k),s*.045*k,s*.025*k,tongue);}
  else if(pose==='chew'){g.beginPath();g.moveTo(0,s*.115);g.lineTo(0,my);g.moveTo(-s*.07,my-s*.005);g.quadraticCurveTo(-s*.035,my+s*.045,0,my);g.quadraticCurveTo(s*.035,my+s*.045,s*.07,my-s*.005);ink();}
  else if(pose==='sad'){g.beginPath();g.moveTo(0,s*.115);g.lineTo(0,my);g.stroke();g.beginPath();g.arc(0,my+s*.07,s*.06,Math.PI*1.2,Math.PI*1.8);ink();}
  else if(pose==='cry'){g.beginPath();g.moveTo(-s*.08,my+s*.1);g.quadraticCurveTo(0,my-s*.03,s*.08,my+s*.1);g.closePath();g.fillStyle=mouthF;g.fill();ink();oval(g,0,my+s*.08,s*.035,s*.018,tongue);}
  else{const w=pose==='happy'?s*.14:s*.11,d=pose==='happy'?s*.15:s*.1;
    g.beginPath();g.moveTo(0,s*.115);g.lineTo(0,my-s*.01);g.stroke();
    g.beginPath();g.moveTo(-w,my-s*.02);g.quadraticCurveTo(0,my+d*1.5,w,my-s*.02);g.quadraticCurveTo(0,my+s*.02,-w,my-s*.02);g.fillStyle=mouthF;g.fill();ink();
    g.save();g.beginPath();g.moveTo(-w,my-s*.02);g.quadraticCurveTo(0,my+d*1.5,w,my-s*.02);g.quadraticCurveTo(0,my+s*.02,-w,my-s*.02);g.clip();oval(g,0,my+d*.95,w*.55,d*.4,tongue);g.restore();}
  // whiskers
  g.strokeStyle=VINK;g.globalAlpha=.7;g.lineWidth=Math.max(1,lw*.5);
  for(const e of[-1,1])for(const k of[-1,0,1]){g.beginPath();g.moveTo(e*s*.2,s*(.1+k*.03));g.quadraticCurveTo(e*s*.42,s*(.06+k*.05),e*s*.64,s*(.06+k*.09));g.stroke();}g.globalAlpha=1;
  // accessories (same spots as the cartoon cats)
  const A=c.acc,AC=c.accC;g.lineWidth=lw;
  if(A==='bow'){g.save();g.translate(s*.3,-s*.34);g.rotate(.3);for(const e of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(e*s*.15,-s*.09);g.lineTo(e*s*.15,s*.09);g.closePath();g.fillStyle=AC;g.fill();ink();}oval(g,0,0,s*.045,s*.045,AC,VINK,lw);g.restore();}
  if(A==='flower'){g.save();g.translate(s*.3,-s*.32);for(let k=0;k<5;k++){const a=k*1.2566;oval(g,Math.cos(a)*s*.06,Math.sin(a)*s*.06,s*.05,s*.05,AC,VINK,lw*.7);}oval(g,0,0,s*.035,s*.035,'#efe2b0');g.restore();}
  if(A==='star'){starPath(g,s*.28,-s*.34,s*.1,s*.045,.2);g.fillStyle=AC;g.fill();ink();}
  if(A==='leaf'){g.save();g.translate(s*.04,-s*.4);g.rotate(-.5);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(s*.12,-s*.09,0,-s*.21);g.quadraticCurveTo(-s*.12,-s*.09,0,0);g.fillStyle=AC;g.fill();ink();g.restore();}
  if(A==='beret'){g.beginPath();g.ellipse(s*.06,-s*.36,s*.36,s*.11,-.15,0,7);g.fillStyle=AC;g.fill();ink();}
  if(A==='phones'){g.beginPath();g.arc(0,-s*.03,s*.5,Math.PI*1.08,Math.PI*1.92);g.lineWidth=s*.06;g.strokeStyle=VINK;g.stroke();g.lineWidth=s*.04;g.strokeStyle=AC;g.stroke();g.lineWidth=lw;
    for(const e of[-1,1]){rr(g,e*s*.5-s*.07,-s*.1,s*.14,s*.2,s*.05);g.fillStyle=AC;g.fill();ink();}}
  g.restore();
  if(A==='scarf'){g.beginPath();g.ellipse(0,-s*.78,s*.3,s*.08,0,0,7);g.fillStyle=AC;g.fill();ink();rr(g,s*.08,-s*.78,s*.11,s*.24,s*.04);g.fill();ink();}
  // tears: soft streams that pool on the shelf
  if(pose==='cry'){for(const e of[-1,1]){const X=e*s*.17;g.beginPath();g.moveTo(X-s*.04,-s*1.1);g.quadraticCurveTo(X-s*.08,-s*.55,X-s*.12,0);g.lineTo(X+s*.1,0);g.quadraticCurveTo(X+s*.06,-s*.55,X+s*.04,-s*1.1);g.closePath();
    g.fillStyle='rgba(150,190,215,.75)';g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=lw;g.setLineDash([s*.07,s*.07]);g.lineDashOffset=-t*6*s*.07;g.beginPath();g.moveTo(X,-s*1.0);g.lineTo(X,-s*.05);g.stroke();g.setLineDash([]);
    for(let k=0;k<3;k++)oval(g,X+(k-1)*s*.11,-s*.01,s*.045,s*.025,'rgba(150,190,215,.8)');}}
  g.restore();}
