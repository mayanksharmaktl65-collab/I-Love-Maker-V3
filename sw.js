const V='ilm-v3',A=["./", "index.html", "style.css", "manifest.json", "logo.png", "icon-192.png", "icon-512.png", "js/auth.js", "js/core.js", "js/extra.js", "js/firebase-config.js", "js/vendor/html2pdf.bundle.min.js", "js/vendor/jspdf.umd.min.js", "js/vendor/jszip.min.js", "js/vendor/mammoth.browser.min.js", "js/vendor/pdf-lib.min.js", "js/vendor/pdf.min.js", "js/vendor/pdf.worker.min.js", "js/vendor/pptxgen.bundle.js", "js/vendor/qrcode.js", "js/vendor/xlsx.full.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='share').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;
if(r.method=='POST'&&new URL(r.url).pathname.endsWith('/share')){e.respondWith((async()=>{const f=(await r.formData()).get('file');const c=await caches.open('share');await c.put('shared',new Response(f,{headers:{'x-name':encodeURIComponent(f.name),'content-type':f.type}}));return Response.redirect(self.registration.scope+'?shared=1',303)})());return}
if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(y=>y.put(r,c))}return x}).catch(()=>m)))});
