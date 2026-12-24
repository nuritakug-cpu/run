/* RUNSWv1：RUN. の通知の受け口。RUN.（/run/）の中だけで動く。TOP RUN PORTAL・旅ランの通知には関係しない */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const ok=l=>/^#[a-z-]+(\/[a-z0-9]+)?$/.test(l||'')?l:'#notices';
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let d={};try{d=e.data.json()}catch{}
  await self.registration.showNotification(String(d.t||'RUN.').slice(0,100),{body:String(d.b||''),tag:String(d.n||'run'),data:{link:ok(d.u)},icon:'RUNICON192v1.png',badge:'RUNICON192v1.png',lang:'ja'});
  try{const n=(await self.registration.getNotifications()).length;await self.navigator.setAppBadge?.(Math.max(1,n))}catch{}
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const link=ok(e.notification.data?.link);e.waitUntil((async()=>{
  const all=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=all.find(x=>/RUNPORTALv\d+\.html/.test(x.url));
  if(c){await c.focus();c.postMessage({run:'open',link});return}
  await self.clients.openWindow('./index.html'+link);
})())});
