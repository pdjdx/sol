// Generated at build time. Do not edit.
const PREFIX = "sol-"
const VERSION = "f01c3a4ac1e3"
const CACHE = PREFIX + VERSION
const FILES = ["assets/poppins-latin-600-normal-zEkxB9Mr.woff2","assets/dongle-latin-700-normal-mq2Ai2U8.woff2","assets/index-DukV_5gA.css","assets/index-mH2_2leQ.js","assets/dealer.worker-B02GBUar.js","index.html"]
const PAGE = 'index.html'
const PAGE_NEEDS = ["assets/index-DukV_5gA.css","assets/index-mH2_2leQ.js"]

// One file of this build, fresh from the server: the version in the address
// makes it an address no cache has seen, and 'reload' skips the browser's own.
async function fetchFresh(file) {
  const response = await fetch(file + '?v=' + VERSION, { cache: 'reload' })
  if (!response.ok) throw new Error('could not fetch ' + file + ' (' + response.status + ')')
  if (file === PAGE) {
    const text = await response.clone().text()
    if (!PAGE_NEEDS.every((needed) => text.includes(needed))) throw new Error('the page is from another build')
  }
  return response
}

// Nothing is stored until every file has arrived and the page has been checked.
async function storeBuild() {
  const responses = await Promise.all(FILES.map(fetchFresh))
  const cache = await caches.open(CACHE)
  await Promise.all(FILES.map((file, index) => cache.put(file, responses[index])))
}

self.addEventListener('install', (event) => {
  event.waitUntil(storeBuild().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const stored = await cache.match(request.mode === 'navigate' ? PAGE : request, { ignoreSearch: true })
      return stored || fetch(request)
    }),
  )
})
