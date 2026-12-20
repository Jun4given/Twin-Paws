/* ================= screens ================= */
const PAGES=new Set(['songs','cats','themes','snacks']);
const ALLUI=['homeUI','playUI','contUI','resUI','songsPage','catsPage','catTabs','themesPage','snacksPage','roomUI'];
function showScreen(name){mode=name;
  const on={home:['homeUI'],load:['homeUI'],play:['playUI'],cont:['contUI'],res:['resUI'],songs:['songsPage'],cats:['catsPage','catTabs'],themes:['themesPage'],snacks:['snacksPage'],room:['roomUI']}[name]||[];
  for(const id of ALLUI)$(id).classList.toggle('hide',!on.includes(id));
  if(name==='load')toast('Loading…',4000);else if($('toast').textContent==='Loading…')$('toast').classList.remove('on');
  if(name==='home')refreshHome();if(name==='songs')renderSongs();if(name==='cats')renderCats();if(name==='themes')renderThemes();if(name==='snacks')renderSnacks();if(name==='room')renderRoom();
  if(PAGES.has(name)){const p={songs:'songsPage',cats:'catsPage',themes:'themesPage',snacks:'snacksPage'}[name];$(p).scrollTop=0;}
  refreshCounts();}
let toastT=0;function toast(msg,ms=1800){const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms);}
function refreshCounts(){$('nStar').textContent=totalStars();$('nFish').textContent=S.fish;$('nCoin').textContent=S.coins;
  document.querySelectorAll('[data-n]').forEach(e=>e.textContent=S[e.dataset.n]);}
const shade=(hex,f=.7)=>{const n=parseInt(hex.slice(1),16);return `rgb(${(n>>16&255)*f|0},${(n>>8&255)*f|0},${(n&255)*f|0})`;};

/* ---------- home ---------- */
function refreshHome(){
  const song=SONGS[S.song]||SONGS[0],D=DIFFS[S.diff],tx=TH[S.theme].text;
  if(!songUnlocked(S.song))S.song=0;
  $('profImg').src=profImg();$('profLv').textContent='Lv '+lvlOf(S.duet[0]);
  $('discLbl').style.background=song.color;$('discLbl').innerHTML=SONG_ICON[song.icon]||SONG_ICON.paw;
  const dp=$('diffP');dp.textContent=D.name;dp.style.background=D.bg;dp.style.borderColor=D.bd;dp.style.color=D.tc;
  $('rew').innerHTML=`<img src="${ICO.fish}" alt="">x${D.fish} <img src="${ICO.coin}" alt="">x${D.coins}`;
  $('songT').textContent=song.name;$('songT').style.color=tx;
  const b=bestOf(song.id,S.diff);$('songS').innerHTML=[0,1,2].map(i=>STAR_SVG(i<b)).join('');
  $('hint').style.color=tx;document.querySelectorAll('#homeUI .lbl2').forEach(e=>e.style.color=tx);
  const own=S.room.own.length;$('houseN').textContent=own+'/'+ROOM_TOTAL;$('houseBar').style.width=(own/ROOM_TOTAL*100)+'%';
  $('giftDot').classList.toggle('hide',S.gift===today());
  const fc=featuredCat();$('catsDot').classList.toggle('hide',!(fc&&S.coins>=fc.price));
  renderTray();refreshCounts();}
function renderTray(){const ts=totalStars();
  const ic={magnet:'<svg viewBox="0 0 64 64"><path d="M14 10 V34 a18 18 0 0 0 36 0 V10 H38 V34 a6 6 0 0 1-12 0 V10Z" fill="#e8574f" stroke="#6b4a3e" stroke-width="3" stroke-linejoin="round"/><path d="M14 10h12v8H14zM38 10h12v8H38z" fill="#4f7fd8" stroke="#6b4a3e" stroke-width="3"/></svg>',
    heart:'<svg viewBox="0 0 64 64"><path d="M32 54 C6 36 8 14 22 12 C28 11 31 15 32 19 C33 15 36 11 42 12 C56 14 58 36 32 54Z" fill="#ef6b7f" stroke="#6b4a3e" stroke-width="3"/><path d="M32 24v16M24 32h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
    gold:`<svg viewBox="0 0 64 64"><image href="${ICO.fish}" x="2" y="10" width="44" height="44"/><image href="${ICO.fish}" x="18" y="4" width="44" height="44"/></svg>`};
  $('tray').innerHTML=BOOSTS.map(b=>{const locked=b.stars&&ts<b.stars,on=S.boost[b.id];
    return `<button class="boost${on?' on':''}" data-b="${b.id}" aria-label="${b.name}">${ic[b.id]}${locked?`<span class="lock" style="right:auto;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px">${LOCK_SVG}</span>`:`<span class="tag">${on?'✓':'+'}</span>`}
      <span class="cost">${locked?`${b.stars} <img src="${ICO.star}" alt="">`:`<img src="${ICO.fish}" alt="">${b.cost}`}</span></button>`;}).join('');}
$('tray').addEventListener('click',e=>{const el=e.target.closest('.boost');if(!el)return;const b=BOOSTS.find(x=>x.id===el.dataset.b);
  if(b.stars&&totalStars()<b.stars){toast('Earn '+b.stars+' stars to unlock');return;}
  if(!S.boost[b.id]&&S.fish<b.cost){toast('Need more fish');return;}
  S.boost[b.id]=!S.boost[b.id];SFX.tap();if(S.boost[b.id])toast(b.info+'! (uses '+b.cost+' fish)');persist();renderTray();});
$('diffP').onclick=()=>{S.diff=DKEYS[(DKEYS.indexOf(S.diff)+1)%3];SFX.tap();persist();refreshHome();};
$('rec').onclick=()=>{SFX.tap();showScreen('songs');};
$('bSongs').onclick=()=>{SFX.tap();showScreen('songs');};
$('bCats').onclick=$('prof').onclick=()=>{SFX.tap();showScreen('cats');};
$('bTheme').onclick=()=>{SFX.tap();showScreen('themes');};
$('bSnack').onclick=()=>{SFX.tap();showScreen('snacks');};
$('bHouse').onclick=()=>{SFX.tap();showScreen('room');};
$('gear').onclick=()=>{SFX.tap();$('vMus').value=S.vol.mus;$('vMeow').value=S.vol.meow;$('verTxt').textContent='Version '+VERSION;$('mSet').classList.remove('hide');};
$('bCards').onclick=()=>{SFX.tap();renderCards();$('mCards').classList.remove('hide');};
$('bGift').onclick=()=>{SFX.tap();
  if(S.gift===today()){$('giftT').textContent='Come back tomorrow!';$('giftRw').innerHTML='';$('mGift').classList.remove('hide');return;}
  const f=40+Math.floor(Math.random()*7)*10,c=20+Math.floor(Math.random()*5)*10;S.fish+=f;S.coins+=c;S.gift=today();persist();SFX.coin();
  $('giftT').textContent='Daily gift!';$('giftRw').innerHTML=`<div><img src="${ICO.fish}" alt="">${f}</div><div><img src="${ICO.coin}" alt="">${c}</div>`;$('mGift').classList.remove('hide');refreshHome();};
$('bGiftOk').onclick=()=>$('mGift').classList.add('hide');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.add('hide'));
document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>{SFX.tap();showScreen('home');});
// start a song by touching the lower part of the home screen
$('homeUI').querySelector('.stage').addEventListener('pointerdown',e=>{
  if(mode!=='home')return;if(e.target.closest('button'))return;const [,y]=toDesign(e.clientX,e.clientY);
  if(y<SY-280)return;e.preventDefault();initAudio();startGame(S.song,S.diff);});

/* ---------- settings ---------- */
$('vMus').oninput=e=>{S.vol.mus=+e.target.value;persist();};
$('vMeow').oninput=e=>{S.vol.meow=+e.target.value;persist();};
{let rt=0;const rb=$('bReset');rb.addEventListener('pointerdown',()=>{rb.textContent='Keep holding…';rt=setTimeout(()=>{S=DEF();persist();applyStyle();rb.textContent='Reset done';setTimeout(()=>{rb.textContent='Hold to reset everything';$('mSet').classList.add('hide');showScreen('home');},800);},2000);});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>rb.addEventListener(ev,()=>{clearTimeout(rt);if(rb.textContent==='Keep holding…')rb.textContent='Hold to reset everything';}));}

/* ---------- buying ---------- */
let buyCb=null;
function askBuy(title,img,cost,cur,cb){$('buyT').textContent=title;$('buyImg').src=img;
  $('buyCost').innerHTML=`<img src="${ICO[cur]}" alt="">${cost}`;buyCb=()=>{if(S[cur==='fish'?'fish':'coins']<cost){toast(cur==='fish'?'Need more fish':'Need more paw coins');return;}
    S[cur==='fish'?'fish':'coins']-=cost;cb();persist();SFX.coin();refreshCounts();};$('mBuy').classList.remove('hide');}
$('buyYes').onclick=()=>{$('mBuy').classList.add('hide');buyCb&&buyCb();buyCb=null;};
$('buyNo').onclick=()=>{$('mBuy').classList.add('hide');buyCb=null;};

/* ---------- songs ---------- */
function renderSongs(){const ts=totalStars();
  $('slist').innerHTML=SONGS.map((s,i)=>{const un=songUnlocked(i);
    return `<button class="srow${i===S.song?' sel':''}" data-i="${i}"><div class="mini"><span style="background:${s.color}">${SONG_ICON[s.icon]||''}</span></div>
      <div><div class="nm">${esc(s.name)}</div><div class="ds">${DKEYS.map(d=>`<b>${DIFFS[d].name} ${[0,1,2].map(k=>STAR_SVG(k<bestOf(s.id,d))).join('')}</b>`).join('')}</div></div>
      ${un?'':`<div class="lk">${STAR_SVG(true)} ${SONG_REQ[i]} <span class="lock" style="position:relative;right:auto;top:auto">${LOCK_SVG}</span></div>`}</button>`;}).join('');}
$('slist').addEventListener('click',e=>{const r=e.target.closest('.srow');if(!r)return;const i=+r.dataset.i;
  if(!songUnlocked(i)){toast('Earn '+SONG_REQ[i]+' stars to unlock');return;}S.song=i;persist();SFX.tap();showScreen('home');});

/* ---------- cat shop ---------- */
let slot=0,catTab='all';
function drawDuetCv(cvEl,theme){const g=cvEl.getContext('2d'),w=cvEl.width,h=cvEl.height;g.clearRect(0,0,w,h);
  if(theme){paintTheme(g,theme,{x0:0,x1:800,h,sy:h-60,fy:h-10,split:true});}
  else{for(const [a,b] of[[-40,385],[415,840]])shelf(g,'cafe',a,b,h-60,[a+140,b-80]);
    g.strokeStyle='#ffe04a';g.lineWidth=8;g.lineJoin='round';const [a,b]=slot?[415,840]:[-40,385];g.beginPath();g.moveTo(a,h-60);g.lineTo(b,h-60);g.lineTo(b-24,h-90);g.lineTo(a+24,h-90);g.closePath();g.stroke();g.strokeRect(a,h-60,b-a,26);}
  drawCat(g,catById(S.duet[0]),'happy',200,h-72,105,0,{side:-1});drawCat(g,catById(S.duet[1]),'happy',600,h-72,105,0,{side:1});}
function renderCats(){drawDuetCv($('duetCv'));
  const list=CATS.filter(c=>catTab==='all'||S.fav.includes(c.id));const fc=featuredCat();
  let html='';for(let i=0;i<list.length;i+=3){html+='<div class="crow" style="display:flex;position:relative;margin-bottom:30px"><div style="position:absolute;left:10px;right:10px;top:226px;height:30px;background:linear-gradient(#f39b58,#d7652a);border-radius:6px;box-shadow:0 8px 0 rgba(0,0,0,.1)"></div>';
    for(const c of list.slice(i,i+3)){const own=S.owned.includes(c.id),inD=S.duet.includes(c.id),fav=S.fav.includes(c.id);
      const act=inD?'<button class="act use" data-a="none">✓</button>':own?'<button class="act sel" data-a="sel">Select</button>':`<button class="act buy${S.coins<c.price?' no':''}" data-a="buy"><img src="${ICO.coin}" alt="">${c.price.toLocaleString()}</button>`;
      html+=`<div class="ccell" data-id="${c.id}" style="flex:1"><div class="nm">${esc(c.name)}</div><div class="pic"><img src="${catImg(c.id,inD?'happy':'idle')}" alt="" style="${own?'':'filter:brightness(.8) saturate(.7)'}">
        ${own?`<span class="lvl">Lv ${lvlOf(c.id)}</span>`:`<span class="lockI">${LOCK_SVG.replace('#fff','#fffaf3')}</span>`}
        ${!own&&S.cards[c.id]?`<span class="card" style="width:auto;padding:0 4px">${S.cards[c.id]}%</span>`:''}
        <button class="fav" data-a="fav" aria-label="Favorite">${fav?'<svg viewBox="0 0 64 64"><path d="M14 4 H50 V60 L32 48 L14 60Z" fill="#f28c8c"/><path d="M32 16 l5 10 11 1-8 7 3 11-11-6-11 6 3-11-8-7 11-1z" fill="#ffd257"/></svg>':'<svg viewBox="0 0 64 64"><path d="M14 4 H50 V60 L32 48 L14 60Z" fill="none" stroke="#c9a98f" stroke-width="4"/></svg>'}</button></div>${act}</div>`;}
    html+='</div>';}
  $('cgrid').innerHTML=html||'<div style="text-align:center;font-size:34px;padding:60px">Tap the ribbon on a cat to add favorites</div>';}
$('duetCv').addEventListener('pointerdown',e=>{const r=e.target.getBoundingClientRect();slot=(e.clientX-r.left)/r.width<.5?0:1;SFX.tap();drawDuetCv($('duetCv'));});
$('swapB').onclick=()=>{S.duet.reverse();persist();SFX.mew();renderCats();};
$('cgrid').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.ccell').dataset.id,c=catById(id),a=b.dataset.a;
  if(a==='fav'){const i=S.fav.indexOf(id);i<0?S.fav.push(id):S.fav.splice(i,1);persist();renderCats();return;}
  if(a==='sel'){const o=S.duet[1-slot];if(o===id)S.duet.reverse();else S.duet[slot]=id;persist();SFX.mew(1.2);renderCats();toast(c.name+' joins the duet!');return;}
  if(a==='buy'){askBuy('Adopt '+c.name+'?',catImg(id,'happy'),c.price,'coin',()=>{S.owned.push(id);S.duet[slot]=id;SFX.mew(1.2);toast('Welcome, '+c.name+'!');renderCats();});}});
$('tabAll').onclick=()=>{catTab='all';$('tabAll').classList.add('on');$('tabFav').classList.remove('on');renderCats();};
$('tabFav').onclick=()=>{catTab='fav';$('tabFav').classList.add('on');$('tabAll').classList.remove('on');renderCats();};
function renderCards(){const fc=featuredCat();$('cardList').innerHTML=CATS.filter(c=>c.price>0).map(c=>{const own=S.owned.includes(c.id),p=own?100:(S.cards[c.id]|0);
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;background:#d8ecff;border:3px solid ${fc&&fc.id===c.id?'#ffd257':'#6ea6d8'};border-radius:14px;padding:6px"><img src="${catImg(c.id,own?'happy':'idle',140)}" style="width:96px;height:96px;${own?'':'filter:brightness(.75)'}" alt=""><div style="font-size:22px">${esc(c.name)}</div>
  <div class="card1"><div class="cb" style="width:90px"><i style="width:${p}%"></i></div></div><div style="font-size:18px">${own?'Owned':p+'/100'}</div></div>`;}).join('');}

/* ---------- themes ---------- */
let prevTheme=null;
function renderThemes(){drawDuetCv($('themeCv'),prevTheme||S.theme);
  renderStyles();$('tgrid').innerHTML=THEMES.map(th=>{const own=S.themes.includes(th.id),use=S.theme===th.id;
    return `<div class="tcell" data-id="${th.id}"><div class="nm">${th.name}</div><button class="pic" data-a="prev" aria-label="Preview ${th.name}"><img src="${themeThumb(th.id)}" alt="">${own?'':`<span class="lockI">${LOCK_SVG}</span>`}</button>
      ${use?'<button class="act use" data-a="none">✓</button>':own?'<button class="act sel" data-a="use">Use</button>':`<button class="act buy${S.coins<th.price?' no':''}" data-a="buy"><img src="${ICO.coin}" alt="">${th.price.toLocaleString()}</button>`}</div>`;}).join('');}
function renderStyles(){$('sgrid').innerHTML=STYLES.map(st=>{const own=S.styles.includes(st.id),use=S.style===st.id;
  return `<div class="tcell" data-id="${st.id}"><div class="nm">${st.name}</div><div class="pic"><img src="${styleThumb(st.id)}" alt="">${own?'':`<span class="lockI">${LOCK_SVG}</span>`}</div>
    ${use?'<button class="act use" data-a="none">✓</button>':own?'<button class="act sel" data-a="use">Use</button>':`<button class="act buy${S.coins<st.price?' no':''}" data-a="buy"><img src="${ICO.coin}" alt="">${st.price.toLocaleString()}</button>`}</div>`;}).join('');}
$('sgrid').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.tcell').dataset.id,st=STYLES.find(x=>x.id===id),a=b.dataset.a;
  const done=()=>{S.style=id;persist();applyStyle();SFX.mew();renderThemes();};
  if(a==='use')done();if(a==='buy')askBuy('Unlock '+st.name+' style?',styleThumb(id),st.price,'coin',()=>{S.styles.push(id);done();});});
$('tgrid').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.tcell').dataset.id,th=THEMES.find(x=>x.id===id),a=b.dataset.a;
  if(a==='prev'){prevTheme=id;drawDuetCv($('themeCv'),id);$('themesPage').scrollTo({top:0,behavior:'smooth'});return;}
  if(a==='use'){S.theme=id;prevTheme=null;persist();invalidateBg();SFX.tap();renderThemes();return;}
  if(a==='buy')askBuy('Unlock '+th.name+'?',themeThumb(id),th.price,'coin',()=>{S.themes.push(id);S.theme=id;prevTheme=null;invalidateBg();renderThemes();});});

/* ---------- snacks ---------- */
function renderSnacks(){$('fgrid').innerHTML=FOODS.map(f=>{const own=S.foods.includes(f.id),use=S.food===f.id;
  return `<div class="tcell" data-id="${f.id}"><div class="nm">${f.name}</div><div class="pic" style="background:#fff4e6"><img src="${foodPackImg(f.id)}" alt="">${own?'':`<span class="lockI">${LOCK_SVG}</span>`}</div>
    ${use?'<button class="act use" data-a="none">✓</button>':own?'<button class="act sel" data-a="use">Use</button>':`<button class="act buy${S.fish<f.price?' no':''}" data-a="buy"><img src="${ICO.fish}" alt="">${f.price}</button>`}</div>`;}).join('');}
$('fgrid').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.tcell').dataset.id,f=FOODS.find(x=>x.id===id),a=b.dataset.a;
  if(a==='use'){S.food=id;persist();SFX.nom();renderSnacks();return;}
  if(a==='buy')askBuy('Buy '+f.name+'?',foodPackImg(id),f.price,'fish',()=>{S.foods.push(id);S.food=id;renderSnacks();});});

/* ---------- room ---------- */
let roomSlot=null;
function renderRoom(){const G=roomGeo();const pos={wall:G.wall,window:[G.win[0],G.win[1]],pic:G.pic,lamp:[G.lamp[0],G.lamp[1]-160],plant:[G.plant[0],G.plant[1]-70],sofa:[G.sofa[0],G.sofa[1]-60],rug:G.rug,bed:[G.bed[0],G.bed[1]-10],buddy:G.buddy};
  $('hots').innerHTML=ROOM.map(r=>{const [x,y]=pos[r.slot];return `<button class="hot${roomSlot===r.slot?' on':''}" data-s="${r.slot}" style="position:absolute;left:${x-60}px;top:${y-60}px" aria-label="${r.name}"><span class="plusB">+</span></button>`;}).join('');
  $('roomN').textContent=S.room.own.length+'/'+ROOM_TOTAL;
  if(!roomSlot){$('rttl').innerHTML='Tap a <span style="color:#ffd257">+</span> to decorate';$('ritems').innerHTML='';return;}
  const R=ROOM.find(r=>r.slot===roomSlot);$('rttl').textContent=R.name;
  $('ritems').innerHTML=R.items.map(([id,nm,price])=>{const own=price===0||S.room.own.includes(id),use=S.room.use[roomSlot]===id;
    return `<div class="ritem${use?' cur':''}" data-id="${id}"><div class="pic"><img src="${roomItemImg(roomSlot,id)}" alt="${esc(nm)}"></div>
      ${use?'<button class="act use" data-a="none">✓</button>':own?'<button class="act sel" data-a="use">Use</button>':`<button class="act buy${S.fish<price?' no':''}" data-a="buy"><img src="${ICO.fish}" alt="">${price}</button>`}</div>`;}).join('');}
$('hots').addEventListener('click',e=>{const b=e.target.closest('.hot');if(!b)return;roomSlot=b.dataset.s;SFX.tap();renderRoom();});
$('ritems').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.ritem').dataset.id,a=b.dataset.a,R=ROOM.find(r=>r.slot===roomSlot),it=R.items.find(i=>i[0]===id);
  if(a==='use'){S.room.use[roomSlot]=id;persist();bgRoom=null;SFX.tap();renderRoom();return;}
  if(a==='buy')askBuy('Buy '+it[1]+'?',roomItemImg(roomSlot,id),it[2],'fish',()=>{S.room.own.push(id);S.room.use[roomSlot]=id;bgRoom=null;renderRoom();});});
function drawRoomScene(t){const G=roomGeo(),u=S.room.use;
  const a=u.sofa!=='s0'?[G.sofa[0]-60,G.sofa[1]-30]:[220,G.fy+190],b=u.bed!=='b0'?[G.bed[0],G.bed[1]-8]:[600,G.fy+190];
  cats[0].x=a[0];cats[1].x=b[0];
  drawCat(ctx,catById(S.duet[0]),catPose(0),a[0],a[1],90,t,{side:-1,blink:cats[0].blink>0,bounce:cats[0].bounce});
  drawCat(ctx,catById(S.duet[1]),catPose(1,u.bed!=='b0'?'happy':'idle'),b[0],b[1],90,t,{side:1,blink:cats[1].blink>0,bounce:cats[1].bounce,ph:2});
  if(u.buddy!=='d0')drawRoomItem(ctx,'buddy',u.buddy,G.buddy[0],G.buddy[1]+Math.abs(Math.sin(t*2))*-6,1.3);
  drawFx(1/60);}
function roomTap(x,y){for(let i=0;i<2;i++){if(Math.abs(x-cats[i].x)<90){cats[i].pose='happy';cats[i].pt=1;cats[i].bounce=1;SFX.mew(1+i*.15);}}}

/* ---------- continue + results ---------- */
let contTimer=0;
function rwHtml(f,c,cd){return `<div><img src="${ICO.fish}" alt="">${f}</div><div><img src="${ICO.coin}" alt="">${c}</div><div><img src="${ICO.card}" alt="" style="width:58px">${cd}</div>`;}
function openCont(){const D=DIFFS[game.diff];$('contRw').innerHTML=rwHtml(D.fish,D.coins,'+'+D.card);showScreen('cont');SFX.sad();
  let left=8;$('cdN').textContent=left;const ring=$('cdRing');ring.style.transition='none';ring.style.strokeDashoffset='0';
  requestAnimationFrame(()=>{ring.style.transition='stroke-dashoffset 8s linear';ring.style.strokeDashoffset='289';});
  clearInterval(contTimer);contTimer=setInterval(()=>{left--;$('cdN').textContent=Math.max(0,left);if(left<=0){clearInterval(contTimer);finish(false);}},1000);}
$('bCont').onclick=()=>{clearInterval(contTimer);SFX.tap();continueGame();};
$('bNo').onclick=()=>{clearInterval(contTimer);finish(false);};
function openResult(){const r=game.result;showScreen('res');
  $('resStars').innerHTML=[0,1,2].map(i=>STAR_SVG(i<r.stars)).join('');
  $('resRw').innerHTML=rwHtml(r.fish,r.coins,'+'+(r.card||0));
  const fc=r.newCat||featuredCat();
  $('resCard').innerHTML=r.newCat?`<img src="${catImg(r.newCat.id,'happy',120)}" style="width:70px" alt=""> New cat: ${esc(r.newCat.name)}!`:(r.win&&fc?`<img src="${catImg(fc.id,'idle',120)}" style="width:60px;filter:brightness(.8)" alt=""><div class="cb"><i style="width:${S.cards[fc.id]|0}%"></i></div>${S.cards[fc.id]|0}/100`:'');
  $('resMsg').textContent=r.win?(r.lvUps?'Yummy! Level up!':'Yummy!'):"Let's try again!";
  const nxt=SONGS.findIndex((s,i)=>i>game.idx&&songUnlocked(i));$('bNext').classList.toggle('hide',!(r.win&&nxt>=0));$('bNext').dataset.i=nxt;
  if(r.newCat)setTimeout(()=>SFX.mew(1.3),900);}
$('bNext').onclick=()=>{const i=+$('bNext').dataset.i;stopGame();startGame(i,S.diff);};
$('bReplay').onclick=()=>{const G=game;stopGame();startGame(G?G.idx:S.song,G?G.diff:S.diff);};
$('bMore').onclick=()=>{stopGame();showScreen('songs');};
$('bResHome').onclick=()=>{stopGame();showScreen('home');};
$('pbtn').onclick=()=>pauseGame();
$('bResume').onclick=()=>resumeGame();
$('bRestart').onclick=()=>{$('mPause').classList.add('hide');const G=game;stopGame();startGame(G.idx,G.diff);};
$('bQuit').onclick=()=>{$('mPause').classList.add('hide');stopGame();showScreen('home');};

/* ---------- start ---------- */
addEventListener('resize',()=>{layout();if(mode==='room')renderRoom();});
STYLE=S.style||'cartoon';makeIcons();layout();applyStyle();showScreen('home');requestAnimationFrame(frame);
if(document.fonts)document.fonts.ready.then(()=>{invalidateBg();});
window.__tp={get S(){return S;},SONGS,startGame,get game(){return game;},finish,continueGame,showScreen,get mode(){return mode;},cats,fail,songT,update};
}
</script>
</body>
</html>
