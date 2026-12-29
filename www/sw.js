const CACHE_NAME = 'cng-himra-v3';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',

  // 15 sprites
  './ressources/sprites/curl-biceps-debout.jpg',
  './ressources/sprites/curl-marteau.jpg',
  './ressources/sprites/developpe-epaules-banc.jpg',
  './ressources/sprites/elevations-laterales.jpg',
  './ressources/sprites/fente-bulgare.jpg',
  './ressources/sprites/fente-etirement.jpg',
  './ressources/sprites/gainage-planche.jpg',
  './ressources/sprites/goblet-squat.jpg',
  './ressources/sprites/jogging-foulee.jpg',
  './ressources/sprites/pompes-declinees.jpg',
  './ressources/sprites/pompes-explosives.jpg',
  './ressources/sprites/pompes-lentes-311.jpg',
  './ressources/sprites/souleve-terre-halteres.jpg',
  './ressources/sprites/sprint-montees-genoux.jpg',
  // + 15e sprite si tu en as un autre dans sprites/

  // 15 comparatifs OK/KO
  './ressources/ok-ko/curl-biceps-debout-okko.jpg',
  './ressources/ok-ko/curl-marteau-okko.jpg',
  './ressources/ok-ko/developpe-epaules-banc-okko.jpg',
  './ressources/ok-ko/elevations-laterales-okko.jpg',
  './ressources/ok-ko/fente-bulgare-okko.jpg',
  './ressources/ok-ko/fente-etirement-okko.jpg',
  './ressources/ok-ko/gainage-planche-okko.jpg',
  './ressources/ok-ko/goblet-squat-okko.jpg',
  './ressources/ok-ko/jogging-foulee-okko.jpg',
  './ressources/ok-ko/pompes-declinees-okko.jpg',
  './ressources/ok-ko/pompes-explosives-okko.jpg',
  './ressources/ok-ko/pompes-lentes-311-okko.jpg',
  './ressources/ok-ko/souleve-terre-halteres-okko.jpg',
  './ressources/ok-ko/sprint-montees-genoux-okko.jpg'
  // + 15e comparatif si tu en as un autre dans ok-ko/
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
