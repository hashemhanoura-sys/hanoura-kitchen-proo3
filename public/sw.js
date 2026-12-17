var C='hanoura-v1';
var F=['./','index.html','manifest.json','icon-512.png','https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(new Request(u,{mode:u.indexOf('http')===0?'no-cors':'same-origin'})).catch(function(){});}));}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'){return;}e.respondWith(fetch(e.request).then(function(r){var copy=r.clone();caches.open(C).then(function(c){c.put(e.request,copy);});return r;}).catch(function(){return caches.match(e.request);}));});
