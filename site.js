'use strict';
// Keep visitors on the secure site during custom-domain certificate updates.
// Pages normally upgrades the request before any HTML or scripts are served.
if(location.protocol==='http:'&&['zapbotz.com','www.zapbotz.com'].includes(location.hostname)){
  location.replace('https://zapbotz.com/'+location.hash);
}
const samples={
  muse:['Theo','What should we do first?','Start with a walk along the Seine, then stop for lunch near the Eiffel Tower.','A morning on the Seine'],
  dots:['Xavier','What should we bring for the walk?','Bring a light jacket, water and comfortable shoes. I’d pack a small umbrella too.','What to pack for Paris'],
  duet:['Duet','Can you sum up our afternoon?','Meet at the Louvre after lunch, then walk through the Tuileries gardens together.','An afternoon at the Louvre'],
  grok:['Grok Bot','Where should we meet for the sunset?','Try the steps at Trocadéro. The whole group can see the Eiffel Tower from there.','Sunset at Trocadéro'],
  claw:['OpenClaw','What’s left to organize?','Pick a dinner spot, confirm the head count and decide where to meet after sunset.','Dinner plans for the group']
};
const $=id=>document.getElementById(id);
const modes=[...document.querySelectorAll('.choices button')];
const members=[...document.querySelectorAll('.picker button')];
let current='muse';
function select(bot,mode='private'){
  current=bot;
  const [name,question,response,idea]=samples[bot];
  const state={
    private:['Mic off','Only you can see this reply.'],
    speak:['Speaking',name+' takes the floor to share this answer.'],
    slide:['Presenting','The group sees a slide about this suggestion.'],
    idle:['Idle',name+' stays quiet until you give another cue.']
  }[mode];
  $('stage').dataset.mode=mode;
  $('portrait').className='focus '+bot;
  $('portrait').hidden=mode==='slide';
  $('idea').parentElement.hidden=mode!=='slide';
  $('idea').textContent=idea;
  $('stage-who').textContent=name+(bot==='claw'?' · Planned':'');
  $('stage-state').textContent=state[0];
  $('private-name').textContent='Ask '+name+' privately';
  $('question').textContent=question;
  $('reply').textContent=response;
  $('feedback').textContent=state[1];
  for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  for(const b of members)b.setAttribute('aria-pressed',String(b.dataset.bot===bot));
}
for(const b of document.querySelectorAll('[data-bot]'))b.addEventListener('click',()=>select(b.dataset.bot));
for(const b of modes)b.addEventListener('click',()=>select(current,b.getAttribute('aria-pressed')==='true'?'private':b.dataset.mode));
const viewer=$('viewer'),shots=[...document.querySelectorAll('.shots a')];
let pos=0;
function show(n){
  pos=(n+shots.length)%shots.length;
  const shot=shots[pos];
  $('full').src=shot.href;
  $('full').alt=shot.querySelector('img').alt;
  viewer.querySelector('figcaption').textContent=shot.textContent+'  ·  '+(pos+1)+' / '+shots.length;
  if(!viewer.open)viewer.showModal();
}
shots.forEach((a,n)=>a.addEventListener('click',e=>{
  if(!viewer.showModal||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();show(n);
}));
$('prev').onclick=()=>show(pos-1);
$('next').onclick=()=>show(pos+1);
$('close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')show(pos+1);
  if(e.key==='ArrowLeft')show(pos-1);
});
let start;
viewer.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
viewer.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.4)show(pos+(dx>0?-1:1));
  start=null;
},{passive:true});
