const menu=document.querySelector('#menu'),toggle=document.querySelector('#toggle')
toggle.onclick=()=>toggle.setAttribute('aria-expanded',menu.classList.toggle('show'))
document.querySelector('nav').onclick=e=>{if(e.target.closest('a')){menu.classList.remove('show');toggle.setAttribute('aria-expanded',false)}}
const examples=[['Names match.','$45 difference.','Two digits may be reversed.','Confirm the amount against the invoice.'],['Names and amounts match.','No difference.','No discrepancy to investigate.','Accept the match.'],['No bank entry found.','$320 outstanding.','The payment may still be pending.','Check the settlement date.']]
const rows=[...document.querySelectorAll('button.row')]
rows.forEach((r,i)=>r.onclick=()=>{
rows.forEach(b=>b.setAttribute('aria-pressed',r===b))
document.querySelector('#result').innerHTML=examples[i].map((v,j)=>'<div><b>'+['Match','Flag','Trace','Review'][j]+'</b>'+v+'</div>').join('')
})
rows[0].click()

const theme=document.querySelector('#theme')
function apply(dark){document.documentElement.classList.toggle('dark',dark);theme.setAttribute('aria-pressed',dark)}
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
  if(panel.open)panel.close()
  if(location.hash)history.replaceState(null,'',location.pathname)
  target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView()
})
