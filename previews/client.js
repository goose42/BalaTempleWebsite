const select=document.querySelector('select')
select.onchange=()=>location.assign(select.value)
document.querySelectorAll('aside button').forEach((button,i)=>button.onclick=()=>{
 select.selectedIndex=(select.selectedIndex+(i?1:7))%8
 select.onchange()
})
const maps='https://maps.google.com/maps?q=Sri+BalaTripuraSundari+Temple+Sattamangalam+Maraimalai+Nagar'
const book='https://drive.google.com/open?id=1d-gJHplfsL8ykeeFYKNsgnXd5h42tUGY'
const nav=[location.pathname,'/about-temple','/koti-archana','/events','/gallery','/contact-us']
const cards=[nav[2],'/#dyanasloga',book,nav[4]]
const tiles=['tel:+919449852102',maps,nav[3],cards[1],nav[2],nav[5]]
page.state.lang=localStorage.getItem('balatemple-lang')==='ta'?'ta':'en'
function render(){
 const lang=page.state.lang
 document.documentElement.lang=lang
 localStorage.setItem('balatemple-lang',lang)
 if(lower)lower.state.lang=lang
 const shared=lower?.renderVals()
 const v=page.renderVals()
 const values={...shared,...v,t:{...shared?.t,...v.t}}
 const flyer='/images/flyers/dasara-2025-'+lang+'.jpg'
 const links={dir:maps,openMaps:maps,meaning:cards[1],sloka:cards[1],events:nav[3],allEvents:nav[3],about:nav[1],contact:nav[5],flyer,readFlyer:flyer,ebook:book}
 const root=document.querySelector('#preview')
 root.innerHTML=template.replace(/onClick="{{(\w+)}}"/gi,'data-action="$1"')
 .replace(/<sc-for list="{{(\w+)}}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g,(_,key,alias,item)=>values[key].map((obj,i)=>item.replace(/href="[^"]*"/,'href="'+({nav,cards,tiles})[key][i]+'"').replace(/{{(\w+)\.(\w+)}}/g,(token,a,k)=>a===alias?obj[k]:token)).join(''))
 .replace(/<a href="#"([^>]*>)([\s\S]*?)<\/a>/g,(_,attrs,text)=>'<a href="'+(links[text.match(/{{t\.(\w+)}}/)?.[1]]||location.pathname)+'"'+attrs+text+'</a>')
 .replace(/{{([\w.]+)}}/g,(_,path)=>path.split('.').reduce((o,k)=>o[k],values))
 root.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>v[el.dataset.action]())
 root.querySelectorAll('[data-picture-slot]').forEach(el=>{
 const label=el.textContent.trim()
 const map=label==='Map'
 const logo=label==='Logo'
 const src=map?maps+'&output=embed':logo?'/images/logo.jpg':/flyer/i.test(label)?flyer:'/images/home-hero.jpg'
 const image=document.createElement(map?'iframe':'img')
 image.src=src
 image.alt=image.title=logo?'Temple logo':map?'Temple location':src===flyer?'Dasara 2025':'Sri Bala Tripurasundari'
 image.style.cssText='width:100%;height:100%;object-fit:contain;border:0;position:absolute;inset:0'
 el.style.cssText+=';position:relative;overflow:hidden;max-width:100%'
 el.replaceChildren(image)
 })
 const menu=root.querySelector('.menu')
 if(menu)menu.onclick=()=>menu.setAttribute('aria-expanded',root.querySelector('nav').classList.toggle('open'))
}
render()
