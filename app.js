const PHONE='01010250849', WA='https://wa.me/201010250849';
const wa=m=>WA+'?text='+encodeURIComponent(m);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const LABEL={ar:'العربية',en:'English',de:'Deutsch'};
const BOOKLBL={ar:'صفحة الحجز',en:'Book online',de:'Online buchen'};
const META={ar:['وان واي ليموزين الغردقة | توصيل مطار وليموزين','ليموزين خاص في الغردقة: توصيل مطار الغردقة، مشاوير، ورحلات القاهرة وكل المحافظات. احجز على واتساب.'],
en:['One Way Limousine Hurghada | Airport transfer & private rides','Private limousine in Hurghada: airport transfers, city rides and trips to Cairo and all governorates. Book on WhatsApp.'],
de:['One Way Limousine Hurghada | Flughafentransfer & Privatfahrten','Privater Limousinenservice in Hurghada: Flughafentransfer, Stadtfahrten und Reisen nach Kairo. Per WhatsApp buchen.']};
function render(lang){
  const t=T[lang]; const root=document.getElementById('root');
  document.documentElement.lang=lang; document.title=META[lang][0];
  document.querySelector('meta[name=description]').content=META[lang][1];
  root.innerHTML=`<div class="ow" dir="${t.dir}" lang="${lang}">
  <header class="ow-bar"><div class="ow-brand"><img src="img/9-logo.png" alt="One Way Limousine"><span>ONE WAY</span></div>
   <nav class="ow-nav"><button data-go="services">${t.nav[0]}</button><button data-go="fleet">${t.fleetH}</button><a href="booking.html">${BOOKLBL[lang]}</a></nav>
   <div class="ow-lang">${['ar','en','de'].map(l=>`<button data-lang="${l}" aria-pressed="${l===lang}">${LABEL[l]}</button>`).join('')}</div></header>
  <section class="ow-hero"><div class="ow-hero-in"><div class="ow-tag">${t.tag}</div><h1><span>${t.h1a}</span><b>${t.h1b}</b></h1><p>${t.sub}</p>
   <div class="ow-actions"><a class="ow-btn" href="booking.html">${BOOKLBL[lang]}</a><a class="ow-btn ow-ghost" href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a><a class="ow-btn ow-ghost" href="tel:+2${PHONE}">${t.call} <bdi dir="ltr">${PHONE}</bdi></a></div></div>
   <img class="ow-hero-img" src="img/8-fleet.jpg" alt="Hyundai Elantra One Way Limousine Hurghada"></section>
  <section class="ow-stats">${t.stats.map(([a,b])=>`<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</section>
  <section id="services" class="ow-sec"><h2>${t.svcH}</h2><p class="ow-lead">${t.svcSub}</p><div class="ow-cards">${t.svc.map(s=>`<article class="ow-card"><img src="${s.img}" alt="" loading="lazy"><div><h3>${s.t}</h3><p>${s.d}</p></div></article>`).join('')}</div>
   <ul class="ow-chips">${t.more.map(m=>`<li>${m}</li>`).join('')}</ul></section>
  <section id="why" class="ow-sec ow-dark"><h2>${t.whyH}</h2><div class="ow-why">${t.why.map(([a,b],i)=>`<div><span class="ow-n">${i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
  <section id="fleet" class="ow-sec"><h2>${t.fleetTitle}</h2><p class="ow-lead">${t.fleetD}</p><div class="ow-cars">${t.cars.map(c=>`<article class="ow-car"><img src="${c.img}" alt="${c.n} ${c.m}" loading="lazy"><div><small>${c.m}</small><h3>${c.n}</h3><p>${c.d}</p><a class="ow-btn" href="${wa(t.wmsg+' ('+c.n+')')}" target="_blank" rel="noopener">${t.book1}</a></div></article>`).join('')}</div></section>
  <section class="ow-sec ow-dark"><h2>${t.howH}</h2><div class="ow-how">${t.how.map(([a,b],i)=>`<div><span class="ow-n">${i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
  <section class="ow-sec"><h2>${t.routesH}</h2><ul class="ow-chips ow-routes">${t.routes.map(r=>`<li>${r}</li>`).join('')}</ul></section>
  <section class="ow-sec ow-faq"><h2>${t.faqH}</h2>${t.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
  <section id="book" class="ow-book"><img class="ow-bl" src="img/9-logo.png" alt=""><h2>${t.bookH}</h2><p>${t.bookD}</p>
   <div class="ow-actions"><a class="ow-btn" href="booking.html">${BOOKLBL[lang]}</a><a class="ow-btn ow-ghost" href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a><a class="ow-btn ow-ghost" href="tel:+2${PHONE}"><bdi dir="ltr">${PHONE}</bdi></a></div><small>${t.avail}</small></section>
  <footer class="ow-foot"><p>${t.seo}</p>${t.footer}</footer></div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.lang){localStorage.setItem('lang',b.dataset.lang);render(b.dataset.lang);}
  if(b.dataset.go){document.getElementById(b.dataset.go)?.scrollIntoView({behavior:'smooth'});}
});
let l='ar'; try{l=localStorage.getItem('lang')||((navigator.language||'').startsWith('de')?'de':(navigator.language||'').startsWith('en')?'en':'ar');}catch(e){}
render(T[l]?l:'ar');
