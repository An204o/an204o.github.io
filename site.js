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
