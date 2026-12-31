if(new URLSearchParams(location.search).get('prototype')==='1'){
 const backLink=document.querySelector('nav>a')
 backLink.textContent='← 回案例附件'
 backLink.href='video-review-case.html#files'
 backLink.target='_top'
 document.documentElement.style.scrollBehavior='auto'
 window.addEventListener('load',()=>requestAnimationFrame(()=>{
   if(location.hash==='#review')document.getElementById('review').scrollIntoView({behavior:'instant'})
   document.documentElement.style.removeProperty('scroll-behavior')
 }),{once:true})
}
const $=id=>document.getElementById(id)
function group(id,change,start=0){
 const controls=[...$(id).querySelectorAll('button')]
 function set(i){controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));change(i)}
 controls.forEach((b,i)=>b.onclick=()=>set(i));set(start)
}
function menu(on){$('links').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',String(on));$('menu').textContent=on?'收合選單 ×':'章節選單 ﹀'}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){const id=[...document.querySelectorAll('section')].filter(s=>s.getBoundingClientRect().top<145).pop()?.id;for(const a of $('links').children)a.classList.toggle('current',a.hash==='#'+id)}
window.addEventListener('scroll',active,{passive:true});active()
group('views',i=>{
 $('site').src='vr-ui-'+(i?'back':'front')+'.svg';$('site').alt=i?'後台的替換影片、修改紀錄與歷次版本':'前台影片清單與觀看影片按鈕'
 const rows=i?[['新增影片或替換版本','影片存放在 Google Drive，換版後網址不變，也能回查舊版留言'],['彙整修改意見','網站每 5 分鐘同步到 Google 試算表，從總覽看進度，再到影片分頁核對主管姓名與時間'],['核對交付版本','每位主管確認的版本都相同，統籌窗口才在後台將該版本定案']]:[['開啟要確認的影片','從影片中心選擇要確認的影片，或點開統籌窗口傳來的連結，直接觀看'],['指出要修改的畫面','按「暫停並留言」，網站會記下版本和秒數，剪輯人員點選時間，就能回到對應畫面'],['確認這一版','主管按下「確認無誤」後，網站會分別記下每位主管的姓名與確認時間']]
 $('workflow').innerHTML='<dl class="flow">'+rows.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'
})
let step=0
function showFrame(){document.querySelector('.rail').style.setProperty('--pos','37%');$('time').textContent='00:22.78'; $('sub').textContent='從醫學中心到專科診所'+(step?'':'，');$('playerstate').textContent='已定位到留言畫面'}
$('time').onclick=showFrame
group('steps',i=>{
 step=i;$('ver').textContent='部門成果影片　'+(i?'V6':'V5');showFrame();$('playerstate').textContent=['留言對應畫面','新版同一幕','已定案的畫面'][i]
 $('note').innerHTML=['<b>主管留言</b>請刪除「專科診所」後的逗號<br><button id="jump">跳到留言畫面 00:22.78</button>','<b>逗號已刪除，仍須等一位主管確認</b>業務主管已確認第 6 版，行銷主管只確認過第 5 版','<b>第 6 版可以交付</b>行銷主管也確認新版後，統籌窗口核對兩位主管同意的版本，再從後台定案'][i]
 if(!i){
 $('sub').textContent='部門成果回顧';$('time').textContent='00:00.00';$('playerstate').textContent='片頭　·　點留言時間跳轉';document.querySelector('.rail').style.setProperty('--pos','0%')
}
 if(!i)$('jump').onclick=()=>{showFrame();$('time').focus();$('sub').animate([{color:'#ffd786'},{color:'white'}],900)}
})
const phases=[['規劃 Plan','先決定什麼情況可以交付','逐支列出剪輯人員和主管名單，同一支影片有多位主管時，要分別保留每個人的回覆','驗收時，必須能查到誰在什麼時間確認了哪一版'],['執行 Do','把需求做成可以試用的網站','專案管理先排出開發順序，與 Claude Code、Codex 協作建立前台、後台與試算表同步','收到留言後，用 AI Project 合併重複意見，保留版本與時間點，再由人核對修改清單'],['檢查 Check','用同一支影片測試多人確認','安排兩位主管先後確認，逐筆比對網站、總覽及各影片分頁的姓名、時間與定案狀態','AI 協助檢查程式和公式，統籌窗口依原始紀錄驗收'],['改善 Act','把試用時遇到的問題列入下一輪測試','有人只想暫停讀字幕，於是將暫停與留言拆成兩個操作','後續替換影片時，再檢查一般暫停是否維持原畫面、留言是否記到正確秒數']]
group('cycle',i=>{let [a,b,c,d]=phases[i];$('explain').innerHTML='<small>'+a+'</small><h3>'+b+'</h3><p>'+c+'</p><p>'+d+'</p>'})
let improved=false
function popup(on){$('popup').hidden=!on;$('toggle').textContent=on?'關閉視窗':'暫停並留言';$('paused').textContent=on?'已暫停　·　留言視窗開啟':'已暫停　·　字幕清晰可見'}
group('compare',i=>{improved=!!i;popup(!improved);$('why').textContent=i?'按播放器的暫停鍵，字幕仍然看得見':'每次按暫停，都要先關掉視窗才能讀字幕'})
$('toggle').onclick=()=>popup($('popup').hidden)
group('daily',i=>{
 const items=[
 [['建立專案','以員工內訓課程為例，將試看版、完整版和各自的留言放在同一個專案，方便回查','ui-project.svg','專案清單']],
 [['查看待辦','開啟「待處理」，找到還有修改意見的影片，再依留言安排剪輯工作','ui-todo.svg','待處理清單']],
 [['先定案影片','核對主管同意的版本，按「設為定案」，標明要交付的影片','ui-final.svg','影片操作列'],['再封存專案','確認所有影片都已交付，再按「封存」，日後可從「已封存」回查影片與留言','ui-archive.svg','專案操作列']]
 ][i]
 $('dailytext').className=i===2?'twins':'one'
 $('dailytext').innerHTML=items.map(([title,copy,img,label],k)=>`<article><div><h3>${i===2?('0'+(k+1)+'　'):''}${title}</h3><p>${copy}</p></div><figure><button class="enlarge"><img src="vr-${img}" alt="${label}"></button><figcaption>操作示意圖　／　${label} · 點圖放大</figcaption></figure></article>`).join('')
},2)
group('journey',i=>{
 const b=$('journey').querySelectorAll('button')[i]
 $('decision').innerHTML='<small>'+b.textContent+'</small><h3>'+b.dataset.title+'</h3><p>'+b.dataset.desc+'</p>'
})
document.addEventListener('click',e=>{const b=e.target.closest('.enlarge');if(!b)return;const im=b.querySelector('img');$('large').src=im.src;$('large').alt=im.alt;document.querySelector('.zoom').showModal()})
$('closepic').onclick=()=>document.querySelector('.zoom').close()
function mobileStep(){
 const cur=$('journey').querySelector('[aria-pressed=true]')
 if(matchMedia('(max-width:800px)').matches){
 cur.after($('decision'))
 }else $('journey').after($('decision'))
}
$('journey').addEventListener('click',mobileStep)
window.addEventListener('resize',mobileStep);mobileStep()
