if(document.body.classList.contains('home')){
 const m=document.querySelector('#menu'),toggle=document.createElement('button'),box=document.createElement('div')
 toggle.id='homeMenu';toggle.setAttribute('aria-controls','jumpLinks');box.id='jumpLinks';box.className='homeLinks'
 m.querySelectorAll(':scope>a').forEach(a=>box.append(a.cloneNode(true)))
 m.append(toggle,box)
 function openLinks(show){toggle.textContent=show?'收合選單':'分類選單';toggle.setAttribute('aria-expanded',String(show));box.classList.toggle('open',show)}
 openLinks(false)
 document.addEventListener('click',e=>openLinks(e.target===toggle&&!box.classList.contains('open')))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){openLinks(false);toggle.focus()}})
}
;(()=>{
const b=document.body,h=b.matches('.home'),c=b.matches('.course'),s=b.matches('.study')
if(!h&&!c&&!s)return
const logo=document.querySelector('nav .brand,nav>a')
logo.innerHTML='<i>J</i>Jenny<span>'+ (s?'回作品集':'作品集')+'</span>'
logo.classList.add('jLogo')
if(c)logo.href='https://jenny79114.github.io/'
const foot=document.querySelector('footer'),up=foot.querySelector('a[href="#top"],a[href="#intro"]'),back=foot.querySelector('a[href*="case-6"]')
const row=document.createElement('div')
row.className='jFoot'
row.innerHTML='<b>Jenny　作品集</b><div><a href="https://jenny79114.github.io/">AI 實作</a><a href="https://jenny79114.github.io/course/">AI 製課</a><a href="https://jenny79114.github.io/video-review-case.html">AI PM</a></div>'
row.append(up)
foot.replaceChildren(row)
if(back)foot.append(back)
if(h)foot.insertAdjacentHTML('beforeend','<small>最後更新 2026/12/21</small>')
})()
