const photos=['ocean-night','campus-golden','yellow-city','pink-pose','pool-flash','stone-portrait'];let c=0;const cam=document.querySelector('#cameraImage');document.querySelector('#cameraNext').onclick=()=>{c=(c+1)%photos.length;cam.src='assets/'+photos[c]+'.webp';document.querySelector('#cameraCount').textContent=String(c+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0')};
document.querySelector('#cameraPhoto')?.addEventListener('click',()=>document.querySelector('#cameraNext').click());
const info={rhode:['Rhode Diwali — independent concept',12],sleeplove:['Sleeplove — Thank You, Next!',16],magazine:['Krithi · Vol. 4',49]};let current='',page=1,count=1,previousFocus;const viewer=document.querySelector('#viewer'),img=document.querySelector('#viewerImage'),title=document.querySelector('#viewerTitle'),pageCount=document.querySelector('#pageCount'),prev=document.querySelector('#prevPage'),next=document.querySelector('#nextPage');
const film=document.querySelector('#viewerFilm'), filmActions=document.querySelector('#filmViewerActions'), playSlideFilm=document.querySelector('#playSlideFilm'), inlineFilm=document.querySelector('#rhodeFilm');
// Restore the original PDF hyperlinks on the rasterized Rhode closing slide.
const closingLinks=[{"label":"LinkedIn","href":"https://www.linkedin.com/in/pulikallurakshitha","rect":[0.341711,0.906966,0.44744,0.942151]},{"label":"Portfolio","href":"https://rockyyyy24.github.io/pulikallu-rakshitha-porto/","rect":[0.469836,0.906966,0.595357,0.942151]},{"label":"Gmail","href":"https://mail.google.com/mail/?view=cm&fs=1&to=pulikallurakshitha2005%40gmail.com","rect":[0.617753,0.906966,0.687024,0.942151]}];
const slideMap=document.createElement('map');slideMap.name='rhode-closing-links';viewer.append(slideMap);
const slideAreas=closingLinks.map(link=>{
 const area=document.createElement('area');area.shape='rect';area.href=link.href;
 area.alt=link.label;area.title=link.label;area.target='_blank';area.rel='noopener noreferrer';
 slideMap.append(area);return area;
});
function updateSlideLinks(){
 const active=current==='rhode'&&page===12&&!img.hidden&&viewer.open;
 if(!active){img.removeAttribute('usemap');return;}
 img.useMap='#rhode-closing-links';
 const width=img.clientWidth,height=img.clientHeight;
 if(!width||!height)return;
 const scale=Math.min(width/1600,height/900),w=1600*scale,h=900*scale;
 const x=(width-w)/2,y=(height-h)/2;
 for(let i=0;i<closingLinks.length;i++){
  const [l,t,r,b]=closingLinks[i].rect;
  slideAreas[i].coords=[x+l*w-3,y+t*h-3,x+r*w+3,y+b*h+3].map(Math.round).join(',');
 }
}
img.addEventListener('load',updateSlideLinks);
if('ResizeObserver' in window)new ResizeObserver(updateSlideLinks).observe(img);
window.addEventListener('resize',updateSlideLinks);

function resetFilm(){img.removeAttribute('usemap');film.pause();film.hidden=true;img.hidden=false;filmActions.hidden=true;playSlideFilm.textContent='▶ Watch the campaign film';}
playSlideFilm.onclick=()=>{if(!film.hidden){resetFilm();filmActions.hidden=false;return;}inlineFilm.pause();img.hidden=true;film.hidden=false;film.currentTime=0;playSlideFilm.textContent='Back to slide';film.play().catch(()=>{});};
function render(){resetFilm();filmActions.hidden=!(current==="rhode"&&page===11);img.src='assets/'+current+'/'+String(page).padStart(2,'0')+'.webp';img.alt=title.textContent+' — page '+page;pageCount.textContent=page+' / '+count;prev.disabled=page===1;next.disabled=page===count;updateSlideLinks();}
function open(){inlineFilm.pause();previousFocus=document.activeElement;viewer.showModal();updateSlideLinks();document.body.classList.add('modal-open');document.querySelector('#closeViewer').focus()}
document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{current=b.dataset.book;[title.textContent,count]=info[current];page=1;viewer.classList.remove('single');render();open()});
document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{resetFilm();current='';title.textContent=b.dataset.title;img.src='assets/'+b.dataset.image+'.webp';img.alt=title.textContent;viewer.classList.add('single');open()});
prev.onclick=()=>{if(page>1){page--;render()}};next.onclick=()=>{if(page<count){page++;render()}};
document.querySelector('#closeViewer').onclick=()=>viewer.close();viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('close',()=>{resetFilm();document.body.classList.remove('modal-open');previousFocus?.focus()});viewer.addEventListener('keydown',e=>{if(!current||!film.hidden)return;if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()});

const email='pulikallurakshitha2005@gmail.com';
document.querySelector('#copyEmail').addEventListener('click',async()=>{
 const status=document.querySelector('#copyStatus');
 try{
  if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(email);}
  else{const t=document.createElement('textarea');t.value=email;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy failed');}
  status.textContent='Copied!';
 }catch(e){status.textContent='Select the email address to copy it.';}
});

if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target);}
 },{threshold:.12});
 document.querySelectorAll('.section').forEach(section=>observer.observe(section));
}
