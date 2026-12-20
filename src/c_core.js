<script>
{
/* ================= data ================= */
const VERSION='2.0.0';
const SONGS=/*CHARTS*/;
const SONG_REQ=[0,0,3,6,9,12];
const DIFFS={
  easy:{name:'Easy',hearts:5,r:46,catchR:84,fall:2.7,fish:40,coins:20,card:20,bg:'#c9f2c2',bd:'#6fae69',tc:'#2f6b2b'},
  medium:{name:'Medium',hearts:3,r:41,catchR:72,fall:2.15,fish:60,coins:35,card:25,bg:'#bfe3ff',bd:'#6b9ac0',tc:'#2f5d85'},
  hard:{name:'Hard',hearts:2,r:37,catchR:60,fall:1.6,fish:90,coins:50,card:34,bg:'#ffd0e0',bd:'#c9728f',tc:'#8a2f4f'}};
const DKEYS=['easy','medium','hard'];
// cats: pattern = tabby | patch | tux | points | calico | solid ; acc = accessory
const CATS=[
  {id:'mocha',name:'Mocha',price:0,fur:'#c9ab98',dk:'#a5826d',belly:'#e8d8cb',ear:'#e3b7a8',pat:'tabby',cheek:'#a68673'},
  {id:'mochi',name:'Mochi',price:0,fur:'#fbf8f5',dk:'#dad6d3',belly:'#ffffff',ear:'#f7b9c6',pat:'tabby',chest:'#f7c1cc',blush:1},
  {id:'ginger',name:'Ginger',price:300,fur:'#f4b26e',dk:'#da8640',belly:'#fde6c8',ear:'#f6b6a0',pat:'tabby'},
  {id:'pepper',name:'Pepper',price:400,fur:'#4c4343',dk:'#3a3232',belly:'#f6f2ee',ear:'#d89aa4',pat:'tux'},
  {id:'biscuit',name:'Biscuit',price:500,fur:'#f4e5d0',dk:'#8d6a55',belly:'#fbf3e8',ear:'#8d6a55',pat:'points'},
  {id:'smokey',name:'Smokey',price:550,fur:'#b1b1ba',dk:'#83838f',belly:'#e3e3e8',ear:'#e7b5bf',pat:'tabby',acc:'scarf',accC:'#6fa8dc'},
  {id:'peaches',name:'Peaches',price:700,fur:'#fdf9f4',dk:'#f0a35e',dk2:'#5a4a44',belly:'#ffffff',ear:'#f6b6c2',pat:'calico',acc:'flower',accC:'#ff8fb1'},
  {id:'luna',name:'Luna',price:900,fur:'#cbbbe9',dk:'#a693d6',belly:'#efe8fb',ear:'#f2b6d6',pat:'solid',acc:'star',accC:'#ffd257',blush:1},
  {id:'maple',name:'Maple',price:1000,fur:'#9a684f',dk:'#774a36',belly:'#d9b9a4',ear:'#d99a8a',pat:'tabby',acc:'leaf',accC:'#e8743b'},
  {id:'tofu',name:'Tofu',price:1200,fur:'#ffffff',dk:'#ebe6e2',belly:'#ffffff',ear:'#f7b9c6',pat:'solid',acc:'bow',accC:'#ff7fa8',blush:1},
  {id:'sunny',name:'Sunny',price:1500,fur:'#f5d375',dk:'#e0ad3c',belly:'#fdf0c8',ear:'#f6b6a0',pat:'tabby',acc:'beret',accC:'#e8574f'},
  {id:'bubbles',name:'Bubbles',price:1800,fur:'#a9c0d3',dk:'#7f9ab1',belly:'#e4edf4',ear:'#f2b6c6',pat:'patch',cheek:'#7f9ab1',acc:'phones',accC:'#ff8fc0'}];
const THEMES=[
  {id:'cafe',name:'Cozy Cafe',price:0},{id:'snow',name:'Snowy Cabin',price:500},{id:'pumpkin',name:'Pumpkin Patch',price:700},
  {id:'candy',name:'Candy Land',price:900},{id:'night',name:'Starry Night',price:1100},{id:'bloom',name:'Cherry Bloom',price:1300}];
const FOODS=[
  {id:'ice',name:'Ice Cream',price:0},{id:'donut',name:'Donuts',price:150},{id:'sushi',name:'Sushi',price:250},
  {id:'cupcake',name:'Cupcakes',price:300},{id:'cookie',name:'Cookies',price:350},{id:'fruit',name:'Fruit',price:400}];
// room: slot -> items (first item of some slots is free)
const ROOM=[
  {slot:'wall',name:'Wallpaper',items:[['w0','Cream',0],['w1','Stripes',80],['w2','Hearts',120],['w3','Stars',160]]},
  {slot:'window',name:'Window',items:[['n0','Plain',0],['n1','Curtains',90],['n2','Fairy lights',140]]},
  {slot:'pic',name:'Picture',items:[['p0','None',0],['p1','Fish art',60],['p2','Cat portrait',100]]},
  {slot:'lamp',name:'Lamp',items:[['l0','None',0],['l1','Lamp',70],['l2','Moon lamp',130]]},
  {slot:'plant',name:'Plant',items:[['t0','None',0],['t1','Leafy plant',90],['t2','Flower pot',110]]},
  {slot:'sofa',name:'Sofa',items:[['s0','None',0],['s1','Comfy sofa',150],['s2','Pink sofa',220]]},
  {slot:'rug',name:'Rug',items:[['r0','None',0],['r1','Round rug',60],['r2','Paw rug',100],['r3','Rainbow rug',150]]},
  {slot:'bed',name:'Cat bed',items:[['b0','None',0],['b1','Cat bed',90],['b2','Cloud bed',160]]},
  {slot:'buddy',name:'Buddy',items:[['d0','None',0],['d1','Chick',200],['d2','Turtle',300]]}];
const ROOM_TOTAL=ROOM.reduce((a,s)=>a+s.items.filter(i=>i[2]>0).length,0);
const BOOSTS=[
  {id:'magnet',name:'Magnet',cost:30,info:'Bigger catch'},
  {id:'heart',name:'Extra heart',cost:40,info:'One more heart'},
  {id:'gold',name:'Double fish',cost:60,info:'Twice the fish',stars:6}];
const STARS_AT=[.35,.7,1];

/* ================= save ================= */
const KEY='twinpaws.v2';
const DEF=()=>({fish:150,coins:200,best:{},owned:['mocha','mochi'],duet:['mocha','mochi'],fav:[],xp:{},cards:{},theme:'cafe',themes:['cafe'],
  food:'ice',foods:['ice'],room:{own:[],use:{wall:'w0',window:'n0',pic:'p0',lamp:'l0',plant:'t0',sofa:'s0',rug:'r0',bed:'b0',buddy:'d0'}},
  boost:{},gift:'',vol:{mus:.8,meow:.9},song:0,diff:'easy',plays:0,style:'cartoon',styles:['cartoon']});
let S=DEF();
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object'){const d=DEF();for(const k in d){if(o[k]!==undefined)S[k]=o[k];}
  S.room={own:(o.room&&o.room.own)||[],use:Object.assign(d.room.use,(o.room&&o.room.use)||{})};S.vol=Object.assign(d.vol,o.vol||{});}}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const bestOf=(id,d)=>((S.best[id]||{})[d])||0;
const totalStars=()=>{let n=0;for(const id in S.best)for(const d in S.best[id])n+=S.best[id][d]|0;return n;};
const catById=id=>CATS.find(c=>c.id===id)||CATS[0];
const xpOf=id=>S.xp[id]|0;
const lvlOf=id=>{let x=xpOf(id),l=1;while(x>=60*l&&l<30){x-=60*l;l++;}return l;};
const songUnlocked=i=>totalStars()>=(SONG_REQ[i]??(i*3));
const featuredCat=()=>CATS.find(c=>!S.owned.includes(c.id)&&c.price>0);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ================= audio ================= */
let ac=null,master=null,sfxBus=null;const bufs={};
function initAudio(){
  if(ac){if(ac.state==='suspended'&&!(game&&game.frozen))ac.resume().catch(()=>{});return;}
  try{ac=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-12;comp.ratio.value=3;comp.connect(ac.destination);
  master=ac.createGain();master.gain.value=.95;master.connect(comp);sfxBus=ac.createGain();sfxBus.gain.value=.8;sfxBus.connect(master);
  const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,22050);s.connect(ac.destination);s.start(0);ac.resume().catch(()=>{});
}
function tone(type,f,t,v,d,out,f2,q){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*(q||1));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out||sfxBus);o.start(t);o.stop(t+d+.03);}
const SFX={
  nom(){if(!ac)return;const t=ac.currentTime;tone('sine',520,t,.12,.09,null,300);tone('triangle',780,t+.05,.06,.08,null,500);},
  bit(){if(!ac)return;tone('sine',1400+Math.random()*300,ac.currentTime,.04,.08);},
  miss(){if(!ac)return;const t=ac.currentTime;tone('triangle',330,t,.14,.25,null,180);},
  star(){if(!ac)return;const t=ac.currentTime;[988,1319,1760].forEach((f,i)=>tone('sine',f,t+i*.07,.1,.3));},
  coin(){if(!ac)return;const t=ac.currentTime;[1047,1568,2093].forEach((f,i)=>tone('triangle',f,t+i*.06,.09,.22));},
  tap(){if(!ac)return;tone('sine',880,ac.currentTime,.08,.08,null,1200);},
  mew(p=1){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),bp=ac.createBiquadFilter();o.type='sawtooth';
    o.frequency.setValueAtTime(600*p,t);o.frequency.linearRampToValueAtTime(900*p,t+.12);o.frequency.linearRampToValueAtTime(650*p,t+.38);
    bp.type='bandpass';bp.Q.value=4;bp.frequency.setValueAtTime(900,t);bp.frequency.linearRampToValueAtTime(2200,t+.12);bp.frequency.linearRampToValueAtTime(800,t+.38);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.04);g.gain.linearRampToValueAtTime(.15,t+.3);g.gain.linearRampToValueAtTime(0,t+.42);
    o.connect(bp);bp.connect(g);g.connect(sfxBus);o.start(t);o.stop(t+.45);},
  sad(){if(!ac)return;const t=ac.currentTime;[523,466,392,330].forEach((f,i)=>tone('triangle',f,t+i*.16,.1,.3));},
  win(){if(!ac)return;const t=ac.currentTime;[523,659,784,1047,1319].forEach((f,i)=>tone('triangle',f,t+i*.1,.12,.35));}
};
// music comes from this game's files or from Rhythm Cat on the same site; meows are this game's own
const MUS_BASE=['','songs/','/Rhythm-Cat/songs/','/rhythm-cat/songs/'],MEOW_BASE=['','songs/'];
async function getBuf(list,file){for(const b of list){try{const r=await fetch(b+file);if(r.ok)return await ac.decodeAudioData(await r.arrayBuffer());}catch(e){}}throw new Error('missing '+file);}
async function loadSong(s){if(bufs[s.id])return bufs[s.id];
  const [music,meow]=await Promise.all([getBuf(MUS_BASE,s.id+'-music.mp3'),getBuf(MEOW_BASE,s.id+'-meow.mp3')]);return bufs[s.id]={music,meow};}
