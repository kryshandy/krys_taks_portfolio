// Adresse publique du site : source unique pour les URL canoniques, le sitemap,
// robots.txt, les images de partage et les données structurées.
//
// Pour passer sur un domaine personnalisé (par ex. https://kryshandy.com) :
// rattacher le domaine au Worker dans Cloudflare, puis changer cette valeur
// (ou définir la variable d'environnement SITE_URL au build).
export const SITE_URL = (
  process.env.SITE_URL || 'https://krys-taks-portfolio.tchuentekryshandy-7da.workers.dev'
).replace(/\/+$/, '');
