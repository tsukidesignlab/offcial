(()=>{
const q=id=>document.getElementById(id),tank=q('tank');if(!tank)return
const topics=['視覺探索','專注力','手眼協調','情緒表達','感官發展','創造力'],colors=['#ffceac','#ffe598','#c1e4fa','#facada','#d8edbc','#e3dafa'],art=['squirrel-detective','squirrel-books','fox-breakfast','friends-hug','fox-walk','squirrel']
const games=[
['找找同色朋友','選一件玩具，找一樣跟它同色的東西。','找兩種顏色各一件，再交換出題。','只描述顏色和位置，讓對方猜出你看見的東西。'],
['故事停格','一起讀圖畫書，聽見角色名字就拍一次手。','聽到狐狸拍手，聽到松鼠摸頭。先慢慢試一頁。','輪流改編故事，聽到約定的三個關鍵字就做對應動作。'],
['襪子投投樂','大人把乾淨襪子捲成球，讓孩子在籃子旁輕放進去。','退一步，輪流把襪球輕拋進洗衣籃。','排兩個籃子，輪流指定目標，試試不同距離。'],
['今天的表情','做一個開心的表情，請孩子模仿，再換他出題。','用表情演出今天的一個時刻，讓對方猜猜看。','各說一次心情改變的經驗，問對方當時希望得到什麼陪伴。'],
['布料小旅行','摸摸毛巾和棉被，選一個喜歡的觸感。','找三種布，把它們從柔軟排到粗糙，說說原因。','用三個詞描述一件布製品，讓對方找出它，再交換角色。'],
['線條接力','在紙上畫個大圓，請孩子加一筆，一起替它取名。','用粗色筆輪流添一條線，直到畫出森林裡的新朋友。','各畫一半想像中的樹屋，拼在一起，為它編一段故事。']]
let age=0,n=0
const pills=topics.map((t,i)=>{let b=document.createElement('button');b.textContent=t;b.style.background=colors[i];tank.append(b);b.onclick=()=>{n=i;render()};return b})
const filters=['3–4 歲','5–6 歲','7–8 歲'].map((t,i)=>{let b=document.createElement('button');b.textContent=t;b.className='btn smallbtn';q('ages').append(b);b.onclick=()=>{age=i;render()};return b})
const card=q('playcard'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function render(){pills.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));filters.forEach((b,i)=>{b.classList.toggle('on',age===i);b.setAttribute('aria-pressed',age===i)});q('type').textContent=topics[n]+' · '+filters[age].textContent+' · 約 '+[5,10,15][age]+' 分鐘';q('gamename').textContent=games[n][0];q('steps').textContent=games[n][age+1];q('gameart').src=window.FOCITO_ASSETS?.[art[n]+'.webp']||'assets/'+art[n]+'.webp';card.style.background=colors[n];if(!reduce)card.animate([{transform:'translateX(14px) rotate(2deg)',opacity:.45},{transform:'none',opacity:1}],{duration:300})}
render();function move(d){n=(n+d+6)%6;render()}q('prev').onclick=()=>move(-1);q('next').onclick=()=>move(1)
let sx;card.onpointerdown=e=>{sx=e.clientX;card.setPointerCapture(e.pointerId)};card.onpointerup=e=>{if(Math.abs(e.clientX-sx)>45)move(e.clientX<sx?1:-1)}
let ttl=0,frame,items=[],W,H,w,h
function layout(){ttl=125;cancelAnimationFrame(frame);W=tank.clientWidth;H=tank.clientHeight;if(!W)return;w=pills[0].offsetWidth;h=pills[0].offsetHeight;const cols=Math.min(6,Math.floor(W/(w+4))||1)
items=pills.map((b,i)=>({b,x:(i%cols+.5)*W/cols-w/2,y:reduce?H-h-6-Math.floor(i/cols)*(h+5):-h-i*25,v:0}));tick()}
function tick(){let moving=false;for(let a of items){if(!a.drag&&!reduce){a.v+=.7;a.y+=a.v;if(a.y>=H-h-4){a.y=H-h-4;a.v=Math.abs(a.v)>2?-a.v*.36:0}if(a.v)moving=true}}
for(let k=0;k<6;k++)for(let i=0;i<6;i++)for(let j=0;j<i;j++){let a=items[i],b=items[j];if(b.drag)[a,b]=[b,a];let dx=b.x-a.x,dy=b.y-a.y,ox=w+3-Math.abs(dx),oy=h+3-Math.abs(dy);if(ox>0&&oy>0){if(ox<oy&&b.x+Math.sign(dx)*ox>=0&&b.x+Math.sign(dx)*ox<=W-w)b.x+=Math.sign(dx)*ox;else{let top=a.y<b.y?a:b,low=top===a?b:a;if(!top.drag){top.y=low.y-h-3;top.v=0}else low.y=Math.min(H-h-4,top.y+h+3)}}}
items.forEach(a=>a.b.style.transform='translate('+a.x+'px,'+a.y+'px)');if(moving&&--ttl>0)frame=requestAnimationFrame(tick)}
pills.forEach((b,i)=>{let x,y,drag=false;b.onpointerdown=e=>{x=e.clientX;y=e.clientY;drag=false;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(!b.hasPointerCapture(e.pointerId)||Math.hypot(x-e.clientX,y-e.clientY)<5)return;let r=tank.getBoundingClientRect(),a=items[i];drag=a.drag=true;a.x=Math.min(W-w,Math.max(0,e.clientX-r.left-w/2));a.y=Math.min(H-h,Math.max(0,e.clientY-r.top-h/2));cancelAnimationFrame(frame);tick()};b.onlostpointercapture=()=>{if(drag){ttl=90;items[i].drag=false;cancelAnimationFrame(frame);tick()}};b.addEventListener('click',e=>{if(drag&&e.detail)e.stopImmediatePropagation()},true)})
new ResizeObserver(layout).observe(tank);new IntersectionObserver(es=>{if(es[0].isIntersecting&&!tank.dataset.seen){layout();es[0].target.dataset.seen='1'}},{threshold:.1}).observe(tank)
const dialog=q('details3');document.querySelectorAll('[data-event]').forEach((b,i)=>b.onclick=()=>{dialog.querySelector('h3').textContent=b.dataset.event;dialog.querySelector('p').textContent=['預計帶著孩子觀察自然色彩，一起做一張散步色票。','預計用紙筆設計自己的星球，再和家人接力說故事。'][i]+' 日期與地點待定，目前開放詢問，尚未受理報名。';dialog.querySelector('a').href='mailto:'+window.FOCITO_CONFIG.email+'?subject='+encodeURIComponent('FOCITO 活動詢問｜'+b.dataset.event);dialog.showModal()})
})()
