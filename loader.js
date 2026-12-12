/* Photo Liftoff loader for GHL. Paste into a GHL Custom Code element:
   <div id="pl-mount" data-page="b"></div>
   <script src="https://brandonremeika.github.io/photo-liftoff-pages/loader.js"></script>
   It pulls the page from this repo, so updates go live without pasting code into GHL. */
(function(){
  var m=document.getElementById('pl-mount'); if(!m) return;
  var pg=m.getAttribute('data-page')||'b', base='https://brandonremeika.github.io/photo-liftoff-pages/';
  m.style.minHeight='100vh';
  fetch(base+pg+'/index.html?v='+Math.floor(Date.now()/60000)).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html');
    [].forEach.call(d.head.querySelectorAll('style,link[rel=stylesheet],link[rel=preconnect]'),function(e){document.head.appendChild(document.importNode(e,true));});
    var js=[];
    [].forEach.call(d.body.querySelectorAll('script'),function(s){js.push(s.textContent);s.parentNode.removeChild(s);});
    var f=document.createDocumentFragment();
    [].slice.call(d.body.childNodes).forEach(function(n){f.appendChild(document.importNode(n,true));});
    m.innerHTML='';m.appendChild(f);m.style.minHeight='';
    js.forEach(function(t){var s=document.createElement('script');s.textContent=t;document.body.appendChild(s);});
  }).catch(function(){m.style.minHeight='';m.innerHTML='<p style="padding:48px 20px;text-align:center;font:17px system-ui,sans-serif">This page did not load. Please refresh.</p>';});
})();
