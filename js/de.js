/* Німецька версія сайту: переклад інтерфейсу в браузері.
   Сайт на /de/… працює як англійська версія (lang='en'), а цей скрипт замінює англійські тексти німецькими
   одразу, як їх намалює скрипт сайту (до показу на екрані). Словник приходить зі сторінки (window.PZDE_D),
   його джерело — база сайту (адмінка «Переклади»). */
(function(){
window.PZDE=1;
var X=window.PZDE_D||{},D=X.D||{},P=X.P||{};
var NUM=/\d+(?:[.,]\d+)*/g,LAT=/[A-Za-z]/;
function tr(s){if(s==null)return null;var k=String(s).trim();if(!k||!LAT.test(k))return null;var v=D[k];
 if(v==null&&/\d/.test(k)){var n=[],i=0,key=k.replace(NUM,function(m){n.push(m);return '{'+(i++)+'}'}),p=P[key];if(p!=null)v=p.replace(/\{(\d+)\}/g,function(a,j){return n[+j]!=null?n[+j]:a})}
 if(v==null){var c=k.indexOf(': ');if(c>0&&c<40){var a=tr(k.slice(0,c)),b=tr(k.slice(c+2));if(a!=null||b!=null)v=(a!=null?a:k.slice(0,c))+': '+(b!=null?b:k.slice(c+2))}}
 if(v==null||v===k)return null;var x=String(s).indexOf(k);return String(s).slice(0,x)+v+String(s).slice(x+k.length)}
window.pzDe=tr;
var HY=['kunststoff','abstand','halter','spritz','guss','versorgung','schalung','teile','werkzeug','bau','bewehrung','bock','konus','stopfen','zubehör','fertigung','zyklus','leistung','produktion','lieferung','material','verschluss','kategorie','katalog','anfrage','partner','beton','decke','fundament','treppe','stellen'],HS='h1,h2,h3,h4,button,[class*="mq"],.hv-lb';
function hy(w){if(w.length<11)return w;var l=w.toLowerCase(),b=[];for(var i=0;i<HY.length;i++){var j=l.indexOf(HY[i],4);while(j>-1){if(w.length-j>=3&&b.indexOf(j)<0)b.push(j);j=l.indexOf(HY[i],j+1)}}if(!b.length)return w;b.sort(function(x,y){return y-x});for(var k=0;k<b.length;k++)w=w.slice(0,b[k])+'\u00AD'+w.slice(b[k]);return w}
function hyn(n){var p=n.parentElement;if(!p||n.nodeValue.indexOf('\u00AD')>-1||!p.closest(HS))return;var v=n.nodeValue.replace(/[A-Za-zÄÖÜäöüß]{11,}/g,hy);if(v!==n.nodeValue)n.nodeValue=v}

var SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|TEMPLATE)$/,INL=/^(B|I|EM|STRONG|BR|SUP|SUB|SMALL|U|MARK|ABBR|TIME|WBR|S|Q|SPAN|A|CODE)$/,AT=['placeholder','aria-label','title','alt','data-ph'];
function inl(el){for(var c=el.firstElementChild;c;c=c.nextElementSibling){if(!INL.test(c.tagName)||!inl(c))return false}return true}
function attrs(el){for(var i=0;i<AT.length;i++){var a=el.getAttribute(AT[i]);if(a){var v=tr(a);if(v!=null)el.setAttribute(AT[i],v)}}
 if(el.tagName==='INPUT'&&/^(button|submit)$/.test(el.type)&&el.value){var w=tr(el.value);if(w!=null)el.value=w}
 if(el.tagName==='META'&&/^(description|og:title|og:description|twitter:title|twitter:description)$/.test(el.getAttribute('name')||el.getAttribute('property')||'')){var c=el.getAttribute('content'),cv=tr(c);if(cv!=null)el.setAttribute('content',cv)}}
function texts(root){var w=document.createTreeWalker(root,4),n,L=[];while((n=w.nextNode()))L.push(n);
 for(var i=0;i<L.length;i++){n=L[i];var p=n.parentNode;if(!p||p.nodeType!==1||SKIP.test(p.tagName))continue;var v=tr(n.nodeValue);if(v!=null)n.nodeValue=v;hyn(n)}}
function el(e){if(e.nodeType===3){var p=e.parentNode;if(p&&p.nodeType===1&&!SKIP.test(p.tagName)){var v=tr(e.nodeValue);if(v!=null)e.nodeValue=v;hyn(e)}return}
 if(e.nodeType!==1||SKIP.test(e.tagName))return;
 var all=[e],q=e.querySelectorAll('*');for(var i=0;i<q.length;i++)all.push(q[i]);
 for(var j=0;j<all.length;j++){var x=all[j];if(x.__de)continue;attrs(x);
  if(x.firstElementChild&&!SKIP.test(x.tagName)&&x.namespaceURI==='http://www.w3.org/1999/xhtml'&&inl(x)){var h=x.innerHTML,k=h.trim();if(k.indexOf('<')>-1&&D[k]!=null){x.innerHTML=h.replace(k,D[k]);x.__de=1;var s=x.querySelectorAll('*');for(var m=0;m<s.length;m++)s[m].__de=1}}}
 texts(e);for(var r=0;r<all.length;r++)all[r].__de=0}
function run(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)el(m.addedNodes[j])}
 else if(m.type==='characterData')el(m.target);else if(m.type==='attributes'&&m.target.nodeType===1)attrs(m.target)}}
var o=new MutationObserver(run);
o.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT.concat(['content','value'])});
el(document.head);if(document.body)el(document.body);
})();
