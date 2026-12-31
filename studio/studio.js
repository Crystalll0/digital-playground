'use strict';
const $=s=>document.querySelector(s), shell=$('#shell'), screenBox=$('#screen');
const prefs={get(k){try{return localStorage.getItem('studio-'+k)}catch{}},set(k,v){try{localStorage.setItem('studio-'+k,v)}catch{}}};
const lang=new URLSearchParams(location.search).get('lang');
let cn=(lang||prefs.get('lang')||(/^(zh|yue)/i.test(navigator.language)?'zh':'en'))==='zh', still=(prefs.get('motion')|| (matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'on'))==='off';
const t=(en,zh)=>cn?zh:en, num=i=>String(i).padStart(2,'0');
const archive='https://crystalll0.github.io/digital-playground/', site='https://www.yueruchen.online/', mail='crystal.chen04@outlook.com';
const link=(url,txt,cl='btn')=>'<a target="_blank" rel="noopener" href="'+url+'" class="'+cl+'">'+txt+' ↗</a>';
const icon='<svg aria-hidden="true" class="flower" viewBox="-50 -50 100 100">'+Array.from({length:12},(_,i)=>'<ellipse rx="5.8" ry="25.4" cy="-23.5" fill="currentColor" transform="rotate('+30*i+')"/>').join('')+'</svg>';
const triangle='<svg aria-hidden="true" class="tri" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>';
const pages=['home','motion','playground','about'], filters=['all','gesture','art','games','web','tools'];
const groups=[Array.from({length:16},(_,i)=>i),[0,1,2,3],[0,2,3,4],[5,6,14],[7,8,10,11,14,15],[6,9,10,12,13,15]];
const title=i=>t(works[i].title,works[i].zh), tag=i=>t(works[i].tag,works[i].category);
const storage=location.pathname.startsWith('/studio/')?'/digital-playground/studio/':'./';
const art=i=>i==='reel'?storage+'assets/screen-play.jpg':storage+'assets/p'+i+([1,2,3,4,6,10,12,13].includes(i)?'.png':i===14||i===15?'.svg':'.jpg');
const biography=site+'about';
const projectURL=i=>works[i].url+(i<5?'?lang='+t('en','zh'):'');
const movie=i=>storage+'media/'+(i==='reel'?'screen-play':i==='motion'?'reel':i)+'.mp4?v=2';
const pic=(i,lazy=false)=>`<img src="${art(i)}" alt="" ${lazy?'loading="lazy"':''} draggable="false">`;
const route=i=>'#work/'+works[i].slug;
const clipTimes={16:'00:30',17:'00:17',18:'00:29',19:'00:51',reel:'00:44'};
const launch=(i,label,cl='btn lime')=>`<button class="${cl}" data-open="${i}">${label}</button>`;
let view='',filter=0,id=-1,scrollMap=new Map(),cleanup=()=>{},story=null;
function topbar(active){
 const labels=cn?['首页','影像','游乐场','关于我']:['Home','Motion','Playground','About'];
 return `<header>
 <a href="#home" class="wordmark">${icon}Yueru Chen</a>
 <nav aria-label="${t('Main','主导航')}">${pages.map((p,j)=>`<a href="#${p}" ${active===j?'aria-current="page"':''}>${labels[j]}</a>`).join('')}</nav>
 <div class="tools"><button data-motion aria-label="${still?t('Enable animation','开启动效'):t('Pause animation','暂停动效')}" title="${still?t('Enable animation','开启动效'):t('Pause animation','暂停动效')}">${still?triangle:'<b>Ⅱ</b>'}</button><button data-lang aria-label="${t('切换至中文','Switch to English')}">${t('中文','EN')}</button><a class="btn" href="mailto:${mail}">${t('Contact','联系我')} ↗</a></div></header>`;
}
function home(){return `<main class="home">
 <div class="sky"><img class="bloom" alt="" src="${storage}assets/bloom.jpg" fetchpriority="high"><canvas aria-hidden="true"></canvas></div>
 <div class="intro"><small class="acid">${t('HONG KONG　 /　 PORTFOLIO ’26','中国香港　 /　 陈玥如作品集 ’26')}</small>
 <h1><span>CRYSTAL</span><span>CHEN ${icon}</span></h1>
 <p>${t('Motion designer, photographer <wbr>& creative coder.','动态设计师、摄影师与创意编程者。')}</p>
 <div class="actions"><a class="btn lime" href="#reels">${triangle}${t('Showreel','作品集')}<small>00:44</small></a><a class="btn smoke" href="#playground">${t('Playground','进入游乐场')} ↗</a></div></div>
 <section class="rotation"><div class="caption"><small>${t('IN ROTATION','正在展映')}</small><small>01 — 03</small></div>
 <a class="high" href="#highlights">${t('Play highlights','播放精选')} →</a>
 ${[16,0,4].map(i=>`<a href="${route(i)}" class="feature" data-clip="${i}"><div class="thumb">${pic(i)}</div><div><small>${tag(i)}</small><strong>${title(i)} <em>↗</em></strong></div></a>`).join('')}</section></main>`}
function motion(){return `<main class="page"><div class="pageHead"><h1>${t("MOTION","动态影像")}</h1><small class="pink">( 04 )</small><a class="btn rose" href="#reels">${t('Reels','作品集')} ↗</a></div>
 <section class="films">${[16,17,18,19].map(i=>`<a class="film" data-clip="${i}" href="${route(i)}"><div class="thumb">${pic(i)}</div><small>${num(i-15)}　 /　 ${tag(i)}　 ·　${clipTimes[i]}</small><strong>${title(i)}</strong><span class="play" aria-hidden="true">↗</span></a>`).join('')}</section></main>`}
function gallery(){
 let set=groups[filter];
 return `<main class="page"><div class="pageHead"><h1>${t("PLAYGROUND","互动游乐场")}</h1><small class="acid">( ${num(set.length)} )</small></div>
 <div class="categories">${filters.map((v,j)=>`<a href="#playground/${v}" class="btn ${j===filter?'lime':''}" ${j===filter?'aria-current="true"':''}>${cn?['全部','手势','艺术','游戏','网页','工具'][j]:v[0].toUpperCase()+v.slice(1)}</a>`).join('')}${link(archive+'?lang='+t('en','zh')+'#timeline',t('Process archive','创作历程'),'process')}</div>
 <section class="grid">${set.map((i,k)=>`<a href="${route(i)}" class="project" data-clip="${i}" style="--k:${Math.min(8,k)}"><div class="thumb">${pic(i,k>=8)}</div><strong>${title(i)} <em>↗</em></strong><small>${num(i+1)}　/　${tag(i)}</small></a>`).join('')}</section>
 <div class="actions">${link(archive+'?lang='+t('en','zh')+'#timeline',t('Process archive','创作历程'),'btn lavender')}${link('https://github.com/Crystalll0/digital-playground','GitHub')}</div></main>`
}
function detail(i){
 const w=works[i],film=i>=16,l=film?4:16,a=film?16:0,base=film?'#motion':'#playground/'+filters[filter];
 const prev=route(a+(i-a+l-1)%l),next=route(a+(i-a+1)%l);
 const label=film?triangle+t('Play film','播放影片'):t('Launch project','开始体验')+' ↗';
 const extra=film?`<section class="making"><div class="caseHeading"><h2>${t('Behind the frames','创作过程')}</h2><p>${t(w.process,w.cn[2])}</p></div>
 <div class="frames">${t(w.frames,w.stills).map((caption,k)=>`<figure><div><img loading="lazy" alt="" style="--part:${-100*k}%" src="${storage}loops/${i}.jpg"></div><figcaption><small>0${k+1}</small>${caption}</figcaption></figure>`).join('')}</div>
 <a href="${next}" class="nextProject">${t('Next project','下一件作品')}　→　${title(a+(i-a+1)%l)}</a></section>`:'';
 return `<main class="page detail"><div class="detailTop"><a href="${base}">←　${film?t('All motion','全部影像'):t('Playground','互动游乐场')}</a><div class="step"><a aria-label="${t('Previous','上一个')}" class="btn" rel="prev" href="${prev}">←</a><small>${num(i-a+1)} / ${num(l)}</small><a aria-label="${t('Next','下一个')}" class="btn" rel="next" href="${next}">→</a></div></div>
 <div class="spread">
 <div class="poster" data-clip="${i}"><span class="thumb">${pic(i)}</span></div>
 <article><small class="${film?'pink':'acid'}">${tag(i)}　/　${film?clipTimes[i]:t(w.meta,w.cn[2])}</small><h1 class="${/[A-Za-z]/.test(title(i))?'latin':''}">${title(i)}</h1><p>${t(w.intro,w.cn[0])}</p>
 ${film?'<h3>'+t('My role','我的职责')+'</h3>':''}
 <p class="muted">${t(w.note,w.cn[1])}</p>
 <div class="actions">${launch(i,label,'btn '+(film?'rose':'lime'))}${film?'<a class="btn" href="#process" data-process>'+t('Process','创作过程')+' ↓</a>':link(projectURL(i),t('New tab','新窗口'))}${w.alt?link(w.alt,i===5?t('App edition','App 版'):t('Second room','备用入口')):''}</div>
 </article></div>${extra}</main>`;
}
function outcomes(){
 const [reads,shares]=outreach.reduce(([r,s],v)=>[r+v[2],s+v[4]],[0,0]);
 const rounded=Math.ceil(reads/1000)*1000;
 const reach=reads<rounded && reads>=rounded*.95?t('Nearly ','近 ')+rounded.toLocaleString('en-US'):reads.toLocaleString('en-US');
 const results=[[outreach.length,t('WeChat posts','公众号推文')],[reach,t('Reads','累计阅读')],[Math.floor(shares/50)*50+'+',t('Shares','累计转发')]];
 return '<div class="impact"><div class="figures">'+results.map(([n,label])=>'<div><b>'+String(n).replace(/^(Nearly |近 )/,'<i>$1</i>')+'</b><small>'+label+'</small></div>').join('')+'</div></div>'
}
function cvButtons(){return '<div class="cvlinks">'+launch('zh','中文简历','btn lavender')+launch('en','English Résumé','btn lavender')+'</div>'}
function metrics(s){
 return s.replace(/Magna Cum Laude|Dean[’']s List|优等荣誉|院长名单|(?:HK\$|US\$)?\d[\d,]*(?:[MK]?\+|\s?多?[万项份个套款人次学季]+)?/gi,word=>'<mark>'+word+'</mark>')
}
function row(date,org,role,description,addon='',id=''){
 return `<details ${id?'id="'+id+'"':''}><summary><small>${date.replace('Now',t('Now','至今')).replace('Current',t('Current','现任'))}</small><strong>${org}</strong><span>${role}</span></summary><div class="fold"><p>${metrics(description)}</p>${addon}</div></details>`
}
function resumeGroup(n,en,zh,items){
 const pictograms=['M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3','M2 12l6-6 6 6-6 6z M10 12l6-6 6 6-6 6z','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','M2 9l10-5 10 5-10 5z M6 12v5l6 3 6-3v-5 M22 9v8'];
 const rows=items?items.map(k=>{
  let [date,org,role,job,en,zh]=experience[k];
  const orgCN=['香港理工大学内地学生学者联合会','SCADpro × Netflix','小红书','SCADpro × Deloitte','腾讯','腾讯','美图','SCAD CoMotion','SCAD 萨凡纳电影节'];
  if(k===0)org='PolyU CSSA';
  let plus=k===0?'<p>'+t('Before taking the lead, I designed and laid out five WeChat posts, including an interactive Halloween treasure hunt.','担任部长前，我参与了五篇公众号推文的视觉设计与排版，包括万圣节互动寻宝。')+'</p>'+outcomes():'';
  return row(date,t(org,orgCN[k]),t(role,job),t(en,zh),plus,k===0?'cssa':'')
 }).join(''):education.map(([date,org,course,abbr,copy])=>row(date,t(...org)+(abbr[0]?' <i>('+abbr[0]+')</i>':''),t(...course),t(...copy))).join('');
 return `<section class="cvGroup g${n}"><h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pictograms[n]}"/></svg>${t(en,zh)}</h2>${rows}</section>`;
}
function about(){return `<main class="page about"><article><small class="acid">${t('ABOUT　 /　 HONG KONG','关于我　 /　 香港')}　 UTC +8</small><h1>${t('YUERU CHEN','陈玥如')}</h1>
 <p>${t('Motion designer, photographer & creative coder.','动态设计师、摄影师与创意编程者。')}</p>
 <p class="muted bio">${t('I’m Crystal. I started behind a camera and now build things that respond to the person watching. In Hong Kong, I’m exploring how gestures, code and AI can turn a moving image into something you can play with.','你好，我是 Crystal，现居香港。我从摄影和动态影像出发，把手势、代码和 AI 带进创作里。现在，我想让屏幕前的人也能参与其中，比如伸手让一朵花盛开。')}</p>
 ${cvButtons()}<div class="actions"><a class="btn" href="#reels">${t('Reels','作品集')} ↗</a>${link('https://www.linkedin.com/in/yuerucrystalchen2004','LinkedIn')}</div>
 <small class="acid">${t('GET IN TOUCH','联系我')}</small><a class="email" href="mailto:${mail}">${mail} ↗</a></article><div class="portrait">${icon}</div>
 <section class="experience">
 ${resumeGroup(3,'Education','教育背景')}
 ${resumeGroup(0,'Internships','实习经历',[2,5,6])}
 ${resumeGroup(1,'Industry collaborations','企业合作',[1,3])}
 ${resumeGroup(2,'Campus & community','校园与社群',[0,4,7,8])}
 </section></main>`}
function reels(){
 return `<main class="page detail reels"><div class="detailTop"><a href="#motion">←　${t('All motion','全部影像')}</a></div>
 <div class="spread"><div class="poster" data-clip="reel"><span class="thumb">${pic('reel')}</span></div>
 <article><small class="acid">DEMO REEL　/　00:44</small><h1>${t("SCREEN & PLAY","影像与互动")}</h1><p>${t('A burning playing card, a flower that follows your hand and a miniature wardrobe for pets. A selection of my motion design, interactive websites and AI experiments.','从一张燃烧的纸牌，到随手势盛开的花，再到为宠物设计的 AI 衣橱。这里收录了我的动态影像、互动网站和 AI 创作。')}</p><div class="actions">${launch('reel',triangle+t('Watch reel','播放作品集'))}<a class="btn" href="#playground">${t('Try the projects','体验互动作品')} ↗</a></div></article></div>
 <div class="otherReels"><section><small>00:23</small><h2>${t("Motion reel","动态设计集锦")}</h2>${launch('motion',triangle+t('Watch','播放'),'btn rose')}</section>
 <section><small>00:56</small><h2>${t("Résumé reel","视频简历")}</h2>${launch('bio',t('Original player','原站播放器')+' ↗','btn lavender')}</section></div></main>`
}
function shelf(){return `<section class="shelf">${[16,0,4].map((i,k)=>`<div class="panel"><a class="film" href="${route(i)}" data-clip="${i}"><div class="thumb">${pic(i,true)}</div><small>0${k+1}　/　${tag(i)}</small><strong>${title(i)}</strong><span class="play">↗</span></a></div>`).join('')}</section>`}
let coverWatch, covers=[];
function stopPreview(){
 for(const v of covers)v.pause()
}
function syncCovers(){
 for(const v of covers){
  if(still||screenBox.open||document.hidden||!v.visible)v.pause();
  else{
   if(!v.hasAttribute('src'))v.src=v.dataset.src;
   v.play().catch(()=>{})
  }
 }
}
function clearCovers(){
 coverWatch?.disconnect();stopPreview();
 for(const v of covers){v.removeAttribute('src');v.load()}
 covers=[]
}
function mountCovers(){
 const clips=['0','2','4','5','8','16','17','18','19','reel'];
 if(still||navigator.connection?.saveData||!window.IntersectionObserver)return;
 coverWatch=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.visible=entry.isIntersecting;
  syncCovers()
 },{threshold:0.01});
 for(const el of shell.querySelectorAll('[data-clip]')){
  const id=el.dataset.clip,thumb=el.querySelector('.thumb');
  if(!clips.includes(id)||!thumb)continue;
  const v=document.createElement('video');
  v.dataset.src=storage+'loops/'+id+'.mp4';
  v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
  v.setAttribute('aria-hidden','true');v.setAttribute('disablepictureinpicture','');
  v.preload='none';v.addEventListener('playing',()=>v.classList.add('show'));
  v.addEventListener('error',()=>v.classList.remove('show'));
  thumb.append(v);covers.push(v);coverWatch.observe(v);
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&v.visible&&!screenBox.open)v.play().catch(()=>{})})
 }
}
function arrowTip(el){
 const thumb=el.querySelector('.thumb');
 if(!thumb)return;
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||still)return;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  thumb.style.setProperty('--sx',100*x+'%');thumb.style.setProperty('--sy',100*y+'%');
  thumb.style.setProperty('--rx',((.5-y)*5)+'deg');thumb.style.setProperty('--ry',((x-.5)*6)+'deg')
 },{passive:true});
 el.addEventListener('pointerleave',()=>{thumb.style.removeProperty('--rx');thumb.style.removeProperty('--ry')});
}
function accordion(e,summary){
 if(still||!summary.parentElement.animate)return;
 e.preventDefault();
 const el=summary.parentElement,first=el.offsetHeight,opening=el.dataset.go?el.dataset.go==='close':!el.open;
 el.fx?.cancel();el.open=true;el.dataset.go=opening?'open':'close';
 const end=opening?el.scrollHeight+1:summary.offsetHeight+parseFloat(getComputedStyle(el).paddingTop)*2+1;
 const fx=el.fx=el.animate([{height:first+'px'},{height:end+'px'}],{duration:opening?350:240,easing:'cubic-bezier(.22,.77,.22,1)'});
 fx.onfinish=()=>{if(el.fx!==fx)return;el.open=opening;delete el.dataset.go;el.fx=null}
}
let transition;
document.addEventListener('pointerdown',()=>transition?.skipTransition?.(),{capture:true,passive:true});
function navigate(){
 if(still||document.hidden||screenBox.open||location.hash.startsWith('#playground/')&&view==='playground')return render();
 const step=pages.indexOf(location.hash.slice(1).split('/')[0])-pages.indexOf(view);
 document.documentElement.dataset.direction=step<0?'back':'forward';
 if(!document.startViewTransition){
  render();
  if(shell.animate)shell.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:330,easing:'cubic-bezier(.22,.72,.24,1)'});
  return
 }
 transition?.skipTransition?.();
 transition=document.startViewTransition(()=>render());
 transition.ready.catch(()=>{});
}
function openScreen(key){
 stopPreview();const cv=key==='zh'||key==='en',bio=key==='bio',i=cv||bio||key==='reel'||key==='motion'?key:Number(key),film=i==='motion'||i==='reel'||i>=16;
 const name=cv?(i==='zh'?'中文简历':'English Résumé'):bio?t('Résumé reel','视频简历'):i==='reel'?t('Screen & Play','影像与互动'):i==='motion'?t('Motion reel','动态设计集锦'):title(i);
 const src=cv?storage+(i==='zh'?'resume-zh.pdf':'resume.pdf'):bio?biography:film?movie(i):projectURL(i);
 const mode=cv?'cv':film?'movie':'embed';
 const extra=film?'<button data-full class="btn">'+t('Full screen','全屏')+' ⛶</button>':cv?'<a class="btn" href="'+src+'?v=20270101a" download="Yueru-Chen-'+key+'.pdf">'+t('Download','下载')+' ↓</a>':link(src,t('New tab','新窗口'));
 const body=film?`<video autoplay controls playsinline poster="${art(i==='motion'?'reel':i)}" src="${src}"></video>`: `<iframe title="${name}" src="${src}${cv?"?v=20270101a#view=FitH":""}" allow="${i<4?'camera; ':''}${i===14?'microphone; ':''}fullscreen; accelerometer; gyroscope" allowfullscreen></iframe>`;
 screenBox.innerHTML=`<div class="bar"><strong>${name}${bio?t(' · Scroll to Play Video',' · 下滑至播放按钮'):''}</strong>${extra}<button class="close" aria-label="${t('Close','关闭')}" data-close>×</button></div><div class="stage ${mode}">${body}</div>`;
 screenBox.showModal();document.body.classList.add('locked');
 const v=screenBox.querySelector('video');
 if(v){
 v.addEventListener('error',()=>{if(!v.isConnected)return;v.parentElement.innerHTML=link(bio?site+'about':i==='reel'||i==='motion'?site:works[i].url,t('Watch on original site','在原站观看'),'btn rose')},{once:true});
 v.play().catch(()=>{});
 }
}
function closeScreen(){
 if(!screenBox.open)return;
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 screenBox.close();screenBox.replaceChildren();document.body.classList.remove('locked');syncCovers();if(/^#(about|reels)\//.test(location.hash))history.replaceState(null,'','#'+view)
}
screenBox.addEventListener('cancel',e=>{e.preventDefault();closeScreen()});
function highlights(){
 let list=[17,3,2,0,18,4],words=cn?['弹跳','撕裂','环绕','绽放','微光','流动']:['BOUNCE','TEAR','ORBIT','BLOOM','GLOW','FLOW'],j=0,playing=!still,start=performance.now(),elapsed=0,frame;
 const stage=$('.story'),bar=$('.meter');
 function slide(n){
 j=(n+list.length)%list.length;let i=list[j];elapsed=0;start=performance.now();
 stage.innerHTML=`<div class="chapter">${pic(i)}${[17,2,0,18,4].includes(i)&&!still&&!navigator.connection?.saveData?'<video muted autoplay playsinline loop src="'+storage+'loops/'+i+'.mp4'+'"></video>':''}</div><section><small>${num(j+1)} / 06　　${tag(i)}</small><h1>${words[j]}</h1><a class="btn lime" href="${route(i)}">${title(i)} ↗</a></section>`;
 bar.innerHTML=list.map((v,k)=>`<button aria-label="${title(v)}" data-chapter="${k}"><i style="transform:scaleX(${k<j?1:0})"></i></button>`).join('');
 if(!playing)stage.querySelector('video')?.pause();
 }
 function toggle(){
 playing=!playing;start=performance.now();const v=stage.querySelector('video');
 if(v)playing?v.play().catch(()=>{}):v.pause();
 $('[data-pause]').innerHTML=playing?'Ⅱ':triangle;
 }
 function tick(now){
 if(playing&&!document.hidden){elapsed+=Math.max(0,Math.min(80,now-start));if(elapsed>=3900)slide(j+1);bar.children[j].firstChild.style.transform='scaleX('+elapsed/3900+')'}
 start=now;frame=requestAnimationFrame(tick)
 }
 story={jump:slide,next:n=>slide(j+n),toggle};slide(0);tick(start);
 cleanup=()=>{cancelAnimationFrame(frame);story=null}
}
function storyPage(){
 return `<main class="showcase"><div class="meter"></div><div class="story"></div><a class="btn exit" href="#home">${t('Close','关闭')} ×</a><div class="slideControls"><button data-dir="-1" class="btn" aria-label="${t('Previous','上一章')}">←</button><button class="btn" data-pause aria-label="${t('Play or pause','播放或暂停')}">${still?triangle:'Ⅱ'}</button><button data-dir="1" aria-label="${t('Next','下一章')}" class="btn">→</button></div></main>`
}
function swipe(dir){
 if(story)story.next(dir);
 else if(view==='work')$('a[rel="'+(dir>0?'next':'prev')+'"]')?.click();
 else if(pages.includes(view)){let idx=pages.indexOf(view)+dir;if(pages[idx])location.hash=pages[idx]}
}
let finger;
addEventListener('touchstart',e=>{finger=e.touches.length===1&&!screenBox.open&&!e.target.closest('.categories')?e.touches[0]:null},{passive:true});
addEventListener('touchend',e=>{if(!finger)return;let dx=finger.clientX-e.changedTouches[0].clientX,dy=Math.abs(finger.clientY-e.changedTouches[0].clientY);if(Math.abs(dx)>Math.max(64,dy*1.7))swipe(Math.sign(dx));finger=null},{passive:true});
addEventListener('keydown',e=>{
 if(screenBox.open)return;
 if(e.key==='Escape'&&story)location.hash='home';
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')swipe(e.key==='ArrowRight'?1:-1);
 if(e.code==='Space'&&story&&e.target===document.body){e.preventDefault();story.toggle()}
});
document.addEventListener('click',e=>{
 const s=e.target.closest('.experience summary');if(s){accordion(e,s);return}
 if(e.target.closest('[data-process]')){e.preventDefault();$('.making')?.scrollIntoView({behavior:still?'instant':'smooth'});return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('open'in d){transition?.skipTransition?.();openScreen(d.open)}
 if('close'in d)closeScreen();
 if('full'in d){let v=screenBox.querySelector('video');if(v?.requestFullscreen)v.requestFullscreen().catch(()=>{});else v?.webkitEnterFullscreen?.()}
 if('lang'in d){cn=!cn;prefs.set('lang',t('en','zh'));let u=new URL(location);u.searchParams.set('lang',t('en','zh'));history.replaceState(null,'',u);render(true)}
 if('motion'in d){still=!still;prefs.set('motion',still?'off':'on');render(true)}
 if('dir'in d)story.next(Number(d.dir));
 if('chapter'in d)story.jump(Number(d.chapter));
 if('pause'in d)story.toggle()
});
const pointer=document.createElement('div');pointer.className='cursor';document.body.append(pointer);
let mag,px=.5,py=.5;
function release(){if(mag){mag.style.translate='';mag=null}}
document.addEventListener('pointermove',e=>{
 px=e.clientX/innerWidth;py=e.clientY/innerHeight;
 if(e.pointerType!=='mouse'||still||screenBox.open)return;
 let hit=e.target.closest('a,button,summary'),m=e.target.closest('.btn,.wordmark,.tools>button');
 pointer.style.translate=e.clientX+'px '+e.clientY+'px';pointer.className='cursor live'+(hit?' over':'');
 if(mag!==m)release();
 if(m){mag=m;let r=m.getBoundingClientRect();m.style.translate=(e.clientX-r.left-r.width/2)*.12+'px '+(e.clientY-r.top-r.height/2)*.15+'px'}
},{passive:true});
document.addEventListener('pointerdown',e=>{
 if(still||screenBox.open||e.target.closest('a,button,summary'))return;
 px=e.clientX/innerWidth;py=e.clientY/innerHeight;
 const mark=document.querySelector('.intro .flower');
 if(mark)mark.animate([{scale:1,rotate:'0deg'},{scale:1.18,offset:.3},{scale:1,rotate:'90deg'}],{duration:440,easing:'cubic-bezier(.2,.72,.23,1)'})
},{passive:true});
document.addEventListener('pointerleave',()=>{pointer.className='cursor';release()});
document.addEventListener('visibilitychange',()=>{syncCovers()});
let lastHash='';
function render(keep=false){
 const openRows=keep?Array.from(shell.querySelectorAll('details')).map(el=>el.open):[];
 cleanup();clearCovers();closeScreen();release();pointer.className='cursor';
 const old=lastHash;scrollMap.set(old,scrollY);lastHash=location.hash;
 let [key,part]=lastHash.slice(1).split('/');
 view=pages.concat(['work','highlights','reels']).includes(key)?key:'home';
 id=works.findIndex(w=>w.slug===part);if(view==='work'&&id<0)view='playground';
 if(view==='playground')filter=Math.max(0,filters.indexOf(part));
 const active=view==='reels'?1:view==='work'?(id>=16?1:2):pages.indexOf(view);
 document.documentElement.lang=t('en','zh-Hans');document.documentElement.classList.toggle('still',still);
 document.body.dataset.view=view;
 document.title=(view==='work'?title(id):view==='home'?'Screen & Play':view[0].toUpperCase()+view.slice(1))+' — Yueru (Crystal) Chen';
 const make={home,motion,playground:gallery,about,reels,work:()=>detail(id),highlights:storyPage};
 shell.innerHTML=(view==='highlights'?'':topbar(active))+make[view]()+(view==='home'?shelf():'');
 if(keep)shell.querySelectorAll('details').forEach((el,k)=>el.open=!!openRows[k]);
 const main=$('main');main.tabIndex=-1;main.focus({preventScroll:true});
 scrollTo(0,keep?scrollY:old.startsWith('#work/')&&view!=='work'?(scrollMap.get(lastHash)||0):0);
 if(view==='highlights')highlights();
 if(view==='about'&&['en','zh'].includes(part))openScreen(part);
 if(view==='about'&&part==='cssa')requestAnimationFrame(()=>document.querySelector('#cssa')?.scrollIntoView({block:'start'}));
 
 mountCovers();
 if(!still)shell.querySelectorAll('.project,.poster,.film,.feature').forEach(arrowTip);
 if(!still)animatePage()
}
history.scrollRestoration='manual';addEventListener('hashchange',navigate);
// Twelve curved petals. The original photograph supplies the environment and transmitted light.
function glass(canvas,image){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return;
 const program=gl.createProgram();
 function compile(kind,src){let s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s);gl.deleteShader(s)}
 compile(gl.VERTEX_SHADER,`#version 300 es
 precision highp float;
 layout(location=0) in vec3 param;
 uniform vec2 mouse,viewport,origin;
 uniform float clock,radius;
 out vec3 point;out vec3 normalV;
 out vec2 screenUV;
 out float along;
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 petal(float u,float v,float k){
 float a=k*0.523599+.052*sin(3.4*k)+mouse.x*.14+.027*sin(clock);
 float pulse=sin(clock*1.2+2.4*k+u*2.);
 float len=.77+.15*cos(k*3.2)+.06*pulse;
 float curve=pow(max(.0,sin(3.14159*u)),.55);
 vec3 p=vec3(.115+u*len,curve*v*(.145+.065*u)+sin(u*4.)*.04,0.);
 p.z=.18*curve*(1.-v*v)+.052*cos(5.*u+v*2.+clock+k)+.07*v*sin(k)+.12*u*u*mouse.y;
 p.xy=turn(a)*p.xy;p.xz=turn(mouse.x*.24)*p.xz;p.yz=turn(mouse.y*.26)*p.yz;
 return p;
 }
 void main(){
 float u=param.x,v=param.y,k=param.z;
 vec3 p=petal(u,v,k);
 vec3 du=petal(min(1.,u+.004),v,k)-petal(max(0.,u-.004),v,k);
 vec3 dv=petal(clamp(u,.004,.996),v+.004,k)-petal(clamp(u,.004,.996),v-.004,k);
 normalV=normalize(cross(du,dv));
 point=p;along=u;screenUV=origin+p.xy*radius/viewport/(1.-.35*p.z);
 gl_Position=vec4(screenUV*2.-1.,-p.z,1.);
 }`);
 compile(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec3 point;in vec3 normalV;
 in vec2 screenUV;
 in float along;
 uniform vec2 crop,offset,mouse;
 uniform sampler2D env;
 out vec4 color;
 void main(){
 vec3 n=normalize(normalV);if(n.z<0.)n=-n;
 vec3 eye=normalize(vec3(point.xy*.24,-1.));
 vec3 r=reflect(eye,n);
 vec3 refr=refract(eye,n,0.69);
 vec2 uv=screenUV*crop+offset;
 vec3 reflectColor=texture(env,vec2(.66,.51)+r.xy*vec2(.32,.42)).rgb;
 vec3 light=textureLod(env,uv+refr.xy*.009,0.).rgb;
 float spec=pow(max(dot(r,normalize(vec3(.24+mouse.x*.21,.58+mouse.y*.24,1.))),0.),34.);
 float edge=pow(1.-abs(dot(n,eye)),2.);
 float opacity=smoothstep(.12,.36,along)*(1.-smoothstep(.81,1.,along));
 float rim=smoothstep(.1,.85,edge);
 vec2 cursor=vec2(.5)+mouse*.5;
 float glint=exp(-14.*dot(screenUV-cursor,screenUV-cursor));
 color=vec4(mix(light,reflectColor,.055+rim*.48)+spec*(.44+glint*.76)+rim*.15,opacity*min(.94,.18+rim*.58+spec*.46+glint*.28));
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 let mesh=[],indices=[];
 for(let k=0;k<12;k++)for(let a=0;a<=38;a++)for(let b=0;b<=16;b++){
 let i=mesh.length/3;mesh.push(a/38,b/8-1,k);if(a*b)indices.push(i-18,i-17,i,i-18,i,i-1)
 }
 const buffer=(target,a)=>{let b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,a,gl.STATIC_DRAW);return b};
 const vbo=buffer(gl.ARRAY_BUFFER,new Float32Array(mesh)),ibo=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.enable(gl.DEPTH_TEST);const loc={};for(const k of ['clock','crop','offset','mouse','origin','viewport','radius'])loc[k]=gl.getUniformLocation(program,k);
 function draw(time,x,y){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 let ratio=Math.min(devicePixelRatio,2,Math.sqrt(4200000/(w*h))),W=Math.floor(w*ratio),H=Math.floor(h*ratio);
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H)}
 let sw=Math.max(w,1.5*h),sh=sw/1.5,ox=(sw-w)*(innerWidth<=830?.62:.5),oy=(sh-h)*.47;
 gl.uniform1f(loc.clock,time*.00085);gl.uniform2f(loc.mouse,x,y);gl.uniform2f(loc.viewport,w,h);
 gl.uniform2f(loc.crop,w/sw,h/sh);gl.uniform2f(loc.offset,ox/sw,oy/sh);gl.uniform2f(loc.origin,(.784*sw-ox)/w,(.503*sh-oy)/h);gl.uniform1f(loc.radius,sw*.47);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
 }
 return {draw,dispose(){gl.deleteBuffer(vbo);gl.deleteBuffer(ibo);gl.deleteTexture(tex);gl.deleteProgram(program)}}
}
function animatePage(){
 const sky=$('.sky'),img=$('.bloom'),canvas=$('.sky canvas'),old=cleanup;let gfx,dead=false,x=0,y=0,frame,then=0;
 const panels=Array.from(shell.querySelectorAll('.panel'));
 let nodes=Array.from(document.querySelectorAll('.project,.film,.spread,.portrait,.frames figure,.cvGroup,.otherReels'));
 if(img)img.decode().then(()=>{if(!dead)gfx=glass(canvas,img)}).catch(()=>canvas.hidden=true);
 let scrollFrame=0;
 function adjust(){if(!scrollFrame)scrollFrame=requestAnimationFrame(update)}
 function update(){scrollFrame=0;
 const rects=nodes.map(el=>el.getBoundingClientRect());
 const measured=panels.map(el=>el.getBoundingClientRect());
 for(let k=0;k<panels.length;k++){
  const r=measured[k];if(r.top>innerHeight+80)continue;
  const p=Math.min(1,Math.max(0,(innerHeight-r.top)/Math.max(1,innerHeight*.84)));
  const q=measured[k+1]?Math.min(1,Math.max(0,(innerHeight-measured[k+1].top)/innerHeight)):0;
  panels[k].style.setProperty('--unfold',p.toFixed(4));panels[k].style.setProperty('--next',q.toFixed(4))
 }
 for(let i=0;i<nodes.length;i++){
 let el=nodes[i],r=rects[i];if(r.bottom<0||r.top>innerHeight+60)continue;
 let v=Math.min(1,Math.max(0,(innerHeight-r.top)/Math.min(260,innerHeight*.36)));
 let delta=Math.min(1,Math.max(-1,(r.top+r.height/2-innerHeight/2)/innerHeight));
 el.style.setProperty('--reveal',v);el.style.setProperty('--shift',(-delta*4.0)+'%')
 }
 }
 function tick(now){
 if(dead)return;
 frame=requestAnimationFrame(tick);
 if(screenBox.open||document.hidden||scrollY>=innerHeight*1.4)return;
 const a=1-Math.exp(-Math.min(now-then,48)/62);then=now;
 x+=((px-.5)*2-x)*a;y+=((.5-py)*2-y)*a;
 sky.style.transform='translate3d('+(-x*.78)+'%,'+(scrollY*.24+y*6)+'px,0) scale('+(1.029+scrollY/innerHeight*.055)+') rotate('+x*.68+'deg)';
 gfx?.draw(now,x,y)
 }
 if(nodes.length){update();addEventListener('scroll',adjust,{passive:true});addEventListener('resize',adjust)}
 if(sky)frame=requestAnimationFrame(tick);
 cleanup=()=>{dead=true;cancelAnimationFrame(scrollFrame);removeEventListener('scroll',adjust);removeEventListener('resize',adjust);cancelAnimationFrame(frame);gfx?.dispose();old()}
}
render();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
