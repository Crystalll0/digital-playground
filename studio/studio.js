'use strict';
const $=s=>document.querySelector(s), shell=$('#shell'), screenBox=$('#screen');
const prefs={get(k){try{return localStorage.getItem('studio-'+k)}catch{}},set(k,v){try{localStorage.setItem('studio-'+k,v)}catch{}}};
const lang=new URLSearchParams(location.search).get('lang');
const requested=(lang||prefs.get('lang')||navigator.language||'en').toLowerCase();
let locale=/^(tw|tc|yue|zh[-_](hant|tw|hk|mo))/.test(requested)?'zh-Hant':/^(zh|cn|sc)/.test(requested)?'zh':'en';
let cn=locale!=='en', still=(prefs.get('motion')|| (matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'on'))==='off';
const t=(en,zh)=>cn?zh:en, num=i=>String(i).padStart(2,'0');
const tradMap={"门":"門","织":"織","验":"驗","业":"業","队":"隊","专":"專","与":"與","传":"傳","播":"播","内":"內","写":"寫","简":"簡","万":"萬","与":"與","专":"專","业":"業","东":"東","丢":"丟","两":"兩","个":"個","丰":"豐","为":"為","么":"麼","义":"義","乐":"樂","习":"習","书":"書","买":"買","于":"於","云":"雲","产":"產","仅":"僅","从":"從","仓":"倉","仪":"儀","们":"們","价":"價","众":"眾","优":"優","会":"會","传":"傳","体":"體","侧":"側","储":"儲","兑":"兌","关":"關","兴":"興","内":"內","册":"冊","写":"寫","决":"決","况":"況","减":"減","几":"幾","击":"擊","则":"則","刚":"剛","创":"創","删":"刪","别":"別","剧":"劇","务":"務","动":"動","势":"勢","区":"區","协":"協","单":"單","占":"佔","却":"卻","厅":"廳","历":"歷","压":"壓","厨":"廚","参":"參","双":"雙","发":"發","变":"變","叙":"敘","叠":"疊","叶":"葉","号":"號","后":"後","吗":"嗎","听":"聽","启":"啓","员":"員","响":"響","唤":"喚","团":"團","园":"園","围":"圍","国":"國","图":"圖","圆":"圓","圣":"聖","场":"場","块":"塊","墙":"牆","声":"聲","处":"處","备":"備","复":"復","够":"夠","头":"頭","奖":"獎","妆":"妝","娱":"娛","学":"學","宝":"寶","实":"實","宠":"寵","审":"審","宾":"賓","对":"對","寻":"尋","导":"導","将":"將","尽":"盡","层":"層","属":"屬","币":"幣","师":"師","帘":"簾","带":"帶","帧":"幀","帮":"幫","干":"乾","并":"並","广":"廣","库":"庫","应":"應","开":"開","异":"異","弃":"棄","张":"張","弹":"彈","强":"強","归":"歸","当":"當","录":"錄","彻":"徹","征":"徵","径":"徑","忆":"憶","态":"態","总":"總","悬":"懸","惊":"驚","愿":"願","戏":"戲","战":"戰","户":"戶","扩":"擴","扫":"掃","扰":"擾","抠":"摳","抢":"搶","护":"護","报":"報","担":"擔","拟":"擬","拢":"攏","择":"擇","挡":"擋","挥":"揮","换":"換","据":"據","携":"攜","摄":"攝","摆":"擺","摇":"搖","摊":"攤","敛":"斂","数":"數","斗":"鬥","断":"斷","无":"無","旧":"舊","时":"時","昵":"暱","显":"顯","晋":"晉","晓":"曉","暂":"暫","术":"術","机":"機","杂":"雜","权":"權","杆":"桿","条":"條","来":"來","构":"構","标":"標","栏":"欄","树":"樹","样":"樣","档":"檔","梦":"夢","检":"檢","橱":"櫥","欢":"歡","残":"殘","毕":"畢","氢":"氫","汤":"湯","沉":"沈","没":"沒","泄":"洩","泽":"澤","浅":"淺","测":"測","浏":"瀏","浓":"濃","涡":"渦","渐":"漸","渗":"滲","滚":"滾","满":"滿","滤":"濾","潜":"潛","灯":"燈","灵":"靈","点":"點","烛":"燭","烧":"燒","热":"熱","状":"狀","独":"獨","猫":"貓","猬":"蝟","环":"環","现":"現","电":"電","画":"畫","畅":"暢","盖":"蓋","盗":"盜","盘":"盤","着":"著","矿":"礦","码":"碼","础":"礎","硕":"碩","确":"確","礼":"禮","离":"離","种":"種","积":"積","称":"稱","稳":"穩","竞":"競","笔":"筆","筛":"篩","筹":"籌","签":"簽","简":"簡","篮":"籃","类":"類","粤":"粵","紧":"緊","红":"紅","级":"級","纪":"紀","纳":"納","纸":"紙","纹":"紋","线":"線","练":"練","组":"組","细":"細","终":"終","绍":"紹","经":"經","绑":"綁","结":"結","绕":"繞","绘":"繪","给":"給","络":"絡","统":"統","继":"繼","绩":"績","续":"續","绽":"綻","绿":"綠","缎":"緞","缓":"緩","编":"編","缘":"緣","缩":"縮","网":"網","职":"職","联":"聯","肤":"膚","胶":"膠","脑":"腦","脚":"腳","脸":"臉","腾":"騰","艺":"藝","节":"節","范":"範","荐":"薦","荣":"榮","获":"獲","营":"營","萨":"薩","蓝":"藍","虚":"虛","虫":"蟲","虽":"雖","蜡":"蠟","衔":"銜","补":"補","衬":"襯","装":"裝","见":"見","观":"觀","规":"規","视":"視","览":"覽","觉":"覺","触":"觸","誉":"譽","计":"計","订":"訂","认":"認","让":"讓","训":"訓","议":"議","讯":"訊","记":"記","讲":"講","许":"許","设":"設","访":"訪","证":"證","评":"評","识":"識","词":"詞","译":"譯","试":"試","询":"詢","该":"該","详":"詳","语":"語","误":"誤","说":"說","请":"請","读":"讀","课":"課","调":"調","谜":"謎","谢":"謝","负":"負","责":"責","败":"敗","账":"賬","质":"質","购":"購","贴":"貼","资":"資","赛":"賽","轨":"軌","转":"轉","轮":"輪","轻":"輕","载":"載","较":"較","辅":"輔","辑":"輯","输":"輸","边":"邊","达":"達","迁":"遷","过":"過","运":"運","还":"還","这":"這","进":"進","远":"遠","连":"連","迟":"遲","迹":"跡","适":"適","选":"選","递":"遞","逻":"邏","邮":"郵","采":"採","释":"釋","针":"針","钉":"釘","钥":"鑰","钮":"鈕","铰":"鉸","银":"銀","铺":"鋪","链":"鏈","销":"銷","锁":"鎖","错":"錯","锦":"錦","键":"鍵","镜":"鏡","长":"長","闭":"閉","问":"問","闯":"闖","间":"間","阅":"閱","队":"隊","阴":"陰","阶":"階","际":"際","陈":"陳","险":"險","随":"隨","隐":"隱","难":"難","静":"靜","页":"頁","顶":"頂","项":"項","顺":"順","顾":"顧","顿":"頓","预":"預","领":"領","频":"頻","颗":"顆","题":"題","颜":"顏","额":"額","风":"風","飘":"飄","飞":"飛","饭":"飯","饰":"飾","饼":"餅","馆":"館","馈":"饋","驱":"驅","驻":"駐","验":"驗","鲜":"鮮","鸟":"鳥","鸡":"雞","黄":"黃","齐":"齊","龟":"龜"},regional={"未完待续":"未完待續","可通过此号码添加微信":"可透過此號碼加入微信好友","邮箱":"電郵","请手动复制":"請手動複製","复制":"複製","标准":"標準","准":"準","访谈":"訪談","谈":"談","策划":"策劃","余款":"餘款","演示文稿":"簡報","兼容":"相容","信息流":"動態消息","模板":"範本","参与":"參與","贴图":"貼圖","模特图":"模特兒圖片","选字":"選字","游戏":"遊戲","游玩":"遊玩","试玩":"試玩","旅游":"旅遊","后期":"後期","用户":"用戶","搜索":"搜尋","支持":"支援","通过":"透過","添加":"加入","点击":"點擊","创建":"建立","默认值":"預設值","按钮":"按鈕","文案":"文案","录制":"錄製","影片剪辑":"影片剪輯","视频":"影片","屏幕":"螢幕","屏保":"螢幕保護","全屏":"全螢幕","摄像头":"鏡頭","摄像机":"攝影機","简历":"履歷","文件夹":"資料夾","文件":"檔案","内存":"記憶體","软件":"軟件","程序":"程式","进度条":"進度列","信息":"資訊","界面":"介面","链接":"連結","激活":"啟用","设置":"設定","默认":"預設","反馈":"回饋","鼠标":"滑鼠","加载":"載入","登录":"登入","注册":"註冊","图标":"圖示","保存":"儲存","导出":"匯出","导入":"匯入","打印":"列印","菜单":"餐牌","照片":"相片","数字礼物":"數碼禮物","在线":"線上","服务器":"伺服器","缓存":"快取","算法":"演算法","变量":"變數","代码":"程式碼","联系我":"聯絡我","网飞":"Netflix","奈飞":"網飛","汇报":"匯報","制作":"製作","重复":"重複","复盘":"回顧","实时":"即時","一只":"一隻","里面":"裏面","这里":"這裏","里":"裏","周末":"週末","日历":"日曆","日历里":"日曆裏","头发":"頭髮","发布":"發佈","冲突":"衝突","着":"着","干扰":"干擾","出租车":"的士","布局":"佈局","补丁":"修補程式","质量":"質素","标志":"標誌","联系":"聯絡","单击":"按一下","双击":"按兩下","打印照片":"沖印相片","制作人":"製作人","移动端":"流動版","音频":"音訊","卡顿":"停頓","文档":"文件","回放":"重播","模块":"模組","工具栏":"工具列","选项卡":"分頁","机子":"機","新建":"新增","交互":"互動","菜单栏":"選單列","合作伙伴":"合作夥伴","菜单快照":"餐牌快照","设计文档":"設計文件","墨迹":"墨跡","只要":"只要","开发者":"開發者","一张":"一張","表格":"表格","照相机":"相機","访问":"瀏覽","复用":"重用","恢复":"恢復","构建":"建立","退出":"離開","薯饼":"薯餅","生日":"生日","系数":"係數","系统":"系統","咨询":"諮詢","获取":"取得","包裹":"包裹","毛孩子日历":"毛孩子日曆","行迹":"行跡"};
const regionalPattern=new RegExp(Object.keys(regional).sort((a,b)=>b.length-a.length).join('|'),'g');
function localize(markup){
 if(locale!=='zh-Hant')return markup
 return markup.replace(/[\u3400-\u9fff]+/g,word=>word.replace(regionalPattern,term=>regional[term]).replace(/./g,c=>tradMap[c]||c)).replaceAll('data-lang="zh" aria-label="簡體中文"','data-lang="zh" aria-label="简体中文"').replaceAll('title="簡體中文"', 'title="简体中文"').replaceAll('lang="zh-Hans">簡<','lang="zh-Hans">简<')
}
function switcher(){
 return '<div role="group" class="langs" aria-label="'+t('Language','语言')+'">'+[['en','English','EN'],['zh','简体中文','简'],['zh-Hant','繁體中文','繁']].map(([code,label,short])=>'<button data-lang="'+code+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+(locale===code)+'" lang="'+(code==='zh'?'zh-Hans':code)+'">'+short+'</button>').join('')+'</div>'
}
const mail=contactInfo.email||'crystal.chen04@outlook.com';
const link=(url,txt,cl='btn')=>'<a target="_blank" rel="noopener" href="'+url+'" class="'+cl+'">'+txt+' ↗</a>';
const icon='<svg aria-hidden="true" class="flower" viewBox="-50 -50 100 100">'+Array.from({length:12},(_,i)=>'<ellipse rx="5.8" ry="25.4" cy="-23.5" fill="currentColor" transform="rotate('+30*i+')"/>').join('')+'</svg>';
const triangle='<svg aria-hidden="true" class="tri" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>';
const pages=['home','motion','playground','about'], filters=['all','gesture','art','games','web','tools'];
const groups=[Array.from({length:16},(_,i)=>i),[0,1,2,3],[0,2,3,4],[5,6,14],[7,8,10,11,14,15],[6,9,10,12,13,15]];
const title=i=>i>=16?works[i].title:t(works[i].title,works[i].zh), tag=i=>t(works[i].tag,works[i].category);
const storage=document.currentScript?.src && (location.protocol==='https:'||location.protocol==='http:') ? new URL('.',document.currentScript.src).href : './';
const sharp=i=>['16','17','18','19','0','4'].includes(String(i));
const art=i=>i===8?storage+'micro/encore.webp':i===1?storage+'micro/coast.webp':sharp(i)?storage+'hd/'+i+'.jpg':i==='reel'?storage+'assets/screen-play.jpg':storage+'assets/p'+i+([1,2,3,4,6,10,12,13].includes(i)?'.png':i===14||i===15?'.svg':'.jpg');
const resumeRoot=location.protocol==='file:'?'./':'https://yueruchen.online/';
const biography=resumeRoot+'crystal-resume-2026.mp4',bioPoster=resumeRoot+'crystal-resume.jpg',bioPreview=resumeRoot+'crystal-resume-preview.mp4';
const portable={9:'paper',10:'atlas',12:'prologue'};
const projectURL=i=>portable[i]?storage+'local/'+portable[i]+'.html?lang='+locale:i===6?storage+'lunch.html?lang='+locale:works[i].url+(i<5?'?lang='+(locale==='zh-Hant'?'zh-TW':locale):i===13?(locale==='en'?'en.html':locale==='zh-Hant'?'zh-hant.html':''):'');
const movie=i=>i==='reel'?resumeRoot+'screen-play-v5.mp4':storage+'media/'+i+'.mp4?v=2';
const pic=(i,lazy=false)=>`<img src="${art(i)}" alt="" ${lazy?'loading="lazy"':''} draggable="false">`;
const route=i=>'#work/'+works[i].slug;
const clipTimes={16:'00:30',17:'00:17',18:'00:29',19:'00:51',reel:'00:44'};
const launch=(i,label,cl='btn lime')=>`<button class="${cl}" data-open="${i}">${label}</button>`;
let view='',filter=0,id=-1,scrollMap=new Map(),cleanup=()=>{},story=null;
// Refresh only a mismatched stylesheet on the original entry page.
if(document.currentScript && location.protocol==='https:'){
 const sheet=document.querySelector('link[rel="stylesheet"][href*="studio.css"]');
 if(sheet&&getComputedStyle(document.documentElement).getPropertyValue('--studio-release').trim()!=='r50'){
  const fresh=sheet.cloneNode();fresh.href=storage+'studio.css?rev=20270101-r50';
  fresh.onload=()=>{sheet.remove();fitTitles()};fresh.onerror=()=>fresh.remove();sheet.after(fresh);
 }
}
function fitBar(){
 document.documentElement.classList.toggle('compact',scrollY>40);
}
addEventListener('scroll',fitBar,{passive:true});
function topbar(active){
 const labels=cn?['首页','动态作品','互动实验','关于我']:['Home','Motion','Playground','About'];
 return `<header class="mast">
 <a href="#home" class="wordmark" aria-label="${t('Yueru Chen · Home','陈玥如 · 首页')}"><svg viewBox="24 48 75 56" aria-hidden="true"><g fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".6" stroke-linejoin="round"><path d="M27 74Q34 73 39 70C39 63 45 53 50 51C56 49 54 57 52 60Q48 67 42 71Q41 78 46 75L57 69L57 72Q50 75 45 79Q39 83 39 72Q34 74 27 74ZM42 68Q52 60 51 54Q46 56 42 68Z"/>
<path d="M50 74L61 66Q63 65 62 68L58 74Q62 73 69 66Q73 64 71 69L67 78L78 69L79 71L66 82Q59 96 47 101Q48 92 63 81L67 71C59 78 51 81 56 73L58 71L51 75ZM51 96Q57 93 61 85Q54 90 51 96Z"/>
<path d="M68 77Q74 72 77 66Q79 64 80 68L85 63Q87 62 89 65Q91 69 96 69Q90 71 86 66Q83 66 78 74L74 77L76 72L70 77Z"/>
</g></svg></a>
 <nav aria-label="${t('Main','主导航')}">${pages.map((p,j)=>`<a href="#${p}" ${active===j?'aria-current="page"':''}>${labels[j]}</a>`).join('')}</nav>
 <div class="tools"><button data-motion aria-label="${still?t('Enable animation','开启动效'):t('Pause animation','暂停动效')}" title="${still?t('Enable animation','开启动效'):t('Pause animation','暂停动效')}">${still?triangle:'<b>Ⅱ</b>'}</button>${switcher()}<a class="btn contact" href="#contact" ${view==="contact"?'aria-current="page"':""} aria-label="${t('Contact','联系我')}"><span>${t('Contact','联系我')} ↗</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/></svg></a></div></header>`;
}
const lineup=[[16,'#ff5834','#ffad39'],[0,'#ff75ab','#ffc4b6'],[17,'#6942ff','#36d6ff'],[18,'#ff9a31','#ffdd92'],[4,'#9086ff','#aadfff']];
const rotationOrder=[...lineup.map(a=>a[0]),8,2,19,5,1,7,9,10,11,3,6,12,13,14,15];
function strip(){
 const cards=rotationOrder.map((i,k)=>{
  const poster=cover(i,k>=5);
  return `<a href="${route(i)}" class="feature" style="--hue:${lineup[k%5][1]}" data-clip="${i}"><div class="thumb">${poster}</div><div><small>${tag(i)}</small><strong>${title(i)}</strong></div></a>`
 }).join('');
 return '<div class="workBelt" role="group" aria-label="'+t('Browse all 20 works','浏览全部 20 件作品')+'">'+cards+'</div>'
}
function conveyor(){
 const band=$('.workBelt');
 if(!band||still)return;
 const lead=band.firstElementChild;
 const copies=Array.from(band.children).slice(0,6).map(item=>{
  const copy=item.cloneNode(true);copy.tabIndex=-1;copy.setAttribute('aria-hidden','true');band.append(copy);return copy
 });
 let cycle=0,offset=0,last=0,hover=false,pressed=false,until=0,visible=true,frame=0;
 function measure(){
  cycle=copies[0].offsetLeft-lead.offsetLeft;
  offset=band.scrollLeft
 }
 function delay(){until=performance.now()+1900}
 band.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
 band.addEventListener('pointerleave',()=>{hover=false;pressed=false});
 band.addEventListener('pointerdown',()=>{pressed=true;delay()});
 for(const n of ['pointerup','pointercancel','touchend'])band.addEventListener(n,()=>{pressed=false;delay()},{passive:true});
 band.addEventListener('wheel',delay,{passive:true});
 band.addEventListener('touchmove',delay,{passive:true});
 const ro=window.ResizeObserver?new ResizeObserver(measure):null;
 ro?.observe(band);measure();
 function tick(now){
  const dt=Math.min(55,now-last);last=now;
  if(visible&&!screenBox.open&&!document.hidden&&cycle&&!hover&&!pressed&&now>until&&!band.querySelector(':focus-visible')){
   if(Math.abs(band.scrollLeft-offset)>1)offset=band.scrollLeft;
   offset=(offset+dt*Math.max(.015,Math.min(.036,cycle/170000)))%cycle;
   band.scrollLeft=offset
  }
  frame=requestAnimationFrame(tick)
 }
 const io=window.IntersectionObserver?new IntersectionObserver(([e])=>{visible=e.isIntersecting}):null;
 io?.observe(band);frame=requestAnimationFrame(tick);
 const prior=cleanup;cleanup=()=>{cancelAnimationFrame(frame);ro?.disconnect();io?.disconnect();prior()}
}

function home(){return `<main class="home typeHome"><div class="haloRoom" aria-hidden="true"></div>
 <div class="intro"><small class="acid kicker"><span>${t('Welcome to my portfolio','欢迎来到我的作品集')}</span></small>
 <h1 class="letters latin" aria-label="Crystal Chen"><span>CRYSTAL</span> <span>CHEN</span></h1>

 <div class="actions"><button class="btn lime reelNow" data-open="reel" aria-label="${t('Play Demo Reel','播放 Demo Reel')}">${triangle}Demo Reel</button><a class="btn smoke" href="#playground">${t('Playground','进入互动实验')} ↗</a></div></div>
 <section class="rotation"><div class="caption"><small>${t('IN ROTATION','正在展映')}</small><small>01 — 20</small></div>
 <a class="high" href="#highlights">${t('Play highlights','播放精选')} →</a>
 ${strip()}</section></main>`}
function motion(){return `<main class="page"><div class="pageHead"><h1>${t("MOTION","动态作品")}</h1><small class="pink">( 04 )</small><a class="btn rose" href="#reels">${t('Reels','作品短片')} ↗</a></div>
 <section class="films">${[16,17,18,19].map(i=>`<a class="film" data-clip="${i}" href="${route(i)}"><div class="thumb">${pic(i)}</div><small>${num(i-15)}　 /　 ${tag(i)}　 ·　${clipTimes[i]}</small><strong>${title(i)}</strong><span class="play" aria-hidden="true">↗</span></a>`).join('')}</section>${endNote()}</main>`}
function lunchCover(){
 const cols=t([['Off site','Campus','Hung Hom','Whampoa'],['Noodles','Curry','Rice','Sweets'],['Z Café','The Forest','Z Canteen','U. Green'],['Ramen','Chicken rice','Pasta','Toast']],[['校外','校内','红磡','黄埔'],['汤粉','咖喱','粤式','甜品'],['Z Café','学生饭堂','Z 饭堂','U. Green'],['日式拉面','咖喱鸡饭','焗意粉','西多士']])
 return `<span class="slotBox"><span class="machine"><b>${t("WHAT’S FOR LUNCH?","今日食乜")}</b><span class="wheels">${cols.map((items,k)=>`<span><small>${t(['AREA','TYPE','PLACE','DISH'],['去边','食咩','边间','食乜菜'])[k]}</small><span class="window"><span class="roll" style="--col:${k}">${[...items,...items,...items].map(a=>`<span>${a}</span>`).join('')}</span></span></span>`).join('')}</span><b class="spinKey">${t("SPIN","拉！")}</b><i class="lever"><i></i></i></span></span>`
}
function cover(i,lazy=false){
 if(i===6)return `<span class="kinetic k6" aria-hidden="true">${lunchCover()}</span>`;
 if(scenes[i])return `<span class="kinetic drawn k${i}" aria-hidden="true">${i===1||i===3?`<img src="${storage}micro/${i===1?"coast":"sky"}.webp" alt="" draggable="false">`:pic(i,lazy)}<canvas data-demo="${i}"></canvas></span>`;
 if(i!==12&&i!==13)return pic(i,lazy);
 const layers=i===12?'<i class="checkGlow">✦</i>':'<i class="dateTick">✓</i><i class="dateTick second">✓</i><i class="dateTick third">♥</i>';
 return `<span class="kinetic k${i}" aria-hidden="true">${pic(i,lazy)}${layers}</span>`
}

// A small scene per cover. Only visible canvases run their own clock.
const scenes={1:[7.1,.39],3:[5.6,.645],7:[13,.09],9:[6,.8],10:[16,.1],11:[27.2,.077],14:[6,.72],15:[6.5,.49]};
let stopScenes=()=>{};
function mountScenes(){
 const nodes=Array.from(shell.querySelectorAll('canvas[data-demo]'));
 if(!nodes.length)return;
 let alive=true,raf=0;
 const running=new Set();
 const tick=now=>{
  raf=0;if(!alive||document.hidden||screenBox.open)return;
  for(const s of running){
   if(now-s.last<(s.mini?49:31))continue;
   const dt=Math.min(67,now-s.last||0);s.last=now;
   if(s.seek!=null){s.p+=(s.seek-s.p)*Math.min(1,dt/90);if(now>s.until)s.seek=null}
   else s.p=(s.p+dt/s.time)%1;
   s.paint(s.p)
  }
  if(running.size)raf=requestAnimationFrame(tick)
 };
 function wake(){if(alive&&!raf&&running.size&&!document.hidden&&!screenBox.open)raf=requestAnimationFrame(tick)}
 const states=new Map();
 function present(el,on){
  let s=states.get(el);
  if(!s){
   if(!on)return;
   const i=+el.dataset.demo,[duration,pose]=scenes[i];
   s={on,p:0,last:0,mini:!!el.closest('.feature'),time:duration*1000};states.set(el,s);
   const names=i===1?[storage+'micro/p1.webp',storage+'micro/coast.webp']:i===3?[storage+'micro/sky.webp']:i===11?['dog-bandana','tutu-prince','rabbit','bird-hat','guinea','hamster','hedgehog','snake-bow'].map(n=>storage+'micro/'+n+'.webp'):i===10?[art(i),storage+'micro/world.svg']:i===14||i===15?[]:[art(i)];
   const loadImage=src=>new Promise((yes,no)=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>yes(im);im.onerror=no;im.src=src});
   const loadSet=async()=>{
    if(i!==11)return Promise.all(names.map(loadImage));
    const subset=await Promise.all([names[0],names[1],names[4],storage+'micro/before.webp'].map(loadImage));
    const images=[subset[0],subset[1],null,null,subset[2],null,null,null,subset[3]];
    for(const j of [2,5,3,6,7])loadImage(names[j]).then(img=>{images[j]=img}).catch(()=>{});
    return images
   };
   loadSet().then(images=>{
    if(!alive)return;
    s.paint=makeScene(el,i,images);
    s.paint(still?pose:i===11?.023:.045);s.p=i===11?.023:.045;el.style.opacity='1';
    if(still)return;
    if(s.on){running.add(s);wake()}
    const parent=el.closest('[data-clip]');
    let startX;
    parent.addEventListener('pointermove',e=>{
     if(e.pointerType!=='mouse'||!s.on)return;
     if(startX===undefined){startX=e.clientX;return}
     if(Math.abs(startX-e.clientX)<6)return;
     const rect=el.getBoundingClientRect();s.seek=Math.min(.99,Math.max(0,(e.clientX-rect.left)/rect.width));s.until=performance.now()+840;
    });
    parent.addEventListener('pointerleave',()=>{startX=undefined;s.seek=null});
   }).catch(()=>{el.style.opacity='0'});
  }
  s.on=on;
  if(on&&s.paint&&!still){running.add(s);s.last=0;wake()}else running.delete(s);
 }
 const io=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>present(e.target,e.isIntersecting)),{rootMargin:'80px 0px'}):null;
 nodes.forEach(el=>io?io.observe(el):present(el,true));
 document.addEventListener('visibilitychange',wake);screenBox.addEventListener('close',wake);
 stopScenes=()=>{alive=false;cancelAnimationFrame(raf);io?.disconnect();for(const s of states.values())s.paint?.release?.();states.clear();running.clear();document.removeEventListener('visibilitychange',wake);screenBox.removeEventListener('close',wake)}
}
function makeScene(canvas,id,imgs){
 const c=canvas.getContext('2d',{alpha:false}),W=800,H=500,A=Math.PI*2,{sin,cos,sqrt,abs,floor,min,max}=Math;
 const px=Math.min(1.5,Math.max(canvas.closest('.feature') ? .26 : .8,canvas.clientWidth*(window.devicePixelRatio||1)/W));
 canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 const clamp=a=>max(0,min(1,a)),ease=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q)},beat=(t,a,b,d,e)=>ease(a,b,t)*(1-ease(d,e,t)),rand=k=>(sin(k*127.1+91.7)*43758.5453%1+1)%1;
 const fill=v=>c.fillStyle=v,box=(x,y,w,h,col,r=0)=>{fill(col);if(!r)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}},
 disk=(x,y,r,col)=>{if(r<=0)return;c.beginPath();c.arc(x,y,r,0,A);fill(col);c.fill()},
 line=(pts,col,width=1,closed=false)=>{c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));if(closed)c.closePath();c.strokeStyle=col;c.lineWidth=width;c.stroke()},
 poly=(pts,col)=>{if(!pts.length)return;c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(col){fill(col);c.fill()}else c.clip()},
 pen=(s,col,w)=>{const path=new Path2D(s);if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(path)}else{fill(col);c.fill(path)}},
 label=(s,x,y,size,col,font='600',align='center')=>{c.font=font+' '+size+'px '+(font.includes('italic')?'Georgia,serif':'DM,"PingFang SC",sans-serif');c.textAlign=align;c.textBaseline='middle';fill(col);c.fillText(localize(s),x,y)},
 stops=(g,cols)=>{cols.forEach((v,k)=>g.addColorStop(k/(cols.length-1),v));return g},
 grad=(x,y,X,Y,...cols)=>stops(c.createLinearGradient(x,y,X,Y),cols),rad=(x,y,r,...cols)=>stops(c.createRadialGradient(x,y,0,x,y,r),cols),
 at=(x,y,a,s,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()},
 glow=(x,y,r,col)=>at(x,y,0,r,()=>pen('M0 -1 Q.09 -.08 .89 0 Q.1 .1 0 1 Q-.08 .1 -.89 0 Q-.09 -.08 0 -1',col)),
 paper=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e},
 noise=paper(192,192),nc=noise.getContext('2d');
 for(let k=0;k<4100;k++){nc.fillStyle=k%2?'#fff2':'#1007141c';nc.fillRect(rand(k)*192,rand(k+5500)*192,1.3,1.3)}
 const grain=c.createPattern(noise,'repeat'),im=imgs[0];

 if(id===1){
  // The photo and its prints share a single crop and camera transform.
  const right=new Path2D('M354 -2 L656 -2 L656 113 Q600 150 565 217 L539 301 Q532 328 515 306 Q495 276 503 230 L512 176 Q511 130 456 120 Q400 104 279 118 L209 120 Q184 121 189 98 Q194 89 212 88 L335 68 Q328 48 347 38 L358 36 Q344 23 354 -2Z');
  const photo=paper(1000,625),ctx=photo.getContext('2d');
  ctx.drawImage(imgs[1],0,0,1000,625);
  const raw=ctx.getImageData(0,0,1000,625).data,L=new Float32Array(raw.length/4);
  for(let n=0;n<L.length;n++)L[n]=(raw[n*4]*.24+raw[n*4+1]*.65+raw[n*4+2]*.11)/255;
  const prints=[0,1,2].map(k=>{
   const d=paper(1000,625),b=d.getContext('2d'),rgb=b.createImageData(1000,625),buf=rgb.data;
   const cream=[255,244,203],pop=[248,57,25],ink=[35,17,66],gold=[255,215,0],sky=[0,183,229],rose=[254,36,120],mint=[111,255,174];
   for(let y=0;y<625;y++)for(let x=0;x<1000;x++){
    const n=y*1000+x,j=n*4,l=L[n],distance=abs(L[n+2]-L[n-2])+abs(L[n+2000]-L[n-2000]),dot=((x+y)%14-7)**2+((x-y+1008)%14-7)**2;
    let col;
    if(k===0)col=distance>.34||l<.18?ink:dot<78*(1-l)**1.35?pop:cream;
    if(k===1)col=distance>.36?ink:l<.29?ink:l<.6?(dot<18?rose:sky):dot<8?sky:gold;
    if(k===2)col=distance>.16?mint:l<.24?[24,9,64]:l<.46?[85,28,200]:l<.7?rose:l<.86?[255,113,34]:gold;
    buf[j]=col[0];buf[j+1]=col[1];buf[j+2]=col[2];buf[j+3]=255
   }
   b.putImageData(rgb,0,0);return d
  });
  // Rotate the upper-hand cutout for the opposite corner. Extend only the
  // wrist beyond the photograph, leaving every finger on one rigid plane.
  const hand=paper(840,552),g=hand.getContext('2d');
  g.translate(0,124);
  const cut=paper(652,428),cg=cut.getContext('2d');
  cg.clip(right);cg.drawImage(im,0,0,652,428);
  g.drawImage(cut,0,0);
  g.drawImage(cut,0,0,652,16,0,-124,652,124.5);
  g.drawImage(cut,621,0,31,428,651.5,0,188.5,428);
  g.drawImage(cut,621,0,31,16,651.5,-124,188.5,124.5);
  return p=>{
   const open=beat(p,.045,.315,.80,.97),snap=sin(ease(.306,.36,p)*Math.PI);
   const centerX=400+5*sin(p*A),centerY=250+3*sin(p*A*2);
   const scale=1.31,dx=49+157*open+2*snap,dy=34+93*open+2*snap;
   const x0=centerX-dx,x1=centerX+dx,y0=centerY-dy,y1=centerY+dy;
   const print=layer=>c.drawImage(layer,4*sin(A*p)-10,-6-5*cos(A*p),820,513);
   print(photo);
   if(open>.005){
    c.save();c.beginPath();c.roundRect(x0-10,y0-12,2*dx+20,2*dy+22,12);c.clip();
    c.globalAlpha=ease(.74,.99,open);print(prints[0]);
    for(let k=1;k<=2;k++){
     const wipe=ease(k===1?.425:.625,k===1?.505:.705,p);
     if(wipe>0){c.save();c.beginPath();c.rect(x0-14,0,(2*dx+28)*wipe,500);c.clip();print(prints[k]);c.restore()}
    }
    if(snap>.01){c.globalAlpha=.42*snap;box(0,0,800,500,'#ffffed')}
    c.restore()
   }
   const tilt=.03*(1-open);
   at(x1,y0,tilt,scale,()=>c.drawImage(hand,-510,-240));
   at(x0,y1,Math.PI-tilt*.8-.009,scale,()=>c.drawImage(hand,-510,-240));
  }
 }
 if(id===3){
  // Two wings share the same UVs along a jagged seam. Tension comes
  // before rupture. Each lip then curls out of the sheet toward the eye.
  const layer=paper(canvas.width,canvas.height),gl=layer.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,depth:true});
  let gpu=null;
  if(gl){
   const pr=gl.createProgram();
   function stage(type,code){const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);gl.attachShader(pr,shader);gl.deleteShader(shader)}
   stage(gl.VERTEX_SHADER,'attribute vec3 pt;attribute vec2 uv;attribute float light;varying vec2 tx;varying float br;void main(){float w=1.-pt.z/820.; gl_Position=vec4(pt.x/400.-1.,1.-pt.y/250.,-pt.z/420.,w);tx=uv;br=light;}');
   stage(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 tx;varying float br;uniform sampler2D sky;void main(){vec3 color=texture2D(sky,tx).rgb;gl_FragColor=vec4(color*br+vec3(.65,.84,1.)*max(br-1.0,0.)*.52,1.);}');
   gl.linkProgram(pr);
   if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    for(let [a,size,offset] of [['pt',3,0],['uv',2,12],['light',1,20]]){
     const ix=gl.getAttribLocation(pr,a);gl.enableVertexAttribArray(ix);gl.vertexAttribPointer(ix,size,gl.FLOAT,false,24,offset)
    }
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
    gpu=(buf,len)=>{gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,len),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,len/6);c.drawImage(layer,0,0,800,500)}
   }
  }
  const N=gpu?168:42,levels=gpu?[0,.008,.028,.065,.12,.20,.32,.50,.72,1]:[0,.025,.15,.42,1];
  const buf=new Float32Array(2*N*levels.length*6*6+4096);
  let count=0;
  function tri(a,b,d,shade){
   if(gpu){for(let pt of [a,b,d]){buf[count++]=pt[0];buf[count++]=pt[1];buf[count++]=pt[2];buf[count++]=pt[3]/800;buf[count++]=pt[4]/500;buf[count++]=pt[5]*shade}return}
   const [p,q,r]=[a,b,d].map(([x,y,z])=>[400+(x-400)/(1-z/820),250+(y-250)/(1-z/820)]);
   let sx=b[3]-a[3],sy=b[4]-a[4],tx=d[3]-a[3],ty=d[4]-a[4],det=sx*ty-sy*tx;if(abs(det)<.001)return;
   let [xx,yx]=p.map((v,i)=>((q[i]-v)*ty-(r[i]-v)*sy)/det),[xy,yy]=p.map((v,i)=>((r[i]-v)*sx-(q[i]-v)*tx)/det);
   let pts=[p,q,r];c.save();poly(pts.map(([x,y])=>[x+(x-(p[0]+q[0]+r[0])/3)*.026,y+(y-(p[1]+q[1]+r[1])/3)*.026]));
   c.save();c.transform(xx,yx,xy,yy,p[0]-xx*a[3]-xy*a[4],p[1]-yx*a[3]-yy*a[4]);c.drawImage(im,0,0,W,H);c.restore();
   let dark=1-(a[5]+b[5]+d[5])*shade/3;if(abs(dark)>.025){c.globalAlpha=min(.84,abs(dark));box(0,0,W,H,dark>0?'#041447':'white')}c.restore()
  }
  const edges=Array.from({length:N+1},(_,j)=>{
   const x=800*j/N,dx=x-400;
   return {x,dx,y:250-dx*.21+15*sin(dx*.041)+3.2*sin(j*1.78)+10*(rand(j)-.5),j}
  });
  const web=Array.from({length:10},(_,y)=>Array.from({length:15},(_,x)=>[x*55+rand(y*44+x)*52,y*47+rand(y+x*83)*47]));
  function tunnel(p){
   box(0,0,W,H,rad(414,267,340,'#02051c','#050939','#0a1c6a','#2da2ff'));
   c.save();c.translate(14*sin(p*A),11*cos(p*A));c.globalCompositeOperation='lighter';
   for(let y=1;y<web.length;y++)for(let j=1;j<web[y].length;j++){
    let a=web[y][j],b=web[y][j-1],d=web[y-1][j],k=rand(y+j*10);
    line([b,a,d,b],'rgba(58,135,255,'+(.33+.45*k)+')',1.3);
    disk(...a,1.5+k,'#6fcfff');if(k>.82)glow(...a,4+2*sin(p*A*3+j),'#d5faff')
   }
   c.restore()
  }
  const draw=p=>{
   const tension=beat(p,.06,.26,.27,.45),spread=beat(p,.245,.596,.69,.944),front=beat(p,.224,.502,.77,.96),relax=beat(p,.84,.94,.95,1);
   if(!front&&!tension&&!relax){c.drawImage(im,0,0,800,500);return}
   count=0;
   if(front)tunnel(p);else c.drawImage(im,0,0,800,500);
   for(let side of [-1,1]){
    let last;
    for(const {x,dx,y,j} of edges){
     const v=abs(dx)/356,behind=clamp(1-v),split=ease(-.02,.16,front*1.05-v)*sqrt(behind)*front;
     const local=split*(.86+.13*sin(j*.36+side)+.068*sin(j*.92)+.048*rand(j+side*781));
     const pull=spread*local,wr=sin(dx*.107+side)*.64+.36*cos(dx*.225);
     const row=levels.map((u,k)=>{
      const Y=y+u*((side>0?500:0)-y);
      const fall=(1-u)**2,grip=max(0,1-(dx*dx+(Y-238)**2)/63000)**3;
      const curl=Math.exp(-16*u),bend=sin(12*u)*Math.exp(-7*u);
      const pinch=(tension-.25*relax)*grip;
      const X=x+pinch*62+fall*pull*(side*25+wr*11-dx*.04)+split*curl*4*(rand(j+97)-.5);
      const dy=-41*pinch+side*(pull*(135*fall+12*wr*curl+39*bend)+split*curl*(4+rand(j+side)*5));
      const Z=95*pinch+pull*(39*fall+57*curl+24*wr*fall-68*bend);
      const shade=1+pinch*(dx*.0024+.21)+pull*(.12*wr*fall+.19*side*fall-.5*bend+.3*curl)+split*(k===0?.65:k===1?-.09:0);
      return [X,Y+dy,Z,x,Y,shade]
     });
     if(last)for(let k=1;k<levels.length;k++){
      const shade=1+pull*(rand(j*44+k)-.5)*(.23/(1+k*.3));
      tri(last[k-1],row[k-1],row[k],shade);tri(last[k-1],row[k],last[k],shade)
     }
     last=row
    }
   }
   for(let j=0;j<58;j++){
    let dx=(rand(10+j)-.5)*550,u=clamp((p-.258-abs(dx)*.00086-.085*rand(j))/.374);if(!u||u===1)continue;
    let dir=j%2?1:-1,r=(5+rand(j+30)*23)*sin(u*Math.PI)**.5;
    const x=400+dx+u*(rand(j+185)-.46)*223,y=250-dx*.21+dir*256*u+u*u*123,phi=u*(3+j%11),tilt=cos(11*u+j);
    const v=[[-1,-.4],[.9,-.7],[.25,1]].map(([a,b])=>[x+(a*cos(phi)-b*sin(phi)*tilt)*r,y+(a*sin(phi)+b*cos(phi)*tilt)*r,149+u*47,400+dx+a*r,250-dx*.21+b*r,1.1+tilt*.36]);
    tri(...v,1)
   }
   if(gpu)gpu(buf,count)
  };
  draw.release=()=>gl?.getExtension('WEBGL_lose_context')?.loseContext();return draw
 }
 if(id===7){
  const titles=t(['Crystal Ball','Six Lines','Fortune Sticks','Tea Leaves'],['水晶球','六爻问事','灵签问意','茶叶渍占卜']);
  const gold='#f6dba0',silk='#fff1db';
  return p=>{
   const f=p*4,k=floor(f),u=f-k,q=ease(.71,1,u);
   c.drawImage(im,0,-17,800,534);box(0,0,800,500,'#0f0827bf');
   for(let h=0;h<40;h++)glow(800*rand(h),500*rand(h+8),1+4*(.6+.4*sin(p*A*3+h)),gold);
   for(let n=-1;n<=2;n++){
    const index=(n+k+4)%4,x=n-q,dist=abs(x),z=.98-.21*dist;
    if(dist>1.6)continue;
    at(400+x*363,248+dist*50,.16*x,z,()=>{
     c.shadowColor='#09051d';c.shadowBlur=30;
     box(-177,-220,354,440,grad(0,-215,0,220,'#423056','#160f28','#39224e'),23);c.shadowBlur=0;
     c.beginPath();c.roundRect(-173,-216,346,432,20);c.clip();
     if(index===0){c.drawImage(im,-309,-222,618,412);box(-177,45,354,180,grad(0,46,0,178,'#12091c00','#160f2b'));disk(0,-41,108,rad(-18,-58,117,'#fff1fe66','#b68bf633','#cdb3ff00'));glow(72*cos(p*A*4),-62+60*sin(p*A*4),21,'#fff8e2')}
     else{
      disk(0,-35,156,rad(0,-35,155,'#b186bd44','#3d295800'));
      for(let h=0;h<48;h++){let a=h*A/48+p*A;disk(129*cos(a),-35+129*sin(a),h%4?1.25:2.9,gold)}
      if(index===1){
       for(let h=0;h<6;h++){
        let y=37-29*h,span=73*(n?1:ease(h*.065,.2+h*.065,u)),split=[0,1,1,0,1,0][h];
        if(span>0){box(-span,y,span*2,12,h===4?'#ed9a83':silk,2);if(split)box(-10,y,20,12,'#51375f')}
       }
      }
      if(index===2){
       const lift=beat(u,0,.44,.64,.85);
       for(let h=-4;h<=4;h++)at(0,50,h*.103+.04*sin(u*A*2)*(1-lift),1,()=>{
        const b=h===0?lift*71:7*sin(h*3);box(-7,-161-b,14,165,'#e0b275',5);box(-7,-158-b,14,31,'#b3313f');box(-6,-127-b,12,4,gold);if(h===0)glow(0,-105-b,7,'#381924')
       });
       box(-72,-56,144,132,grad(-72,0,72,0,'#661737','#d54d49','#77172d'),12);
       for(let y of [-54,-45,60,68])box(-72,y,144,3,gold);glow(0,9,32,gold)
      }
      if(index===3){
       c.beginPath();c.ellipse(94,-36,35,24,0,0,A);c.strokeStyle=silk;c.lineWidth=12;c.stroke();
       disk(0,-35,100,grad(-75,-90,85,36,'#fffbea','#be9576','#fbe9bf'));
       disk(0,-35,87,rad(0,-36,86,'#bc6a24','#7d390f','#34130a'));
       for(let h=0;h<66;h++){
        const a=h*1.91+p*A*4,r=18+rand(h)*62,to=ease(.1,.68,u);
        at((1-to)*r*cos(a)+to*60*sin(h)**3,-35+(1-to)*r*sin(a)-to*3.5*(13*cos(h)-5*cos(2*h)-2*cos(3*h)-cos(4*h)),a,1,()=>box(-5,-2,11,4,h%4?'#321a11':'#ecd694',2))
       }
      }
     }
     c.beginPath();c.roundRect(-164,-207,328,414,14);c.lineWidth=1.6;c.strokeStyle=gold;c.stroke();
     for(let h of [-1,1])glow(h*140,-181,9,gold);
     glow(0,113,10,gold);line([[-120,113],[-17,113]],gold);line([[17,113],[120,113]],gold);
     label(titles[index],0,157,cn?32:30,silk,cn?'600':'italic 500');
     if(dist)box(-176,-220,352,440,'rgba(12,6,29,'+min(.55,dist*.42)+')')
    })
   }
   box(0,0,800,500,grain)
  }
 }
 if(id===9){
  const dark='#364f46',desk='#e9ece8',stock='#fffaef',back='#d9c6b1';
  return p=>{
   const fold=beat(p,.08,.31,.57,.81),turn=cos(fold*Math.PI),cut=ease(.34,.51,p),hole=26*ease(.49,.505,p),a=clamp((p-.34)/.17)*A;
   box(0,0,W,H,desk);box(0,0,W,53,'#fdfdf8');line([[0,53],[W,53]],'#d2d4cf');
   box(37,17,20,20,dark);poly([[39,35],[55,35],[55,19]],'#fdfdf8');label('Paper Room',68,28,22,dark,'650','left');
   box(641,10,120,33,dark,7);label(t('Save project','保存项目'),701,27,15,'#fff');
   box(25,84,114,381,'#fcfcf7',14);
   for(let h=0;h<4;h++){
    const y=90+h*92,on=h===(p<.32?0:p<.55?1:p<.79?2:3),col=on?'#fff':dark;
    if(on)box(31,y,102,86,dark,11);
    at(82,y+30,0,1,()=>{
     if(h===1){for(let d of [-1,1]){disk(-11,d*7,6,col);disk(-11,d*7,3,on?dark:'#fff');line([[-6,d*5],[17,-d*10]],col,2.5)}}
     else pen(['M-16 10 H15 L0 -10 H-16 Z M0 -10 L-5 10','', 'M-16 10 H16 V-9 H-16 Z M0 -9 V10 M-8 0 H8 M5 -3 L9 0 L5 3','M-15 0 H15 M0 -15 V15 M-4 -11 L0 -15 L4 -11 M-4 11 L0 15 L4 11 M-11 -4 L-15 0 L-11 4 M11 -4 L15 0 L11 4'][h],col,2.3)
    });
    label(t(['Fold','Scissors','Unfold','Move'],['折叠','剪刀','展开','移动'])[h],82,y+62,16,col)
   }
   c.save();c.translate(458+66*fold,276);
   const half=(right,turned)=>{
    const x=right?0:-142;
    c.save();c.shadowColor='#1228212e';c.shadowBlur=13;c.shadowOffsetY=5;
    c.beginPath();c.rect(x,-196,142,392);if(hole){c.moveTo(x+71+hole,-68);c.arc(x+71,-68,hole,0,A)}
    fill(turned?back:stock);c.fill('evenodd');c.shadowBlur=0;c.shadowOffsetY=0;
    c.lineWidth=1;c.strokeStyle='#413c282b';c.stroke();
    box(x,-196,142,392,grad(x,0,x+142,0,right?'#46270512':'#46270500',right?'#46270500':'#46270512'));
    c.restore()
   };
   half(false,false);
   c.save();c.transform(turn,-.11*sin(fold*Math.PI),0,1,0,0);if(abs(turn)>.003)half(true,turn<0);c.restore();
   c.setLineDash([4,5]);line([[0,-196],[0,196]],'#978169');c.setLineDash([]);
   if(p>.316&&p<.555){
    c.beginPath();c.arc(-71,-68,26,0,a);c.strokeStyle=dark;c.lineWidth=2;c.stroke();
    at(-71+cos(a)*26,-68+sin(a)*26,a+Math.PI/2,1,()=>{for(let d of [-1,1]){disk(-15,d*7,7,dark);disk(-15,d*7,4,stock);line([[-8,d*6],[17,-d*9]],dark,3)}})
   }
   if(hole){const u=ease(.51,.86,p);disk(-71-191*u,-68+202*u,26,back);disk(-71-175*u,-68+210*u,26,stock)}
   if(p>.79){let v=ease(.8,.92,p);pen('M'+(-71-175*v)+' '+(-68+210*v)+' l9 31 6 -9 10 -2 z',dark)}
   c.restore();if(p>.93||p<.04)box(0,0,800,500,'rgba(233,236,232,'+(p>.93?ease(.93,1,p):1-ease(0,.04,p))+')')
  }
 }
 if(id===10){
  const N=400,R=N/2,M=1200,T=600,atlas=paper(M,T),m=atlas.getContext('2d'),sphere=paper(N,N),b=sphere.getContext('2d');
  m.drawImage(imgs[1],0,0,M,T);m.fillStyle='#00251c50';
  for(let x=0;x<M;x+=50)m.fillRect(x,0,1,T);
  for(let y=0;y<T;y+=50)m.fillRect(0,y,M,1);
  m.fillStyle=grain;m.fillRect(0,0,M,T);
  const src=new Uint32Array(m.getImageData(0,0,M,T).data.buffer),out=b.createImageData(N,N),rgb=new Uint32Array(out.data.buffer),uv=new Int32Array(N*N);
  for(let k=0;k<uv.length;k++){
   const x=((k%N)+.5-R)/R,y=(floor(k/N)+.5-R)/R;
   uv[k]=x*x+y*y>1?-1:floor(T*(.5+Math.asin(y)/Math.PI))*M+floor(M*(.5+Math.atan2(x,sqrt(1-x*x-y*y))/A))
  }
  const pins=[[-122,38],[-74,41],[-81,32],[-43,-23],[0,51],[12,42],[31,30],[77,28],[114,22],[139,36],[151,-34],[174,-37]];
  return p=>{
   c.drawImage(im,0,0,W,H);
   const offset=floor((p+.67)*M);
   for(let k=0;k<uv.length;k++){const e=uv[k];if(e!==-1)rgb[k]=src[e-e%M+(e%M+offset)%M]}
   b.putImageData(out,0,0);
   at(384,229,.24,1,()=>{
    const r=187;
    disk(0,0,r+3,'#3e321d');c.drawImage(sphere,-r,-r,2*r,2*r);
    disk(0,0,r,rad(-46,-69,265,'#ffffdc35','#fff9bd03','#00141ec4'));
    disk(0,0,r,rad(0,0,r,'#00192200','#00192200','#00192200','#07223090'));
    let prev=null;
    for(const [lon,lat] of pins){
     const u=lon*A/360-offset*A/M,v=lat*A/360;if(cos(u)<0){prev=null;continue}
     const x=r*cos(v)*sin(u),y=-r*sin(v);
     if(prev){c.strokeStyle='#b01820';c.lineWidth=2.7;c.beginPath();c.moveTo(...prev);c.quadraticCurveTo((x+prev[0])/2,(y+prev[1])/2-18,x,y);c.stroke()}
     prev=[x,y];disk(x+2,y+3,7,'#29190666');line([[x,y],[x-3,y-14]],'#822112',3);disk(x-3,y-12,8,rad(x-6,y-15,11,'#ffe0a0','#fd362a','#80091b'))
    }
   })
  }
 }

 if(id===11){
  const order=[0,1,2,5,3,6,7,4],slot=[1,7,5,0,2,3,4,6];
  const original=imgs[8],w=original.naturalWidth/4,h=original.naturalHeight/2;
  // Keep the full 4:5 portrait. Extend the soft colours behind the drapes.
  const backdrop=paper(18,14),bc=backdrop.getContext('2d');
  let previous;
  function drape(side,open,u){
   c.save();
   if(side){c.translate(800,0);c.scale(-1,1)}
   const hem=(t,y)=>t*(403-open*(y===0?159:y===1?238:186))+open*(1-t)*-25;
   const fold=t=>{
    const a=hem(t,0),b=hem(t,1),d=hem(t,2)+open*8*t*sin(u*A);
    c.beginPath();c.moveTo(-25,-4);c.lineTo(a,-4);
    c.bezierCurveTo(a-5,118,b+open*31,242,b,303);
    c.bezierCurveTo(b+open*22,356,d-8,439,d,504);c.lineTo(-25,504);c.closePath()
   };
   c.save();fold(1);c.shadowColor='#5423287a';c.shadowBlur=18;c.shadowOffsetX=side?-5:5;fill('#c38068');c.fill();c.restore();
   const shades=['#723248','#bc6675','#f3a895','#ffcfaf','#cf7880','#87334e'];
   for(let j=0;j<5;j++){
    const t=1-j/5;
    fold(t);
    const a=hem(t,0),b=hem(t,1),d=hem(t,2);
    c.save();c.clip();
    for(let n=0;n<2;n++){
     c.save();c.beginPath();c.rect(-26,n?302:-4,450,n?202:307);c.clip();
     const v=(n?d:a)-b,step=(n?202:307),slope=(n?-1:1)*v/step;
     const x=b,y=303,span=(hem(1,1)+25)*.215;
     box(-26,-5,460,514,grad(x-span,y-span*slope,x,y,...shades));c.restore()
    }
    c.restore()
   }
   fold(1);c.strokeStyle='#ffdf8b';c.lineWidth=4;c.stroke();
   c.save();fold(1);c.clip();
   box(-4,-4,420,510,grad(0,0,0,500,'#430f252c','#fff6c312','#6b1d3544','#ffdaae09','#51193257'));
   c.globalAlpha=.35;box(-4,-4,420,510,grain);c.restore();
   const tie=hem(1,1)-4;
   c.save();c.globalAlpha=ease(.37,.92,open);
   const rope=new Path2D('M-8 260 Q56 305 '+tie+' 298 Q'+(tie+12)+' 326 '+(tie+7)+' 359');
   c.strokeStyle='#834521';c.lineWidth=10;c.stroke(rope);c.strokeStyle='#ffce69';c.lineWidth=7;c.stroke(rope);
   c.strokeStyle='#fff2c1';c.lineWidth=2;c.stroke(rope);
   disk(tie,298,13,rad(tie-4,293,19,'#fffde0','#f8c251','#91461b'));
   at(tie+7,357,-.08,1,()=>{pen('M-6 0 Q-12 12 -15 39 Q0 47 15 39 Q12 12 6 0Z',grad(-14,0,14,0,'#af592c','#ffdb65','#fff1a6','#c77931'));disk(0,0,8,'#ffdf8b')});
   glow(tie-4,292,10+4*sin(A*u),'#fffee7');
   c.restore();c.restore()
  }
  return p=>{
   const f=(p%1)*8,k=floor(f),u=f-k,wear=ease(.25,.49,u),open=beat(u,0,.16,.87,1);
   const pet=order[k],index=imgs[pet]?pet:0,cell=slot[index];
   if(previous!==index){bc.drawImage(imgs[index],0,0,18,14);previous=index}
   c.drawImage(backdrop,0,-56,800,632);
   const photo=on=>{
    if(on)c.drawImage(imgs[index],200,0,400,500);
    else c.drawImage(original,(cell%4)*w+2,floor(cell/4)*h+2,w-4,h-4,200,0,400,500)
   };
   photo(wear===1);
   if(wear>0&&wear<1){
    const z=wear*704-102;
    c.save();c.translate(400,z);c.rotate(-.18);c.beginPath();c.rect(-270,-800,540,802);c.clip();c.rotate(.18);c.translate(-400,-z);photo(true);c.restore();
    c.save();c.translate(400,z);c.rotate(-.18);
    box(-250,-48,500,92,grad(0,-48,0,44,'#fff5cf00','#ffda87ac','#fffef1','#fff7cc00'));
    for(let i=0;i<18;i++)glow(-220+rand(i)*440,(rand(i+2)-.5)*100,5+rand(11*i)*12,'#ffffe0');
    c.restore()
   }
   for(let j=0;j<2;j++){
    c.save();if(j){c.translate(800,0);c.scale(-1,1)}
    box(158,0,106,500,grad(158,0,264,0,'#f4d9bc','#f3d9c5','#f4e0c098','#f9eacf00'));c.restore()
   }
   const sparkle=beat(u,.41,.54,.69,.84);
   if(sparkle>0){
    const accents=index===7?[[287,236,24],[327,251,23],[366,267,15],[349,293,11]]:[[274,126,19],[516,266,26],[541,222,12],[262,377,14]];
    for(const [a,b,r] of accents){
     const size=sparkle*r*(.82+.32*sin(42*u+b));
     disk(a,b,size*1.7,rad(a,b,1.7*size,'#fffde37d','#ffaf2500'));
     glow(a,b,size*1.23,'#e98c30');glow(a,b,size,'#fffef3')
    }
    if(index===7){
     c.save();c.globalAlpha=sparkle;
     const ribbon=new Path2D('M314 250 Q284 204 274 247 Q290 254 314 250 Q375 230 370 272 Q350 274 314 250 M308 252 Q274 274 259 299 M320 257 Q336 283 362 305');
     c.strokeStyle='#ba552d';c.lineWidth=2;c.stroke(ribbon);
     disk(316,252,8,rad(313,248,11,'#fffcea','#ffcd5b','#be5222'));glow(315,250,13+6*sin(42*u),'#ffffeb');c.restore()
    }
   }
   drape(0,open,u);drape(1,open,u)
  }
 }
 if(id===14){
  const lens=paper(240,240),lc=lens.getContext('2d');
  const tan='#f6db9e',ink='#18332c',red='#b93028';
  function fingerprint(x,y){
   at(x,y,.28,1,()=>{
    for(let j=0;j<14;j++){
     c.beginPath();c.ellipse(0,1,3+j*3.3,5+j*4,0,.3+j*.13,A+.03+j*.08);
     c.strokeStyle=ink;c.lineWidth=1.85;c.stroke()
    }
   })
  }
  return p=>{
   const q=beat(p,.1,.56,.79,.97),focus=beat(p,.52,.62,.76,.83);
   box(0,0,800,500,rad(397,240,476,'#365746','#172f28','#0a1815'));
   for(let k=0;k<35;k++)line([[0,k*17],[800,k*17-70]],'#efd6a110',1);
   c.save();c.setLineDash([3,7]);line([[26,22],[774,22],[774,478],[26,478],[26,22]],'#b8a176');c.restore(); 
   for(let [k,x,y,r] of [[0,174,172,-.14],[1,252,360,.12],[2,551,233,.1]]){
    at(x,y,r,k===2?1.45:1,()=>{
     c.shadowColor='#08120c99';c.shadowBlur=12;c.shadowOffsetY=9;box(-105,-93,210,187,'#eee1be',2);c.shadowColor='transparent';
     box(-95,-83,190,142,k===2?'#d2bf91':ink);
     if(k===0){
      disk(0,-13,52,tan);disk(0,-13,47,ink);
      for(let n=0;n<12;n++)disk(40*cos(A*n/12),-13+40*sin(A*n/12),2.6,tan);
      line([[-26,-32],[0,-13],[23,-39]],tan,4);disk(0,-13,4,tan)
     }else if(k===1){
      at(0,-13,-.54,1,()=>{disk(-40,0,25,tan);disk(-40,0,16,ink);line([[-18,0],[63,0]],tan,9);line([[42,1],[42,18]],tan,8);line([[57,1],[57,13]],tan,8)})
     }else{
      c.save();c.globalAlpha=.1+.9*focus;fingerprint(3,-9);c.restore();
      c.save();c.globalAlpha=1-focus;label('?',0,-7,102,red,'italic 700');c.restore()
     }
     box(-80,70,40,8,ink);box(-33,70,64,8,'#816d52');box(37,70,42,8,'#816d52');box(-105,-93,210,187,grain);
    })
   }
   let points=[[158,76],[256,268],[575,96]];
   c.save();let length=710*ease(.02,.58,p)*(1-ease(.81,.99,p));c.setLineDash([max(.001,length),999]);line(points,'#dd4e40',4);c.restore();
   for(const [x,y] of points){disk(x+1,y+5,12,'#270d0b6b');disk(x,y,12,rad(x-3,y-6,17,'#ffb789','#c32323','#4b110c'))}
   const ax=165+386*q,ay=154+60*q+152*sin(q*Math.PI);
   lc.drawImage(canvas,(ax-78)*canvas.width/800,(ay-78)*canvas.height/500,156*canvas.width/800,156*canvas.height/500,0,0,240,240);
   at(ax,ay,-.12,1,()=>{
    c.lineCap='round';line([[69,82],[160,193]],'#311916',32);line([[69,82],[154,185]],'#aa693c',19);line([[69,82],[100,119]],tan,23);
    disk(0,0,112,grad(-91,-81,101,102,'#8a5b29','#ffecb1','#77532a','#fff2c3'));
    disk(0,0,103,'#202e24');
    c.save();c.beginPath();c.arc(0,0,98,0,A);c.clip();
    c.save();c.rotate(.12);c.drawImage(lens,-100,-100,200,200);c.restore();
    if(focus>0){c.save();c.globalAlpha=focus;box(-102,-102,204,204,'#ead5a4');at(0,0,0,1.57,()=>fingerprint(0,0));c.restore()}
    disk(0,0,98,grad(-65,-83,79,72,'#fffadb96','#f2ffe506','#0a271c3d'));c.restore()
   });
   box(0,0,800,500,grain)
  }
 }
 if(id===15){
  const gold='#ffe19c',ink='#902449',ivory='#fff1cd',wine='#771f3e';
  function loop(x,y,r,col,width=1){c.beginPath();c.arc(x,y,r,0,A);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
  function sealMark(x,y,r,a=0){
   at(x,y,a,r,()=>{
    for(let j=0;j<8;j++)at(0,0,j*A/8,1,()=>pen('M0 -.12 Q-.39 -.6 0 -1 Q.39 -.6 0 -.12Z',gold));
    disk(0,0,.18,wine);disk(0,0,.11,gold)
   })
  }
  return p=>{
   const fold=beat(p,.108,.283,.715,.891),letter=beat(p,.279,.455,.57,.723),seal=1-beat(p,.041,.105,.891,.958),turn=cos(Math.PI*fold);
   const burst=sin(Math.PI*ease(.366,.67,p)),pressed=sin(Math.PI*ease(.915,.99,p));
   box(0,0,W,H,grad(60,0,680,500,'#aa3147','#f78670','#ffd2a1'));
   disk(400,245,217,grad(0,43,0,495,'#ffdf9e','#ffae83'));
   for(let j=0;j<3;j++)loop(400,245,222+j*8,'#ffe3a784',1.6);
   for(let j=0;j<35;j++){const a=A*j/35;glow(400+cos(a)*303,239+sin(a)*223,5+5*sin(j+p*A),gold)}
   for(let d of [-1,1])at(400+293*d,279,d*.32,1,()=>{
    pen('M0 108 Q-26 0 0 -103',gold,2);
    for(let j=0;j<6;j++)for(let s of [-1,1])at(-11,89-j*27,s*.82,1,()=>pen('M0 0 Q-14 -22 0 -40 Q13 -23 0 0Z',j%2?'#ffe6acb3':'#f9c28bb3'));
    glow(0,-113,17,ivory)
   });
   box(0,0,800,500,grain);
   c.save();c.translate(400,215);
   c.shadowColor='#55063080';c.shadowBlur=24;c.shadowOffsetY=14;box(-206,0,412,226,wine,8);c.shadowColor='transparent';
   function lid(back){
    const y=139*turn/(1-.22*sin(Math.PI*fold)),m=205+sin(Math.PI*fold)*11;
    const shape=[[-205,0],[205,0],[m*.06,y],[-m*.06,y]];
    c.save();c.shadowColor=back?'transparent':'#81274465';c.shadowBlur=7;c.shadowOffsetY=6;
    poly(shape,back?grad(0,-140,0,1,'#be4252','#681a3f'):grad(0,0,0,146,'#ffc9aa','#f68b83'));
    c.shadowColor='transparent';line(shape.slice(1).concat([shape[0]]),gold,2);
    line([[189,0],[8,y*.91],[-8,y*.91],[-189,0]],back?'#ffc885':'#be5060',1.4);
    c.restore()
   }
   if(turn<0)lid(true);
   // Clip the lower edge to the pocket, with the front planes always on top.
   c.save();c.beginPath();c.rect(-183,-213,366,430);c.clip();
   at(0,17-166*letter,0,1,()=>{
    c.shadowColor='#480e2c77';c.shadowBlur=11;box(-170,0,340,267,ivory,6);c.shadowColor='transparent';
    for(let j of [10,15]){c.lineWidth=1.6;c.strokeStyle='#b07336';c.strokeRect(-170+j,j,340-2*j,267-2*j)}
    for(let x of [-138,138])glow(x,35,10,ink);
    // Celestial motif and engraved rays
    for(let j=0;j<36;j++){let a=A*j/36,r=54+(j%3?1:16);line([[47*cos(a),91+47*sin(a)],[r*cos(a),91+r*sin(a)]],'#dc9342',1.45)}
    disk(0,91,42,ink);disk(-4,90,27,gold);disk(7,81,26,ink);glow(11,85,14,ivory);
    for(let d of [-1,1]){
     line([[73*d,91],[98*d,91]],'#cd8a43',1.4);glow(112*d,91,11,ink);
     for(let r of [0,1,2])disk((74+r*19)*d,120-r*30,2.6,'#d99854')
    }
    box(-170,0,340,267,grain)
   });
   c.restore();
   poly([[-206,0],[0,130],[206,0],[206,226],[-206,226]],grad(-200,160,200,120,'#e56771','#ca435d','#ff9690'));
   line([[-205,1],[0,130],[205,1]],'#ffddb1',2);
   c.save();c.shadowColor='#72193575';c.shadowBlur=9;c.shadowOffsetY=-2;
   poly([[-206,226],[-16,88],[16,88],[206,226]],grad(0,85,0,229,'#ffad8c','#f57a7b'));c.restore();
   line([[-205,225],[-16,88],[16,88],[205,225]],gold,2);
   line([[-175,211],[175,211]],'#a4374e',1);
   for(let d of [-1,1]){glow(109*d,190,8,gold);line([[96*d,190],[38*d,190]],gold,1.4)}
   if(turn>=0)lid(false);
   if(seal>0)at(0,122,-.2*(1-seal),seal+.1*pressed,()=>{
    c.shadowColor='#5c13158a';c.shadowBlur=6;c.shadowOffsetY=5;
    const pts=Array.from({length:66},(_,j)=>{let a=A*j/66,r=46+2*sin(a*7)+3*cos(a*4);return [cos(a)*r,sin(a)*r]});
    poly(pts,grad(-40,-36,29,32,'#ff644a','#98172f','#620d27'));c.shadowColor='transparent';
    disk(0,0,38,'#ef8157');disk(0,0,35,rad(-13,-9,44,'#db3730','#670a22'));loop(0,0,31,gold,1.3);
    sealMark(0,0,26);glow(-28,-26,13*pressed,ivory)
   });
   c.restore();
   for(let j=0;j<25;j++){
    const a=j*2.398,r=70+rand(j)*119,s=ease(.361,.674,p);
    glow(400+r*cos(a)*s*1.66,185+sin(a)*r*s-50*s,burst*(4+rand(j)*14),j%2?'#fff9db':gold)
   }
  }
 }
}

const versions=[[["2026-11-10","","V1.0",["手势控制花朵开合","Gesture-controlled blooming"],["建立夜色花朵舞台：张开手掌绽放、握拳闭合，挥手换花、捏合撒花瓣；提供鼠标和键盘替代操作。可导入单段花朵视频，以开放度控制播放帧，并提供视频制作提示词。","Built a nocturnal flower stage: open a palm to bloom, close a fist to retract, swipe to switch and pinch for petals. Mouse and keyboard alternatives are available. A single imported flower video can be scrubbed by openness; generation prompts guide video preparation."],"author",["希望不只体验一朵花：多段视频需要更方便地导入、切换和保存。","One flower was not enough: multiple videos needed easier importing, switching and persistence."],["把单视频入口扩展成可管理的多花花园，延长探索体验。","Turn the single-video entrance into a manageable multi-flower garden for longer exploration."]],["2026-11-10","","V1.1",["多花花园与本机保存","Multi-flower garden & local storage"],["支持一次拖入多个视频，加入花园列表、重命名、删除与本机保存。补充格式、时长及分辨率说明；最多采样 96 帧、长边 720px，并限制同时驻留内存的视频数量。","Added multi-video drag-and-drop, a garden list, renaming, deletion and local persistence. Documented formats, length and resolution. Sampling is capped at 96 frames and a 720px long edge, with a limit on simultaneously cached videos."],"author",["试用时，花朵大小、暗色背景残留和抢眼的标题会影响观看；需要让花本身成为主角。","Flower size, residual dark backgrounds and prominent headings competed with the experience."],["加强视频抠底与主体裁切，收敛标题层级，让花朵更突出。","Improve background removal and subject cropping; reduce heading prominence so the flowers lead."]],["2026-11-10","","V2.0",["花朵抠底与主体放大","Background removal & flower framing"],["将简单的黑底识别改为逐帧后处理：估算背景亮度、处理暗灰背景，按花朵范围裁切并采样强调色；让花朵更突出。同步缩小标题并改善花名显示。","Replaced simple black-background detection with per-frame processing: estimate background brightness, handle dark gray backgrounds, crop to flower bounds and sample an accent color. Flowers fill more of the stage; smaller headings and improved name display reduce visual competition."],"author",["除了导入自己的素材，还希望增加互动体验与花朵多样性。","Beyond custom imports, the experience needed more variety and ways to explore."],["提供内置花朵和可恢复的花园入口，优化加载，让用户更快开始探索。","Offer built-in flowers and a restorable garden, with loading improvements that make exploration easier."]],["2026-11-10","2026-11-11","V2.1",["内置花朵与渐进加载","Built-in flowers & progressive loading"],["当前试玩源码内置六组花朵序列，优先加载关键帧，并按当前选择调度解码；可恢复删除的内置花，保留自定义视频导入和花园管理。本条以可读取的当前试玩源码为依据；大型内嵌历史文件未完整读取，无法确定该组改进首次加入的日期。","The current playable source includes six flower sequences, key-frame-first loading and selection-prioritized decoding. Deleted built-ins can be restored, while custom imports and garden management remain. This stage is based on the readable current source; large embedded historical files could not be fully retrieved, so its introduction date is unknown."]],["2026-11-26","","V2.2",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["将繁体中文与英文加入语言选择，覆盖花园操作、手势说明与视频导入。","Added Traditional Chinese and English for garden controls, gesture instructions, and video import."]]],[["2026-11-10","","V1.0",["双手取景与人像滤镜","Two-hand framing & portrait filters"],["用双手拇指和食指组成取景框；框内人物呈现红色网点、蓝色抖动与热感噪点，背景可留白。提供颗粒大小、手部骨架与拍照保存。内容完全相同的两份源码合并记录。","Thumbs and index fingers define a frame. Portraits inside use red halftone, blue dithering and thermal noise, with a white background option. Added grain size, hand skeleton display and photo export. Two identical source files are counted once."],"author",["固定滤镜的变化不够丰富，希望能探索更多差异明显的画风。","The fixed filters offered too little variety; more distinct visual styles were needed."],["将固定效果改为可切换的风格系统，增加手势、键盘和按钮入口。","Replace the fixed treatment with selectable styles and gesture, keyboard and button controls."]],["2026-11-11","","V2.0",["六种可切换画风","Six selectable visual styles"],["从固定三段滤镜扩展为六种独立画风，包括水墨、油画与波普；支持双手捏合后张开、单手挥动、键盘和顶部按钮切换。加入背景留白开关与切换过渡。","Expanded the fixed three-part treatment into six selectable styles, including ink, oil paint and pop art. Switch by a two-hand pinch-and-release, a one-hand swipe, keyboard or top buttons. Added background control and style transitions."],"author",["既希望增加画风，也发现切换容易误触，需要更明确的触发动作。","More styles were wanted, while unintended switches called for a more deliberate trigger."],["扩展风格组合，用双手同时捏合后张开切换，减少偶然动作的干扰。","Expand the style collection and use a simultaneous two-hand pinch-and-release to reduce incidental switching."]],["2026-11-11","","V2.1",["八种风格与更明确的切换手势","Eight styles & clearer switching gestures"],["调整风格组合，新增霓虹、赛博故障、代码雨和热成像等效果；切换方式统一为双手同时捏紧后张开，保留 1–8 数字键及按钮操作，减少挥手造成的误切换。","Reworked the style collection with neon, cyber glitch, code rain and thermal effects. Gesture switching now uses a deliberate simultaneous two-hand pinch followed by release. Number keys 1–8 and buttons remain, avoiding incidental swipe changes."]],["2026-11-26","","V2.2",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文切换，覆盖开始页、滤镜、控制栏及摄像头提示。","Added Traditional Chinese and English across the start screen, filters, controls, and camera prompts."]]],[["2026-11-10","","V1.0",["粒子星云与基础手势","Particle nebula & core gestures"],["建立粒子星空：手掌推开、捏合吸引、握拳蓄力后释放爆发，双手拉出光束；提供鼠标模式，摄像头画面在本机处理。","Created a particle sky with palm repulsion, pinch attraction, charged fist-release bursts and a two-hand beam. Includes a mouse mode; camera frames are processed locally."],"design",["粒子互动之外，怎样让星空有可探索的空间层次？","Beyond particle interaction, how can the sky offer a sense of spatial exploration?"],["加入从宇宙网到原子的分层缩放与导航。","Introduce layered navigation from the cosmic web to an atom."]],["2026-11-10","","V2.0",["从宇宙网进入氢原子","From the cosmic web to an atom"],["加入宇宙网、旋涡星系、星团和氢原子四层场景及尺度导航。双手拉合缩放，捏合拖动旋转，握拳释放进入下一层；鼠标滚轮、双击和 Esc 提供替代操作。","Added cosmic web, spiral galaxy, star cluster and hydrogen-atom layers with scale navigation. Two-hand spacing controls zoom, pinch-drag rotates, and fist release enters the next layer. Wheel, double-click and Esc provide alternatives."],"design",["分层探索怎样保留原有的推开、漩涡、光束和爆发乐趣？","How can layered exploration retain the fun of repulsion, vortices, beams and bursts?"],["整合互动效果与穿越反馈，简化尺度标识并收起说明。","Integrate effects and travel feedback; simplify scale markers and make guidance collapsible."]],["2026-11-10","","V2.1",["恢复互动效果与收起式说明","Richer interaction & collapsible guidance"],["在分层探索中整合漩涡、光束、爆发和穿越反馈，双手连线可控制旋转。将尺度文字简化为圆点，说明面板可收起与重开；相同源码的两个文件合并计数。","Integrated vortex, beam, burst and travel feedback into layered exploration; the line between both hands also controls rotation. Simplified scale labels to dots and made guidance collapsible. Two identical files are counted once."],"design",["逐层跳转怎样变成更连续、可以反复深入的体验？","How can discrete layer jumps become a continuous, repeatable journey?"],["让手掌距离与开合驱动连续穿越，加入循环空间、拖尾和音景。","Use palm distance and openness for continuous travel, with looping space, trails and sound."]],["2026-11-10","","V2.2",["连续穿越与响应式音景","Continuous travel & reactive soundscape"],["改为可循环深入的五层粒子空间；手掌靠近镜头或慢慢张开可连续潜入，收回或握拳可浮出。加入声音开关与音景，保留漩涡、爆发和光束互动，并以粒子拖尾强化穿越感。","Reworked exploration into five looping particle layers. Move a palm toward the camera or slowly open a fist to travel inward; retract or close to return. Added a sound toggle and soundscape, retaining vortex, burst and beam interactions with particle trails."]],["2026-11-26","","V2.3",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖星云导航、手势说明及操作提示。","Added Traditional Chinese and English for nebula navigation, gesture instructions, and controls."]]],[["2026-11-10","","V1.0",["抓取、拉扯与画面愈合","Grab, stretch & heal"],["建立可抓取拉扯的画面：用拇指食指捏合或鼠标拖动撕开表面，露出线框粒子背景；支持一键修复及自动愈合。","Created a grabbable surface: pinch or mouse-drag to tear it and reveal a wireframe particle background. Added one-click repair and automatic healing."],"design",["除了示例画面，怎样让观众与自己的环境或素材互动？","Beyond a demo image, how can visitors interact with their surroundings or personal media?"],["加入实时摄像头、上传及拖放，并修正拖入提示的显示条件。","Add live camera input, uploads and file drops, with corrected drop-overlay behavior."]],["2026-11-10","","V2.0",["实时取景与自定义媒体","Live camera & custom media"],["加入实时取景、图片／视频上传和示例画面切换；文件可直接拖入。修正拖放遮罩只在文件拖入时显示，并在离开窗口或按 Esc 后收起，合并连续修正。","Added live camera input, image/video uploads and a demo source. Files can be dropped into the window. Fixed the drop overlay to appear only for file drags and dismiss on window exit or Esc; consecutive fixes are grouped."],"design",["不同尺寸的图片和视频怎样避免被不合适地裁切？","How can images and videos with different proportions avoid unwanted cropping?"],["加入完整比例、铺满和缩放控制，同时提供关闭摄像头的入口。","Add contain/cover and zoom controls, plus a camera-off action."]],["2026-11-10","","V2.1",["比例、缩放与摄像头控制","Framing, zoom & camera control"],["提供铺满裁剪、完整原比例和 30%–150% 缩放；上传媒体默认完整显示。加入关闭手势入口，停止识别时释放摄像头，并在关闭实时取景后回到示例。","Added cover/contain framing and 30%–150% zoom; uploads default to full-image display. Gesture tracking can be stopped, releasing the camera and returning live mode to the demo source."],"design",["手机上如何更自然地撕扯真实环境，同时减少遮挡与性能负担？","How can phone users tear their surroundings naturally with less obstruction and rendering load?"],["加入后置镜头、多指触控、安全区与折叠面板，并调整移动端渲染。","Add rear-camera selection, multitouch, safe areas and a collapsible panel; tune mobile rendering."]],["2026-11-10","","V2.2",["手机多指操作与前后镜头","Mobile multitouch & camera switching"],["加入多指同时撕扯、前后摄像头切换，手机默认后置镜头；修正画面比例和镜像映射。优化 iOS 视频可用性、移动端渲染负载、安全区与可收起面板。","Added simultaneous multitouch tearing and front/rear camera switching, defaulting to the rear camera on phones. Corrected aspect-ratio and mirror mapping; improved iOS video handling, mobile rendering load, safe areas and a collapsible panel."]],["2026-11-26","","V2.3",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖操作面板、媒体导入和摄像头提示。","Added Traditional Chinese and English for the control panel, media import, and camera prompts."]]],[["2026-11-09","","V1.0",["即兴绘画、草图生长与影像导出","Improvisation, growing sketches & export"],["建立三种视觉世界：点击或拖动生成流线，草图模式可沿预设轨迹生长。支持镜像／四重／六重对称、大小／速度／湍流、自定义配色、声音、快照和录制。“单文件版”仅新增网站图标，与目录版合并为同一功能阶段。","Created three visual worlds with tap/drag flow lines and a sketch mode that grows along drawn guides. Includes mirror/fourfold/sixfold symmetry, size/speed/turbulence, custom palettes, sound, snapshots and recording. The standalone copy only adds a favicon and is merged with the folder version."],"design",["切换语言时，画面容易看懂，世界设定和笔刷参数却需要逐项猜测。","The strokes explain themselves. The world descriptions and brush controls still need words."],["让画面说明和绘画控件跟随语言切换。","Localise world descriptions and drawing controls together."]],["2026-11-26","","V1.1",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖世界说明和绘画控件。","Added Traditional Chinese and English for world descriptions and drawing controls."]]],[["2026-10-28","","V1.0",["像素早餐店与可玩原型","Pixel diner & playable prototype"],["建立移动炸篮接取薯饼的基础循环，以早餐店场景、接取堆叠、漏接土豆泥与幽灵反馈呈现成功和失误；提供难度选择、回合结算与重玩。团队试用了共享原型，并记录土豆狗彩蛋体验。","Built the core basket-catching loop in a pixel diner, with accumulated catches, mash and ghost feedback for misses, difficulty selection, round results and replay. Internal team play confirmed access to the shared prototype and exposure to the potato-dog surprise."],"design",["基础接取已经可玩，怎样让回合中的选择与挑战更丰富？","The core catching loop was playable. How could each round offer more choices and challenge?"],["补充危险物、难度变化和清晰的倒计时与结算反馈。","Extend hazards, difficulty variation, countdown and result feedback."]],["2026-11-12","","V1.1",["完善单局挑战与反馈","Round challenges & clearer feedback"],["整理完整回合玩法：加入焦糊薯饼、炸弹、多档及自定义难度、加速、暂停、倒计时和成绩结算，让接取与躲避形成更明确的挑战。","Consolidated a complete round with burnt hash browns, bombs, preset and custom difficulties, acceleration, pause, countdown and results, giving catching and avoidance a clearer challenge."],"feedback",["11 月 12 日，外部玩家认为玩法完整但偏简单，皮肤差异主要体现在颜色，重复游玩的动力仍不足。","On November 12, external feedback described the game as complete but simple, with cosmetics differentiated mainly by color and limited motivation to replay."],["让金币跨局保留，通过商店和更鲜明的装扮增加积累与收藏目标。","Carry coins across rounds and use a shop and more recognizable cosmetics to create collection goals."]],["2026-11-15","","V1.2",["跨局金币与装扮收藏","Persistent coins & cosmetic collection"],["用本机保存的金币连接多次游玩，加入商店、购买与装备流程，扩充薯饼外观和场景选择，让单局成绩转化为持续积累与个性化收藏。","Connected repeat play through locally saved coins, a shop and purchase/equip actions. Expanded cosmetic and scene choices so individual rounds contribute to lasting progress and personalization."],"feedback",["11 月 15 日收到装备升级、自动接取与分阶段餐厅成长的建议；团队同时注意到更大的篮子也更容易接到危险物。","November 15 feedback proposed equipment upgrades, automated catching and staged restaurant progression. The team also noted that larger baskets could catch more hazards."],["探索生涯模式和多条升级路线，并扩展同屏双人与个性化玩法。","Explore Career progression and multiple upgrade paths, alongside same-screen multiplayer and personalization."]],["2026-11-17","","V2.0",["生涯升级与同屏双人","Career progression & same-screen play"],["整合餐厅生涯、装备升级和自定义体验，探索从街头摊位逐步晋升的成长路线；加入同屏对战与合作、像素头像和本机排行榜。团队记录了皮肤购买／装备问题的修复与复测，具体设备和复现细节尚未完整留存。","Integrated restaurant Career progression, equipment upgrades and customization, with advancement from a street stall. Added same-screen Versus and Co-op, pixel avatars and local rankings. The team reported a skin purchase/equip fix and retest, although device and reproduction details were not fully recorded."],"feedback",["11 月 16 日，Crystal 与 Renna 均发现购买后的皮肤没有明显应用；后续虽有修复记录，仍需要更完整地检查装备、显示与重新加载的一致性。","On November 16, Crystal and Renna both reported that purchased skins did not visibly apply. A later fix was reported, but equip state, rendering and reload persistence still needed clearer verification."],["整合完整商店与场景保存逻辑，统一多语言界面和动态提示，继续核对购买与装备流程。","Integrate the complete shop and scene persistence, localize interface and dynamic feedback, and continue checking purchase/equip behavior."]],["2026-11-19","","V2.1",["网页版整合与四语言切换","Integrated web release & four languages"],["发布整合后的网页版：六阶段餐厅生涯、四条升级路线、自动接取、磁力、厨师加成、完整商店及道具系统。支持英文、简体中文、繁体中文和意大利语，局内切换不重开；统一菜单、提示、计分与游玩指南，并保存手动场景选择。金币与排行榜均存于当前浏览器，同屏双人不属于联网对战。","Published the integrated web build with six Career kitchens, four upgrade tracks, automated catching, magnets, chef bonuses, the full shop and power-ups. English, Simplified Chinese, Traditional Chinese and Italian cover menus, feedback, scoring and the guide; switching languages does not restart a round. Manual scene choices persist. Coins and rankings stay in the current browser, and two-player modes share one screen."],"feedback",["11 月 26 日，玩家希望从手机主屏幕直接启动，并以全屏和独立游戏式流程游玩。","On November 26, a player suggested launching from the phone’s home screen and playing fullscreen with a dedicated game-app flow."],["制作独立 App 入口，以大厅、模式选择和适配屏幕的回合布局回应手机游玩需求。","Create a standalone App Edition with a lobby, mode selection and viewport-filling rounds for mobile play."]],["2026-11-30","","V3.0",["独立 App、大厅与音乐体验","Standalone App, lobby & background music"],["回应手机玩家反馈，发布可安装的独立 App 版：由大厅进入生涯闯关、单人经典、双人对战或双人合作，提供首次引导及支持设备上的全屏请求。加入四张像素模式封面、四款可解锁皮肤和独立本机存档；提供 PWA 安装与 Android 测试 APK 下载。网页版和 App 版加入 Suno 生成的《Hash Brown Jamboree》循环背景音乐，互动后播放，音乐与音效可分别控制。","Responded to mobile-player feedback with a standalone installable App Edition. A dedicated lobby leads to Career, Solo Classic, Versus or Co-op, with first-time guidance and a fullscreen request on supported devices. Added four pixel-art mode covers, four unlockable skins and separate local saves, with PWA installation and an Android test APK download. Both editions gained the Suno-generated looping track Hash Brown Jamboree, which starts after interaction and has a control separate from sound effects."]]],[["2026-11-08","","V1.0",["创建网站原型与抽选玩法测试","Website prototype & random meal picker"],["建立网站框架和转轮抽选原型，通过拉杆随机推荐用餐选择，并测试基础玩法与操作流程。","Built the website framework and a reel-based prototype that recommends meal options at random. Tested the core interaction and basic flow."],"author",["网站框架与抽选玩法已建立，但还不能自主筛选或查询，随机推荐之外缺少主动选择的方式。","The framework and random picker were in place, but there was no way to search or filter independently. Users needed a way to make their own choices alongside random recommendations."],["新增搜索与筛选页面，让用户按自己的需要查找菜式，自由选择用餐地点与食物。","Add a search-and-filter page so users can browse dishes and choose where and what to eat according to their preferences."]],["2026-11-09","","V2.0",["新增「搜菜式」与菜单快照","Dish search & menu snapshot"],["增加「搜菜式」页面，让用户通过搜索与筛选自主查找用餐选择；加入包含 47 家店、1,028 道菜的菜单快照，展示价格、地点及营业时间等信息。","Added a dish-search page for browsing meal options through search and filters. Introduced a menu snapshot covering 47 venues and 1,028 dishes, with prices, locations and opening hours."],"author",["「搜菜式」已支持主动查询，但抽选时仍无法锁定校内范围或某一类别，已确定的偏好会随抽选改变。","Dish search enabled deliberate browsing, but the random picker could not yet retain an on-campus preference or a chosen category. Each draw could change preferences that were already decided."],["为抽选增加锁定与筛选，保留已选条件；补充多语言切换，并通过抽选记录减少近期重复。","Add locks and filters to preserve chosen criteria, introduce language switching, and use draw history to reduce recent repeats."]],["2026-11-10","","V2.1",["多语言、抽选记录与锁定筛选","Languages, draw history & locking controls"],["增加简体中文、繁体中文和英文切换；加入抽选记录与清空功能，避开最近吃过的选择。抽选支持锁定与筛选，可限定校内／校外或指定类别，在保留选择条件的同时继续探索。","Added Simplified Chinese, Traditional Chinese and English. Introduced draw history and a clear-history control to help avoid recently chosen meals. Added locking and filtering to the random picker, allowing users to keep campus-area or category preferences while exploring other options."]]],[["2026-09-17","","V1.0",["创建网站初版","Build the initial website"],["深夜紫与月光银风格，适配电脑和手机；今日运势、幸运色与数字、水晶球、茶占、求签、龟甲、六爻与解梦；文字及兼容浏览器的语音输入。首次在线发布因证书超时失败，随后交付 Moonveil-Experience.html。","Purple and moon-silver styling for desktop and mobile; daily fortunes, lucky colors and numbers, crystal ball, tea reading, lots, turtle-shell divination, I Ching and dreams. Text and browser-supported voice input. Initial publication timed out on a certificate; Moonveil-Experience.html was delivered locally."],"design",["如何改善深色界面的可读性，并让占卜方式与解读内容更清楚？","How can a dark interface become more readable, with clearer divination choices and interpretations?"],["修正文字对比度与六爻布局，补充星盘、主题解读和连续追问。","Improve contrast and the hexagram layout; add astrology, themed interpretations and follow-ups."]],["2026-09-18","","V1.1",["可读性、星盘与六爻解读","Readability, astrology & I Ching"],["修正深色背景的文字、输入框与按钮对比度；新增行星落点、月相、顺逆行和观测方位；三个东方、三个西方入口及独立解梦。修复六行卦象、本卦与之卦；扩充十类主题、十二组象征、情境分支及保留结果的连续追问。此阶段为本地规则解读。","Improved text and control contrast; added planetary positions, lunar phases, retrograde status and viewing direction, with three Eastern and three Western entrances plus dreams. Fixed the six-line hexagram layout; expanded ten themes, twelve symbol groups, contextual branches and result-preserving follow-ups. Interpretation was rule-based at this stage."],"design",["在保留氛围的同时，怎样清楚呈现设计归属，又不让署名抢过内容？","How can authorship be clear without overpowering the atmosphere and content?"],["补充版权与使用说明，统一并缩小居中页脚。","Add credits and usage notes with a small, consistent, centered footer."]],["2026-09-24","","V1.2",["署名与页脚优化","Credits & footer refinement"],["加入 Yueru (Crystal) Chen 署名、版权与使用声明；页脚居中、对称留白，署名缩小至 12px，统一字体、字重和间距并移除显眼版本行。文件内版本标记：4.1 · 2026-09-24。","Added Yueru (Crystal) Chen credits, copyright and usage notes. Centered the footer with balanced spacing, 12px credits and consistent typography; removed the prominent version line. Internal file label: 4.1 · 2026-09-24."],"design",["规则解读如何更好地回应具体问题，同时保留抽取结果与追问上下文？","How can interpretations respond to specific questions while preserving draws and follow-up context?"],["接入后台 AI 文字解读，加入加载、错误与保留结果重试，并按占卜方式传递资料。","Integrate server-side AI text interpretation with loading, errors, result-preserving retries and method-specific context."]],["2026-10-27","2026-10-29","V2.0",["AI 文字解读","AI text interpretation"],["接入 OpenAI Responses API，为占卜、解梦和星盘加入文字解读及连续追问；保留原抽取与计算。加入加载、校验、失败提示及保留结果重试；密钥留在后台，按方式传递对应象征资料。未新增语音播放。版本 6 于 10 月 27 日上线实测；版本 7 当日保存，10 月 29 日 09:24 发布成功，合并计一次。","Integrated the OpenAI Responses API for divination, dreams and astrology with text follow-ups, preserving draws and calculations. Added loading, validation, errors and retries that keep results. Keys stay server-side; each method receives its own symbols. No voice playback added. Platform 6 was tested live October 27; platform 7 was saved then and published October 29 at 09:24. Counted as one round."]],["2026-11-26","","V2.1",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文界面，并提供语言切换入口。","Added Traditional Chinese and English interfaces and a language selector."]]],[["2026-09-24","","V1.0",["活动纪念珠与回忆收藏","Event charms & memory collection"],["围绕活动纪念手链建立设计预览、纪念珠绑定、日期／照片／文字回忆、到访打卡及积分兑换演示。支持三语、本机保存和备份导入导出，形成从现场经历到个人收藏的体验。","Built an event-bracelet concept with design previews, charm binding, dated photo/text memories, check-ins and a points/rewards demo. Three languages, local storage and backup import/export connect event experiences with a personal collection."],"design",["固定配色和纪念珠预览之外，怎样让用户更自由地表达自己的回忆？","Beyond fixed palettes and charm previews, how can users express their memories more freely?"],["加入自由串珠、珠数选择、文字定制、撤销与图片导出。","Add freeform bead editing, bead counts, text customization, undo and image export."]],["2026-09-24","","V2.0",["自由串珠与设计导出","Freeform bracelet editor & export"],["新增 10／12／14 珠编辑器与活动配色；支持拖入、交换、移除珠子，以及文字、成员、星座、场次和日期珠。加入撤销／重做、保存后重新编辑和 PNG 导出。","Added a 10/12/14-bead editor with event palettes. Drag, swap and remove beads; customize text, member, zodiac, session and date beads. Includes undo/redo, reopening saved designs and PNG export."],"design",["怎样让数码珠子更有水晶质感，并让反复搭配更顺畅？","How can digital beads feel more like crystals, while repeated editing stays fluid?"],["统一矿物纹理与导出效果，加入日夜模式和可关闭的确认提示。","Unify mineral textures and export rendering; add day/night modes and optional confirmation prompts."]],["2026-09-24","","V2.1",["水晶材质与日夜工作室","Crystal materials & day/night studio"],["使用矿物纹理与光泽表现水晶，下载图片采用同一材质；加入日夜模式及“更换搭配时不再提示”，保留撤销能力。内嵌纹理无需额外在线下载。","Rendered beads with mineral textures and highlights, shared by the exported design image. Added day/night modes and an option to skip design-change confirmations while keeping undo. Embedded textures require no additional online downloads."],"design",["怎样让署名清楚但不过于抢眼，并在手机与电脑上保持平衡？","How can attribution remain clear and discreet, with balanced desktop and mobile layouts?"],["加入设计声明，再缩小并居中页脚，统一字体和留白。","Add attribution and usage notes, then refine centered typography and spacing."]],["2026-09-24","","V2.2",["设计署名与页脚排版","Design credits & footer typography"],["加入 Yueru (Crystal) Chen 设计署名、使用声明和导出图片署名；随后将页脚改为居中、小字号及统一字体，并改善手机底部留白。同一轮署名及排版调整合并记录。","Added Yueru (Crystal) Chen design credits, usage notes and attribution on exported images. Refined the footer with centered small typography, consistent fonts and mobile bottom spacing. Credit and layout refinements form one round."]]],[["2026-10-20","2026-10-23","V1.0",["初始原型与纸艺操作","Initial prototype & paper tools"],["迭代折叠、裁剪后折痕、保存分类、回收站、胶水、翻面、吸附、三语、明暗主题与圆规裁剪；允许有效向外折叠。各功能具体完成日不确定。","Iterated folding, post-cut creases, saving/categories, trash, glue, flipping, snapping, three languages, themes and compass cuts. Allowed valid outward folds. Individual completion dates are unknown."],"design",["折叠与裁剪之外，怎样让作品更容易保存、理解和继续探索？","Beyond folding and cutting, how can creations become easier to preserve, understand and explore?"],["细化原型、基础操作说明及作品记录，让工具更完整。","Refine the prototype, basic instructions and project records."]],["2026-10-24","2026-10-26","V1.1",["完善纸艺原型并补充开发文档","Refine the paper prototype and development notes"],["细化原型并整理源码、本地运行说明、英文 README、PROCESS、Credits 和截图；教学板块介绍基础操作，作品教程待后续。上述提交准确时间未独立核实。","Refined the prototype and prepared source, local setup, English README, PROCESS, credits and screenshots. Teaching covers basic controls; project tutorials remain future work. Exact commit times were not independently checked."],"users",["四位参与者试用后，反馈集中在确认提示、显示尺寸、纸层对齐，以及分层折叠、打结和自由裁剪的限制。","Four participants highlighted unclear confirmation, display size, layer alignment and limitations in layered folding, knots and freehand cutting."],["用七步实操引导解释操作，增加就近确认和显示设置，并探索有限的高级折剪原型。","Introduce a seven-step practice tour, nearby confirmation and display settings, alongside limited advanced prototypes."]],["2026-10-29","","V1.2",["修改纸艺操作与交互体验","Improve paper operations and interactions"],["欢迎页与七步实操教程：纸张、折叠确认、移动、裁剪、胶水、翻面、展开；可跳过／重看。新增纸旁确认、字号／辅助线／半透明设置、自由画线裁剪、单铰接纸面翻开及引导纸条结；后两项为有限原型。同轮初版及修订合并。","A welcome page and seven-step practice tour: paper, confirm folds, move, cut, glue, flip and unfold, with skip/replay. Added nearby confirmation, text/guide/transparency settings, freehand cuts, single-hinge unfolding and a guided strip knot; the last two are limited prototypes. Initial and revised implementations count once."],"design",["如果欢迎页语言并不熟悉，用户怎样找到切换语言的入口？","If visitors cannot read the welcome-screen language, how will they find the language selector?"],["固定并列显示简体、繁体和英文的语言名称。","Always display the selector label in Simplified Chinese, Traditional Chinese and English."]],["2026-10-29","","V1.3",["修改语言切换入口","Update language switching controls"],["欢迎页固定显示“选择语言 / 選擇語言 / Select Language”，便于识别切换入口。修改 dist/tour.js 和 dist/index.html，未改说明文档。","The welcome screen always displays 选择语言 / 選擇語言 / Select Language so the selector remains recognizable. Updated dist/tour.js and dist/index.html; documentation unchanged."],"feedback",["希望窗花能够“折后剪、剪后展开”，而不只对单层纸进行裁剪。","The recorded request was to cut folded paper and reveal the pattern after unfolding."],["让裁剪穿透重叠纸层，展开后保留对称切口，并检查碎片和面积。","Cut through overlapping layers, preserve symmetric openings on unfolding, and check fragments and area."]],["2026-10-29","2026-10-30","V2.0",["新增折后裁剪并完善纸艺操作","Add cutting after folding and improve controls"],["剪穿重叠平折纸层，展开保留对称切口；验证两层／四层裁剪、碎片分离与面积保持。更新截图及英文文档、限制和检查记录；网络失败曾延迟同步，最终推送发布成功。功能、截图和文档合并一轮，实现完成于 10 月 30 日。","Cut through overlapping flat-folded layers and retain symmetric openings after unfolding. Checked two/four layers, fragments and area preservation. Updated screenshots, English docs, limitations and checks. Network failures delayed sync; final push/publication succeeded. Feature, screenshot and documentation work form one round, completed October 30."]]],[["2026-11-09","2026-11-10","V1.0",["新增地图标记、照片和旅程管理","Add map pins, photos and trip management"],["建立地图落钉、单个／批量地点、旅行分类与路线排序；支持照片、邮戳、自定义图钉、回收站、ChatGPT 登录、手动云端同步、指定旅程 HTML 分享及手札打开动画。早于 2026-11-09，具体日期不确定。","Map pins, single and bulk places, trip categories and route ordering; photos, postmarks, custom pins, trash, ChatGPT sign-in, manual cloud sync, trip HTML sharing and a journal-opening animation. Before November 9; exact date unknown."],"design",["旅行照片怎样减少手动录入地点和日期的工作？","How can travel photos reduce manual entry of places and dates?"],["从照片读取拍摄时间与 GPS，批量归入旅程并补充到访统计。","Read capture time and GPS from photos, import into trips and add visit counts."]],["2026-11-09","","V1.1",["照片导入与到访统计","Photo import & visit counts"],["单张／批量照片导入，读取拍摄时间与 GPS；可新建或加入旅程。HEIC／HEIF 转静态照片，暂不支持实况视频；到访次数支持自动累计与手动修改。源码：photo-import.js、visits.js。","Import single or multiple photos with capture time and GPS, into new or existing trips. HEIC/HEIF conversion supports still photos, not Live Photo video. Visit counts can accumulate automatically or be edited. Source: photo-import.js, visits.js."],"design",["默认图钉怎样更贴近个人旅程与收藏风格？","How can default pins better express personal trips and collections?"],["加入 Emoji、短文字、形状、颜色及实时预览，并保存这些设置。","Add emoji, short text, shapes, colors and live preview, with saved preferences."]],["2026-11-09","","V1.2",["个性化图钉","Personalized pins"],["支持 Emoji、1–4 个短文字、圆形／圆角方形／无边框和颜色设置；实时预览，随备份及云端记录保存。源码：app.js、journal.css。","Emoji or 1–4 characters; round, rounded-square or borderless pins with color controls and live previews. Settings persist in backups and cloud records. Source: app.js, journal.css."],"design",["离开网络或更换设备时，怎样继续携带与查看收藏？","How can collections remain portable and viewable away from a network?"],["制作便携 HTML 与离线世界概览，将收藏和资源整合携带。","Create portable HTML and an offline world overview with embedded collections and resources."]],["2026-11-09","","V2.0",["本地版与离线地图","Portable HTML & offline map"],["制作单文件 HTML；“保存便携 HTML”将收藏嵌入文件。内置 Natural Earth 世界国界，离线展示概览、图钉与路线；整理本地版、源码和资源 ZIP。具体时间不确定，无独立发布编号。","A standalone HTML file and portable export with embedded collections. A Natural Earth country map displays pins and routes offline. Local HTML, source and resources were packaged in a ZIP. Time unknown; no independent release ID."],"design",["照片展示怎样更灵活，用户又怎样理解本机、云端与导出的隐私边界？","How can photo viewing become more flexible while clarifying local, cloud and export privacy?"],["加入旋转、翻转和恢复原图，并说明上传、导出及删除的边界。","Add rotate, flip and restore, and explain upload, export and deletion boundaries."]],["2026-11-09","","V2.1",["照片调整与隐私说明","Photo editing & privacy"],["加入左右旋转、水平翻转、恢复原图及预览后保存；说明本机处理、手动上传、账户隔离和导出边界。云端旧图片尚未自动清理，永久删除记录不等于彻底擦除云端图片。同步更新本地版及 ZIP。","Rotate, flip, restore originals and preview before saving. Privacy notes explain local processing, manual upload, account isolation and exports. Old cloud images are not automatically cleaned up; deleting a record does not erase every cloud image. Local files and ZIP updated."],"design",["国家与城市的到访次数怎样分开计算，并避免同旅程和不同名称造成重复？","How can country and city visits be counted separately without duplicate trip or name entries?"],["按旅程日期计次，使用固定标签及批量确认国家、城市。","Count by trip date with stable labels and bulk country/city confirmation."]],["2026-11-09","","V2.2",["国家、城市分别计次","Separate country & city counts"],["拆分国家与城市的“第几次到访”，按旅程日期排序，同一旅程不重复计次；固定标签编号、常用城市标签、导入统一设置及旧记录批量确认。两次提交合并为一轮。","Separate country and city visit counts, ordered by trip date with no duplicates within a trip. Stable label IDs, common city labels, import defaults and bulk confirmation of old records. Two commits form one round."],"design",["手动填写或新建标签怎样变得更直接、更少出错？","How can manual label entry become more direct and less error-prone?"],["改为国家到城市的两级选择，优先显示用过的标签。","Use country-to-city selectors and prioritize previously used labels."]],["2026-11-10","","V2.3",["国家与城市直接选择","Country → city selection"],["两级下拉选择，内置 7,330 个城市；已有标签标 ★ 并优先显示。更新本地版与 ZIP。11 月 9 日制作，发布中断后于 10 日上线，合并计为一轮。","Two-level selectors with 7,330 cities; used labels are starred and prioritized. Local HTML and ZIP updated. Built November 9 and released November 10 after a publishing interruption; counted once."]],["2026-11-26","","V2.4",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖地图导航、旅程管理和照片导入的主要界面。","Added Traditional Chinese and English to the main map navigation, trip management, and photo import screens."]]],[["2026-10-22","","V1.0",["创建图片上传与预览页面","Create image upload and preview pages"],["宠物照片及穿搭参考图双上传，类别、补充要求、预览、原图对比与下载入口；AI 接口待连接。源码：app/page.tsx、app/globals.css。","Dual uploads for pet and outfit reference images; categories, extra requests, preview, original comparison and download. AI was not connected yet. Source: app/page.tsx, app/globals.css."],"design",["上传与预览流程已经建立，怎样让参考图真正参与换装生成？","With upload and preview in place, how can reference images drive outfit generation?"],["接入图像编辑服务，增加配置状态、输入校验及失败提示；保留当时余额不足的验证限制。","Connect image editing with configuration checks, validation and failure messages, retaining the documented credit limitation."]],["2026-10-22","","V2.0",["AI 服务接入","AI service integration"],["接入图像编辑接口，增加服务状态、图片格式与大小校验及失败提示。密钥完成配置，但测试遇到余额不足，未验证成功生成。源码：app/api/try-on/route.ts、app/api/status/route.ts。","Connected image editing with service status, image format/size checks and failure messages. Keys were configured, but testing hit insufficient credits; successful generation was not verified. Source: app/api/try-on/route.ts, app/api/status/route.ts."],"design",["怎样让工具更像轻松、自然的宠物换装空间？","How can the tool feel like a relaxed, nature-inspired pet styling space?"],["调整为日系原野视觉，统一插画、上传区、空状态和文案。","Introduce a meadow-inspired visual language across illustrations, uploads, empty states and copy."]],["2026-10-22","","V2.1",["修改为日系原野视觉风格","Apply a Japanese meadow visual style"],["草木、花朵与爪印，猫狗原野插画；同步调整首页、上传区、空状态和文案。","Added plants, flowers, paw prints and a cat-and-dog meadow illustration; updated the home page, uploads, empty states and copy."],"design",["只有插画界面时，怎样更直观展示不同宠物的穿搭可能性？","How can the interface make styling possibilities clear across different pets?"],["加入八种宠物的 AI 穿搭轮播，以及森林试衣间和缩略图衣橱。","Add an eight-pet AI outfit carousel, a forest fitting room and wardrobe thumbnails."]],["2026-10-23","","V2.2",["八宠物轮播与森林试衣间","Eight-pet carousel & forest fitting room"],["猫、狗、鸟、蛇、仓鼠、兔子、刺猬、豚鼠共八张 AI 摄影质感穿搭示例；自动播放、切换与暂停，帘子、拱形试衣镜及缩略图衣橱。猫形象调整与扩充轮播合并，10:57 发布。源码：components/PetShowcase.tsx 等。","Eight photographic-style AI outfit examples: cat, dog, bird, snake, hamster, rabbit, hedgehog and guinea pig. Autoplay, manual switching and pause; curtains, an arched mirror and wardrobe thumbnails. Cat refinements and carousel expansion are merged. Published 10:57. Source includes components/PetShowcase.tsx."],"design",["面向公开观众时，展示名称怎样保持通用、一致并易于理解？","For a public audience, how can showcase names stay consistent and understandable?"],["用物种与穿搭名称替换私人昵称，保留 AI 示例标识。","Use species and outfit names in place of private nicknames, retaining AI-example labels."]],["2026-10-23","","V2.3",["统一网站展示名称","Unify website display names"],["移除私人昵称及原照来源说明；顶部统一宠物名称，底部使用斗篷皇冠、格纹围巾、草编帽等穿搭名称；保留 AI 示例标识，11:02 发布。","Removed private nicknames and original-photo provenance text. Used species names above and outfit names below, retaining AI-example labels. Published 11:02."]],["2026-11-26","","V2.4",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖穿搭选项、照片上传、效果预览和使用指南。","Added Traditional Chinese and English for outfit options, photo upload, preview, and the guide."]]],[["2026-10-05","","V1.0",["创建本地任务规划功能","Create the local task planner"],["今日计划、类别、单条／批量录入、历史完成补录、周／月历、重复任务、阶段权重、专注记录、徽章和备份导入导出；采用浏览器本地存储。","Daily plans, categories, single/bulk entry, past completions, week/month calendars, recurring tasks, weighted stages, focus records, badges and backup import/export using browser-local storage."],"design",["功能较多时，怎样降低新建一个任务的操作负担？","With many features available, how can creating a task require less effort?"],["将必填信息缩减到名称，按需展开日期、重复与长期任务设置。","Require only a name, with optional date, repeat and long-term controls."]],["2026-10-05","","V1.1",["简化任务录入并修改徽章样式","Simplify task entry and restyle badges"],["仅填名称即可保存；单日／日期范围选择，录入时新增类别；按需展开重复与长期任务。徽章改为浅色金属收藏风格。","Save with a name alone; single-date/range selection and inline categories; expandable repeat and long-term options. Badges use a light metallic collection style."],"design",["任务和类别变化后，怎样让编辑、删除和反悔都更方便？","When tasks and categories change, how can editing, deletion and recovery remain convenient?"],["增加任务编辑、撤回、回收站，以及删除类别前的迁移。","Add task editing, undo, trash recovery and category migration."]],["2026-10-05","","V1.2",["编辑、删除与恢复","Edit, delete & restore"],["任务状态切换、编辑、删除、撤回及回收站；删类别前迁移任务；重新打开任务恢复完成前阶段。","Task status, editing, deletion, undo and trash recovery. Move tasks before deleting a category; reopening restores the previous stage."],"design",["撤销完成或删除记录后，徽章与分类统计怎样保持一致？ 类别旁的加号如何更准确地表达“管理”，同时方便点按？","After undoing completion or deleting records, how should badges and totals stay consistent? How can the category icon communicate management clearly and remain easy to tap?"],["根据有效记录重新计算徽章，并区分待完成与已完成数量。 改为设置图标，补充提示并扩大点击区域。","Recalculate badges from valid records and distinguish pending from completed totals. Use a settings icon with a label and a larger hit area."]],["2026-10-05","","V1.3",["修正徽章与分类统计，优化类别管理","Fix badge and category counts; improve category management"],["根据有效记录重新计算徽章；撤销完成或删除后重新锁定不满足条件的徽章。分类显示总项目／待完成／已完成，以深棕、红、绿区分。类别旁“＋”改为设置图标，加入“管理类别”悬停提示，放大图标与点击区域；连续微调合并。","Recalculate badges from valid records, relocking after deletion or undone completion. Category totals distinguish all, pending and completed items in brown, red and green. Replaced the category plus sign with settings, added a Manage categories tooltip and enlarged the icon and hit area. Consecutive tweaks are merged."],"design",["批量录入中，重复填写相似日期怎样更省时？ 日期复制与任务状态怎样正确联动，批量清单怎样更方便管理？","How can repeated date entry become faster during bulk task creation? How should copied dates interact with task status, and how can bulk lists be managed more easily?"],["增加沿用发布日期与截止日期的快捷填写，并允许逐行修改。 修正逐行日期逻辑，加入多选、批量移动及删除。","Add publication/deadline date shortcuts while retaining per-row editing. Fix per-row date logic and add multi-select, bulk moves and deletion."]],["2026-10-05","","V1.4",["增加批量日期填写与多选编辑","Add bulk date entry and multi-select editing"],["可沿用发布日期为开始日期、截止日期为完成日期，并逐行修改；截止时刻改为可选展开。修正逐行日期联动；取消复制完成日期时的行状态限制，保存仍仅为已完成任务记录完成日期。新增多选、全选当前结果、批量移类与删除。","Copy publication dates to start dates and deadlines to completion dates, with per-row editing and optional deadline time controls. Fixed per-row date linking and removed the status restriction on copying completion dates; only completed tasks save them. Added multi-select, select-current-results, bulk moves and deletion."],"design",["收藏总数、筛选范围与未解锁徽章展示怎样保持一致？","How can collection totals, filtering and locked-badge visibility stay consistent?"],["新增全部收藏与全局累计，展示系列数量、归属和解锁条件。","Add all-collection and overall-total views with series counts, ownership and unlock requirements."]],["2026-10-05","","V1.5",["收藏册筛选修正","Collection filtering fixes"],["增加“全部收藏”，原“全部任务”改为“全局累计”；展示系列数量和卡片归属，补回未解锁徽章及条件。","Added All collectibles, renamed All tasks to Overall totals, displayed series counts and card ownership, and restored locked badges and requirements."],"design",["本机工具怎样变得更方便访问，同时保留已有个人记录？","How can a local tool become easier to access while preserving personal records?"],["发布在线入口，保留浏览器本地存储和备份迁移方式。","Publish a live entrance while retaining browser-local storage and backup migration."]],["2026-10-29","","V2.0",["首次网址发布","First online publication"],["通过 Sites 成功发布；当时设为仅本人访问。本机数据需备份导入迁移，尚无云端同步。历史权限不代表当前访问状态。","Successfully published through Sites, with owner-only access at that time. Local records require backup import; no cloud sync. Historical access settings do not describe current availability."]],["2026-11-26","","V2.1",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文，覆盖任务、日历、成就和专注计时的主要界面。","Added Traditional Chinese and English to the main task, calendar, achievement, and focus-timer screens."]]],[["2026-11-10","","V1.0",["宠物档案与周期照护日历","Pet profiles & recurring care calendar"],["为猫、狗、兔和仓鼠建立档案，可定制毛色、花纹和眼睛。按周期生成驱虫、疫苗、体检计划，展示生日、即将到期和逾期事项；可完成打卡、补记照护日志、编辑计划并在本机保存。现有归档只确认一个功能版本。","Create cat, dog, rabbit and hamster profiles with coat, pattern and eye customization. Recurring plans cover parasite prevention, vaccination and checkups, with birthdays and upcoming/overdue items. Mark tasks complete, add care logs, edit plans and save locally. The archive establishes one functional version."],"design",["照护周期和到期状态需要读得准确，尤其是疫苗和驱虫提醒。","Care intervals and due dates need to be unambiguous, especially for vaccinations and parasite prevention."],["把档案、日历和提醒放在同一套语言环境中。","Keep the profile, calendar and reminders in the same language."]],["2026-11-26","","V1.1",["新增繁体中文与英文界面","Add Traditional Chinese and English language options"],["新增繁体中文和英文页面，沿用原有宠物档案与照护日历。","Added Traditional Chinese and English pages for the existing pet profiles and care calendar."]]],[["2026-11-16","","V1.0",["创建单人和多人解谜功能","Create solo and cooperative puzzles"],["建立暗绿暖金界面与37道去重题库，支持搜索筛选、单人、房间码合作、AI或真人主持、问答记录、线索和题库创作导入。","Built the green-and-gold interface with 37 puzzles, search, solo and room-code cooperation, AI/human hosting, shared logs, clues and puzzle authoring/imports."],"author",["基本玩法已建立，首页表达和线索显示仍需改进。","The core game needed clearer copy and safer clues."],["修改首页文案、修复剧透并新增中英文。","Update copy, fix spoilers and add Chinese/English."]],["2026-11-16","","V1.1",["修改首页文案、修复剧透并新增中英文","Update copy, fix spoilers and add Chinese/English"],["精简首页标题和介绍；线索板只引用已获肯定的玩家提问，过滤旧记录中的剧透。新增中英文切换，记住语言偏好。 2026-11-17 第23版：我的题库隐藏顶部介绍，直接展示个人列表与搜索筛选；寻一碗汤首页底部增加居中下拉箭头，可点击滚动至全部汤面。切换页面返回顶部，支持手机布局和减少动态效果偏好。","Simplified homepage copy, restricted clues to confirmed player questions, and filtered older spoilers. Added Chinese/English switching with remembered preference. Version 23 (2026-11-17): My puzzles opens directly on the personal list and filters, without the hero. A centered downward cue on Find a puzzle scrolls to and focuses the full menu. View changes return to the top; phone layouts and reduced-motion preferences are supported."],"author",["试用中需要更明确的完成反馈和下一局入口。","Play needed clearer completion feedback and a next-round entry."],["新增故事核验、揭晓和换题功能。","Add story verification, reveals and puzzle switching."]],["2026-11-16","","V1.2",["新增故事核验、揭晓和换题功能","Add story verification, reveals and puzzle switching"],["按语义核验完整故事，猜对后揭晓，接近真相及次数用完时提供提醒；可超限继续猜，并在局内随机或搜索换题。","Added semantic story verification, solve reveals and progress/limit prompts, optional overtime, and in-room random selection/search."],"author",["游玩后需要复盘、留存成绩，以及暂停后继续的方式。","Play needed reviews, retained results and resumable progress."],["新增游玩档案、排行榜和进度存档。","Add records, rankings and resumable saves."]],["2026-11-16","","V1.3",["新增游玩档案、排行榜和进度存档","Add records, rankings and resumable saves"],["新增已玩标签、可删除的游玩／对抗记录与私人存档。支持复盘、按用时或提问次数查看最终排行榜，并从存档继续为单人或合作房间。","Added played labels, deletable play/competitive records and private saves, reviews, time/question rankings, and resume into solo/cooperative rooms."],"author",["首次进入多个功能页面时，不清楚从哪里开始。","First visits needed clearer entry points and guidance."],["新增首次访问指引与昵称设置。","Add first-visit guides and nickname settings."]],["2026-11-16","","V1.4",["新增首次访问指引与昵称设置","Add first-visit guides and nickname settings"],["各页面首次显示可跳过的店主引导；修复弹窗、箭头和反复滚动，保存默认昵称并支持房间内改名。","Added skippable first-visit tours, fixed card/arrow positioning and repeated scrolling, and saved default and editable room nicknames."],"author",["推理卡住时缺少轻微提示，录音状态和发送方式也不够顺手。","Stalled solving needed hints and better voice/submission controls."],["新增提示、匿名投票并优化语音输入。","Add hints, anonymous voting and voice improvements."]],["2026-11-16","","V1.5",["新增提示、匿名投票并优化语音输入","Add hints, anonymous voting and voice improvements"],["提示独立计次，AI给方向或由真人DM确认发送。多人提示及上限修改采用10秒匿名投票、平票加时和60秒申请间隔。支持Enter发送，优化录音状态、时长和长文本转写。","Added counted AI/human hints, ten-second anonymous ballots with tie extensions and request cooldowns, Enter submission, and improved recording feedback and long transcription."],"author",["题库来源不止知乎，截图内容也需要便捷录入。","Imports needed more sources and screenshot text extraction."],["扩展链接读取并新增图片文字识别。","Expand link imports and add image OCR."]],["2026-11-16","","V1.6",["扩展链接读取并新增图片文字识别","Expand link imports and add image OCR"],["支持公开网页及分享跳转，导入弹窗显示读取和解析结果；可上传、粘贴、拖入图片，识别为可编辑文字，检查后保存。登录墙、图片网页等仍可能无法直接读取。","Added public webpages and checked redirects, visible import feedback, and upload/paste/drop image OCR with editable review before saving. Login walls and image-only pages may still block extraction."],"author",["合作之外还希望各自竞赛，真人主持也需要多人协作。","Play needed private competition and multiple human hosts."],["新增对抗模式与多DM主持。","Add competitive play and multiple human DMs."]],["2026-11-16","","V2.0",["新增对抗模式与多DM主持","Add competitive play and multiple human DMs"],["对抗局全员准备后统一开局，各自问答和提示互相隔离，只公开对手进度。支持多位自愿DM、稍后决定主持、名额上限投票及知情者旁观，修复模式单选。","Added synchronized competitive starts, private question/hint histories and status-only opponents, plus volunteer multiple DMs, deferred hosting, capacity votes and informed spectators; fixed exclusive mode selection."],"test",["核验成功后换汤会串出答案，缺少关键因果的猜测也被判为完成；玩家需要直接反馈题目问题。","After solving, switching puzzles could carry over a solution, while incomplete reconstructions passed verification; players also needed a way to report puzzle issues."],["隔离每局汤底请求，增加独立核验，补齐题目反馈与管理员查看。","Isolate round-specific solution requests, add an independent verification audit, and introduce puzzle feedback with administrator review."]],["2026-11-17","","V2.1",["修复换汤与核验，新增反馈和管理员评级","Fix puzzle switching and verification; add feedback and administrator ratings"],["按题目隔离汤底请求，避免换汤后泄露答案或误标已玩；完整故事增加关键事实与矛盾复核，接近时提示继续补充。新增难度建议、好评／差评、理由与修改方案，管理员登录后可查看全部反馈；支持手动标记已玩、档案统计和题库通关提示，并修正题型判断、英文标点与排版，移除汤底额外说明。 管理员入口改为连续点击Logo19次并验证口令；首次设置／重置需原管理员账号授权，可记住设备30天、随时退出，并在线调整公开题库难度，所有访客同步生效。","Isolate solution requests by puzzle to prevent cross-round reveals and incorrect played markers. Independently audit core facts and contradictions, with an almost-there prompt for incomplete reconstructions. Add difficulty suggestions, optional ratings, reasons and proposed edits, plus authenticated administrator review. Add manual played markers, archive statistics and a completion dialog; correct genre answers, English punctuation and layout, and remove editorial solution addenda. Reveal administrator access with 19 consecutive logo clicks and a server-verified passphrase. Initial setup/reset requires the existing administrator account; optionally remember a device for 30 days, sign out at any time, and edit public puzzle difficulty for all visitors."],"test",["对抗中随机到某位参赛者已经玩过的故事，会影响比赛公平。","A random competitive puzzle already known to any participant makes the match unfair."],["全员准备后从所有人共同未玩过的题目中抽题，没有候选题时保持等待。","Draw only from puzzles unseen by all active participants after everyone is ready; keep the lobby waiting if no candidates remain."]],["2026-11-17","","V2.2",["完善对抗公平性、同桌统计、结算与离房","Improve competitive fairness, table statistics, results and departures"],["全员准备后从所有参赛者共同未玩过的题目中抽题，无候选题时保持等待。第22版将状态、个人用时、提问与提示次数整合到同桌侧栏；合作局明确显示全桌共享统计，数字独立于语言翻译。个人成功与全员结束时自动弹出居中结算，可重新打开或从档案查看。新增真正的离房、未完成者弃权确认、房主转交及成员通知；完成者离开后保留成绩与排名，离线不自动弃权。提示改为针对当前汤面及已有问答给出下一步可问的具体问题，未通过检查不扣提示次数。保留第21版请求校验。通过17个测试文件、类型检查、构建及本地桌面/手机界面检查；已发布第22版，AI测试使用模拟响应。","Draw only from puzzles unseen by every active participant after everyone is ready; wait if none remain. Version 22 moves status, personal time and question/hint counts beside the conversation, labels cooperative totals as shared, and keeps numbers independent of DOM translation. Centered results open automatically on personal success and final completion, with reopening and archive review. Add server-side departure, confirmation before unfinished players concede, host transfer and member notices; preserve finishers' scores/ranks and never auto-concede offline players. Hints suggest concrete next questions grounded in the public puzzle and prior discussion, with no hint charge for failed checks. Retain version 21 request validation. Passed 17 test files, type checks, build and local desktop/phone checks; version 22 is deployed. AI tests use mocked responses."],"users",["试用反馈指出次数不易看到、结算位于顶部，以及离房未同步；空泛提示不能帮助下一步提问。","Tryouts found hidden counts, results above the play area, unsynchronized departures and hints too vague to guide the next question."],["把实时统计放到同桌侧栏，加入居中结算与明确后续入口；区分离线和离房，保留完成成绩并转交房主；提示围绕当前汤面提出具体问题。","Move live statistics to the table panel; center result dialogs with clear next steps. Separate offline presence from departure, retain finished scores and transfer hosting. Ground hints in concrete questions about the public puzzle."]],["2026-11-26","","V2.3",["新增繁体中文界面","Add a Traditional Chinese language option"],["在原有简体中文和英文切换中加入繁体中文。","Added Traditional Chinese to the existing Simplified Chinese and English interface."]]],[["2026-11-23","","V1.0",["建立心愿邮局与拆信互动","Build the wish post office and letter-opening interaction"],["以蜡封信件作为首页入口，加入烛光、彩带、飘雪、心形与星光效果。界面提供简体中文、繁体中文和英文。","Made a wax-sealed envelope the entry point, with candlelight, ribbons, snow, hearts, and starlight. The interface supports Simplified Chinese, Traditional Chinese, and English."],"design",["蜡封给了访客一个明确的开启动作，周围的装饰需要衬托这个入口。","The seal gives visitors a clear action to take. The surrounding effects should draw attention to it."],["统一橱窗构图、纸张材质和主题配色。","Bring the window composition, paper texture, and theme colours together."]],["2026-11-26","","V1.1",["统一复古橱窗与主题配色","Unify the vintage storefront and theme palettes"],["调整首页的橱窗构图与纸张纹理，加入四套可切换配色。切换主题时，信封、封蜡、按钮、文字与特效同步更新。","Refined the storefront composition and paper textures, and introduced four switchable palettes. Each palette updates the envelope, seal, buttons, text, and effects together."],"design",["只更换背景容易让封蜡和按钮显得突兀，主题切换需要覆盖互动元素。","Changing the background alone can leave the seal and buttons visually disconnected. The theme needs to carry through to the interactive elements."],["把橱窗里的送礼入口接到可直接分享的收礼流程。","Connect the storefront’s gift entry point to a shareable gift flow."]],["2026-11-26","","V1.2",["建立礼物链接与收礼流程","Introduce shareable gift links"],["寄件人可分享礼物链接，收件人可打开、收藏或回礼。增加待拆礼物记录，原有礼物文件仍可导入。","Senders can share a gift link, and recipients can open, save, or return a gift. Added an unopened-gift list and kept the existing file import option."],"design",["链接让收件人可以直接进入拆礼物页面。礼物变多后，寄件人也需要能找回送出的礼物。","A link lets recipients go straight to unwrapping. As more gifts are exchanged, senders also need a way to find what they sent."],["加入可预览的包装工具，并整理送出和收到的礼物。","Add a wrapping preview and organise sent and received gifts."]],["2026-11-26","","V2.0",["新增包装工作台与收发记录","Add a wrapping studio and gift history"],["新增包装工作台，支持自定义颜色、上传图案和实时预览。将送出和收到的礼物分别归档，并提供记录管理操作。","Added a wrapping studio with custom colours, uploaded patterns, and a live preview. Sent and received gifts are listed separately, with controls for managing records."],"design",["实时预览让寄件人能在分享前确认包装样式。链接被转发后，礼物还需要明确的领取规则。","A live preview lets senders check the wrapping before sharing. A forwarded link also needs clear rules about how many gifts can be claimed."],["增加限量领取，并让寄件人决定是否公开剩余份数。","Introduce claim limits and let senders decide whether remaining quantities are visible."]],["2026-11-26","","V2.1",["增加限量领取与份数显示设置","Add claim limits and optional remaining counts"],["礼物链接使用随机标识。限量礼物由服务器记录领取和扣减份数，寄件人可选择是否显示剩余数量。","Gift links use random identifiers. For limited gifts, the server tracks claims and updates the remaining quantity. Senders can choose whether recipients see that count."],"design",["领取结果需要由服务器统一处理。若收件人遇到误领，也需要有方式告知寄件人。","The server needs to be the source of truth for claims. Recipients also need a way to let the sender know if a gift was claimed by mistake."],["补齐感谢与误领留言，并为收到的礼物提供展示空间。","Add thank-you and mistaken-claim messages, and give recipients a place to display their gifts."]],["2026-11-26","","V2.2",["加入拆礼反馈、留言与礼物树","Extend unwrapping with replies and a gift tree"],["调整拆礼物动画，加入感谢与误领留言。寄件人可在留言箱查看回复，收件人可布置礼物树来展示收藏。","Refined the gift-opening animation and added thank-you and mistaken-claim messages. Senders can read replies in an inbox, while recipients can arrange their collection on a gift tree."],"design",["拆礼后的留言和收藏让收件人有事可做。首页的缎带与信封也需要清楚表现解结、翻盖和抽信的顺序。","Replies and collecting give recipients something to do after opening. The homepage also needs a clear sequence for untying the ribbon, lifting the flap, and drawing out the letter."],["继续检查缎带解结与信封翻盖的动作和层级。","Review the ribbon and envelope animations, paying particular attention to timing and layer order."]]]];
// Access information follows the original Playground's project list.
function accessInfo(i){
 const say=(en,zh,hk)=>locale==='zh-Hant'?hk:t(en,zh);
 const geo=say('Regional limits','部分地区可能访问受限','部分地區可能受限');
 const dual=say('Regional limits','部分地区可能访问受限','部分地區可能受限');
 if(i===5)return [say('Web / App','网页 / App','網頁 / App'), ''];
 if(i===14)return [dual,say('Option 1 uses OpenAI. Option 2 uses DeepSeek. Availability varies by region. If one fails, try the other.','入口一使用 OpenAI，入口二使用 DeepSeek。部分地区可能访问受限，可切换入口重试。','入口一使用 OpenAI，入口二使用 DeepSeek。部分地區可能受限，可切換入口再試。')];
 if(i===7)return [geo,say('AI readings use OpenAI and may be unavailable in some regions.','AI 解读由 OpenAI 提供，部分地区可能无法使用。','AI 解讀由 OpenAI 提供，部分地區可能無法使用。')];
 if(i===11)return [geo,say('Pet portraits use OpenAI image generation, which may be unavailable in some regions.','宠物换装使用 OpenAI 生成图片，部分地区可能无法使用。','寵物換裝使用 OpenAI 生成圖片，部分地區可能無法使用。')];
 return ['',''];
}
function entryLabel(i,alt=false){
 if(i===14)return alt?t('Option 2','入口二'):t('Option 1','入口一');
 if(i===5)return alt?t('App','App 版'):t('Web','网页版');
 return t('Launch project','开始体验');
}
function accessTag(i){
 const [tag,hint]=accessInfo(i);
 if(!hint)return '';
 return `<div class="accessSpot"><button type="button" aria-expanded="false" aria-controls="tip-${i}" class="accessTag" data-hint><span aria-hidden="true">ⓘ</span> ${tag}</button><div class="accessTip" id="tip-${i}" hidden>${hint}</div></div>`;
}
function paired(i){
 const option=alt=>`<button type="button" class="btn lime optionBtn" data-open="${alt?'alt':''}${i}"${i===14?' aria-label="'+entryLabel(i,alt)+' · '+(alt?'DeepSeek':'OpenAI')+'"':''}>${entryLabel(i,alt)} <span aria-hidden="true">↗</span></button>`;
 return '<div class="pairRow">'+option(false)+option(true)+historyLink(i)+'</div>'
}
let shownHint;
function toggleHint(b){
 if(shownHint){
  shownHint.setAttribute('aria-expanded','false');
  shownHint.nextElementSibling.hidden=true;
 }
 shownHint=b;
 if(!b)return;
 b.setAttribute('aria-expanded','true');
 const tip=b.nextElementSibling;
 tip.classList.remove('above');tip.hidden=false;tip.style.transform='';
 const r=tip.getBoundingClientRect();
 const shift=Math.max(12-r.left,Math.min(0,innerWidth-r.right-12));
 tip.style.transform='translateX('+shift+'px)';
 if(r.bottom>innerHeight-10&&b.getBoundingClientRect().top>r.height+20)tip.classList.add('above');
}
document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch')return;
 const b=e.target.closest('[data-hint]');
 if(b&&shownHint!==b)toggleHint(b)
});
document.addEventListener('pointerout',e=>{
 const box=shownHint?.parentElement;
 if(e.pointerType!=='touch'&&box?.contains(e.target)&&!box.contains(e.relatedTarget))toggleHint(null)
});
document.addEventListener('focusin',e=>{if(e.target.matches('[data-hint]')&&e.target.matches(':focus-visible'))toggleHint(e.target);else if(!e.target.closest('.accessSpot'))toggleHint(null)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.accessSpot'))toggleHint(null)});
addEventListener('hashchange',()=>toggleHint(null));
addEventListener('resize',()=>toggleHint(null));
function accessNote(i){
 const [,hint]=accessInfo(i);
 return hint?'<aside class="accessNote"><span aria-hidden="true">ⓘ</span><span>'+hint+'</span></aside>':'';
}
function accessBar(i,alt,src){
 if(!Number.isInteger(i)||i<0||i>=16)return '';
 const another=works[i].alt?launch((alt?'':'alt')+i,'⇄ '+entryLabel(i,!alt),'entrySwap'):'';
 const original=portable[i]?'<a class="original" href="'+works[i].url+'" target="_blank" rel="noopener noreferrer">'+(locale==='zh-Hant'?'原站紀錄':t('Original site','原站记录'))+' ↗</a>':'';
 const hint=i===14?(alt?'DeepSeek':'OpenAI'):works[i].alt?entryLabel(i,alt):'';
 return '<div class="accessBar"><span role="status">'+hint+'</span>'+another+original+'<a href="'+src+'" target="_blank" rel="noopener noreferrer">'+t('Open in new tab','新窗口打开')+' ↗</a></div>';
}
function historyLink(i){
 const label=t('Version history','版本记录')
 return `<button type="button" class="btn journalFull" data-journal="${i}" title="${label}" aria-label="${title(i)} · ${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3.6 2.3"/></svg><span>${label}</span>${(works[i].alt?'<span class="logCount">'+versions[i].length+t('',' 条')+'</span>':'')}</button>`
}
function endNote(withContact=true){
 return `<footer class="afterword"><small>${t("To be continued","未完待续")}</small>${withContact?`<a href="#contact">${t("Want to see more? Get in touch","想看更多作品？联系我")} <span aria-hidden="true">↗</span></a>`:''}</footer>`
}
function contact(){
 const copy=(val,label)=>`<button class="copyContact" data-copy-value="${val}" title="${t("Copy ","复制") + label}" aria-label="${t("Copy ","复制") + label}"><svg viewBox="0 0 24 24" stroke-width="1.65" fill="none" stroke="currentColor" aria-hidden="true"><rect x="8" y="8" width="12.5" height="13" rx="3"/><path d="M15.5 5.5A2.5 2.5 0 0 0 13 3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 2.5 3"/></svg><span role="status"></span></button>`;
 const {phone,linkedin}=contactInfo;
 const row=(label,val,url,raw=val,note='')=>`<div class="addressRow"><small>${label}</small><div><a href="${url}">${val}</a>${copy(raw,label)}</div>${note?`<p>${note}</p>`:''}</div>`;
 return `<main class="page reach">
 <div class="reachHead"><h1>${t('GET IN TOUCH','联系我')}</h1>${icon}</div>
 <div class="reachByline"><span>${t('Crystal Chen','陈玥如')}</span><small>${t("Hong Kong","中国香港")} &nbsp; UTC+8</small></div>
 <section class="addressBook">
 ${row(t('Email','邮箱'),mail,'mailto:'+mail)}
 ${row(t('Mobile','手机'),phone,'tel:'+phone.replaceAll(' ',''),phone.replaceAll(' ',''),t('Add me on WeChat using this number.','可通过此号码添加微信'))}
 <div class="addressRow"><small>LinkedIn</small><div><a href="${linkedin}" target="_blank" rel="noopener noreferrer">Yueru (Crystal) Chen <span aria-hidden="true">↗</span></a></div></div>
 </section></main>`
}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-copy-value]');
 if(!btn)return;
 const label=btn.querySelector('span');
 let copied=false;
 try{await navigator.clipboard.writeText(btn.dataset.copyValue);copied=true}catch{
  const selection=window.getSelection();
  selection.selectAllChildren(btn.previousElementSibling);
  try{copied=document.execCommand('copy')}catch{}
  if(copied)selection.removeAllRanges();
 }
 label.textContent=localize(copied?t('Copied','已复制'):t('Select & copy','请手动复制'));
 clearTimeout(btn.copyTimer);btn.copyTimer=setTimeout(()=>label.textContent='',1900)
});
function timeline(){
 const sorted=versions.map((rows,i)=>({i,rows,start:rows[0][0],end:rows.at(-1)[1]||rows.at(-1)[0]})).sort((a,b)=>a.start.localeCompare(b.start)||a.i-b.i)
 const pos=date=>(Date.parse(date)-Date.UTC(2026,8,1))/(Date.UTC(2026,11,1)-Date.UTC(2026,8,1))*100
 return `<section id="timeline" class="chronicle"><div class="when"><h2>${t("Project timeline","项目历程")}</h2><small>2026</small></div>
 <div class="trackHead"><span>${t('Project','项目')}</span><div>${t(['Sep','Oct','Nov'],['9 月','10 月','11 月']).map(m=>`<span>${m}</span>`).join('')}</div><span>${t('View','查看')}</span></div>
 ${sorted.map(({i,rows,start,end})=>{
 const days=[...new Set(rows.map(r=>r[0]))];
 return `<a class="timeRow" href="${route(i)}" style="--tone:${['#d9ff50','#ffa7d4','#beaaff','#92ddff'][i%4]}" aria-label="${title(i)} · ${start} — ${end} · ${t('View project','查看作品')}"><span>${title(i)}</span><span class="period"><i style="left:${pos(start)}%;width:${pos(end)-pos(start)}%"></i>${days.map(day=>`<b style="left:${pos(day)}%" title="${day}"></b>`).join('')}</span><span aria-hidden="true">↗</span></a>`}).join('')}
 </section>`
}
function journal(i){
 stopPreview()
 const rows=versions[i],str=pair=>t(pair[1],pair[0]),badge=r=>r[2]
 const body=`<div class="bar"><strong>${title(i)}</strong><button class="close" aria-label="${t('Close','关闭')}" data-close>×</button></div>
 <div class="logView"><section><div class="logHead"><h2>${t('Version history','版本记录')}</h2><small>${num(rows.length)}　/　${t('VERSIONS','版本')}</small></div>
 <div class="logIndex">${rows.map((r,j)=>`<button data-phase="${j}">${badge(r,j)}</button>`).join('')}</div>
 <ol>${rows.map(([a,b,v,name,description,kind,issue,next],j)=>`<li id="phase${j}"><div class="stamp"><b>${badge(rows[j],j)}</b><time>${a.split('-').join('.')}${b&&b!==a?' – '+b.slice(5).replace('-','.'):''}</time></div><h3>${str(name)}</h3><p>${str(description)}</p>${issue?`<div class="review"><div><small>${kind==='author'?t('Playtest','试用观察'):t('Design review','设计思考')}</small><p>${str(issue)}</p></div><div><small>${t('Next step','改进方向')}</small><p>${str(next)}</p></div></div>`:''}</li>`).join('')}</ol>${endNote(false)}
 <div class="actions">${view==='work'&&id===i?`<button class="btn lime" data-close>${t('Back to project','回到项目')}</button>`:`<a class="btn lime" href="${route(i)}">${t('View project','查看项目')} ↗</a>`}</div></section></div>`
 screenBox.innerHTML=localize(body);screenBox.showModal();document.body.classList.add('locked')
}
function gallery(){
 const set=groups[filter];
 return `<main class="page lab"><div class="pageHead"><h1>${t("PLAYGROUND","互动实验")}</h1><small class="acid">( ${num(set.length)} )</small></div>
 <div class="categories">${filters.map((v,j)=>`<a href="#playground/${v}" class="btn ${j===filter?'lime':''}" ${j===filter?'aria-current="true"':''}>${cn?['全部','手势','艺术','游戏','网页','工具'][j]:v[0].toUpperCase()+v.slice(1)}</a>`).join('')}</div>
 <section class="grid">${set.map((i,k)=>`<div class="labItem"><a href="${route(i)}" class="project" data-clip="${i}" style="--k:${Math.min(8,k)}"><div class="thumb">${cover(i,k>=8)}</div><strong>${title(i)} <em>↗</em></strong><small>${num(i+1)}　/　${tag(i)}</small></a>${accessTag(i)}</div>`).join('')}</section>
 ${timeline()}${endNote()}</main>`
}
const bonusFilms={
 'y-making':{poster:'y-set',name:['Yellowjackets · Behind the scenes','Yellowjackets · 幕后特辑'],duration:'01:00'},
 'mao-making':{poster:'mao-set',name:['MAO GE PING · Studio time-lapse','毛戈平 · 布景延时'],duration:'00:27'}
};
const caseURL=key=>storage+'cases/'+key+'.jpg';
function watch(key){
 const b=key==='bio'?{name:['Video résumé','视频简历'],duration:'00:56'}:bonusFilms[key],label=b?t(...b.name):t('Play full film','播放完整影片'),time=b?b.duration:clipTimes[key];
 return `<button type="button" class="poster watch ${b?'bonus':''}" ${b&&key!=='bio'?'':'data-clip="'+key+'"'} data-open="${key}" aria-label="${label} · ${time}">
 <span class="thumb">${key==='bio'?'<img loading="lazy" src="'+bioPoster+'" alt="">':b?'<img loading="lazy" src="'+caseURL(b.poster)+'" alt="">':pic(key)}</span>
 <span class="watchCue" aria-hidden="true"><svg viewBox="0 0 48 48"><path fill="currentColor" d="M16 9L40 24 16 39Z"/></svg></span>
 <span class="watchTime">${b&&key!=='bio'?t('Behind the scenes','幕后花絮'):label}　${time}</span></button>`
}
function board(key,en,zh){
 const name=t(en,zh);
 return `<button type="button" class="caseBoard" data-board="${key}" aria-label="${t('Enlarge','放大')} · ${name}"><img alt="${name}" loading="lazy" decoding="async" src="${caseURL(key)}"><span aria-hidden="true">＋</span></button>`
}
function inspectBoard(button){
 stopPreview();
 screenBox.innerHTML=localize(`<div class="bar"><strong></strong><button class="btn" data-zoom aria-label="${t('Zoom','缩放')}">＋</button><button class="close" aria-label="${t('Close','关闭')}" data-close>×</button></div><div class="stage inspect"><img></div>`);
 const img=screenBox.querySelector('img'),zoom=screenBox.querySelector('[data-zoom]');
 screenBox.querySelector('strong').textContent=img.alt=button.querySelector('img').alt;
 img.src=caseURL(button.dataset.board);
 zoom.onclick=img.onclick=()=>{zoom.textContent=img.parentNode.classList.toggle('large')?'−':'＋'};
 screenBox.showModal();document.body.classList.add('locked')
}
function caseStory(i,strip){
 const note=(en,zh,copy,cnCopy,images,mod='')=>`<section class="caseBlock ${mod}"><div class="caseHeading"><h2>${t(en,zh)}</h2><p>${t(copy,cnCopy)}</p></div><div class="caseMedia">${images}</div></section>`;
 const style=(key,copy,cnCopy)=>note('Style frames','风格帧',copy,cnCopy,board(key,'Style frames','风格帧'));
 if(i===16)return note('In-camera effects','镜头内实拍',
 'How do you film a memory slipping away? We held glass in front of the lens to bend a face, then filmed printed portraits burning. A face is recognisable for a moment before the fire takes it.',
 '怎样拍出一段正在消失的记忆？我们先让玻璃扭曲面孔，再拍下纸质肖像燃烧的过程。观众刚认出照片里的人，火就吞掉了那张脸。',strip)
 +note('Behind the scenes','幕后特辑','Our sixty-second reel cuts between the setup and the finished shots. Look for the Queen of Hearts and the mark from the wilderness.',
 '把现场拍摄和成片放在一起，就能看到红心皇后和林中符号，怎样从手里的道具变成画面里的线索。',watch('y-making'),'asideFilm')
 +style('y-board','We kept faces close and backgrounds dark. A flash of amber is enough to connect a portrait, a playing card and a patch of burning leaves.',
 '脸、纸牌和落叶原本互不相干。我们收紧景别，压暗背景，让同一束琥珀色火光把它们连起来。')
 +note('Type & symbols','字体与符号','If every letter looked burnt, the words disappeared into the footage. I kept the shapes simple and roughed up the contours by hand. The forest symbol carries the same uneven line.',
 '火焰本身已经很抢眼，字形再复杂，字幕就容易淹没在画面里。我保留清晰的字母骨架，只在轮廓上手工做旧，让笔画呼应刻在林间的符号。',board('y-type','Lettering and forest symbol','字母与林中符号')+board('y-identity','Title and colour system','片名与色彩系统'),'pair')
 +note('Social series','社交媒体系列','The first three posts build a countdown. The next three pair a face with a single word. Read across the grid and the voices become a refrain. Prevail. Endure. Survive.',
 '第一组用三张帖子铺开预告与日期。第二组把人物和动词配对，单看是角色海报，连起来就成了一句关于生存的宣言。',board('y-post1','Launch teasers','预告与日期')+board('y-post2','Character series','角色海报'),'pair')
 +note('Campaign mockups','投放效果图','A billboard has a split second to register. The title and a single burn mark do the work there. On the streaming page, the same dark space leaves room for controls and episode artwork.',
 '经过户外大屏时，观众可能只看一眼。我们把片名放大，留下一道烧痕。回到流媒体首页，同一片暗部又能给播放按钮和剧集缩略图让出位置。',board('y-outdoor','Outdoor billboard','户外大屏')+board('y-station','Passageway installation','通道灯箱')+board('y-stream','Streaming homepage','流媒体首页'),'placements');
 if(i===17)return note('One point of focus','让视线有落点','My animation exercises each had their own rhythm. I kept the centre of the frame fixed across cuts and let one shape finish its turn before the next picked up the movement.',
 '每段练习都有自己的节奏，连起来时，视线容易跟丢。我把交接点放在画面中央，等一个形状转稳，再让下一个沿着它的方向出发。',strip)
 +note('Style frames','两版风格帧','In the first pass, light spilled in from the edges. I moved the colour into the geometry for the second pass. Now the blue diamond stays visible even as the space around it changes.',
 '第一版让光从边缘渗进来，第二版把蓝紫色收进几何体。周围的空间从平面翻成立体，中心那枚菱形始终看得见。',board('level-16','First study','初版风格帧')+board('level-21','Revised study','第二版风格帧'),'pair')
 +note('Motion tests','镜头与节奏测试','I separated the layers in After Effects and moved a virtual camera between them. I then adjusted the easing at each turn so the shape reads before the camera moves again.',
 '我在 After Effects 里拉开图层的前后距离，让虚拟摄影机穿行其中。转向前再调整缓动，给眼睛几帧时间看清形状。',board('level-33','Camera study','摄影机运动测试')+board('level-38','Animation study','动画测试'),'pair');
 if(i===18)return note('Lighting the compact','棚拍与布光','A direct reflection hid the lettering on the lid. Moving the light to one side picked out the relief and left the softer petals in shadow. I used refraction to let the next shot break apart.',
 '光线正对盒面时，反光会盖住字样。我从侧面打出一道窄光，先勾出浮雕的起伏，再让花瓣落进阴影。切到下一个镜头时，折射镜片把完整的轮廓拆开。',strip)
 +note('On set','搭景延时','The final frame is a tight close-up. A wider view of the studio shows how I set up the sweep and the space around the product.',
 '成片里，粉盒占满画面。把镜头拉远，就能看见背景纸如何从墙面垂到地上，留出摆放产品和灯具的空间。',watch('mao-making'),'asideFilm portraitFilm')
 +style('mao-board','I compared the same compositions in colour and in black and white. Without the gold, the rim of the compact still had to stand out against the petals.',
 '我把彩色画面和黑白画面摆在一起看。拿掉金色之后，粉盒的轮廓还要能从花瓣里跳出来。');
 return note('Clues in close-up','藏在特写里的线索','I wanted the audience to recognise the first film without replaying a scene. A playing card, chips and a plane each offer just enough of a clue. Tight framing holds back the rest.',
 '怎样让观众想起第一部，又保留魔术揭晓前的悬念？我用特写截取牌面、筹码和飞机的局部，让每个道具只透露一条线索。',strip)
 +style('now-board','I tested how far the colours could shift while the sequence still felt connected. Deep shadows hold the cuts together as the light moves from warm orange into red and violet.',
 '换一种光色，镜头之间还能连起来吗？我保留相近的暗部，让光从暖橙过渡到红与紫。色彩在变，道具却像是藏在同一间暗室里。')
}
function fitTitles(){
 for(const el of shell.querySelectorAll('.detail article h1,.film strong,.feature strong,.caseHeading h2,.grid strong')){
  el.style.removeProperty('font-size');
  const width=el.clientWidth;
  if(!width)continue;
  const natural=parseFloat(getComputedStyle(el).fontSize);
  if(el.scrollWidth>width+1)el.style.fontSize=Math.floor(natural*(width-2)/el.scrollWidth*10)/10+'px'
 }
}
function polishText(){
 if(cn)for(const p of shell.querySelectorAll('.detail p,.about p,.intro p')){
  const last=p.lastChild;
  if(last?.nodeType!==3)continue;
  const end=last.data.match(/[\u3400-\u9fff]{3,6}[。！？）》」』]*$/u);
  if(!end||!end.index)continue;
  const span=document.createElement('span');span.className='keepEnd';
  last.deleteData(end.index,end[0].length);span.textContent=end[0];p.append(span)
 }
 fitTitles();document.fonts?.ready.then(fitTitles)
}
addEventListener('resize',fitTitles);
function detail(i){
 const w=works[i],film=i>=16,l=film?4:16,a=film?16:0,base=film?'#motion':'#playground/'+filters[filter];
 const prev=route(a+(i-a+l-1)%l),next=route(a+(i-a+1)%l);
 const label=film?triangle+t('Play film','播放影片'):entryLabel(i)+' ↗';
 const extra=film?`<section class="making">${caseStory(i,`<div class="frames">${t(w.frames,w.stills).map((caption,k)=>`<figure><div><img loading="lazy" alt="" style="--part:${-100*k}%" src="${storage}loops/${i}.jpg"></div><figcaption><small>0${k+1}</small>${caption}</figcaption></figure>`).join('')}</div>`)}
 <a href="${next}" class="nextProject">${t('Next project','下一件作品')}　→　${title(a+(i-a+1)%l)}</a></section>`:'';
 return `<main class="page detail"><div class="detailTop"><a href="${base}">←　${film?t('All motion','全部动态作品'):t('Playground','互动实验')}</a><div class="step"><a aria-label="${t('Previous','上一个')}" class="btn" rel="prev" href="${prev}">←</a><small>${num(i-a+1)} / ${num(l)}</small><a aria-label="${t('Next','下一个')}" class="btn" rel="next" href="${next}">→</a></div></div>
 <div class="spread">
 ${film?watch(i):`<button type="button" class="poster" data-clip="${i}" data-open="${i}" aria-label="${entryLabel(i)}"><span class="thumb">${cover(i)}</span></button>`}
 <article><small class="${film?'pink':'acid'}">${tag(i)}　/　${film?clipTimes[i]:t(w.meta,w.cn[2])}</small><h1 class="${/[A-Za-z]/.test(title(i))?'latin':''}">${title(i)}</h1><p>${t(w.intro,w.cn[0])}</p>
 ${film?'<h3>'+t('My role','我的职责')+'</h3>':''}
 <p class="muted">${t(w.note,w.cn[1])}</p>
 ${accessNote(i)}<div class="actions">${w.alt?paired(i):launch(i,label,'btn '+(film?'rose':'lime'))}${film?'<a class="btn" href="#process" data-process>'+t('Case study','设计详解')+' ↓</a>':w.alt?'':historyLink(i)}</div>
 </article></div>${extra}</main>`;
}
function outcomes(){
 const [reads,shares]=outreach.reduce(([r,s],v)=>[r+v[2],s+v[4]],[0,0]);
 const rounded=Math.ceil(reads/1000)*1000;
 const reach=reads<rounded && reads>=rounded*.95?t('Nearly ','近 ')+rounded.toLocaleString('en-US'):reads.toLocaleString('en-US');
 const results=[[outreach.length,t('WeChat posts','公众号推文')],[reach,t('Reads','累计阅读')],[Math.floor(shares/50)*50+'+',t('Shares','累计转发')]];
 return figureRow(results)
}
function campaignImpact(stats){
 if(!stats)return '';
 return figureRow(stats.map(([en,zh,label,cnLabel])=>[t(en,zh),t(label,cnLabel)]))
}
function figureRow(results){
 return '<div class="impact"><div class="figures">'+results.map(([n,label])=>'<div><b>'+String(n).replace(/^(Nearly |近 )| [万萬]$/g,'<i>$&</i>')+'</b><small>'+label+'</small></div>').join('')+'</div></div>'
}
function cvButtons(){
 const label=t('Play video résumé','播放视频简历');
 return '<div class="cvlinks">'+launch(cvDefault(),cvTitle(),'btn lavender cvMain')+`<button class="btn lavender cvPlay" type="button" aria-label="${label}" title="${label}" data-open="bio">${triangle}</button></div>`
}
function metrics(s){
 return s.replace(/Magna Cum Laude|Dean[’']s List|优等荣誉|院长名单|(?:HK\$|US\$)?\d+(?:,\d{3})*(?:[MK]\+?|[%+]|[ ]?(?:余|多)?(?:万次|万人|个学季|套|款|人|名|次|组|类|个|份))?/gi,word=>'<mark>'+word+'</mark>')
}
function row(date,org,role,description,addon='',id=''){
 return `<section class="cvEntry" ${id?'id="'+id+'"':''}><small>${date.replace('Now',t('Present','至今')).replace('Current',t('Current','现任'))}</small><h3>${org}</h3><span class="role">${role}</span><div class="fold">${description?'<p>'+(id==='rednote'?description:metrics(description))+'</p>':''}${addon}</div></section>`
}
function volunteerEntry(entries){
 const events=[7,8].map((k,index)=>{
  const [date,name,,,en,zh]=entries[k];
  const label=t(name,index?'萨凡纳电影节':'CoMotion · 动态媒体设计专业活动');
  return `<li><div><time datetime="${date.replace('.','-')}">${date}</time><strong>${label}</strong></div><p>${t(en,zh)}</p></li>`
 }).join('');
 return row('2023 — 2024',t('Volunteer','志愿者'),t(...education[1][1]),'',`<ul class="eventList">${events}</ul>`)
}
// Recover the current About copy when the entry page has cached an older data.js.
if(document.currentScript && location.protocol==='https:' && !(window.studioProfile?.revision>=15)){
 import(storage+'data.js?rev=profile-15').then(()=>{
  const profile=window.studioProfile;
  if(!(profile?.revision>=15))return;
  if(view==='about' && !screenBox.open)render(true)
 }).catch(()=>{}); // The offline site keeps its last available text.
}
function resumeGroup(n,en,zh,items){
 const entries=window.studioProfile?.experience || experience;
 const pictograms=['M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3','M2 12l6-6 6 6-6 6z M10 12l6-6 6 6-6 6z','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','M2 9l10-5 10 5-10 5z M6 12v5l6 3 6-3v-5 M22 9v8'];
 const rows=items?items.map(k=>{
  if(k==='volunteer')return volunteerEntry(entries);
  let [date,org,role,job,en,zh]=entries[k];
  const orgCN=['香港理工大学内地学生学者联合会（PolyU CSSA）','SCADpro × Netflix <i>奈飞</i>','小红书','SCADpro × Deloitte <i>德勤</i>','腾讯（北美 &amp; 香港）','腾讯','美图'];
  if(k===2)org='Xiaohongshu (RedNote)';
  const plus=k===0?outcomes():k===2?campaignImpact(entries[k][6]):'';
  return row(date,n===2?t(role,job):t(org,orgCN[k]),n===2?t(org,orgCN[k]):t(role,job),t(en,zh),plus,k===0?'cssa':k===2?'rednote':'')
 }).join(''):education.filter(entry=>entry[5]!==false).map(([date,org,course,abbr,copy])=>row(date,t(...org)+(abbr[0]?' <i>('+abbr[0]+')</i>':''),t(...course),t(...copy))).join('');
 return `<section class="cvGroup g${n}"><h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pictograms[n]}"/></svg>${t(en,zh)}</h2>${rows}</section>`;
}
function about(){
 return `<main class="page about"><article><small class="acid">${t('ABOUT　 /　 HONG KONG','关于我　 /　 香港')}　 UTC +8</small><h1 class="greeting">${t('Hi, I’m <span>Crystal Chen.</span>','你好，我是<span>陈玥如（Crystal）</span>')}</h1>
 <p class="profession">${t('Multimedia designer, photographer & creative coder.','多媒体设计师、摄影师与创意编程者。')}</p>
 <p class="muted bio">${t('I studied motion media design and photography. At Xiaohongshu and Tencent, I worked on ads, motion design for digital products and CG animation. I also like to use code and AI to build prototypes my teammates and I can play with, exploring how a scene responds to a gesture.','我学的是动态媒体设计和摄影。在小红书和腾讯，我做过广告创意、产品动效和 CG 动画。现在，我也喜欢用代码和 AI 把想法做成能动手玩的原型，和团队一起试试，看画面会怎样回应人的动作。')}</p>
 ${cvButtons()}<div class="actions"><a class="btn" href="#reels">${t('Reels','作品短片')} ↗</a>${link('https://www.linkedin.com/in/yuerucrystalchen2004','LinkedIn')}</div>
 <small class="acid">${t('GET IN TOUCH','联系我')}</small><a class="email" href="#contact">${mail} ↗</a></article>
 <div class="portrait"><img src="${storage}assets/yueru-field.jpg" alt="${t('Crystal Chen photographing the coast','陈玥如在海边拍摄')}">${icon}</div>
 <section class="experience">
 ${resumeGroup(0,'Internships & industry projects','实习与企业合作',[1,2,3,5,6])}
 ${resumeGroup(3,'Education','教育背景')}
 ${resumeGroup(2,'Campus & community','校园与社群',[0,4,'volunteer'])}
 </section></main>`
}
function reels(){
 return `<main class="page detail reels"><div class="detailTop"><a href="#motion">←　${t('All motion','全部动态作品')}</a></div>
 <div class="spread">${watch('reel')}
 <article><small class="acid">DEMO REEL　/　00:44</small><h1>${t("SCREEN & PLAY","影像与互动")}</h1><p>${t('A burning playing card, a flower that follows your hand and a miniature wardrobe for pets. A selection of my motion design, interactive websites and AI experiments.','从一张燃烧的纸牌，到随手势盛开的花，再到为宠物设计的 AI 衣橱。这里收录了我的动态作品、互动网站和 AI 创作。')}</p><div class="actions">${launch('reel',triangle+t('Watch reel','播放作品短片'))}<a class="btn" href="#playground">${t('Try the projects','体验互动作品')} ↗</a></div></article></div>
 <div class="spread resumeReel">${watch('bio')}
 <article><small class="acid">RÉSUMÉ REEL　/　00:56</small><h2>${t('Video résumé','视频简历')}</h2>
 <p>${t('My journey in 56 seconds, from design school to the studio.','用 56 秒，和你聊聊我的经历。')}</p>
 <div class="actions">${launch('bio',triangle+t('Play résumé','播放视频简历'),'btn lavender')}<a class="btn" href="#about">${t('About me','关于我')} ↗</a></div></article></div></main>`
}
function shelf(){
 
 return `<section class="shelf" aria-label="${t('Selected work','精选作品')}">${lineup.map(([i,a,b],k)=>`<div class="panel" style="--hue:${a};--rim:${b}"><div class="litFrame"><a class="film" href="${route(i)}" data-clip="${i}"><div class="thumb">${pic(i,true)}</div><small>${num(k+1)}　/　${tag(i)}</small><strong>${title(i)}</strong><span class="play">↗</span></a></div></div>`).join('')}</section>`
}
let coverWatch, covers=[];
function stopPreview(){
 for(const v of covers)v.pause()
}
function syncCovers(){
 for(const v of covers){
  if(still||screenBox.open||document.hidden||v.covered||!v.visible)v.pause();
  else{
   if(!v.hasAttribute('src'))v.src=v.dataset.src;
   v.play().catch(()=>{})
  }
 }
}
let artworkWatch;
// Paint a low-resolution light field from the actual frame. A little
// temporal blending keeps fast edits from flashing against the page.
function mountHalo(video,frame){
 const canvas=document.createElement('canvas');
 const soft=matchMedia('(pointer:coarse), (hover:none), (max-width:830px)').matches;
 canvas.className='ambientFrame'+(soft?' softLight':'');
 canvas.width=soft?100:24;canvas.height=soft?132:15;
 canvas.setAttribute('aria-hidden','true');
 const output=canvas.getContext('2d',{alpha:soft});if(!output)return;
 frame.prepend(canvas);
 // Composite a feathered copy of the sampled light for touch browsers.
 // WebKit can clip a CSS blur to its unfiltered quad during a tap.
 let c=output,mask;
 if(soft){
  const source=document.createElement('canvas');
  source.width=12;source.height=16;
  c=source.getContext('2d',{alpha:false});
  mask=document.createElement('canvas');mask.width=canvas.width;mask.height=canvas.height;
  const m=mask.getContext('2d'),field=m.createImageData(mask.width,mask.height);
  for(let y=0;y<mask.height;y++)for(let x=0;x<mask.width;x++){
   const dx=Math.max(0,Math.abs(x+.5-mask.width/2)-30);
   const dy=Math.max(0,Math.abs(y+.5-mask.height/2)-45);
   const d=Math.max(0,Math.min(1,(Math.hypot(dx,dy)-1)/18));
   field.data[(y*mask.width+x)*4+3]=Math.round(255*(1-d*d*(3-2*d)));
  }
  m.putImageData(field,0,0);
 }
 let last=-Infinity,token=0,painting=false,disposed=false;
 const w=c.canvas.width,h=c.canvas.height;
 function paint(src){
  const x=src.videoWidth||src.naturalWidth,y=src.videoHeight||src.naturalHeight;
  if(!x||!y)return;
  const aspect=frame.clientWidth/Math.max(1,frame.clientHeight),sw=Math.min(x,y*aspect),sh=Math.min(y,x/aspect);
  const sample=(z,alpha)=>{
   c.globalAlpha=alpha;
   c.drawImage(src,(x-sw*z)/2,(y-sh*z)/2,sw*z,sh*z,0,0,w,h);
  };
  sample(1,painting ? .38 : 1);
  sample(.56,.20);
  if(soft){
   output.globalCompositeOperation='copy';
   output.drawImage(c.canvas,0,0,canvas.width,canvas.height);
   output.globalCompositeOperation='destination-in';
   output.drawImage(mask,0,0);
  }
  if(!painting)canvas.classList.add('lit');
  painting=true;
 }
 const poster=frame.querySelector('img');
 const prime=()=>{if(!disposed&&!painting)paint(poster)};
 if(poster.complete)prime();else poster.addEventListener('load',prime,{once:true});
 function step(now){
  token=0;
  if(disposed||video.paused||!video.visible||video.covered||screenBox.open||document.hidden)return;
  if(now-last>93&&video.readyState>=2){paint(video);last=now}
  start()
 }
 function start(){
  if(!token&&!disposed)token=video.requestVideoFrameCallback?video.requestVideoFrameCallback(step):requestAnimationFrame(step)
 }
 video.addEventListener('playing',start);
 video.releaseHalo=()=>{disposed=true;video.removeEventListener('playing',start);
  poster.removeEventListener('load',prime);
  if(token){if(video.cancelVideoFrameCallback)video.cancelVideoFrameCallback(token);else cancelAnimationFrame(token)}
 }
}
function clearCovers(){
 stopScenes();stopScenes=()=>{};
 artworkWatch?.disconnect();
 coverWatch?.disconnect();stopPreview();
 for(const v of covers){v.releaseHalo?.();v.removeAttribute('src');v.load()}
 covers=[]
}
function mountCovers(){
 mountScenes();
 const artNodes=shell.querySelectorAll('.kinetic');
 if(!still&&artNodes.length){
  if(window.IntersectionObserver){
   artworkWatch=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('onstage',e.isIntersecting)},{threshold:.03});
   artNodes.forEach(el=>artworkWatch.observe(el))
  }else artNodes.forEach(el=>el.classList.add('onstage'))
 }
 const clips=['0','2','4','5','8','16','17','18','19','reel','bio'];
 if(still||navigator.connection?.saveData||!window.IntersectionObserver)return;
 coverWatch=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.visible=entry.isIntersecting;
  syncCovers()
 },{threshold:0.01});
 for(const el of shell.querySelectorAll('[data-clip]')){
  const id=el.dataset.clip,thumb=el.querySelector('.thumb');
  if(!clips.includes(id)||!thumb)continue;
  const v=document.createElement('video');
  v.dataset.src=id==='bio'?bioPreview:id==='8'?storage+(el.classList.contains('feature')?'loops/':'hd/')+'encore-memory.mp4':el.classList.contains('feature')?storage+'loops/'+id+'.mp4':storage+(id==='reel'||id==='2'||sharp(id)?'hd/':'loops/')+id+'.mp4';
  v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
  v.setAttribute('aria-hidden','true');v.setAttribute('disablepictureinpicture','');
  v.preload='none';v.addEventListener('playing',()=>v.classList.add('show'));
  v.addEventListener('error',()=>v.classList.remove('show'));
  thumb.append(v);covers.push(v);coverWatch.observe(v);
  if(el.parentElement?.classList.contains('litFrame'))mountHalo(v,el.parentElement);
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
let transition;
// The browser may target the root snapshot until the page cut ends.
let switchIntent;
document.addEventListener('pointerdown',e=>{
 switchIntent=null;
 if(!transition)return;
 if(!screenBox.open&&e.isPrimary&&e.button===0){
  for(const el of shell.querySelectorAll('.langs [data-lang]')){
   const {left,right,top,bottom}=el.getBoundingClientRect();
   if(e.clientX>=left&&e.clientX<right&&e.clientY>=top&&e.clientY<bottom)
    switchIntent={lang:el.dataset.lang,x:e.clientX,y:e.clientY,time:e.timeStamp};
  }
 }
 transition.skipTransition?.()
},{capture:true,passive:true});
document.addEventListener('pointercancel',()=>{switchIntent=null});
document.addEventListener('click',e=>{
 const intent=switchIntent;switchIntent=null;
 if(!intent||!e.detail||screenBox.open||e.target.closest('button,a')||e.timeStamp-intent.time>750||Math.hypot(e.clientX-intent.x,e.clientY-intent.y)>10)return;
 shell.querySelector('.langs [data-lang="'+intent.lang+'"]')?.click();
},true);
function navigate(){
 if(still||document.hidden||screenBox.open||location.hash.startsWith('#playground/')&&view==='playground')return render();
 const step=pages.indexOf(location.hash.slice(1).split('/')[0])-pages.indexOf(view);
 document.documentElement.dataset.direction=step<0?'back':'forward';
 if(!document.startViewTransition){
  render();
  if(shell.animate)shell.animate([{filter:'blur(6px)',opacity:.55},{filter:'none',opacity:1}],{duration:330,easing:'cubic-bezier(.22,.72,.24,1)'});
  return
 }
 transition?.skipTransition?.();
 transition=document.startViewTransition(()=>render());
 const current=transition;
 current.ready.catch(()=>{});
 const done=()=>{if(transition===current)transition=null};
 current.finished.then(done,done);
}
// The Wix client and form IDs are public. No site-owner credentials are used by visitors.
function makeResumeRegistry(clientId,formId){
 const post=async(path,body,signal,visitorToken)=>{
   const headers={'Content-Type':'application/json'};
   if(visitorToken)headers.Authorization=visitorToken;
   const response=await fetch('https://www.wixapis.com/'+path,{method:'POST',mode:'cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers,body:JSON.stringify(body),signal});
   if(!response.ok)throw Error((visitorToken?'Submit ':'Session ')+response.status);
   return response.json()
 };
 return async function registerResume({role,method,contact,organization,edition,message},signal){
   if(!clientId||!formId||!['zh','tc','en'].includes(edition)||!role||!['phone','email'].includes(method)||!contact)throw Error('Missing field');
   const {access_token}=await post('oauth2/token',{clientId,grantType:'anonymous'},signal);
   if(!access_token)throw Error('Visitor session unavailable');
   const submissions={role,contact,resume_language:cvEditions[edition].name};
   if(organization)submissions.organization=organization;
   if(message)submissions.message=message;
   const saved=await post('form-submission-service/v4/submissions',{submission:{formId,submissions}},signal,access_token);
   const submission=saved?.submission??saved;
   // A visitor receipt may precede final processing in the Wix dashboard.
   if(!submission || submission.error || (submission.formId && submission.formId!==formId) || /FAIL|ERROR|CANCEL|DECLIN|REJECT|SPAM|PAYMENT|BLOCK/i.test(String(submission.status)))throw Error('Submission not confirmed');
   if(!submission?.id && !submission?._id && !saved?.submissionId && submission?.status!=='CONFIRMED')throw Error('Missing receipt');
   return true
 }
}
const saveVisit=makeResumeRegistry('b85a2b15-ffd4-4f25-98ed-a3b015db3a86','1e4feddb-beb6-4a7b-94c3-779fc6c3af00');
const cvEditions={
 zh:{name:'中文简历',file:'resume-zh.pdf',label:'简体中文',short:'简'},
 tc:{name:'繁體中文履歷',file:'resume-tc.pdf',label:'繁體中文',short:'繁'},
 en:{name:'English Résumé',file:'resume.pdf',label:'English',short:'EN'}
};
const cvDefault=()=>locale==='zh-Hant'?'tc':locale==='zh'?'zh':'en';
const cvTitle=()=>cvL('Resume','简历','履歷');
const cvImage=(key,n)=>storage+'cv/'+key+n+'.preview.'+(key==='tc'?'webp':'png');
let cvSaving=null,cvRegistered=false;
const hasCV=()=>cvRegistered||prefs.get('resume-registered')==='1';
function cvPicker(key){
 return '<div role="group" class="cvPicker" aria-label="'+cvL('Resume language','简历语言','履歷語言')+'">'+['en','zh','tc'].map(id=>{
  const item=cvEditions[id];
  return `<button type="button" data-edition="${id}" aria-label="${item.label}" aria-pressed="${id===key}"><span>${item.label}</span><b>${item.short}</b></button>`
 }).join('')+'</div>'
}
addEventListener('pagehide',()=>cvSaving?.abort());
function noteLength(s){return Array.from(s.replace(/[\s\p{Cf}]/gu,'')).length}
async function recordCV(key,entry,form){
 if(cvSaving)return;
 const ctrl=cvSaving=new AbortController(),signal=ctrl.signal;
 const timeout=setTimeout(()=>ctrl.abort(),18000);
 const status=form.querySelector('[role=alert]'),submit=form.querySelector('[type=submit]');
 const l=cvL;
 form.setAttribute('aria-busy','true');
 for(const el of form.elements)el.disabled=true;
 submit.textContent=l('Opening…','正在打开…','正在開啟…');
 try{
  // A slow preview must not cause a second registration.
  if(!hasCV())await saveVisit({...entry,edition:key},signal);
  cvRegistered=true;
  prefs.set('resume-registered','1');
  if(!form.isConnected||signal.aborted)return;
  form.reset();openScreen(key)
 }catch(err){
  if(!form.isConnected)return;
  console.warn('Résumé registration',/^(Submit [0-9]{3}|Session [0-9]{3}|Missing receipt|Submission not confirmed|Visitor session unavailable)$/.test(err.message)?err.message:err.name);
  for(const el of form.elements)el.disabled=false;
  form.removeAttribute('aria-busy');
  status.textContent=l('Could not confirm your entry. Check your connection and retry.','未能确认登记，请检查网络后重试。','未能確認登記，請檢查網絡後重試。');
  submit.textContent=l('Try again','重新提交','重新提交');
  submit.focus()
 }finally{
  clearTimeout(timeout);
  if(cvSaving===ctrl)cvSaving=null
 }
}

const cvL=(en,zh,hant)=>locale==='zh-Hant'?hant:t(en,zh);
function cleanCVContact(method,value){
 const s=value.trim();
 if(method==='email'){
  if(s.length>254||!s.includes('@'))return '';
  const [left,right,...rest]=s.split('@');
  if(rest.length||!left||left.length>64||!right||left.startsWith('.')||left.endsWith('.')||left.includes('..'))return '';
  if(!/^[a-z0-9.!#$%&'*+/=?^_\x60{|}~-]+$/i.test(left)||!/[.][a-z]{2,63}$/i.test(right))return '';
  if(!right.split('.').every(v=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(v)))return '';
  return left+'@'+right.toLowerCase()
 }
 if(method!=='phone'||!/^\+?[\d ()-]+$/.test(s)||s.length>32||!/^([^()]*(\(\d+\))?[^()]*)$/.test(s))return '';
 const n=s.replace(/[- ()]/g,'');
 if(!/^\+?\d{8,15}$/.test(n)||/^\+0/.test(n)||/^\+?(\d)\1+$/.test(n))return '';
 if(n.startsWith('+86')&&!/^\+861[3-9]\d{9}$/.test(n))return '';
 if(n.startsWith('+852')&&!/^\+852\d{8}$/.test(n))return '';
 return n
}
function cvForm(key){
 const l=cvL,name=cvTitle();
 const roles=[['recruiter',l('HR / Recruiter','人力资源 / 招聘','人力資源 / 招聘')],['manager',l('Hiring manager / Founder','用人部门主管 / 企业负责人','部門主管 / 企業負責人')],['designer',l('Industry professional','行业同行','業界同儕')],['faculty',l('Educator / Researcher','教师 / 研究人员','教師 / 研究人員')],['student',l('Student / Alumni','学生 / 校友','學生 / 校友')],['other',l('Other','其他','其他')]];
 const email=l('Email','邮箱','電郵'),phone=l('Mobile','手机','手提電話');
 return '<div class="bar"><strong>Crystal Chen</strong><button class="close" aria-label="'+l('Close','关闭','關閉')+'" data-close>×</button></div>'+
 '<div class="cvAccess"><form class="visitor" novalidate autocomplete="off" aria-labelledby="resumeTitle">'+
 '<div class="cvHeading"><h2 id="resumeTitle">'+name+'</h2>'+icon+'</div>'+
 '<p class="cvHint">'+l('Register once in this browser to view and download all three versions.','在此浏览器登记一次，即可查看和下载简体中文、繁体中文和英文版。','在此瀏覽器登記一次，即可查看及下載繁體中文、簡體中文和英文版。')+'</p>'+
 '<label for="visitorRole">'+l('Your role','你的身份','你的身份')+' <em>*</em></label>'+
 '<select required id="visitorRole"><option value="" disabled selected>'+l('Select your role','请选择身份','請選擇身份')+'</option>'+roles.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('')+'</select>'+
 '<div class="methodRow"><label for="visitorContact">'+l('Contact','联系方式','聯絡方式')+' <em>*</em></label><div class="cvMethods" role="group" aria-label="'+l('Contact method','联系方式类型','聯絡方式類型')+'"><button type="button" data-method="email" aria-pressed="true">'+email+'</button><button type="button" data-method="phone" aria-pressed="false">'+phone+'</button></div></div>'+
 '<input type="email" autocomplete="email" id="visitorContact" required maxlength="254" autocapitalize="off" spellcheck="false" placeholder="name@example.com">'+
 '<label for="visitorOrg">'+l('Company, organization or school','公司、机构或学校','公司、機構或學校')+' <span>'+l('(optional)','（选填）','（選填）')+'</span></label>'+
 '<input id="visitorOrg" autocomplete="organization" maxlength="100" placeholder="'+l('Organization name','请输入名称','請輸入名稱')+'">'+
 '<details class="cvNote"><summary>'+l('Message (optional)','留言（选填）','留言（選填）')+'</summary><textarea aria-label="'+l('Message','留言','留言')+'" maxlength="400" placeholder="'+l('Briefly describe your reason for visiting (10 or more characters).','可以简单说说你的来意，或想了解的工作经历（至少 10 个字）。','可以簡單說說你的來意，或想了解的工作經歷（至少 10 個字）。')+'"></textarea></details>'+
 '<p id="visitorStatus" role="alert"></p><button type="submit" class="btn lime">'+l('Register & view résumé','登记并查看简历','登記並查看履歷')+' ↗</button></form></div>'
}
function askVisitor(key){
 screenBox.innerHTML=cvForm(key);
 screenBox.showModal();document.body.classList.add('locked');
 const form=screenBox.querySelector('.visitor'),role=form.querySelector('select'),contact=form.querySelector('#visitorContact'),status=form.querySelector('[role=alert]');
 const l=cvL;
 const note=form.querySelector('textarea'),org=form.querySelector('#visitorOrg');
 let method='email';const inputs={email:'',phone:''};
 const reset=()=>{status.textContent='';for(const x of [contact,role,note]){x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')}};
 form.addEventListener('input',reset);
 const buttons=form.querySelectorAll('[data-method]');
 buttons.forEach(btn=>btn.addEventListener('click',()=>{
  if(method===btn.dataset.method)return;
  inputs[method]=contact.value;
  method=btn.dataset.method;reset();
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  const tel=method==='phone';
  contact.type=contact.autocomplete=tel?'tel':'email';contact.maxLength=tel?32:254;
  contact.placeholder=tel?l('8–15 digits, country code optional','8–15 位数字，可带国际区号','8–15 位數字，可加國際區號'):'name@example.com';
  contact.value=inputs[method];contact.focus()
 }));
 const invalid=(field,message)=>{field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','visitorStatus');status.textContent=message;field.focus()};
 form.addEventListener('submit',event=>{
  event.preventDefault();reset();
  if(!role.value)return invalid(role,l('Select your role.','请选择身份。','請選擇身份。'));
  const value=cleanCVContact(method,contact.value);
  if(!value)return invalid(contact,method==='email'?l('Enter a valid email address.','请输入完整的邮箱地址。','請輸入有效的電郵地址。'):l('Enter a valid mobile number with 8–15 digits.','请输入有效的手机号，含 8–15 位数字。','請輸入有效的手提電話號碼，含 8–15 位數字。'));
  const message=note.value.trim();
  if(message&&noteLength(message)<10){note.closest('details').open=true;return invalid(note,l('Write at least 10 characters or leave the message blank.','留言请至少填写 10 个字，也可以留空。','留言請至少填寫 10 個字，也可以留空。'))}
  recordCV(key,{role:role.selectedOptions[0].textContent,roleKey:role.value,method,contact:value,organization:org.value.trim(),message},form);
 });
}

function gestureNotice(i){
 const say=(en,zh,tw)=>locale==='zh-Hant'?tw:t(en,zh);
 const heading=say('Hand tracking','手势互动','手勢互動');
 screenBox.setAttribute('aria-label',heading);screenBox.setAttribute('aria-describedby','gestureDescription');
 screenBox.innerHTML=`<div class="cameraPrompt">
  <svg width="42" height="42" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><rect x="2" y="7" width="19" height="18" rx="5"/><path d="M21 13l8-4v14l-8-4z"/><circle cx="12" cy="16" r="4"/></svg>
  <h2 id="gestureHeading">${heading}</h2>
  <p id="gestureDescription">${say('The first load may take a moment. Allow camera access when prompted so your hand movements can control the artwork.','首次加载可能需要一点时间。请在浏览器提示时允许使用摄像头，用手势控制画面。','首次載入可能需要一點時間。請在瀏覽器提示時允許使用相機，以手勢控制畫面。')}</p>
  <label><input type="checkbox" id="skipGesture"> ${say('Don’t show this again','下次不再提示','下次不再提示')}</label>
  <div><button type="button" class="btn" data-close>${say('Cancel','取消','取消')}</button><button type="button" class="btn lime" data-gesture-start="${i}">${say('Continue','继续体验','繼續體驗')} ↗</button></div>
 </div>`;
 if(!screenBox.open)screenBox.showModal();
 document.body.classList.add('locked');
}
function openScreen(key,confirmed=false){
 stopPreview();const alt=/^alt/.test(key),bonus=bonusFilms[key],cv=Object.hasOwn(cvEditions,key),bio=key==='bio',i=bonus||cv||bio||key==='reel'?key:Number(alt?key.slice(3):key),film=bio||!!bonus||i==='reel'||i>=16;
 if(Number.isInteger(i)&&i>=0&&i<4&&!confirmed&&prefs.get('skipGesture')!=='1')return gestureNotice(i);
 screenBox.removeAttribute?.('aria-describedby');screenBox.setAttribute('aria-label','Screen & Play');
 if(cv&&!hasCV())return askVisitor(key);
 const name=bonus?t(...bonus.name):cv?cvTitle():bio?t('Video résumé','视频简历'):i==='reel'?t('Screen & Play','影像与互动'):title(i);
 const src=alt?works[i].alt:bonus?storage+'cases/'+key+'.mp4':cv?storage+cvEditions[i].file:bio?biography:film?movie(i):projectURL(i);
 const mode=cv?'cv':film?'movie':'embed';
 const extra=film?'<button data-full class="btn">'+t('Full screen','全屏')+' ⛶</button>':cv?'<button type="button" class="btn cvZoom" aria-label="'+t('Zoom','缩放')+'" aria-pressed="false">＋</button><a class="btn cvDownload" target="_blank" rel="noopener" href="'+src+'?v=20270101cv45" download="Yueru-Chen-'+key+'.pdf">'+t('Download','下载')+' ↓</a>':'<button class="btn" data-full>'+t('Full screen','全屏')+' ⛶</button>';
 const body=cv?'<div class="cvPages" tabindex="0" role="region" aria-label="'+name+'"><div>'+[0,1].map(n=>'<img width="1786" height="'+(key==='tc'?2526:2527)+'" draggable="false" src="'+cvImage(key,n)+'" alt="'+cvEditions[key].name+' · '+(n+1)+' / 2">').join('')+'</div></div>':film?`<video autoplay controls playsinline poster="${bio?bioPoster:bonus?caseURL(bonus.poster):art(i)}" src="${src}"></video>`: `<iframe title="${name}" src="${src}" allow="${i<4?'camera; ':''}${i===14?'microphone; ':''}fullscreen; accelerometer; gyroscope" allowfullscreen></iframe>`;
 screenBox.innerHTML=localize(`<div class="bar${cv?' cvBar':''}"><strong>${name}</strong>${extra}<button class="close" aria-label="${t('Close','关闭')}" data-close>×</button></div>${accessBar(i,alt,src)}<div class="stage ${mode}">${body}</div>`);
 if(!screenBox.open)screenBox.showModal();document.body.classList.add('locked');
 if(cv){
  const pages=screenBox.querySelector('.cvPages'),z=screenBox.querySelector('.cvZoom');
  screenBox.setAttribute('aria-label',cvEditions[key].name);
  z.insertAdjacentHTML('beforebegin',cvPicker(key));
  for(const button of screenBox.querySelectorAll('[data-edition]'))button.onclick=()=>{
   if(button.dataset.edition===key)return;
   openScreen(button.dataset.edition);
   screenBox.querySelector('[data-edition][aria-pressed=true]').focus()
  };
  const download=screenBox.querySelector('.cvDownload');
  download.onclick=async event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||download.dataset.fallback)return;
   event.preventDefault();
   if(download.ariaBusy==='true')return;
   download.ariaBusy='true';
   const old=download.textContent;download.textContent='PDF …';
   try{
    const response=await fetch(download.href,{signal:AbortSignal.timeout(18000)});
    if(!response.ok)throw Error('PDF unavailable');
    const file=await response.blob();
    if(!file.size||!file.type.includes('pdf'))throw Error('Unexpected document');
    if(!download.isConnected)return;
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=download.download;
    screenBox.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    download.textContent=old
   }catch{
    download.dataset.fallback='1';download.removeAttribute('download');download.textContent=cvL('Open PDF','打开 PDF','開啟 PDF')+' ↗'
   }finally{download.removeAttribute('aria-busy')}
  };
  screenBox.querySelector('.close').focus();
  function zoom(x,y){
   const a=(pages.scrollLeft+x)/pages.scrollWidth,b=(pages.scrollTop+y)/pages.scrollHeight;
   const large=pages.classList.toggle('magnify');
   z.setAttribute('aria-pressed',String(large));z.textContent=large?'−':'＋';
   pages.scrollTo({left:a*pages.scrollWidth-x,top:b*pages.scrollHeight-y,behavior:'instant'})
  }
  z.onclick=()=>zoom(pages.clientWidth/2,pages.clientHeight/2);
  pages.onclick=e=>{if(e.target.tagName==='IMG'){let box=pages.getBoundingClientRect();zoom(e.clientX-box.left,e.clientY-box.top)}};
  for(const img of pages.querySelectorAll('img'))img.onerror=()=>{
    if(!pages.isConnected)return;
    pages.innerHTML='<a class="btn lime" href="'+src+'?v=20270101cv45" target="_blank" rel="noopener">'+localize(t('Open PDF','打开 PDF'))+' ↗</a>';z.remove()
  };
 }
 const v=screenBox.querySelector('video');
 if(v){
 v.addEventListener('error',()=>{if(!v.isConnected)return;v.parentElement.innerHTML=link(src,localize(t('Open video','打开视频')),'btn rose')},{once:true});
 v.play().catch(()=>{});
 }
}
function closeScreen(){
 cvSaving?.abort();cvSaving=null;
 if(!screenBox.open)return;
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 screenBox.close();screenBox.removeAttribute?.('aria-describedby');screenBox.setAttribute('aria-label','Screen & Play');screenBox.replaceChildren();document.body.classList.remove('locked');syncCovers();if(/^#(about|reels)\//.test(location.hash))history.replaceState(null,'','#'+view)
}
screenBox.addEventListener('cancel',e=>{e.preventDefault();closeScreen()});
function highlights(){
 let list=[17,16,2,0,18,19],words=cn?['弹跳','引燃','环绕','绽放','微光','幻象']:['BOUNCE','IGNITE','ORBIT','BLOOM','GLOW','ILLUSION'],j=0,playing=!still,start=performance.now(),elapsed=0,frame;
 const stage=$('.story'),bar=$('.meter');let activeMedia,waitSince,queued;
 function slide(n){
 j=(n+list.length)%list.length;let i=list[j];elapsed=0;start=performance.now();
 stage.innerHTML=localize(`<div class="chapter${i===2?' orbit':''}">${pic(i)}</div><section><small>${num(j+1)} / 06　　${tag(i)}</small><h1>${words[j]}</h1><a class="btn lime" href="${route(i)}">${title(i)} ↗</a></section>`);
 bar.innerHTML=localize(list.map((v,k)=>`<button aria-label="${title(v)}" data-chapter="${k}"><i style="transform:scaleX(${k<j?1:0})"></i></button>`).join(''));
 activeMedia=null;waitSince=performance.now();
 if(!still&&!navigator.connection?.saveData){
  activeMedia=queued?.dataset.id===String(i)?queued:makeVideo(i);
  stage.querySelector('.chapter').append(activeMedia);
  if(!playing)activeMedia.pause();
  else activeMedia.play().catch(()=>{});
  const next=list[(j+1)%list.length];
  queued=makeVideo(next);
 }
 }
 function makeVideo(key){
  const node=document.createElement('video');
  node.muted=true;node.defaultMuted=true;node.playsInline=true;node.loop=true;
  node.setAttribute('aria-hidden','true');node.preload="auto";node.dataset.id=String(key);
  node.src=storage+'hd/'+key+'.mp4';
  return node
 }
 function toggle(){
 playing=!playing;start=performance.now();const v=stage.querySelector('video');
 if(v)playing?v.play().catch(()=>{}):v.pause();
 $('[data-pause]').innerHTML=playing?'Ⅱ':triangle;
 }
 function tick(now){
 if(playing&&!document.hidden&&(!activeMedia||activeMedia.readyState>=2||activeMedia.error||now-waitSince>2600)){elapsed+=Math.max(0,Math.min(80,now-start));if(elapsed>=3900)slide(j+1);bar.children[j].firstChild.style.transform='scaleX('+elapsed/3900+')'}
 start=now;frame=requestAnimationFrame(tick)
 }
 story={jump:slide,next:n=>slide(j+n),toggle};slide(0);tick(start);
 cleanup=()=>{cancelAnimationFrame(frame);queued?.pause();queued?.removeAttribute('src');story=null}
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
addEventListener('touchstart',e=>{finger=e.touches.length===1&&!screenBox.open&&!e.target.closest('.categories,.workBelt')?e.touches[0]:null},{passive:true});
addEventListener('touchend',e=>{if(!finger)return;let dx=finger.clientX-e.changedTouches[0].clientX,dy=Math.abs(finger.clientY-e.changedTouches[0].clientY);if(Math.abs(dx)>Math.max(64,dy*1.7))swipe(Math.sign(dx));finger=null},{passive:true});
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&shownHint){toggleHint(null);return}
 if(screenBox.open||e.target.closest?.('.langs,.workBelt'))return;
 if(e.key==='Escape'&&story)location.hash='home';
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')swipe(e.key==='ArrowRight'?1:-1);
 if(e.code==='Space'&&story&&e.target===document.body){e.preventDefault();story.toggle()}
});
document.addEventListener('click',e=>{
 
 if(e.target.closest('[data-process]')){e.preventDefault();$('.making')?.scrollIntoView({behavior:still?'instant':'smooth'});return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('gestureStart'in d){
  if(screenBox.querySelector('#skipGesture')?.checked)prefs.set('skipGesture','1');
  openScreen(d.gestureStart,true);screenBox.querySelector('[data-close]')?.focus();return
 }
 if('hint'in d){toggleHint(shownHint===b&&e.pointerType!=='mouse'?null:b);return}
 if('board'in d){inspectBoard(b);return}
 if('open'in d){transition?.skipTransition?.();openScreen(d.open)}
 if('close'in d)closeScreen();
 if('full'in d){let v=screenBox.querySelector('video, iframe');if(v?.requestFullscreen)v.requestFullscreen().catch(()=>{});else v?.webkitEnterFullscreen?.()}
 if('journal'in d){transition?.skipTransition?.();journal(Number(d.journal));return}
 if('phase'in d){const li=$('#phase'+d.phase);li?.scrollIntoView({behavior:still?'instant':'smooth',block:'start'});return}
 if('lang'in d){locale=d.lang;cn=locale!=='en';prefs.set('lang',locale);let u=new URL(location);u.searchParams.set('lang',locale);history.replaceState(null,'',u);render(true)}
 if('motion'in d){still=!still;prefs.set('motion',still?'off':'on');render(true)}
 if('dir'in d)story.next(Number(d.dir));
 if('chapter'in d)story.jump(Number(d.chapter));
 if('pause'in d)story.toggle()
});
const pointer=document.createElement('div');pointer.className='cursor';document.body.append(pointer);
let mag;
function release(){if(mag){mag.style.translate='';mag=null}}
document.addEventListener('pointermove',e=>{

 if(e.pointerType!=='mouse'||still||screenBox.open)return;
 let hit=e.target.closest('a,button'),m=e.target.closest('.btn,.wordmark,.tools>button');
 pointer.style.translate=e.clientX+'px '+e.clientY+'px';pointer.className='cursor live'+(hit?' over':'');
 if(mag!==m)release();
 if(m){mag=m;let r=m.getBoundingClientRect();m.style.translate=(e.clientX-r.left-r.width/2)*.12+'px '+(e.clientY-r.top-r.height/2)*.15+'px'}
},{passive:true});
document.addEventListener('pointerleave',()=>{pointer.className='cursor';release()});
document.addEventListener('visibilitychange',()=>{syncCovers()});
function inviteScroll(page){
 if(still||screenBox.open||scrollY>8||!['home','about'].includes(page))return;
 const host=$(page==='home'?'.rotation':'.about'),key='studio-scroll-'+page;
 if(!host||!document.createElementNS||document.documentElement.scrollHeight<=innerHeight+35)return;
 try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1')}catch{}
 const cue=document.createElement('span');
 cue.className='scrollCue';cue.setAttribute('aria-hidden','true');
 cue.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 12l7 7 7-7"/></svg>';
 host.append(cue);
 const remove=()=>{cue.remove();removeEventListener('scroll',remove)};
 addEventListener('scroll',remove,{passive:true,once:true});cue.addEventListener('animationend',e=>{if(e.target===cue)remove()});
 const previous=cleanup;cleanup=()=>{remove();previous()}
}

let lastHash='';
function render(keep=false){
 cleanup();clearCovers();closeScreen();release();pointer.className='cursor';
 const old=lastHash;scrollMap.set(old,scrollY);lastHash=location.hash;
 let [key,part]=lastHash.slice(1).split('/');
 view=pages.concat(['work','highlights','reels','contact']).includes(key)?key:'home';
 id=works.findIndex(w=>w.slug===part);if(view==='work'&&id<0)view='playground';
 if(view==='playground')filter=Math.max(0,filters.indexOf(part));
 const active=view==='reels'?1:view==='work'?(id>=16?1:2):pages.indexOf(view);
 document.documentElement.lang=locale==='zh'?'zh-Hans':locale;document.documentElement.classList.toggle('still',still);
 document.body.dataset.view=view;
 document.title=localize((view==='work'?title(id):({home:'Screen & Play',playground:t('Playground','互动实验'),motion:t('Motion','动态作品'),about:t('About','关于我'),reels:t('Reels','作品短片'),highlights:t('Highlights','精选'),contact:t('Contact','联系我')})[view])+' — '+t('Yueru (Crystal) Chen','陈玥如'));
 const make={home,contact,motion,playground:gallery,about,reels,work:()=>detail(id),highlights:storyPage};
 shell.innerHTML=localize(topbar(view==='highlights'?0:active)+make[view]()+(view==='home'?shelf():''));
 polishText();
 const main=$('main');main.tabIndex=-1;main.focus({preventScroll:true});
 scrollTo(0,keep?scrollY:old.startsWith('#work/')&&view!=='work'?(scrollMap.get(lastHash)||0):0);
 fitBar();
 if(view==='highlights')highlights();
 if(view==='about'&&['en','zh','tc'].includes(part))openScreen(part);
 if(view==='about'&&part==='cssa')requestAnimationFrame(()=>document.querySelector('#cssa')?.scrollIntoView({block:'start'}));
 
 if(view==='home')conveyor();
 mountCovers();
 if(!still)shell.querySelectorAll('.project,.poster,.film,.feature').forEach(arrowTip);
 if(!keep&&!part)inviteScroll(view);
 if(!still)animatePage()
 else if(view==='home'&&$('.letters')){
  const old=cleanup,stop=lightType($('.letters'),true);
  cleanup=()=>{stop();old()}
 }
}
history.scrollRestoration='manual';addEventListener('hashchange',navigate);
// Preserve a single accessible name and use one light source across all glyphs.
function lightType(heading,freeze=false){
 const words=[...heading.children],glyphs=[];
 for(const word of words){
  const chars=Array.from(word.textContent,ch=>{
   const node=document.createElement('i');
   node.textContent=ch;
   glyphs.push({node,word,shift:0});
   return node
  });
  word.replaceChildren(...chars)
 }
 heading.classList.add('flowType');
 let w=0,h=0,left=0,top=0,x=0,y=0,u=0,v=0,power=0,clock=0,last=0,hold=0,raf=0;
 let dirty=true,disposed=false;
 // Sample real type contours only on font/layout changes. The live text stays selectable.
 const veil=document.createElement('canvas'), brush=veil.getContext?.('2d');
 const rim=36, dust=[];
 veil.className='typeDust';veil.setAttribute('aria-hidden','true');
 if(brush)heading.append(veil);
 // Keep native text as the layout and accessibility source. Canvas is purely optical.
 let frozenFrame=0,prepared='',loaded=false;
 const room=heading.closest?.('.typeHome')?.querySelector('.haloRoom');
 function cutGlass(cells){
  if(!document.fonts||!loaded||!w||!h)return;
  const cs=getComputedStyle(heading),em=parseFloat(cs.fontSize);
  // Bound the maximum number of pixels even on a high-DPI monitor.
  const scale=Math.min(2.5,Math.max(1.25,window.devicePixelRatio||1),300/em);
  const token=[em,scale,w,h,cs.fontFamily].join('/');
  if(token===prepared)return;
  prepared=token;
  for(const [i,g] of glyphs.entries()){
   const cell=cells[i],src=g.node.textContent;
   const W=Math.ceil(scale*(cell.width+.08*em)),H=Math.ceil(scale*(cell.height+.16*em)),E=scale*em;
   const glass=document.createElement('canvas');
   glass.width=W;glass.height=H;glass.setAttribute('aria-hidden','true');
   glass.className='prismFace';
   const ctx=glass.getContext('2d',{willReadFrequently:true});
   if(!ctx)return;
   ctx.font=cs.fontWeight+' '+E+'px '+cs.fontFamily;
   const metric=ctx.measureText(src);
   const baseline=(metric.fontBoundingBoxAscent-metric.fontBoundingBoxDescent)/2||E*.36;
   ctx.fillText(src,.1*E,H/2+baseline);
   const frame=ctx.getImageData(0,0,W,H);
   g.em=em;
   const paint=opticalField(W,H,E,frame.data,i,g.cx/em);
   g.redraw=(clock,heat,px,py)=>{
    paint(frame.data,clock,heat,px,py);
    ctx.putImageData(frame,0,0)
   };
   g.redraw(clock,0,0,0);
   g.glass?.remove();g.glass=glass;
   g.node.append(glass);g.node.classList.add('cutGlass');g.next=0
  }
 }
 function refract(){
  for(const g of glyphs){
   if(!g.redraw)continue;
   const dx=(x-g.cx)/g.em,dy=(y-g.cy-g.shift)/g.em;
   const heat=power*Math.exp(-.85*dx*dx-.64*dy*dy);
   if(clock<g.next&&heat<.02&&g.heat<.02)continue;
   g.redraw(clock,heat,dx,dy);g.next=clock+.09;g.heat=heat
  }
  if(room){
   room.style.transform='translate3d('+((x/w-.5)*power*3).toFixed(2)+'%,'+((y/h-.5)*power*2+Math.min(90,scrollY*.16)/innerHeight*100).toFixed(2)+'%,0)'
  }
 }
 function scatter(box,cells){
  dust.length=0;
  if(!brush||!w||!h)return;
  const density=Math.min(2,window.devicePixelRatio||1,2400/(w+rim*2));
  veil.width=Math.ceil((w+2*rim)*density);veil.height=Math.ceil((h+2*rim)*density);
  brush.setTransform(density,0,0,density,rim*density,rim*density);
  const mask=document.createElement('canvas'),sample=mask.getContext('2d',{willReadFrequently:true});
  if(!sample)return;
  const font=getComputedStyle(heading),size=parseFloat(font.fontSize);
  const scale=Math.min(.85,140/size);
  const side=mask.width=mask.height=Math.ceil(1.35*size*scale)+12;
  sample.font=font.fontWeight+' '+(size*scale)+'px '+font.fontFamily;
  const edges=new Map();
  for(const [i,g] of glyphs.entries()){
   const ch=g.node.textContent;
   if(!edges.has(ch)){
    sample.clearRect(0,0,side,side);
    const metric=sample.measureText(ch);
    const base=(metric.fontBoundingBoxAscent-metric.fontBoundingBoxDescent)/2||size*scale*.37;
    sample.fillText(ch,4,side/2+base);
    const pixels=sample.getImageData(0,0,side,side).data, contour=[];
    for(let j=1;j<side-1;j++)for(let k=1;k<side-1;k++){
     const idx=4*(j*side+k)+3;
     if(pixels[idx]<120)continue;
     const dx=pixels[idx-4]-pixels[idx+4],dy=pixels[idx-4*side]-pixels[idx+4*side];
     if(Math.abs(dx)+Math.abs(dy)>105)contour.push([(k-4)/scale,(j-side/2)/scale,Math.atan2(dy,dx)])
    }
    edges.set(ch,contour)
   }
   const pool=edges.get(ch);
   if(!pool.length)continue;
   const count=Math.min(54,Math.max(20,Math.round(size*.21)));
   for(let n=0;n<count;n++){
    const [px,py,angle]=pool[Math.floor(Math.random()*pool.length)];
    const a=angle+(Math.random()-.5)*1.1;
    dust.push({g,x:cells[i].left-box.left+size*.06+px,y:g.cy+py,
     nx:Math.cos(a),ny:Math.sin(a),phase:Math.random(),rate:.14+Math.random()*.19,
     drift:Math.random(),radius:.42+Math.random()*.79,
     color:Math.random()<.08?'#deff82':(i<7?'#fff9ee':'#c8baff')})
   }
  }
 }
 function floatDust(){
  if(!brush)return;
  brush.clearRect(-rim,-rim,w+2*rim,h+2*rim);
  const reach=Math.max(70,Math.min(180,h*.56));
  for(const p of dust){
   const t=(p.phase+clock*p.rate)%1;
   const near=power*Math.max(0,1-((x-p.x)**2+(y-p.y)**2)/(reach**2));
   if(p.drift<.48&&near<.02)continue;
   const wind=Math.sin(clock*1.7+12*p.phase+2*t);
   const spread=t*(5+13*p.drift+near*30);
   const px=p.x+spread*p.nx+wind*t*5;
   const py=p.y+p.g.shift+spread*p.ny-(5+near*12)*t;
   brush.globalAlpha=Math.sin(Math.PI*t)*(.32+.23*p.drift+near*.4);
   brush.fillStyle=p.color;brush.beginPath();
   brush.arc(px,py,p.radius*(.9+near*.58),0,Math.PI*2);brush.fill()
  }
 }
 function layout(){
  const box=heading.getBoundingClientRect();
  left=box.left;top=box.top+scrollY;w=box.width;h=box.height;
  const rects=words.map(word=>word.getBoundingClientRect());
  const cells=glyphs.map(g=>g.node.getBoundingClientRect());
  glyphs.forEach((g,i)=>{
   const b=rects[words.indexOf(g.word)],r=cells[i];
   g.cx=r.left-left+r.width/2;g.cy=b.top-box.top+b.height/2;g.size=b.height;
   g.node.style.setProperty('--offset',(b.left-r.left).toFixed(2)+'px');
   g.node.style.setProperty('--wordWidth',b.width.toFixed(2)+'px');
   g.node.style.setProperty('--rowY',(b.top-box.top).toFixed(2)+'px');
   g.node.style.setProperty('--rowX',(b.left-left).toFixed(2)+'px')
  });
  cutGlass(cells);
  if(!freeze)scatter(box,cells);
  if(!last){x=w*.76;y=h*.58}
  dirty=false
 }
 // A short stroke, sampled in heading coordinates. Keep native pan and pinch gestures.
 const ns='http://www.w3.org/2000/svg',pen=document.createElementNS(ns,'svg');
 pen.setAttribute('class','inkTrace');
 pen.setAttribute('aria-hidden','true');
 const nib=document.createElementNS(ns,'circle');
 const strokes=Array.from({length:14},(_,i)=>{
  const path=document.createElementNS(ns,'path');
  path.setAttribute('stroke',i<5?'#c6afff':i<10?'#f2ecff':'#d9ff50');
  path.setAttribute('stroke-width',(.42+.18*i).toFixed(2));
  pen.append(path);return path
 });
 nib.setAttribute('fill','#f4ffbb');
 pen.append(nib);heading.append(pen);
 let points=[],inked=false;
 function trace(px,py,time,down){
  const p=points[points.length-1],distance=p?Math.hypot(px-p.x,py-p.y):0;
  if(!p||down||time-p.t>120||distance>Math.min(160,w*.36))points=[];
  else if(distance<1.5)return;
  points.push({x:px,y:py,t:time});
  if(points.length>48)points.shift()
 }
 function drawTrace(now){
  if(!points.length&&!inked)return;
  while(points.length&&now-points[0].t>340)points.shift();
  inked=points.length>0;
  if(!inked){pen.style.opacity=0;return}
  const end=points[points.length-1],fade=Math.max(0,1-(now-end.t)/340);
  pen.style.opacity=(fade*fade).toFixed(2);
  nib.setAttribute('cx',end.x);nib.setAttribute('cy',end.y);nib.setAttribute('r',3*fade);
  let pos=points.length-1,p=end,len=0;
  const step=Math.min(10,w*.018);
  for(let i=strokes.length-1;i>=0;i--){
   const path=strokes[i];
   let remaining=step,d='M'+p.x.toFixed(1)+' '+p.y.toFixed(1);
   while(remaining>0&&pos>0){
    const q=points[pos-1],dist=Math.hypot(q.x-p.x,q.y-p.y);
    if(dist<=remaining){pos--;p=q;remaining-=dist}
    else{const f=remaining/dist;p={x:p.x+(q.x-p.x)*f,y:p.y+(q.y-p.y)*f,t:p.t+(q.t-p.t)*f};remaining=0}
    d+='L'+p.x.toFixed(1)+' '+p.y.toFixed(1)
   }
   len+=step-remaining;
   path.setAttribute('d',d);
   path.setAttribute('opacity',Math.max(0,(1-len/(step*15))*(1-(end.t-p.t)/340)).toFixed(2))
  }
 }
 function point(e){
  if(screenBox.open||!e.isPrimary)return;
  if(dirty)layout();
  u=e.clientX-left;v=e.clientY+scrollY-top;
  trace(u,v,performance.now(),e.type==='pointerdown');
  hold=performance.now()+(e.pointerType==='touch'?850:1800)
 }
 function release(e){if(e.type==='pointercancel'||e.pointerType!=='touch')hold=0}
 function tick(now){
  if(disposed)return;
  raf=requestAnimationFrame(tick);
  const active=now<hold;
  if(document.hidden||screenBox.open||scrollY>innerHeight||now-last<(active||power>.05?14:32))return;
  const dt=Math.min(.05,(now-last)/1000);
  if(dirty)layout();
  last=now;clock+=dt;
  drawTrace(now);
  const follow=1-Math.exp(-dt*14);
  if(active){if(power<.01){x=u;y=v}else{x+=(u-x)*follow;y+=(v-y)*follow}}
  power+=((active?1:0)-power)*(1-Math.exp(-dt*(active?11:4.8)));
  if(!prepared)heading.style.setProperty('--tx',x.toFixed(1)+'px');
  if(!prepared)heading.style.setProperty('--ty',y.toFixed(1)+'px');
  if(!prepared)heading.style.setProperty('--light',power.toFixed(3));
  glyphs.forEach((g,i)=>{
   const dx=(g.cx-x)/g.size,dy=(g.cy-y)/g.size;
   const lift=power*Math.exp(-1.8*dx*dx-3.3*dy*dy);
   const wave=Math.min(2,g.size*.009)*Math.sin(clock*1.23-i*.59);
   const target=wave-lift*Math.min(14,g.size*.062);
   g.shift+=(target-g.shift)*(1-Math.exp(-dt*(target<g.shift?18:8.4)));
   g.node.style.transform='translateY('+g.shift.toFixed(2)+'px)'
  })
  refract();floatDust()
 }
 const invalidate=()=>{
  dirty=true;points=[];
  if(freeze&&!disposed&&!frozenFrame)frozenFrame=requestAnimationFrame(()=>{frozenFrame=0;if(!disposed)layout()})
 };
 const ro=window.ResizeObserver?new ResizeObserver(invalidate):null;
 ro?.observe(heading);words.forEach(w=>ro?.observe(w));
 document.fonts?.ready.then(()=>{if(disposed)return;loaded=true;invalidate()});
 const events={pointermove:point,pointerdown:point,pointerleave:release,pointercancel:release};
 if(freeze)invalidate();
 else{
  for(const [event,fn] of Object.entries(events))heading.addEventListener(event,fn,{passive:true});
  raf=requestAnimationFrame(tick)
 }
 return ()=>{disposed=true;cancelAnimationFrame(frozenFrame);veil.remove();pen.remove();ro?.disconnect();cancelAnimationFrame(raf);
  for(const [event,fn] of Object.entries(events))heading.removeEventListener(event,fn)
 }
}
// Build a bevel from the font's actual coverage. Store optical coordinates once per size.
// A small environment map is sampled through the front, chamfer and back wall.
function opticalField(W,H,E,mask,index,center=index*.425){
 const n=W*H,d=new Float32Array(n),bend=new Float32Array(n);
 const clamp=a=>Math.max(0,Math.min(1,a)),half=Math.sqrt(2);
 for(let k=0;k<n;k++)d[k]=mask[4*k+3]===255?1e4:mask[4*k+3]/255;
 for(let j=1;j<H-1;j++)for(let k=j*W+1;k<(j+1)*W-1;k++)
  if(d[k]>1)d[k]=Math.min(d[k],1+d[k-1],1+d[k-W],half+d[k-W-1],half+d[k-W+1]);
 for(let j=H-2;j>0;j--)for(let k=(j+1)*W-2;k>j*W;k--)
  if(d[k]>1)d[k]=Math.min(d[k],1+d[k+1],1+d[k+W],half+d[k+W-1],half+d[k+W+1]);
 const r=Math.max(1,Math.round(E*.009));
 // Low-pass the normals, retaining the sharp silhouette.
 for(let j=0;j<H;j++){
  let sum=0;
  for(let x=-r;x<W;x++){
   const k=j*W+x;
   if(x+r<W)sum+=d[k+r];if(x-r>0)sum-=d[k-r-1];
   if(x>=0)bend[k]=sum/(2*r+1)
  }
 }
 const z=new Float32Array(n);
 for(let x=0;x<W;x++){
  let sum=0;
  for(let y=-r;y<H;y++){
   const k=y*W+x;
   if(y+r<H)sum+=bend[k+r*W];if(y-r>0)sum-=bend[k-(r+1)*W];
   if(y>=0)z[k]=sum/(2*r+1)
  }
 }
 // Store only covered pixels. Alpha is the optical density of the glass,
 // independent of glyph coverage. The moving background remains visible.
 const offset=new Uint32Array(n),rgba=new Uint8ClampedArray(n*4);
 const rayX=new Int16Array(n),rayY=new Int16Array(n),gain=new Uint8Array(n);
 const drop=Math.max(2,Math.round(E*.025)),side=Math.round(E*.007);
 const violet=index>=7,peak=(a,b)=>1/(1+(a/b)**2);
 const bevel=Math.max(3/E,.033),thin=Math.max(.0028,.66/E);
 let count=0;
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
  const k=y*W+x,back=k-drop*W-side,mid=k-(drop>>1)*W-(side>>1);
  const m=d[k]?k:d[back]?back:d[mid]?mid:-1;
  if(m<0)continue;
  const wall=m!==k,coverage=clamp(Math.max(d[k],d[back]||0,d[mid]||0));
  const depth=d[m]/E,t=clamp(depth/bevel);
  const gx=z[m-1]-z[m+1],gy=z[m-W]-z[m+W],norm=Math.sqrt(gx*gx+gy*gy)||1;
  const nx=gx/norm,ny=gy/norm;
  const a=(x-W/2)/E,b=(y-H/2)/E;
  // A rounded edge bends the light more than the open, nearly flat face.
  const turn=wall?.88:(1-t)*(1-t)*1.05;
  const u=center+a+.16*nx*turn,v=b+.22*ny*turn;
  const curve=v+.34*Math.sin(1.62*u-.83)-.045;
  const cross=v-.27*Math.cos(1.86*u+.56)+.095;
  const mist=peak(curve,.125),band=peak(cross,.064);
  const line=peak(curve-.058,.006)*.19+peak(cross+.027,.009)*.14;
  const incidence=clamp(.52-.36*nx-.4*ny);
  const rim=peak(depth-.003,thin);
  const catchLight=clamp(.48+.28*Math.sin(u*5.4+v*6+nx*2)+.24*incidence+.25*mist);
  const inner=peak(depth-bevel*.92,thin*1.12);
  const glint=peak(curve,.048)+.75*peak(cross,.085);
  const reflected=peak(t-.37,.19)*(.22+.4*incidence+.36*glint);
  const seam=peak((d[back]||0)/E-.002,thin)*.38;
  let shine=(.47+.61*catchLight)*rim+(.19+.36*catchLight)*inner+reflected*(.46+.55*catchLight)+.62*seam+line;
  let density=.16+.13*mist+.12*band+.08*peak(b+.4,.12)+.04*Math.cos(u*3.7+b*4);
  let light=.74+.09*mist+.1*band;
  let tint=violet?.76:.24;
  if(wall){
   shine=(.38+.48*catchLight)*rim+.38*glint+.19*peak(depth-.013,.004);
   density=.34;light=.26;tint=.85
  }else if(t<1){
   const shadow=peak(t-.68,.16);
   density+=.24*(1-t)+.29*shadow;
   light-=.63*shadow+.16*(1-t);
   tint+=.25*shadow
  }
  const cold=peak(curve+.04,.063)+turn*.48*(1-ny);
  const warm=peak(cross-.054,.056)+turn*.41*(1+nx);
  const j=count++,q=j*4;
  offset[j]=k*4;
  rgba[q]=255*(light*(1-.26*tint)+.38*shine+.19*warm-.17*cold);
  rgba[q+1]=255*(light*(1-.43*tint)+.42*shine+.1*cold-.08*warm);
  rgba[q+2]=255*(light+.32*shine+.23*tint+.18*cold);
  rgba[q+3]=255*coverage*clamp(density+shine*.82);
  rayX[j]=Math.round(512*(a+.17*nx*turn+.025*Math.sin(v*6+u*2)));
  rayY[j]=Math.round(512*(b+.24*ny*turn+.047*Math.sin(4*u+v*3)));
  gain[j]=255*coverage*clamp(.31+.43*turn+.32*inner+.14*mist+.13*band)
 }
 // Split a single spot of white light into three slightly offset lobes.
 // Keep the wavelength order fixed while the pointer moves across the bevel.
 const lut=new Float32Array(2049*3);
 for(let i=-1024;i<=1024;i++){
  const s=i/512,p=(i+1024)*3;
  lut[p]=Math.exp(-((s-.067)**2)/.014);
  lut[p+1]=Math.exp(-((s+.013)**2)/.012);
  lut[p+2]=Math.exp(-((s+.084)**2)/.017)
 }
 return (pixels,clock,heat,px,py)=>{
  const cx=px*512,cy=py*512;
  const drift=512*(.38*Math.sin(clock*.55+center*1.36));
  if(heat<.004){
   // No pointer nearby: skip all dispersion and distance calculations.
   for(let j=0;j<count;j++){
    const k=offset[j],q=j*4;
    const sparkle=gain[j]*.058/(1+(.74*rayX[j]+.67*rayY[j]-drift)**2*.00041);
    pixels[k]=rgba[q]+sparkle;
    pixels[k+1]=rgba[q+1]+sparkle;
    pixels[k+2]=rgba[q+2]+sparkle;
    pixels[k+3]=rgba[q+3]+sparkle
   }
   return
  }
  const aim=.74*cx+.67*cy;
  for(let j=0;j<count;j++){
   const k=offset[j],q=j*4,x=rayX[j],y=rayY[j];
   const dx=x-cx,dy=y-cy;
   const spot=heat/(1+(dx*dx+dy*dy)*.000026);
   const plane=.74*x+.67*y;
   const s=Math.round(plane-aim);
   const p=3*Math.min(2048,Math.max(0,s+1024));
   const sparkle=gain[j]*.058/(1+(plane-drift)**2*.00041);
   const glow=gain[j]*spot*1.36;
   const r=lut[p],g=lut[p+1],b=lut[p+2];
   pixels[k]=rgba[q]+sparkle+glow*(.56*r-.21*b+.11*spot);
   pixels[k+1]=rgba[q+1]+sparkle+glow*(.37*g+.13*b-.14*r+.09*spot);
   pixels[k+2]=rgba[q+2]+sparkle+glow*(.53*b-.22*r+.09*spot);
   pixels[k+3]=rgba[q+3]+sparkle+glow*(.24*r+.18*g+.25*b+.27*spot)
  }
 }
}

function animatePage(){
 const old=cleanup,letters=$('.letters'),stopType=letters?lightType(letters):null;
 const panels=Array.from(shell.querySelectorAll('.panel'));
 let nodes=Array.from(document.querySelectorAll('.project,.film,.spread,.portrait,.frames figure,.cvGroup,.otherReels'));
 let scrollFrame=0;
 function adjust(){if(!scrollFrame)scrollFrame=requestAnimationFrame(update)}
 function update(){scrollFrame=0;
 const rects=nodes.map(el=>el.getBoundingClientRect());
 const dock=panels.length?parseFloat(getComputedStyle(panels[0]).top)||0:0;
 const measured=panels.map(el=>el.getBoundingClientRect());
 for(let k=0;k<panels.length;k++){
  const r=measured[k];if(r.top>innerHeight+80)continue;
  const progress=top=>Math.max(0,Math.min(1,(innerHeight-top)/Math.max(1,innerHeight-dock)));
  const p=progress(r.top),q=measured[k+1]?progress(measured[k+1].top):0;
  const panel=panels[k],pulse=4*p*(1-p);
  panel.style.setProperty('--unfold',p.toFixed(4));
  panel.style.setProperty('--next',q.toFixed(4));
  panel.style.setProperty('--flash',pulse.toFixed(4));
  const v=panel.querySelector('video');
  if(v&&v.covered!==(q>.92)){v.covered=q>.92;syncCovers()}
 }
 for(let i=0;i<nodes.length;i++){
 let el=nodes[i],r=rects[i];if(r.bottom<0||r.top>innerHeight+60)continue;
 let v=Math.min(1,Math.max(0,(innerHeight-r.top)/Math.min(260,innerHeight*.36)));
 let delta=Math.min(1,Math.max(-1,(r.top+r.height/2-innerHeight/2)/innerHeight));
 el.style.setProperty('--reveal',v);el.style.setProperty('--shift',(-delta*4.0)+'%')
 }
 }
 if(nodes.length){update();addEventListener('scroll',adjust,{passive:true});addEventListener('resize',adjust)}

 cleanup=()=>{stopType?.();cancelAnimationFrame(scrollFrame);removeEventListener('scroll',adjust);removeEventListener('resize',adjust);old()}
}
render();
if('serviceWorker' in navigator && location.protocol==='https:' && !location.pathname.endsWith('/preview.html')){
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
  let checked=Date.now();
  const check=()=>{
   if(document.hidden||!navigator.onLine||Date.now()-checked<60000)return;
   checked=Date.now();
   reg.update().catch(()=>{});
  };
  document.addEventListener('visibilitychange',check);
  addEventListener('online',check);
  addEventListener('pageshow',check);
 }).catch(()=>{});
}
