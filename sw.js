const C='willow-v46.10',FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "commissioner-greek.woff2", "commissioner-latin.woff2", "vollkorn-greek.woff2", "vollkorn-latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('willow-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// The page: newest version when online, saved copy when offline or slow. Everything else: saved copy first.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
if(r.mode=='navigate'){const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put('./',x.clone());return x});e.waitUntil(net.catch(()=>{}));
e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await caches.match('./')||net))}
else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
// Notifications: show what the reminder service sent, and open the app on tap.
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil((async()=>{await self.registration.showNotification(d.t||'Willow',{body:d.b||'',tag:d.g||'willow',icon:'icon-192.png'});if(d.g=='timer')try{for(const n of await self.registration.getNotifications({tag:'start'}))n.close()}catch(x){}})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(a=>a.length?a[0].focus():self.clients.openWindow('./')))});
