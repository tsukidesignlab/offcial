(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const asset=n=>window.FOCITO_ASSETS?.[n+'.webp']||'assets/'+n+'.webp';
function read(k,f){try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
$$('[data-motion-parallax]').forEach(n=>{if(reduced)return;n.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const box=n.getBoundingClientRect();n.style.setProperty('--mx',((e.clientX-box.left-box.width/2)*.03).toFixed(1)+'px');n.style.setProperty('--my',((e.clientY-box.top-box.height/2)*.03).toFixed(1)+'px')});n.addEventListener('pointerleave',()=>{n.style.setProperty('--mx','0px');n.style.setProperty('--my','0px')})});
$$('[data-jump="daily"]').forEach(a=>a.addEventListener('click',e=>{const t=$('#daily-discovery');if(t){e.preventDefault();t.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})}}));
// Daily scratch discovery: no registration, no personal information.
const canvas=$('[data-scratch-canvas]');
if(canvas){
 const parent=canvas.closest('.scratch-shell'),content=$('[data-scratch-content]'),label=$('[data-scratch-message]'),placeholder=$('[data-scratch-placeholder]'),revealButton=$('[data-scratch-reveal]'),done=$('[data-scratch-done]'),status=$('[data-scratch-status]');
 const today=new Date(),dateKey=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
 $('[data-motion-date]').textContent=(today.getMonth()+1)+' / '+today.getDate();
 const tasks=[
 ['三色小偵探','和孩子一起找出三樣顏色不同的安全物品，互相說說最喜歡哪一種。'],
 ['窗邊的發現','找一個安全位置，看看窗外的雲、樹或天氣。輪流分享一個發現。'],
 ['我的森林故事','選一本喜歡的書，共讀一頁，再想像森林朋友接下來會去哪裡。'],
 ['形狀尋寶','在家中找一個圓形和一個方形物品，邀請孩子自己出下一道題。'],
 ['今天你當老師','讓孩子教你一個熟悉的遊戲或動作，大人當認真又好奇的學生。'],
 ['小小藝術家','準備紙和粗色筆，輪流畫一條線，看看最後變成什麼有趣的圖案。'],
 ['彼此的好事','輪流分享今天最喜歡的一件事，不急著給建議，先好好聽完。'],
 ['觸感小旅行','一起摸摸安全布料、紙張或大型玩具，聊聊感覺有什麼不同。'],
 ['慢慢找朋友','在安全的室內找兩件看起來相似的物品，說說它們哪裡相像。']
 ];
 const index=((Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000)%tasks.length)+tasks.length)%tasks.length;
 $('[data-scratch-title]').textContent=tasks[index][0];$('[data-scratch-description]').textContent=tasks[index][1];
 content.hidden=false;content.setAttribute('aria-hidden','true');placeholder.hidden=true;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});let revealed=false,drawing=false,last=null,moves=0;
 let completion=read('focito-motion-daily-v1','')===dateKey;
 function showReveal(){if(revealed)return;revealed=true;drawing=false;label.hidden=true;canvas.hidden=true;content.removeAttribute('aria-hidden');revealButton.hidden=true;done.disabled=completion;done.textContent=completion?'今天已完成 ✓':'完成今天的任務 ✓';status.textContent=completion?'今天的小任務完成了！明天再來抽新任務。':'準備好就一起出發吧！紀錄僅保留在這台裝置。'}
 function drawCover(){if(!ctx){showReveal();return;}ctx.fillStyle='#e9ae50';ctx.fillRect(0,0,canvas.width,canvas.height);for(let y=0;y<canvas.height;y+=19)for(let x=0;x<canvas.width;x+=19){ctx.fillStyle=(x+y)%3===0?'rgba(255,245,206,.22)':'rgba(132,72,28,.09)';ctx.beginPath();ctx.arc(x+5,y+5,2,0,Math.PI*2);ctx.fill()}ctx.globalCompositeOperation='destination-out'}
 function point(e){const r=canvas.getBoundingClientRect();return[(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}
 function rub(e){if(!ctx||revealed)return;const p=point(e);ctx.lineWidth=68;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...(last||p));ctx.lineTo(p[0]+.1,p[1]+.1);ctx.stroke();last=p;label.style.opacity='.15';if(++moves%5===0){const d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let empty=0,total=0;for(let i=3;i<d.length;i+=80){total++;if(d[i]<100)empty++}if(empty/total>.33)showReveal()}}
 drawCover();if(completion)showReveal();
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0||revealed)return;drawing=true;last=null;try{canvas.setPointerCapture(e.pointerId)}catch{}rub(e)});
 canvas.addEventListener('pointermove',e=>{if(drawing)rub(e)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{drawing=false;last=null}));
 revealButton.addEventListener('click',showReveal);
 done.addEventListener('click',()=>{if(!revealed||completion)return;completion=true;const saved=write('focito-motion-daily-v1',dateKey);done.disabled=true;done.textContent='今天已完成 ✓';status.textContent=saved?'太棒了！今天的小任務完成了，明天再來。':'已完成今天的小任務！此瀏覽器無法保留進度。'});
}
// Conversation deck, with locally stored favorites. All prompts are original.
const deck=$('[data-deck-card]');
if(deck){
 const groups={
 observe:{label:'一起觀察',art:'squirrel-detective',questions:['你今天看見了什麼有趣的東西？','如果窗外的雲是一種動物，你覺得會是什麼？','在這個房間裡，你能找到三個不一樣的形狀嗎？','哪一個聲音讓你覺得很好奇？']},
 feel:{label:'認識感受',art:'friends-hug',questions:['今天有沒有一件事情讓你覺得很開心？','如果心情是一種顏色，今天會是什麼顏色？','遇到不會的事，你希望大人怎麼陪你？','今天你最想謝謝誰呢？']},
 create:{label:'發揮想像',art:'fox-walk',questions:['如果可以造一座森林小屋，你想在裡面放什麼？','狐狸和松鼠想去旅行，你覺得他們會去哪？','如果你發明了一種新玩具，它會怎麼玩？','你想用三個顏色畫一個怎樣的世界？']}
 };
 let category='observe',index=0;
 let fav=read('focito-motion-cards-v1',[]);if(!Array.isArray(fav))fav=[];
 fav=[...new Set(fav)].filter(x=>typeof x==='string'&&groups[x.split(':')[0]]?.questions[Number(x.split(':')[1])]);
 const save=$('[data-deck-save]'),list=$('[data-deck-saved]'),empty=$('[data-deck-empty]'),status=$('[data-deck-status]'),key=()=>category+':'+index;
 function updateFavorites(){list.replaceChildren();for(const k of fav){const [g,i]=k.split(':');const li=document.createElement('li'),span=document.createElement('span'),btn=document.createElement('button');span.textContent=groups[g].questions[Number(i)];btn.type='button';btn.textContent='×';btn.setAttribute('aria-label','移除收藏：'+span.textContent);btn.onclick=()=>{fav=fav.filter(v=>v!==k);write('focito-motion-cards-v1',fav);updateFavorites();status.textContent='已移除收藏。'};li.append(span,btn);list.append(li)}$('[data-deck-count]').textContent=String(fav.length);empty.hidden=fav.length>0;const liked=fav.includes(key());save.textContent=liked?'♥ 已收藏（點擊取消）':'♡ 收藏這張';save.setAttribute('aria-pressed',String(liked))}
 function render(animate=true){const g=groups[category];deck.dataset.theme=category;$('[data-deck-topic]').textContent=g.label;$('[data-deck-question]').textContent=g.questions[index];$('[data-deck-art]').src=asset(g.art);$('[data-deck-counter]').textContent=(index+1)+' / '+g.questions.length;$$('[data-deck-category]').forEach(btn=>{const yes=btn.dataset.deckCategory===category;btn.classList.toggle('active',yes);btn.setAttribute('aria-pressed',String(yes))});if(animate&&!reduced){deck.classList.remove('switching');void deck.offsetWidth;deck.classList.add('switching')}updateFavorites()}
 $$('[data-deck-category]').forEach(b=>b.addEventListener('click',()=>{if(category===b.dataset.deckCategory)return;category=b.dataset.deckCategory;index=0;render()}));
 $('[data-deck-next]').addEventListener('click',()=>{index=(index+1)%groups[category].questions.length;render();status.textContent='已換一張新卡片。'});
 save.addEventListener('click',()=>{const k=key(),liked=fav.includes(k);fav=liked?fav.filter(v=>v!==k):[...fav,k];const saved=write('focito-motion-cards-v1',fav);updateFavorites();status.textContent=(liked?'已取消收藏。':'已收藏這張卡片。')+(saved?'':' 此瀏覽器無法保存進度。')});render(false);
}
// Lightweight secondary navigation. Remains hidden near the top or bottom of the page.
const dock=$('[data-motion-dock]');
if(dock){
 const preview=document.body.dataset.preview==='true';
 if(preview)$$('[data-nav]',dock).forEach(a=>a.href='#'+a.dataset.nav);
 let queued=false;
 function update(){queued=false;const footer=$('.footer');const show=scrollY>Math.min(630,innerHeight*.75)&&(!footer||footer.getBoundingClientRect().top>innerHeight*.66)&&!$('.mobile-nav')?.classList.contains('open');dock.hidden=!show;const page=document.body.dataset.page||'home';$$('a',dock).forEach(a=>{if(a.dataset.nav===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);$('.mobile-toggle')?.addEventListener('click',schedule);update();
}
})();
