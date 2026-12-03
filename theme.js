(function(){
  var d=document.documentElement,K='hb-theme',t;
  try{t=localStorage.getItem(K)}catch(e){}
  if(t!=='dark'&&t!=='light')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  d.setAttribute('data-theme',t);
  document.addEventListener('DOMContentLoaded',function(){
    var host=document.querySelector('.nav ul'),b=document.createElement('button');
    b.type='button';b.className='theme-toggle';
    b.innerHTML='<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    function sync(){var dk=d.getAttribute('data-theme')==='dark';b.setAttribute('aria-label',dk?'Switch to light mode':'Switch to dark mode');b.setAttribute('aria-pressed',dk)}
    b.addEventListener('click',function(){var n=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}sync()});
    sync();
    var h=document.querySelector('.nav__inner');
    if(host&&h){
      /* wrap the links so the arrow hints can sit over them, and keep the theme toggle fixed at the end (it doesn't scroll) */
      var wrap=document.createElement('div');wrap.className='nav__links';
      host.parentNode.insertBefore(wrap,host);wrap.appendChild(host);
      var ch='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="';
      var L=document.createElement('button'),R=document.createElement('button');
      L.type=R.type='button';L.tabIndex=R.tabIndex=-1;
      L.className='nav__hint nav__hint--l';R.className='nav__hint nav__hint--r';
      L.setAttribute('aria-label','Scroll links left');R.setAttribute('aria-label','Scroll links right');
      L.innerHTML=ch+'M15 18l-6-6 6-6"/></svg>';R.innerHTML=ch+'M9 18l6-6-6-6"/></svg>';
      wrap.appendChild(L);wrap.appendChild(R);
      h.appendChild(b);
      function upd(){var max=host.scrollWidth-host.clientWidth;L.classList.toggle('show',host.scrollLeft>4);R.classList.toggle('show',max>4&&host.scrollLeft<max-4)}
      host.addEventListener('scroll',upd,{passive:true});
      window.addEventListener('resize',upd);
      if(window.ResizeObserver)new ResizeObserver(upd).observe(host);
      var inner=document.querySelector('.nav__inner');
      if(inner)inner.addEventListener('animationend',upd);
      L.addEventListener('click',function(){host.scrollBy({left:-host.clientWidth*.6,behavior:'smooth'})});
      R.addEventListener('click',function(){host.scrollBy({left:host.clientWidth*.6,behavior:'smooth'})});
      /* keep the current page's link in view */
      var cur=host.querySelector('a[aria-current="page"]');
      if(cur){var c=cur.getBoundingClientRect(),r=host.getBoundingClientRect();if(c.right>r.right||c.left<r.left)host.scrollLeft+=c.left-r.left-20}
      upd();
    }else if(h){b.classList.add('theme-toggle--float');h.appendChild(b)}
  });
})();
