const prefix='vegas27-'+self.registration.scope
const version=prefix+'-1'
const files=['index.html','app.js','style.css','icon-192.png','icon-512.png','manifest.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(!files.includes(path))return
 e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.open(version).then(c=>c.match(path))))
}
