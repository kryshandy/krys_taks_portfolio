// Génère /sw.js au build : le site entier (pages, CSS, JS, polices, images, CV)
// devient consultable hors-ligne après la première visite.
import type { APIRoute } from 'astro';
import { PERSONAL_INFO } from '../utils/constants';
import { allPagePaths } from '../utils/seo';

export const GET: APIRoute = async () => {
  const pages = await allPagePaths();
  const precache = [
    ...pages,
    PERSONAL_INFO.cvPath,
    '/images/profile.webp',
    '/favicon.svg',
    '/manifest.json',
  ];
  const version = `kh-${Date.now().toString(36)}`;

  const body = `/* Service worker — ${PERSONAL_INFO.displayName} — généré au build */
const VERSION = ${JSON.stringify(version)};
const PRECACHE = ${JSON.stringify(precache)};
const ASSET_RE = /\\/_astro\\/[^"')\\s]+/g;

// Pré-cache des pages + de tous les assets hachés qu'elles référencent (CSS, JS, polices).
async function precacheAll() {
  const cache = await caches.open(VERSION);
  await cache.addAll(PRECACHE);
  const assets = new Set();
  for (const path of PRECACHE.filter(p => p.endsWith('/'))) {
    const res = await cache.match(path);
    if (!res) continue;
    for (const m of (await res.clone().text()).match(ASSET_RE) || []) assets.add(m);
  }
  // Les polices sont référencées depuis les CSS : on les découvre au second niveau.
  for (const css of [...assets].filter(a => a.endsWith('.css'))) {
    try {
      const res = await fetch(css);
      for (const m of (await res.text()).match(ASSET_RE) || []) assets.add(m);
    } catch (e) {}
  }
  await Promise.all([...assets].map(a => cache.add(a).catch(() => {})));
}

self.addEventListener('install', event => {
  event.waitUntil(precacheAll().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages : réseau d'abord (contenu frais), cache en secours.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (await caches.match('/')))
    );
    return;
  }

  // Assets : cache d'abord (ils sont hachés, donc immuables), réseau sinon.
  event.respondWith(
    caches.match(req, { ignoreSearch: url.pathname.endsWith('.pdf') }).then(
      hit =>
        hit ||
        fetch(req).then(res => {
          if (res.ok && (url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/images/'))) {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
  });
};
