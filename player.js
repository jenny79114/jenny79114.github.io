const $=s=>document.querySelector(s), pages=deck.pages, count=pages.length, num=n=>String(n).padStart(2,'0')
let cur=0
document.title=$('#brand').textContent=deck.title
$('#back').href=deck.back;$('input').max=count
pages.forEach((page,i)=>{
 const btn=document.createElement('button'),im=new Image()
 im.src=page.src;im.alt='';btn.append(im,num(i+1)+'　'+page.title)
 btn.onclick=()=>{$('#overview').close();go(i)}
 $('#thumbs').append(btn)
 const tile=document.createElement('button')
 tile.append(im.cloneNode(),num(i+1))
 tile.setAttribute('aria-label','第 '+(i+1)+' 頁 '+page.title)
 tile.onclick=()=>go(i)
 $('#rail').append(tile)
})
function positionRail(){
 const rail=$('#rail'),active=rail.children[cur]
 if(rail.clientWidth)rail.scrollLeft=active.offsetLeft+(active.offsetWidth-rail.clientWidth)/2
}
window.addEventListener('resize',positionRail)
function go(i){
 cur=Math.min(count-1,Math.max(i,0));const page=pages[cur]
 $('#slide').src=page.src;$('#slide').alt=page.title
 $('output').innerHTML='<b>'+num(cur+1)+'</b> / '+num(count)
 $('input').value=cur+1;$('#prev').disabled=!cur;$('#next').disabled=cur===count-1
 $('h2').textContent=page.title;$('p').textContent=page.note
 Array.from($('#rail').children).forEach((b,j)=>b.setAttribute('aria-current',String(j===cur)))
 positionRail()
 Array.from($('#thumbs').children).forEach((b,j)=>b.setAttribute('aria-current',String(j===cur)))
}
go(0)
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1)
$('input').oninput=e=>go(e.target.value-1)
$('#grid').onclick=()=>{$('#overview').showModal();$('#thumbs [aria-current=true]').scrollIntoView({block:'center'})}
$('#zoom').onclick=()=>{let im=$('#pan img');im.src=pages[cur].src;im.alt=pages[cur].title;$('#detail').showModal();$('#pan').scrollTo(0,0)}
const pan=$('#pan');pan.onpointerdown=e=>{if(e.pointerType==='mouse'){e.preventDefault();pan.setPointerCapture(e.pointerId)}}
pan.onpointermove=e=>{if(pan.hasPointerCapture(e.pointerId)&&e.pointerType==='mouse')pan.scrollBy(-e.movementX,-e.movementY)}
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}})
const body=document.body
$('#full').onclick=async()=>{body.classList.add('present');try{await document.documentElement.requestFullscreen()}catch{}}
function leave(){body.classList.remove('present');if(document.fullscreenElement)document.exitFullscreen()}
$('#exit').onclick=leave
document.onfullscreenchange=()=>{if(!document.fullscreenElement)body.classList.remove('present')}
document.onkeydown=e=>{
 if($('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='Escape')leave()
 const n={ArrowLeft:cur-1,ArrowRight:cur+1,Home:0,End:count-1}[e.key]
 if(n!==undefined){e.preventDefault();go(n)}
}
let start
$('#slide').ontouchstart=e=>{start=e.touches.length===1&&!e.target.classList.contains("magnified")?e.touches[0]:null}
$('#slide').ontouchend=e=>{if(!start||window.visualViewport?.scale>1.05)return
 let x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(x)>Math.max(35,Math.abs(y)*1.3))go(cur+(x<0?1:-1));start=null}
let dragX
$('#slide').onpointerdown=e=>{if(e.pointerType==='mouse'){dragX=e.clientX;e.target.setPointerCapture(e.pointerId)}}
$('#slide').onpointerup=e=>{if(e.pointerType==='mouse'&&Math.abs(e.clientX-dragX)>40)go(cur+(e.clientX<dragX?1:-1));dragX=null}

function syncMagnification(){
 const enlarged=(window.visualViewport?.scale || 1)>1.001
 if(enlarged) start=null
 $('#slide').classList.toggle('magnified',enlarged)
}
window.visualViewport?.addEventListener('resize',syncMagnification)
$('#slide').ontouchcancel=()=>{start=null}
syncMagnification()
