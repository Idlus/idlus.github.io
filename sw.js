// Idlus est fermé (décembre 2026) : ce service worker remplace l'ancien, vide tous les caches du jeu,
// se désinscrit et recharge les onglets ouverts sur la page d'adieu.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
