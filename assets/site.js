(() => {
"use strict";
const config=window.FOCITO_CONFIG||{}, preview=document.body.dataset.preview==="true";
const asset=(n)=>window.FOCITO_ASSETS?.[n+".webp"]||"assets/"+n+".webp";
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const pages=["home","about","games","shop","learn","community","tools","partners","contact"];
const titles={home:"FOCITO｜小小聚焦，大大世界",about:"品牌理念與價值｜FOCITO",games:"一起玩遊戲｜FOCITO",shop:"教具與商店｜FOCITO",learn:"親子教學與知識｜FOCITO",community:"親子陪伴｜FOCITO",tools:"免費親子工具｜FOCITO",partners:"合作夥伴｜FOCITO",contact:"聯絡我們｜FOCITO"};
const safeUrl=(value,hosts)=>{try{const u=new URL(value);return u.protocol==="https:"&&(!hosts||hosts.includes(u.hostname))?u.href:""}catch{return ""}};
const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email||"")?config.email:"tsukidesignlab@gmail.com";
const officialIG=safeUrl(config.instagramProfile,["instagram.com","www.instagram.com"])||"https://www.instagram.com/tsuki_lab25/";
const shopUrl=safeUrl(config.shopUrl);
let currentPage=document.body.dataset.page||"home",toastTimer=0;
function toast(message){const n=$("[data-toast]");if(!n)return;n.textContent=message;n.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove("show"),2000)}
function storageRead(key,fallback){try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}}
function storagePut(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
const toggle=$(".mobile-toggle"), mobile=$(".mobile-nav");
function closeMenu(){mobile?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");if(toggle)toggle.textContent="☰"}
toggle?.addEventListener("click",()=>{const next=!mobile.classList.contains("open");mobile.classList.toggle("open",next);toggle.setAttribute("aria-expanded",String(next));toggle.textContent=next?"×":"☰";toggle.setAttribute("aria-label",next?"關閉選單":"開啟選單")});
function setActive(){ $$(".site-header [data-nav]").forEach(a=>{const on=a.dataset.nav===currentPage; a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}) }
let observer;
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 document.body.classList.add("js-reveal");
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.06});
}
function observe(){const p=$('[data-page-content="'+currentPage+'"]');if(p&&observer)$$(".reveal",p).forEach(n=>observer.observe(n))}
function scrollProgress(){const h=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty("--progress",(h>0?Math.max(0,Math.min(100,scrollY/h*100)):0)+"%")}
window.addEventListener("scroll",scrollProgress,{passive:true});window.addEventListener("resize",scrollProgress);
if(preview){
 $$("[data-nav]").forEach(a=>a.setAttribute("href","#"+a.dataset.nav));
 function route(){let p=location.hash.slice(1);if(!pages.includes(p))p="home";currentPage=p;document.body.dataset.page=p;$$("[data-page-content]").forEach(n=>n.hidden=n.dataset.pageContent!==p);document.title=titles[p];setActive();closeMenu();observe();if(p==="games"&&!gameMounted)startGame("hunt");window.scrollTo(0,0);requestAnimationFrame(scrollProgress)}
 window.addEventListener("hashchange",()=>{if(location.hash==="#main"){ $("#main")?.focus();return;}route()});
 window.previewRoute=route;
}else {setActive();observe();closeMenu()}
$$("[data-parallax]").forEach(scene=>{scene.addEventListener("pointermove",e=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=scene.getBoundingClientRect();scene.style.setProperty("--mx",((e.clientX-r.left-r.width/2)*.025).toFixed(1)+"px");scene.style.setProperty("--my",((e.clientY-r.top-r.height/2)*.025).toFixed(1)+"px")});scene.addEventListener("pointerleave",()=>{scene.style.setProperty("--mx","0px");scene.style.setProperty("--my","0px")})});
$$("[data-ig]").forEach(a=>a.href=officialIG);
$$("[data-email]").forEach(a=>{a.href="mailto:"+email;if(a.textContent.includes("@"))a.textContent=email});
$$("[data-shop]").forEach(a=>{if(shopUrl){a.href=shopUrl;a.target="_blank";a.rel="noopener noreferrer";a.textContent="前往官方商店 ↗"}else a.href="mailto:"+email+"?subject="+encodeURIComponent("FOCITO StellarVision 商品詢問")});
if(shopUrl)$$("[data-shop-note]").forEach(n=>n.textContent="商品售價、庫存與付款流程請以官方購物頁為準。");
// Public Instagram embeds; load only when a visitor elects to contact Instagram.
const validPosts=(Array.isArray(config.instagramPosts)?config.instagramPosts:[]).map(x=>safeUrl(x,["instagram.com","www.instagram.com"])).filter(Boolean).map(x=>{const p=new URL(x).pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);return p?"https://www.instagram.com/"+p[1]+"/"+p[2]+"/":""}).filter(Boolean).slice(0,6);
if(validPosts.length)$$(".social-panel").forEach(w=>{
 const button=document.createElement("button");button.type="button";button.className="btn";button.textContent="載入 Instagram 貼文";
 const note=$("[data-ig-note]",w),box=$("[data-ig-embeds]",w);note.before(button);note.textContent="載入貼文時瀏覽器會連線至 Instagram；若平台限制顯示，仍可前往原始貼文。";
 button.addEventListener("click",()=>{
  box.hidden=false;const alt=$("[data-ig-fallback]",w);if(alt)alt.hidden=true;
  validPosts.forEach((url,i)=>{const panel=document.createElement("div");const frame=document.createElement("iframe");frame.src=url+"embed/";frame.title="FOCITO Instagram 貼文 "+(i+1);frame.loading="lazy";frame.referrerPolicy="strict-origin-when-cross-origin";frame.allow="encrypted-media";const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="前往 Instagram 查看原文 ↗";a.className="link";panel.append(frame,a);box.append(panel)});
  button.hidden=true;
 });
});
// Article category filtering
$$("[data-article-filters]").forEach(bar=>bar.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;$$("[data-filter]",bar).forEach(x=>{const a=x===b;x.classList.toggle("active",a);x.setAttribute("aria-pressed",String(a))});const group=bar.parentElement.querySelector("[data-articles]");$$("[data-category]",group).forEach(a=>a.hidden=b.dataset.filter!=="全部"&&a.dataset.category!==b.dataset.filter)}));
// Game engine: no timer, no developmental scoring. State stays in memory.
const objects={fox:["狐狸","fox"],squirrel:["松鼠","squirrel"],pinecone:["松果","pinecone"],books:["書本","squirrel-books"],friend:["好朋友","friends"],sleep:["晚安","fox-sleep"],meal:["早餐","fox-breakfast"]};
const colors=[{label:"橘色",value:"#e56732"},{label:"藍色",value:"#318bb6"},{label:"黃色",value:"#d9ad31"}];
const shuffle=(list)=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const modes={
 hunt:{title:"松果尋寶",subtitle:"在森林找出 5 顆松果",tips:["先觀察圖案，邀請孩子自己找松果。","每找到一顆都可以停一下、慢慢看。","玩完到安全的戶外找相似的自然物。"]},
 memory:{title:"森林配對",subtitle:"找出 4 組相同的森林朋友",tips:["先翻兩張卡片，看看是不是一樣。","配錯也沒關係，下一次再試。","大人和孩子輪流翻牌，說說角色名字。"]},
 sort:{title:"顏色找朋友",subtitle:"幫 6 個顏色圓點找到同色朋友",tips:["先說說圓點的顏色，再選擇相同的色塊。","不只用顏色，也可以一起讀文字。","玩完在家中找幾個相似顏色的物品。"]}
};
let gameMounted=false,mode="hunt",score=0,target=5,boardState=[],openCards=[],locked=false,round=0,timerId=0,currentColor=0;
const board=$("[data-board]"), feedback=$("[data-feedback]"), scoreBox=$("[data-score]");
function setFeedback(s){if(feedback)feedback.textContent=s}
function setScore(){if(scoreBox)scoreBox.textContent=score+" / "+target}
function complete(){setFeedback("完成啦！今天又發現了小小的世界。");board?.classList.add("celebrate");setTimeout(()=>board?.classList.remove("celebrate"),400)}
function imageTag(key){const [alt,n]=objects[key];return '<img alt="'+alt+'" src="'+asset(n)+'" draggable="false">'}
function startGame(next=mode){
 if(!board||!modes[next])return;gameMounted=true;clearTimeout(timerId);round++;mode=next;score=0;locked=false;openCards=[];boardState=[];board.className="game-board "+mode+"-board";board.innerHTML="";
 const m=modes[mode];$("[data-game-title]").textContent=m.title;$("[data-game-subtitle]").textContent=m.subtitle;const tips=$("[data-game-tips]");tips.replaceChildren(...m.tips.map(t=>{const li=document.createElement("li");li.textContent=t;return li}));
 $$("[data-game]").forEach(b=>{const active=b.dataset.game===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
 if(mode==="hunt"){
  target=5;boardState=shuffle(["pinecone","pinecone","pinecone","pinecone","pinecone","fox","squirrel","books","friend","sleep","meal","fox"]);
  board.innerHTML=boardState.map((k,i)=>'<button type="button" class="hunt-tile" data-cell="'+i+'" aria-label="'+objects[k][0]+'">'+imageTag(k)+'</button>').join("");
  setFeedback("慢慢看，找到松果就點一下。");
 }else if(mode==="memory"){
  target=4;boardState=shuffle(["fox","squirrel","pinecone","books","fox","squirrel","pinecone","books"]);board.innerHTML=boardState.map((_,i)=>'<button type="button" class="memory-tile" data-cell="'+i+'" aria-label="覆蓋牌 '+(i+1)+'">✿</button>').join("");setFeedback("翻開兩張卡片，找到一樣的朋友。");
 }else{
  target=6;currentColor=Math.floor(Math.random()*colors.length);renderColors();setFeedback("選出和上方圓點一樣的顏色。");
 }
 setScore();
}
function renderColors(){const c=colors[currentColor];board.innerHTML='<div class="sort-display"><div class="shape" role="img" aria-label="目標：'+c.label+'" style="background:'+c.value+'"></div></div><div class="sort-choices">'+shuffle([0,1,2]).map(i=>'<button type="button" class="sort-option" data-color="'+i+'"><i aria-hidden="true" style="background:'+colors[i].value+'"></i>'+colors[i].label+'</button>').join("")+'</div>'}
function playCell(b){
 if(locked||score>=target)return;
 const index=Number(b.dataset.cell);
 if(!Number.isInteger(index)||index<0||index>=boardState.length)return;
 const key=boardState[index];
 if(mode==="hunt"){
  if(b.classList.contains("found"))return;
  if(key==="pinecone"){b.classList.add("found");b.disabled=true;b.setAttribute("aria-label","已找到松果");score++;setScore();if(score===target)complete();else setFeedback("找到一顆松果！還有 "+(target-score)+" 顆。")}
  else setFeedback("這是"+objects[key][0]+"，再看看其他地方吧！");
 }else if(mode==="memory"){
  if(b.classList.contains("revealed")||b.classList.contains("matched"))return;
  b.classList.add("revealed");b.innerHTML=imageTag(key);b.setAttribute("aria-label",objects[key][0]);openCards.push({index,key,b});
  if(openCards.length===1){setFeedback("再翻開一張，看看有沒有相同的圖案。");return}
  const pair=openCards.slice();openCards=[];if(pair[0].key===pair[1].key){pair.forEach(x=>{x.b.classList.remove("revealed");x.b.classList.add("matched");x.b.disabled=true;x.b.setAttribute("aria-label","已配對"+objects[x.key][0])});score++;setScore();if(score===target)complete();else setFeedback("找到一對朋友！");return}
  locked=true;const token=round;setFeedback("不一樣也沒關係，再試試看。");timerId=setTimeout(()=>{if(token!==round)return;pair.forEach(x=>{x.b.classList.remove("revealed");x.b.textContent="✿";x.b.setAttribute("aria-label","覆蓋牌 "+(x.index+1))});locked=false},950);
 }
}
board?.addEventListener("click",e=>{
 const cell=e.target.closest("[data-cell]"),col=e.target.closest("[data-color]");
 if(cell){playCell(cell);return}
 if(col&&mode==="sort"&&!locked&&score<target){if(Number(col.dataset.color)!==currentColor){setFeedback("再看看上面的顏色，慢慢來。");return}
  score++;setScore();if(score===target){$$("[data-color]",board).forEach(b=>b.disabled=true);complete();return}
  setFeedback("找到同色朋友了！");currentColor=(currentColor+1+Math.floor(Math.random()*(colors.length-1)))%colors.length;renderColors();
 }
});
$$("[data-game]").forEach(b=>b.addEventListener("click",()=>startGame(b.dataset.game)));
$("[data-restart]")?.addEventListener("click",()=>startGame());
$("[data-next-game]")?.addEventListener("click",()=>{const keys=Object.keys(modes);startGame(keys[(keys.indexOf(mode)+1)%keys.length])});
// Local challenge checklist; no name or sensitive data collected.
const taskInputs=$$("[data-task]");let completed=storageRead("focito-challenge-v1",[]);if(!Array.isArray(completed))completed=[];
completed=completed.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7);completed=[...new Set(completed)];
function renderTasks(){taskInputs.forEach(el=>{el.checked=completed.includes(Number(el.dataset.task));el.parentElement.classList.toggle("done",el.checked)});const p=$("[data-task-progress]"),n=$("[data-task-count]");if(p){p.style.width=(completed.length/7*100)+"%";p.parentElement.setAttribute("aria-valuenow",String(completed.length))}if(n)n.textContent=completed.length}
taskInputs.forEach(el=>el.addEventListener("change",()=>{const i=Number(el.dataset.task);completed=el.checked?[...new Set([...completed,i])]:completed.filter(x=>x!==i);const saved=storagePut("focito-challenge-v1",completed);renderTasks();if(!saved)toast("此瀏覽器未開放本機儲存，關閉後可能遺失進度");else if(completed.length===7)toast("完成七個小小探索！")}));
$("[data-reset-tasks]")?.addEventListener("click",()=>{completed=[];storagePut("focito-challenge-v1",[]);renderTasks();toast("已重新開始")});renderTasks();
// Curated offline game recommendations, based only on time/age/focus.
const activities=[
 {name:"顏色小偵探",focus:"see",age:[3,5,7],time:5,materials:"家中安全的物品",steps:["選出一種喜歡的顏色。","一起找三樣相同顏色的物品。","交換角色，讓孩子出題。"],tip:"可以先只找一樣，孩子想多找再繼續。"},
 {name:"形狀找朋友",focus:"see",age:[3,5,7],time:10,materials:"安全的大尺寸物品",steps:["找到一個圓形物品。","觀察其他物品的輪廓。","用手指畫出喜歡的形狀，說說它像什麼。"],tip:"鼓勵描述，不要求標準答案。"},
 {name:"小小搬運員",focus:"hand",age:[3,5,7],time:5,materials:"大尺寸無尖角玩具、容器",steps:["在桌上放三件安全的大尺寸玩具。","示範拿起物件放進容器。","讓孩子自己決定放入順序。"],tip:"避免容易吞食的小零件，家長全程陪同。"},
 {name:"紙上森林",focus:"hand",age:[5,7],time:15,materials:"紙、粗色筆",steps:["畫出一棵大樹。","邀請孩子畫上不同顏色的葉子。","輪流添加一位森林朋友，分享故事。"],tip:"不用要求畫得像，尊重孩子創作方式。"},
 {name:"我是小小講故事的人",focus:"focus",age:[3,5,7],time:5,materials:"喜歡的故事書",steps:["讓孩子挑一本故事書。","看一頁，聊聊最喜歡的角色。","問孩子下一頁可能會發生什麼。"],tip:"可以只看圖，不強迫孩子朗讀。"},
 {name:"觸感收藏家",focus:"sense",age:[3,5,7],time:5,materials:"柔軟布料、安全紙材、無尖角木玩具",steps:["準備三種安全材質。","讓孩子自由選擇接觸。","一起描述柔軟、平滑或其他感受。"],tip:"不強迫接觸，留意過敏與材質安全。"},
 {name:"窗外小觀察",focus:"sense",age:[3,5,7],time:10,materials:"安全的室內窗邊或由成人陪同的戶外",steps:["找一個安全的位置觀察。","看看不同的顏色、光影與動作。","說出今天發現的一件事。"],tip:"遠離窗沿與車道，避免直視太陽。"},
 {name:"森林記憶故事",focus:"focus",age:[5,7],time:10,materials:"三到四件大尺寸安全玩具",steps:["一起觀察桌上的物品。","請孩子轉身，大人交換兩件玩具的位置。","一起說出變化，換孩子當出題者。"],tip:"孩子想看第二遍也沒關係。"}
];
let lastRecommend=-1;
function recommendation(age,time,focus){
 const pool=activities.map((a,i)=>({a,i})).filter(({a})=>a.age.includes(age)&&a.time<=time&&(focus==="any"||a.focus===focus));
 const available=pool.length?pool:activities.map((a,i)=>({a,i})).filter(({a})=>a.age.includes(age)&&a.time<=time);
 const choices=available.filter(x=>x.i!==lastRecommend);const pick=(choices.length?choices:available)[Math.floor(Math.random()*(choices.length||available.length))];lastRecommend=pick.i;return pick.a;
}
$("[data-recommend]")?.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const r=recommendation(Number(f.get("age")),Number(f.get("time")),String(f.get("focus")));const target=$("[data-recommend-result]");target.innerHTML="<h3>"+r.name+"</h3><p>"+r.time+" 分鐘｜準備："+r.materials+"</p><ol>"+r.steps.map(x=>"<li>"+x+"</li>").join("")+"</ol><p class='small'><strong>陪伴提醒：</strong>"+r.tip+"</p>";target.hidden=false});
const now=new Date(),dailyIndex=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)%activities.length;
if($("[data-today]")){const a=activities[dailyIndex];$("[data-today]").innerHTML="<h3>"+a.name+"</h3><p>"+a.time+" 分鐘｜"+a.steps[0]+"</p>"}
const sheetGrid=$("[data-sheet-grid]");$("[data-new-sheet]")?.addEventListener("click",()=>{if(!sheetGrid)return;const items=shuffle(Object.keys(objects)).slice(0,6);sheetGrid.innerHTML=items.map(k=>"<div>"+imageTag(k)+"<span>"+objects[k][0]+"</span></div>").join("");toast("換了一組森林圖案")});
$("[data-print]")?.addEventListener("click",()=>{const sheet=$("[data-worksheet]");if(!sheet)return;const area=document.createElement("div");area.className="print-area";const clone=sheet.cloneNode(true);$$("img",clone).forEach(i=>i.loading="eager");area.append(clone);document.body.append(area);document.body.classList.add("printing");const clear=()=>{document.body.classList.remove("printing");area.remove()};window.addEventListener("afterprint",clear,{once:true});requestAnimationFrame(()=>{window.print();clear()})});
// Direct email workflow. Does not submit or store personal information.
function formMessage(form){const f=new FormData(form);return "FOCITO 您好！\n\n聯絡人："+(f.get("name")||"")+"\n"+(f.get("company")?"單位："+f.get("company")+"\n":"")+"電子郵件："+(f.get("email")||"")+"\n主題："+(f.get("topic")||"")+"\n\n"+(f.get("message")||"")}
$$("[data-contact-form]").forEach(form=>{
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form);const subject="FOCITO｜"+form.dataset.kind+"｜"+f.get("topic");$("[data-form-status]",form).textContent="已準備 Email 草稿；請在郵件軟體中確認並自行送出。";location.href="mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(formMessage(form))});
 $("[data-copy-message]",form)?.addEventListener("click",async()=>{if(!form.reportValidity())return;const message=formMessage(form);try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(message);else{const t=document.createElement("textarea");t.value=message;t.style.position="fixed";t.style.left="-9999px";document.body.append(t);t.select();const copied=document.execCommand("copy");t.remove();if(!copied)throw Error("copy blocked")}$("[data-form-status]",form).textContent="內容已複製，可貼到寄給 "+email+" 的郵件。"}catch{$("[data-form-status]",form).textContent="無法自動複製，請保留欄位內容並使用「開啟 Email 草稿」。"}});
});
if(preview)window.previewRoute();else if(currentPage==="games")startGame("hunt");
scrollProgress();
})();
