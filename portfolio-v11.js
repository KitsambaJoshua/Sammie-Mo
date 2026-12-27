(()=>{const root=document.documentElement;const theme=document.querySelector('#theme');try{if(localStorage.getItem('sammie-theme')==='light')root.classList.add('light')}catch{}function themeSync(){const light=root.classList.contains('light');theme.textContent=light?'☾':'☀';theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode')}themeSync();theme.addEventListener('click',()=>{root.classList.toggle('light');themeSync();try{localStorage.setItem('sammie-theme',root.classList.contains('light')?'light':'dark')}catch{}});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.focus()}});
const slides=[...document.querySelectorAll('.hero-slides img')],dots=[...document.querySelectorAll('.slide-dot')];if(slides.length){let selected=0,timer=null;const toggle=document.querySelector('#slide-toggle');function choose(i){selected=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('active',k===selected));dots.forEach((d,k)=>{d.classList.toggle('active',k===selected);d.setAttribute('aria-pressed',String(k===selected))})}function stop(){clearInterval(timer);timer=null;toggle.textContent='▶';toggle.setAttribute('aria-label','Play background')}function start(){if(timer)return;timer=setInterval(()=>choose(selected+1),5500);toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','Pause background')}dots.forEach(d=>d.addEventListener('click',()=>choose(+d.dataset.slide)));document.querySelector('#prev-slide').onclick=()=>choose(selected-1);document.querySelector('#next-slide').onclick=()=>choose(selected+1);toggle.onclick=()=>timer?stop():start();if(matchMedia('(prefers-reduced-motion: reduce)').matches)stop();else start()}

/* Dedicated cinema-inspired watch page. All metadata is from the official video library. */
const watchRoot=document.querySelector('#watch-content');
if(watchRoot){
 const catalog=[{"id":"rGcVwgwVstw","category":"movie","title":"THE GATE AWAY MOVIE BY SAMMIE MO (Translated by Omutaka over) ByDirector Andy pix","label":"Translated version","duration":"4:55"},{"id":"kcZL9tvQWuU","category":"movie","title":"THE GATE AWAY MY FOURTH MOVIE UGANDAN LATEST MOVIE","label":"Fourth film","duration":"4:55"},{"id":"zXsax3cw8po","category":"movie","title":"The origin of soccer -My third film | Ugandan latest movie (Translated in luganda)","label":"Luganda version","duration":"5:38"},{"id":"gyPpkbW41fE","category":"movie","title":"The origin of soccer -Ugandan Action movie by Sammie mo","label":"Third film","duration":"5:38"},{"id":"GOxoTZDQHQs","category":"movie","title":"SWORD OF HONOR - LUGANDA TRANSLATED MOVIE - SAMMIE MO PART 1","label":"Luganda version · Part 1","duration":"4:01"},{"id":"wuvjvacmba0","category":"movie","title":"SWORD OF HONOR -MY SECOND MOVIE - SAMMIE MO PART 1","label":"Second film · Part 1","duration":"4:01"},{"id":"MJvIkRsQHdM","category":"movie","title":"TIME – MY FIRST MOVIE -Sammie mo Director by ANDY PIx","label":"First film","duration":"7:08"},{"id":"cCsUbG11HCw","category":"trailer","title":"Date with Sammie mo Trailer","label":"Trailer","duration":"0:13"},{"id":"3K0lFWj7NKA","category":"trailer","title":"Pop with Sammie mo coming soon","label":"Promotional preview","duration":"0:23"},{"id":"bYURDx29s6s","category":"entertainment","title":"Date with Sammie mo | First edition Uganda","label":"Entertainment","duration":"15:11"},{"id":"0FhoK9mA0qY","category":"entertainment","title":"POP WITH SAMMIE MO PARENTS EDITION","label":"Entertainment","duration":"16:15"},{"id":"lyyDK_JIGdU","category":"entertainment","title":"My last message to Shawa","label":"Creator update","duration":"8:47"},{"id":"b4aa0drJnVI","category":"entertainment","title":"Jajja bamulaze omukwano nga Atuse mukyalo","label":"Entertainment","duration":"43:04"},{"id":"yaGg455Bms0","category":"entertainment","title":"Sammie proposed to his Jajja","label":"Entertainment","duration":"4:25"},{"id":"o2D2RxvLvuU","category":"entertainment","title":"Hon @norbertmao and his wife @RealBeaMao had the honor to tour and meet with the owner of Marriott","label":"Media & coverage","duration":"6:37"},{"id":"nmaGyQGlEL8","category":"entertainment","title":"Jajja wa sammie met sammie’’s son","label":"Entertainment","duration":"24:10"},{"id":"aNbIDRwAzaU","category":"entertainment","title":"Sammie with his Jajja at the Entebbe","label":"Entertainment","duration":"20:10"},{"id":"wO8lIA-kBi8","category":"entertainment","title":"JAJJA WA SAMMIE ALINYE KU NYONYI","label":"Entertainment","duration":"17:22"},{"id":"-9Qw_ipmmcc","category":"entertainment","title":"CEO wa praise Toilet Paper suprised Jajja wa Sammie nebintu","label":"Entertainment","duration":""},{"id":"P26ucEWW8AE","category":"entertainment","title":"Sammie mo with his Grand ma streaming live at success motors","label":"Streaming","duration":""},{"id":"UWMFBgwEru4","category":"entertainment","title":"Sammie mo streaming at KFC with jajja","label":"Streaming","duration":""},{"id":"uOg2mWNHP_U","category":"entertainment","title":"Jajja know English","label":"Entertainment","duration":"0:47"},{"id":"AayjEMIUFww","category":"entertainment","title":"Sammie mo streaming with his Jajja at Arena mall","label":"Streaming","duration":""},{"id":"8nydOUs2OW4","category":"entertainment","title":"Streaming with my jajja","label":"Streaming","duration":"5:48"}];
 const params=new URLSearchParams(location.search);
 const requested=params.get('v');
 const selected=requested?catalog.find(v=>v.id===requested):catalog.find(v=>v.category==='movie')||catalog[0];
 const captions={movie:'Movie',trailer:'Trailer / upcoming',entertainment:'Entertainment & streaming'};
 const url=(v,play=true)=>'watch.html?v='+encodeURIComponent(v.id)+(play?'&play=1':'');
 if(!selected){
  watchRoot.hidden=true;document.querySelector('#watch-unavailable').hidden=false;
  document.title='Video not found | Sammie Mo';
 }else{
  const title=document.querySelector('#watch-title'),stage=document.querySelector('#watch-player');
  document.title=selected.title+' | Sammie Mo';title.textContent=selected.title;
  document.querySelector('#watch-category').textContent=captions[selected.category]||'Official project';
  document.querySelector('#watch-label').textContent=selected.label;
  const duration=document.querySelector('#watch-duration');if(selected.duration){duration.textContent=selected.duration;duration.hidden=false}
  const direct=document.querySelector('#watch-youtube');direct.href='https://www.youtube.com/watch?v='+selected.id;
  const iframe=document.createElement('iframe');
  iframe.title=selected.title;iframe.referrerPolicy='strict-origin-when-cross-origin';
  iframe.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;
  iframe.src='https://www.youtube-nocookie.com/embed/'+selected.id+'?autoplay='+(params.get('play')==='1'?'1':'0')+'&rel=0&playsinline=1';
  stage.replaceChildren(iframe);
  const related=[...catalog.filter(v=>v.id!==selected.id&&v.category===selected.category),...catalog.filter(v=>v.id!==selected.id&&v.category!==selected.category)].slice(0,6);
  const n=document.querySelector('#watch-next');if(related.length){n.href=url(related[0]);n.setAttribute('aria-label','Next video: '+related[0].title)}else n.hidden=true;
  const grid=document.querySelector('#watch-related');
  function el(t,cls,txt){const x=document.createElement(t);if(cls)x.className=cls;if(txt)x.textContent=txt;return x}
  function aFor(v,cls){const a=el('a',cls);a.href=url(v);a.dataset.youtube=v.id;a.dataset.title=v.title;a.dataset.label=v.label;return a}
  for(const v of related){
   const card=el('article','video-card');card.dataset.category=v.category;
   const thumb=aFor(v,'video-thumb');thumb.setAttribute('aria-label','Watch '+v.title);
   const pic=el('img');pic.src='https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg';pic.alt='';pic.loading='lazy';pic.decoding='async';pic.referrerPolicy='no-referrer';thumb.append(pic);
   const play=el('span','play-icon','▶');play.setAttribute('aria-hidden','true');thumb.append(play);if(v.duration)thumb.append(el('span','duration',v.duration));
   const meta=el('div','video-meta'),avatar=el('span','video-avatar'),portrait=el('img');portrait.src='assets/photo-07.webp';portrait.alt='';portrait.loading='lazy';avatar.append(portrait);meta.append(avatar);
   const copy=el('div'),h3=el('h3'),link=aFor(v);link.textContent=v.title;h3.append(link);copy.append(h3,el('p','',v.label));meta.append(copy);
   card.append(thumb,meta);grid.append(card);
  }
 }
}

document.querySelectorAll('.video-thumb img').forEach(img=>{const fallback=()=>{if(!img.dataset.fallback){img.dataset.fallback='1';img.src='assets/photo-07.webp'}};img.addEventListener('error',fallback);if(img.complete&&img.naturalWidth===0)fallback()});
const pd=document.querySelector('#photo-dialog'),photos=[...document.querySelectorAll('[data-photo]')],large=document.querySelector('#large-photo');let current=0;function photo(i){current=(i+photos.length)%photos.length;const a=photos[current];large.src=a.href;large.alt=a.querySelector('img').alt;document.querySelector('#photo-title').textContent='My Gallery';document.querySelector('#photo-count').textContent=(current+1)+' / '+photos.length}photos.forEach((a,i)=>a.addEventListener('click',e=>{if(!pd.showModal)return;e.preventDefault();photo(i);pd.showModal()}));document.querySelector('#prev-photo').onclick=()=>photo(current-1);document.querySelector('#next-photo').onclick=()=>photo(current+1);pd.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')photo(current-1);if(e.key==='ArrowRight')photo(current+1)});document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
const search=document.querySelector('#video-search');if(search){const cards=[...document.querySelectorAll('#all-videos .video-card')],sections=[...document.querySelectorAll('[data-video-section]')],filters=[...document.querySelectorAll('[data-filter]')];let selected='all';function filterVideos(){const term=search.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const ok=(selected==='all'||c.dataset.category===selected)&&c.textContent.toLowerCase().includes(term);c.hidden=!ok;if(ok)n++});sections.forEach(s=>s.hidden=!s.querySelector('.video-card:not([hidden])'));document.querySelector('#video-count').textContent=n+' video'+(n===1?'':'s');document.querySelector('#no-videos').hidden=n!==0}filters.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;filters.forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});filterVideos()}));search.addEventListener('input',filterVideos);filterVideos()}
const form=document.querySelector('#enquiry-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const name=document.querySelector('#enquiry-name').value.trim(),topic=document.querySelector('#enquiry-topic').value,msg=document.querySelector('#enquiry-message').value.trim();const text='Hello Sammie Mo,\nMy name is '+name+'.\nEnquiry: '+topic+'\n\n'+msg;window.open('https://wa.me/256755005035?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')});

/* Preview the official YouTube stills, not auto-playing media or audio. */
const previewButtons=[...document.querySelectorAll('[data-preview-toggle]')];
const thumbs=[...document.querySelectorAll('.video-thumb[data-youtube]')];
if(thumbs.length&&previewButtons.length){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!motion.matches&&!navigator.connection?.saveData;
 try{const saved=localStorage.getItem('sammie-highlights');if(saved!==null)enabled=saved==='on'&&!motion.matches}catch{}
 let current=null,hovered=null,generation=0,timer=0,settle=0;
 const sync=()=>previewButtons.forEach(b=>{b.setAttribute('aria-pressed',String(enabled));b.querySelector('[data-preview-label]').textContent=enabled?'Highlights on':'Highlights off'});
 function clearPreview(reset=true){
  generation++;clearTimeout(timer);
  if(current){current.classList.remove('previewing');current.querySelector('.highlight-frame')?.remove();current.querySelector('.highlight-badge')?.remove()}
  if(reset)current=null;
 }
 const canShow=()=>enabled&&!document.hidden&&!document.querySelector('dialog[open]');
 function visible(a){const r=a.getBoundingClientRect(),top=Math.max(0,document.querySelector('.site-header')?.getBoundingClientRect().bottom||0),h=Math.min(r.bottom,innerHeight)-Math.max(r.top,top);return r.width>0&&r.height>0&&h>=Math.min(r.height*.50,innerHeight*.32)}
 function choose(){if(!canShow())return null;if(hovered&&visible(hovered))return hovered;let best=null,dist=Infinity;for(const t of thumbs){if(!visible(t))continue;const r=t.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-innerHeight*.57)+Math.abs(r.left+r.width/2-innerWidth/2)*.12;if(d<dist){best=t;dist=d}}return best}
 function next(a,index,gen){
  if(gen!==generation||current!==a||!canShow()||!visible(a)){if(gen===generation)clearPreview();return}
  if(index>3){clearPreview(false);return}
  const id=a.dataset.youtube;if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
  const img=new Image();img.alt='';img.setAttribute('aria-hidden','true');img.className='highlight-frame';img.referrerPolicy='no-referrer';img.decoding='async';
  let fallback=false;
  img.onload=()=>{if(gen!==generation||current!==a||!canShow()||!visible(a))return;a.querySelector('.highlight-frame')?.remove();a.append(img);if(!a.querySelector('.highlight-badge')){const b=document.createElement('span');b.className='highlight-badge';b.setAttribute('aria-hidden','true');b.textContent='Highlight';a.append(b)}a.classList.add('previewing');timer=setTimeout(()=>next(a,index+1,gen),1350)};
  img.onerror=()=>{if(gen!==generation)return;if(!fallback){fallback=true;img.src='https://i.ytimg.com/vi/'+id+'/'+index+'.jpg'}else{timer=setTimeout(()=>next(a,index+1,gen),100)}};
  img.src='https://i.ytimg.com/vi/'+id+'/mq'+index+'.jpg';
 }
 function start(a){if(a===current)return;clearPreview();if(!a||!canShow())return;current=a;next(a,1,generation)}
 function schedule(){clearTimeout(settle);if(current&&(!canShow()||!visible(current)))clearPreview();settle=setTimeout(()=>start(choose()),260)}
 previewButtons.forEach(b=>b.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('sammie-highlights',enabled?'on':'off')}catch{}sync();if(!enabled)clearPreview();else schedule()}));
 thumbs.forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovered=a;if(current===a&&!a.classList.contains('previewing'))clearPreview();schedule()}});a.addEventListener('pointerleave',()=>{if(hovered===a){hovered=null;schedule()}})});
 document.addEventListener('click',e=>{if(e.target.closest('[data-youtube]')){clearPreview();clearTimeout(settle)}});
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',schedule));
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',schedule));
 document.querySelector('#video-search')?.addEventListener('input',schedule);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearPreview();clearTimeout(settle)}else schedule()});
 motion.addEventListener?.('change',()=>{if(motion.matches){enabled=false;clearPreview();sync()}});
 sync();schedule();
}



const registration=document.querySelector('#registration-form');
if(registration){
 const role=document.querySelector('#join-role'),followup=document.querySelector('#join-followup'),status=document.querySelector('#join-status'),draft=document.querySelector('#join-draft'),openEmail=document.querySelector('#join-open-email');
 const detailPanel=document.querySelector('#application-details'),paymentPanel=document.querySelector('#application-payment'),summary=document.querySelector('#application-summary'),steps=[...document.querySelectorAll('.application-steps li')];
 const ninChoices=[...registration.querySelectorAll('input[name="nin-status"]')],ninPreview=document.querySelector('#nin-entry-preview'),ninClear=document.querySelector('#nin-clear');
 const ninStatus=()=>{const selected=ninChoices.find(x=>x.checked);return selected?.value==='have'?'Has a NIN (number not collected)':selected?.value==='none'?'Does not have a NIN yet':'Not provided'};
 function syncNin(){const chosen=ninChoices.find(x=>x.checked);ninPreview.hidden=chosen?.value!=='have';ninClear.hidden=!chosen;}
 ninChoices.forEach(x=>x.addEventListener('change',syncNin));ninClear.addEventListener('click',()=>{ninChoices.forEach(x=>x.checked=false);syncNin();clearDraft();ninChoices[0].focus()});syncNin();
 const value=id=>document.querySelector(id).value.trim();
 function fields(){return [['Registration','CNG Film Industry membership'],['Full name',value('#join-name')],['Contact email',value('#join-email')],['Phone / WhatsApp',value('#join-phone')],['District / town',value('#join-location')],['Area of interest',role.value],['NIN availability (optional)',ninStatus()],['Experience / message',value('#join-message')||'Not provided']]}
 function step(page,focus=true){detailPanel.hidden=page!=='details';paymentPanel.hidden=page!=='payment';steps.forEach(x=>{const active=x.dataset.step===page;if(active)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');x.classList.toggle('completed',page==='payment'&&x.dataset.step==='details')});if(focus){const target=page==='details'?document.querySelector('#join-name'):document.querySelector('#payment-step-title');target.focus({preventScroll:true});document.querySelector('.application-panel').scrollIntoView({behavior:'auto',block:'start'})}}
 function clearDraft(){followup.hidden=true;status.textContent='';draft.value='';openEmail.href='mailto:sammiemo897@gmail.com'}
 registration.addEventListener('input',clearDraft);
 registration.addEventListener('submit',e=>{
  e.preventDefault();if(!registration.reportValidity())return;
  summary.replaceChildren();for(const [label,content] of fields()){const item=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');if(label==='Experience / message')item.className='summary-wide';dt.textContent=label;dd.textContent=content;item.append(dt,dd);summary.append(item)}
  clearDraft();step('payment');
 });
 document.querySelector('#application-back').addEventListener('click',()=>{clearDraft();step('details')});
 document.querySelector('#application-email').addEventListener('click',()=>{
  const subject='CNG Film Industry — Membership enquiry (unpaid)';
  const text=['Hello CNG Film Industry,','','I would like to enquire about CNG Film Industry membership. I understand that UGX 200,000 is a one-time membership fee, with no renewal or additional acting fees for company films. Specific roles are subject to casting and production needs. Payment is not enabled, and this is not a confirmed or paid registration.','',...fields().map(([label,content])=>label+': '+content),'','Please let me know about the official next steps.','Thank you.'].join('\n');
  draft.value=text;openEmail.href='mailto:sammiemo897@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text);followup.hidden=false;status.textContent='Your membership enquiry is ready for review. Nothing has been sent, no payment has been made, and your membership is not confirmed.';
 });
 document.querySelector('#join-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);status.textContent='Details copied. Paste them into an email to sammiemo897@gmail.com.'}catch{draft.focus();draft.select();status.textContent='Select and copy the text, then email it to sammiemo897@gmail.com.'}});
}

})();
