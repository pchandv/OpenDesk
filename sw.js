const version = 'opendesk-shell-5'
const shell = ['./','./index.html','./desktop.js?v=4','./app.webmanifest','./icon.svg','./studios/apps.js?v=4','./studios/es.js']
self.addEventListener('install', e => e.waitUntil(caches.open(version).then(c => c.addAll(shell))))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(k => k.startsWith('opendesk-shell-') && k !== version).map(k => caches.delete(k))))))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !shell.some(p => new URL(p,self.registration.scope).href === e.request.url)) return
  e.respondWith(caches.open(version).then(async c => {
    try {
      const response = await fetch(e.request)
      if (response.ok) { await c.put(e.request,response.clone()); return response }
      return (await c.match(e.request)) || response
    } catch { return (await c.match(e.request)) || Response.error() }
  }))
})
