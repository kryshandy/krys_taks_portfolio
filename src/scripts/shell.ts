// Comportements de la coque du site. Aucun framework : chaque bloc est
// indépendant et le contenu reste entièrement lisible sans JavaScript.

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── Thème ─────────────────────────────────────────────── */
function setTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    /* stockage indisponible : le choix vaut pour la page courante */
  }
  $$('[data-theme-toggle]').forEach(b => b.setAttribute('aria-pressed', String(dark)));
  document.dispatchEvent(new CustomEvent('themechange'));
}
const toggleTheme = () => setTheme(!document.documentElement.classList.contains('dark'));

function initTheme() {
  const dark = document.documentElement.classList.contains('dark');
  $$('[data-theme-toggle]').forEach(b => {
    b.setAttribute('aria-pressed', String(dark));
    b.addEventListener('click', toggleTheme);
  });
}

/* ─── Dialogues (recruteur, palette) ────────────────────── */
function openDialog(id: string) {
  const d = document.getElementById(id) as HTMLDialogElement | null;
  if (!d || d.open) return;
  $$<HTMLDialogElement>('dialog[open]').forEach(o => o.close());
  d.showModal();
}

function initDialogs() {
  $$('[data-open-recruiter]').forEach(b =>
    b.addEventListener('click', () => openDialog('recruiter-panel'))
  );
  $$('[data-open-palette]').forEach(b => b.addEventListener('click', () => openPalette()));
  // Fermer en cliquant sur le fond.
  $$<HTMLDialogElement>('dialog').forEach(d =>
    d.addEventListener('click', e => {
      if (e.target === d) d.close();
    })
  );
  // Les liens internes d'un dialogue le ferment (ancres de la page courante).
  $$<HTMLAnchorElement>('dialog a[href^="/#"], dialog a[href^="#"]').forEach(a =>
    a.addEventListener('click', () => (a.closest('dialog') as HTMLDialogElement | null)?.close())
  );
  if (location.hash === '#recruteur') openDialog('recruiter-panel');
}

/* ─── Palette de commandes ──────────────────────────────── */
let paletteIndex = 0;

function visibleCommands() {
  return $$('[data-cmd]').filter(li => !li.hidden);
}

function selectCommand(i: number) {
  const items = visibleCommands();
  if (!items.length) return;
  paletteIndex = (i + items.length) % items.length;
  items.forEach((li, j) => li.setAttribute('aria-selected', String(j === paletteIndex)));
  const current = items[paletteIndex];
  if (!current) return;
  current.scrollIntoView({ block: 'nearest' });
  $('[data-palette-input]')?.setAttribute('aria-activedescendant', current.id);
}

function filterCommands(q: string) {
  const terms = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/\s+/).filter(Boolean);
  let shown = 0;
  $$('[data-cmd]').forEach(li => {
    const hay = (li.dataset.search ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '');
    const ok = terms.every(t => hay.includes(t));
    li.hidden = !ok;
    if (ok) shown++;
  });
  const empty = $('[data-palette-empty]');
  if (empty) empty.hidden = shown > 0;
  selectCommand(0);
}

async function runCommand(li: HTMLElement) {
  const palette = document.getElementById('command-palette') as HTMLDialogElement;
  const { action, value = '' } = li.dataset;
  const toast = $('[data-palette-toast]');
  switch (action) {
    case 'href':
      palette.close();
      location.href = value;
      break;
    case 'external':
      palette.close();
      window.open(value, '_blank', 'noopener');
      break;
    case 'copy':
      try {
        await navigator.clipboard.writeText(value);
        if (toast) toast.textContent = 'Copié ✓';
      } catch {
        if (toast) toast.textContent = value;
      }
      break;
    case 'theme':
      toggleTheme();
      break;
    case 'recruiter':
      openDialog('recruiter-panel');
      break;
  }
}

function openPalette() {
  const input = $<HTMLInputElement>('[data-palette-input]');
  openDialog('command-palette');
  if (input) {
    input.value = '';
    filterCommands('');
    input.focus();
  }
}

function initPalette() {
  const input = $<HTMLInputElement>('[data-palette-input]');
  const list = $('[data-palette-list]');
  if (!input || !list) return;

  input.addEventListener('input', () => filterCommands(input.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectCommand(paletteIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectCommand(paletteIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const li = visibleCommands()[paletteIndex];
      if (li) void runCommand(li);
    }
  });
  list.addEventListener('click', e => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('[data-cmd]');
    if (li) void runCommand(li);
  });

  document.addEventListener('keydown', e => {
    const target = e.target as HTMLElement;
    const typing = /INPUT|TEXTAREA|SELECT/.test(target.tagName) || target.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      openPalette();
    } else if (e.key === '/' && !typing) {
      e.preventDefault();
      openPalette();
    }
  });
}

/* ─── Séquence de démarrage ─────────────────────────────── */
function initBoot() {
  const tpl = document.getElementById('boot-template') as HTMLTemplateElement | null;
  if (!tpl || reducedMotion()) return;
  try {
    if (sessionStorage.getItem('booted')) return;
    sessionStorage.setItem('booted', '1');
  } catch {
    return; // pas de stockage : on ne rejoue pas le boot à chaque page
  }
  const node = tpl.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined;
  if (!node) return;
  document.body.appendChild(node);
  let done = false;
  const leave = () => {
    if (done) return;
    done = true;
    node.classList.add('is-leaving');
    setTimeout(() => node.remove(), 520);
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') leave();
  };
  node.addEventListener('click', leave);
  document.addEventListener('keydown', onKey);
  setTimeout(leave, 880);
}

/* ─── Hors-ligne ────────────────────────────────────────── */
function setStatus(state: 'online' | 'ready' | 'offline') {
  const labels = {
    online: 'En ligne',
    ready: 'Disponible hors-ligne',
    offline: 'Hors réseau — tout fonctionne',
  };
  $$('[data-offline-status]').forEach(el => {
    el.dataset.state = state;
    const label = $('[data-label]', el);
    if (label) label.textContent = labels[state];
  });
}

function initOffline() {
  let cached = false;
  const refresh = () => setStatus(!navigator.onLine ? 'offline' : cached ? 'ready' : 'online');
  window.addEventListener('online', refresh);
  window.addEventListener('offline', refresh);
  refresh();

  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  navigator.serviceWorker
    .register('/sw.js', { scope: '/' })
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      cached = true;
      refresh();
    })
    .catch(() => {
      /* sans service worker, le site reste un site en ligne normal */
    });
}

/* ─── Révélations au défilement ─────────────────────────── */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || reducedMotion()) {
    els.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    entries =>
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach(el => io.observe(el));
}

/* ─── Menu mobile : fermer après un clic ────────────────── */
function initMobileMenu() {
  $$<HTMLDetailsElement>('[data-mobile-menu]').forEach(d => {
    d.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('a')) d.open = false;
    });
    document.addEventListener('click', e => {
      if (d.open && !d.contains(e.target as Node)) d.open = false;
    });
  });
}

initTheme();
initBoot();
initDialogs();
initPalette();
initOffline();
initReveal();
initMobileMenu();
