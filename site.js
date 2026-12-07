(() => {
 const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ko';
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-language]').forEach(e=>e.hidden=e.dataset.language!==lang);
 document.querySelectorAll('[data-local]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href); if(lang==='en')u.searchParams.set('lang','en'); a.href=u.href;});
 document.querySelectorAll('[data-switch]').forEach(a=>{const u=new URL(location.href); if(a.dataset.switch==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');a.href=u.href;if(a.dataset.switch===lang)a.setAttribute('aria-current','true');});
 const title=document.querySelector('[data-title-'+lang+']'); if(title)document.title=title.getAttribute('data-title-'+lang);

 const logo = document.querySelector('.landing .brand-image');
 if (!logo) return;

 // Start after the logo can be drawn, even when its first download is slow.
 logo.decode().catch(() => {}).then(() => {
   requestAnimationFrame(() => {
     requestAnimationFrame(() => document.body.classList.add('landing-enter'));
   });
 });
})();
