const menuBtn=document.getElementById('menuBtn');const nav=document.getElementById('nav');menuBtn?.addEventListener('click',()=>nav.classList.toggle('open'));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const langCurrent=document.getElementById('langCurrent'),langMenu=document.getElementById('langMenu');
langCurrent?.addEventListener('click',()=>langMenu.classList.toggle('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.language'))langMenu?.classList.remove('open')});
function setSiteLanguage(lang){
 const labels={sk:'SK',uk:'UA',en:'EN'};langCurrent.querySelector('span').textContent=labels[lang]||'SK';langMenu.classList.remove('open');
 const select=document.querySelector('.goog-te-combo');
 if(select){select.value=lang==='uk'?'uk':lang;select.dispatchEvent(new Event('change'));}
 else {window.__dzedoLang=lang;setTimeout(()=>{const s=document.querySelector('.goog-te-combo');if(s){s.value=lang==='uk'?'uk':lang;s.dispatchEvent(new Event('change'));}},900);}
}
langMenu?.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setSiteLanguage(b.dataset.lang)));
