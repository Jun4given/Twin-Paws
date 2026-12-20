/* ================= art styles: cartoon (starter), pixel, vintage ================= */
const STYLES=[{id:'cartoon',name:'Cartoon',price:0},{id:'pixel',name:'Pixel',price:800},{id:'vintage',name:'Vintage',price:1000}];
const EYE={mocha:'#d9a13b',mochi:'#5a4640',ginger:'#8fbf4a',pepper:'#e8c93a',biscuit:'#6fb3e8',smokey:'#d9a13b',peaches:'#8fbf4a',luna:'#9a7fd6',maple:'#d9a13b',tofu:'#6fb3e8',sunny:'#8fbf4a',bubbles:'#6fb3e8'};
let STYLE='cartoon';
function sepiaHex(hex){if(!hex||hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;
  const L=.3*r+.59*g+.11*b;const R=Math.min(255,L*1.04+10),G=Math.min(255,L*.99+6),B=Math.min(255,L*.9+4);return `rgb(${R|0},${G|0},${B|0})`;}
const sepCache={};
function vintageCat(c){if(sepCache[c.id])return sepCache[c.id];const o={};for(const k in c)o[k]=typeof c[k]==='string'&&c[k][0]==='#'?sepiaHex(c[k]):c[k];return sepCache[c.id]=o;}
function drawCatToon(g,c,pose,x,y,s,t,o){
  o=o||{};const V=o.vintage,side=o.side===undefined?1:o.side,lw=Math.max(1.6,s*(V?.045:.03))*(o.lwMul||1),ink=V?'#1e1612':'#4b3328';
  g.save();g.translate(x,y);const b=o.bounce||0;g.scale(1+b*.04,1-b*.05);g.lineJoin='round';g.lineCap='round';
  const fur=c.fur,dk=c.dk,belly=c.belly,eye=V?'#1e1612':(EYE[c.id]||'#d9a13b');
  const stroke=()=>{g.strokeStyle=ink;g.lineWidth=lw;g.stroke();};
  const furOf=part=>c.pat==='points'&&(part==='ear'||part==='paw'||part==='tail')?dk:c.pat==='tux'&&part==='paw'?belly:fur;
  oval(g,0,s*.01,s*.5,s*.08,'rgba(60,40,30,.18)');
  // tail (behind)
  const sw=Math.sin((t||0)*2.2+(o.ph||0))*s*.05;
  const tail=()=>{g.beginPath();g.moveTo(side*s*.3,-s*.14);g.bezierCurveTo(side*s*.72,-s*.12,side*s*.72,-s*.5,side*s*.58+sw,-s*.82);};
  tail();g.lineWidth=s*.15+lw*2;g.strokeStyle=ink;g.stroke();tail();g.lineWidth=s*.15;g.strokeStyle=furOf('tail');g.stroke();
  if(c.pat==='tabby'){g.save();tail();g.lineWidth=s*.15;g.setLineDash([s*.05,s*.09]);g.strokeStyle=dk;g.stroke();g.restore();}
  // body
  const body=()=>{g.beginPath();g.moveTo(-s*.26,-s*.86);g.bezierCurveTo(-s*.42,-s*.66,-s*.46,-s*.2,-s*.4,-s*.03);g.lineTo(s*.4,-s*.03);g.bezierCurveTo(s*.46,-s*.2,s*.42,-s*.66,s*.26,-s*.86);g.closePath();};
  body();g.fillStyle=fur;g.fill();
  g.save();body();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.055;for(let k=0;k<4;k++){const yy=-s*(.72-k*.17);for(const e of[-1,1]){g.beginPath();g.moveTo(e*s*.5,yy);g.quadraticCurveTo(e*s*.36,yy+s*.03,e*s*.26,yy-s*.02);g.stroke();}}}
  if(c.pat==='calico'){oval(g,-s*.3,-s*.6,s*.2,s*.17,dk);oval(g,s*.32,-s*.25,s*.18,s*.2,c.dk2);}
  g.restore();body();stroke();
  // haunch on the tail side
  g.beginPath();g.ellipse(side*s*.25,-s*.27,s*.25,s*.26,side*.3,0,7);g.fillStyle=fur;g.fill();
  if(c.pat==='tabby'){g.save();g.clip();g.strokeStyle=dk;g.lineWidth=s*.05;for(let k=0;k<3;k++){g.beginPath();g.arc(side*s*.32,-s*.27,s*(.1+k*.08),Math.PI*.6,Math.PI*1.4);g.stroke();}g.restore();g.beginPath();g.ellipse(side*s*.25,-s*.27,s*.25,s*.26,side*.3,0,7);}
  if(c.pat==='calico'&&side>0){g.save();g.clip();oval(g,s*.3,-s*.25,s*.2,s*.2,c.dk2);g.restore();g.beginPath();g.ellipse(side*s*.25,-s*.27,s*.25,s*.26,side*.3,0,7);}
  stroke();
  // chest bib
  oval(g,0,-s*.6,s*.19,s*.24,c.chest||belly);
  // front legs + paws
  for(const e of[-1,1]){const lx=e*s*.12;g.beginPath();g.moveTo(lx-s*.075,-s*.6);g.lineTo(lx-s*.08,-s*.06);g.lineTo(lx+s*.08,-s*.06);g.lineTo(lx+s*.075,-s*.6);g.fillStyle=furOf('paw');g.fill();
    if(c.pat==='tabby'){g.save();g.clip();g.strokeStyle=dk;g.lineWidth=s*.04;for(const yy of[-.45,-.3]){g.beginPath();g.moveTo(lx-s*.08,yy*s);g.lineTo(lx+s*.08,yy*s+s*.02);g.stroke();}g.restore();}
    g.beginPath();g.moveTo(lx-s*.08,-s*.5);g.lineTo(lx-s*.08,-s*.06);g.moveTo(lx+s*.08,-s*.06);g.lineTo(lx+s*.08,-s*.5);stroke();
    g.beginPath();g.ellipse(lx,-s*.045,s*.105,s*.06,0,0,7);g.fillStyle=c.pat==='tux'?belly:furOf('paw');g.fill();stroke();
    g.beginPath();g.moveTo(lx-s*.03,-s*.07);g.lineTo(lx-s*.03,-s*.02);g.moveTo(lx+s*.03,-s*.07);g.lineTo(lx+s*.03,-s*.02);g.lineWidth=lw*.7;g.strokeStyle=ink;g.stroke();}
  // ---- head ----
  g.save();g.translate(0,-s*1.17);if(pose==='eat')g.rotate(-.05*side);
  for(const e of[-1,1]){
    g.beginPath();g.moveTo(e*s*.45,-s*.14);g.quadraticCurveTo(e*s*.48,-s*.42,e*s*.42,-s*.58);g.quadraticCurveTo(e*s*.28,-s*.48,e*s*.1,-s*.36);g.closePath();g.fillStyle=furOf('ear');g.fill();stroke();
    g.beginPath();g.moveTo(e*s*.38,-s*.19);g.quadraticCurveTo(e*s*.4,-s*.38,e*s*.38,-s*.48);g.quadraticCurveTo(e*s*.28,-s*.42,e*s*.18,-s*.34);g.closePath();g.fillStyle=c.ear;g.fill();
    g.strokeStyle=V?'#e9dcc6':'#fffaf3';g.lineWidth=lw*.6;for(const k of[0,1]){g.beginPath();g.moveTo(e*s*(.3+k*.04),-s*(.25+k*.05));g.lineTo(e*s*(.36+k*.03),-s*(.38+k*.04));g.stroke();}}
  const puff=pose==='chew'?.05:0;
  const head=()=>{g.beginPath();const N=40;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
      let rx=s*(.5+puff),ry=s*.41;let jag=0;if(sa>.05&&Math.abs(ca)>.45)jag=(i%2?.06:-.01);const r=1+jag;
      g.lineTo(ca*rx*r,sa*ry*r+(sa>0?sa*s*.03:0));}g.closePath();};
  head();g.fillStyle=fur;g.fill();
  g.save();head();g.clip();
  if(c.pat==='tabby'){g.strokeStyle=dk;g.lineWidth=s*.045;
    g.beginPath();g.moveTo(-s*.12,-s*.38);g.lineTo(-s*.07,-s*.22);g.lineTo(0,-s*.33);g.lineTo(s*.07,-s*.22);g.lineTo(s*.12,-s*.38);g.stroke();
    g.beginPath();g.moveTo(0,-s*.42);g.lineTo(0,-s*.26);g.stroke();
    for(const e of[-1,1])for(const k of[0,1]){g.beginPath();g.moveTo(e*s*.54,-s*(.02-k*.1));g.quadraticCurveTo(e*s*.44,-s*(.04-k*.1),e*s*.36,-s*(.0-k*.1));g.stroke();}}
  if(c.cheek){oval(g,-s*.28,s*.02,s*.14,s*.12,c.cheek);oval(g,s*.28,s*.02,s*.14,s*.12,c.cheek);}
  if(c.pat==='points'){g.globalAlpha=.8;oval(g,0,s*.1,s*.24,s*.2,dk);g.globalAlpha=1;}
  if(c.pat==='calico'){oval(g,-s*.38,-s*.26,s*.24,s*.2,dk);oval(g,s*.36,-s*.28,s*.22,s*.18,c.dk2);}
  // muzzle
  oval(g,-s*.075,s*.15,s*.1,s*.08,c.pat==='points'?sepOr('#d9c2ad',V):belly);oval(g,s*.075,s*.15,s*.1,s*.08,c.pat==='points'?sepOr('#d9c2ad',V):belly);
  if(c.pat==='tux')oval(g,0,s*.2,s*.28,s*.18,belly);
  g.restore();head();stroke();
  // eyes
  const ex=s*.19,ey=-s*.02;const happy=pose==='happy'||pose==='chew';
  for(const e of[-1,1]){const X=e*ex;
    if(pose==='cry'){g.beginPath();g.moveTo(X-s*.08,ey+s*.01);g.quadraticCurveTo(X,ey-s*.05,X+s*.08,ey+s*.01);g.lineWidth=lw*1.2;g.strokeStyle=ink;g.stroke();}
    else if(happy){g.beginPath();g.arc(X,ey+s*.04,s*.07,Math.PI*1.15,Math.PI*1.85);g.lineWidth=lw*1.3;g.strokeStyle=ink;g.stroke();}
    else if(o.blink){g.beginPath();g.moveTo(X-s*.07,ey);g.lineTo(X+s*.07,ey);g.lineWidth=lw*1.2;g.strokeStyle=ink;g.stroke();}
    else if(V){oval(g,X,ey-s*.02,s*.075,s*.11,'#f3ead8',ink,lw);g.beginPath();g.ellipse(X+e*s*.01,ey+s*.01,s*.042,s*.07,0,.35,Math.PI*2-.35);g.lineTo(X+e*s*.01,ey+s*.01);g.closePath();g.fillStyle=ink;g.fill();}
    else{const big=1+(o.open||0)*.12;oval(g,X,ey,s*.088*big,s*.1*big,eye,ink,lw);oval(g,X,ey+s*.008,s*.05*big,s*.068*big,'#1e1612');
      oval(g,X+s*.03,ey-s*.035,s*.028,s*.028,'#fff');oval(g,X-s*.03,ey+s*.04,s*.013,s*.013,'#fff');
      g.beginPath();g.arc(X,ey+s*.01,s*.1*big,Math.PI*1.18,Math.PI*1.82);g.lineWidth=lw*1.5;g.strokeStyle=ink;g.stroke();}
    if(pose==='sad'){g.beginPath();g.moveTo(X-e*s*.1,ey-s*.12);g.lineTo(X+e*s*.05,ey-s*.08);g.lineWidth=lw;g.strokeStyle=ink;g.stroke();oval(g,X+e*s*.03,ey+s*.09,s*.018,s*.028,'#7ec8f0');}}
  oval(g,-s*.32,s*.1,s*.075,s*.045,'rgba(240,130,140,.35)');oval(g,s*.32,s*.1,s*.075,s*.045,'rgba(240,130,140,.35)');
  // nose + mouth
  g.beginPath();g.moveTo(-s*.045,s*.075);g.quadraticCurveTo(0,s*.06,s*.045,s*.075);g.quadraticCurveTo(s*.01,s*.12,0,s*.125);g.quadraticCurveTo(-s*.01,s*.12,-s*.045,s*.075);g.fillStyle=V?'#3a2a22':'#e8899b';g.fill();g.lineWidth=lw*.8;g.strokeStyle=ink;g.stroke();
  const op=o.open||0,my=s*.17;g.lineWidth=lw;g.strokeStyle=ink;
  if(pose==='eat'||op>.05){const k=Math.max(op,pose==='eat'?.85:0);oval(g,0,my+s*.03,s*(.05+.06*k),s*(.025+.08*k),'#6e2a3c',ink,lw);oval(g,0,my+s*(.05+.04*k),s*.045*k,s*.025*k,'#ef8aa6');}
  else if(pose==='cry'){g.beginPath();g.moveTo(-s*.08,my+s*.1);g.quadraticCurveTo(0,my-s*.04,s*.08,my+s*.1);g.closePath();g.fillStyle='#6e2a3c';g.fill();g.stroke();}
  else if(pose==='sad'){g.beginPath();g.moveTo(0,s*.125);g.lineTo(0,my);g.stroke();g.beginPath();g.arc(0,my+s*.06,s*.05,Math.PI*1.2,Math.PI*1.8);g.stroke();}
  else if(V||pose==='happy'){g.beginPath();g.moveTo(-s*.13,my-s*.01);g.quadraticCurveTo(0,my+s*.16,s*.13,my-s*.01);g.quadraticCurveTo(0,my+s*.04,-s*.13,my-s*.01);g.fillStyle='#6e2a3c';g.fill();g.stroke();oval(g,0,my+s*.08,s*.04,s*.02,'#ef8aa6');}
  else{g.beginPath();g.moveTo(0,s*.125);g.lineTo(0,my-s*.005);g.moveTo(-s*.065,my);g.quadraticCurveTo(-s*.03,my+s*.04,0,my-s*.005);g.quadraticCurveTo(s*.03,my+s*.04,s*.065,my);g.stroke();}
  // whiskers
  g.lineWidth=Math.max(1,lw*.55);g.strokeStyle=V?ink:'rgba(75,51,40,.75)';
  for(const e of[-1,1])for(const k of[-1,0,1]){g.beginPath();g.moveTo(e*s*.17,s*(.12+k*.03));g.quadraticCurveTo(e*s*.4,s*(.08+k*.06),e*s*.62,s*(.07+k*.1));g.stroke();}
  // accessories
  const A=c.acc,AC=c.accC;g.lineWidth=lw;g.strokeStyle=ink;
  if(A==='bow'){g.save();g.translate(s*.3,-s*.36);g.rotate(.3);for(const e of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(e*s*.15,-s*.09);g.lineTo(e*s*.15,s*.09);g.closePath();g.fillStyle=AC;g.fill();g.stroke();}oval(g,0,0,s*.045,s*.045,AC,ink,lw);g.restore();}
  if(A==='flower'){g.save();g.translate(s*.3,-s*.34);for(let k=0;k<5;k++){const a=k*1.2566;oval(g,Math.cos(a)*s*.06,Math.sin(a)*s*.06,s*.05,s*.05,AC,ink,lw*.7);}oval(g,0,0,s*.035,s*.035,'#ffd257');g.restore();}
  if(A==='star'){starPath(g,s*.28,-s*.36,s*.1,s*.045,.2);g.fillStyle=AC;g.fill();g.stroke();}
  if(A==='leaf'){g.save();g.translate(s*.04,-s*.42);g.rotate(-.5);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(s*.12,-s*.09,0,-s*.21);g.quadraticCurveTo(-s*.12,-s*.09,0,0);g.fillStyle=AC;g.fill();g.stroke();g.restore();}
  if(A==='beret'){g.beginPath();g.ellipse(s*.06,-s*.37,s*.36,s*.11,-.15,0,7);g.fillStyle=AC;g.fill();g.stroke();oval(g,s*.08,-s*.48,s*.035,s*.035,AC,ink,lw);}
  if(A==='phones'){g.beginPath();g.arc(0,-s*.04,s*.5,Math.PI*1.08,Math.PI*1.92);g.lineWidth=s*.06;g.strokeStyle=ink;g.stroke();g.lineWidth=s*.04;g.strokeStyle=AC;g.stroke();g.lineWidth=lw;
    for(const e of[-1,1]){rr(g,e*s*.5-s*.07,-s*.1,s*.14,s*.2,s*.05);g.fillStyle=AC;g.fill();g.strokeStyle=ink;g.stroke();}}
  g.restore();
  if(A==='scarf'){g.beginPath();g.ellipse(0,-s*.82,s*.3,s*.08,0,0,7);g.fillStyle=AC;g.fill();g.stroke();rr(g,s*.08,-s*.82,s*.11,s*.24,s*.04);g.fill();g.stroke();}
  if(V){g.strokeStyle='rgba(30,22,18,.35)';g.lineWidth=Math.max(1,lw*.5);for(let k=0;k<4;k++){g.beginPath();g.moveTo(-side*s*(.32-k*.04),-s*(.12+k*.06));g.lineTo(-side*s*(.38-k*.04),-s*(.05+k*.06));g.stroke();}}
  // tears
  if(pose==='cry'){const tt=(t||0)*6;for(const e of[-1,1]){const X=e*s*.19;
    g.beginPath();g.moveTo(X-s*.05,-s*1.17);g.quadraticCurveTo(X-s*.1,-s*.6,X-s*.14,0);g.lineTo(X+s*.12,0);g.quadraticCurveTo(X+s*.08,-s*.6,X+s*.05,-s*1.17);g.closePath();
    g.fillStyle=V?'rgba(200,190,170,.9)':'rgba(120,200,245,.92)';g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=lw;g.setLineDash([s*.08,s*.08]);g.lineDashOffset=-tt*s*.08;g.beginPath();g.moveTo(X,-s*1.05);g.lineTo(X,-s*.05);g.stroke();g.setLineDash([]);
    for(let k=0;k<3;k++)oval(g,X+(k-1)*s*.12,-s*.01,s*.05,s*.03,V?'rgba(200,190,170,.9)':'rgba(120,200,245,.9)');}}
  g.restore();}
function sepOr(h,V){return V?sepiaHex(h):h;}
const pixBuf=document.createElement('canvas'),pixG=pixBuf.getContext('2d',{willReadFrequently:true});
function drawCat(g,c,pose,x,y,s,t,o){
  if(STYLE==='vintage')return drawCatVintage(g,c,pose,x,y,s,t,o);
  if(STYLE!=='pixel')return drawCatToon(g,c,pose,x,y,s,t,o);
  // pixel: draw tiny, harden edges, scale up without smoothing
  const ps=Math.max(1,s/24),w=Math.ceil(s*1.9/ps),h=Math.ceil(s*2.0/ps);
  if(pixBuf.width!==w||pixBuf.height!==h){pixBuf.width=w;pixBuf.height=h;}
  pixG.setTransform(1,0,0,1,0,0);pixG.clearRect(0,0,w,h);pixG.setTransform(1/ps,0,0,1/ps,w/2,h-1);
  drawCatToon(pixG,c,pose,0,0,s,t,Object.assign({},o,{lwMul:1.8}));
  const im=pixG.getImageData(0,0,w,h),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;pixG.putImageData(im,0,0);
  const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(pixBuf,x-w*ps/2,y-(h-1)*ps,w*ps,h*ps);g.imageSmoothingEnabled=sm;}
function styleThumb(id){const prev=STYLE;STYLE=id;const url=canvasOf(300,300,g=>{g.scale(300/800,300/800);
  const bgc=canvasOf(800,800,h=>paintTheme(h,'cafe',{x0:0,x1:800,h:800,sy:520,fy:650,split:true}));
  if(id==='pixel'){g.imageSmoothingEnabled=false;const sm=canvasOf(160,160,h=>{h.drawImage(bgc,0,0,160,160);});g.drawImage(sm,0,0,800,800);}
  else if(id==='vintage'){g.filter='sepia(.85) saturate(.7)';g.drawImage(bgc,0,0);g.filter='none';}
  else g.drawImage(bgc,0,0);
  drawCat(g,catById(S.duet[0]),'idle',230,500,150,0,{side:-1});drawCat(g,catById(S.duet[1]),'happy',570,500,150,0,{side:1});}).toDataURL();STYLE=prev;return url;}
