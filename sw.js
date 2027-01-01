const cacheName='crack-survey-v3'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./icon.svg','./manifest.webmanifest']))))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const res=await fetch(e.request)
 if(res.ok&&['document','manifest','image'].includes(e.request.destination))await cache.put(e.request,res.clone())
 return res
 }catch{return await cache.match(e.request,{ignoreSearch:true})||await cache.match('./')}
 })())
})
