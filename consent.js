/* Bandeau cookies + balise Google (chargée seulement après accord) */
(function(){
  var ID='GTM-5Z9P5C4D',KEY='mls-consent',loaded=false;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  function load(){if(loaded)return;loaded=true;gtag('js',new Date());gtag('config',ID);
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s)}
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function lang(){try{var l=localStorage.getItem('mls-lang');if(l)return l}catch(e){}return (navigator.language||'').indexOf('nl')===0?'nl':'fr'}
  var TX={fr:{t:"Nous utilisons des cookies de mesure de Google pour savoir si nos publicités fonctionnent. Ils ne sont activés que si vous acceptez.",a:"Accepter",r:"Refuser",m:"En savoir plus"},
          nl:{t:"Wij gebruiken meetcookies van Google om te weten of onze advertenties werken. Ze worden alleen geactiveerd als u akkoord gaat.",a:"Aanvaarden",r:"Weigeren",m:"Meer weten"}};
  function banner(){
    if(document.getElementById('ckb'))return;var x=TX[lang()]||TX.fr;
    var d=document.createElement('div');d.id='ckb';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookies');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:720px;margin:0 auto;background:#0f2a4a;color:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.25);font:15px/1.45 Inter,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center';
    var p=document.createElement('p');p.style.cssText='margin:0;flex:1 1 300px';p.textContent=x.t+' ';
    var a=document.createElement('a');a.href='/#confidentialite';a.textContent=x.m;a.style.color='#9cc0ec';p.appendChild(a);
    function btn(t,prim,fn){var b=document.createElement('button');b.type='button';b.textContent=t;
      b.style.cssText='border-radius:10px;padding:10px 20px;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;'+(prim?'border:1px solid #fff;background:#fff;color:#0f2a4a':'border:1px solid #fff;background:transparent;color:#fff');b.onclick=fn;return b}
    d.appendChild(p);d.appendChild(btn(x.r,false,function(){set('no');d.remove()}));d.appendChild(btn(x.a,true,function(){set('yes');d.remove();load()}));
    document.body.appendChild(d)}
  window.mlsCookies=function(){var b=document.getElementById('ckb');if(b)b.remove();banner()};
  var c=get();if(c==='yes')load();else if(c!=='no'){if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner)}
})();
