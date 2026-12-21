(()=>{
'use strict';
function localLink(url,t,cls){return `<a class="${cls}" href="${url}">${t} ${ico('arrow')}</a>`}
'use strict';
const urls={"adora": "https://www.adorabled.com/", "pomona": "https://villa-pomona-bled.com/", "isak": "https://isakzvegelj.com/", "gallery": "https://gallerybled.com/", "maxis": "https://maxisbled.com/", "breakfast": "https://adorabreakfast.com/", "zakistar": "https://try.zakistar.com/"};
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],stage=$('#stage'),urlFor=name=>'/design26/photos/'+(name.includes('.')?name:name+'.webp'),num=n=>String(n).padStart(2,'0');
const titles={adora:'Villa Adora',pomona:'Villa Pomona',isak:'Isak Žvegelj',gallery:'Galerija Omerzel',maxis:'Maxis Penthouse'};
const key='pomona',live=urls[key],siteName=titles[key];
const routes={
 adora:{hotel:'The hotel',rooms:'Rooms & suites',dining:'Dining',events:'Private stays',contact:'Contact'},
 pomona:{bedrooms:'Stays',garden:'Pool & sauna',gallery:'Gallery',visit:'Location',contact:'Contact'},
 isak:{ai:'AI development',about:'About',results:'Rowing',projects:'Websites',contact:'Work with me'},
 gallery:{collection:'Collection',about:'About',visit:'Plan a visit',contact:'Contact'},
 maxis:{'stay-info':'Apartment',gallery:'Gallery',reviews:'Reviews',visit:'Bled guide',book:'Check dates'}
}[key];
const purposes={adora:'Plan a stay',pomona:'Plan a stay',isak:'Work with me',gallery:'Collection',maxis:'Check dates'};
const addresses={adora:['Cesta svobode 35','evita.vilebled@gmail.com','+386 51 603 858'],pomona:['Črtomirova ulica 2','info@villa-pomona-bled.com','+386 51 603 858'],gallery:['Cesta svobode 19','info@gallerybled.com','+386 40 855 755'],maxis:['Prešernova cesta 15','info@maxisbled.com']};
document.body.dataset.site=key;
stage.classList.add(key);

const paths={
 arrow:'M3 12h18m-7-7 7 7-7 7',north:'M5 19 19 5M6 5h13v13',left:'M21 12H3m7-7-7 7 7 7',
 down:'M12 3v18m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
 zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 waves:'M2 11Q4 8 7 11T12 11T17 11T22 11 M2 16Q4 13 7 16T12 16T17 16T22 16',
 tick:'M4 12l5 5L20 6',
 pin:'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0ZM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
 bed:'M2 20V6m0 11h20v3m0-4v-3a3 3 0 0 0-3-3H11v7M6.5 9a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 car:'M3 18v2m18-2v2M2 17v-6l3-6h14l3 6v6H2Zm0-6h20M6 14h2m8 0h2',
 guests:'M9 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6M2 20c0-9 14-9 14 0m0-16c4 0 4 6 0 6m2 4q4 1 4 6',
 clock:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20m0 4v6l4 2'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'}
function link(url,label,cls=''){if(url.startsWith(live)&&url!==live&&['cta','under','inline'].includes(cls)) return heroLink(url,label,cls);return '<a target="_blank" rel="noopener noreferrer" href="'+url+'" class="'+cls+'">'+label+'</a>'}
const el=(tag,cls,contents)=>'<'+tag+' class="'+cls+'">'+contents+'</'+tag+'>';
// Widths of the resized photographs beside each original (name-w480.webp and so on); the last is the original.
const widths={'pomona-20':[480,800,1086],'pomona-pool-house':[480,800,1200,1448],'pomona1':[480,800,1200,1448],'pomona10':[480,800,1200,1448],'pomona14':[480,800,1086],'pomona15':[480,800,1086],'pomona16':[480,800,1086],'pomona18':[480,800,1086],'pomona2':[480,800,1200,1448],'pomona3':[480,800,1200,1448],'pomona6':[480,800,1024],'pomona9':[480,800,1200,1448],'villa01':[480,800,1230]},heroSizes='(max-width: 600px) 89vw, (max-width: 1024px) 90vw, 57vw';
const widthsOf=name=>widths[name.replace(/\.webp$/,'')];
const srcsetFor=name=>(widthsOf(name)||[]).map((w,i,a)=>(i===a.length-1?urlFor(name):'/design26/photos/'+name.replace(/\.\w+$/,'')+'-w'+w+'.webp')+' '+w+'w').join(', ');
const sized=(name,sizes)=>widthsOf(name)?'srcset="'+srcsetFor(name)+'" sizes="'+sizes+'" ':'';
const div=(cls,c)=>el('div',cls,c), pic=(src,alt,cls='',sizes=heroSizes)=>'<img '+sized(src,sizes)+'src="'+urlFor(src)+'" alt="'+alt+'" class="'+cls+'">';
const label=s=>el('p','eyebrow',s), title=s=>el('h1','title',s), body=s=>el('p','body',s);
const cta=(href,txt)=>link(href,txt+ico('arrow'),'cta');
function masthead(brand,nav){return el('header','mast',div('brand',brand)+el('nav','',nav.map(([text,href])=>link(href,text)).join('')))}
function controls(len){return div('arrows','<button data-dir="-1" aria-label="Previous view">'+ico('left')+'</button><span><b data-index>01</b> / '+num(len)+'</span><button data-dir="1" aria-label="Next view">'+ico('arrow')+'</button>')}
function pick(opts,cls='tabs'){return div(cls,opts.map((t,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===0)+'" '+(i===1?'':'')+'>'+t+'</button>').join(''))}
function status(cls=''){return '<div class="status '+cls+'" aria-live="polite" aria-atomic="true"></div>'}
function visual(cls=''){return div('visual '+cls,'')}
function appear(elem,html){
 elem.innerHTML=div('fresh',html)
}
function changeImage(src,alt){
 const frame=stage.querySelector('.visual');
 if(!frame||frame.dataset.last===src)return;
 const image=new Image();image.alt=alt;if(widthsOf(src)){image.sizes=heroSizes;image.srcset=srcsetFor(src)}image.src=urlFor(src);frame.dataset.last=src;
 const old=frame.querySelector('img:last-of-type');
 if(!old){frame.append(image);return}
 image.decode().catch(()=>{}).then(()=>{
  if(!frame.isConnected||frame.dataset.last!==src)return;
  frame.replaceChildren(old,image);
  old.alt='';image.className='incoming';
  setTimeout(()=>{if(image===frame.lastElementChild)old.remove()},850);
 });
}
function sequence(rows,update){
 let active=0;
 const draw=next=>{
  const n=rows.length;active=(next+n)%n;
  stage.querySelectorAll('[data-idx]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.idx===active)));
  stage.querySelectorAll('[data-index]').forEach(x=>x.textContent=num(active+1));
  stage.style.setProperty('--pos',active);
  stage.style.setProperty('--progress',((active+1)/n*100)+'%');
  stage.dataset.slide=active;update(rows[active],active)
 };
 stage.querySelectorAll('[data-dir],[data-idx]').forEach(x=>x.onclick=()=>draw(x.dataset.dir?active+Number(x.dataset.dir):Number(x.dataset.idx)));
 let touch;
 const frame=stage.querySelector('.visual');
 if(frame){
  frame.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  frame.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)draw(active+(dx<0?1:-1));touch=null},{passive:true});
 }
 draw(0);return draw
}
const pomonaPhotos=(i,s)=>[[s.image,s.name],...([[['villa11.jpg','Bedroom 101']],[['pomona18','Bedroom at dusk']],[['villa08.jpg','Bedroom 103']],[]][i]),['pomona6','Shared outdoor pool'],['pomona7','Shared sauna'],['pomona9','Shared balcony']];
paths.moon='M20.7 14.35A9 9 0 0 1 9.65 3.3a9 9 0 1 0 11.05 11.05Z';
const modeControl=()=>action('mode','','modeKey','moon','aria-label="Night mode" aria-pressed="false"');
function syncMode(){
 document.dispatchEvent(new Event('themechange'));updateOptions();
 const dark=document.documentElement.dataset.mode==='dark';
 all('.modeKey').forEach(btn=>{btn.innerHTML=ico(dark?'sun':'moon');btn.title='Switch to '+(dark?'day':'night')+' mode';btn.setAttribute('aria-pressed',String(dark))})
}
function changeMode(){
 explicitMode=document.documentElement.dataset.mode==='dark'?'light':'dark';
 document.documentElement.dataset.mode=explicitMode;
 try{localStorage.setItem(preference,explicitMode)}catch{}
 syncMode()
}
deviceDark.addEventListener?.('change',()=>{document.documentElement.dataset.mode=preferredTheme();syncMode()});
function refine(){
 if(tucked()){
   all('.mast .menuToggle,#dock .menuToggle').forEach(b=>{b.innerHTML='<span>Menu</span>'+ico('menu');b.title='Menu and appearance';b.setAttribute('aria-label','Open menu and appearance settings')});
   if(!$('.fine [data-act=appearance]'))$('.fine').insertAdjacentHTML('beforeend',action('appearance','Appearance','line',''));
 }else all('.mast .menuToggle,#dock .menuToggle').forEach(n=>n.insertAdjacentHTML('beforebegin',modeControl()));
 if(key==='adora'||key==='pomona'){
  collections.house=[['adora-house','Villa Adora and Bled Castle'],['shore19.jpg','The villa on the shore'],['shore65.jpg','On the balcony'],['afternoon','By the water']];
  collections.pomHero=[['villa01.webp','The villa and the pool'],['pomona-pool-house','Inside the Pool House'],['pomona-whole','The private garden and pool']];
  const launch=action('openPhoto','','inspect','zoom','aria-label="View photographs"');
  if(key==='adora')$('.foot').insertAdjacentHTML('afterbegin',launch);
  else{$('.scene').insertAdjacentHTML('beforeend',launch);$('.stamp').remove()}
 }
}
const logoA='Villa Adora';
const templates={};
function build(id){stage.replaceChildren();stage.removeAttribute('style');templates[id](urls[id])}
templates.pomona=u=>{
 const stays=[['Rooms','villa01.webp','A room in the villa','Choose from three rooms with a shared seasonal pool and sauna.','Explore rooms','#bedrooms'],['Pool House','pomona-pool-house','By the pool','Stay in a separate studio just beside the pool, with access to the sauna.','View Pool House','#bedrooms'],['Entire villa','pomona-whole','All to yourselves','Three bedrooms, the Pool House and a private pool for up to eight guests.','Plan a villa stay','#entire-villa']];
 stage.innerHTML=masthead('Villa <i>Pomona</i>',[['The pool & sauna',u+'#gallery'],['Contact',u+'#contact']])+div('split',div('copyblock',label('Bled, Slovenia')+title('Villa <i>Pomona</i>')+pick(stays.map(r=>r[0]))+status())+div('scene',visual()+div('stamp',ico('waves')+'Pool & sauna')));
 sequence(stays,([type,img,h,p,action,anchor],i)=>{
  changeImage(img,['Villa Pomona and pool','The Pool House','The villa pool'][i]);
  appear($('.status'),el('h2','',h)+body(p)+div('actions',cta(u+(i===2?anchor:'#book'),i===2?action:'Dates & rates')+link(u+(i===2?'#gallery':i===1?'#pool-house':anchor),i===2?'Gallery':action,'under')))
 })
};
paths.close='M5 5l14 14M19 5 5 19';paths.menu='M2 8h20M2 16h20';paths.up='M12 21V3m-7 7 7-7 7 7';paths.save='M5 21V3h14v18l-7-5Z';
const pages={},collections={},modal=$('#modal'),panel=$('#panel');
const local=(id,t,c='')=>`<a href="#${id}" class="${c}">${t}</a>`;
const ext=(url,t,c='line')=>link(url,t+ico('north'),c);
const action=(cmd,t,c='line',icon='arrow',extra='')=>`<button class="${c}" data-act="${cmd}" ${extra}>${t}${icon?ico(icon):''}</button>`;
const img=(name,alt='',cls='')=>`<img loading="lazy" decoding="async" class="${cls}" ${sized(name,cls==='fullImg'?'100vw':'auto, (max-width: 1024px) 90vw, 45vw')}src="${urlFor(name)}" alt="${alt}">`;
const kicker=t=>el('p','kicker',t),copy=t=>el('p','prose',t),intro=(sub,t,s='')=>div('intro',kicker(sub)+el('h2','display',t)+(s?copy(s):''));
const section=(id,c,s)=>`<section class="${c}" id="${id}">${s}</section>`;
const tabs=(id,opts)=>`<div class="filter" id="${id}" role="group" aria-label="Filter by ${id}">${opts.map((t,i)=>`<button aria-pressed="${i===0}" data-filter="${id}" data-i="${i}">${t}</button>`).join('')}</div>`;
const row=(a,b)=>`<div class="item"><dt>${a}</dt><dd>${b}</dd></div>`;
const list=pairs=>el('dl','detailList',pairs.map(v=>row(...v)).join(''));
const faq=items=>section('faq','wrap faq',intro('Before you arrive','Good to <i>know.</i>')+div('answers',items.map(([q,a])=>`<details><summary>${q}${ico('plus')}</summary>${copy(a)}</details>`).join('')));
const note=t=>el('p','small',t);
const menus=()=>Object.entries(routes).map(([k,t])=>local(k,t)).join('');
const menuToggle=action('menu',ico('menu'),'menuToggle','', 'aria-label="Open menu"');
const findUs=()=>ext('https://maps.google.com/?q='+encodeURIComponent(addresses[key][0]+', Bled, Slovenia'),'Directions');
const inquire=(subject,t='Enquire',c='line')=>action('draft',t,c,'arrow','data-subject="'+subject+'"');
const strip=(id,photos,limit=photos.length)=>{collections[id]=photos;return div('strip',photos.slice(0,limit).map(([file,t],i)=>action('photos',img(file,t)+`<span>${i===limit-1&&photos.length>limit?'View all '+photos.length+' photos':t}${ico('zoom')}</span>`,'shot','','data-set="'+id+'" data-at="'+i+'"')).join(''))};
const contact=(heading,subject,desc='')=>{
 let [street,mail,tel]=addresses[key];
 return section('contact','wrap contact',div('reach',intro('Contact',heading,desc)+inquire(subject,'Email us','solid'))+div('address',kicker('Bled · Slovenia')+el('h3','',street+'<br>4260 Bled')+findUs()+div('ways',`<a href="mailto:${mail}">${mail}</a>`+(tel?`<a href="tel:${tel.replaceAll(' ','')}">${tel}</a>`:''))))};
const modalTitle=t=>`<h2 class="display" id="modalHeading">${t}</h2>`;
function show(html,type=''){
 modal.className=type;panel.innerHTML=html;modal.scrollTop=0;
 if(!modal.open)modal.showModal();else $('#close').focus({preventScroll:true})
}
function openMenu(){appearanceMenu()}
function draft(subject){
 const ai=subject==='AI project',sport=key==='isak',hotel=key==='adora'||key==='pomona'||key==='maxis',visit=key==='gallery'&&!subject.startsWith('GO-');
 const prompt=ai?'An AI development brief':sport?(subject==='Sponsorship'?'My brand, partnership goals and timing':'My current website, goals, budget and launch date'):hotel?'My dates, number of guests and any questions':visit?'Preferred day and time':'Questions about the work or a viewing';
 const base=sport?'Hello Isak,':key==='gallery'?'Hello Anton,':'Hello '+siteName+',';
 const ask=ai?'I’d like to explore an AI project.':sport?(subject==='Sponsorship'?'I’d like to discuss a sponsorship and see your partnership deck.':'I’d like to discuss a website project.'):(key==='gallery'&&!visit?'Could you share the price, dimensions and availability for '+subject+'?':'I’d like to ask about '+subject+'.');
 const recipient=sport?(subject==='Sponsorship'?'sponsor@isakzvegelj.com':'inquire@isakzvegelj.com'):addresses[key][1];
  show(kicker(siteName)+modalTitle('Your enquiry')+copy(subject)+`<label class="msg">${prompt}<textarea id="msg" rows="7"></textarea></label>`+div('actions',`<a class="solid" id="compose">Open email app ${ico('north')}</a>`+action('copy','Copy message','line',''))+note('Review and send the draft in your email app. You can also copy it and email '+recipient+'.')+'<div role="status" id="copied"></div>','side');
 const msg=$('#msg');
 const fields=ai?['Project idea','Who it is for','Timing']:sport?(subject==='Sponsorship'?['Brand','Partnership goals','Timing']:['Business and current website','Main goal','Budget range','Ideal launch date']):hotel?['Preferred arrival','Departure','Guests'+(subject.includes('entire Villa Pomona')?' (up to 8)':key==='maxis'?' (up to 2)':''),'Questions or requests']:visit?['Preferred day','Time']:['Further questions'];
 msg.value=base+'\n\n'+ask+'\n\n'+fields.map(f=>f+' — ').join('\n');
 function sync(){$('#compose').href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg.value);$('#copied').textContent=''}
 sync();msg.oninput=sync;
}
async function copyMsg(){
 let ok=false;
 try{await navigator.clipboard.writeText($('#msg').value);ok=true}catch{if($('#msg')){$('#msg').select();try{ok=document.execCommand('copy')}catch{}}}
 if($('#copied'))$('#copied').textContent=ok?'Copied to clipboard.':'The draft is selected. Use Copy on your device.'
}
const pager=(i,n,caption='')=>div('pager',action('prev','','circle','left','aria-label="Previous"')+`<span aria-live="polite">${num(i+1)} &nbsp;/&nbsp; ${num(n)}${caption?' &nbsp; '+caption:''}</span>`+action('next','','circle','arrow','aria-label="Next"'));
let step=null;
function viewer(id,i=0){
 const items=collections[id],n=items.length;
 const update=d=>{i=(i+d+n)%n;const [src,t]=items[i];
 panel.innerHTML=`<h2 class="sr" id="modalHeading">${t}</h2>`+img(src,t,'fullImg')+pager(i,n,t)};
 show('','lightbox');step=update;update(0)
}
function bottom(){
 const extra=[["sl/", "Slovenščina"], ["de/", "Deutsch"], ["#availability", "Calendars"], ["#prices", "Rates"], ["rooms-in-bled.html", "Rooms"], ["whole-villa-bled.html", "The whole villa"], ["terms.html", "Terms"], ["privacy.html", "Privacy"]];
 return div('wrap footer',div('footerTop',local('top',siteName,'sig')+local('top','Back to top '+ico('up'),'line'))+div('sitemap',`<nav>${menus()}</nav>`+el('nav','',extra.map(([a,t])=>`<a href="${a}">${t}</a>`).join('')))+div('fine',`<span>© 2026 ${siteName}</span><a href="/design26/credits.html">Font licences</a>`))
}
const pomRooms=[
 ['101','Deluxe Double','pomona1','Garden view','Our smallest double overlooks the garden. A coffee machine, minibar and kettle are close at hand for a slow morning.','Room C'],
 ['102','King Suite','pomona2','Private balcony','Pull up a chair on your own balcony overlooking the pool and garden. This bright double has a minibar, coffee machine and kettle.','Room A'],
 ['103','Queen Suite','pomona3','Private terrace','The largest bedroom in the villa opens onto a terrace with views of the garden and mountains.','Room B'],
 ['pool-house','Pool House','pomona-pool-house','Poolside studio','A separate studio with a living area, a private terrace facing the pool and a bathroom with both a bath and a walk-in shower.','Room D']
];
let stays=[];
function openBook(selection=-1){
 if(modal.open)modal.close();
 const room=stays[selection];
 const shortcut=room&&$('.booking-rooms [data-book-room="'+room.slug+'"]');
 // Let the existing room switcher protect dates already entered in Bentral.
 if(shortcut){shortcut.click();return}
 const heading=$('#bookingHeading');
 if(location.hash!=='#bookingHeading')location.hash='bookingHeading';
 else heading.scrollIntoView({block:'start'});
 heading.focus({preventScroll:true});
}
function roomDetail(i){
 const s=stays[i],a=key==='adora';
 const views=a?roomPhotos[i]:pomonaPhotos(i,s),photos=views.map(v=>v[0]);
 let at=0;
 show(div('roomView',div('roomPhoto','<div id="roomPic"></div><div id="roomPager"></div>')+div('roomText',kicker((a?'Villa Adora  /  '+num(i+1)+' · ':'')+s.spec)+modalTitle(s.name)+copy(s.desc)+list(a?[['Space',s.area],['Sleeps','Up to '+s.guests+' guests'],['Included','Wi-Fi, air conditioning, parking']]:[['Access','Pool in season and sauna'],['Included','Wi-Fi, coffee machine, minibar'],['In the villa','Library and shared balcony']])+div('actions',action('reserve','Check dates','solid','arrow','data-at="'+i+'"')+inquire(s.name,'Ask about this room'))+note(a?'Upper floors are accessible by stairs only.':'Select '+s.ref+' in the booking form.'))),'wide');
 step=d=>{at=(at+d+photos.length)%photos.length;$('#roomPic').innerHTML=img(photos[at],views[at][1],'fade');$('#roomPager').innerHTML=pager(at,photos.length,views[at][1])};step(0)
}
const roomCard=(s,i)=>`<article class="roomCard" data-room="${i}"><button data-act="room" data-at="${i}"><span class="frame">${img(s.image,s.name)}<span class="roomId">${s.ref?s.slug==='pool-house'?'Studio':s.slug:num(i+1)}</span></span><span class="roomHead">${s.name}${ico('arrow')}</span><span class="caption">${s.spec}${s.area?' &nbsp; / &nbsp; '+s.area+' &nbsp; / &nbsp; '+s.guests+' guests':''}</span></button></article>`;
const bookingBand=(title,desc)=>section('dates','wrap reservation',intro('Book direct',title,desc)+div('bookActions',action('reserve','Check availability','solid')+link('tel:+38651603858','Call +386 51 603 858','line')+inquire('a stay at '+siteName,'Ask a question')));
const retreat=[
 ['pomona6','The pool','From May to September, weather permitting, the garden pool is open to guests. It’s unheated, with loungers and umbrellas along the water.'],
 ['pomona7','Sauna','Warm up after a walk in the Julian Alps. Access to the sauna is included with your stay.'],
 ['pomona8','Library','Browse the shelves or settle into a chair on a rainy afternoon. The lounge is shared by guests in the villa.'],
 ['pomona9','Balcony','Take your morning coffee out to the shared balcony and look down across the garden.']
];
function garden(i){const [f,n,t]=retreat[i];$('#retreat').innerHTML=img(f,n,'fade');$('#gardenText').innerHTML=div('fade',el('h3','',n)+copy(t))}
pages.pomona=()=>{
 stays=pomRooms.map(([slug,name,image,spec,desc,ref])=>({name:(slug==='pool-house'?'':slug+' · ')+name,image,slug,spec,desc,ref}));
 const pool=stays[3];
 return section('bedrooms','wrap',intro('The main house','Three rooms <i>in the villa.</i>','Choose a view of the garden, a private balcony or a terrace facing the mountains. All three rooms include access to the pool in season and the sauna.')+div('roomGrid trio',stays.slice(0,3).map(roomCard).join('')))+
 section('pool-house','pair wrap poolhouse',img(pool.image,'Pool House studio','arch')+div('text',intro('Pool House  /  Separate studio','A few steps <i>to the pool.</i>',pool.desc)+div('actions',action('reserve','Check Pool House dates','solid','arrow','data-at="3"')+action('room','View details','line','plus','data-at="3"'))))+
 section('entire-villa','pair edge reverse',div('text',intro('A private stay  /  Up to eight','Bring everyone <i>together.</i>','Take all three bedrooms and the Pool House. Cook together in the villa kitchen, gather in the lounge and have the pool and garden to yourselves.')+list([['Bedrooms','3 + Pool House'],['Private use','Kitchen, pool and sauna'],['Parking','Up to 5 cars']])+div('actions',inquire('the entire Villa Pomona','Enquire for the villa','solid')+ext(live+'whole-villa-bled.html','Villa information')))+div('edgePic',img('pomona15','Dining room at Villa Pomona')))+
 section('garden','wrap pair garden',div('text',intro('Life at Pomona','An afternoon <i>in the garden.</i>')+tabs('amenity',retreat.map(r=>r[1]))+'<div id="gardenText" aria-live="polite"></div>')+'<div id="retreat"></div>')+
 section('gallery','wrap galleryStrip',intro('Photographs','Around <i>Pomona.</i>')+strip('villa',[['pomona14','From the balcony'],['pomona16','Poolside'],['pomona10','The garden'],['pomona9','The shared balcony'],['pomona18','Room 102 at dusk'],['pomona-20','On the terrace'],['pomona19','Coffee'],['pomona-26','Through the villa'],['pomona11','Villa kitchen'],['pomona-whole','The pool'],['pomona-house','The villa'],...retreat.map(([s,t])=>[s,t])],6))+
 section('visit','wrap localGuide',intro('On foot','A quiet street <i>in Bled.</i>','Leave the car at the villa and follow the streets towards the lake.')+div('',list([['Lake Bled','3 min'],['Town centre','5 min'],['Bled Castle','10 min']])+findUs()))+
 bookingBand('Stay <i>at Pomona.</i>','Choose a room or the Pool House for live availability. For the entire property, contact us with your dates and group size.')+
 faq([['What are the arrival times?','Check in from 15:00 and check out by 10:00. Ask us about arriving early or staying later.'],['Is the swimming pool heated?','The pool is unheated. The swimming season usually runs from May to September, depending on the weather.'],['Can we use the kitchen?','The kitchen is reserved for guests renting the entire villa. Individual rooms have a coffee machine, kettle and minibar.'],['Is parking included?','Yes. The villa has free on-site parking for up to five cars in total.'],['Can you arrange an airport transfer?','We can arrange transfers from Ljubljana or Klagenfurt airport. Ask us for a price before you travel.']])+
 contact('Come <i>and stay.</i>','a stay at Villa Pomona')
};

function wireHero(){
 const bar=$('.mast'),logo=$('.mast .brand'),brand=logo.innerHTML;
 bar.innerHTML=local('top',brand,'brand')+el('nav','',menus())+menuToggle;
 const primary=key==='isak'?'contact':key==='gallery'?'collection':'book';
 const dock=$('#dock');
 dock.innerHTML=local('top',siteName,'dockName')+el('nav','',menus())+local(primary,purposes[key],'jump')+menuToggle+'<div class="scrollTrack"></div>';
 const scrolled=()=>{
  const past=stage.getBoundingClientRect().bottom<60;dock.classList.toggle('on',past);dock.inert=!past;
  dock.style.setProperty('--reading',Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight))));
 };window.addEventListener('scroll',scrolled,{passive:true});window.addEventListener('resize',scrolled);scrolled();
 if(key==='maxis')$('.tour .visual').insertAdjacentHTML('afterend',action('heroZoom','','heroZoom','zoom','aria-label="Open full-size photo"'));
 if(key==='gallery')$('.wall .actions').insertAdjacentHTML('afterbegin',action('featured','View work','solid'));
}
function heroLink(url,t,c){
 const part=url.slice(live.length),id=part.replace(/^#/,'');
 if(part.endsWith('.html'))return action('heroDetail',t,c,'');
 if(id==='book')return stage.dataset.slide==='1'?action('heroBook',t,c,''):local('bookingHeading',t,c);
 return local(id==='gallery/'?'collection':id==='contact/'?'visit':id,t,c)
}
function tucked(){return key==='adora'||key==='pomona'||key==='isak'}
function setPreference(value){
 explicitMode=value==='auto'?null:value;
 document.documentElement.dataset.mode=preferredTheme();
 try{if(explicitMode)localStorage.setItem(preference,value);else localStorage.removeItem(preference)}catch{}
 syncMode()
}
function updateOptions(){
 all('[data-act=setTheme]').forEach(b=>b.setAttribute('aria-pressed',String((explicitMode||'auto')===b.dataset.value)));
 const auto=$('#systemTheme');
 if(auto)auto.textContent=explicitMode?'':('Following device · '+(deviceDark.matches?'Dark':'Light'))
}
function appearanceMenu(){
 paths.system='M3 4h18v13H3zM8 21h8M12 17v4';
 const choices=[['auto','System','system'],['light','Light','sun'],['dark','Dark','moon']].map(([value,label,icon])=>action('setTheme',ico(icon)+label,'prefOption','','data-value="'+value+'"')).join('');
 const panel=`<div class="schemeBox"><div class="prefLabel"><span>Appearance</span><small id="systemTheme"></small></div><div class="schemeChoices" role="group" aria-label="Appearance">${choices}</div></div>`;
 const navigation=`<nav class="menuList">${menus()}</nav>`+div('drawerEnd',"<a href=\"/sl/\" hreflang=\"sl\" class=\"line\">Sloven\u0161\u010dina</a> <a href=\"/de/\" hreflang=\"de\" class=\"line\">Deutsch</a>");
 const villa=key==='adora'||key==='pomona';
 show(modalTitle(siteName)+(villa?navigation+panel:panel+navigation),villa?'side discreet villaMenu':'side discreet');
 updateOptions()
}

// Coordinates are measured in each of the two published, uncropped photographs.
// Each animation frame touches only the water surface. The original image stays behind it.
function surfaceLayer(im,canvas,overhead,displayWidth){
 const iw=im.naturalWidth,ih=im.naturalHeight,ratio=Math.min(1,Math.min(920,Math.max(500,displayWidth*1.35))/iw);
 const bounds=overhead?[0,326,810,470]:[208,681,1200,420];
 const [left,top,w,h]=bounds,W=Math.round(w*ratio),H=Math.round(h*ratio);
 canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d',{alpha:true,willReadFrequently:true});
 if(!ctx)return null;
 Object.assign(canvas.style,{left:100*left/iw+'%',top:100*top/ih+'%',width:100*w/iw+'%',height:100*h/ih+'%'});
 ctx.drawImage(im,left,top,w,h,0,0,W,H);
 let image;
 try{image=ctx.getImageData(0,0,W,H).data}catch{ctx.clearRect(0,0,W,H);return null}
 const frame=ctx.createImageData(W,H),pix=frame.data;
 const lut=new Float32Array(4096);
 for(let i=0;i<4096;i++)lut[i]=Math.sin(i*Math.PI/2048);
 const idx=[],phases=[],depth=[],pi=4096/(Math.PI*2);
 const sat=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>x*x*(3-2*x);
 for(let j=2;j<H-2;j++){
  const y=top+(j+.5)*h/H;
  for(let i=2;i<W-2;i++){
   const x=left+(i+.5)*w/W,off=j*W+i,k=off*4;
   const green=image[k+1]-image[k],blue=image[k+2]-image[k];
   // Keep the foreground leaves, coping, steps and furniture motionless.
   let edge,attenuation,u,v;
   if(overhead){
    edge=Math.min(y-340-.31*(x-226),y-346+.26*(x-226),463+.45*x-y,800-x);
    if(x>620&&y>475&&y<624)edge=Math.min(edge,Math.hypot((x-696)*1.1,(y-551)*.86)-68);
    if(y>630||x>548)edge=Math.min(edge,Math.max(561-x,644-y-(x-562)*.49));
    u=.88*x+.36*y;v=1.36*y-.46*x;attenuation=.85
   }else{
    const D=y-698;
    edge=Math.min(D,1041+.032*(x-270)-y,(x-741+1.49*D)*.55,(889+1.3*D-x)*.55);
    const scale=1+Math.max(0,D)*.016;
    u=(x-820)*3.2/scale;v=6.7*D/scale;attenuation=.28+.94*sat(D/340)
   }
   if(edge<=0||green<19||blue<12)continue;
   const opacity=smooth(sat(edge/17))*smooth(sat((Math.min(green,blue)-13)/48));
   if(opacity<.02)continue;
   idx.push(off);depth.push(attenuation*opacity);pix[k+3]=Math.round(244*opacity);
   phases.push(pi*(.015*u+.085*v+1.5*Math.sin(.019*u-.012*v)),
    pi*(-.044*u+.062*v+1.6*Math.sin(.022*v+.01*u)),
    pi*(.076*u+.125*v+.8*Math.cos(.03*u+.02*v)),
    pi*(-.024*u+.181*v+1.9*Math.sin(.026*u)),
    pi*(.019*u+.25*v+.45*Math.sin(.066*u-.033*v)),
    pi*(.035*u-.033*v+1.3*Math.sin(.02*v)))
  }
 }
 const points=new Uint32Array(idx),fields=new Int32Array(phases),strength=new Float32Array(depth);
 canvas.dataset.samples=points.length;
 return t=>{
  const a=(pi*t*1.64)|0,b=(pi*t*1.27)|0,c=(pi*t*2.15)|0,d=(pi*t*2.45)|0,e=(pi*t*2.86)|0,f=(pi*t*.9)|0;
  for(let j=0,n=0;j<points.length;j++,n+=6){
   const q=points[j],k=4*q,amp=strength[j];
   const p1=lut[(fields[n]-a)&4095],p2=lut[(fields[n+1]-b)&4095],p3=lut[(fields[n+2]+c)&4095],p4=lut[(fields[n+3]-d)&4095],p5=lut[(fields[n+4]+e)&4095],p6=lut[(fields[n+5]+f)&4095];
   const dx=(p1*2.9-p2*3.4+p3*1.55+p6*1.7)*amp*ratio,dy=(p1*2.2+p2*1.8+p3*1.2+p4*1.1+p5)*amp*ratio;
   const ix=Math.floor(dx),iy=Math.floor(dy),fx=dx-ix,fy=dy-iy;
   let src=4*(q+ix+iy*W);
   if(src<0||src+4*W+7>=image.length||image[src+2]-image[src]<12)src=k;
   const crest=(p1*.54+p2*.34+p3*.26+p4*.22+p5*.18+p6*.22);
   const glint=Math.max(0,crest-.63),sun=glint*glint*88;
   const light=amp*(crest*13+sun+2.6*(p4+p5));
   const u=src+W*4;
   for(let z=0;z<3;z++){
    const l=image[src+z]+fx*(image[src+4+z]-image[src+z]);
    const r=image[u+z]+fx*(image[u+4+z]-image[u+z]);
    pix[k+z]=l+(r-l)*fy+light*(z===0?1.18:.91)
   }
  }
  ctx.putImageData(frame,0,0)
 }
}
function poolMotion(){
 const scene=$('.pomona .scene'),visual=scene.querySelector('.visual'),lens=document.createElement('div'),canvas=document.createElement('canvas'),inspect=scene.querySelector('.inspect');
 lens.className='lens';scene.prepend(lens);lens.append(visual,canvas);canvas.className='ripples';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
 const bar=document.createElement('div'),motion=document.createElement('button');
 paths.pause='M8 5v14M16 5v14';paths.play='M7 4l13 8L7 20Z';bar.className='photoTools';
 motion.type='button';motion.id='motion';bar.append(motion,inspect);scene.append(bar);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduce.matches,onscreen=false,raf=0,render=null,lastFrame=0,time=0,active='',epoch=0,ready=0,focus=0,goal=0;
 const running=()=>enabled&&onscreen&&!document.hidden&&!modal.open;
 function draw(now){
  raf=0;if(!running())return;
  focus+=.17*(goal-focus);
  if(Math.abs(goal-focus)<.0003)focus=goal;
  lens.style.transform='scale('+(1+.125*focus).toFixed(5)+')';
  if(render&&now>=ready&&now-lastFrame>=40){
   time+=Math.min(.07,(now-lastFrame)*.001);lastFrame=now;
   render(time);canvas.hidden=false;canvas.style.opacity=Math.min(1,(now-ready)/380)
  }
  if(render||focus!==goal)raf=requestAnimationFrame(draw)
 }
 function update(){
  if(!running()){if(raf)cancelAnimationFrame(raf);raf=0;return}
  if(!raf)raf=requestAnimationFrame(draw)
 }
 function measure(){
  const m=scene.getBoundingClientRect();
  const p=Math.min(1,Math.max(0,scrollY/(m.top+scrollY+m.height*.72)));
  goal=p*(2-p);update()
 }
 function toggle(){
  motion.innerHTML=ico(enabled?'pause':'play');
  motion.title=enabled?'Pause photo motion':'Play photo motion';motion.setAttribute('aria-label',motion.title);
  if(!enabled){
   if(reduce.matches){canvas.hidden=true;focus=0;lens.style.transform='none'}
  }
  measure()
 }
 async function refresh(){
  const id=++epoch;
  render=null;canvas.hidden=true;
  const no=Number(stage.dataset.slide);
  const target=visual.querySelector('img:last-of-type');
  if(!target||target.src!==new URL(urlFor(visual.dataset.last),location.href).href||no===1){update();return}
  try{await target.decode()}catch{return}
  if(id!==epoch||!target.isConnected)return;
  active=visual.dataset.last;
  render=surfaceLayer(target,canvas,no===2,scene.clientWidth);
  ready=performance.now()+(target.classList.contains('incoming')?550:0);lastFrame=0;update()
 }
 function slideSwitch(){render=null;canvas.hidden=true;epoch++;update()}
 new MutationObserver(records=>{if(records.some(r=>r.oldValue!==stage.dataset.slide))slideSwitch()}).observe(stage,{attributes:true,attributeOldValue:true,attributeFilter:['data-slide']});
 new MutationObserver(records=>{if(records.some(r=>r.addedNodes.length))refresh()}).observe(visual,{childList:true});
 new MutationObserver(update).observe(modal,{attributes:true,attributeFilter:['open']});
 new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;measure()}).observe(scene);
 document.addEventListener('visibilitychange',update);
 window.addEventListener('scroll',measure,{passive:true});
 window.addEventListener('resize',measure,{passive:true});
 reduce.addEventListener?.('change',()=>{enabled=!reduce.matches;toggle()});
 motion.onclick=()=>{enabled=!enabled;toggle()};
 toggle();refresh()
}

// The mask uses coordinates of the original 1536 × 1024 rowing photograph.
// The photograph and transparent reflection layer share the same cover crop.
function bootstrap(){
 build(key);const sections=pages[key]();if(!$('#content').children.length)$('#content').innerHTML=sections;if(!$('footer').children.length)$('footer').innerHTML=bottom();$('#close').innerHTML=ico('close');
 wireHero();refine();
 garden(0);poolMotion();
 const motion=window.matchMedia('(prefers-reduced-motion:no-preference)');
 if(motion.matches&&'IntersectionObserver' in window){
  let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'});
  all('#content .intro,.roomCard,.strip .shot,.storyPictures,.edgePic,.projectBio,.partner .partGrid section,.raceZone .race,.stayInfo>img,.arch,.bio>img').forEach(n=>{n.classList.add('reveal');io.observe(n)})
 }
 if(location.hash){let dest=document.getElementById(location.hash.slice(1));if(dest)requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}))}
}
const filterFns={amenity:garden};
const act={menu:openMenu,draft:b=>draft(b.dataset.subject),copy:copyMsg,photos:(b,i)=>viewer(b.dataset.set,i),next:()=>step?.(1),prev:()=>step?.(-1),setTheme:b=>setPreference(b.dataset.value),appearance:()=>{appearanceMenu();$('.schemeChoices [aria-pressed=true]').focus()},heroBook:()=>openBook(stage.dataset.slide==='1'?3:-1),reserve:(b,i)=>openBook(b.dataset.at===undefined?-1:i),room:(b,i)=>roomDetail(i),openPhoto:()=>viewer('pomHero',+stage.dataset.slide),};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.id==='close'){modal.close();return}
 if(b.hasAttribute('data-filter')){
  b.parentElement.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',n===b));filterFns[b.dataset.filter](+b.dataset.i);
 }
 if(Object.hasOwn(act,b.dataset.act))act[b.dataset.act](b,Number(b.dataset.at||0));
 if(b.matches('a')&&b.id!=='compose'&&modal.open)modal.close()
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{step=null;panel.replaceChildren()});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.matches('input,textarea,select'))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(modal.open){if(modal.matches('.lightbox,.wide')&&step){e.preventDefault();step(d)}return}
 if(stage.contains(e.target)&&e.target.closest('.thumbs,.tabs,.arrows')){
  const btn=$('#stage [data-dir="'+d+'"]');if(btn)btn.click();else{let buttons=all('#stage [data-idx]');let target=buttons[(+stage.dataset.slide+d+buttons.length)%buttons.length];target?.click();target?.focus()}
 }
});
let firstTouch=null;
modal.addEventListener('touchstart',e=>firstTouch=e.touches.length===1&&e.target.closest('.roomPhoto,.fullImg')?e.touches[0]:null,{passive:true});
modal.addEventListener('touchend',e=>{if(!firstTouch)return;const dx=e.changedTouches[0].clientX-firstTouch.clientX,dy=e.changedTouches[0].clientY-firstTouch.clientY;firstTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step?.(dx<0?1:-1)},{passive:true});
bootstrap();syncMode();

})();

(function(){
function initRoomBooking() {
    var section = document.getElementById('book');
    var frame = document.querySelector('#bentralBooking iframe');
    var fallback = document.querySelector('.booking-open');
    var heading = document.getElementById('bookingHeading');
    if (!section || !frame || !fallback || !heading) return;
    var links = new Map();
    section.querySelectorAll('.booking-rooms a').forEach(function(link) {
        links.set(link.dataset.bookRoom, link.href);
    });

    // Each unit generates a different resize identifier. Accept height only
    // from the active provider window, including after a room change.
    window.addEventListener('message', function(event) {
        if (event.origin !== 'https://www.bentral.com' || event.source !== frame.contentWindow ||
            typeof event.data !== 'string') return;
        var match = /^[a-f0-9]{32}_(\d{1,5})$/.exec(event.data);
        if (match && +match[1] > 0 && +match[1] < 12000) {
            frame.style.height = (+match[1] + 30) + 'px';
        }
    });
    // The provider owns the form state. A shortcut reloads it, including
    // when the guest changed the room using the provider's own selector.
    var interacted = false;
    function rememberFocus() {
        if (document.activeElement === frame) interacted = true;
    }
    window.addEventListener('blur', function() {
        rememberFocus();
        window.setTimeout(rememberFocus, 0);
    });
    function openRoom(key) {
        var url = links.get(key);
        if (!url) return false;
        if (!interacted && frame.src === url) return true;
        if (interacted) {
            var messages = {
                en: 'This shortcut clears the booking form. To keep your dates, select a room inside the form. Start over?',
                sl: 'Ta povezava izbriše vnesene podatke. Če želite obdržati datume, izberite sobo v obrazcu. Želite začeti znova?',
                de: 'Dieser Link setzt das Buchungsformular zurück. Wählen Sie das Zimmer im Formular aus, um Ihre Reisedaten zu behalten. Neu beginnen?'
            };
            if (!window.confirm(messages[document.documentElement.lang] || messages.en)) return false;
        }
        interacted = false;
        var next = frame.cloneNode(false);
        next.src = url;
        next.loading = 'eager';
        frame.replaceWith(next);
        frame = next;
        fallback.href = url;
        return true;
    }
    openRoom(new URLSearchParams(location.search).get('room'));
    document.querySelectorAll('a[data-book-room]').forEach(function(link) {
        link.addEventListener('click', function(event) {
            if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            if (!links.has(link.dataset.bookRoom)) return;
            event.preventDefault();
            if (!openRoom(link.dataset.bookRoom)) return;
            heading.focus({preventScroll:true});
            heading.scrollIntoView({block:'start'});
        });
    });
    var floating = document.querySelector('.mobile-booking-cta');
    if (floating && 'IntersectionObserver' in window) {
        new IntersectionObserver(function(entries) {
            floating.classList.toggle('form-visible', entries[0].isIntersecting);
        }, {rootMargin:'-80px 0px -74px'}).observe(section);
    }
}

function initBookingFrameTitles() {
    document.querySelectorAll('.bentral-widget').forEach(function(widget) {
        function labelFrames() {
            var card = widget.closest('.availability-card');
            var heading = card && card.querySelector('h3');
            var title = heading ? 'Availability for ' + heading.textContent.trim()
                : widget.id === 'bentralBooking' ? 'Villa Pomona booking form'
                : 'Villa Pomona prices and services';
            widget.querySelectorAll('iframe:not([title])').forEach(function(frame) {
                frame.title = title;
            });
        }
        labelFrames();
        new MutationObserver(labelFrames).observe(widget, {childList: true, subtree: true});
    });
}

// Keep the room calendars compact while retaining native keyboard disclosures.
document.querySelectorAll('details.availability-card').forEach(function(card) {
    card.addEventListener('toggle', function() {
        if (!card.open) return;
        document.querySelectorAll('details.availability-card').forEach(function(other) {
            if (other !== card) other.open = false;
        });
    });
});

initRoomBooking();initBookingFrameTitles();})();

document.querySelectorAll('.reservationLive iframe,.calendarLive iframe').forEach(el=>{if(!el.title)el.title=el.closest('.reservationLive')?'Book your stay':'Dates and prices'});

(()=>{const links={"location": "visit", "hero": "top", "amenities": "garden"};function follow(){const id=location.hash.slice(1);if(Object.hasOwn(links,id))document.getElementById(links[id])?.scrollIntoView()}follow();addEventListener('hashchange',follow)})();
