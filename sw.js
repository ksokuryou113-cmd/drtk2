// Cache only the public calculator at this project's own GitHub Pages scope.
const version='417a983e18216dbafd496ba4b05022a99e13109f';
const prefix='drtk2-national-app-';
const cacheName=prefix+version;
const home=self.registration.scope;
async function checked(response){
  if(!response.ok||response.redirected||!response.headers.get('content-type')?.includes('text/html'))return false;
  const html=await response.clone().text();
  return html.includes('name="app-revision" content="'+version+'"')&&html.includes('function decodeJapan')&&html.includes('</html>');
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const response=await fetch(home,{cache:'reload',credentials:'omit'});
  if(!await checked(response))throw Error('Incomplete or outdated application');
  const cache=await caches.open(cacheName);
  await cache.put(home,response);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
    if((key.startsWith(prefix)||key.startsWith('drtk2-zone3-app-'))&&key!==cacheName)await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  url.hash='';url.search='';
  if(request.method!=='GET'||request.mode!=='navigate'||![home,home+'index.html'].includes(url.href))return;
  event.respondWith((async()=>{
    const cached=await caches.match(home,{cacheName});
    if(cached)return cached;
    const response=await fetch(request);
    if(await checked(response)){
      try{await (await caches.open(cacheName)).put(home,response.clone())}catch{}
    }
    return response;
  })());
});
