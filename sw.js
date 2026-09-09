// TEDxIET Lucknow - High-Speed Team Assets Cache Service Worker
const CACHE_NAME = 'tedx-team-cache-v3';

const TEAM_ASSETS = [
  'assets/Team Members/Sumit%20Bw.png',
  'assets/Team Members/Sumit%20Clr.png',
  'assets/Team Members/Aditya%20Bw.png',
  'assets/Team Members/Adittya%20Bhargav%20Clr.png',
  'assets/Team Members/Maynak%20BW.png',
  'assets/Team Members/Mayank%20Clr.png',
  'assets/Team Members/Swarnima%20BW.png',
  'assets/Team Members/Swarnima%20clr.png',
  'assets/Team Members/Vani%20BW.png',
  'assets/Team Members/Vani%20Clr.png',
  'assets/Team Members/Akriti%20BW.png',
  'assets/Team Members/Akriti%20Clr.png',
  'assets/Team Members/Shrestha%20BW.png',
  'assets/Team Members/Shrestha%20Clr.png',
  'assets/Team Members/Shruti%20Singh%20BW.png',
  'assets/Team Members/Shruti%20Singh%20Clr.png',
  'assets/Team Members/Shani%20BW.png',
  'assets/Team Members/Shani%20Clr.png',
  'assets/Team Members/Jaya%20BW.png',
  'assets/Team Members/Jaya%20Clr.png',
  'assets/Team Members/Anjali%20BW.png',
  'assets/Team Members/Anjali%20Clr.png',
  'assets/Team Members/Piyush%20BW.png',
  'assets/Team Members/Piyush%20Clr.png',
  'assets/Team Members/Trishala%20BW.png',
  'assets/Team Members/Trishala%20Clr.png',
  'assets/Team Members/Ankit%20Yadav%20BW.png',
  'assets/Team Members/Ankit%20Yadav%20Clr.png',
  'assets/Team Members/VVP%20BW.png',
  'assets/Team Members/VVP%20Clr.png',
  'assets/Team Members/Aditya%20Pal%20BW.png',
  'assets/Team Members/Aditya%20Pal%20clr.png',
  'assets/Team Members/Harsh%20BW.png',
  'assets/Team Members/Harsh%20Clr.png',
  'assets/Team Members/Aditya%20Pandey%20BW.png',
  'assets/Team Members/Aditya%20Pandey%20Clr.png',
  'assets/Team Members/SSY%20BW.png',
  'assets/Team Members/SSy%20Clr.png',
  'assets/Team Members/Ark%20bw.png',
  'assets/Team Members/Ark%20Clr.png',
  'assets/Team Members/SKS%20BW.png',
  'assets/Team Members/SKS%20clr.png',
  'assets/Team Members/Shivang%20bw.png',
  'assets/Team Members/Shivang%20clr.png',
  'assets/Team Members/Gnana%20BW.png',
  'assets/Team Members/Ayan%20Sir%20BW.png',
  'assets/Team Members/ayan%20sir%20clr.png',
  'assets/figma-team/card/portrait-color.png',
  'assets/Team Members/Gnana%20Vardhan.png',
  'assets/Team Members/Ayan%20Khan.png',
  'assets/Team Members/Licensee%20BG.png',
  'assets/Variant3.png',
  'assets/TEDxIET%20Lucknow.svg',
  'assets/speakers/hero-kaalchakra-cosmic.png',
  'assets/speakers/Speakers%20Card.png',
  'assets/speakers/cta-banner-wave.png',
  'assets/speakers/hero-metric-circle.png'
];

// Install Event - Pre-cache all team assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Add all assets, catching any individual error so entire install doesn't fail
      return Promise.allSettled(
        TEAM_ASSETS.map((url) =>
          fetch(url)
            .then((response) => {
              if (response.ok) {
                return cache.put(url, response);
              }
            })
            .catch((err) => {
              console.warn('[SW] Could not pre-cache asset:', url, err);
            })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up stale caches and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache-First strategy for images and assets
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Apply cache-first for team images and assets
  if (
    url.pathname.includes('/assets/Team Members/') ||
    url.pathname.includes('/assets/')
  ) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => {
          return cachedResponse;
        });
      })
    );
  }
});
