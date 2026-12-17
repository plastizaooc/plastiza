/*BOOT-START*/
/* Швидкість: під час першого показу сторінки другорядні ініціалізатори (анімації, підгонка шрифту футера, лічильники,
   маски телефонів тощо) відкладаються й виконуються по одному в паузах, коли браузер вільний. */
var __pzB=1,__pzQ=[];
function __pzW(n,f){return function(){if(__pzB){var a=arguments;for(var i=0;i<__pzQ.length;i++)if(__pzQ[i][0]===n&&!a.length){__pzQ.splice(i,1);break}__pzQ.push([n,f,this,a]);return}return f.apply(this,arguments)}}
function __pzFlush(){var ric=window.requestIdleCallback||function(c){return setTimeout(function(){c({timeRemaining:function(){return 8}})},30)};
 (function step(d){var t=performance.now();while(__pzQ.length){var j=__pzQ.shift();try{j[1].apply(j[2],j[3])}catch(e){console.warn(j[0],e)}if(performance.now()-t>12)break}
  if(__pzQ.length)ric(step,{timeout:600});else __pzB=0})()}
try{if(typeof fit==='function')fit=__pzW('fit',fit)}catch(e){}
try{if(typeof pellets==='function')pellets=__pzW('pellets',pellets)}catch(e){}
try{if(typeof countUp==='function')countUp=__pzW('countUp',countUp)}catch(e){}
try{if(typeof mqInit==='function')mqInit=__pzW('mqInit',mqInit)}catch(e){}
try{if(typeof swHints==='function')swHints=__pzW('swHints',swHints)}catch(e){}
try{if(typeof qsDrag==='function')qsDrag=__pzW('qsDrag',qsDrag)}catch(e){}
try{if(typeof prowInit==='function')prowInit=__pzW('prowInit',prowInit)}catch(e){}
try{if(typeof bgSl==='function')bgSl=__pzW('bgSl',bgSl)}catch(e){}
try{if(typeof lfoInit==='function')lfoInit=__pzW('lfoInit',lfoInit)}catch(e){}
try{if(typeof ccEnhance==='function')ccEnhance=__pzW('ccEnhance',ccEnhance)}catch(e){}
try{if(typeof ccRepad==='function')ccRepad=__pzW('ccRepad',ccRepad)}catch(e){}
try{if(typeof ovSetup==='function')ovSetup=__pzW('ovSetup',ovSetup)}catch(e){}
try{if(typeof ovSetup2==='function')ovSetup2=__pzW('ovSetup2',ovSetup2)}catch(e){}
try{if(typeof ovPos==='function')ovPos=__pzW('ovPos',ovPos)}catch(e){}
try{if(typeof rvUpd==='function')rvUpd=__pzW('rvUpd',rvUpd)}catch(e){}
try{if(typeof st6Upd==='function')st6Upd=__pzW('st6Upd',st6Upd)}catch(e){}
try{if(typeof stkSetup==='function')stkSetup=__pzW('stkSetup',stkSetup)}catch(e){}
try{if(typeof stkAll==='function')stkAll=__pzW('stkAll',stkAll)}catch(e){}
try{if(typeof slDots==='function')slDots=__pzW('slDots',slDots)}catch(e){}
try{if(typeof rlUpd==='function')rlUpd=__pzW('rlUpd',rlUpd)}catch(e){}
try{if(typeof tabSel==='function')tabSel=__pzW('tabSel',tabSel)}catch(e){}
try{if(typeof stProg==='function')stProg=__pzW('stProg',stProg)}catch(e){}
/* Перший показ: одразу будуються лише перші блоки сторінки (видима частина), решта додається
   по одному блоку в наступних кадрах — без довгого «зависання» і без стрибків верстки. */
var __pzT=null,__pzTD=0,__pzR0=render;
render=function(){if(__pzT){__pzT=[];}
 /* головна картинка першого екрана з заготовки лишається тією самою (браузер не перемальовує її вдруге) */
 var keep=__pzT===null?[].slice.call(document.querySelectorAll('#view img[fetchpriority=high]')):[];
 var r=__pzR0.apply(this,arguments);
 keep.forEach(function(o){var n=document.querySelector('#view img.'+o.className.split(' ')[0]+'[fetchpriority=high]:not([data-pk])');if(n&&n.className===o.className){o.setAttribute('data-pk','1');o.style.transform='';if(o.getAttribute('src')===n.getAttribute('src'))n.replaceWith(o);else{n.parentNode.insertBefore(o,n);n.removeAttribute('fetchpriority');n.setAttribute('loading','lazy')}}});try{typeof hxRotMove==='function'&&hxRotMove()}catch(e){}
 if(__pzT===null&&/[?&]pzcap=1/.test(location.search)){var f0=document.getElementById('view').firstElementChild;if(f0){var c0=document.createElement('div'),e0=f0;while(e0&&c0.innerHTML.length<1500&&c0.children.length<3){c0.appendChild(e0.cloneNode(true));e0=e0.nextElementSibling}[].forEach.call(c0.querySelectorAll('#hxg'),function(g){g.innerHTML=''});[].forEach.call(c0.querySelectorAll('.hx-glow'),function(g){g.removeAttribute('style')});[].forEach.call(c0.querySelectorAll('input,textarea,select'),function(g){g.setAttribute('data-cc','-');g.setAttribute('tabindex','-1')});window.__pzPre=c0.innerHTML;
  /* які тексти T впливають на цей екран (щоб сервер не показав застарілу заготовку, якщо їх змінили в адмінці) */
  try{var K=window.__pzK||[],dep=[],L0=lang;K.forEach(function(k){var v=T[L0][k];if(Array.isArray(v))T[L0][k]=v.map(function(_,i){return 'Q'+k+'Q'+i+'Q'});else if(typeof v==='string')T[L0][k]='Q'+k+'Q'});
   __pzR0();var hh=document.getElementById('view').innerHTML;K.forEach(function(k){if(hh.indexOf('Q'+k+'Q')>-1)dep.push(k)});window.__pzDep=dep}catch(e){window.__pzDep=null}}}
 if(__pzB&&__pzT===null&&!window.__txCap){var v=document.getElementById('view'),k=[].slice.call(v.children);__pzT=[];
  if(k.length>3){__pzT=k.slice(2);__pzT.forEach(function(n){n.remove()});document.documentElement.classList.add('pz-part')}}return r};
/* решту сторінки можна домалювати одразу (напр., кнопка «Гортайте» веде до наступного блоку) */
window.__pzTailNow=function(){var v=document.getElementById('view');if(!__pzT||!v)return;while(__pzT.length)v.appendChild(__pzT.shift())};
function __pzTail(done){var v=document.getElementById('view');
 (function next(){if(!__pzT||!__pzT.length){document.documentElement.classList.remove('pz-part');__pzTD=1;try{window.rtAfter&&rtAfter()}catch(e){}done();return}
  var n=__pzT.shift();v.appendChild(n);requestAnimationFrame(function(){setTimeout(next,0)})})()}
(function(){var flush=function(){(window.requestIdleCallback||setTimeout)(__pzFlush,{timeout:1200})};
 var tries=0,start=function(){if(__pzT===null&&tries++<40){setTimeout(start,50);return}requestAnimationFrame(function(){setTimeout(function(){__pzTail(function(){if(document.readyState==='complete')setTimeout(flush,60);else addEventListener('load',function(){setTimeout(flush,60)})})},0)})};
/* решта сторінки й другорядні ініціалізатори — коли людина почне взаємодіяти (прокрутка, дотик, клавіша),
    коли низ першого екрана наближається, або через 7 с — що станеться раніше */
 var fired=0,EV=['scroll','wheel','touchstart','pointerdown','keydown','mousemove'],
  /* людина почала гортати: усе, чого ще бракує, додається одразу, щоб прокрутка не впиралася в порожнечу */
  now=function(){if(__pzT!==null){EV.forEach(function(e){removeEventListener(e,now,{passive:true})});try{if(__pzT.length)__pzTailNow()}catch(e){}}fire()},
  fire=function(){if(fired)return;fired=1;if(io)io.disconnect();start()},io=null;
 EV.forEach(function(e){addEventListener(e,now,{passive:true})});setTimeout(fire,7000);
 /* не чекаючи дій людини: щойно сторінка завантажилась і браузер вільний — домальовуємо решту по одному блоку */
 var auto=function(){setTimeout(function(){(window.requestIdleCallback||function(f){setTimeout(f,1)})(fire,{timeout:1000})},200)};
 if(document.readyState==='complete')auto();else addEventListener('load',auto);
 try{var sn=document.createElement('i');sn.style.cssText='display:block;height:1px';(document.getElementById('foot')||document.body).before(sn);
  io=new IntersectionObserver(function(es){if(es[0].isIntersecting)fire()},{rootMargin:'0px 0px 400px 0px'});setTimeout(function(){if(!fired)io.observe(sn)},300)}catch(e){}
})();
/*BOOT-END*/
/*KM-START*/
/* 16.12 — сторінка «Комплектація будівельних об’єктів»: блок «Чим комплектуємо» з прев’ю категорій,
   кнопка «Переглянути категорії» вгорі й посередині, вікно-карусель категорій (5 слайдів, підписані фото)
   + консультація менеджера (месенджери й форма) */
(function(){
 const U=()=>lang==='uk',IMG='/assets/img/supply/';
 const n2=i=>String(i).padStart(2,'0');
 /* [назва uk, назва en, [[uk, en, № фото NN.webp], ...]] — порядок як у каруселі Instagram */
 const KM=[
  ['Електроінструменти','Power tools',[['Дрилі','Drills',14],['Перфоратори','Rotary hammers',8],['Шуруповерти','Cordless drivers',0],['Лобзики','Jigsaws',1],['Болгарки','Angle grinders',2],['Гайковерти','Impact wrenches',3],['Відбійні молотки','Demolition hammers',9],['Пили дискові','Circular saws',13],['Пили торцювальні','Mitre saws',5],['Шліфмашини','Sanders',12],['Рубанки','Planers',7],['Штроборізи','Wall chasers',10],['Фрезери','Routers',4],['Фени','Heat guns',11],['Міксери','Paddle mixers',6]]],
  ['Витратні матеріали','Consumables',[['Бури SDS','SDS drill bits',29],['Свердла по металу','Metal drill bits',22],['Коронки алмазні','Diamond core bits',15],['Диски алмазні','Diamond blades',16],['Круги відрізні','Cut-off wheels',17],['Диски пиляльні','Saw blades',18],['Полотна для пилок','Jigsaw blades',23],['Біти','Screwdriver bits',19],['Піна й герметики','Foam & sealants',20],['Малярні стрічки','Masking tape',26],['Монтажні пістолети','Foam & sealant guns',28],['Електроди і дріт','Electrodes & wire',27],['Заклепки','Rivets',25],['Щітки дротяні','Wire brushes',21],['Зубила','Chisels',24]]],
  ['Будівельне обладнання','Construction equipment',[['Бетонозмішувачі','Concrete mixers',44],['Віброплити','Plate compactors',37],['Віброрейки','Vibrating screeds',30],['Глибинні вібратори','Poker vibrators',31],['Затирочні машини','Power trowels',32],['Швонарізчики','Floor saws',33],['Бензорізи','Petrol cut-off saws',38],['Алмазне буріння','Diamond core drills',34],['Каменерізи','Stone saws',35],['Плиткорізи','Tile cutters',41],['Зварювальні інвертори','Welding inverters',43],['Напівавтомати','MIG welders',42],['Генератори','Generators',40],['Теплові гармати','Space heaters',36],['Талі й лебідки','Hoists & winches',39]]],
  ['Ручний інструмент і вимірювання','Hand tools & measuring',[['Лазерні нівеліри','Laser levels',59],['Оптичні нівеліри','Optical levels',52],['Далекоміри','Laser distance meters',45],['Рівні','Spirit levels',46],['Рулетки','Tape measures',47],['Детектори проводки','Wire detectors',48],['Мультиметри','Multimeters',53],['Молотки','Hammers',49],['Ломи й цвяходери','Crowbars & nail pullers',50],['Викрутки','Screwdrivers',56],['Гайкові ключі','Spanners',58],['Плоскогубці','Pliers',57],['Ножівки','Hand saws',55],['Будівельні ножі','Utility knives',51],['Струбцини','Clamps',54]]],
  ['Інвентар, техніка та захист','Site equipment & PPE',[['Драбини','Ladders',74],['Стрем’янки','Step ladders',67],['Вишки-тури','Scaffold towers',60],['Тачки','Wheelbarrows',61],['Лопати','Shovels',62],['Насоси й мотопомпи','Pumps & water pumps',63],['Будівельні пилососи','Construction vacuums',68],['Подовжувачі','Extension cords',64],['Компресори','Compressors',65],['Пневмоінструмент','Air tools',71],['Каски','Hard hats',73],['Робочі рукавички','Work gloves',72],['Захисні окуляри','Safety glasses',70],['Респіратори','Respirators',66],['Спецодяг','Workwear',69]]]];
 const nCat=KM.reduce((a,g)=>a+g[2].length,0);
 window.__KM={KM,IMG,n2};
 const PICK=[[0,1],[0,4],[0,2],[1,3],[1,8],[1,0],[2,1],[2,12],[2,0],[3,0],[3,4],[3,7],[4,0],[4,8],[4,10]];
 const TX={uk:{lab:'Що постачаємо',h:'Чим комплектуємо',cats:'категорій',
   lead:'Постачаємо будь-які будівельні матеріали, інструмент і обладнання напряму від виробників. Доставляємо по Україні та за кордон.',
   note:'<b>Це узагальнений, не вичерпний перелік</b> категорій і товарів. Асортимент і наявність уточнюйте в менеджера: він підбере позиції під вашу специфікацію.',
   allc:'категорій у переліку',view:'Переглянути категорії',cons:'Консультація менеджера',
   dk:'Комплектація будівельних об’єктів',dt:'Чим комплектуємо',more:'Та інші',more2:'Асортимент і наявність уточнюйте в менеджера',
   go:'Переглянути всі',sp:'Попередні категорії',sn:'Наступні категорії',prev:'Попередній напрям',next:'Наступний напрям',nx:'Далі:',lst:'Це останній напрям',
   sh:'Консультація менеджера',sp:'Напишіть у месенджер або залиште заявку. Уточнимо наявність, ціни, терміни й доставку на ваш об’єкт.',file:'Прикріпити специфікацію або фото',fileh:'PDF, Excel, Word, JPG, PNG · до\u00a04\u00a0МБ',fsel:'Обрано файлів',fbig:'Файли завеликі: разом до 4 МБ і не більше 5 штук. Більші надішліть у месенджер.',
   or:'або залиште заявку',name:'Ваше ім’я',co:'Компанія (необов’язково)',ph:'Телефон',msg:'Що потрібно: позиції, обсяги, адреса (необов’язково)',send:'Отримати консультацію',
   hrs:'Відповідаємо в робочий час, Пн–Пт 09:00–18:00',err:'Вкажіть ім’я та телефон.',ok:'Дякуємо! Запит отримано, менеджер зв’яжеться з вами найближчим часом.',close:'Закрити'},
  en:{lab:'What we supply',h:'What we supply',cats:'categories',
   lead:'We supply any building materials, tools and equipment directly from manufacturers. Delivery across Ukraine and abroad.',
   note:'<b>This is a general, not a complete list</b> of categories and products. Ask a manager about range and availability: they will match items to your specification.',
   allc:'categories in the list',view:'View categories',cons:'Talk to a manager',
   dk:'Construction site supply',dt:'What we supply',more:'And more',more2:'Ask a manager about range and availability',
   go:'View all',sp:'Previous categories',sn:'More categories',prev:'Previous',next:'Next',nx:'Next:',lst:'This is the last group',
   sh:'Talk to a manager',sp:'Message us or leave a request. We’ll confirm availability, prices, lead times and delivery to your site.',file:'Attach a specification or photo',fileh:'PDF, Excel, Word, JPG, PNG · up to\u00a04\u00a0MB',fsel:'Files selected',fbig:'Files are too large: up to 4 MB in total and no more than 5 files. Send larger ones via messenger.',
   or:'or leave a request',name:'Your name',co:'Company (optional)',ph:'Phone',msg:'What you need: items, quantities, address (optional)',send:'Get a consultation',
   hrs:'We reply in working hours, Mon–Fri 09:00–18:00',err:'Enter your name and phone.',ok:'Thank you! Your request is received, a manager will contact you shortly.',close:'Close'}};
 const T=()=>TX[U()?'uk':'en'],gn=g=>U()?g[0]:g[1],nm=it=>U()?it[0]:it[1];
 const img=(n,alt,w)=>`<img src="${IMG+n2(n)}.webp" alt="${alt}" width="${w}" height="${w}" loading="lazy" decoding="async">`;

 /* блок посередині сторінки */
 function kmSec(){const x=T();
  return `<section class="km" id="km"><div class="s5-top"><div>${secLab(x.lab)}<h2 class="s5-h">${x.h}</h2></div><div class="s5-tr"><span class="s5-cnt"><b class="num">${nCat}+</b>${x.cats}</span></div></div>
<p class="sr2-l">${x.lead}</p>
<div class="km-cr"><ul class="km-pv">${PICK.map(([g,i])=>{const it=KM[g][2][i];return `<li><button type="button" class="km-t" data-km="${g}">${img(it[2],'',160)}<span>${nm(it)}</span></button></li>`}).join('')}</ul><div class="km-cn"><span class="km-bar" aria-hidden="true"><i></i></span><button type="button" class="km-ap" data-kmp="-1" aria-label="${x.sp}" disabled></button><button type="button" class="km-ap" data-kmp="1" aria-label="${x.sn}"></button></div><button type="button" class="km-t km-all" data-km="0"><b class="num">${nCat}+</b><span>${x.allc}</span><i class="km-go">${x.go}</i></button></div>
<div class="km-ft"><p class="km-n"><i aria-hidden="true">i</i><span>${x.note}</span></p><div class="km-b"><button type="button" class="btn" data-km="0">${x.view}</button><button type="button" class="btn g" data-km-c>${x.cons}</button></div></div></section>`}

 /* вікно-карусель */
 let dlg=null,cur=0;
 function kmBody(){const x=T();
  const MC={WhatsApp:'#25D366',Telegram:'#229ED9',Viber:'#7360F2'},ms=(typeof MSGR!=='undefined'?MSGR:[]).map(m=>`<a class="km-m" href="${m[1]}" target="_blank" rel="noopener" style="--mc:${MC[m[0]]||'var(--acc)'}">${m[2]}<span>${m[0]}</span></a>`).join('');
  const tabs=KM.map((g,k)=>`<button type="button" class="km-tb" data-kmt="${k}" role="tab">${gn(g)}</button>`).join('');
  const slides=KM.map((g,k)=>`<div class="km-s" role="group" id="km-g${k}" data-kmg="${k}" aria-label="${gn(g)}, ${k+1} / ${KM.length}"><ul class="km-tl">${g[2].map(it=>`<li class="km-t">${img(it[2],nm(it),240)}<span>${nm(it)}</span></li>`).join('')}<li class="km-t km-mo"><button type="button" data-km-f><b>${x.more}</b><span>${x.more2}</span></button></li></ul></div>`).join('');
  return `<div class="km-dh"><div><span class="km-dk">${x.dk}</span><b id="km-t">${x.dt}</b></div><button type="button" class="km-x" data-kmx aria-label="${x.close}">✕</button></div>
<div class="km-bd"><div class="km-mn"><p class="km-n km-n2"><i aria-hidden="true">i</i><span>${x.note}</span></p>
<div class="km-nv"><div class="km-tbs" role="tablist">${tabs}</div><div class="km-ar"><span class="km-pg num"><b>1</b> / ${KM.length}</span><button type="button" data-kmd="-1" aria-label="${x.prev}"></button><button type="button" data-kmd="1" aria-label="${x.next}"></button></div></div>
<div class="km-sl">${slides}</div>
<div class="km-bn"><button type="button" class="km-bp" data-kmd="-1" data-kmb aria-label="${x.prev}"></button><span class="km-pg num"><b>1</b> / ${KM.length}</span><button type="button" class="km-bx" data-kmd="1" data-kmb><span>${x.nx} ${gn(KM[1])}</span></button></div></div>
<div class="km-sd" id="km-cons" role="complementary"><b class="km-st">${x.sh}</b><p>${x.sp}</p><div class="km-ms">${ms}</div><span class="km-or">${x.or}</span><form class="km-f" novalidate aria-label="${x.sh}"><input name="name" required placeholder="${x.name}" aria-label="${x.name}" autocomplete="name"><input name="company" placeholder="${x.co}" aria-label="${x.co}" autocomplete="organization"><input name="phone" type="tel" inputmode="tel" required placeholder="+380 (00) 000-00-00" aria-label="${x.ph}" autocomplete="tel"><textarea name="message" rows="2" placeholder="${x.msg}" aria-label="${x.msg}"></textarea><label class="km-file"><input type="file" name="files" multiple accept=".pdf,.xls,.xlsx,.csv,.doc,.docx,.jpg,.jpeg,.png"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.5l-8.2 8.2a5.3 5.3 0 0 1-7.5-7.5l8.6-8.6a3.5 3.5 0 0 1 5 5l-8.6 8.6a1.8 1.8 0 0 1-2.5-2.5l7.9-7.9"/></svg><span><b>${x.file}</b><small class="km-fn">${x.fileh}</small></span></label><button class="btn" type="submit">${x.send}</button><p class="lf-err" role="alert" hidden></p></form><small class="km-hr">${x.hrs}</small></div></div>
<div class="km-mb"><button type="button" class="btn" data-km-f>${x.cons}</button></div>`}
 const sl=()=>dlg.querySelector('.km-sl');
 function kmOpen(k,form){if(!dlg){dlg=document.createElement('dialog');dlg.className='km-dlg';dlg.setAttribute('aria-labelledby','km-t');document.body.appendChild(dlg);
   dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-kmx]'))dlg.close()});
   dlg.addEventListener('close',()=>document.documentElement.classList.remove('km-lock'));
   dlg.addEventListener('keydown',e=>{if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.target.closest('input,textarea')){e.preventDefault();kmGo(cur+(e.key==='ArrowRight'?1:-1))}})}
  dlg.innerHTML=kmBody();
  sl().addEventListener('scroll',kmSpy,{passive:true});dlg.querySelector('.km-bd').addEventListener('scroll',kmBar,{passive:true});
  document.documentElement.classList.add('km-lock');dlg.showModal();
  kmGo(+k||0,true);kmSpy();kmBar();if(form)kmForm()}
 function kmGo(k,inst){const s=sl();k=Math.max(0,Math.min(KM.length-1,k));s.scrollTo({left:k*s.clientWidth,behavior:inst?'auto':'smooth'});kmMark(k)}
 function kmMark(k){cur=k;dlg.querySelectorAll('.km-pg b').forEach(b=>b.textContent=k+1);const bx=dlg.querySelector('.km-bx span');if(bx)bx.textContent=k<KM.length-1?T().nx+' '+gn(KM[k+1]):T().lst;
  dlg.querySelectorAll('[data-kmd]').forEach(b=>b.disabled=(+b.dataset.kmd<0?k===0:k===KM.length-1));
  dlg.querySelectorAll('.km-tb').forEach(b=>{const on=+b.dataset.kmt===k;if(b.classList.contains('on')!==on){b.classList.toggle('on',on);b.setAttribute('aria-selected',on);if(on){const p=b.parentNode;p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}}})}
 function kmSpy(){if(!dlg||!dlg.open)return;const s=sl(),k=Math.round(s.scrollLeft/Math.max(1,s.clientWidth));if(k!==cur||!dlg.querySelector('.km-tb.on'))kmMark(k)}
 function kmBar(){if(!dlg||!dlg.open)return;const mb=dlg.querySelector('.km-mb'),sd=dlg.querySelector('#km-cons');if(mb&&sd)mb.classList.toggle('off',sd.getBoundingClientRect().top<innerHeight-90)}
 function kmForm(){const sd=dlg.querySelector('#km-cons');if(innerWidth<=860){const bd=dlg.querySelector('.km-bd');bd.scrollTo({top:sd.getBoundingClientRect().top-bd.getBoundingClientRect().top+bd.scrollTop,behavior:'smooth'})}
  sd.classList.remove('km-hl');void sd.offsetWidth;sd.classList.add('km-hl');setTimeout(()=>{const i=sd.querySelector('input[name=name]');i&&i.focus({preventScroll:true})},innerWidth<=860?450:60)}
 document.addEventListener('click',e=>{if(!e.target.closest)return;
  const c=e.target.closest('[data-km]');if(c){e.preventDefault();kmOpen(c.dataset.km);return}
  if(e.target.closest('[data-km-c]')){e.preventDefault();kmOpen(0,true);return}
  if(dlg&&dlg.open){const t=e.target.closest('[data-kmt]');if(t){kmGo(+t.dataset.kmt);return}
   const d=e.target.closest('[data-kmd]');if(d){kmGo(cur+ +d.dataset.kmd);if(d.hasAttribute('data-kmb')){const bd=dlg.querySelector('.km-bd'),nv=dlg.querySelector('.km-nv');if(bd&&nv)bd.scrollTo({top:Math.max(0,nv.getBoundingClientRect().top-bd.getBoundingClientRect().top+bd.scrollTop-8),behavior:'smooth'})}return}
   if(e.target.closest('[data-km-f]')){kmForm();return}}});
 document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('.km-f');if(!f)return;e.preventDefault();const x=T(),d=new FormData(f),er=f.querySelector('.lf-err');
  const nm=String(d.get('name')||'').trim(),ph=String(d.get('phone')||'').trim();
  if(!nm||ph.replace(/\D/g,'').length<7){er.textContent=x.err;er.hidden=false;return}
  const fl=[...((f.querySelector('input[type=file]')||{}).files||[])];if(fl.length>5||fl.reduce((a,q)=>a+q.size,0)>4*1024*1024){er.textContent=x.fbig;er.hidden=false;return}er.hidden=true;
  const co=String(d.get('company')||'').trim();pushLead({name:co?nm+' ('+co+')':nm,phone:ph,message:String(d.get('message')||'').trim(),contact:'call',type:'callback',source:leadSource('site-supply-cats'),okText:x.ok});
  f.outerHTML=`<div class="km-ok" role="status"><i aria-hidden="true">✓</i><span>${x.ok}</span></div>`});
 document.addEventListener('change',e=>{const i=e.target;if(!i.closest||!i.closest('.km-file'))return;const x=T(),fl=[...(i.files||[])],l=i.closest('.km-file'),fn=l.querySelector('.km-fn'),er=l.closest('form').querySelector('.lf-err');
  const big=fl.length>5||fl.reduce((a,q)=>a+q.size,0)>4*1024*1024;l.classList.toggle('on',!!fl.length);l.classList.toggle('bad',big);
  fn.textContent=fl.length?(fl.length===1?fl[0].name:x.fsel+': '+fl.length+' · '+fl.map(q=>q.name).join(', ')):x.fileh;if(big){er.textContent=x.fbig;er.hidden=false}else if(er.textContent===x.fbig)er.hidden=true});
 /* слайдер категорій на сторінці */
 function kmPv(t){const c=t.closest('.km');if(!c)return;const mx=t.scrollWidth-t.clientWidth,w=t.clientWidth/Math.max(1,t.scrollWidth),bar=c.querySelector('.km-bar');
  c.querySelectorAll('[data-kmp]').forEach(b=>b.disabled=+b.dataset.kmp<0?t.scrollLeft<4:t.scrollLeft>mx-4);t.classList.toggle('km-e',t.scrollLeft>mx-4);
  if(bar){bar.style.setProperty('--kw',(w*100).toFixed(1)+'%');bar.style.setProperty('--kx',(mx>0?t.scrollLeft/mx*(1-w)/w*100:0).toFixed(1)+'%')}}
 document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('km-pv'))kmPv(t)},{capture:true,passive:true});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kmp]');if(!b)return;const t=b.closest('.km').querySelector('.km-pv');if(!t)return;
  const li=t.querySelector('li'),st=li?li.getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||8):t.clientWidth,n=Math.max(1,Math.floor((t.clientWidth+8)/st));
  t.scrollBy({left:(+b.dataset.kmp)*n*st,behavior:'smooth'})});
 window.addEventListener&&window.addEventListener('resize',()=>document.querySelectorAll('.km-pv').forEach(kmPv),{passive:true});
 window.kmSec=kmSec;
 /* вставка на сторінку: блок — перед «Асортимент / Все для об’єкта…», кнопка вгорі — замість «Усі послуги» */
 const _soonKM=soon;soon=function(){let h=_soonKM.apply(this,arguments);if(String(R.a)==='2'){
  const k=h.indexOf('<section class="sr3">');if(k>-1)h=h.slice(0,k)+kmSec()+h.slice(k);
  setTimeout(()=>document.querySelectorAll('.km-pv').forEach(kmPv),60);h=h.replace(/(<div class="sp5-b">[\s\S]*?)<button class="btn g" data-go="oem">[^<]*<\/button>/,(m,a)=>a+`<button class="btn g" data-km="0">${T().view}</button>`)}return h};
})();
/*KM-END*/
/*CQ-START*/
/* 17.12 — універсальна форма «Запит на розрахунок / Консультація щодо наявності та асортименту».
   У вікні вибору: перемикач «Фіксатори арматури / Усі категорії»; у «Усіх категоріях» під нашими виробами —
   розділ «Оберіть, які категорії матеріалів вам необхідні» з сіткою карток (галочки) по напрямах.
   За замовчуванням: зі сторінки комплектації — усі категорії, з решти сторінок (фіксатори, товари) — фіксатори.
   На сторінці комплектації — окрема секція, що відкриває вікно одразу на виборі категорій. */
(function(){
 if(typeof rqOpen!=='function'||!window.__KM)return;
 const {KM,IMG,n2}=window.__KM,U=()=>lang==='uk';
 const gn=g=>U()?g[0]:g[1],cn=it=>U()?it[0]:it[1];
 const CQ={mode:'fix',ctx:'quote',cats:new Set()};
 const supplyPage=()=>R.p==='soon'&&String(R.a)==='2';
 const X=()=>U()?{
  fix:'Фіксатори арматури',all:'Усі категорії',own:'Наше виробництво',
  catsH:'Оберіть, які категорії матеріалів вам необхідні',catsN:'Перелік узагальнений, не вичерпний: наявність і асортимент підтвердить менеджер.',
  catsL:'Категорії матеріалів',pickC:'Оберіть товари й категорії',pickhC:'Позначте розміри наших фіксаторів і категорії матеріалів, які вас цікавлять.',
  sel:(a,b)=>[a?`Розмірів: ${a}`:'',b?`Категорій: ${b}`:''].filter(Boolean).join(' · ')||'Нічого не обрано',
  h:'Консультація щодо наявності та асортименту',sub:'Менеджер підтвердить наявність, асортимент, ціни й терміни доставки на ваш об’єкт.',
  next:'Далі: контакти',chg:'Змінити вибір',msg:'Коментар: обсяги, адреса об’єкта, терміни (необов’язково)',send:'Отримати консультацію',
  errL:'Оберіть хоча б одну позицію чи категорію або прикріпіть файл.',rm:'Прибрати',
  ok:'Дякуємо! Запит отримано — менеджер підтвердить наявність і зв’яжеться з вами в робочий час.',
  sLab:'Консультація',sH:'Уточнимо наявність і асортимент',sP:'Позначте категорії матеріалів і наші вироби, які вас цікавлять, — менеджер підтвердить наявність, ціни, терміни й доставку на ваш об’єкт.',
  st:['Оберіть категорії','Залиште контакти','Отримайте підбір і ціни'],sB:'Обрати категорії',sB2:'Фіксатори нашого виробництва',mk:'Відкрити вибір категорій',mkA:'Вікно вибору категорій на телефоні',
  vis:'Фіксатор «Зірочка»'}:{
  fix:'Rebar spacers',all:'All categories',own:'Our production',
  catsH:'Choose the material categories you need',catsN:'A general, not a complete list: a manager will confirm range and availability.',
  catsL:'Material categories',pickC:'Choose products and categories',pickhC:'Tick the sizes of our spacers and the material categories you are interested in.',
  sel:(a,b)=>[a?`Sizes: ${a}`:'',b?`Categories: ${b}`:''].filter(Boolean).join(' · ')||'Nothing selected',
  h:'Ask about availability and range',sub:'A manager will confirm availability, range, prices and delivery times to your site.',
  next:'Next: contacts',chg:'Change selection',msg:'Comment: quantities, site address, timing (optional)',send:'Get a consultation',
  errL:'Choose at least one item or category, or attach a file.',rm:'Remove',
  ok:'Thank you! Your request is received — a manager will confirm availability and contact you during working hours.',
  sLab:'Consultation',sH:'Check availability and range',sP:'Tick the material categories and our products you need — a manager will confirm availability, prices, lead times and delivery to your site.',
  st:['Choose categories','Leave your contacts','Get a selection and prices'],sB:'Choose categories',sB2:'Our rebar spacers',mk:'Open category selection',mkA:'Category selection window on a phone',
  vis:'Star spacer “Zirochka”'};
 const img=(n,w)=>`<img src="${IMG+n2(n)}.webp" alt="" width="${w}" height="${w}" loading="lazy" decoding="async">`;
 const ck=(g,i)=>g+'.'+i,cat=k=>{const [g,i]=k.split('.').map(Number);return KM[g]&&KM[g][2][i]?{g,i,grp:KM[g],it:KM[g][2][i]}:null};

 /* виріб нашого виробництва — розміри з кількістю, як і раніше */
 function prodHtml(p,have){const T=rqT();return `<div class="rq-pp"><div class="rq-pp-h"><img src="${IMGS[p.id]}" alt=""><b>${title(p)}</b></div><div class="rq-pp-v">${p.v.map((v,vi)=>`<div class="rq-ch"><label class="rq-cl"><input type="checkbox" value="${rqKey(p.id,vi)}" ${have.has(rqKey(p.id,vi))?'checked':''}><span class="rq-cb"></span><span class="rq-sz">${sz(v)}</span><small>${p.u==='m'?T.cut:T.pack(v[2],un(p))}</small></label><span class="rq-q rq-ps"><button type="button" data-rq-pd="-1" aria-label="−">−</button><input type="number" inputmode="numeric" min="1" value="${(RQ.items.find(x=>rqKey(x.id,x.vi)===rqKey(p.id,vi))||{q:1}).q}" aria-label="${p.u==='m'?T.mu:T.packs}"><button type="button" data-rq-pd="1" aria-label="+">+</button><span>${p.u==='m'?T.mu:T.packs}</span></span></div>`).join('')}</div></div>`}

 rqPickHtml=function(){const T=rqT(),x=X(),have=new Set(RQ.items.map(i=>rqKey(i.id,i.vi))),all=CQ.mode==='all',cons=CQ.ctx==='consult';
  const own=CATS.map(c=>{const ps=P.filter(p=>p.cat===c.id);return ps.length?`<h4 class="cq-gh" id="cq-o-${c.id}">${c[lang]||c.uk}<small>${x.own}</small></h4>${ps.map(p=>prodHtml(p,have)).join('')}`:''}).join('');
  const cats=KM.map((g,k)=>`<h4 class="cq-gh" id="cq-g${k}">${gn(g)}<small>${g[2].length}</small></h4><div class="cq-grid">${g[2].map((it,i)=>`<label class="cq-c"><input type="checkbox" class="cq-in" value="${ck(k,i)}" ${CQ.cats.has(ck(k,i))?'checked':''}><span class="rq-cb"></span>${img(it[2],160)}<span class="cq-n">${cn(it)}</span></label>`).join('')}</div>`).join('');
  const jump=`<div class="cq-jp" ${all?'':'hidden'}><button type="button" data-cq-j="cq-o-rebar">${x.own}</button>${KM.map((g,k)=>`<button type="button" data-cq-j="cq-g${k}">${gn(g)}</button>`).join('')}</div>`;
  return `<div class="rq-pk-h"><button type="button" class="rq-back" data-rq-back>← ${T.back}</button><b>${cons?x.pickC:T.pick}</b><p>${cons?x.pickhC:T.pickh}</p>
<div class="cq-sw" role="radiogroup" aria-label="${x.fix} / ${x.all}"><button type="button" role="radio" data-cq-m="fix" aria-checked="${!all}">${x.fix}</button><button type="button" role="radio" data-cq-m="all" aria-checked="${all}">${x.all}</button></div>${jump}</div>
<div class="rq-pk-l"><div class="cq-own">${own}</div><div class="cq-cats" ${all?'':'hidden'}><div class="cq-ch"><b>${x.catsH}</b><p class="km-n"><i aria-hidden="true">i</i><span>${x.catsN}</span></p></div>${cats}</div></div>
<div class="rq-pk-f"><span class="rq-cnt"></span><button type="button" class="btn" data-rq-apply>${cons?x.next:T.apply}</button></div>`};

 rqCount=function(){const d=document.getElementById('rqd');if(!d)return;const a=d.querySelectorAll('.rq-pick .cq-own input[type=checkbox]:checked').length,b=d.querySelectorAll('.rq-pick .cq-in:checked').length,c=d.querySelector('.rq-cnt');if(c)c.textContent=X().sel(a,b)};

 const _items=rqItemsHtml;rqItemsHtml=function(){const x=X();if(!CQ.cats.size)return _items();
  const ks=[...CQ.cats].map(cat).filter(Boolean),by=KM.map((g,k)=>[g,ks.filter(c=>c.g===k)]).filter(z=>z[1].length);
  const ch=`<div class="cq-sl"><div class="cq-sl-h"><b>${x.catsL}</b><small>${ks.length}</small></div>${by.map(([g,cs])=>`<div class="cq-sg"><span>${gn(g)}</span><div class="cq-tags">${cs.map(c=>`<span class="cq-tag">${img(c.it[2],28)}<span>${cn(c.it)}</span><button type="button" data-cq-rm="${ck(c.g,c.i)}" aria-label="${x.rm}"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></span>`).join('')}</div></div>`).join('')}</div>`;
  return (RQ.items.length?_items():'')+ch};

 const _html=rqHtml;rqHtml=function(){let h=_html();const x=X();if(CQ.ctx!=='consult')return h;
  h=h.replace(/<h3>[^<]*<\/h3>/,`<h3>${x.h}</h3>`).replace('<div class="rq-ct">',`<p class="rq-sub cq-sub">${x.sub}</p><div class="rq-ct">`)
   .replace(/(<button type="button" class="rq-add" data-rq-open><i>\+<\/i>)[^<]*/,`$1${x.chg}`)
   .replace('<div class="rq-div"><span>'+rqT().or+'</span></div>',`<textarea name="message" rows="2" class="cq-msg" placeholder="${x.msg}" aria-label="${x.msg}"></textarea><div class="rq-div"><span>${rqT().or}</span></div>`)
   .replace(/(<div class="rq-b"><button class="btn" type="submit">)[^<]*/,`$1${x.send}`);return h};

 function openPick(d){const pk=d.querySelector('.rq-pick');pk.innerHTML=rqPickHtml();pk.hidden=false;d.querySelector('.rq-main').hidden=true;rqCount();d.scrollTop=0}
 const _open=rqOpen;rqOpen=function(subj,src,opt){opt=opt||{};CQ.ctx=opt.ctx||'quote';CQ.mode=opt.mode||(supplyPage()?'all':'fix');CQ.cats=new Set();
  _open(subj,src);const d=document.getElementById('rqd');if(!d)return;d.classList.toggle('cq-wide',true);d.classList.toggle('cq-cons',CQ.ctx==='consult');
  if(opt.pick)openPick(d)};
 window.cqOpen=(mode,src)=>rqOpen('PLASTIZA',src||null,{ctx:'consult',mode:mode||'all',pick:true});

 /* перемикач, переходи, застосування вибору — раніше за обробники в app-3 */
 document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('#rqd');if(!d)return;
  const m=e.target.closest('[data-cq-m]');if(m){CQ.mode=m.dataset.cqM;d.querySelectorAll('[data-cq-m]').forEach(b=>b.setAttribute('aria-checked',b===m));
   const all=CQ.mode==='all';d.querySelector('.cq-cats').hidden=!all;d.querySelector('.cq-jp').hidden=!all;if(all){const c=d.querySelector('.cq-cats');scrollToEl(d,c)}else d.scrollTop=0;return}
  const j=e.target.closest('[data-cq-j]');if(j){const t=d.querySelector('#'+j.dataset.cqJ);if(t)scrollToEl(d,t);return}
  if(e.target.closest('[data-rq-apply]')){e.stopImmediatePropagation();
   const sel=[...d.querySelectorAll('.rq-pick .cq-own input[type=checkbox]:checked')],prev=RQ.items;
   RQ.items=sel.map(cb=>{const [id,vi]=cb.value.split('-').map(Number),q=Math.max(1,parseInt(cb.closest('.rq-ch').querySelector('.rq-ps input').value)||1);return {id,vi,q}});
   RQ.items.sort((a,b)=>{const ia=prev.findIndex(x=>x.id===a.id&&x.vi===a.vi),ib=prev.findIndex(x=>x.id===b.id&&x.vi===b.vi);return (ia<0?1e3:ia)-(ib<0?1e3:ib)});
   CQ.cats=new Set([...d.querySelectorAll('.rq-pick .cq-in:checked')].map(i=>i.value));
   d.querySelector('.rq-pick').hidden=true;d.querySelector('.rq-main').hidden=false;rqRefresh();d.scrollTop=0;
   const er=d.querySelector('.rq-main .lf-err');if(er)er.hidden=true;setTimeout(()=>{const n=d.querySelector('.rq-main input[name=name]');if(n&&!n.value)n.focus({preventScroll:true})},60);return}
  const r=e.target.closest('[data-cq-rm]');if(r){CQ.cats.delete(r.dataset.cqRm);rqRefresh();return}},true);
 function scrollToEl(d,t){const h=d.querySelector('.rq-pk-h'),y=t.getBoundingClientRect().top-d.getBoundingClientRect().top+d.scrollTop-(h?h.offsetHeight:0)-8;d.scrollTo({top:Math.max(0,y),behavior:'smooth'})}

 /* надсилання: товари + категорії, коментар; app-3 не дублює заявку */
 document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('#rqd .rq');if(!f)return;e.preventDefault();e.stopImmediatePropagation();
  const T=rqT(),x=X(),er=f.querySelector('.lf-err'),nm=f.name.value.trim(),files=[...(f.files&&f.files.files||[])];
  if(!nm){er.textContent=T.errN;er.hidden=false;f.name.setAttribute('aria-invalid','true');f.name.focus();return}
  if(!f.phone.value.trim()){er.textContent=T.errP;er.hidden=false;f.phone.setAttribute('aria-invalid','true');f.phone.focus();return}
  if(!RQ.items.length&&!CQ.cats.size&&!files.length){er.textContent=CQ.cats.size||CQ.ctx==='consult'?x.errL:T.errL;er.hidden=false;return}
  if(files.length>5||files.reduce((a,q)=>a+q.size,0)>4*1024*1024){er.textContent=T.fbig||(U()?'Файли завеликі: разом до 4 МБ і не більше 5 штук. Більші надішліть у месенджер.':'Files are too large: up to 4 MB in total and no more than 5 files. Send larger ones via messenger.');er.hidden=false;return}er.hidden=true;
  const ph=f.phone.value.trim(),full=ph.startsWith('+')?ph:('+'+(typeof ccOf==='function'?ccOf(f.phone)[1]:'380')+' '+ph);
  const items=RQ.items.map(it=>{const p=P.find(q=>q.id===it.id),v=p.v[it.vi];return p.u==='m'?{product:title(p),size:sz(v),packs:+it.q,perPack:'1 м',unit:'m'}:{product:title(p),size:sz(v),packs:+it.q,perPack:v[2]+' '+un(p)}});
  [...CQ.cats].map(cat).filter(Boolean).forEach(c=>items.push({kind:'cat',group:c.grp[0],product:c.it[0]}));
  const cons=CQ.ctx==='consult',msg=f.message?f.message.value.trim():'';
  pushLead({name:nm,phone:full,type:cons?'availability':'quote',items,message:msg,files:files.map(q=>q.name),source:leadSource(cons?'supply-consult':'quote-modal'),okText:cons?x.ok:T.ok});
  document.getElementById('rqd').close()},true);

 /* секція на сторінці комплектації */
 function cqSec(){const x=X();
  return `<section class="cq-s" id="cq"><div class="cq-isl"><div class="cq-tx">${secLab(x.sLab)}<h2 class="cq-h">${x.sH}</h2><p>${x.sP}</p>
<ol class="cq-st">${x.st.map((s,i)=>`<li><b class="num">${String(i+1).padStart(2,'0')}</b><span>${s}</span></li>`).join('')}</ol>
<div class="km-b"><button type="button" class="btn" data-cq="all">${x.sB}</button></div></div>
<button type="button" class="cq-vis cq-mk" data-cq="all"><img src="/assets/img/konsultatsiia-mokap.webp" srcset="/assets/img/konsultatsiia-mokap-800.webp 800w,/assets/img/konsultatsiia-mokap.webp 1400w" sizes="(max-width:1100px) 100vw,50vw" alt="${x.mkA}" width="1400" height="1226" loading="lazy" decoding="async"><span class="cq-mk-b">${x.mk}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span></button></div></section>`}
 window.cqSec=cqSec;
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cq]');if(!b)return;e.preventDefault();cqOpen(b.dataset.cq,b)});
 const _soonCQ=soon;soon=function(){let h=_soonCQ.apply(this,arguments);if(String(R.a)==='2'){const k=h.indexOf('<section class="sr3">');
  if(k>-1){const e=h.indexOf('</section>',k);if(e>-1){const z=e+'</section>'.length;h=h.slice(0,z)+cqSec()+h.slice(z)}}}return h};
})();
/*CQ-END*/
R=fromHash();rtBoot();if(document.getElementById('pzpm'))setTimeout(function(){render();rtAfter()},0);else{render();rtAfter()}
/* overlap effect for FAQ on service pages */
function ovSetup2(){document.querySelectorAll('#view .sp5>.sp6-f').forEach(f=>{if(f.parentElement.classList.contains('ov-wrap'))return;const prev=f.previousElementSibling;if(!prev)return;f.classList.add('ov-top','ov-sp');prev.classList.add('ov-under','ov-sp');const w=document.createElement('div');w.className='ov-wrap';prev.before(w);w.append(prev,f)});if(typeof ovPos==='function')ovPos()}
new MutationObserver(()=>requestAnimationFrame(ovSetup2)).observe(document.getElementById('view'),{childList:true});requestAnimationFrame(ovSetup2);

/* ===== unified line icons: replace text glyph arrows/crosses/checks with crisp thin SVG ===== */
(function(){const P={'↗':'M5 15L15 5M7 5h8v8','→':'M2.5 10h15M12.5 5l5 5-5 5','←':'M17.5 10h-15M7.5 5l-5 5 5 5','↓':'M10 2.5v15M5 12.5l5 5 5-5','✕':'M5 5l10 10M15 5L5 15','✓':'M3.5 10.5l4.2 4.2L16.5 5.5'};
const svg=g=>`<svg class="gi" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true"><path d="${P[g]}"/></svg>`;
const RX=/[↗→←↓✕✓]/;
function run(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!RX.test(n.textContent))return 2;const e=n.parentElement;if(!e||e.closest('script,style,textarea,option,.tk-s,svg,[contenteditable]'))return 2;return 1}});const L=[];let n;while(n=w.nextNode())L.push(n);
L.forEach(n=>{const t=n.textContent,f=document.createDocumentFragment();let buf='';for(const ch of t){if(P[ch]){if(buf){f.appendChild(document.createTextNode(buf));buf=''}const sp=document.createElement('span');sp.className='gw';sp.innerHTML=svg(ch);f.appendChild(sp)}else buf+=ch}if(buf)f.appendChild(document.createTextNode(buf));n.replaceWith(f)})}
let q=0;const go=()=>{q=0;run(document.body)};new MutationObserver(()=>{if(!q)q=requestAnimationFrame(go)}).observe(document.body,{childList:true,subtree:true,characterData:true});go()})();

/* stages: sequential progress fill on the bar above each step */
function stProg(){document.querySelectorAll('#view :is(ol.st2,ol.sp6-st):not([data-pg])').forEach(ol=>{ol.dataset.pg=1;const li=[...ol.children];if(!li.length)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){li.forEach(x=>x.classList.add('pg-d'));return}
let i=-1,t=0,vis=false;const D=1500;
const tick=()=>{if(!ol.isConnected||!vis){t=0;return}i++;if(i>=li.length){t=setTimeout(()=>{li.forEach(x=>x.classList.add('pg-r'));li.forEach(x=>x.classList.remove('pg-d','pg-c'));void ol.offsetWidth;li.forEach(x=>x.classList.remove('pg-r'));i=-1;t=setTimeout(tick,500)},1400);return}
if(i>0){li[i-1].classList.remove('pg-c');li[i-1].classList.add('pg-d')}li[i].classList.add('pg-c');t=setTimeout(()=>{li[i].classList.remove('pg-c');li[i].classList.add('pg-d');tick()},D)};
new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!vis){vis=true;if(!t)tick()}else if(!v){vis=false;clearTimeout(t);t=0;i=-1;li.forEach(x=>x.classList.remove('pg-d','pg-c'))}},{threshold:.35}).observe(ol)})}
new MutationObserver(()=>requestAnimationFrame(stProg)).observe(document.getElementById('view'),{childList:true});requestAnimationFrame(stProg);


function hxTkAdd(hx){if(hx.querySelector('.hxtk'))return;const q=hx.querySelector('.hqi');if(!q)return;const u=lang==='uk',L=u?'uk':'en';
const it=[[u?'Фіксатори арматури для будівництва':'Rebar spacers for construction','catalog','rebar'],[SRV[0][lang],'soon','0'],[SRV[1][lang],'soon','1'],[SRV[2]?SRV[2][lang]:(u?'Комплектація будівельних об’єктів':'Construction site supply'),'soon','2']]
.map(([w,g,a])=>`<button class="tk-i" data-go="${g}" data-a="${a}"><span class="tk-w"><span>${w}</span><span aria-hidden="true">${w} ↗</span></span></button>`).join('<i class="tk-s" aria-hidden="true">✦</i>')+'<i class="tk-s" aria-hidden="true">✦</i>';
const d=document.createElement('div');d.className='tk hxtk';d.setAttribute('role','region');d.setAttribute('aria-label',u?'Напрями':'What we do');
d.innerHTML=`<div class="tk-t"><div class="tk-r">${it}</div><div class="tk-r" aria-hidden="true">${it.replace(/<button /g,'<button tabindex="-1" ')}</div></div>`;q.after(d)}
/* mobile hero: rotating line moves below the form */
function hxRotMove(){if(innerWidth>760)return;const hx=document.querySelector('#view .hx');if(!hx)return;hxTkAdd(hx);if(hx.querySelector('.hx-rot'))return;const tw=hx.querySelector('.hxg-b .tw-l'),q=hx.querySelector('.hqi');if(!tw||!q)return;const d=document.createElement('p');d.className='hx-rot';d.setAttribute('aria-hidden','true');d.appendChild(tw);q.after(d)}
new MutationObserver(()=>requestAnimationFrame(hxRotMove)).observe(document.getElementById('view'),{childList:true});requestAnimationFrame(hxRotMove);

/* keep hyphenated words, units and phone numbers on one line */
(function(){const L='A-Za-zА-Яа-яІіЇїЄєҐґ’\'',RX=new RegExp(`[${L}0-9]+(?:[-‑/][${L}0-9]+)+|\\+?\\d[\\d ()\\-]{8,}\\d`,'g');
function nobr(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const e=n.parentElement;if(!e||e.closest('script,style,textarea,input,svg,.nb,[contenteditable],.tw-l,.st6 .w,.lf-ch'))return 2;return /[-/]|\d{3}/.test(n.textContent)?1:2}});const L2=[];let n;while(n=w.nextNode())L2.push(n);
L2.forEach(n=>{const t=n.textContent;RX.lastIndex=0;if(!RX.test(t))return;RX.lastIndex=0;const f=document.createDocumentFragment();let i=0,m;while(m=RX.exec(t)){if(m.index>i)f.appendChild(document.createTextNode(t.slice(i,m.index)));const s=document.createElement('span');s.className='nb';s.textContent=m[0];f.appendChild(s);i=m.index+m[0].length}if(i<t.length)f.appendChild(document.createTextNode(t.slice(i)));const pd=getComputedStyle(n.parentElement).display;if(/flex|grid/.test(pd)){const sw=document.createElement('span');sw.className='nbw';sw.appendChild(f);n.replaceWith(sw)}else n.replaceWith(f)})}
window.nobr=nobr;let q=0;const run=()=>{q=0;nobr(document.getElementById('view'));nobr(document.getElementById('foot'))};
new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(document.getElementById('view'),{childList:true});run()})();
ovSetup();rlUpd();tabSel();rvUpd();slDots();st6Upd();
addEventListener('hashchange',()=>{const n=fromHash();const hk=o=>o.p==='404'?'404:'+location.hash:o.p==='product'?'p-'+o.a:o.p==='post'?'b-'+o.a:o.p==='soon'?'soon-'+o.a:o.p==='pdf'?'pdf-'+o.a:o.p;const cur=hk(R),nx=hk(n);if(cur===nx)return;
const keep=n.p==='product'&&R.p==='product'&&String(R.a).split('-')[0]===String(n.a).split('-')[0];R=n;render();if(!keep)scrollTo(0,0)});

window.ICO_CP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
window.ICO_OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function dcBlock(){window.ICO_CP=window.ICO_CP||'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';const u=lang==='uk',cp=u?'Копіювати':'Copy',row=(href,txt,k)=>`<li><a href="${href}">${txt}</a><button type="button" class="dc-cp" data-cp="${txt}" aria-label="${cp} ${txt}" title="${cp}">${window.ICO_CP||''}</button></li>`;
const ms=[['WhatsApp','#25D366'],['Telegram','#229ED9'],['Viber','#7360F2']].map(([n,c])=>{const m=MSGR.find(x=>x[0]===n);return `<a class="dc-m" href="${m[1]}" target="_blank" rel="noopener" style="--mc:${c}">${m[2]}<span>${n}</span></a>`}).join('');
return `<div class="lf2-c"><span class="dc-l">${bx('lfC')}</span><div class="dc-ms">${ms}</div><ul class="dc">${row('mailto:plastiza.sale@gmail.com','plastiza.sale@gmail.com','Email')}</ul><div class="dc-ph">${PH.map(p=>`<a href="tel:${p.replace(/[^+\d]/g,'')}">${p}</a>`).join('')}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('.dc-cp');if(!b)return;e.preventDefault();const t=b.dataset.cp,done=()=>{b.classList.add('ok');b.innerHTML=ICO_OK;b.title=lang==='uk'?'Скопійовано':'Copied';clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');b.innerHTML=ICO_CP;b.title=lang==='uk'?'Копіювати':'Copy'},1600)};try{navigator.clipboard.writeText(t).then(done,()=>{fbCopy(t);done()})}catch(_){fbCopy(t);done()}});
function fbCopy(t){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}

function page404(){const u=lang==='uk';document.title=(u?'Сторінку не знайдено':'Page not found')+' — PLASTIZA';
return `<section class="e4"><div class="lfo" aria-hidden="true"><i></i></div><div class="e4-n" aria-hidden="true">404</div><div class="e4-c"><h1>${u?'Сторінку не знайдено':'Page not found'}</h1><p>${u?'Можливо, посилання застаріло або сторінку перенесли. Поверніться на головну або перегляньте каталог продукції.':'The link may be outdated or the page has moved. Go back to the homepage or browse the product catalog.'}</p><div class="e4-b"><button class="btn" data-go="home">${u?'На головну':'Back to homepage'} <span aria-hidden="true">→</span></button><button class="btn g" data-go="catalog" data-a="all">${u?'Каталог продукції':'Product catalog'}</button></div></div></section>`}

/* side menu v5 (reference: numbered list, pills, contacts) */
side=function(){const c=R.p,u=lang==='uk';let i=0;
const n=(g,l,a,cur,badge)=>`<button class="sm-i" data-go="${g}" ${a?`data-a="${a}"`:''} ${cur?'aria-current="page"':''}><i>${String(++i).padStart(2,'0')}</i><span>${l}</span>${badge?`<b>${badge}</b>`:''}</button>`;
const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
$('#side').innerHTML=`<div class="sm-h"><button class="sm-logo" data-go="home">PLASTIZA</button><button class="sm-x" id="close" aria-label="${u?'Закрити меню':'Close menu'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<nav class="sm-n" aria-label="${u?'Головне меню':'Main menu'}">${n('home',t('home'),'',c==='home')}${n('catalog',v4('menuProd'),'all',c==='catalog'||c==='product')}${n('about',t('about'),'',c==='about')}${n('oem',t('oem'),'',c==='oem'||c==='soon')}${n('pdf',u?'Каталог PDF':'PDF catalog','desk',c==='pdf','PDF')}${n('delivery',u?'Доставка та оплата':'Delivery & payment','',c==='delivery')}${n('faq',t('faq'),'',c==='faq')}${n('blog',t('blog'),'',c==='blog'||c==='post')}${n('contacts',t('contacts'),'',c==='contacts')}</nav>
<div class="sm-c"><div class="sm-lg" role="group" aria-label="Language"><button data-l="uk" aria-pressed="${u}">ua</button><button data-l="en" aria-pressed="${!u&&!window.PZDE}">en</button>${window.PZDE||window.PZDE_PUB?`<button data-l="de" aria-pressed="${!!window.PZDE}">de</button>`:''}</div><div class="sm-th" role="group" aria-label="${u?'Тема':'Theme'}"><button data-thm="light" aria-pressed="${!dark}" aria-label="${u?'Світла тема':'Light theme'}">${SUN}</button><button data-thm="dark" aria-pressed="${dark}" aria-label="${u?'Темна тема':'Dark theme'}">${MOON}</button></div></div>
<div class="sm-k"><div class="sm-kh">[ ${u?'Контакти':'Contacts'} ]</div><div class="sm-r"><span>Email</span><a href="mailto:plastiza.sale@gmail.com">plastiza.sale@gmail.com</a></div><div class="sm-r sm-rv"><span>${u?'Телефони':'Phones'}</span><div>${PH.map(p=>`<a href="tel:${p.replace(/[^+\d]/g,'')}">${p}</a>`).join('')}</div></div><div class="sm-r sm-rm"><span>${u?'Месенджери':'Messengers'}</span><div class="sm-ms">${[['WhatsApp','#25D366'],['Telegram','#229ED9'],['Viber','#7360F2']].map(([nm,cl])=>{const m=MSGR.find(x=>x[0]===nm);return `<a class="sm-m" href="${m[1]}" target="_blank" rel="noopener" style="--mc:${cl}" aria-label="${nm}" title="${nm}">${m[2]}</a>`}).join('')}</div></div><div class="sm-r sm-rv"><span>${u?'Адреси':'Offices'}</span><div>${AD.map(a=>`<p>${a[u?0:1]}</p>`).join('')}</div></div><div class="sm-r sm-rv"><span>${u?'Графік':'Hours'}</span><div>${HOURS.map(h=>`<p>${h[u?0:1]}</p>`).join('')}</div></div></div>
<p class="sm-d">${t('tag')}</p>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-thm]');if(!b)return;root.dataset.theme=b.dataset.thm;try{ls.s('theme',b.dataset.thm)}catch(_){}document.querySelectorAll('[data-thm]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.thm===b.dataset.thm))});
function smThm(){const d=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;document.querySelectorAll('[data-thm]').forEach(x=>x.setAttribute('aria-pressed',(x.dataset.thm==='dark')===d))}
new MutationObserver(smThm).observe(root,{attributes:true,attributeFilter:['data-theme']});try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',smThm)}catch(_){}
side();

/*FIXJS1-START*/
/* 28.10: швидкий зв’язок — вибір країни в списку телефонних кодів більше не закриває панель */
(function(){if(typeof qc!=='function')return;
 document.addEventListener('click',e=>{const t=e.target;window.__qcX=!!(t.closest&&t.closest('[data-qc-x],#qcb'));if(t.closest&&t.closest('#phdd,#phdscrim,.phd-scrim,.phc'))window.__qcKeep=Date.now()},true);
 document.addEventListener('pointerdown',e=>{const t=e.target;if(t.closest&&t.closest('#phdd,#phdscrim,.phd-scrim'))window.__qcKeep=Date.now()},true);
 const _qc=qc;qc=function(open){if(!open&&!window.__qcX){const dd=document.getElementById('phdd'),f=document.activeElement,inp=f&&f.closest&&f.closest('#qcp')&&/^(INPUT|TEXTAREA)$/.test(f.tagName);
  if(Date.now()-(window.__qcKeep||0)<700||dd||inp){try{qcY=scrollY}catch(_){}return}}window.__qcX=false;return _qc.apply(this,arguments)}})();
/*FIXJS1-END*/
/*FIXJS2-START*/
/* відео першого екрана вмикається після завантаження сторінки — не гальмує показ */
(function(){const go=()=>{if(navigator.connection&&navigator.connection.saveData)return;document.querySelectorAll('video[data-src]').forEach(v=>{if(v.dataset.on)return;v.dataset.on=1;v.preload='auto';v.src=v.dataset.src;const p=v.play();if(p&&p.catch)p.catch(()=>{})})};
 const sched=()=>{const ric=window.requestIdleCallback;if(ric)ric(go,{timeout:2500});else setTimeout(go,300)};
 if(document.readyState==='complete')setTimeout(sched,400);else addEventListener('load',()=>setTimeout(sched,400));
 new MutationObserver(()=>{if(document.readyState==='complete')sched()}).observe(document.getElementById('view'),{childList:true})})();
/*FIXJS2-END*/
/*FIXJS4-START*/
/* 29.10: код країни в полях телефону — за країною відвідувача (визначає сервер за IP);
   невідомо / прихована / помилка — український. Запам’ятовується на сесію. */
(function(){if(typeof ccEnhance!=='function'||typeof PCC==='undefined')return;
 const ok=c=>c&&PCC.some(x=>x[0]===c);let CC=null;try{CC=sessionStorage.getItem('pzcc')}catch(_){}
 const apply=()=>{if(!ok(CC)||CC==='UA')return;document.querySelectorAll('.phw input[data-cc="UA"]').forEach(el=>{if(!el.value&&!el.dataset.ccg&&document.activeElement!==el){el.dataset.ccg=1;ccSet(el,CC)}})};
 new MutationObserver(()=>{if(CC)requestAnimationFrame(apply)}).observe(document.body,{childList:true,subtree:true});
 if(CC)apply();
 else{const go=()=>fetch('/api/page?geo=1',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>{CC=ok(j.cc)?j.cc:'UA';try{sessionStorage.setItem('pzcc',CC)}catch(_){}apply()}).catch(()=>{CC='UA'});
  if(/^(localhost|127\.)/.test(location.hostname)||location.protocol==='file:'||/claude/.test(location.hostname)){CC='UA';return}
  (window.requestIdleCallback||setTimeout)(go,{timeout:3000})}
})();
/*FIXJS4-END*/
/*FIXJS5-START*/
/* 29.10: обкладинки статей — фото (не вирізаний товар з прозорим фоном) розтягується на весь блок */
(function(){const isPh=s=>!!s&&!/\/assets\/img\/products\//.test(s)&&!/^data:/.test(s);
 const run=()=>document.querySelectorAll('#view :is(.pa-c,.bc-c,.bc2-c)>img').forEach(i=>{const c=i.parentElement,ph=isPh(i.getAttribute('src'));if(c.classList.contains('is-ph')!==ph)c.classList.toggle('is-ph',ph)});
 let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;run()})}).observe(document.getElementById('view'),{childList:true,subtree:true});run()})();
/*FIXJS5-END*/
/*FIXJS7-START*/
/* 29.10: «Гортайте ↓» — натискається й прокручує до наступного блоку: його верхній край стає верхом екрана */
(function(){
 const nextOf=c=>{let el=c.closest('.st6')||c.closest('section,.bd');while(el&&el.id!=='view'&&el!==document.body){let n=el.nextElementSibling;while(n&&!n.getBoundingClientRect().height)n=n.nextElementSibling;if(n)return n;el=el.parentElement}return null};
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.st6-c');if(!c)return;e.preventDefault();
  try{window.__pzTailNow&&window.__pzTailNow()}catch(_){}
  const t=nextOf(c);if(!t)return;const top=()=>Math.round(t.getBoundingClientRect().top+scrollY);
  scrollTo({top:top(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  /* після прокрутки — точне вирівнювання (блоки вище могли змінити висоту) */
  let k=0;const fix=()=>{const d=t.getBoundingClientRect().top;if(Math.abs(d)>2&&k++<3){scrollTo({top:scrollY+d,behavior:'auto'})}};
  if('onscrollend' in window)addEventListener('scrollend',fix,{once:true});setTimeout(fix,1100)});
 document.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('.st6-c');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();c.click()}});
 const a11y=()=>document.querySelectorAll('.st6-c:not([tabindex])').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button')});
 new MutationObserver(()=>requestAnimationFrame(a11y)).observe(document.getElementById('view'),{childList:true,subtree:true});a11y();
})();
/*FIXJS7-END*/
/*SYNC-START*/
/* ===================== Синхронізація з адмінкою + SEO-адреси =====================
   window.PZ_DATA підставляє сервер (api/page.js) з бази: товари, статті, FAQ, бігучий рядок,
   контакти, тексти сторінок, SEO. Без нього сайт працює на вбудованих даних.
   Адреси: UA — /fiksator-nastyl, EN — /en/slab-chair-nastil. У превʼю (claude.ai, file://) — #/шлях. */
/*ROUTES-START*/
/* ===== SEO-адреси сторінок (спільний код: сайт, сервер, адмінка) =====
   Українська версія — без префікса, англійська — під /en.
   R = {p, a} — внутрішній маршрут сайту; D — дані (товари, статті, перевизначення slug-ів і мета з адмінки). */
function rtPages(){return {
 home:['','',''],catalog:['katalog','catalog','katalog'],cat_rebar:['fiksatory-armatury','rebar-spacers','abstandhalter-bewehrung'],cat_form:['fiksatory-dlia-opalubky','formwork-accessories','schalungszubehoer'],
 oem:['posluhy','services','leistungen'],srv0:['lyttia-plastyku','injection-molding','kunststoffspritzguss'],srv1:['vyhotovlennia-presform','mold-making','werkzeugbau'],srv2:['komplektatsiia-obiektiv','construction-supply','baustellenversorgung'],
 about:['vyrobnytstvo','production','produktion'],delivery:['dostavka','delivery','lieferung'],contacts:['kontakty','contacts','kontakt'],faq:['pytannia-vidpovidi','faq','faq'],blog:['blog','blog','blog'],
 pdf:['katalog-pdf','pdf-catalog','katalog-pdf'],pdfm:['katalog-pdf-mobilnyi','pdf-catalog-mobile','katalog-pdf-mobil']}}
function rtPageNames(){const N={home:['Головна','Home','Startseite'],catalog:['Каталог','Catalog','Katalog'],cat_rebar:['Фіксатори арматури','Rebar spacers','Abstandhalter für Bewehrung'],cat_form:['Фіксатори для опалубки','Formwork accessories','Schalungszubehör'],oem:['Послуги','Services','Leistungen'],srv0:['Лиття пластикових виробів','Plastic injection molding','Kunststoffspritzguss'],srv1:['Виготовлення пресформ','Mold making','Werkzeugbau'],srv2:['Комплектація будівельних об’єктів','Construction site supply','Baustellenversorgung'],about:['Виробництво','Production','Produktion'],delivery:['Доставка','Delivery','Lieferung'],contacts:['Контакти','Contacts','Kontakt'],faq:['Питання-відповіді','FAQ','FAQ'],blog:['Блог','Blog','Blog'],pdf:['PDF-каталог (ПК)','PDF catalog (desktop)','PDF-Katalog (Desktop)'],pdfm:['PDF-каталог (мобільний)','PDF catalog (mobile)','PDF-Katalog (mobil)']};if(rtDE())for(const k in N)N[k]=[N[k][0],N[k][2]||N[k][1],N[k][2]];return N}
function rtProdSlugs(){return {1:['fiksator-nastyl','slab-chair-nastil','flaechenabstandhalter-nastil'],2:['fiksator-stiika','rebar-chair-stiika','bewehrungsbock-stiika'],3:['fiksator-zirochka','star-spacer-zirochka','radabstandhalter-zirochka'],4:['fiksator-zashchipka','clip-spacer-zashchipka','clip-abstandhalter-zashchipka'],5:['fiksator-zasuvka','slide-spacer-zasuvka','schiebe-abstandhalter-zasuvka'],6:['fiksator-konus','cone-spacer-konus','schalungskonus-konus'],7:['korok-yalynka','fir-tree-plug','tannenbaumstopfen'],8:['fiksator-korok','formwork-plug-korok','verschlussstopfen-korok'],9:['dystantsiina-truba','spacer-tube','distanzrohr']}}
function rtPostSlugs(){return {1:['yak-obraty-fiksator-armatury','how-to-choose-rebar-spacer'],2:['zakhysnyi-shar-betonu','concrete-cover'],3:['lyttia-pid-tyskom','injection-molding-process'],4:['presforma-pid-vash-vyrib','custom-mold-checklist'],5:['korky-i-konusy-dlia-opalubky','formwork-plugs-and-cones']}}
/* німецькі адреси статей (id → slug); якщо статті тут немає — адреса з німецької назви */
function rtDePostSlugs(){return {"1":"abstandhalter-fuer-bewehrung-richtig-waehlen","2":"betondeckung","3":"kunststoffspritzguss-ablauf","4":"spritzgiesswerkzeug-nach-kundenvorgabe","5":"schalungskonen-stopfen-und-distanzrohre","6":"abstandhalter-fuer-fundamentplatten","7":"bewehrung-von-ortbetondecken","8":"radabstandhalter-zirochka-fuer-waende-und-stuetzen","9":"abstandhalter-fuer-bewehrung-richtig-berechnen","10":"kunststoff-abstandhalter-ziegel-oder-metallboecke","11":"lohnspritzguss-in-der-ukraine","12":"kunststoffspritzguss-nach-kundenvorgabe-in-lwiw","13":"werkzeugbau-fuer-kunststoffspritzguss","14":"eigenes-kunststoffprodukt-ohne-eigene-fabrik","15":"kunststoff-importteile-ersetzen","16":"werkzeugreparatur-und-modernisierung","17":"baustellenversorgung","18":"abstandhalter-grosshandel-vom-hersteller","19":"estrichbewehrung","20":"bewehrung-von-streifenfundamenten","21":"kunststoffteile-nach-muster","22":"spritzguss-in-kleinserie","23":"kunststoffgehaeuse-nach-mass-fuer-elektronik-und-geraete","24":"bewehrung-von-ortbetontreppen","25":"bewehrung-von-schwimmbecken-aus-beton","26":"bewehrung-von-schutzraeumen-aus-ortbeton","27":"abstandhalter-fuer-fertigteilwerke","28":"welcher-kunststoff-fuer-den-spritzguss","29":"kunststoff-abstandhalter-fuer-europa"}}
/* німецька версія: у браузері (і на сервері під час рендеру) PZDE=1 — внутрішня мова 'en' показується як німецька за адресою /de */
function rtDE(){try{return !!globalThis.PZDE}catch(_){return false}}
/* транслітерація за постановою КМУ №55 (2010) */
function rtSlugify(s){s=String(s==null?'':s).toLowerCase().replace(/[«»“”"'’ʼ`]/g,'');
 const M={а:'a',б:'b',в:'v',г:'h',ґ:'g',д:'d',е:'e',є:'ie',ж:'zh',з:'z',и:'y',і:'i',ї:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ь:'',ю:'iu',я:'ia',ы:'y',э:'e',ё:'io',ъ:'',ä:'ae',ö:'oe',ü:'ue',ß:'ss'},S={є:'ye',ї:'yi',й:'y',ю:'yu',я:'ya'};
 let o='';for(let i=0;i<s.length;i++){const c=s[i],st=i===0||!/[а-яіїєґa-z0-9]/.test(s[i-1]);if(c==='з'&&s[i+1]==='г'){o+='zgh';i++;continue}o+=st&&S[c]?S[c]:(M[c]!=null?M[c]:c)}
 return o.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').replace(/-{2,}/g,'-').slice(0,80)}
function rtLi(L){return L==='en'?1:L==='de'?2:0}
function rtPageSlug(id,L,D){const o=D&&D.slugs&&D.slugs[id];const v=o&&o[L];return v!=null&&v!==''?String(v):rtPages()[id][rtLi(L)]}
function rtProdBase(p,L){if(p.slug&&p.slug[L])return p.slug[L];const d=rtProdSlugs()[p.id];if(d)return d[rtLi(L)];const n=p.n&&(p.n[L]||p.n.uk);return rtSlugify(n)||('product-'+p.id)}
function rtSizeSlug(v,L){const s=Array.isArray(v[0])?v[0][1]||v[0][0]:v[0];return rtSlugify(s)}
function rtProdSlug(p,vi,L){const b=rtProdBase(p,L);if(!vi)return b;const v=p.v&&p.v[vi];return v?b+'-'+rtSizeSlug(v,L):b}
function rtPostSlug(po,L){if(po.slug&&po.slug[L])return po.slug[L];if(L==='de'){const g=rtDePostSlugs()[po.id];if(g)return g}const d=rtPostSlugs()[po.id];if(d&&d[rtLi(L)])return d[rtLi(L)];if(L==='de'){const t=po.t&&po.t[1];return rtSlugify(rtDE()?t:'')||('post-'+po.id)}const t=po.t&&(po.t[rtLi(L)]||po.t[0]);return rtSlugify(t)||('post-'+po.id)}
/* R → ключ сторінки (для SEO, slug-ів і адмінки) */
function rtKey(R){if(!R)return 'home';const p=R.p,a=R.a;
 if(p==='home')return 'home';if(p==='catalog'){const c=a&&a.cat||a;return c==='rebar'?'cat_rebar':c==='form'?'cat_form':'catalog'}
 if(p==='soon')return 'srv'+(+a||0);if(p==='pdf')return a==='mob'?'pdfm':'pdf';
 if(p==='product'){const s=String(a).split('-');return 'p'+s[0]+'-'+(+s[1]||0)}
 if(p==='post')return 'b'+a;return p}
function rtFromKey(k){const m={home:{p:'home'},catalog:{p:'catalog',a:'all'},cat_rebar:{p:'catalog',a:'rebar'},cat_form:{p:'catalog',a:'form'},pdf:{p:'pdf',a:'desk'},pdfm:{p:'pdf',a:'mob'},blog:{p:'blog'}};
 if(m[k])return m[k];let x;if((x=/^srv(\d+)$/.exec(k)))return {p:'soon',a:x[1]};if((x=/^p(\d+)-(\d+)$/.exec(k)))return {p:'product',a:x[1]+'-'+x[2]};if((x=/^b(.+)$/.exec(k)))return {p:'post',a:x[1]};return {p:k}}
function rtPath(R,L,D){if(L==='en'&&rtDE())L='de';return rtPathX(R,L,D)}
function rtPathX(R,L,D){const pre=L==='en'?'/en':L==='de'?'/de':'',k=rtKey(R);let s;
 if(/^p\d+-\d+$/.test(k)){const [id,vi]=k.slice(1).split('-').map(Number),p=(D&&D.prods||[]).find(x=>x.id==id);s=p?rtProdSlug(p,vi,L):'product-'+id}
 else if(k[0]==='b'&&k!=='blog'){const po=(D&&D.posts||[]).find(x=>String(x.id)===String(R.a));s=rtPageSlug('blog',L,D)+'/'+(po?rtPostSlug(po,L):R.a)}
 else if(rtPages()[k])s=rtPageSlug(k,L,D);else s='';
 return s?pre+'/'+s:(pre||'/')}
/* усі сторінки сайту (для sitemap і SEO-таблиці в адмінці) */
function rtAll(D){const out=Object.keys(rtPages()).map(k=>({k,R:rtFromKey(k)}));
 (D&&D.prods||[]).filter(p=>p.on!==false).forEach(p=>(p.v||[]).forEach((v,vi)=>out.push({k:'p'+p.id+'-'+vi,R:{p:'product',a:p.id+'-'+vi}})));
 (D&&D.posts||[]).filter(p=>p.st!=='draft').forEach(p=>out.push({k:'b'+p.id,R:{p:'post',a:String(p.id)}}));return out}
/* шлях → {L,R,k}; null — сторінки не існує */
function rtIndex(D){const ix={};rtAll(D).forEach(x=>['uk','en','de'].forEach(L=>{ix[rtPathX(x.R,L,D)]={L,R:x.R,k:x.k}}));return ix}
function rtParse(path,D,IX){path=String(path||'/').split(/[?#]/)[0];try{path=decodeURIComponent(path)}catch(_){}path=path.toLowerCase().replace(/\/{2,}/g,'/');if(path.length>1)path=path.replace(/\/+$/,'');if(!path)path='/';
 const ix=IX||rtIndex(D),r=ix[path]||null;return r&&r.L==='de'&&rtDE()?{L:'en',R:r.R,k:r.k}:r}
/* ціна для мета: 1.728 → 1,728 (UA) */
function rtPrice(v,L){const s=String(v==null?'':v);return L==='en'&&!rtDE()?s:s.replace('.',',')}
function rtCut(s,n){s=String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;const c=s.slice(0,n-1);return c.slice(0,Math.max(c.lastIndexOf(' '),n-25)).replace(/[,.;:—–-]+$/,'')+'…'}
/* ключові слова для опису товару в Google і підпису до фото */
function rtProdKw(id,L){const K={1:['фіксатор для фундаменту на ґрунт, пісок, щебінь і плівку','rebar support for foundations on soil, sand or film','Abstandhalter für Fundamente auf Erdreich, Sand, Schotter und Folie'],2:['фіксатор-стільчик для плит перекриття та стяжки','rebar chair for slabs and screeds','Bewehrungsbock für Geschossdecken und Estrich'],3:['фіксатор-колесо для стін і колон','wheel spacer for walls and columns','Radabstandhalter für Wände und Stützen'],4:['фіксатор захисного шару для плит перекриття','clip spacer for slab concrete cover','Clip-Abstandhalter für die Betondeckung von Decken'],5:['фіксатор для важкої арматури на бетонній основі','heavy-duty rebar spacer for concrete bases','Abstandhalter für schwere Bewehrung auf Betonuntergrund'],6:['конус для опалубки на трубку ПВХ 22 мм','formwork cone for 22 mm PVC tube','Schalungskonus für PVC-Distanzrohr 22 mm'],7:['заглушка для отворів в опалубці','fir-tree plug for formwork holes','Tannenbaumstopfen für Löcher in der Schalung'],8:['корок-заглушка для отворів в опалубці та бетонних стінах','plug for tie holes in formwork and concrete walls','Verschlussstopfen für Ankerlöcher in Schalung und Betonwänden'],9:['дистанційна трубка ПВХ і П/Е для стяжного гвинта опалубки','PVC/PE spacer tube for formwork tie rods','Distanzrohr aus PVC/PE für Schalungsanker']};const k=K[id];return k?k[L==='de'||L==='en'&&rtDE()?2:L==='en'?1:0]:''}
/* мета за замовчуванням + перевизначення з адмінки (D.seo[key][L] = {t,d}) */
function rtMeta(R,L,D){if(L==='de')return rtDE()?rtMeta(R,'en',D):{t:'PLASTIZA',d:''};const k=rtKey(R),u=L!=='en',G=!u&&rtDE(),B=' | PLASTIZA';let t='',d='';
 const DEF={
  home:[['Виробництво пластикових деталей і фіксаторів арматури'+B,'ТОВ «Пластіза» — український виробник пластикових деталей: фіксатори арматури, елементи опалубки, лиття пластику під тиском на замовлення, пресформи. Ціни від виробника, доставка по Україні та в ЄС.'],['Plastic parts manufacturer: rebar spacers and injection molding'+B,'PLASTIZA is a Ukrainian manufacturer of plastic rebar spacers and formwork accessories. Custom injection molding and mold making. Factory prices, delivery across Ukraine and the EU.']],
  catalog:[['Каталог фіксаторів арматури та комплектуючих для опалубки'+B,'Пластикові фіксатори арматури «Настил», «Стійка», «Зірочка», «Защіпка», «Засувка», конуси, корки й дистанційні труби для опалубки. Ціни та фасування від виробника.'],['Rebar spacers and formwork accessories catalog'+B,'Slab chairs, rebar chairs, star and clip spacers, cones, plugs and spacer tubes for formwork. Manufacturer prices and pack sizes.']],
  cat_rebar:[['Пластикові фіксатори арматури від виробника — ціна, опт'+B,'Фіксатори захисного шару бетону для фундаменту, плит перекриття, стін і колон: «Настил», «Стійка», «Зірочка», «Защіпка», «Засувка». Опт від 100 шт, ціни від виробника.'],['Plastic rebar spacers and chairs from the manufacturer'+B,'Plastic rebar spacers for concrete cover: slab chairs, rebar chairs, star, clip and slide spacers. Packs from 100 pcs at manufacturer prices.']],
  cat_form:[['Комплектуючі для опалубки: конуси, корки, труби ПВХ'+B,'Конуси, корки-заглушки та дистанційні труби ПВХ і П/Е для опалубки від виробника. Захист стяжних гвинтів, герметизація отворів, ціни та фасування.'],['Formwork accessories: cones, plugs, PVC spacer tubes'+B,'Cones, plugs and PVC/PE spacer tubes for formwork from the manufacturer. Tie protection and hole sealing, prices and pack sizes.']],
  oem:[['Послуги лиття пластику під тиском і виготовлення пресформ'+B,'Контрактне виробництво пластикових виробів у Львові: лиття пластику під тиском на замовлення від прототипу до серії, виготовлення пресформ і комплектація об’єктів.'],['Plastic injection molding and mold making services in Ukraine'+B,'Contract manufacturing of plastic parts in Lviv, Ukraine: custom injection molding from prototype to series, mold making and construction site supply.']],
  srv0:[['Лиття пластику під тиском на замовлення у Львові'+B,'Виготовлення пластикових деталей литтям під тиском за вашими кресленнями: від пробної партії до великих тиражів. Підбір матеріалу, контроль якості, доставка.'],['Custom plastic injection molding'+B,'Injection molding to your drawings, from trial runs to large volumes. Material selection, quality control and delivery.']],
  srv1:[['Виготовлення пресформ для лиття пластику у Львові'+B,'Проєктування та виготовлення прес-форм для лиття пластмас під тиском під ваш виріб, ремонт і доопрацювання пресформ. Для вашого підприємства або лиття в нас.'],['Injection mold making in Ukraine'+B,'Design and manufacturing of injection molds for your part, plus mold repair and rework. Run the mold at your plant or mold with us in Lviv.']],
  srv2:[['Комплектація будівельних об’єктів: фіксатори й опалубка'+B,'Постачання будматеріалів на об’єкт за вашою специфікацією: фіксатори арматури, комплектуючі для опалубки та супутні матеріали одним замовленням, доставка по Україні.'],['Construction site supply'+B,'Rebar spacers, formwork accessories and building materials delivered to your site in one order.']],
  about:[['Виробництво пластикових виробів і фіксаторів у Львові'+B,'Власне виробництво повного циклу у Львові: пресформи, лиття пластику під тиском на термопластавтоматах, контроль якості та відвантаження фіксаторів арматури.'],['Plastic parts manufacturing plant in Lviv, Ukraine'+B,'Full-cycle in-house production in Lviv: molds, injection molding, quality control and shipping of rebar spacers and plastic parts.']],
  delivery:[['Доставка фіксаторів арматури по Україні та в ЄС'+B,'Доставка Новою поштою, Укрпоштою та перевізниками по Україні й у країни Європи. Самовивіз зі складів у Львові та Києві, оплата для юросіб і ФОП.'],['Delivery across Ukraine and the EU'+B,'Shipping by Nova Post, Ukrposhta and freight carriers across Ukraine and to Europe. Pickup in Lviv and Kyiv, payment terms for businesses.']],
  contacts:[['Контакти — офіси у Львові та Києві'+B,'Телефони, email і адреси офісів ТОВ «Пластіза» у Львові та Києві. Зв’яжіться з менеджером, щоб отримати розрахунок вартості.'],['Contacts — offices in Lviv and Kyiv'+B,'Phones, email and office addresses of PLASTIZA in Lviv and Kyiv. Contact a manager for a quote.']],
  faq:[['Питання та відповіді про фіксатори й лиття пластику'+B,'Відповіді на часті питання: як обрати фіксатор арматури, мінімальна партія, виготовлення пресформ, доставка та оплата.'],['FAQ about rebar spacers and injection molding'+B,'Answers to common questions: choosing a rebar spacer, minimum order, mold making, delivery and payment.']],
  blog:[['Блог про фіксатори арматури та лиття пластику'+B,'Корисні статті про фіксатори арматури, захисний шар бетону, елементи опалубки, лиття пластику та пресформи.'],['Blog about rebar spacers and injection molding'+B,'Useful articles on rebar spacers, concrete cover, formwork accessories, plastic injection molding and molds.']],
  pdf:[['PDF-каталог продукції'+B,'Завантажте PDF-каталог фіксаторів арматури та елементів опалубки з цінами й фасуванням.'],['PDF product catalog'+B,'Download the PDF catalog of rebar spacers and formwork accessories with prices and pack sizes.']],
  pdfm:[['PDF-каталог для телефона'+B,'Мобільна версія PDF-каталогу фіксаторів арматури та елементів опалубки.'],['PDF catalog for phones'+B,'Mobile version of the PDF catalog of rebar spacers and formwork accessories.']],
  '404':[['Сторінку не знайдено'+B,''],['Page not found'+B,'']]};
 if(DEF[k]){[t,d]=G?(rtDeMeta()[k]||DEF[k][1]):DEF[k][u?0:1]}
 else if(/^p\d+-\d+$/.test(k)){const [id,vi]=k.slice(1).split('-').map(Number),p=(D&&D.prods||[]).find(x=>x.id==id);if(p&&p.v[vi]){const v=p.v[vi],nm=p.n[L]||p.n.uk,sz=Array.isArray(v[0])?v[0][u?0:1]:v[0],un=p.u==='m'?(u?'м':'m'):(u?'шт':'pc');
   t=u?`${nm} ${sz} — ціна від ${rtPrice(v[1],L)} грн${B}`:G?`${nm} ${sz} — Preis ab ${rtPrice(v[1],L)} UAH${B}`:`${nm} ${sz} — from ${rtPrice(v[1],L)} UAH${B}`;
   const kw=rtProdKw(p.id,L);d=rtCut(G?`${nm} ${sz}${kw?' — '+kw:''}. Vom Hersteller: ${rtPrice(v[1],L)} UAH/${p.u==='m'?'m':'Stk.'}, ${v[2]||'—'} ${p.u==='m'?'m':'Stk.'} pro Verpackungseinheit. ${p.d&&p.d.en||''}`:u?`${nm} ${sz}${kw?' — '+kw:''}. Від виробника: ${rtPrice(v[1],L)} грн/${un}, ${v[2]||'—'} ${un} в упаковці. ${p.d&&p.d.uk||''}`:`${nm} ${sz}${kw?' — '+kw:''}. From the manufacturer: ${v[1]} UAH/${un}, ${v[2]||'—'} ${un} per pack. ${p.d&&p.d.en||''}`,160)}}
 else if(k[0]==='b'){const po=(D&&D.posts||[]).find(x=>String(x.id)===String(R.a));if(po){const i=u?0:1,tt=po.t[i]||po.t[0];t=(tt+B).length<=68?tt+B:tt;d=rtCut(po.e&&(po.e[i]||po.e[0]),160)}}
 const o=D&&D.seo&&D.seo[k]&&D.seo[k][L];if(o){if(o.t)t=o.t;if(o.d)d=o.d}
 return {t:t||'PLASTIZA',d:d||''}}
/* мета німецької версії за замовчуванням (заголовок, опис) */
function rtDeMeta(){return {"404":["Seite nicht gefunden | PLASTIZA",""],"home":["Abstandhalter Bewehrung & Spritzguss vom Hersteller | PLASTIZA","Ukrainischer Hersteller von Kunststoff-Abstandhaltern und Schalungszubehör. Spritzguss und Werkzeugbau. Werkspreise, Lieferung weltweit außer Russland/Belarus."],"catalog":["Katalog: Abstandhalter Bewehrung & Schalungszubehör | PLASTIZA","Flächenabstandhalter, Bewehrungsböcke, Rad- und Clip-Abstandhalter, Konen, Stopfen und Distanzrohre für die Schalung. Herstellerpreise und Verpackungseinheiten."],"cat_rebar":["Kunststoff-Abstandhalter für Bewehrung vom Hersteller | PLASTIZA","Abstandhalter für die Betondeckung: Flächenabstandhalter, Bewehrungsböcke, Rad-, Clip- und Schiebe-Abstandhalter. VE ab 100 Stk. zu Herstellerpreisen."],"cat_form":["Schalungszubehör: Konen, Stopfen, PVC-Distanzrohre | PLASTIZA","Konen, Stopfen und Distanzrohre aus PVC/PE für die Schalung vom Hersteller. Schutz der Spannstäbe, Verschluss von Ankerlöchern, Preise und VE."],"oem":["Kunststoffspritzguss & Werkzeugbau in der Ukraine | PLASTIZA","Lohnfertigung von Kunststoffteilen in Lwiw, Ukraine: Spritzguss nach Kundenvorgabe vom Prototyp bis zur Serie, Werkzeugbau und Baustellenversorgung."],"srv0":["Kunststoffspritzguss nach Kundenvorgabe | PLASTIZA","Lohnspritzguss nach Ihren Zeichnungen, von der Musterserie bis zur Großserie. Werkstoffauswahl, Qualitätskontrolle und Lieferung."],"srv1":["Werkzeugbau: Spritzgießwerkzeuge aus der Ukraine | PLASTIZA","Konstruktion und Bau von Spritzgießwerkzeugen für Ihr Teil, Werkzeugreparatur und -änderung. Einsatz in Ihrem Werk oder Spritzguss bei uns in Lwiw."],"srv2":["Baustellenversorgung aus einer Hand | PLASTIZA","Abstandhalter, Schalungszubehör und Baustoffe mit einer Bestellung direkt auf Ihre Baustelle geliefert."],"about":["Produktionswerk für Kunststoffteile in Lwiw, Ukraine | PLASTIZA","Eigene Produktion mit vollem Fertigungszyklus in Lwiw: Werkzeugbau, Spritzguss, Qualitätskontrolle und Versand von Abstandhaltern und Kunststoffteilen."],"delivery":["Lieferung in die Ukraine und weltweit | PLASTIZA","Versand per Nova Post, Ukrposhta und Spedition in die Ukraine und weltweit, außer nach Russland und Belarus. Abholung in Lwiw und Kyjiw, Zahlung für Firmen."],"contacts":["Kontakt — Büros in Lwiw und Kyjiw | PLASTIZA","Telefon, E-Mail und Büroadressen von PLASTIZA in Lwiw und Kyjiw. Fordern Sie bei unserem Vertrieb ein Angebot an."],"faq":["FAQ: Abstandhalter Bewehrung & Kunststoffspritzguss | PLASTIZA","Antworten auf häufige Fragen: Auswahl des Abstandhalters, Mindestbestellmenge, Werkzeugbau, Lieferung und Zahlung."],"blog":["Blog: Abstandhalter, Schalung & Kunststoffspritzguss | PLASTIZA","Fachartikel zu Abstandhaltern für Bewehrung, Betondeckung, Schalungszubehör, Kunststoffspritzguss und Spritzgießwerkzeugen."],"pdf":["Produktkatalog als PDF | PLASTIZA","Laden Sie den PDF-Katalog mit Abstandhaltern für Bewehrung und Schalungszubehör inklusive Preisen und Verpackungseinheiten herunter."],"pdfm":["PDF-Katalog für Smartphones | PLASTIZA","Mobile Version des PDF-Katalogs mit Abstandhaltern für Bewehrung und Schalungszubehör."]}}
/*ROUTES-END*/

function rtPM(){try{return /^https?:$/.test(location.protocol)&&!/claude|anthropic/.test(location.hostname)}catch(_){return false}}
var RT_IX,RT_SEO,RT_SL,CTR,TXC; /* без ініціалізації: rtBoot() заповнює їх раніше, ніж виконується цей рядок */
function rtD(){return {prods:P,posts:POSTS,slugs:RT_SL||{},seo:RT_SEO||{}}}
function rtIx(){return RT_IX||(RT_IX=rtIndex(rtD()))}
function rtNorm(){if(R.p==='catalog')return {p:'catalog',a:F.cat&&F.cat!=='all'?F.cat:'all'};if(R.p==='product'){const s=String(R.a).split('-');return {p:'product',a:s[0]+'-'+(+s[1]||0)}}return R}
function rtHere(){return rtPath(rtNorm(),lang,rtD())}
function rtAbs(path){try{return rtPM()?location.origin+path:'https://plastiza.org'+path}catch(_){return path}}
function rtAbsP(id){return rtAbs(rtPath({p:'product',a:id+'-0'},lang,rtD()))}
function rtCat(){if(R.p==='catalog'){const c=R.a&&R.a.cat||R.a;F.cat=c==='rebar'||c==='form'?c:'all'}}
function rtSet(push){if(R.p==='404')return;const path=rtHere();try{if(rtPM()){if(location.pathname!==path||push&&location.hash)history[push?'pushState':'replaceState'](null,'',path+(push?'':location.search))}
 else if(location.protocol!=='file:'||location.hash){const h='#'+path;if(location.hash!==h)history[push?'pushState':'replaceState'](null,'',h)}}catch(_){}}
function rtMetaTag(sel,mk){let el=document.head.querySelector(sel);if(!el){el=mk();document.head.appendChild(el)}return el}
function rtHead(){const D=rtD(),Rn=rtNorm(),m=rtMeta(Rn,lang,D);document.title=m.t;
 const md=(n,v,prop)=>{const el=rtMetaTag(`meta[${prop?'property':'name'}="${n}"]`,()=>{const e=document.createElement('meta');e.setAttribute(prop?'property':'name',n);return e});el.setAttribute('content',v)};
 md('description',m.d);md('og:title',m.t,1);md('og:description',m.d,1);md('og:locale',window.PZDE?'de_DE':lang==='en'?'en_US':'uk_UA',1);
 if(!rtPM())return;const c404=R.p==='404';document.head.querySelectorAll('link[rel=canonical],link[rel=alternate][hreflang]').forEach(e=>{if(c404)e.remove()});if(c404)return;const here=location.origin+rtPath(Rn,lang,D);md('og:url',here,1);
 rtMetaTag('link[rel="canonical"]',()=>{const e=document.createElement('link');e.rel='canonical';return e}).href=here;
 [['uk','uk'],['en','en'],...(window.PZDE_PUB?[['de','de']]:[]),['x-default','uk']].forEach(([hl,L])=>{rtMetaTag(`link[rel="alternate"][hreflang="${hl}"]`,()=>{const e=document.createElement('link');e.rel='alternate';e.hreflang=hl;return e}).href=location.origin+rtLangPath(Rn,L,D)})}
/* адреса цієї сторінки іншою мовою; у німецькій версії 'en' — справжня англійська (/en/…) */
function rtLangPath(R,L,D){const f=window.PZDE;if(!f)return rtPathX(R,L,D);window.PZDE=0;try{return rtPathX(R,L,D)}finally{window.PZDE=f}}
function rtLangHref(L){try{return rtLangPath(rtNorm(),L,rtD())}catch(_){return L==='uk'?'/':'/'+L}}
/* завантаження: дані з бази → маршрут з адреси (викликається перед першим рендером) */
function rtBoot(){try{pzApply(window.PZ_DATA)}catch(e){console.warn('PZ',e)}
 let h='';try{h=location.hash||''}catch(_){}
 if(h.length>1&&h[1]!=='/'){const n=fromHash();if(n.p!=='404'){R=n;rtCat();return}}
 const pm=rtPM(),path=pm?location.pathname:(h.slice(0,2)==='#/'?h.slice(1):null);if(path==null)return;
 const m=rtParse(path,rtD(),rtIx());if(m){R=m.R;lang=m.L;rtCat()}else R={p:'404'}}
/* ---------- застосування даних з адмінки ---------- */
function pzPh(){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#ECEEF3"/><text x="200" y="210" text-anchor="middle" font-family="Arial" font-size="26" font-weight="700" fill="#A3A9B6" letter-spacing="4">PLASTIZA</text></svg>')}
function pzApply(Z){if(!Z||typeof Z!=='object')return;
 if(Z.seo){RT_SEO=Z.seo.meta||{};RT_SL=Z.seo.slugs||{}}
 if(Array.isArray(Z.prods)&&Z.prods.length){P.length=0;Z.prods.forEach(p=>{if(!p||p.on===false||!Array.isArray(p.v)||!p.v.length)return;p.sp=p.sp||[];p.n=p.n||{uk:'',en:''};p.d=p.d||{uk:'',en:''};P.push(p);
   if(p.img)IMGS[p.id]=p.img;else if(!IMGS[p.id])IMGS[p.id]=pzPh();
   p.v.forEach((v,i)=>{const k=p.id+'-'+i;if(p.vimg&&p.vimg[i])IMGV[k]=p.vimg[i];else if(p.img||!IMGV[k])IMGV[k]=IMGS[p.id]});
   if(Array.isArray(p.tg)&&p.tg.length)TAGS[p.id]=p.tg;if(p.pos!==undefined){if(p.pos)POS[p.id]=p.pos;else delete POS[p.id]}})}
 if(Array.isArray(Z.posts)){POSTS.length=0;Z.posts.filter(p=>p&&p.st!=='draft').forEach(p=>{const o=Object.assign({},p);if(typeof o.img==='string'&&o.img&&!IMGS[o.img]){IMGS['b'+o.id]=o.img;o.img='b'+o.id}else if(o.img==null||o.img==='')o.img=IMGS[o.id]?o.id:1;
   if(!o.min){const w=(o.b&&o.b[0]||[]).map(x=>String(x[1]||'')).join(' ').split(/\s+/).length;o.min=Math.max(1,Math.round(w/180))}
   o.tag=o.tag||['',''];o.t=o.t||['',''];o.e=o.e||['',''];o.b=o.b||[[],[]];POSTS.push(o)});
  try{POSTS.forEach(p=>{const k=p.tag[0];if(k&&!BGC.uk.some(x=>x[0]===k)){BGC.uk.push([k,k]);BGC.en.push([k,p.tag[1]||k])}})}catch(_){}}
 if(Array.isArray(Z.faqs)&&Z.faqs.length){['uk','en'].forEach(L=>{FQ[L].items=Z.faqs.filter(f=>f&&f.on!==false).map(f=>[f.c||'gen',(f.q&&(f.q[L]||f.q.uk))||'',(f.a&&(f.a[L]||f.a.uk))||''])})}
 if(Array.isArray(Z.tick)&&Z.tick.length){TICK.length=0;Z.tick.forEach(x=>x&&TICK.push(x))}
 if(Z.contacts)ctApply(Z.contacts);
 if(Z.texts&&Z.texts.T){['uk','en'].forEach(L=>{const o=Z.texts.T[L]||{};Object.keys(o).forEach(k=>{if(o[k]!==''&&o[k]!=null&&T[L])T[L][k]=o[k]})})}
 TXC={};RT_IX=null}
/* контакти: оновлюємо дані сайту + підміна захардкоджених значень у розмітці */
function ctApply(c){CTR=[];const pair=(a,b)=>{if(a&&b&&a!==b)CTR.push([a,b])},dg=s=>String(s||'').replace(/\D/g,'');
 if(Array.isArray(c.phones)&&c.phones.length){const old=PH.slice();c.phones.forEach((p,i)=>{if(!p)return;if(old[i]){pair(old[i],p);pair(dg(old[i]),dg(p))}});PH.splice(0,PH.length,...c.phones.filter(Boolean))}
 if(c.email)pair('plastiza.sale@gmail.com',c.email);
 if(Array.isArray(c.addr)&&c.addr.length){c.addr.forEach((a,i)=>{if(!a)return;if(AD[i]){pair(AD[i][0],a.uk);pair(AD[i][1],a.en)}AD[i]=[a.uk||'',a.en||a.uk||'']});AD.length=Math.min(AD.length,c.addr.length)}
 if(Array.isArray(c.hours)&&c.hours.length){c.hours.forEach((h,i)=>{if(HOURS[i]){pair(HOURS[i][0],h[0]);pair(HOURS[i][1],h[1])}HOURS[i]=[h[0]||'',h[1]||h[0]||'']});HOURS.length=c.hours.length}
 if(c.edrpou&&/^\d{6,10}$/.test(c.edrpou)){pair('ЄДРПОУ '+EDRPOU,'ЄДРПОУ '+c.edrpou);EDRPOU=c.edrpou;EDRPOU_URL='https://youcontrol.com.ua/catalog/company_details/'+EDRPOU+'/'}
 if(c.msgr)MSGR.forEach(m=>{const u=c.msgr[m[0]];if(u&&u!==m[1]){pair(m[1],u);m[1]=u}})}
function ctDom(root){if(!CTR||!CTR.length||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){let t=n.nodeValue,o=t;CTR.forEach(([a,b])=>{if(t.indexOf(a)>-1)t=t.split(a).join(b)});if(t!==o)n.nodeValue=t}
 root.querySelectorAll('a[href],[data-cp],[data-copy]').forEach(el=>['href','data-cp','data-copy'].forEach(at=>{let v=el.getAttribute(at);if(!v)return;const o=v;CTR.forEach(([a,b])=>{if(v.indexOf(a)>-1)v=v.split(a).join(b)});if(v!==o)el.setAttribute(at,v)}))}
/* тексти сторінок: заміна блоку, якщо його HTML збігається зі стандартним */
/* регулярні вирази всередині функцій: txPass() викликається ще до виконання цього блоку */
function txInl(c){return /^(B|I|EM|STRONG|BR|SUP|SUB|SMALL|U|MARK|ABBR|TIME|WBR|S|Q|CODE)$/.test(c.tagName)||(c.tagName==='SPAN'||c.tagName==='A')&&!c.getAttribute('class')}
function txLeaf(el){if(!/\S/.test(el.textContent))return false;const ok=e=>{for(const c of e.children){if(!txInl(c)||!ok(c))return false}return true};return ok(el)}
function txCands(root){const out=[];const walk=el=>{for(const c of el.children){if(/^(SCRIPT|STYLE|SVG|TEXTAREA|SELECT|OPTION|INPUT|IMG|VIDEO|CANVAS|IFRAME|TEMPLATE|PICTURE|svg)$/.test(c.tagName))continue;if(txLeaf(c))out.push(c);else walk(c)}};if(root)walk(root);return out}
function txDec(n){return n.nodeType===1&&(n.getAttribute('aria-hidden')==='true'||n.tagName==='svg'||/^[↗→←↓✕✓✦•·+]$/.test(n.textContent.trim()))}
/* редагована частина блоку (без іконок-стрілок) — так її показує адмінка */
function txVal(el){const c=el.cloneNode(true);[...c.childNodes].forEach(n=>{if(txDec(n))n.remove()});return c.innerHTML.trim()}
function txSet(el,val){const kids=[...el.childNodes],dec=kids.filter(txDec);if(!dec.length){el.innerHTML=val;return}
 const first=kids.findIndex(n=>!dec.includes(n)&&/\S/.test(n.textContent)),pre=dec.filter(n=>first>-1&&kids.indexOf(n)<first),suf=dec.filter(n=>!pre.includes(n));
 const body=kids.filter(n=>!dec.includes(n)),tx=body.map(n=>n.textContent).join('');if(pre.length&&/^\s/.test(tx))val=' '+val;if(suf.length&&/\s$/.test(tx))val=val+' ';
 el.innerHTML=val;pre.reverse().forEach(n=>el.prepend(n));suf.forEach(n=>el.append(n))}
function txMap(){const Z=window.PZ_DATA,o=Z&&Z.texts&&Z.texts[lang];if(!o)return null;TXC=TXC||{};if(TXC[lang])return TXC[lang];const m=new Map();Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==='string'&&v!=='')m.set(k,v)});return TXC[lang]=m}
function txPass(){const M=txMap();['view','foot','side'].forEach(id=>{const r=document.getElementById(id);if(!r)return;if(window.__txCap&&id!=='side')window.__txCap(id,r);
 if(M&&M.size)txCands(r).forEach(el=>{const k=el.innerHTML.trim();if(M.has(k))txSet(el,M.get(k))});ctDom(r)});lnPass()}
/* посилання в статтях: href="@ключ" (з адмінки) → справжня адреса сторінки */
function lnPass(){document.querySelectorAll('#view a[href^="@"]').forEach(a=>{const k=a.getAttribute('href').slice(1);a.setAttribute('href',rtPath(rtFromKey(k),lang,rtD()));a.dataset.rk=k})}
/* внутрішні посилання <a href="/…"> відкриваємо без перезавантаження */
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest&&e.target.closest('#view a[href],#foot a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
 let h=a.getAttribute('href')||'';if(a.dataset.rk){const m=rtFromKey(a.dataset.rk);e.preventDefault();go(m.p,m.a);return}if(h[0]!=='/'||h[1]==='/')return;const m=rtParse(h,rtD(),rtIx());if(!m)return;e.preventDefault();if(m.L!==lang)lang=m.L;go(m.R.p,m.R.a)});
/* одразу після першого рендеру — до того, як інші шари перетворять стрілки на іконки */
function rtAfter(){try{txPass()}catch(e){console.warn(e)}}
/* ---------- навігація ---------- */
go=function(p,a){const keep=p==='product'&&R.p==='product'&&String(R.a).split('-')[0]===String(a).split('-')[0];R={p,a};rtCat();if(p==='product')F.col=COL[0];try{menu(false)}catch(_){}rtSet(true);render();if(!keep)scrollTo(0,0)};
var _rtFH=fromHash;fromHash=function(){let h='';try{h=location.hash||''}catch(_){}
 if(h.slice(0,2)==='#/'){const m=rtParse(h.slice(1),rtD(),rtIx());if(m){lang=m.L;return m.R}return {p:'404'}}
 if(rtPM())return R;return _rtFH()};
addEventListener('popstate',()=>{if(!rtPM())return;const m=rtParse(location.pathname,rtD(),rtIx()),n=m?m.R:{p:'404'};if(m&&rtKey(n)===rtKey(rtNorm())&&m.L===lang)return;
 const keep=n.p==='product'&&R.p==='product'&&String(R.a).split('-')[0]===String(n.a).split('-')[0];if(m)lang=m.L;R=n;rtCat();render();if(!keep)scrollTo(0,0)});
var _rtRender=render;render=function(){const r=_rtRender.apply(this,arguments);try{txPass();rtSet(false);rtHead()}catch(e){console.warn(e)}return r};
if(typeof updCat==='function'){var _rtUpd=updCat;updCat=function(){const r=_rtUpd.apply(this,arguments);try{rtSet(false);rtHead()}catch(_){}return r}}
/* перший рендер уже відбувся до цього блоку — доводимо адресу, мета й тексти */
try{txPass();rtSet(false);rtHead();try{side()}catch(_){}}catch(e){console.warn(e)}
/* превʼю поза доменом: підтягуємо дані з бази сайту */
if(!window.PZ_DATA&&!rtPM()&&location.protocol!=='file:'){fetch('https://plastiza.org/api/page?json=1').then(r=>r.ok?r.json():null).then(j=>{if(!j)return;window.PZ_DATA=j;pzApply(j);const k=rtKey(rtNorm());if(R.p==='product'||R.p==='post'){if(!rtParse(rtHere(),rtD(),rtIx()))R={p:'home'}}render()}).catch(()=>{})}
/*SYNC-END*/

/*ALT-START*/
/* 13.12 — підписи до фото для Google: товари з порожнім alt отримують назву й ключове слово, фото цеху — опис */
function pzAlt(){const v=document.getElementById('view');if(!v||typeof P==='undefined')return;const u=lang==='uk';
 v.querySelectorAll('[data-go="product"][data-a] img').forEach(im=>{if(im.getAttribute('alt'))return;const id=+String(im.closest('[data-a]').dataset.a).split('-')[0],p=P.find(x=>x.id==id);if(!p)return;const kw=rtProdKw(id,lang),n=p.n[lang]||p.n.uk;im.setAttribute('alt',kw?n+' — '+kw:n)});
 if(R.p==='product'){const im=v.querySelector('.pimg img');if(im){const id=+String(R.a).split('-')[0],kw=rtProdKw(id,lang),a=im.getAttribute('alt')||'';if(kw&&a.indexOf(kw)<0)im.setAttribute('alt',(a?a+' — ':'')+kw)}}
 v.querySelectorAll('img.pri-img[alt=""],img.hv-v[alt=""]').forEach(im=>im.setAttribute('alt',u?'Лиття пластику під тиском у виробничому цеху PLASTIZA у Львові':'Plastic injection molding at the PLASTIZA plant in Lviv'))}
var _altRender=render;render=function(){const r=_altRender.apply(this,arguments);try{pzAlt()}catch(e){}return r};
try{pzAlt()}catch(e){}
/*ALT-END*/
