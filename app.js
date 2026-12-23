const PHONE='01010250849', WA='https://wa.me/201010250849';
const wa=m=>WA+'?text='+encodeURIComponent(m);
const LABEL={ar:'العربية',en:'English',de:'Deutsch'};
const BOOKLBL={ar:'صفحة الحجز',en:'Booking page',de:'Buchungsseite'};

function render(lang){
  const t=T[lang], root=document.getElementById('root');
  document.documentElement.lang=lang;
  document.documentElement.dir=t.dir;
  document.title=t.title;
  const d=document.querySelector('meta[name=description]'); if(d) d.content=t.desc;

  root.innerHTML=`
  <header class="hd"><div class="hd-in">
    <a class="hd-brand" href="./"><img src="img/logo.png" alt="One Way Limousine"><span>ONE WAY</span></a>
    <div class="hd-right">
      <nav class="lang" role="group" aria-label="Language">${['ar','en','de'].map(l=>`<button type="button" data-lang="${l}" aria-pressed="${l===lang}">${LABEL[l]}</button>`).join('')}</nav>
      <a class="btn sm" href="booking.html?lang=${lang}">${t.nav.book}</a>
    </div>
  </div></header>

  <main>
  <section class="hero">
    <picture>
      <source media="(min-width:720px)" srcset="img/hero-marina-l.jpg">
      <img src="img/hero-marina-p.jpg" alt="One Way Limousine — Hurghada marina" fetchpriority="high">
    </picture>
    <div class="hero-in">
      <span class="overline">${t.tag}</span>
      <h1><span>${t.h1a}</span> <b>${t.h1b}</b></h1>
      <p>${t.sub}</p>
      <div class="actions">
        <a class="btn" href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a>
        <a class="btn ghost" href="booking.html?lang=${lang}">${t.book}</a>
      </div>
      <span class="note">${t.note} · <a href="tel:+2${PHONE}" style="color:var(--gold-l);text-decoration:none;font-weight:700" dir="ltr">${PHONE}</a></span>
    </div>
  </section>

  <section class="sec app-sec"><div class="wrap app-wrap">
    <div class="app-ico"><img src="img/logo.png" alt="One Way Limousine"></div>
    <div class="app-txt">
      <span class="overline">${t.app.over}</span>
      <h2>${t.app.h}</h2>
      <p>${t.app.sub}</p>
      <ul class="app-list">${t.app.b.map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="app-actions">
        <a class="btn" href="OneWay-Limousine.apk" download>${t.app.cta}</a>
        <a class="btn ghost" href="app.html?lang=${lang}">${t.app.more}</a>
      </div>
      <p class="app-note">${t.app.note}</p>
    </div>
  </div></section>

  <section class="trust"><ul>${t.trust.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></section>

  <section id="services" class="sec white"><div class="wrap">
    <div class="sec-head"><span class="overline">${t.svcOver}</span><h2>${t.svcH}</h2><p>${t.svcSub}</p></div>
    <div class="cards">${t.svc.map(s=>`<article class="card"><img src="${s.img}" alt="${s.t}" loading="lazy"><div class="body"><h3>${s.t}</h3><p>${s.d}</p><a class="go" href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a></div></article>`).join('')}</div>
    <ul class="chips">${t.more.map(m=>`<li>${m}</li>`).join('')}</ul>
  </div></section>

  <section id="fleet" class="sec ivory2"><div class="wrap">
    <figure class="fleet-photo"><img src="img/fleet-real.jpg" alt="${t.fleetAlt}" width="1520" height="855" loading="lazy"><figcaption><span class="fp-lead">${t.fleetLead}</span><span class="fp-sizes">${t.fleetSizes.map(x=>`<b>${x}</b>`).join('')}</span></figcaption></figure>
    <div class="fleet">${t.cars.map(c=>`<article class="car"><img src="${c.img}" alt="${c.n}" loading="lazy"><div class="body"><h3>${c.n}</h3><a class="btn block" href="${wa(t.wmsg+' ('+c.n+')')}" target="_blank" rel="noopener">${t.book1}</a></div></article>`).join('')}</div>
  </div></section>

  <section class="sec dark"><div class="wrap">
    <div class="sec-head"><span class="overline">${t.whyOver}</span><h2>${t.whyH}</h2></div>
    <div class="why">${t.why.map(([n,h,p])=>`<div><b>${n}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  </div></section>

  <section class="sec white"><div class="wrap">
    <div class="sec-head"><span class="overline">${t.howOver}</span><h2>${t.howH}</h2></div>
    <div class="steps">${t.how.map(([h,p],i)=>`<div class="step"><span class="n">${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="sec ivory2"><div class="wrap">
    <div class="sec-head"><span class="overline">${t.routesOver}</span><h2>${t.routesH}</h2></div>
    <ul class="routes">${t.routes.map(r=>`<li>${r}</li>`).join('')}</ul>
    <div class="sec-head" style="margin-top:32px"><span class="overline">${t.svcPages.over}</span><h2>${t.svcPages.h}</h2></div>
    <ul class="routes">${t.svcPages.items.map(p=>`<li><a href="${p.href}" style="text-decoration:none;color:inherit">${p.t}</a></li>`).join('')}</ul>
  </div></section>

  <section class="sec white"><div class="wrap">
    <div class="sec-head"><span class="overline">${t.faqOver}</span><h2>${t.faqH}</h2></div>
    <div class="faq">${t.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div></section>

  <section class="close">
    <picture class="close-fig">
      <source media="(min-width:720px)" srcset="img/cta-resort-l.jpg">
      <img src="img/cta-resort-c.jpg" alt="One Way Limousine — hotel transfer in Hurghada" loading="lazy">
    </picture>
    <div class="close-in">
      <img class="mark" src="img/logo.png" alt="One Way Limousine">
      <h2>${t.bookH}</h2>
      <p>${t.bookD}</p>
      <div class="actions">
        <a class="btn" href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a>
        <a class="btn ghost" href="booking.html?lang=${lang}">${t.book}</a>
      </div>
      <small>${t.avail} · <a href="tel:+2${PHONE}" style="color:var(--gold-l);text-decoration:none;font-weight:700" dir="ltr">${PHONE}</a></small>
    </div>
  </section>
  </main>

  <footer class="ft">
    <p>${t.seo}</p>
    <div style="margin-top:14px"><a href="https://tourist.com/p/138800" target="_blank" rel="noopener"><img src="https://badge.tourist.com/badge/138800.svg?variant=horizontal&theme=dark&msg=plain&lang=en&v=2" height="56" alt="Tourist Friendly – tourist.com" style="border:0;height:56px;width:auto;max-width:none;display:inline-block"></a></div>
    <div class="links">
      <a href="${wa(t.wmsg)}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a>
      <a href="mailto:onewaylimousineservice@gmail.com">onewaylimousineservice@gmail.com</a>
    </div>
    <p style="margin-top:10px">${t.footer}</p>
  </footer>

  <div class="fab"><a href="${wa(t.wmsg)}" target="_blank" rel="noopener">${t.cta}</a></div>`;

  const hero=document.querySelector('.hero'), fab=document.querySelector('.fab');
  if('IntersectionObserver' in window){
    new IntersectionObserver(es=>{fab.classList.toggle('show',!es[0].isIntersecting);},{threshold:0.12}).observe(hero);
  }
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.lang){try{localStorage.setItem('lang',b.dataset.lang);}catch(err){} render(b.dataset.lang);}
});

let l='ar';
try{
  const q=new URLSearchParams(location.search).get('lang');
  const s=localStorage.getItem('lang');
  if(q&&T[q]) l=q;
  else if(s&&T[s]) l=s;
  else{const n=(navigator.language||'').toLowerCase(); l=n.startsWith('de')?'de':(n.startsWith('en')?'en':'ar');}
}catch(e){}
render(T[l]?l:'ar');
