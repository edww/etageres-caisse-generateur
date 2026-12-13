const CACHE="soundbox-v0.2.3";
const FILES=["./","./index.html","./style.css","./app.js","./demo-sounds.js","./demo-sounds-2.js","./manifest.webmanifest","./icon.svg","./version.json"];

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("soundbox-")&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);

  if(url.origin===self.location.origin&&url.pathname.endsWith("/version.json")){
    event.respondWith(fetch(request,{cache:"no-store"}));
    return;
  }

  if(request.mode==="navigate"){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request,{cache:"no-store"});
        if(response.ok){
          const cache=await caches.open(CACHE);
          await cache.put(new URL("./index.html",self.registration.scope).href,response.clone());
        }
        return response;
      }catch{
        return (await caches.match(new URL("./index.html",self.registration.scope).href))||Response.error();
      }
    })());
    return;
  }

  event.respondWith((async()=>{
    const cached=await caches.match(request);
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response.ok&&url.origin===self.location.origin){
        const cache=await caches.open(CACHE);
        await cache.put(request,response.clone());
      }
      return response;
    }catch{
      return Response.error();
    }
  })());
});
