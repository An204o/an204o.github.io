const examples=[['Names match.','$45 difference.','Two digits may be reversed.','Confirm the amount against the invoice.'],['Names and amounts match.','No difference.','No discrepancy to investigate.','Accept the match.'],['No bank entry found.','$320 outstanding.','The payment may still be pending.','Check the settlement date.']]
const rows=[...document.querySelectorAll('button.row')]
rows.forEach((r,i)=>r.onclick=()=>{
rows.forEach(b=>b.setAttribute('aria-pressed',r===b))
document.querySelector('#result').innerHTML=examples[i].map((v,j)=>'<div><b>'+['Match','Flag','Trace','Review'][j]+'</b>'+v+'</div>').join('')
})
rows[0].click()

const theme=document.querySelector('#theme')
function apply(dark){document.documentElement.classList.toggle('dark',dark);theme.textContent=dark?'Light':'Dark'}
theme.onclick=()=>{let dark=!document.documentElement.classList.contains('dark');apply(dark);try{localStorage.setItem('theme',dark?'dark':'light')}catch{}}
try{apply(localStorage.getItem('theme')==='dark')}catch{}

const panel=document.querySelector('#achievement')
const buttons=[...document.querySelectorAll('.stats button')]
const stories=[...panel.querySelectorAll('.story')]
const titles=['First place in research','Successful attacks fell from 17 to 1','10,000+ records validated','20% gain in predictive performance']
let current=0
function showStory(index){
  current=(index+stories.length)%stories.length
  panel.querySelector('#position').textContent='Achievement '+(current+1)+' of '+stories.length
  panel.querySelector('h2').textContent=titles[current]
  stories.forEach((story,n)=>story.hidden=n!==current)
  panel.scrollTop=0
}
buttons.forEach((button,n)=>button.onclick=()=>{showStory(n);panel.showModal()})
panel.querySelector('.close').onclick=()=>panel.close()
panel.querySelectorAll('footer button').forEach((button,n)=>button.onclick=()=>showStory(current+(n?1:-1)))
panel.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    showStory(current+(e.key==='ArrowRight'?1:-1))
  }
}
panel.onclick=e=>{
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]')
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  const target=document.getElementById(link.hash.slice(1))
  if(!target)return
  e.preventDefault()
  document.querySelector('dialog[open]')?.close()
  if(target.matches('article')){openProject(target);return}
  if(location.hash)history.replaceState(null,'',location.pathname)
  target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView()
})

const all=selector=>Array.from(document.querySelectorAll(selector))
function openProject(article){
 const d=article.querySelector('dialog')
 d.showModal()
 d.scrollTop=0
}
all('article').forEach(a=>a.querySelector('h3 button').onclick=()=>openProject(a))
all('dialog:not(#achievement)').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect()
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 })
})
const navLinks=all('nav a'),sections=all('section')
function track(){
 const end=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3
 const index=end?sections.length-1:Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.3))
 const active=navLinks[index]
 if(active.hasAttribute('aria-current'))return
 navLinks.forEach(a=>a.removeAttribute('aria-current'))
 active.setAttribute('aria-current','location')
 const strip=active.parentElement
 strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2
}
addEventListener('scroll',track,{passive:true})
track()
const findBox=document.querySelector('#searchbox'),q=document.querySelector('#q'),matches=document.querySelector('#matches')
const entries=all('#profile,article,#research,.job,.pair>div,#contact').map(el=>{
 const title=el.querySelector('h3')?.textContent||el.querySelector('h2').textContent
 const copy=el.cloneNode(true);copy.querySelectorAll('h2,h3,h4,p,div,small,time,a,button').forEach(node=>node.append(' '))
 const text=[el.closest('section').querySelector('h2').textContent,...Array.from(copy.querySelectorAll('p,h3,small,.tools,time,.job>div,a,h4')).map(x=>x.textContent),...Array.from(el.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent)].join(' ')
 return {id:el.id,title,text:text.replace(/\s+/g,' '),section:el.closest('section').querySelector('h2').textContent}
})
function search(){
 const terms=q.value.toLowerCase().trim().split(/\s+/)
 matches.replaceChildren()
 for(const entry of entries){
  const text=entry.text.toLowerCase()
  if(!terms.every(t=>text.includes(t)))continue
  const link=document.createElement('a')
  link.href='#'+entry.id
  link.textContent=entry.title
  const sub=document.createElement('span')
  const at=text.indexOf(terms[0])
  const start=at<35?0:text.lastIndexOf(' ',at-23)+1
  sub.textContent=terms[0]? (start?'…':'')+entry.text.slice(start,at+70).replace(/ [^ ]*$/,word=>at+70<text.length?'':word)+(at+70<text.length?'…':''):entry.section
  link.append(sub)
  matches.append(link)
 }
 const count=matches.children.length
 document.querySelector('#count').textContent=count?count+(count===1?' result':' results'):'No matches. Try a different skill or employer.'
 matches.scrollTop=0
}
document.querySelector('#find').onclick=()=>{q.value='';search();findBox.showModal();q.focus()}
q.oninput=search
q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();matches.firstElementChild?.click()}}
