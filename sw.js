// Iron System offline support. Pages load from the network when there is one, and from this cache when there isn't.
const V = 'iron-fa979a3e89'
const CORE = ["./", "index.html", "manifest.webmanifest", "vendor/html5-qrcode.min.js", "vendor/fb.js", "food/usda.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "img/back-extension-1.svg", "img/back-extension-2.svg", "img/back-extension-3.svg", "img/barbell-row-1.svg", "img/barbell-row-2.svg", "img/barbell-row-3.svg", "img/bench-press-1.svg", "img/bench-press-2.svg", "img/bench-press-3.svg", "img/bicep-curl-1.svg", "img/bicep-curl-2.svg", "img/bicep-curl-3.svg", "img/bodyweight-squat-1.svg", "img/bodyweight-squat-2.svg", "img/bodyweight-squat-3.svg", "img/bulgarian-split-squat-1.svg", "img/bulgarian-split-squat-2.svg", "img/bulgarian-split-squat-3.svg", "img/cable-crunch-1.svg", "img/cable-crunch-2.svg", "img/cable-crunch-3.svg", "img/chin-up-1.svg", "img/chin-up-2.svg", "img/chin-up-3.svg", "img/crunch-1.svg", "img/crunch-2.svg", "img/crunch-3.svg", "img/cycling-1.svg", "img/cycling-2.svg", "img/cycling-3.svg", "img/deadlift-1.svg", "img/deadlift-2.svg", "img/deadlift-3.svg", "img/dumbbell-bench-press-1.svg", "img/dumbbell-bench-press-2.svg", "img/dumbbell-bench-press-3.svg", "img/dumbbell-fly-1.svg", "img/dumbbell-fly-2.svg", "img/dumbbell-fly-3.svg", "img/dumbbell-overhead-tricep-extension-1.svg", "img/dumbbell-overhead-tricep-extension-2.svg", "img/dumbbell-overhead-tricep-extension-3.svg", "img/dumbbell-romanian-deadlift-1.svg", "img/dumbbell-romanian-deadlift-2.svg", "img/dumbbell-romanian-deadlift-3.svg", "img/dumbbell-shrug-1.svg", "img/dumbbell-shrug-2.svg", "img/dumbbell-shrug-3.svg", "img/ez-bar-curl-1.svg", "img/ez-bar-curl-2.svg", "img/ez-bar-curl-3.svg", "img/face-pull-1.svg", "img/face-pull-2.svg", "img/face-pull-3.svg", "img/farmer-carry-1.svg", "img/farmer-carry-2.svg", "img/farmer-carry-3.svg", "img/forward-lunge-1.svg", "img/forward-lunge-2.svg", "img/forward-lunge-3.svg", "img/front-squat-1.svg", "img/front-squat-2.svg", "img/front-squat-3.svg", "img/glute-bridge-1.svg", "img/glute-bridge-2.svg", "img/glute-bridge-3.svg", "img/goblet-squat-1.svg", "img/goblet-squat-2.svg", "img/goblet-squat-3.svg", "img/hammer-curl-1.svg", "img/hammer-curl-2.svg", "img/hammer-curl-3.svg", "img/hanging-leg-raise-1.svg", "img/hanging-leg-raise-2.svg", "img/hanging-leg-raise-3.svg", "img/hip-thrust-1.svg", "img/hip-thrust-2.svg", "img/hip-thrust-3.svg", "img/incline-bench-press-1.svg", "img/incline-bench-press-2.svg", "img/incline-bench-press-3.svg", "img/incline-dumbbell-press-1.svg", "img/incline-dumbbell-press-2.svg", "img/incline-dumbbell-press-3.svg", "img/inverted-row-1.svg", "img/inverted-row-2.svg", "img/inverted-row-3.svg", "img/jump-rope-1.svg", "img/jump-rope-2.svg", "img/jump-rope-3.svg", "img/lat-pulldown-1.svg", "img/lat-pulldown-2.svg", "img/lat-pulldown-3.svg", "img/lateral-raise-1.svg", "img/lateral-raise-2.svg", "img/lateral-raise-3.svg", "img/leg-curl-1.svg", "img/leg-curl-2.svg", "img/leg-curl-3.svg", "img/leg-extension-1.svg", "img/leg-extension-2.svg", "img/leg-extension-3.svg", "img/leg-press-1.svg", "img/leg-press-2.svg", "img/leg-press-3.svg", "img/machine-chest-press-1.svg", "img/machine-chest-press-2.svg", "img/machine-chest-press-3.svg", "img/machine-row-1.svg", "img/machine-row-2.svg", "img/machine-row-3.svg", "img/machine-shoulder-press-1.svg", "img/machine-shoulder-press-2.svg", "img/machine-shoulder-press-3.svg", "img/one-arm-dumbbell-row-1.svg", "img/one-arm-dumbbell-row-2.svg", "img/one-arm-dumbbell-row-3.svg", "img/overhead-press-1.svg", "img/overhead-press-2.svg", "img/overhead-press-3.svg", "img/pike-push-up-1.svg", "img/pike-push-up-2.svg", "img/pike-push-up-3.svg", "img/plank-1.svg", "img/plank-2.svg", "img/plank-3.svg", "img/pull-up-1.svg", "img/pull-up-2.svg", "img/pull-up-3.svg", "img/push-up-1.svg", "img/push-up-2.svg", "img/push-up-3.svg", "img/rear-delt-fly-1.svg", "img/rear-delt-fly-2.svg", "img/rear-delt-fly-3.svg", "img/romanian-deadlift-1.svg", "img/romanian-deadlift-2.svg", "img/romanian-deadlift-3.svg", "img/rowing-1.svg", "img/rowing-2.svg", "img/rowing-3.svg", "img/running-1.svg", "img/running-2.svg", "img/running-3.svg", "img/russian-twist-1.svg", "img/russian-twist-2.svg", "img/russian-twist-3.svg", "img/seated-dumbbell-press-1.svg", "img/seated-dumbbell-press-2.svg", "img/seated-dumbbell-press-3.svg", "img/seated-row-1.svg", "img/seated-row-2.svg", "img/seated-row-3.svg", "img/side-plank-1.svg", "img/side-plank-2.svg", "img/side-plank-3.svg", "img/skull-crusher-1.svg", "img/skull-crusher-2.svg", "img/skull-crusher-3.svg", "img/squat-1.svg", "img/squat-2.svg", "img/squat-3.svg", "img/stair-climber-1.svg", "img/stair-climber-2.svg", "img/stair-climber-3.svg", "img/standing-calf-raise-1.svg", "img/standing-calf-raise-2.svg", "img/standing-calf-raise-3.svg", "img/treadmill-incline-walk-1.svg", "img/treadmill-incline-walk-2.svg", "img/treadmill-incline-walk-3.svg", "img/tricep-pushdown-1.svg", "img/tricep-pushdown-2.svg", "img/tricep-pushdown-3.svg", "img/walking-1.svg", "img/walking-2.svg", "img/walking-3.svg", "img/weighted-dip-1.svg", "img/weighted-dip-2.svg", "img/weighted-dip-3.svg", "img/wrist-curl-1.svg", "img/wrist-curl-2.svg", "img/wrist-curl-3.svg"]
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('iron-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()))
})
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com']
self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET') return
  const u = new URL(r.url)
  const same = u.origin === self.location.origin
  if (r.mode === 'navigate' || (same && (u.pathname.endsWith('/') || u.pathname.endsWith('/index.html')))) {
    e.respondWith((async () => {
      const c = await caches.open(V)
      const net = fetch(r).then(res => { if (res && res.ok) c.put('index.html', res.clone()); return res })
      const timeout = new Promise(ok => setTimeout(ok, 4000))
      try {
        const res = await Promise.race([net, timeout.then(() => null)])
        if (res) return res
      } catch (err) {}
      return (await c.match('index.html')) || net
    })())
    return
  }
  if (same || FONT_HOSTS.includes(u.host)) {
    e.respondWith((async () => {
      const c = await caches.open(V)
      const hit = await c.match(r, { ignoreSearch: same })
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res }).catch(() => null)
      if (hit) { e.waitUntil(net); return hit }
      return (await net) || Response.error()
    })())
  }
})
