const works=[
  ['First Light','Nature','Hiker below a sunlit mountain range'],
  ['Terra','Architecture','A curved terracotta stairway'],
  ['Undertow','Nature','Swimmer near a turquoise shoreline'],
  ['Lantern Hour','Street','Reflections of lanterns on a rainy street'],
  ['Calla','Nature','White calla lily against black'],
  ['In Orbit','Architecture','Spiral concrete staircase'],
  ['Slow Morning','Nature','Mist above a hillside farmhouse'],
  ['Palm Drive','Street','Orange coupe outside a pastel building'],
  ['Drift','Nature','Orange jellyfish in the deep blue sea']
].map(([title,category,alt],i)=>({title,category,alt,src:i+'.webp'}))
const $=selector=>document.querySelector(selector)
const modal=$('dialog')
let visible=[], position=0, startX
function filter(category){
  visible=works.filter(item=>category==='All'||category===item.category)
  $('section').replaceChildren()
  $('#count').textContent='0'+visible.length+' IMAGES'
  document.querySelectorAll('nav button').forEach(b=>b.ariaPressed=String(b.textContent===category))
  visible.forEach(({title,category,alt,src},i)=>{
    const card=document.createElement('article')
    card.style.animationDelay=i*45+'ms'
    card.innerHTML='<button><img src="'+src+'" alt="'+alt+'"></button><div><b>'+title+'</b><span>'+category+'</span></div>'
    card.querySelector('button').onclick=()=>{show(i);modal.showModal()}
    $('section').append(card)
  })
}
function show(i){
  position=(i+visible.length)%visible.length
  const item=visible[position]
  const photo=$('#photo')
  photo.src=item.src
  photo.alt=item.alt
  $('strong').textContent=item.title+' · '+(position+1)+' / '+visible.length
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.3},{opacity:1}],270)
}
for(const name of ['All',...new Set(works.map(w=>w.category))]){
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>filter(name)
  $('nav').append(button)
}
$('#next').onclick=()=>show(position+1)
$('#back').onclick=()=>show(position-1)
$('#close').onclick=()=>modal.close()
modal.onkeydown=e=>{
  if(e.key==='ArrowLeft')show(position-1)
  if(e.key==='ArrowRight')show(position+1)
}
modal.ontouchstart=e=>startX=e.touches[0].clientX
modal.ontouchend=e=>{
  const delta=startX-e.changedTouches[0].clientX
  if(Math.abs(delta)>50)show(position+Math.sign(delta))
}
filter('All')
