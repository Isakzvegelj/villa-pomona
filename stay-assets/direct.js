(()=>{"use strict";const CONFIG={"site": "pomona", "offline": false, "photos": {"adora": "/stay-assets/adora.webp", "pomona": "/stay-assets/pomona.webp", "maxis": "/stay-assets/maxis.webp", "breakfast": "/stay-assets/breakfast.webp"}, "delivery": false, "measurement": false, "endpoint": ""};const STYLE=":host,.bled{display:block;color:#193e37;background:#faf9f5;--ink:#163e36;--muted:#4b655f;--line:#d7dfd9;--gold:#886733;font:400 16px/1.5 \"DM Sans\",Arial,sans-serif;letter-spacing:normal;text-align:left;color-scheme:light}\n*,*:before,*:after{box-sizing:border-box}\nh1,h2,h3,p{margin:0}button,input,textarea,select{font:inherit;color:inherit;min-width:0}button,a,select{cursor:pointer}button{border:none;background:none;padding:0}a{color:inherit}button,a{touch-action:manipulation}button:focus-visible,a:focus-visible,select:focus,input:focus,textarea:focus{outline:3px solid #c29759;outline-offset:2px}\n.wrap{max-width:1130px;margin:auto;padding:20px 34px 40px}.top,.brand,.links,.bar,.card,.primary,.secondary,.nav,.under{display:flex;align-items:center;gap:12px}.top,.bar,.under{justify-content:space-between}.brand{font:600 30px \"Cormorant Garamond\",Georgia,serif;letter-spacing:-.7px}.brand svg{width:44px}.bar{margin:18px auto 23px;border-block:1px solid var(--line);font-size:14px}.nav{gap:26px}.bar button{font-weight:550;padding:15px 0 14px;border-bottom:3px solid transparent;color:var(--muted)}.bar button[aria-current=true],.bar button:hover{border-color:var(--gold);color:var(--ink)}.badge,.over{text-transform:uppercase;letter-spacing:1.75px;font-size:11px;font-weight:700;color:var(--gold)}.badge{background:#f2edde;border-radius:4px;padding:7px 10px;font-size:10px}\n.lang{border:none;background:transparent;font-size:14px;font-weight:600;min-height:44px}.hero{background:#fff;display:grid;grid-template-columns:46% 54%;border-radius:19px;overflow:hidden;border:1px solid #dfdfd7;box-shadow:0 12px 30px #213b2d07}.art{position:relative;background:#26463b;min-height:380px;color:white}.art img,.art:after{position:absolute;width:100%;height:100%;inset:0;object-fit:cover}.art:after{content:'';background:linear-gradient(180deg,#061c1800 30%,#061c1833 54%,#061c18d9 100%)}.art div{position:absolute;bottom:32px;left:8%;right:5%;z-index:1}.art .over{color:white;display:flex;align-items:center;gap:7px}.art h2,.head,h1,h3{font:550 clamp(38px,4vw,51px)/1.07 \"Cormorant Garamond\",Georgia,serif;letter-spacing:-1.3px}.art h2{margin:8px 0 4px;line-height:1}.art p{font-size:15px}\n.panel{padding:34px clamp(24px,3vw,44px);align-self:center;min-width:0}.head{font-size:clamp(34px,3.55vw,45px);margin:7px 0 21px}.grid,.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.wide{grid-column:1/-1}.room{grid-column:1}.widepair{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:14px}.grid label{font-size:14px;font-weight:600;display:block;min-width:0}\ninput,textarea,select:not(.lang){display:block;font-weight:400;border:1px solid #cdd7d1;border-radius:8px;margin-top:6px;padding:11px 12px;font-size:16px;width:100%;background:#fff;height:49px;max-width:100%}input[type=date]{-webkit-appearance:none;appearance:none}input::-webkit-date-and-time-value{text-align:left}textarea{height:78px;resize:vertical}.primary,.secondary{width:100%;border-radius:8px;min-height:51px;justify-content:center;line-height:1.2;font-size:16px;font-weight:600;padding:12px 14px;margin:17px 0 0;background:var(--ink);color:#fff}.primary:hover{background:#29574c}.primary:disabled{opacity:.6;cursor:progress}.secondary{color:var(--ink);background:#eff3ef;margin:9px 0 0}.secondary:hover{background:#e2ece4}.under,.note,.status,.summary{font-size:13px;color:var(--muted);margin:12px 0 0}.summary{font-size:15px;white-space:pre-line;padding:14px;background:#f2f5ef;border-radius:9px;margin:12px 0 18px;overflow-wrap:anywhere}.status:empty,.summary:empty{display:none}.status{color:#754814}.return{text-decoration:underline;text-underline-offset:3px;font-size:14px;margin-top:14px}.trap{position:absolute;left:-10000px}\nh3{font-size:31px;letter-spacing:-.5px}.more{margin-top:29px}.cards{margin-top:14px}.card{width:100%;gap:16px;text-decoration:none;text-align:left;background:white;padding:10px;border:1px solid var(--line);border-radius:13px}.card:hover{border-color:#788b7e}.card b{font-weight:600}.card small{display:block;color:var(--muted);font-size:13px}.card img{width:90px;height:66px;object-fit:cover;border-radius:7px}.card svg{margin-left:auto;margin-right:10px;flex-shrink:0}.terms{max-width:710px;margin:32px auto;color:var(--muted)}.links a{padding:9px 4px;font-size:14px}.ratebox{padding:38px;max-width:740px;background:white;margin:20px auto;border:1px solid var(--line);border-radius:16px}.amount{font-size:31px;font-weight:600}.close{position:sticky;z-index:4;float:right;right:9px;top:8px;background:#fff;box-shadow:0 1px 5px #0002;border-radius:50%;width:40px;height:40px;font-size:23px;margin-left:-40px}.popup{padding-top:25px}.popup .top{padding-right:52px;margin-bottom:12px}.popup .brand{font-size:21px}.popup .lang{min-width:58px}\n@media(max-width:800px){.wrap{padding:12px 16px 27px}.hero{grid-template-columns:1fr}.art{min-height:230px}.art div{bottom:19px;left:6%}.nav{gap:15px}.panel{padding:24px}.bar{flex-wrap:wrap;gap:5px;margin:10px 0 17px}.card{gap:11px}.card img{width:68px;height:60px}.card svg{margin-right:3px}.cards{gap:10px}.brand{font-size:26px}.ratebox{padding:22px}}\n@media(max-width:650px){.top,.brand,.links{gap:7px}.badge{font-size:9px;letter-spacing:1px;padding:5px 7px}.bar{display:grid;grid-template-columns:1fr auto;font-size:13px}.nav{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}.bar button{padding:9px 0 6px;min-height:40px}.nav button{text-align:left}.brand svg{width:34px}.cards{grid-template-columns:1fr}.panel{padding:21px 18px 23px}.grid,.widepair{gap:12px 9px}.art{min-height:188px}.art h2{font-size:36px}.head{margin:5px 0 14px}.hero{border-radius:14px}.grid label{font-size:13px}input,select:not(.lang),textarea{padding:9px 7px;height:46px}.art .over,.over{font-size:10px}.primary,.secondary{font-size:15px;min-height:48px}.wrap{padding-inline:12px}.note,.under{font-size:12px}.more{margin-top:22px}.art p{font-size:14px}.under{flex-wrap:wrap;gap:4px}.links{flex-wrap:wrap}.popup .brand{font-size:19px}.popup .brand svg{display:none}}\n@media(max-width:365px){.grid label,.bar{font-size:12px}.badge{display:none}.widepair,.grid{grid-template-columns:1fr}.panel{padding:16px}.brand{font-size:23px}.bar{grid-template-columns:1fr}.nav{gap:0 6px}.nav button{text-align:center}.bar>button{padding:5px}.wrap{padding-inline:8px}}\n.art img.adora{object-position:91% center}\n[hidden]{display:none!important}\n:host{isolation:isolate}\n@media(min-width:801px){.art img.adora{object-position:92% center}}\n@media(max-width:520px){.card b{font-size:15px}.card small{line-height:1.35}.card{padding:9px}.note{line-height:1.5}}\n.ratebox .grid{align-items:end}\n@media(max-width:800px){.art img.breakfast{object-position:center 83%}.art img.adora{object-position:center 68%}}\n";
const labels={
 prepare:'Prepare email|Pripravite e-pošto|E-Mail vorbereiten|Prepara email',
 reviewMail:'Open your email app and press Send. If it does not open, copy the request and email us at the address below. Please wait for confirmation.|Odprite e-poštno aplikacijo in pritisnite Pošlji. Če se ne odpre, kopirajte povpraševanje in ga pošljite na spodnji naslov. Počakajte na potrditev.|Öffnen Sie Ihr E-Mail-Programm und klicken Sie auf Senden. Falls es sich nicht öffnet, kopieren Sie die Anfrage und senden Sie sie an die Adresse unten. Bitte warten Sie auf unsere Bestätigung.|Apri la tua app di posta e premi Invia. Se non si apre, copia la richiesta e inviala all’indirizzo qui sotto. Attendi la conferma.',
 openMail:'Open email app|Odprite e-pošto|E-Mail-App öffnen|Apri app di posta',
 copied:'Request copied|Povpraševanje je kopirano|Anfrage kopiert|Richiesta copiata',
 manual:'Select the text and copy it.|Označite in kopirajte besedilo.|Text auswählen und kopieren.|Seleziona e copia il testo.',
 capacity:'Maxis sleeps up to two guests. For a larger group, try one of the stays below.|V apartmaju Maxis lahko bivata največ dva gosta. Za večjo skupino si oglejte spodnje nastanitve.|Maxis bietet Platz für zwei Personen. Für größere Gruppen finden Sie unten weitere Unterkünfte.|Maxis ospita fino a due persone. Per gruppi più numerosi consulta gli alloggi qui sotto.',
intro:'Direct enquiry|Povpraševanje|Direkte Anfrage|Richiesta diretta',
title:'Plan your stay|Načrtujte oddih|Aufenthalt planen|Organizza il soggiorno',
break:'Breakfast by the lake|Zajtrk ob jezeru|Frühstück am See|Colazione sul lago',
from:'Arrival|Prihod|Anreise|Arrivo',to:'Departure|Odhod|Abreise|Partenza',date:'Breakfast date|Datum zajtrka|Datum|Data della colazione',
party:'Guests|Gostje|Gäste|Ospiti',room:'Accommodation|Nastanitev|Unterkunft|Alloggio',
any:'Any room or suite|Katerakoli soba ali suita|Alle Zimmer und Suiten|Qualsiasi camera o suite',
villa:'Entire villa|Celotna vila|Ganze Villa|Villa intera',
multi:'Multiple rooms|Več sob|Mehrere Zimmer|Più camere',
rate:'Breakfast rate|Cena zajtrka|Frühstückspreis|Tariffa colazione',
visitor:'Day visitor · €35|Zunanji gost · 35 €|Tagesgast · 35 €|Ospite esterno · 35 €',
guest:'Adora guest · €24|Gost Adore · 24 €|Adora-Gast · 24 €|Ospite Adora · 24 €',
incl:'Included in stay|Vključeno v bivanje|Im Aufenthalt enthalten|Inclusa nel soggiorno',
seat:'Seating preference|Želeno mesto|Sitzplatzwunsch|Preferenza di posto',
seats:['Large terrace|Velika terasa|Große Terrasse|Terrazza grande','Island view by the pavilion|Pogled na otok pred paviljonom|Inselblick vor dem Pavillon|Vista isola davanti al padiglione','Inside the pavilion|V paviljonu|Im Pavillon|Nel padiglione','Sundeck above the pavilion|Sončna terasa nad paviljonom|Sonnendeck über dem Pavillon|Terrazza sopra il padiglione','Indoors, depending on weather|V notranjosti glede na vreme|Je nach Wetter im Innenbereich|Al coperto secondo il tempo'],
next:'Ask about availability|Povprašajte o prostih terminih|Verfügbarkeit anfragen|Richiedi disponibilità',
table:'Request a table|Povprašajte za mizo|Tisch anfragen|Richiedi un tavolo',
book:'Check rates on Bentral|Preverite cene na Bentralu|Preise auf Bentral prüfen|Consulta i prezzi su Bentral',
bookHelp:'Select dates and guests again on Bentral.|Na Bentralu znova izberite datume in število gostov.|Bitte Daten und Gäste auf Bentral erneut wählen.|Seleziona di nuovo date e ospiti su Bentral.',
other:'More stays in Bled|Druge nastanitve na Bledu|Weitere Unterkünfte in Bled|Altri alloggi a Bled',
share:'Keep your dates and guest count when switching stays.|Ob izbiri druge nastanitve se datumi in število gostov ohranijo.|Bei einem Wechsel werden nur Reisedaten und Gästezahl übernommen.|Cambiando alloggio si mantengono solo date e numero di ospiti.',
contact:'Your details|Vaši podatki|Ihre Angaben|I tuoi dati',
name:'Name|Ime|Name|Nome',email:'Email|E-pošta|E-Mail|Email',
notes:'Requests (optional)|Želje (neobvezno)|Wünsche (optional)|Richieste (facoltative)',
send:'Send enquiry|Pošljite povpraševanje|Anfrage senden|Invia richiesta',
back:'Back|Nazaj|Zurück|Indietro',
policy:'We’ll use your details to reply. Please wait for confirmation before making plans.|Podatke bomo uporabili za odgovor. Prosimo, počakajte na potrditev rezervacije.|Wir verwenden Ihre Angaben für die Antwort. Bitte warten Sie auf unsere Bestätigung.|Useremo i dati per rispondere. Attendi la nostra conferma prima di fare programmi.',



success:'Enquiry sent. Please wait for confirmation.|Povpraševanje smo prejeli. Počakajte na potrditev.|Anfrage erhalten. Bitte warten Sie auf eine Bestätigung.|Richiesta ricevuta. Attendi la conferma.',
failed:'Delivery unconfirmed. Please email the property.|Dostava ni potrjena. Pišite nam po e-pošti.|Zustellung unbestätigt. Bitte kontaktieren Sie uns per E-Mail.|Invio non confermato. Scrivici via email.',
close:'Close|Zapri|Schließen|Chiudi',
edit:'Edit details|Uredi podatke|Angaben ändern|Modifica i dati',
copy:'Copy request|Kopirajte povpraševanje|Anfrage kopieren|Copia la richiesta',
group:'9 or more|9 ali več|9 oder mehr|9 o più',
cap:'Choose more rooms or another stay for your group.|Za svojo skupino izberite več sob ali drugo nastanitev.|Bitte wählen Sie mehrere Zimmer oder eine andere Unterkunft für Ihre Gruppe.|Scegli più camere o un altro alloggio per il gruppo.',
choose:'In the booking form, look for|V obrazcu poiščite|Im Buchungsformular wählen Sie|Nel modulo cerca',
total:'Party total|Skupaj|Gesamtpreis|Totale',
map:'Lake Bled, Slovenia|Blejsko jezero, Slovenija|Bleder See, Slowenien|Lago di Bled, Slovenia',
ret:'Check room, dates, total and cancellation terms before booking.|Pred rezervacijo preverite sobo, datume, skupno ceno in pogoje odpovedi.|Prüfen Sie Zimmer, Daten, Gesamtpreis und Stornobedingungen vor der Buchung.|Prima di prenotare verifica camera, date, prezzo totale e cancellazione.'
};
const sites={
 adora:{name:'Villa Adora',domain:'www.adorabled.com',mail:'evita.vilebled@gmail.com',tag:'Lakeside rooms & suites|Sobe in suite ob jezeru|Zimmer und Suiten am See|Camere e suite sul lago',rooms:[['any','@any',4],['prestige','Prestige Suite',2],['princess','Suite with Lake View',2],['island','Executive Suite',4],['penthouse','Penthouse',2],['swan','Double Room',2],['luxury','Luxury King Room',2],['superior','Superior Suite',4],['deluxe','Deluxe Suite',2],['multi','@multi',9],['villa','@villa',9]]},
 pomona:{name:'Villa Pomona',domain:'villa-pomona-bled.com',tag:'Villa with a seasonal pool|Vila s sezonskim bazenom|Villa mit saisonalem Pool|Villa con piscina stagionale',rooms:[['any','@any',2],['101','101 · Deluxe Double',2,'room c'],['102','102 · King Suite',2,'room a'],['103','103 · Queen Suite',2,'room b'],['pool-house','Pool House',2,'room d'],['multi','@multi',8],['villa','@villa',8]]},
 maxis:{name:'Maxis Penthouse',domain:'maxisbled.com',tag:'Apartment for two|Apartma za dva|Apartment für zwei|Appartamento per due',rooms:[['penthouse','Maxis Penthouse',2]]},
 breakfast:{name:'Adora Breakfast',domain:'adorabreakfast.com',tag:'Terrace & pavilion|Terasa in paviljon|Terrasse und Pavillon|Terrazza e padiglione'}
};

const langList=['en','sl','de','it'], $=id=>root.querySelector('#'+id);
const pick=s=>s.split('|')[langList.indexOf(lang)]||s.split('|')[0],t=k=>pick(labels[k]);
const nameOf=u=>u[1].startsWith('@')?t(u[1].slice(1)):u[1];
const svg=(d,w=20)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const arrow=svg('M3 12h17m-6-6 6 6-6 6'),external=svg('M5 19 19 5M6 5h13v13',16);
const logo='<svg aria-hidden="true" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M1 22 17 4l8 9L34 2l13 20M11 22 25 8l13 14M1 26q6-3 12 0t12 0 12 0 10 0M9 31q5-2 10 0t10 0 10 0"/></svg>';
const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Ljubljana',dateStyle:'short'}).format(new Date());
function after(day){return new Date(Date.parse(day+'T12:00Z')+86400000).toISOString().slice(0,10)}
function getLang(){const l=document.documentElement.lang.split('-')[0];return langList.includes(l)?l:'en'}
let lang=getLang(),current=CONFIG.site,root,step=0,busy=false,dialog,stamp=0,mode='enquiry',rates={};

const localizedBookingLangs=["it"];
const localizedBookingUnits={"101": "5f5441304d7a514d", "102": "5f5441304d7a494d", "103": "5f5441304d7a4d4d", "pool-house": "5f5441304d7a554d"};
const localizedBookingProperty="pomona";
const localizedBookingPage=CONFIG.site===localizedBookingProperty&&localizedBookingLangs.includes(location.pathname.replace(/\/$/,'').slice(1))?location.pathname.replace(/\/$/,'').slice(1):'';
const localizedOwn=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
const localizedValidRoom=room=>localizedOwn(localizedBookingUnits,room)?room:'any';
function localizedBookingURL(href,room,pageLang){
 const u=new URL(href,location.href);
 if(u.protocol!=='https:'||u.hostname!=='www.bentral.com'||u.pathname!=='/service/embed/booking.html')return null;
 u.searchParams.set('lang',pageLang);
 if(localizedOwn(localizedBookingUnits,room))u.searchParams.set('unit',localizedBookingUnits[room]);else u.searchParams.delete('unit');
 return u;
}
function localizedBookingApply(target,room,remember){
 const chosen=localizedValidRoom(room),pageLang=localizedBookingPage;
 const frame=target.querySelector('iframe[src*="bentral.com/service/embed/booking.html"]');
 const links=[...target.querySelectorAll('a[data-local-book-fallback]')];
 const link=links[0];
 if(!link)return false;
 let direct=localizedBookingURL(link.href,chosen,pageLang);if(!direct)return false;
 for(const a of links){const url=localizedBookingURL(a.href,chosen,pageLang);if(url)a.href=url.href}
 const frameURL=frame&&localizedBookingURL(frame.src,chosen,pageLang);
 if(frameURL){if(frame.src!==frameURL.href)frame.src=frameURL.href;frame.title=pageLang==='de'?'Buchungsformular':pageLang==='it'?'Modulo di prenotazione':'Rezervacijski obrazec'}
 let status=target.querySelector('.adora-selected-room');
 if(!status){status=document.createElement('p');status.className='adora-selected-room';status.setAttribute('role','status');const summary=target.querySelector('summary');if(summary)summary.after(status);else target.prepend(status)}
 const selected=(sites[localizedBookingProperty].rooms||[]).find(x=>x[0]===chosen);
 const hint=chosen==='any'?'':(localizedBookingProperty==='adora'&&typeof displayName==='function'&&selected?displayName(selected):selected?.[1]||'');
 const translatedHint=localizedBookingProperty==='pomona'&&pageLang==='it'&&selected?.[3]?' (camera '+selected[3].slice(-1)+')':'';
 status.hidden=!hint;
 status.textContent=hint?(pageLang==='de'?'Ausgewähltes Zimmer: '+hint+'. Bitte prüfen Sie Zimmer, Reisedaten und Gästezahl. Bei einem Zimmerwechsel müssen Sie die Daten erneut eingeben.':pageLang==='it'?'Camera selezionata: '+hint+translatedHint+'. Verifica camera, date e numero di ospiti. Cambiando camera sarà necessario reinserire le date.':'Izbrana soba: '+hint+'. Preverite datume in število gostov.') : '';
 if(remember){const page=new URL(location.href);if(chosen==='any')page.searchParams.delete('room');else page.searchParams.set('room',chosen);page.hash='book';history.replaceState(history.state,'',page.pathname+page.search+page.hash)}
 return !!frameURL;
}

const preview=CONFIG.offline,enabled=!preview&&CONFIG.delivery===true;
const defaults=()=>({arrival:'',departure:'',guests:'2',room:'',rate:'35',seat:'0',name:'',email:'',notes:'',company:''});
let data=defaults();
const rooms=()=>sites[current].rooms||[],unit=()=>rooms().find(r=>r[0]===data.room)||rooms()[0];
const property=()=>sites[current],breakfast=()=>current==='breakfast';
const eventName=new Set(['enquiry_open','booking_click','alternative_click','enquiry_accepted']);
function signal(event){
 if(!eventName.has(event)||preview||!CONFIG.measurement||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.bledAnalyticsConsent!==true)return;
 document.dispatchEvent(new CustomEvent('bled:metric',{detail:{event,site:current,language:lang}}));
}
function message(title){$('msg').textContent=title}
function switchSite(id,transfer){
 if(busy)return;
 const keep=transfer&&id!=='breakfast'&&!breakfast()?{arrival:data.arrival,departure:data.departure,guests:data.guests}:{};
 if(transfer)signal('alternative_click');
 if(!preview){
  const url=new URL('https://'+sites[id].domain+'/direct/');
  url.hash=new URLSearchParams({...keep,lang}).toString();
  location.assign(url.href);return;
 }
 data={...defaults(),...keep};step=0;current=id;mode='enquiry';render();window.scrollTo(0,0)
}
function readTrip(){
 const fragment=new URLSearchParams(location.hash.slice(1));
 if(langList.includes(fragment.get('lang')))lang=fragment.get('lang');
 for(const k of ['arrival','departure']){
  const d=fragment.get(k);
  if(/^\d{4}-\d\d-\d\d$/.test(d)&&d>=today()&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d))data[k]=d
 }
 if(/^[1-9]$/.test(fragment.get('guests')))data.guests=fragment.get('guests');
 if(fragment.has('guests')||fragment.has('lang'))history.replaceState(null,'',location.pathname+location.search)
}
function choose(n,title,opts){return '<label>'+title+'<select name="'+n+'">'+opts.map(([id,text])=>'<option value="'+esc(id)+'"'+(String(id)===data[n]?' selected':'')+'>'+esc(text)+'</option>').join('')+'</select></label>'}
function field(key,title,attr,cls=''){return '<label class="'+cls+'">'+title+'<input '+attr+' name="'+key+'" value="'+esc(data[key])+'" required></label>'}
function summary(){
 return [property().name,breakfast()?t({35:'visitor',24:'guest',0:'incl'}[data.rate])+' · '+pick(labels.seats[data.seat]):nameOf(unit()),
 data.arrival+(breakfast()?'':' → '+data.departure)+' · '+t('party')+' '+(data.guests==='9'?t('group'):data.guests),
 breakfast()&&data.guests<9?t('total')+' €'+(+data.rate*data.guests):''].filter(Boolean).join('\n')
}
function details(){return [summary(),data.name,data.email,data.notes].filter(Boolean).join('\n')}
function card(id){let s=sites[id];return '<button type="button" class="card" data-change="'+id+'"><img alt="" loading="lazy" src="'+CONFIG.photos[id]+'"><span><b>'+s.name+'</b><small>'+pick(s.tag)+'</small></span>'+arrow+'</button>'}
function header(){
 return '<header class="top"><div class="brand">'+logo+'Lake Bled</div><div class="links"><select class="lang" id="language" aria-label="Language">'+langList.map(l=>'<option '+(l===lang?'selected':'')+' value="'+l+'">'+l.toUpperCase()+'</option>').join('')+'</select></div></header>'
}
function render(){
 let s=property(),food=breakfast(),others=Object.keys(sites).filter(i=>i!==current&&i!=='breakfast');
 root.innerHTML='<style>'+STYLE+'</style>'+(dialog?'<button type="button" class="close" aria-label="'+t('close')+'">×</button>':'')+'<div lang="'+lang+'" class="wrap '+(dialog?'popup':'')+'">'+header()+'</div>';
 if(dialog)root.querySelector('.close').onclick=()=>dialog.close();
 $('language').onchange=e=>{if(!busy){lang=e.target.value;render()}};
 if(!food)data.room=unit()[0];
 let fields,actions='';
 if(step===0){
  const party=choose('guests',t('party'),Array.from({length:9},(_,i)=>[i+1,i===8?t('group'):String(i+1)]));
  const arr=field('arrival',t(food?'date':'from'),'type="date" min="'+today()+'"');
  fields=food?arr+party+'<div class="wide">'+choose('rate',t('rate'),['35','24','0'].map((k,i)=>[k,t(['visitor','guest','incl'][i])]))+'</div><div class="wide">'+choose('seat',t('seat'),labels.seats.map((s,i)=>[i,pick(s)]))+'</div>':
    arr+field('departure',t('to'),'type="date" min="'+after(data.arrival||today())+'"')+'<div class="wide widepair">'+choose('room',t('room'),rooms().map(r=>[r[0],nameOf(r)]))+party+'</div>';
  actions='<button class="primary" type="submit">'+t(food?'table':'next')+arrow+'</button>'+(food?'':'<button id="booking" type="button" class="secondary">'+t('book')+external+'</button>')+'<p class="note" id="help"></p>';
 }else if(step===1){
  fields=field('name',t('name'),'autocomplete="name" maxlength="90" pattern=".*\\S.*"','wide')+field('email',t('email'),'type="email" autocomplete="email" maxlength="200"','wide')+'<label class="wide">'+t('notes')+'<textarea name="notes" maxlength="1200">'+esc(data.notes)+'</textarea></label><div class="trap" aria-hidden="true"><input name="company" tabindex="-1" autocomplete="off"></div>';
  actions='<p class="note">'+t('policy')+'</p><button class="primary" type="submit">'+t(enabled?'send':'prepare')+arrow+'</button><button type="button" id="back" class="return">'+t('back')+'</button>';
 }else{
  fields='';actions='<p role="status">'+t(step===2?'reviewMail':step===3?'success':'failed')+'</p>';
  if(step!==3)actions+='<label><textarea rows="7" id="copy" readonly aria-label="'+t('copy')+'" style="height:150px;margin:12px 0">'+esc(details())+'</textarea></label><button class="secondary" type="button" id="copyBtn">'+t('copy')+'</button><button type="button" id="back" class="return">'+t('edit')+'</button>'
 }
 const heading=step===0?t(food?'break':'title'):step===1?t('contact'):s.name;
 const email=s.mail||'info@'+s.domain;
 root.querySelector('.wrap').insertAdjacentHTML('beforeend','<main class="hero"><section class="art"><img class="'+current+'" src="'+CONFIG.photos[current]+'" alt=""><div><span class="over">'+svg('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',16)+t('map')+'</span><h2>'+s.name+'</h2><p>'+pick(s.tag)+'</p></div></section><section class="panel"><div class="over">'+t('intro')+'</div><h2 class="head" id="title" tabindex="-1">'+heading+'</h2>'+(step===1?'<div class="summary">'+esc(summary())+'</div>':'')+'<form id="request" method="post"><div class="grid">'+fields+'</div><div class="status" role="status" id="msg"></div>'+actions+'</form>'+(preview?'':'<div class="note"><a id="mail" href="mailto:'+email+'">'+email+'</a> · <a href="tel:+38651603858">+386 51 603 858</a></div>')+'</section></main><aside class="more" '+(step||!others.length?'hidden':'')+'><h3>'+t('other')+'</h3><div class="cards">'+others.map(card).join('')+'</div>'+(food?'':'<p class="note">'+t('share')+'</p>')+'</aside>');
 if($('mail')&&step>1&&step!==3){
  const href='mailto:'+email+'?subject='+encodeURIComponent(s.name+' · '+data.arrival)+'&body='+encodeURIComponent(details());
  $('mail').href=href;
  const open=document.createElement('a');open.href=href;open.className='primary';open.id='composeEmail';open.textContent=t('openMail');open.style.textDecoration='none';
  $('copyBtn').before(open)
 }
 if($('copyBtn'))$('copyBtn').onclick=async()=>{$('copy').select();try{await navigator.clipboard.writeText(details());message(t('copied'))}catch{message(t('manual'))}};
 root.querySelectorAll('[data-change]').forEach(x=>x.onclick=()=>switchSite(x.dataset.change,true));
 const form=$('request');
 
 function refresh(){
  if(step)return;
  message('');
  if(!food){
   const cap=Number(data.guests)>unit()[2],special=['multi','villa'].includes(data.room);
   $('booking').hidden=cap||special;$('booking').style.display=cap||special?'none':'';
   form.querySelector('.primary').hidden=cap;
   $('help').setAttribute('role','status');
   $('help').textContent=cap?t(current==='maxis'?'capacity':'cap'):special?t('policy'):(unit()[3]?t('choose')+' “'+(current==='pomona'&&lang==='it'?'camera '+unit()[3].slice(-1):unit()[3])+'”. ':'')+t(data.arrival||data.departure?'bookHelp':'ret');
   const links=Array.from(root.querySelectorAll('[data-change]'));let n=0;
   for(const a of links){let available=sites[a.dataset.change].rooms.some(r=>r[2]>=+data.guests);a.style.display=available?'':'none';if(available)n++}
   root.querySelector('.more').hidden=!n;
  }else $('help').textContent=data.guests==='9'?t('policy'):t('total')+' · €'+Number(data.rate)*Number(data.guests)
 }
 form.oninput=e=>{
  const k=e.target.name;if(!Object.hasOwn(data,k))return;
  data[k]=e.target.value;
  if(k==='arrival'&&!food){
    const out=form.elements.departure;out.min=after(data.arrival||today());if(data.departure&&data.departure<out.min)out.value=data.departure=''
  }
  refresh()
 };
 if($('booking'))$('booking').onclick=()=>{
  if(data.guests>unit()[2]||['multi','villa'].includes(data.room))return;
  
  signal('booking_click');
  const localized=current===localizedBookingProperty&&localizedBookingLangs.includes(lang);
  const url=new URL(localized?'https://'+s.domain+'/'+lang+(current==='adora'?'':'/'):'https://'+(current==='adora'&&lang==='sl'?'sl.adorabled.com':s.domain)+'/');
  if(data.room!=='any'&&current!=='maxis')url.searchParams.set('room',data.room);
  url.hash='book';
  const target=document.getElementById('book');
  if(localized&&localizedBookingPage===lang&&target){
   if(localizedBookingApply(target,data.room,true)){
    const panel=target.querySelector('details');if(panel)panel.open=true;
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});target.focus({preventScroll:true});return;
   }
   const fallback=target.querySelector('a[data-local-book-fallback]');
   const direct=fallback&&localizedBookingURL(fallback.href,localizedValidRoom(data.room),lang);
   if(direct){window.open(direct.href,'_blank','noopener,noreferrer');return}
  }
  window.open(url.href,'_blank','noopener,noreferrer')
 };
 if($('back'))$('back').onclick=()=>advance(step===1?0:1);
 function advance(to){step=to;render();$('title').focus({preventScroll:true});$('title').scrollIntoView({block:'nearest'})}
 form.onsubmit=async e=>{
  e.preventDefault();if(busy||step>1||!form.reportValidity())return;
  if(step===0){
   if(!food&&+data.guests>unit()[2]){refresh();$('help').scrollIntoView({block:'nearest'});return}
   signal('enquiry_open');advance(1);return
  }
  if(!enabled){advance(2);return}
  const version=stamp;busy=true;for(const x of form.elements)x.disabled=true;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
  try{
   const r=await fetch(CONFIG.endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,site:current,lang}),signal:ctrl.signal});
   if(!r.ok||!(await r.json()).accepted)throw Error('delivery');
   if(version===stamp){signal('enquiry_accepted');data=defaults();advance(3)}
  }catch{if(version===stamp)advance(4)}finally{clearTimeout(timer);busy=false}
 };
 refresh()
}

function mount(parent){
 const el=document.createElement('div');parent.append(el);root=el.attachShadow({mode:'open'});render()
}
function show(params={}){
 if(busy||dialog)return;
 stamp++;lang=getLang();data={...defaults(),...params};step=params.emailStep?1:0;delete data.emailStep;
 if(step===1)signal('enquiry_open');
 dialog=document.createElement('dialog');dialog.style.cssText='padding:0;border:0;border-radius:16px;width:min(1070px,96vw);max-width:96vw;max-height:92dvh;background:#faf9f5;color:#193e37;margin:auto;overscroll-behavior:contain;position:fixed;inset:0;z-index:2147483647';
 dialog.setAttribute('aria-label',t('intro'));
 document.body.append(dialog);
 dialog.onclose=()=>{stamp++;dialog.remove();dialog=null;root=null;data=defaults()};
 mount(dialog);dialog.showModal()
}
if(preview||document.getElementById('bled-direct')){
 if(!preview&&!breakfast())readTrip();
 if(localizedBookingPage){const room=new URLSearchParams(location.search).get('room');if(localizedOwn(localizedBookingUnits,room))data.room=room;}
 mount(document.getElementById('bled-direct'));
 if(localizedBookingPage){const target=document.getElementById('book');if(target)localizedBookingApply(target,data.room,false)}
}else{
 document.addEventListener('click',e=>{
  const btn=e.target.closest?.('[data-act="draft"],[data-direct],a[href*="#book"],[data-book-room],[data-act="heroBook"],[data-act="reserve"],a[href*="bentral.com/service/embed/booking"]');
  if(!btn||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(btn.dataset.act!=='draft'&&!btn.hasAttribute('data-direct')){signal('booking_click');return}
  const subject=btn.dataset.subject||'';
  const selected=rooms().find(u=>!u[1].startsWith('@')&&[u[1],u[1].split(' · ').pop(),'the '+u[1]+' at Villa Adora'].includes(subject));
  if(!selected&&btn.dataset.act==='draft'&&!/^(a stay at (Villa Adora|Villa Pomona|Maxis Penthouse)|the entire Villa Pomona|a private villa stay)$/i.test(subject))return;
  e.preventDefault();e.stopImmediatePropagation();
  const room=new URLSearchParams(location.search).get('room');
  show({room:selected?.[0]||(/entire|private/i.test(subject)?'villa':rooms().some(x=>x[0]===room)?room:'')});
 },true);
 const original=document.getElementById('breakfast-form');
 if(breakfast()&&original){
  const button=original.querySelector('button[type="submit"]');
  if(button)button.textContent=t('table')+' →';
  const fallback=button?.nextElementSibling;if(fallback?.matches('small'))fallback.textContent=t('policy');
  original.addEventListener('submit',e=>{
   const f=original.elements;if(!original.reportValidity())return;
   e.preventDefault();e.stopImmediatePropagation();
   show({name:f.name.value,arrival:f.date.value,guests:f.guests.value==='group'?'9':f.guests.value,seat:String(f.seating.selectedIndex),rate:f.rate.value,notes:f.notes.value,emailStep:true})
  },true)
 }
 if(current==='adora'&&getLang()==='sl'){
  const host=document.querySelector('.booking-quick-guide');if(host){const a=document.createElement('button');a.type='button';a.dataset.direct='';a.textContent='Povprašajte o terminih';a.style.cssText='text-decoration:underline;cursor:pointer;background:none;color:inherit;border:0;padding:10px;font:inherit';host.append(a)}
 }
 if(current==='pomona'){
  const add=()=>{for(const a of document.querySelectorAll('.booking-rooms a[data-book-room]')){
   const r=rooms().find(x=>x[0]===a.dataset.bookRoom);if(!r?.[3]||a.dataset.mapped)continue;
   a.dataset.mapped='1';const tag=document.createElement('small');tag.textContent=' · '+r[3];a.append(tag)
  }};add();window.addEventListener('load',add,{once:true})
 }
}

})();