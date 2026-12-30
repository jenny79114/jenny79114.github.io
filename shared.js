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
