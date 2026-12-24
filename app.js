const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// menu w telefonie: zamyka link, Esc, dotknięcie obok i przewinięcie
const b=$('.burger'),m=$('#mm');let y0=0;
const menu=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o);y0=scrollY};
b.onclick=()=>menu(m.hidden);
document.addEventListener('click',e=>{if(m.hidden)return;if(!e.target.closest('.gora')){e.preventDefault();menu(false)}else if(e.target.closest('#mm a,.logo'))menu(false)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){menu(false);b.focus()}});
addEventListener('scroll',()=>{if(!m.hidden&&Math.abs(scrollY-y0)>60)menu(false)},{passive:true});
// cennik
const T=$$('[role=tab]');
const pokaz=t=>T.forEach(x=>{const o=x===t;x.setAttribute('aria-selected',o);x.tabIndex=o?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!o});
pokaz(T[0]);
T.forEach((t,i)=>{t.onclick=()=>pokaz(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=T[(i+d+T.length)%T.length];pokaz(n);n.focus()}}});
$$('[data-c]').forEach(a=>a.addEventListener('click',()=>pokaz($('#t-'+a.dataset.c))));
// karty przeciągane myszą
const k=$('.karty');let sx=null,sl=0,ruch=false;
k.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&k.scrollWidth>k.clientWidth){sx=e.clientX;sl=k.scrollLeft;ruch=false}});
addEventListener('pointermove',e=>{if(sx!==null){if(Math.abs(e.clientX-sx)>6){ruch=true;k.style.scrollSnapType='none'}k.scrollLeft=sl-(e.clientX-sx)}});
addEventListener('pointerup',()=>{sx=null;k.style.scrollSnapType=''});
k.addEventListener('click',e=>{if(ruch){e.preventDefault();e.stopPropagation();ruch=false}},true);
k.addEventListener('dragstart',e=>e.preventDefault());
// mapa dopiero po kliknięciu
$('#pm').onclick=()=>{const d=$('.mapa');d.innerHTML='<iframe title="Mapa dojazdu do warsztatu" src="https://www.google.com/maps?q=W%C3%B3lka+Ml%C4%99cka+54,+05-307+Dobre&output=embed"></iframe>';d.classList.add('on')};
// formularz pokazowy
$('#f').onsubmit=e=>{e.preventDefault();const t=e.target.tel,k=$('#fk'),z=t.value.replace(/\D/g,'').length>=9;t.setAttribute('aria-invalid',!z);k.className=z?'c ok':'c';k.textContent=z?'Tak będzie wyglądało potwierdzenie. W podglądzie nic nie zostało wysłane.':'Wpisz numer telefonu, żebyśmy mogli oddzwonić.';if(!z)t.focus()};
// pasek z telefonem po przewinięciu pierwszego ekranu, znika przy kontakcie; aktywna pozycja menu
const pas=$('.pas'),w={};
const o=new IntersectionObserver(l=>{l.forEach(x=>w[x.target.id]=x.isIntersecting);pas.classList.toggle('on',!w.start&&!w.kontakt)});
o.observe($('#start'));o.observe($('#kontakt'));
const s=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting)$$('.nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+x.target.id))}),{rootMargin:'-45% 0px -50%'});
$$('main section').forEach(x=>s.observe(x));
