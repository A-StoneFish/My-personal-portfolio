'use strict';

const projects = [
  {
    id: 'game', title: '广金风云录', category: '互动叙事游戏',
    summary: '在广金读四年大学，这回可以存档。',
    cover: '<img src="assets/gduf.webp" alt="女生背着书包，站在广东金融学院校门前">',
    text: [
      '大四那年，公告栏上并排贴着两张海报。一张写着「考研冲刺班」，另一张写着「名企校招」。',
      '我把选项藏在了海报里。你会先点哪张？'
    ],
    url: 'https://game.stonefish.work/', action: '在线试玩'
  },
  {
    id: 'lost', title: '校园失物招领', category: 'AI 管理工作台',
    summary: '捡到一副白耳机，怎么知道是谁的？',
    cover: '<img src="assets/workspace.webp" alt="校园失物招领工作台首页，展示待办事项、AI 匹配、候选失主与数据趋势">',
    text: [
      '「我的也是白的！」光看照片，谁的耳机都像。',
      '我把「捡到了」和「弄丢了」放在同一屏。让 AI 先挑出几条线索，值班的同学再对一对时间和地点。'
    ],
    url: 'https://lost.stonefish.work/', action: '体验工作台'
  },
  {
    id: 'english', title: '期末英语复习清单', category: '英语复习工具',
    summary: '按五种期末题型整理的英语复习资料。',
    cover: '<img src="assets/english.webp?v=2" alt="期末英语复习清单首页，五张彩色手帐卡片对应五种题型">',
    text: [
      '我把这学期的英语复习资料按听力、专业术语、阅读、翻译和作文分成了五部分。',
      '听力题答错了，点题号就能定位到原文。练习翻译时，可以筛出重点段落，遮住译文自己翻一遍。'
    ],
    url: 'https://english.stonefish.work/', action: '打开复习清单'
  },
  {
    id: 'vr', title: '揭阳古城 VR 漫游', category: '720 云 · 全景摄影',
    summary: '从进贤门出发，拐进揭阳的老街小巷。',
    cover: '<img src="assets/vr/jinxianmen.webp" alt="揭阳古城进贤门正面，石板路穿过绿篱，通向红柱绿瓦的三层城楼">',
    text: [
      '站在进贤门前转个身，刚好有人沿着斑马线，朝你走来。',
      '逛完揭阳学宫，去打铜街走走吧。看过《给阿嬷的情书》的人，也许能在街上认出电影里的那一幕。'
    ],
    url: 'https://www.720yun.com/vr/e6bjepuwkn6', action: '在 720 云漫游古城'
  }
];

const albums = [
  {
    title: '声声不息',
    text: '校司仪队招新。我把舞台搬上了麦克风，邀请你来试试音。',
    prints: [
      ['voice','招新主视觉','蓝色舞台的聚光灯下，表演者站在麦克风上'],
      ['voice-01','招新邀请','绿色背景上，麦克风引出一条白线'],
      ['voice-02','舞台与职责','以白色曲线串联司仪队的舞台介绍和招新信息'],
      ['voice-03','我们是谁','用手账、贴纸和合照介绍司仪队'],
      ['voice-04','舞台回顾','以九张活动照片拼贴出过往舞台']
    ]
  },
  {
    title: '大自然装进文字',
    text: '把汉字当作取景框。月亮落进「月」里，晚霞藏进「夕」的一点。',
    prints: [
      ['moon','月','一轮明月悬在白色的「月」字中间'],
      ['wind','风','「风」字里的树荫和草地'],
      ['dusk','夕','橙粉色晚霞填进了「夕」的一点'],
      ['summer','夏','从「夏」字的笔画间望向校园楼宇']
    ]
  }
];

// Page numbers describe the sequence in this selection, not the original deck.
const decks = [
  { id:'chaoshan', title:'潮汕民居', topic:'建筑科普', count:6 },
  { id:'jinling', title:'金陵十二钗', topic:'名著人物', count:8 },
  { id:'gduf', title:'广东金融学院寒宣', topic:'招生宣讲', count:10 },
  { id:'election', title:'班委竞选', topic:'竞选演讲', count:5 },
  { id:'border-town', title:'《边城》与《我的阿勒泰》', topic:'对比阅读', count:6 },
  { id:'pantheon', title:'万神殿', topic:'建筑艺术', count:3 }
].filter(deck => deck.count > 0);

const $ = selector => document.querySelector(selector);
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const preview = id => `assets/posters/${id}-sm.webp`;
const cover = p => `<span class="cover ${p.id}">${p.cover}</span>`;
const number = i => String(i).padStart(2,'0');
const slidePath = (deck,i=0) => `assets/slides/${deck.id}/${number(i+1)}`;
const slideCover = deck => `<img src="${slidePath(deck)}-sm.webp" alt="">`;

const motion = matchMedia('(prefers-reduced-motion:reduce)');
// All three copies of the logo control one soundtrack, including inside modal dialogs.
const sound = (() => {
  const controls = document.querySelectorAll('.sound-fish');
  const track = new Audio('assets/audio/tree-shadows.mp3');
  track.loop = true;
  const clips = new Map();
  for (const id of ['folder','card','click','hover','series','shutter','book','turn','back','close']) {
    clips.set(id,new Audio('assets/audio/'+id+'.mp3'));
  }
  const hover = clips.get('hover');
  hover.preservesPitch = false;
  const pitches = [0.7937, 0.8909, 1, 1.1892, 1.3348];
  const preference = 'stonefish.muted';
  let muted = false, playing = false;
  try { muted = localStorage.getItem(preference)==='yes'; } catch {}
  function reflect(on) {
    playing = on;
    for (const btn of controls) {
      btn.setAttribute('aria-pressed',String(on));
      btn.dataset.hint = on ? '点击静音' : '点击播放';
    }
  }
  function start() {
    if (muted || document.hidden || !track.paused) return;
    track.play().catch(()=>{ if(track.paused) reflect(false); });
  }
  function pause() {
    track.pause();
    for (const clip of clips.values()) clip.pause();
    reflect(false);
  }
  track.addEventListener('playing',()=>reflect(!track.paused && !muted && !document.hidden));
  for (const event of ['pause','waiting','error']) track.addEventListener(event,()=>reflect(false));
  for (const btn of controls) btn.addEventListener('click',()=>{
    muted = playing;
    try { localStorage.setItem(preference,muted?'yes':'no'); } catch {}
    if (muted) pause();
    else start();
  });
  // If autoplay is blocked, retry on a gesture without consuming the first click on the fish.
  for (const event of ['pointerdown','keydown','click']) {
    document.addEventListener(event,e=>{
      if (!e.target.closest('.sound-fish') && !e.ctrlKey && !e.metaKey && !e.altKey) start();
    },true);
  }
  document.addEventListener('visibilitychange',()=>document.hidden?pause():start());
  window.addEventListener('pagehide',pause);
  window.addEventListener('pageshow',start);
  reflect(false);
  start();

  let last = -Infinity, lastHover = -Infinity;
  function cue(id,index=2) {
    if (muted || document.hidden || track.paused) return;
    const now = performance.now();
    // A hover must never swallow the click immediately after it.
    if (id==='hover') {
      if (now-lastHover<135 || now-last<100) return;
      lastHover = now;
      hover.playbackRate = pitches[index%pitches.length];
    } else {
      if (now-last < (id==='card'?150:55)) return;
      last = now;
    }
    const clip = clips.get(id);
    clip.currentTime = 0;
    clip.play().catch(()=>{});
  }
  return {cue};
})();
const collection = $('#collection'), viewer = $('#viewer'), project = $('#project');
const pageByBook = decks.map(() => 0);
const volumes = $('.volumes'), folio = $('.folio'), spread = $('.spread'), paper = $('.book-print');
let openedBook = -1;
volumes.innerHTML = decks.map((deck,i) => `
  <button class="volume" data-deck="${i}" aria-label="${deck.title}，${deck.topic}，${deck.count} 张选页"
          style="--lean:${[-3,1.8,-1,2.3,-1.6,1.4][i%6]}deg">
    <span class="binding">
      <span class="lid" aria-hidden="true">${slideCover(deck)}</span>
      <span class="volume-no">${number(i+1)}</span>
      <strong>${deck.title}</strong>
    </span>
  </button>`).join('');

// Keep the printed sheet in place while its right or left half turns on the fold.
function renderBook(index,page=pageByBook[index],animate=true) {
  const deck = decks[index];
  if (!deck || page<0 || page>=deck.count) return;
  const changing = index !== openedBook;
  const oldPage = pageByBook[index];
  if (!changing && oldPage === page) return;
  if (animate && openedBook>=0) sound.cue(changing?'book':page<oldPage?'back':'turn');
  const oldImage = paper.querySelector('.full-page');
  openedBook = index;
  pageByBook[index] = page;
  if (changing) {
    for (const item of volumes.children) item.setAttribute('aria-pressed',String(+item.dataset.deck===index));
    $('.folio-title').textContent = deck.title;
  }
  $('.page-count').innerHTML = `${number(page+1)} <span>/ ${number(deck.count)}</span>`;
  $('.book-prev').disabled = page===0;
  $('.book-next').disabled = page===deck.count-1;
  spread.setAttribute('aria-label',`放大查看${deck.title}，第 ${page+1} 张选页`);

  const source = slidePath(deck,page);
  const full = new Image();
  full.className = 'full-page';
  full.alt = '';
  full.draggable = false;
  full.src = source+'-sm.webp';
  const hi = new Image();
  hi.src = source+'.webp';
  const curled = animate && oldImage && !motion.matches;
  paper.replaceChildren(full);
  let back;
  if (curled) {
    const turn = document.createElement('span');
    turn.className = 'turn ' + (changing?'unfold':page<oldPage?'backward':'forward');
    turn.setAttribute('aria-hidden','true');
    turn.innerHTML = '<span class="still-half"></span><span class="leaf"><span class="recto"></span><span class="verso"></span></span>';
    const front=turn.querySelector('.recto');
    if (changing) {
      front.innerHTML = `<span>${slideCover(deck)}<b>${deck.title}</b></span>`;
    } else {
      turn.firstElementChild.append(oldImage.cloneNode());
      front.append(oldImage);
    }
    back = full.cloneNode();
    turn.querySelector('.verso').append(back);
    paper.append(turn);
    turn.addEventListener('animationend',e=>{if(e.target.classList.contains('leaf'))turn.remove();});
  }
  hi.decode().then(()=>{
    if (!full.isConnected) return;
    full.src = hi.src;
    if (back) back.src = hi.src;
  }).catch(()=>{});
}

function flip(delta) {
  const page = pageByBook[openedBook]+delta;
  if (page<0 || page>=decks[openedBook].count) return false;
  renderBook(openedBook,page);
  return true;
}
// Some touch browsers suppress the click immediately following a swipe.
// Handle a stationary tap on release and ignore only its subsequent synthetic click.
function bookPress(button,action) {
  let tap, lastTouch = -Infinity;
  button.addEventListener('pointerdown',e=>{
    if (e.pointerType==='touch' && e.isPrimary) tap={id:e.pointerId,x:e.clientX,y:e.clientY};
  });
  button.addEventListener('pointercancel',()=>tap=null);
  button.addEventListener('pointerup',e=>{
    if(e.pointerType!=='touch' || tap?.id!==e.pointerId) return;
    const moved=Math.hypot(e.clientX-tap.x,e.clientY-tap.y);
    tap=null;
    lastTouch=performance.now();
    if(moved<10 && !button.disabled) action(e);
  });
  button.addEventListener('click',e=>{
    if (e.detail && performance.now()-lastTouch<450) return;
    action(e);
  });
}
let bookHover;
for (const item of volumes.children) {
  const open = () => renderBook(+item.dataset.deck);
  item.addEventListener('pointerenter',e=>{
    clearTimeout(bookHover);
    if (e.pointerType==='mouse') {
      // A diagonal move from a spine to its open pages can cross several other spines.
      bookHover=setTimeout(()=>{ if(collection.open && !viewer.open && item.matches(':hover')) open(); },95);
    }
  });
  item.addEventListener('pointerleave',()=>clearTimeout(bookHover));
  item.addEventListener('focus',()=>{ if(item.matches(':focus-visible')) open(); });
  bookPress(item,()=>{
    open();
    const box = spread.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      spread.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'});
    }
  });
}
bookPress($('.book-prev'),()=>flip(-1));
bookPress($('.book-next'),()=>flip(1));
$('.decks').addEventListener('keydown',e=>{
  if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
    e.preventDefault();
    flip(e.key==='ArrowRight'?1:-1);
  }
});

// Consume one trackpad gesture per leaf and release the document at the ends.
let lastPageScroll = -Infinity;
window.addEventListener('scroll',()=>lastPageScroll=performance.now(),{passive:true});
function wheelReader(element,advance) {
  let sum=0, last=0, lastTurn=-Infinity;
  element.addEventListener('wheel',e=>{
    if (e.ctrlKey || e.metaKey || (!e.deltaY && !e.deltaX)) return;
    const now=performance.now();
    if (element!==screenBox && now-lastPageScroll<140) return;
    const volume = e.target.closest('.volume');
    if (volume) renderBook(+volume.dataset.deck);
    const step=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    if (now-last>140 || Math.sign(step)!==Math.sign(sum)) sum=0;
    last=now;
    if (now-lastTurn<320) {e.preventDefault();return;}
    sum+=step*(e.deltaMode===1?19:e.deltaMode===2?300:1);
    if (Math.abs(sum)<30) {e.preventDefault();return;}
    if (advance(Math.sign(sum))) {
      e.preventDefault();
      lastTurn=now;
    }
    sum=0;
  },{passive:false});
}
wheelReader(volumes,flip);
wheelReader(spread,flip);

let bookDrag, justSwiped=false;
spread.addEventListener('pointerdown',e=>{
  if(!e.isPrimary || e.button!==0) return;
  justSwiped=false;
  spread.setPointerCapture(e.pointerId);
  bookDrag={x:e.clientX,y:e.clientY,id:e.pointerId};
});
spread.addEventListener('pointerup',e=>{
  if(bookDrag?.id!==e.pointerId) return;
  const x=e.clientX-bookDrag.x,y=e.clientY-bookDrag.y;
  if(Math.abs(x)>28 && Math.abs(x)>Math.abs(y)) {
    flip(x<0?1:-1);
    justSwiped=true;
  }
  bookDrag=null;
});
spread.addEventListener('pointercancel',()=>bookDrag=null);
bookPress(spread,e=>{
  if (e.detail && justSwiped) return;
  const item=decks[openedBook];
  const prints=Array.from({length:item.count},(_,i)=>
    [slidePath(item,i),`选页 ${i+1}`,`${item.title}，第 ${i+1} 张选页`]);
  showAlbum({title:item.title,slides:true,book:openedBook,prints},pageByBook[openedBook]);
});
const categories = [
  {id:'posters', title:'海报设计', count:albums.reduce((sum,a) => sum + a.prints.length,0), unit:'张',
    front:`<span class="cover invitation"><img src="${preview('voice-01')}" alt=""></span>`,
    last:`<span class="cover"><img src="${preview('voice-04')}" alt=""></span>`,
    back:`<span class="cover main-poster"><img src="${preview('voice')}" alt=""></span>`},
  {id:'projects', title:'互动项目', count:projects.length, unit:'个',
    front:cover(projects[0]), back:cover(projects[1]), last:cover(projects[2])},
];
if (decks.length) {
  const samples = (a,b) => `<span class="cover slide-cover">${slideCover(a)}${b?slideCover(b):''}</span>`;
  categories.push({id:'slides', title:'PPT 作品', count:decks.length, unit:'份',
    front:samples(decks[0],decks[1]),last:samples(decks[5]||decks[0],decks[4]),
    back:samples(decks[2] || decks[0],decks[3] || decks[1])});
}
const desk = $('#desk');
const folder = $('.folder');
const sheets = $('#sheets');
sheets.innerHTML = categories.map(({id,title,count,unit,front,back,last},i) => `
  <a href="#${id}" class="print" aria-haspopup="dialog" style="--idx:${i}" aria-label="${title}，${count} ${unit}">
    <span class="float-pile">
      <span class="sheet last" aria-hidden="true">${last}</span>
      <span class="sheet under" aria-hidden="true">${back}</span>
    <span class="sheet top" aria-hidden="true">
      ${front}
      <strong>${title}<small>${number(count)} ${unit}</small></strong>
    </span>
    </span>
  </a>`).join('');

const narrow = matchMedia('(max-width:760px)');
let pinned = false;
function setOpen(open) {
  if (open!==desk.classList.contains('open')) sound.cue(open?'folder':'close');
  if (!open) pinned = false;
  desk.classList.toggle('open',open);
  sheets.inert = !open;
  folder.setAttribute('aria-expanded', String(open));
  folder.setAttribute('aria-label', pinned ? '收起作品文件夹' : open ? '保持文件夹展开' : '展开作品文件夹');
}
setOpen(false);
let closeTimer;
let mouseSuppressed = false;
desk.addEventListener('pointerenter', e => {
  clearTimeout(closeTimer);
  if (e.pointerType === 'mouse' && !narrow.matches && !mouseSuppressed) setOpen(true);
});
desk.addEventListener('pointerleave', e => {
  if(e.pointerType !== 'mouse' || narrow.matches) return;
  mouseSuppressed = false;
  closeTimer = setTimeout(() => {
    if (!pinned && !desk.querySelector(':focus-visible') && !$('dialog[open]')) setOpen(false);
  },160);
});
desk.addEventListener('click', e => {
  const item=e.target.closest('.print');
  if(item) {
    if(e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openCollection(item.hash.slice(1));
    return;
  }
  const open = !pinned;
  if (open && desk.classList.contains('open')) sound.cue('click');
  pinned = open;
  mouseSuppressed = !open;
  setOpen(open);
  if (open && e.detail === 0) sheets.firstElementChild.focus({preventScroll:true});
});
desk.addEventListener('focusout', () => {
  requestAnimationFrame(() => {
    if (!pinned && !desk.contains(document.activeElement) && !desk.matches(':hover') && !$('dialog[open]')) setOpen(false);
  });
});
document.addEventListener('pointerdown', e => {
  if (e.target.closest('.sound-fish')) return;
  if (!desk.contains(e.target) && !$('dialog[open]')) {
    mouseSuppressed = false;
    setOpen(false);
  }
  if (!e.target.closest('.brand')) $('.brand').setAttribute('aria-expanded','false');
});
$('.brand').addEventListener('click',e=>{
  sound.cue('click');
  const button=e.currentTarget;
  button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));
});

// The hit areas stay still. Paper, photos and the flower follow on different delays.
const eyes = $('.eyes'), sticker = $('.sticker');
const hand = $('.choose span');
const scripts = {posters:'Posters!',projects:'Play!',slides:'Slides!'};
for (const link of sheets.children) {
  const name = () => {
    if (!desk.classList.contains('open')) return;
    hand.textContent = scripts[link.hash.slice(1)];
    if (!motion.matches) hand.animate([{transform:'translateY(5px) rotate(-7deg)',opacity:.25},{transform:'none',opacity:1}],{duration:260});
  };
  link.addEventListener('pointerenter',e=>{
    if (e.pointerType==='mouse' && desk.classList.contains('open')) sound.cue('card');
    name();
  });
  link.addEventListener('focus',name);
  const leave = ()=>{ hand.textContent='Pick one!'; };
  link.addEventListener('pointerleave',leave);
  link.addEventListener('blur',leave);
}
let frame=0;
function follow(x,y) {
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
    const area=desk.getBoundingClientRect(), face=sticker.getBoundingClientRect();
    const limit=v=>Math.max(-1,Math.min(v,1));
    const dx=x-face.x-face.width/2, dy=y-face.y-face.height/2;
    const scale=7/Math.max(90,Math.hypot(dx,dy));
    eyes.style.transform=`translate(${dx*scale}px,${dy*scale}px)`;
    desk.style.setProperty('--px',limit((x-area.x)/area.width-0.5));
    desk.style.setProperty('--py',limit((y-area.y)/area.height-.4));
  });
}
$('#home').addEventListener('pointermove', e=>{
  if(e.pointerType==='mouse' && !motion.matches) follow(e.clientX,e.clientY);
});
$('#home').addEventListener('pointerleave',()=>{
  cancelAnimationFrame(frame);
  eyes.style.transform='none';
  desk.style.removeProperty('--px');
  desk.style.removeProperty('--py');
});
// Four rectilinear views meet at 90°. Keep the original still until every face is ready.
async function showPanorama(host) {
  if (!CSS.supports('transform-style','preserve-3d') || !window.ResizeObserver) return;
  const faces = Array.from({length:4},(_,i)=>{
    const face = new Image();
    face.alt = '';
    face.src = `assets/vr/side-${i}.webp`;
    face.style.transform = `translate(-50%,-50%) rotateY(${-90*i}deg) translateZ(calc(-1 * var(--depth)))`;
    return face;
  });
  try { await Promise.all(faces.map(face=>face.decode())); } catch { return; }
  if (!collection.open || !host.isConnected || current!=='projects') return;
  host.insertAdjacentHTML('beforeend',`
    <span class="panorama" tabindex="0" role="group" aria-label="进贤门全景，拖动或用方向键环顾，按 Home 键回到正面">
      <span class="scene"></span>
    </span>
    <span class="pan-tip" aria-hidden="true">${icon('turn')}拖动环顾进贤门</span>
    <button class="pan-reset" type="button" aria-label="回到进贤门正面" hidden>${icon('reset')}回正</button>`);
  const view = host.querySelector('.panorama'), scene = view.firstElementChild;
  const reset = host.querySelector('.pan-reset'), tip = host.querySelector('.pan-tip');
  let yaw = 0, pitch = 8.6, start;
  scene.append(...faces);
  function orient(x=0,y=8.6) {
    yaw = x % 360;
    pitch = Math.max(-15, Math.min(16,y));
    scene.style.transform = `translateZ(var(--depth)) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
    reset.hidden = Math.abs(yaw)<.2 && Math.abs(pitch-8.6)<.2;
    tip.hidden = !reset.hidden;
  }
  function resize() { view.style.setProperty('--depth',view.clientWidth+'px'); }
  resize();
  orient();
  const size = new ResizeObserver(resize);
  size.observe(view);
  stopPano = () => size.disconnect();
  view.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return;
    view.setPointerCapture(e.pointerId);
    start = {x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
  });
  view.addEventListener('pointermove',e=>{
    if(start?.id !== e.pointerId) return;
    orient(start.yaw+(start.x-e.clientX)*90/view.clientWidth,
           start.pitch+(e.clientY-start.y)*55/view.clientWidth);
  });
  view.addEventListener('lostpointercapture',()=>start=null);
  view.addEventListener('keydown',e=>{
    const delta = {ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[e.key];
    if (e.key === 'Home') orient();
    else if (delta) orient(yaw+delta[0],pitch+delta[1]);
    else return;
    e.preventDefault();
  });
  function recenter() {
    sound.cue('click');
    orient();
    view.focus({preventScroll:true});
  }
  // A tap immediately after a swipe can end without a synthetic click on touch screens.
  reset.addEventListener('pointerup',e=>{
    if (e.isPrimary && e.pointerType === 'touch') recenter();
  });
  reset.addEventListener('click',recenter);
}
let current='', chosenProject=0, chosenSeries=0, stopPano, leaving=false;
const projectTabs=$('.projects');
projectTabs.innerHTML=projects.map((p,i)=>`
  <button class="project-card" data-project="${i}" style="--lean:${[-4,2,-2,3][i]}deg">
    <span class="small-print">${cover(p)}</span><span>${p.title}</span>
  </button>`).join('');
function showProject(i) {
  const p=projects[i];
  chosenProject=i;
  stopPano?.();
  for(const tab of projectTabs.children) tab.setAttribute('aria-pressed',String(+tab.dataset.project===i));
  project.innerHTML=`
    <div class="project-print">${cover(p)}</div>
    <div class="project-text">
      <div class="tag"><i>No. ${number(i+1)}</i>${p.category}</div>
      <h3>${p.title}</h3>
      ${p.text.map(s=>`<p>${s}</p>`).join('')}
      <a class="pill" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.action} ${icon('out')}</a>
    </div>`;
  if(p.id==='vr') showPanorama($('#project .vr'));
}
const series=$('.series'), pictures=$('.pictures');
series.innerHTML=albums.map((set,i)=>`<button data-series="${i}">${set.title}<small>${number(set.prints.length)}</small></button>`).join('');
// Only deliberate movement counts. Cards can also slide under a still pointer on entry.
function posterFeedback(button,index) {
  let inside=false;
  button.addEventListener('pointermove',e=>{
    if (inside || e.pointerType!=='mouse' || e.buttons || viewer.open || leaving) return;
    inside=true;
    sound.cue('hover',index);
  });
  button.addEventListener('pointerleave',()=>inside=false);
  button.addEventListener('focus',()=>{
    if (button.matches(':focus-visible')) sound.cue('hover',index);
  });
}
Array.from(series.children).forEach((btn,i)=>posterFeedback(btn,i*2));
function showSeries(i) {
  if (i!==chosenSeries) sound.cue('series');
  chosenSeries=i;
  for (const tab of series.children) tab.setAttribute('aria-pressed',String(+tab.dataset.series===i));
  const set=albums[i], n=set.prints.length;
  pictures.style.setProperty('--count',n);
  pictures.innerHTML=set.prints.map(([id,title,alt],k)=>{
    const offset=k-(n-1)/2;
    return `<button class="poster" data-art="${k}" aria-haspopup="dialog" style="--lean:${offset*4}deg;--drop:${Math.abs(offset)*4}%;--k:${k}">
      <span class="poster-paper">
        <img src="${preview(id)}" alt="${alt}" draggable="false">
        <span><small>${number(k+1)}</small>${title}</span>
      </span></button>`;
  }).join('');
  Array.from(pictures.children).forEach(posterFeedback);
  $('.album-note').textContent=set.text;
}
collection.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn) return;
  const {project,series,art}=btn.dataset;
  if (project!==undefined && +project!==chosenProject) { sound.cue('click'); showProject(+project); }
  if (series!==undefined && +series!==chosenSeries) showSeries(+series);
  if (art!==undefined) showAlbum(albums[chosenSeries],+art);
});
const targets={projects:'.project-print, .project-text, .project-card',slides:'.volume, .folio',posters:'.poster'};
function fly(inward) {
  if(motion.matches) return;
  const target=$('.print[href="#'+current+'"]').getBoundingClientRect();
  const cards=collection.querySelectorAll(targets[current]);
  cards.forEach((card,i)=>{
    card.getAnimations().filter(a=>a.id==='flight').forEach(a=>a.cancel());
    const rect=card.getBoundingClientRect();
    const x=target.x+target.width/2-rect.x-rect.width/2;
    const y=target.y+target.height/2-rect.y-rect.height/2;
    const start={transform:`translate(${x}px,${y}px) rotate(${(i%2?8:-7)}deg) scale(.28)`,opacity:0};
    const end={transform:'none',opacity:1};
    card.animate(inward?[start,end]:[end,start],{
      id:'flight',fill:inward?'backwards':'forwards',delay:i*(inward?34:9),duration:inward?520:260,
      easing:inward?'cubic-bezier(.18,.82,.21,1.11)':'cubic-bezier(.44,0,.75,.35)'
    });
  });
}
function openCollection(id,remember=true) {
  const category=categories.find(c=>c.id===id);
  if(!category || leaving) return;
  if (remember) sound.cue('click');
  current=id;
  clearTimeout(closeTimer);
  pinned=true;
  setOpen(true);
  for (const section of collection.querySelectorAll('.work')) section.hidden=section.id!==id;
  $('#collection-title').innerHTML=`${category.title}<span>${{projects:'Projects',posters:'Posters',slides:'Slides'}[id]}</span>`;
  if (!collection.open) collection.showModal();
  collection.scrollTop=0;
  if(id==='projects')showProject(chosenProject);
  if(id==='posters')showSeries(chosenSeries);
  if(id==='slides' && openedBook<0)renderBook(0,0,false);
  if(remember) history.pushState({folder:id},'','#'+id);
  fly(true);
}
async function returnHome() {
  if(!collection.open || leaving) return;
  sound.cue('close');
  leaving=true;
  if (!motion.matches){
    fly(false);
    await collection.animate([{opacity:1},{opacity:1,offset:.36},{opacity:0}],{duration:340}).finished.catch(()=>{});
  }
  stopPano?.();
  project.replaceChildren();
  collection.close();
  for(const a of collection.getAnimations({subtree:true})) if (a.id==='flight') a.cancel();
  current='';
  leaving=false;
  hand.textContent='Pick one!';
  pinned=true;
  setOpen(true);
  if (location.hash) syncHistory();
}
function requestHome(){
  if(leaving) return;
  if(history.state?.folder) history.back();
  else {
    history.replaceState(null,'',location.href.split('#')[0]);
    returnHome();
  }
}
$('.return').addEventListener('click',requestHome);
collection.addEventListener('cancel',e=>{e.preventDefault();requestHome();});
$('#viewer .exit').addEventListener('click',()=>viewer.close());
function syncHistory(){
  const id=location.hash.slice(1);
  if(viewer.open && !history.state?.lightbox) viewer.close();
  if(leaving) return;
  if(categories.some(c=>c.id===id)) {
    if(current!==id)openCollection(id,false);
    const box=history.state?.lightbox;
    if(box && !viewer.open)showAlbum(box.collection,box.page,false);
  } else if (collection.open) returnHome();
}
window.addEventListener('popstate',syncHistory);
const screenBox = $('.screen'), artImage = $('#art'), zoom = $('.zoom');
let album, active, scale = 1, offsetX = 0, offsetY = 0, drag;
wheelReader(screenBox,delta=>{
  if(!album?.slides || scale!==1 || active+delta<0 || active+delta>=album.prints.length) return false;
  setFrame(active+delta);
  return true;
});
viewer.addEventListener('close',()=>{
  sound.cue('click');
  if(album?.slides) renderBook(album.book,active,false);
  if (history.state?.lightbox && !viewer.open) history.back();
});
function showAlbum(collection,i,remember=true) {
  if(remember) history.pushState({lightbox:{collection,page:i}},'',location.href);
  album = collection;
  viewer.classList.toggle('slides', !!album.slides);
  viewer.classList.toggle('single', album.prints.length === 1);
  $('.thumbs').innerHTML = album.prints.map(([file,title],k)=>
    `<button data-frame="${k}" aria-label="查看${title}"><img src="${album.slides?file+'-sm.webp':preview(file)}" alt=""></button>`).join('');
  viewer.showModal();
  setFrame(i,true);
}
function setFrame(i,opening=false) {
  const total = album.prints.length;
  if (opening) sound.cue(album.slides?'click':'shutter');
  else if (i!==active) sound.cue(album.slides?(i<active?'back':'turn'):'card');
  active = (i+total)%total;
  const [id,title,alt] = album.prints[active];
  $('#art-count').textContent = total === 1 ? '单页设计' : `${album.slides?'选页  ':''}${number(active+1)} / ${number(total)}`;
  $('#art-title').textContent = album.slides ? album.title : `${album.title} · ${title}`;
  artImage.alt = alt;
  artImage.src = album.slides ? id+'-sm.webp' : preview(id);
  setZoom(false);
  // Let the thumbnail stay visible until the large file has decoded.
  const high = new Image();
  high.src = album.slides ? id+'.webp' : `assets/posters/${id}.webp`;
  high.decode().then(() => {
    if (album.prints[active][0] === id) {
      artImage.src = high.src;
      if (scale > 1) applyTransform();
    }
  }).catch(() => {});
  for(const thumb of $('.thumbs').children) {
    if(+thumb.dataset.frame === active) thumb.setAttribute('aria-current','true');
    else thumb.removeAttribute('aria-current');
  }
  if (album.slides) {
    const strip = $('.thumbs'), current = strip.children[active];
    strip.scrollLeft += current.getBoundingClientRect().left - strip.getBoundingClientRect().left
      + (current.offsetWidth - strip.clientWidth)/2;
  }
}
function applyTransform() {
  const limit = (v,max) => Math.max(-max,Math.min(v,max));
  offsetX = limit(offsetX,Math.max(0,(artImage.offsetWidth*scale-screenBox.clientWidth)/2));
  offsetY = limit(offsetY,Math.max(0,(artImage.offsetHeight*scale-screenBox.clientHeight)/2));
  artImage.style.transform = `translate(${offsetX}px,${offsetY}px) scale(${scale})`;
}
function setZoom(on,x=0,y=0) {
  if (on && scale===1) sound.cue(album.slides?'click':'shutter');
  scale = on ? 2.4 : 1;
  offsetX = x*(1-scale);
  offsetY = y*(1-scale);
  screenBox.classList.toggle('enlarged',on);
  zoom.setAttribute('aria-label',(on?'还原':'放大')+(album.slides?'幻灯片':'海报'));
  zoom.innerHTML = icon(on?'shrink':'zoom');
  applyTransform();
}
zoom.addEventListener('click',()=>setZoom(scale===1));
$('.prev').addEventListener('click',()=>setFrame(active-1));
$('.next').addEventListener('click',()=>setFrame(active+1));
$('.thumbs').addEventListener('click',e=>{
  const thumb = e.target.closest('button');
  if (thumb) setFrame(+thumb.dataset.frame);
});
screenBox.addEventListener('pointerdown', e => {
  if(!e.isPrimary || e.button !== 0) return;
  screenBox.setPointerCapture(e.pointerId);
  drag = {x:e.clientX,y:e.clientY,ox:offsetX,oy:offsetY,art:e.target===artImage};
});
screenBox.addEventListener('pointermove', e => {
  if(!drag || !e.isPrimary || scale===1) return;
  offsetX = drag.ox + e.clientX-drag.x;
  offsetY = drag.oy + e.clientY-drag.y;
  applyTransform();
});
screenBox.addEventListener('pointercancel',()=>drag=null);
screenBox.addEventListener('pointerup', e => {
  if(!drag || !e.isPrimary) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)<8) {
    const rect=screenBox.getBoundingClientRect();
    if(drag.art || scale>1) setZoom(scale===1,e.clientX-rect.x-rect.width/2,e.clientY-rect.y-rect.height/2);
    else viewer.close();
  } else if(scale===1 && Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) {
    setFrame(active+(dx<0?1:-1));
  }
  drag=null;
});
window.addEventListener('resize',()=>{ if(viewer.open) setZoom(false); });
document.addEventListener('keydown', e => {
  if(viewer.open) {
    if(e.key==='ArrowLeft') setFrame(active-1);
    if(e.key==='ArrowRight') setFrame(active+1);
    if(e.key==='+' || e.key==='=') setZoom(true);
    if(e.key==='-') setZoom(false);
  } else if(collection.open){
    if(e.target.closest('.panorama,.decks') || e.altKey || e.metaKey || e.ctrlKey) return;
    const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
    if(!d) return;
    e.preventDefault();
    if(current==='projects') showProject((chosenProject+d+projects.length)%projects.length);
    if(current==='posters') showSeries((chosenSeries+d+albums.length)%albums.length);
    if(current==='slides') flip(d);
  } else if(e.key==='Escape') {
    $('.brand').setAttribute('aria-expanded','false');
    if(desk.contains(document.activeElement)) folder.focus({preventScroll:true});
    setOpen(false);
  }
});
syncHistory();
