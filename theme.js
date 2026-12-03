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
    if(host){var li=document.createElement('li');li.className='theme-li';li.appendChild(b);host.appendChild(li)}
    else{var h=document.querySelector('.nav__inner');if(h){b.classList.add('theme-toggle--float');h.appendChild(b)}}
  });
})();
