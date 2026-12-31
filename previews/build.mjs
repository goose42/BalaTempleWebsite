import {readFileSync,writeFileSync} from 'node:fs'
const names=['gold','lotus','simple','notice','manjal','east','chola','town']
const labels=['Temple Gold','Lotus Calm','Simple Mode','Temple Notice','Manjal & Kumkum','Eastmancolor','Chola Stone & Gold','Temple Town']
function board(name){
 const source=readFileSync('previews/templates/'+name+'.dc.html','utf8')
 return {
 head:source.split('<helmet>')[1].split('</helmet>')[0],
 body:source.split('</helmet>')[1].split('</x-dc>')[0],
 logic:source.split('class Component extends DCLogic')[1].split('</script>')[0]
 }
}
const base=board('Home')
const colors=[['451010','C9A14A','FBF3E4'],['80395C','DBACC1','FBF6EE'],['1A1A1A','B34700','FFFFFF'],['14215A','FFF04A','FFFDF5']]
for(const [i,file] of ['Main','Lotus','Simple','Notice','Home','HomeEast','HomeChola','HomeTown'].entries()){
 const b=board(file)
 let body=b.body.replace(/width: 1280px; height: \d+px;/,'width:100%;')
 let logic='class Page extends State '+b.logic
 if(i<4){
 const [ink,accent,paper]=colors[i]
 const lower=base.body.slice(base.body.indexOf('<section',base.body.indexOf('</section>')))
 body+='<div style="font:18px/1.55 Noto Sans,sans-serif;background:#'+paper+';color:#'+ink+'">'+lower.replace(/A3121A|4A0D10|2B1A12/g,ink).replaceAll('F2B705',accent).replaceAll('FFF8EC',paper)
 logic+='\nclass Lower extends State '+base.logic
 }
 const options=names.map((name,j)=>'<option value="/'+name+'" '+(j===i?'selected':'')+'>'+String.fromCharCode(65+j)+' · '+labels[j]+'</option>').join('')
 writeFileSync('out/'+names[i]+'.html',`<!doctype html><html lang="en"><head><meta name="robots" content="noindex"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${labels[i]}</title>
 ${i<4?base.head:''}${b.head}
 <style>${readFileSync('previews/style.css')}</style></head><body class="${i<4?'early':''}">
 <div id="preview"></div><aside><a href="/designs" style="display:grid;place-items:center">All</a><button aria-label="Previous">‹</button><select aria-label="Design">${options}</select><button aria-label="Next">›</button></aside>
 <script>class State{setState(p){Object.assign(this.state,p);render()}}
 ${logic}
 const template=${JSON.stringify(body)}, page=new Page(), lower=${i<4?'new Lower()':'null'}
 ${readFileSync('previews/client.js')}</script></body></html>`)
}

writeFileSync('out/designs.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Compare eight temple homepages</title>
<style>
body{background:#fff9ed;color:#451010;font:18px/1.5 system-ui;margin:5vh auto;padding:0 20px;max-width:700px}
h1{font:bold 36px/1.15 Georgia}a{background:white;border:1px solid #e7d5be;border-radius:12px;margin:10px 0;padding:14px;display:flex;align-items:center;color:inherit;text-decoration:none;gap:6px}
a:hover,a:focus{border-color:#a3121a}i{width:18px;height:18px;border-radius:50%;flex-shrink:0}b{margin-right:auto}
</style></head><body><h1>Which homepage works best for Sri Bala Temple?</h1>
<p>Pick a design, then use the arrows at the bottom to compare. Try finding the temple timings and directions in English or தமிழ்.</p>
<p>Please reply to the person who shared this link with your favorite letter and one thing you’d change.</p>
${names.map((name,i)=>'<a href="/'+name+'"><b>'+String.fromCharCode(65+i)+' · '+labels[i]+'</b>'+['451010 C9A14A','80395C DBACC1','1A1A1A B34700','14215A FFF04A','A3121A F2B705','1E2350 C9A227','4E4640 A87C2A','B5361C 4F7F2A'][i].split(' ').map(hex=>'<i style="background:#'+hex+'"></i>').join('')+'</a>').join('')}
</body></html>`)
