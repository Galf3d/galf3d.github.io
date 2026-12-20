/* Galf3D Herramientas — utilidades compartidas */
(function(){
  var b=document.getElementById('burger'), l=document.getElementById('navLinks');
  if(b&&l){ b.addEventListener('click',function(){ l.classList.toggle('open'); }); }
  var y=document.getElementById('year'); if(y){ y.textContent=new Date().getFullYear(); }
})();
window.G3 = {
  num: function(id){ var v=parseFloat(String(document.getElementById(id).value).replace(',','.')); return isFinite(v)?v:0; },
  mxn: function(n){ return (isFinite(n)?n:0).toLocaleString('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:2,maximumFractionDigits:2}); },
  fmt: function(n,d){ return (isFinite(n)?n:0).toLocaleString('es-MX',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); },
  watch: function(ids,fn){ ids.forEach(function(id){ var e=document.getElementById(id); if(e){ e.addEventListener('input',fn); e.addEventListener('change',fn);} }); fn(); }
};

/* Modo claro / oscuro */
(function(){
  var KEY='g3-theme', root=document.documentElement;
  function get(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function set(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }
  var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function apply(t){ if(t==='light') root.setAttribute('data-theme','light'); else root.removeAttribute('data-theme'); }
  apply(get());
  var nav=document.querySelector('header.site .nav'); if(!nav) return;
  var b=document.createElement('button'); b.className='theme-btn'; b.type='button';
  function label(){ var l=root.getAttribute('data-theme')==='light'; b.innerHTML=l?MOON:SUN; b.title=l?'Cambiar a modo oscuro':'Cambiar a modo claro'; b.setAttribute('aria-label',b.title); }
  label();
  b.addEventListener('click',function(){ var l=root.getAttribute('data-theme')==='light'; var t=l?'dark':'light'; apply(t); set(t); label(); });
  var burger=document.getElementById('burger');
  if(burger) nav.insertBefore(b,burger); else nav.appendChild(b);
})();
