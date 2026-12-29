const CACHE_NAME = 'cng-himra-v3';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',

  // 15 sprites
  './assets/sprites/curl-biceps-debout.jpg',
  './assets/sprites/curl-marteau.jpg',
  './assets/sprites/developpe-epaules-banc.jpg',
  './assets/sprites/elevations-laterales.jpg',
  './assets/sprites/fente-bulgare.jpg',
  './assets/sprites/fente-etirement.jpg',
  './assets/sprites/gainage-planche.jpg',
  './assets/sprites/goblet-squat.jpg',
  './assets/sprites/jogging-foulee.jpg',
  './assets/sprites/mollets-debout.jpg',
  './assets/sprites/pompes-declinees.jpg',
  './assets/sprites/pompes-explosives.jpg',
  './assets/sprites/pompes-lentes-311.jpg',
  './assets/sprites/rowing-unilateral-haltere.jpg',
  './assets/sprites/souleve-terre-halteres.jpg',

  // 15 comparatifs OK/KO
  './assets/ok-ko/curl-biceps-debout-okko.jpg',
  './assets/ok-ko/curl-marteau-okko.jpg',
  './assets/ok-ko/developpe-epaules-banc-okko.jpg',
  './assets/ok-ko/elevations-laterales-okko.jpg',
  './assets/ok-ko/fente-bulgare-okko.jpg',
  './assets/ok-ko/fente-etirement-okko.jpg',
  './assets/ok-ko/gainage-planche-okko.jpg',
  './assets/ok-ko/goblet-squat-okko.jpg',
  './assets/ok-ko/jogging-foulee-okko.jpg',
  './assets/ok-ko/mollets-debout-okko.jpg',
  './assets/ok-ko/pompes-declinees-okko.jpg',
  './assets/ok-ko/pompes-explosives-okko.jpg',
  './assets/ok-ko/pompes-lentes-311-okko.jpg',
  './assets/ok-ko/rowing-unilateral-haltere-okko.jpg',
  './assets/ok-ko/souleve-terre-halteres-okko.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
