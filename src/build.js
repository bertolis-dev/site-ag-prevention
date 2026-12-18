// Génère toutes les pages du site AG Prévention.
// Usage, depuis la racine du dépôt : node src/build.js .
// Les pages HTML sont générées : on modifie ce fichier (et src/site.css), jamais les .html à la main.
// Le CSS de src/site.css est minifié et intégré dans chaque page.
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const CSS_SRC = fs.existsSync(path.join(__dirname, 'site.css')) ? path.join(__dirname, 'site.css') : path.join(OUT, 'css/site.css');
const MIN = (c) => c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}').trim();
// Les décorations de fin d'année (blocs FETES et FLOCONS) vont dans css/fetes.css,
// chargé seulement pendant les fêtes et sans bloquer l'affichage.
const RAW = fs.readFileSync(CSS_SRC, 'utf8');
const FETES_RE = /\/\* (FETES|FLOCONS)-START[\s\S]*?\1-END \*\//g;
const HALLO_RE = /\/\* HALLO-START[\s\S]*?HALLO-END \*\//g;
const PAQUES_RE = /\/\* PAQUES-START[\s\S]*?PAQUES-END \*\//g;
const JUILLET_RE = /\/\* JUILLET-START[\s\S]*?JUILLET-END \*\//g;
const CSS = MIN(RAW.replace(FETES_RE, '').replace(HALLO_RE, '').replace(PAQUES_RE, '').replace(JUILLET_RE, ''));
fs.mkdirSync(path.join(OUT, 'css'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'css/fetes.css'), MIN((RAW.match(FETES_RE) || []).join('\n')));
fs.writeFileSync(path.join(OUT, 'css/halloween.css'), MIN((RAW.match(HALLO_RE) || []).join('\n')));
fs.writeFileSync(path.join(OUT, 'css/paques.css'), MIN((RAW.match(PAQUES_RE) || []).join('\n')));
fs.writeFileSync(path.join(OUT, 'css/juillet.css'), MIN((RAW.match(JUILLET_RE) || []).join('\n')));

const NAV = [
  ['index.html', 'Accueil'],
  ['metiers.html', 'Nos métiers'],
  ['methode.html', 'Notre méthode'],
  ['engagements.html', 'Nos engagements'],
  ['ag-connect.html', 'AG-Connect'],
  ['equipe.html', "L'équipe"],
  ['contact.html', 'Contact'],
];

const I = {
  home: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20M5 20V9l7-5 7 5v11M9 20v-6h6v6"/></svg>',
  shield: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  search: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#13213a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8 11h6M11 8v6"/></svg>',
  clock: (c = '#fff') => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>`,
  doc: (c = '#fff') => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`,
  people: (c = '#fff') => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="8" r="3.2"/><circle cx="16.5" cy="9.5" r="2.7"/><path d="M2.5 19c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5M13.5 15c.9-.9 2-1.4 3-1.4 2.3 0 4 1.4 4.5 4.4"/></svg>`,
  badge: (c = '#fff') => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/></svg>`,
  pin: (c = '#fff') => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  cam: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>',
  clk: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
  pdf: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M12 12v6M9 15l3 3 3-3"/></svg>',
  folder: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
  law: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b77a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0z"/></svg>',
  check: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

const ALT = {
  grues: 'Grues au-dessus d’un chantier de fondations en béton',
  plans: 'Plan d’architecte bleu d’un bâtiment à plusieurs étages',
  armature: 'Tour vitrée en construction avec sa grue, sous un ciel bleu',
  tablette: 'Gratte-ciel vitrés et grue de chantier sous un ciel nuageux',
  inspection: 'Façade d’une tour en construction avec grue et vitrages',
  mesure: 'Vue aérienne d’un chantier avec grue et fondations',
  accord: 'Grues de chantier en silhouette au coucher du soleil',
  contreplongee: 'Grues vues en contre-plongée au sommet d’un bâtiment',
  architecte: 'Maquette d’architecte d’un bâtiment entouré d’arbres',
  industrie: 'Vue aérienne d’un grand chantier industriel avec grues et engins',
  echafaudage: 'Façade rouge entièrement couverte d’échafaudages',
  ferraillage: 'Structure en béton armé d’un bâtiment en cours d’élévation',
  charpente: 'Charpente en bois vue en contre-plongée sur un ciel bleu',
  equipe: 'Grands immeubles en construction entourés de grues',
  papier: 'Maquette blanche et plans d’architecte au mur',
};
const pic = (n, cls = 'ph', eager = false, sizes = '(max-width: 800px) 100vw, 1240px') => `<div class="${cls}"><img src="img/photos/${n}-800.webp" srcset="img/photos/${n}-800.webp 800w, img/photos/${n}-1280.webp 1280w" sizes="${sizes}" width="1280" height="800" alt="${ALT[n]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
const HERO_IMG = { 'metiers.html': 'industrie', 'methode.html': 'inspection', 'engagements.html': 'mesure', 'equipe.html': 'accord', 'contact.html': 'contreplongee', 'devis.html': 'architecte' };
const EXPLORE = [
  ['metiers.html', 'Nos métiers', 'Coordination SPS, prévention HSE, audit : le détail des missions.', 'plans'],
  ['methode.html', 'Notre méthode', 'Six étapes, six livrables datés, du cadrage à l’archivage.', 'inspection'],
  ['engagements.html', 'Nos engagements', 'Des délais chiffrés et une suppléance garantie.', 'mesure'],
  ['ag-connect.html', 'AG-Connect', 'Tout votre dossier prévention, accessible 24 h/24.', 'tablette'],
  ['equipe.html', "L'équipe", 'Deux associés fondateurs, CSPS Niveau 1.', 'accord'],
  ['contact.html', 'Contact', 'Un échange de 15 minutes suffit pour cadrer un besoin.', 'contreplongee'],
];
function explore(file) {
  const i = EXPLORE.findIndex((e) => e[0] === file);
  const picks = [1, 2, 3].map((k) => EXPLORE[((i < 0 ? -1 : i) + k + EXPLORE.length) % EXPLORE.length]);
  return `<section class="alt explore" aria-labelledby="h-explore">
  <div class="wide">
    <h2 id="h-explore" class="r">Continuer la visite</h2>
    <div class="grid g3 m-snap" role="region" aria-label="Autres pages du site" tabindex="0">${picks.map((e, k) => `<a class="tile photo r${k ? ' d' + k : ''}" href="${e[0]}">${pic(e[3], 'ph', false, '(max-width: 640px) 82vw, 400px')}<div class="tb"><h3>${e[1]}</h3><p>${e[2]}</p><span class="link">Voir la page</span></div></a>`).join('')}</div>
  </div>
</section>`;
}
const GALLERY = [['ferraillage', 'Gros œuvre'], ['echafaudage', 'Travail en hauteur'], ['industrie', 'Sites industriels'], ['charpente', 'Charpente et levage'], ['mesure', 'Contrôle terrain'], ['equipe', 'Coactivité']];
const gallery = `<section class="gallery-sec" aria-labelledby="h-terrain">
  <div class="wide">
    <div class="gal-head">
      <div><p class="eyebrow r">Sur le terrain</p><h2 id="h-terrain" class="r d1">Là où se joue la sécurité.</h2></div>
      <p class="lead r d2">Gros œuvre, travail en hauteur, levage, sites en exploitation : nos missions se vivent sur le chantier, au plus près des équipes.</p>
    </div>
  </div>
  <div class="gallery r" role="region" aria-label="Galerie de chantiers, faire défiler horizontalement" tabindex="0">${GALLERY.map((g) => `<figure>${pic(g[0], 'ph', false, '(max-width: 640px) 80vw, 460px')}<figcaption>${g[1]}</figcaption></figure>`).join('')}</div>
  <p class="wide small gal-note">Photos d’illustration.</p>
</section>`;

const HAT = '<svg class="hat" viewBox="0 0 150 120" aria-hidden="true" focusable="false"><defs><linearGradient id="nhr" x1="0" x2="1"><stop offset="0" stop-color="#c4313b"/><stop offset=".6" stop-color="#b3262e"/><stop offset="1" stop-color="#8f1d24"/></linearGradient><linearGradient id="nhf" gradientUnits="userSpaceOnUse" x1="0" y1="27" x2="0" y2="57"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#faf7f1"/><stop offset="1" stop-color="#e9e2d5"/></linearGradient><radialGradient id="nhp" gradientUnits="userSpaceOnUse" cx="54" cy="1" r="16"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f6f2ea"/><stop offset="1" stop-color="#e3dbcc"/></radialGradient></defs><g transform="translate(60 50)"><path d="M-38 34C-38 2-21-29 7-34C30-38 51-25 61-4L51 2C45-10 37-16 29-15C35-2 38 15 38 34Z" fill="url(#nhr)"/><path d="M7-34C30-38 51-25 61-4L51 2C45-10 37-16 29-15C25-24 17-31 7-34Z" fill="#8f1d24"/><path fill="#d3cab8" d="M-51.1 35.4a8.3 8.3 0 1 0 16.6 0a8.3 8.3 0 1 0 -16.6 0M-48.1 48.5a8.4 8.4 0 1 0 16.8 0a8.4 8.4 0 1 0 -16.8 0M-44.6 35.4a8.6 8.6 0 1 0 17.2 0a8.6 8.6 0 1 0 -17.2 0M-42.3 46.7a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-39.4 35.2a8.8 8.8 0 1 0 17.6 0a8.8 8.8 0 1 0 -17.6 0M-34.4 47.2a7.9 7.9 0 1 0 15.8 0a7.9 7.9 0 1 0 -15.8 0M-33.3 36.2a8.8 8.8 0 1 0 17.6 0a8.8 8.8 0 1 0 -17.6 0M-29.0 47.4a8.1 8.1 0 1 0 16.2 0a8.1 8.1 0 1 0 -16.2 0M-26.0 36.3a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0 -15.4 0M-24.5 47.7a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-22.1 35.2a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0 -18.6 0M-17.8 46.4a8.8 8.8 0 1 0 17.6 0a8.8 8.8 0 1 0 -17.6 0M-14.6 35.0a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0 -18.6 0M-13.0 48.1a9.2 9.2 0 1 0 18.4 0a9.2 9.2 0 1 0 -18.4 0M-7.3 34.9a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-5.5 48.8a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-1.7 36.3a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0M0.9 47.8a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0 -15.4 0M4.4 36.4a8.3 8.3 0 1 0 16.6 0a8.3 8.3 0 1 0 -16.6 0M6.7 46.1a8.9 8.9 0 1 0 17.8 0a8.9 8.9 0 1 0 -17.8 0M9.8 35.6a8.9 8.9 0 1 0 17.8 0a8.9 8.9 0 1 0 -17.8 0M12.5 48.5a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0M16.2 36.9a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0M19.4 47.5a8.1 8.1 0 1 0 16.2 0a8.1 8.1 0 1 0 -16.2 0M20.1 34.2a9.2 9.2 0 1 0 18.4 0a9.2 9.2 0 1 0 -18.4 0M23.7 47.1a8.7 8.7 0 1 0 17.4 0a8.7 8.7 0 1 0 -17.4 0M27.9 35.4a7.9 7.9 0 1 0 15.8 0a7.9 7.9 0 1 0 -15.8 0M30.1 46.6a8.7 8.7 0 1 0 17.4 0a8.7 8.7 0 1 0 -17.4 0M34.2 36.7a7.9 7.9 0 1 0 15.8 0a7.9 7.9 0 1 0 -15.8 0M36.7 48.9a9.1 9.1 0 1 0 18.2 0a9.1 9.1 0 1 0 -18.2 0M-55.1 41.5a11.1 11.1 0 1 0 22.2 0a11.1 11.1 0 1 0 -22.2 0M32.9 41.5a11.1 11.1 0 1 0 22.2 0a11.1 11.1 0 1 0 -22.2 0M-45.5 41.2a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M-35.9 41.8a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M-27.6 41.1a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M-18.5 41.0a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M-8.7 41.6a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M0.2 40.8a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M7.7 42.4a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M17.8 41.1a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0M27.1 41.2a9.6 9.6 0 1 0 19.2 0a9.6 9.6 0 1 0 -19.2 0"/><path fill="url(#nhf)" d="M-49.5 35.4a6.7 6.7 0 1 0 13.4 0a6.7 6.7 0 1 0 -13.4 0M-46.5 48.5a6.8 6.8 0 1 0 13.6 0a6.8 6.8 0 1 0 -13.6 0M-43.0 35.4a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M-40.7 46.7a7.4 7.4 0 1 0 14.8 0a7.4 7.4 0 1 0 -14.8 0M-37.8 35.2a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0M-32.8 47.2a6.3 6.3 0 1 0 12.6 0a6.3 6.3 0 1 0 -12.6 0M-31.7 36.2a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0M-27.4 47.4a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M-24.4 36.3a6.1 6.1 0 1 0 12.2 0a6.1 6.1 0 1 0 -12.2 0M-22.9 47.7a7.4 7.4 0 1 0 14.8 0a7.4 7.4 0 1 0 -14.8 0M-20.5 35.2a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0 -15.4 0M-16.2 46.4a7.2 7.2 0 1 0 14.4 0a7.2 7.2 0 1 0 -14.4 0M-13.0 35.0a7.7 7.7 0 1 0 15.4 0a7.7 7.7 0 1 0 -15.4 0M-11.4 48.1a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0 -15.2 0M-5.7 34.9a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0 -12.8 0M-3.9 48.8a7.4 7.4 0 1 0 14.8 0a7.4 7.4 0 1 0 -14.8 0M-0.1 36.3a6.9 6.9 0 1 0 13.8 0a6.9 6.9 0 1 0 -13.8 0M2.5 47.8a6.1 6.1 0 1 0 12.2 0a6.1 6.1 0 1 0 -12.2 0M6.0 36.4a6.7 6.7 0 1 0 13.4 0a6.7 6.7 0 1 0 -13.4 0M8.3 46.1a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0 -14.6 0M11.4 35.6a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0 -14.6 0M14.1 48.5a6.9 6.9 0 1 0 13.8 0a6.9 6.9 0 1 0 -13.8 0M17.8 36.9a6.9 6.9 0 1 0 13.8 0a6.9 6.9 0 1 0 -13.8 0M21.0 47.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M21.7 34.2a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0 -15.2 0M25.3 47.1a7.1 7.1 0 1 0 14.2 0a7.1 7.1 0 1 0 -14.2 0M29.5 35.4a6.3 6.3 0 1 0 12.6 0a6.3 6.3 0 1 0 -12.6 0M31.7 46.6a7.1 7.1 0 1 0 14.2 0a7.1 7.1 0 1 0 -14.2 0M35.8 36.7a6.3 6.3 0 1 0 12.6 0a6.3 6.3 0 1 0 -12.6 0M38.3 48.9a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0M-53.5 41.5a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M34.5 41.5a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M-43.9 41.2a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-34.3 41.8a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-26.0 41.1a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-16.9 41.0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-7.1 41.6a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M1.8 40.8a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M9.3 42.4a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M19.4 41.1a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M28.7 41.2a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"/><path fill="#d3cab8" d="M48.5 5.0a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M57.7 6.0a6.7 6.7 0 1 0 13.4 0a6.7 6.7 0 1 0 -13.4 0M56.6 9.2a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0 -12.8 0M53.0 11.1a7.1 7.1 0 1 0 14.2 0a7.1 7.1 0 1 0 -14.2 0M47.5 10.1a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0 -12.8 0M45.2 6.6a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M45.7 1.9a6.6 6.6 0 1 0 13.2 0a6.6 6.6 0 1 0 -13.2 0M47.6 0.1a6.1 6.1 0 1 0 12.2 0a6.1 6.1 0 1 0 -12.2 0M51.1 -1.5a6.8 6.8 0 1 0 13.6 0a6.8 6.8 0 1 0 -13.6 0M55.5 0.4a7.1 7.1 0 1 0 14.2 0a7.1 7.1 0 1 0 -14.2 0"/><path fill="url(#nhp)" d="M50.0 5.0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M59.2 6.0a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0M58.1 9.2a4.9 4.9 0 1 0 9.8 0a4.9 4.9 0 1 0 -9.8 0M54.5 11.1a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0M49.0 10.1a4.9 4.9 0 1 0 9.8 0a4.9 4.9 0 1 0 -9.8 0M46.7 6.6a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M47.2 1.9a5.1 5.1 0 1 0 10.2 0a5.1 5.1 0 1 0 -10.2 0M49.1 0.1a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0M52.6 -1.5a5.3 5.3 0 1 0 10.6 0a5.3 5.3 0 1 0 -10.6 0M57.0 0.4a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0"/></g></svg>';
const WITCH = '<svg class="hat-h" viewBox="0 0 100 90" aria-hidden="true" focusable="false"><path d="M26 64C32 46 42 30 52 19C58 12 66 8 76 5C69 13 65 22 66 31C67 43 71 54 75 64Z" fill="#1c2b45"/><path d="M52 19C58 12 66 8 76 5C69 13 65 22 66 31C67 43 71 54 75 64H62C60 48 57 32 52 19Z" fill="#0b1424"/><ellipse cx="50" cy="68" rx="47" ry="10" fill="#0b1424"/><ellipse cx="50" cy="66" rx="40" ry="6" fill="#1c2b45"/><path d="M27 56Q50 62 73 56L75 64Q50 70 25 64Z" fill="#c9a96a"/><rect x="44" y="56.5" width="12" height="10" rx="1.5" fill="none" stroke="#e07a1f" stroke-width="2.4"/></svg>';
const EARS = '<svg class="hat-p" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g transform="rotate(-9 41 86)"><path d="M36 86C30 62 26 34 30 16C33 5 43 6 45 18C47 36 47 62 46 86Z" fill="#fff" stroke="#cfc4b4" stroke-width="1.8"/><path d="M38 78C34 58 32 36 34 22C36 14 41 15 42 22C43 37 43 58 43 78Z" fill="#f4c6cf"/></g><g transform="translate(100 0) scale(-1 1)"><g transform="rotate(-9 41 86)"><path d="M36 86C30 62 26 34 30 16C33 5 43 6 45 18C47 36 47 62 46 86Z" fill="#fff" stroke="#cfc4b4" stroke-width="1.8"/><path d="M38 78C34 58 32 36 34 22C36 14 41 15 42 22C43 37 43 58 43 78Z" fill="#f4c6cf"/></g></g><path d="M31 94Q50 68 69 94" stroke="#c9a96a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M33 91.6Q50 67.6 67 91.6" stroke="#e2c78f" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
const COCARDE = '<svg class="hat-j" viewBox="-20 -20 40 58" aria-hidden="true" focusable="false"><g transform="scale(1)"><path d="M-6 6L-14 34L-8 30L-4 36L0 10Z" fill="#1f3c88"/><path d="M6 6L14 34L8 30L4 36L0 10Z" fill="#c8102e"/><circle r="16" fill="#c8102e"/><circle r="11" fill="#fff"/><circle r="6" fill="#1f3c88"/><path transform="rotate(0)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(15)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(30)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(45)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(60)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(75)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(90)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(105)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(120)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(135)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(150)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(165)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(180)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(195)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(210)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(225)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(240)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(255)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(270)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(285)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(300)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(315)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(330)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/><path transform="rotate(345)" d="M0-16V-11.5" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/></g></svg>';
const logo = (w, lazy) => `<span class="lc"><img src="img/logo-ag-prevention.png" alt="AG Prévention" width="1710" height="528"${lazy ? ' loading="lazy"' : ''}></span>${HAT}${WITCH}${EARS}${COCARDE}`;

function header(active) {
  const links = NAV.map(([h, l]) => `<li><a href="${h}"${h === active ? ' aria-current="page"' : ''}>${l}</a></li>`).join('');
  return `<header class="nav">
  <div class="wide bar">
    <a href="index.html" class="logo" aria-label="AG Prévention, accueil">${logo()}</a>
    <nav aria-label="Navigation principale"><ul class="links">${links}</ul></nav>
    <div class="right">
      <a class="cta-devis" href="devis.html"${active === 'devis.html' ? ' aria-current="page"' : ''}>Demander un devis</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Ouvrir le menu"><svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" stroke-width="1.6"/></svg></button>
    </div>
  </div>
  <nav class="mnav" id="mnav" aria-label="Menu mobile"><ul>${links}</ul></nav>
</header>`;
}

const footer = `<footer>
  <div class="wide">
    <div class="top">
      <a href="index.html" class="logo" style="--w:120px" aria-label="AG Prévention, accueil">${logo(0, true)}</a>
      <span>Coordination SPS, prévention HSE, audit sécurité</span>
    </div>
    <div class="cols">
      <div><h2>Métiers</h2><ul><li><a href="coordination-sps.html">Coordination SPS</a></li><li><a href="coordination-sps-paris-ile-de-france.html">SPS Paris et Île-de-France</a></li><li><a href="prevention-hse.html">Prévention HSE</a></li><li><a href="duerp.html">Élaboration du DUERP</a></li><li><a href="plan-de-prevention.html">Plan de prévention</a></li><li><a href="audit-securite-chantier.html">Audit sécurité chantier</a></li></ul></div>
      <div><h2>Entreprise</h2><ul><li><a href="metiers.html">Tous nos métiers</a></li><li><a href="metiers.html#glossaire">Glossaire</a></li><li><a href="methode.html">Notre méthode</a></li><li><a href="engagements.html">Nos engagements</a></li><li><a href="equipe.html">L'équipe</a></li></ul></div>
      <div><h2>Outils</h2><ul><li><a href="ag-connect.html">AG-Connect</a></li><li><a href="ag-connect.html#mobile">AG-Mobile</a></li></ul></div>
      <div><h2>Contact</h2><ul><li><a href="devis.html">Demander un devis</a></li><li><a href="contact.html">Nous contacter</a></li><li><a href="mailto:contact@ag-prevention.com">contact@<wbr>ag-prevention.com</a></li><li><a href="tel:+33651321854">06 51 32 18 54</a></li><li><a href="tel:+33783307057">07 83 30 70 57</a></li></ul></div>
      <div><h2>Informations</h2><ul><li><a href="mentions-legales.html">Mentions légales et confidentialité</a></li><li><a href="mentions-legales.html#confidentialite">Données personnelles</a></li><li>45 bis avenue Alfred Belmontet, 92210 Saint-Cloud</li><li>Île-de-France et national</li></ul></div>
    </div>
    <p class="legal">AG Prévention, SAS au capital de 10&nbsp;000&nbsp;€, SIRET 100 581 404 00017, APE 7112B, TVA FR19100581404, RCS Nanterre, CPV 71317210&nbsp;: services de conseil en matière de santé et de sécurité<br>© 2026 AG Prévention. Tous droits réservés.</p>
  </div>
</footer>`;

const SITE = 'https://www.ag-prevention.com/';
const ORG = { '@type': ['ProfessionalService', 'Organization'], '@id': SITE + '#org', name: 'AG Prévention', legalName: 'AG-Prévention SAS', url: SITE, logo: SITE + 'img/logo-ag-prevention.png', image: SITE + 'img/og-ag-prevention.jpg',
  description: 'Coordination SPS de Niveau 1, prévention HSE, élaboration du DUERP, plans de prévention et audit sécurité.',
  email: 'contact@ag-prevention.com', telephone: '+33651321854', vatID: 'FR19100581404', taxID: '10058140400017',
  address: { '@type': 'PostalAddress', streetAddress: '45 bis avenue Alfred Belmontet', postalCode: '92210', addressLocality: 'Saint-Cloud', addressRegion: 'Île-de-France', addressCountry: 'FR' },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Île-de-France' }, { '@type': 'Country', name: 'France' }],
  founder: [{ '@type': 'Person', name: 'Éric Aubert', jobTitle: 'Associé fondateur, coordonnateur SPS Niveau 1' }, { '@type': 'Person', name: 'Nicolas Guesnon', jobTitle: 'Associé fondateur, coordonnateur SPS Niveau 1' }],
  knowsAbout: ['Coordination SPS', 'Coordonnateur SPS Niveau 1', 'Prévention HSE', 'DUERP', 'Plan de prévention', 'Audit sécurité chantier', 'ISO 45001'] };
const ldScript = (file, title, crumbs, extra) => {
  const g = [ORG, { '@type': 'WebSite', '@id': SITE + '#site', url: SITE, name: 'AG Prévention', inLanguage: 'fr-FR', publisher: { '@id': SITE + '#org' } }];
  if (file !== 'index.html') {
    const c = crumbs || [[file, title.split(/ [|:] /)[0]]];
    g.push({ '@type': 'BreadcrumbList', itemListElement: [['index.html', 'Accueil'], ...c].map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (h === 'index.html' ? '' : h) })) });
  }
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': g.concat(extra || []) }).replace(/</g, '\\u003c') + '</script>';
};
const mbar = (file) => file === 'devis.html' || file === 'merci.html' ? '' : '<nav class="mbar" aria-label="Actions rapides"><a href="tel:+33651321854"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>Appeler</a><a class="go" href="devis.html">Demander un devis</a></nav>';
function page({ file, title, desc, body, noindex, scripts = [], jsonld, crumbs }) {
  const url = SITE + (file === 'index.html' ? '' : file);
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#fbf9f4">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://www.ag-prevention.com/img/og-ag-prevention.jpg">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<link rel="icon" href="img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="img/favicon-180.png">
${(n => n ? '<link rel="preload" as="image" href="img/photos/' + n + '-800.webp" imagesrcset="img/photos/' + n + '-800.webp 800w, img/photos/' + n + '-1280.webp 1280w" imagesizes="(max-width: 800px) 100vw, 1240px" fetchpriority="high">\n' : '')(file === 'index.html' ? 'grues' : HERO_IMG[file])}<style>${CSS}</style>
${noindex ? '' : ldScript(file, title, crumbs, jsonld)}
<script>(function(){var d=new Date(),y=d.getFullYear(),m=d.getMonth(),j=d.getDate(),F=Math.floor,t=(location.search.match(/[?&]theme=(noel|halloween|paques|juillet)/)||[])[1];if(!t){var a=y%19,b=F(y/100),c=y%100,h=(19*a+b-F(b/4)-F((b-F((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*F(c/4)-h-c%4)%7,u=F((a+11*h+22*l)/451),n=h+l-7*u+114,x=Math.round((new Date(y,m,j)-new Date(y,F(n/31)-1,n%31+1))/864e5);t=m==11||(m==0&&j<=7)?'noel':(m==9&&j>=20)||(m==10&&j<=1)?'halloween':x>=-7&&x<=1?'paques':m==6&&j>=10&&j<=15?'juillet':''}var C={noel:['noel','fetes'],halloween:['hallo','halloween'],paques:['paques','paques'],juillet:['juillet','juillet']}[t];document.documentElement.className='js'+(C?' '+C[0]:'');if(C){var k=document.createElement('link');k.rel='stylesheet';k.href='css/'+C[1]+'.css';document.head.appendChild(k)}})()</script>
</head>
<body${mbar(file) ? ' class="has-mbar"' : ''}>
<a class="skip" href="#main">Aller au contenu</a>
<div class="neige" aria-hidden="true"><i class="n1"></i><i class="n2"></i><i class="n3"></i></div>
<div class="hallo-b"><p><span aria-hidden="true">✦</span> <span class="l">Toute l’équipe d’AG Prévention vous souhaite un <span class="c">joyeux Halloween</span> : ici, les seules frayeurs sont sur les décors, jamais sur le chantier</span><span class="m">Joyeux <span class="c">Halloween</span></span> <span aria-hidden="true">✦</span></p></div>
<div class="paq-b"><p><span aria-hidden="true">✿</span> <span class="l">Toute l’équipe d’AG Prévention vous souhaite de <span class="c">joyeuses Pâques</span> et un printemps en toute sécurité</span><span class="m">Joyeuses <span class="c">Pâques</span></span> <span aria-hidden="true">✿</span></p></div>
<div class="jui-b"><p><span class="b" aria-hidden="true">★</span> <span class="l">Toute l’équipe d’AG Prévention vous souhaite un <span class="c">joyeux 14 Juillet</span> et un bel été en toute sécurité</span><span class="m">Joyeux <span class="c">14 Juillet</span></span> <span class="r" aria-hidden="true">★</span></p></div>
<div class="fetes"><p><span aria-hidden="true">✦</span> <span class="l">Toute l’équipe d’AG Prévention vous souhaite de <span class="c">belles fêtes de fin d’année</span> et une excellente année en toute sécurité</span><span class="m c">Belles fêtes de fin d’année</span> <span aria-hidden="true">✦</span></p></div>
${header(file)}
<main id="main">
${body.replace('%%HEROIMG%%', HERO_IMG[file] ? `<div class="wide">${pic(HERO_IMG[file], 'ph phero-img', true)}</div>` : '')}
${EXPLORE.some((e) => e[0] === file) && file !== 'index.html' ? explore(file) : ''}
</main>
${footer}
${mbar(file)}
<script src="js/site.js" defer></script>${scripts.map((x) => `\n<script src="${x}" defer></script>`).join('')}
</body>
</html>
`;
}

const phero = (crumb, eyebrow, h1, lead, extra = '') => `<section class="phero">
  <div class="wrap">
    <p class="eyebrow">${eyebrow}</p>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    ${extra}
  </div>
  %%HEROIMG%%
</section>`;

const ctaBand = (h = 'Parlons de votre prochaine opération.', p = 'Un échange de 15 minutes suffit pour cadrer un besoin. Devis détaillé sous 24 h ouvrées.') => `<section class="cta-band">
  <div class="wrap">
    <h2 class="r">${h}</h2>
    <p class="lead r d1" style="max-width:640px;margin:18px auto 0">${p}</p>
    <div class="btns r d2"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="contact.html">Nous contacter</a></div>
  </div>
</section>`;

const next = () => '';
const nextOld = (prev, nxt) => `<div class="wide"><nav class="next" aria-label="Pages voisines">${prev ? `<a href="${prev[0]}"><span>Page précédente</span>‹ ${prev[1]}</a>` : '<span></span>'}${nxt ? `<a href="${nxt[0]}" style="text-align:right"><span>Page suivante</span>${nxt[1]} ›</a>` : ''}</nav></div>`;

const STEPS = [
  ['Cadrage', "Analyse du besoin et du contexte de l'opération : catégorie SPS ou périmètre de prévention, effectif, nature des travaux. Le périmètre de mission est contractualisé.", 'Proposition et périmètre de mission'],
  ['Conception', "Analyse des risques et des coactivités prévisibles. Rédaction du PGCSPS et ouverture du registre-journal, ou élaboration du DUERP et du plan de prévention.", 'PGCSPS, registre-journal, DUERP ou plan de prévention'],
  ['Préparation', "Inspections communes avec chaque entreprise, entretiens et visites préalables. Validation des modes opératoires, des installations de chantier et des protections collectives.", 'Comptes rendus d’inspection commune, modes opératoires validés'],
  ['Suivi', "Visites aux phases sensibles du chantier. Comptes rendus opposables diffusés sous 24 h, suivi du plan d'actions et animation du CISSCT lorsqu'il est requis.", 'Comptes rendus sous 24 h, plan d’actions'],
  ['Remise', "Levée des réserves, remise du DIUO ou du document unique finalisé, restitution au client et accompagnement dans la prise en main.", 'DIUO ou document unique finalisé'],
  ['Archivage', "Le dossier numérique est conservé et transmissible : DIUO pour les intervenants futurs sur l'ouvrage, historique du DUERP pour les mises à jour annuelles.", 'Dossier numérique archivé et transmissible'],
];

const SPS = ['Plan général de coordination (PGCSPS)', 'Harmonisation et analyse des PPSPS', 'DIUO et registre-journal de la coordination', 'Analyse des risques et étude de coactivité', 'Inspections communes et visites de chantier', 'Animation du CISSCT sur les opérations soumises', 'Comptes rendus écrits, opposables et datés'];
const HSE = ['Élaboration et mise à jour du DUERP', 'Plan de prévention entreprises extérieures', 'Visites de prévention et causeries chantier', 'Validation des modes opératoires', 'Indicateurs sécurité et reporting trimestriel', 'Animation des comités de pilotage sécurité', 'Diagnostic et plans d’action post-incident'];
const AUD = ['Diagnostic de la sécurité prévue pour les interventions de maintenance sur l’ouvrage', 'Audit de cohérence DUERP / réalité terrain', 'Recommandations chiffrées et hiérarchisées', 'Préparation à la certification ISO 45001', 'Retours d’expérience post-incident', 'Formation sécurité de l’encadrement et des compagnons', 'Mémoires techniques et réponses aux appels d’offres SPS'];
const li = (a) => a.map((x) => `<li>${x}</li>`).join('');

const ENG = [
  ['24', 'h', 'Devis détaillé', 'Envoyé sous 24 h ouvrées après réception du dossier complet.'],
  ['7', 'j', 'PGCSPS livré', 'Première version sous 7 jours après notification et réception des éléments.'],
  ['24', 'h', 'Compte rendu de visite', 'Rédigé après chaque visite et diffusé sous 24 h via AG-Mobile.'],
  ['15', 'j', 'DIUO remis', 'Sous 15 jours après réception des éléments validés par la maîtrise d’œuvre.'],
];
const engCards = ENG.map((e, i) => `<div class="card r${i ? ' d' + i : ''}"><span class="big">${e[0]}<small> ${e[1]}</small></span><h3>${e[2]}</h3><p>${e[3]}</p></div>`).join('');

const device = `<div class="device r d1" role="img" aria-label="Aperçu illustratif de l'application AG-Mobile, données fictives">
  <div class="screen">
    <div class="island"></div>
    <div class="app-head"><small>AG-MOBILE, APERÇU FICTIF</small><div>Opération de démonstration</div></div>
    <div class="app-body">
      <div class="row"><div><b>PGCSPS v2</b><i>Mis à jour aujourd'hui</i></div><span class="pill ok">Validé</span></div>
      <div class="row"><div><b>PPSPS, lot gros œuvre</b><i>Analyse en cours</i></div><span class="pill wait">En revue</span></div>
      <div class="row"><div><b>Visite n° 14</b><i>Compte rendu diffusé</i></div><span class="pill ok">24 h</span></div>
      <div class="photos" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <div class="row"><div><b>Registre-journal</b><i>32 entrées horodatées</i></div><span class="pill ok">À jour</span></div>
      <div class="export">Exporter en PDF</div>
    </div>
  </div>
</div>`;

const FEAT = [
  [I.folder, 'Un espace unique', 'PGCSPS, PPSPS, DUERP, registre-journal, photos et comptes rendus au même endroit.'],
  [I.cam, 'Photos horodatées', 'Photos de chantier classées par phase et par entreprise.'],
  [I.clk, 'Chronologie opposable', 'Reconstitution chronologique utilisable en cas de contrôle ou de litige.'],
  [I.pdf, 'Export PDF à tout moment', 'Un export horodaté du dossier, quand vous en avez besoin.'],
  [I.law, 'Traçabilité réglementaire', 'Conforme aux exigences du Code du travail (R. 4121-1, R. 4532).'],
];
const features = (n) => `<ul class="features">${FEAT.slice(0, n).map((f, i) => `<li class="r${i % 3 ? ' d' + (i % 3) : ''}"><div class="fi" aria-hidden="true">${f[0]}</div><div><strong>${f[1]}</strong><span>${f[2]}</span></div></li>`).join('')}</ul>`;

const ERIC = { ini: 'ÉA', bg: 'var(--navy)', name: 'Éric Aubert', yrs: '29 ans d’expérience opérationnelle BTP et industrie', tel: ['+33651321854', '06 51 32 18 54'], mail: 'e.aubert@ag-prevention.com',
  parcours: ['Direction d’activité CSPS au niveau national', 'Chef d’agence', 'AMO pour Aéroports de Paris, CDG Satellite 4', 'Parcours industriel international'] };
const NICO = { ini: 'NG', bg: 'var(--gold)', name: 'Nicolas Guesnon', yrs: '19 ans en coordination SPS et management QSE', tel: ['+33783307057', '07 83 30 70 57'], mail: 'n.guesnon@ag-prevention.com',
  parcours: ['Chef d’agence CSPS', 'Responsable QSE en entreprise générale', 'Responsable QSE dans le secteur de l’énergie', 'Licence Pro Sécurité, BTS Bâtiment'] };
const person = (p, d, full) => `<article class="person r${d}">
  <div class="avatar" style="background:${p.bg}" aria-hidden="true">${p.ini}</div>
  <h3>${p.name}</h3>
  <p class="role">Associé fondateur, CSPS Niveau 1</p>
  <p class="yrs">${p.yrs}</p>
  ${full ? `<ul class="checks">${li(p.parcours)}</ul>` : `<p class="bio">${p.parcours.join(', ')}.</p>`}
  <div class="contacts"><a href="tel:${p.tel[0]}">${p.tel[1]}</a><a href="mailto:${p.mail}">${p.mail.replace('@', '@<wbr>')}</a></div>
</article>`;

const CLIENTS = ['Maîtres d’ouvrage', 'Maîtres d’œuvre et architectes', 'Entreprises générales', 'Contractants généraux', 'Assistants à maîtrise d’ouvrage', 'Exploitants industriels', 'Gestionnaires de site'];
const SECTEURS = ['Bâtiment neuf', 'Réhabilitation et rénovation', 'Tertiaire et bureaux', 'Logement et résidentiel', 'Industrie', 'Infrastructures et génie civil', 'Maintenance sur site exploité'];
const pills = (a) => `<div class="pills r">${a.map((x) => `<span>${x}</span>`).join('')}</div>`;

/* ================= PAGES ================= */
const pages = [];

pages.push({ file: 'index.html', title: 'AG Prévention : coordonnateur SPS Niveau 1, prévention HSE et audit sécurité en Île-de-France',
  desc: 'Bureau de coordination SPS à Saint-Cloud : coordonnateurs SPS Niveau 1 toutes catégories, prévention HSE, DUERP, plan de prévention et audit sécurité chantier. Devis sous 24 h ouvrées.',
  body: `<section class="hero center" aria-labelledby="h-hero">
  <div class="wrap">
    <p class="eyebrow">Coordination SPS, prévention HSE, audit sécurité</p>
    <h1 id="h-hero">Maîtriser le risque.<br><span class="grad">Sur toute la durée de vie de l'opération.</span></h1>
    <p class="lead">Bâtiment, tertiaire, industrie, infrastructures&nbsp;: nous accompagnons maîtres d'ouvrage, maîtres d'œuvre, entreprises générales et exploitants industriels, de la conception à la réception.</p>
    <div class="btns"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">Appeler un associé</a></div>
    <p class="hero-note">Réponse sous 24 h ouvrées. Disponibles immédiatement en Île-de-France.</p>
  </div>
  <div class="hero-visual">
    <div class="site">${pic('grues', 'ph site-ph', true, '(max-width: 800px) 100vw, 1240px')}<div class="shade"></div>
      <ul class="stats">
        <li class="stat"><b>28<em> ans</em></b><span>d'expérience cumulée des associés</span></li>
        <li class="stat"><b>2,4<em> Md€</em></b><span>d'opérations majeures coordonnées</span></li>
        <li class="stat"><b>N<em>1</em></b><span>Niveau 1, habilités toutes catégories</span></li>
        <li class="stat"><b>24<em> h</em></b><span>pour recevoir un devis détaillé</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="alt" aria-labelledby="h-metiers">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Nos domaines d'intervention</p>
      <h2 id="h-metiers" class="r d1">Trois métiers.<br>Un seul fil conducteur.</h2>
      <p class="lead r d2" style="max-width:640px;margin-top:20px">Une société spécialisée à 100&nbsp;% dans la sécurité des opérations BTP, industrie et tertiaire.</p>
    </div>
    <div class="grid g3 m-snap" role="region" aria-label="Nos trois métiers" tabindex="0">
      <a class="tile photo r" href="coordination-sps.html">${pic('plans', 'ph', false, '(max-width: 640px) 82vw, 400px')}<div class="tb"><h3>Coordination SPS</h3><p class="ref">Code du travail R.&nbsp;4532-1 à R.&nbsp;4532-98</p><p>PGCSPS, PPSPS, DIUO, registre-journal, inspections communes et CISSCT. Prévenir les risques de coactivité, de la conception à la réception.</p><span class="link">Découvrir</span></div></a>
      <a class="tile photo r d1" href="prevention-hse.html">${pic('armature', 'ph', false, '(max-width: 640px) 82vw, 400px')}<div class="tb"><h3>Prévention HSE</h3><p class="ref">R.&nbsp;4121-1 (DUERP), R.&nbsp;4512-1 et suivants</p><p>Document unique, plans de prévention, visites et causeries, indicateurs et comités de pilotage sécurité.</p><span class="link">Découvrir</span></div></a>
      <a class="tile photo r d2" href="audit-securite-chantier.html">${pic('papier', 'ph', false, '(max-width: 640px) 82vw, 400px')}<div class="tb"><h3>Audit et conseil</h3><p class="ref">Référentiel ISO 45001</p><p>Audit de cohérence terrain, recommandations chiffrées, préparation ISO 45001, formation et mémoires techniques.</p><span class="link">Découvrir</span></div></a>
    </div>
    <div class="pills quick r"><a href="coordination-sps.html">Coordonnateur SPS Niveau 1</a><a href="coordination-sps-paris-ile-de-france.html">Coordination SPS Paris et Île-de-France</a><a href="duerp.html">Élaboration du DUERP</a><a href="plan-de-prevention.html">Plan de prévention</a><a href="audit-securite-chantier.html">Audit sécurité chantier</a></div>
  </div>
</section>

<section aria-labelledby="h-pourquoi">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Pourquoi AG Prévention</p>
      <h2 id="h-pourquoi" class="r d1">Des engagements écrits.<br><span class="grad">Un associé sur chaque dossier.</span></h2>
    </div>
    <div class="grid g4">${engCards}</div>
    <div class="why r">
      <div><b>Niveau 1</b><span>Les deux associés sont coordonnateurs SPS de Niveau 1, habilités sur toutes les catégories d'opérations.</span></div>
      <div><b>Interlocuteur direct</b><span>Vous échangez avec un associé fondateur, pas avec un intermédiaire. Suppléance mutuelle, congés compris.</span></div>
      <div><b>Livrables datés</b><span>Six étapes, six livrables écrits et opposables, du cadrage à l'archivage. <a href="methode.html">Notre méthode</a></span></div>
    </div>
  </div>
</section>

${gallery}

<section class="dark" aria-labelledby="h-connect">
  <div class="wide connect">
    <div>
      <p class="eyebrow r">AG-Connect &amp; AG-Mobile</p>
      <h2 id="h-connect" class="r d1">Votre dossier prévention.<br>Accessible 24 h/24.</h2>
      <p class="lead r d2" style="margin-top:20px">Les comptes rendus sont saisis sur le chantier dans l'application mobile et diffusés sous 24 h.</p>
      ${features(3)}
      <p class="r" style="margin-top:30px"><a class="link" href="ag-connect.html">Découvrir AG-Connect</a></p>
    </div>
    ${device}
  </div>
</section>

<section class="alt" aria-labelledby="h-equipe">
  <div class="wrap">
    <div class="center">
      <p class="eyebrow r">L'équipe</p>
      <h2 id="h-equipe" class="r d1">Deux associés.<br>Un interlocuteur direct.</h2>
    </div>
    <div class="grid g2">${person(ERIC, '', false)}${person(NICO, ' d1', false)}</div>
    <p class="center r" style="margin-top:26px"><a class="link" href="equipe.html">Rencontrer l'équipe</a></p>
  </div>
</section>

<section aria-labelledby="h-zone-home">
  <div class="wide zone-band r">
    <div><p class="eyebrow">Zone d’intervention</p><h2 id="h-zone-home">Paris, Île-de-France<br>et toute la France.</h2></div>
    <div><p>Basés à Saint-Cloud (92), nous sommes disponibles immédiatement sur Paris et toute l'Île-de-France, et intervenons sur l'ensemble du territoire national.</p><a class="link" href="coordination-sps-paris-ile-de-france.html">Coordination SPS à Paris et en Île-de-France</a></div>
  </div>
</section>

${ctaBand()}` });

pages.push({ file: 'metiers.html', title: 'Nos métiers : coordination SPS, prévention HSE, DUERP et audit sécurité | AG Prévention',
  desc: 'Coordination SPS (PGCSPS, PPSPS, DIUO, CISSCT), prévention HSE (DUERP, plan de prévention) et audit ISO 45001 : le détail des missions d’AG Prévention.',
  body: `${phero('Nos métiers', "Nos domaines d'intervention", 'Trois métiers.<br><span class="grad">Un fil conducteur.</span>', "Une société spécialisée à 100&nbsp;% dans la sécurité des opérations BTP, industrie et tertiaire. Chaque mission repose sur le Code du travail et produit des livrables datés.",
    '<div class="pills r d3"><a href="#sps">Coordination SPS</a><a href="#hse">Prévention HSE</a><a href="#audit">Audit et conseil</a><a href="#glossaire">Glossaire</a><a href="#faq">Questions fréquentes</a></div>')}

<section id="sps" class="metier">
  <div class="wide split">
    <div>
      <div class="ico n r" aria-hidden="true">${I.home}</div>
      <p class="eyebrow r">Métier 01</p>
      <h2 class="r d1">Coordination SPS</h2>
      <p class="ref r d1">Code du travail&nbsp;: R.&nbsp;4532-1 à R.&nbsp;4532-98</p>
      <div class="prose r d2">
        <p>Dès que plusieurs entreprises interviennent sur un même chantier, sous-traitants compris, le maître d'ouvrage doit désigner un coordonnateur en matière de sécurité et de protection de la santé.</p>
        <p>Notre rôle&nbsp;: <strong>prévenir les risques liés à la coactivité</strong>, de la conception à la réception, et préparer en sécurité les interventions ultérieures sur l'ouvrage. Nos associés sont habilités <strong>CSPS Niveau 1</strong>, sur toutes les catégories d'opérations.</p>
      </div>
      <div class="deliv r d3"><div><b>Pour qui</b>Maîtres d'ouvrage publics et privés, AMO</div><div><b>Quand</b>Dès la conception, jusqu'à la réception</div></div>
      <p class="r more-links"><a class="link" href="coordination-sps.html">La coordination SPS en détail</a><a class="link" href="coordination-sps-paris-ile-de-france.html">À Paris et en Île-de-France</a></p>
    </div>
    <div class="r d1 stack">${pic('plans', 'ph metier-ph', false, '(max-width: 900px) 100vw, 600px')}<div class="panel"><h3 style="font-size:22px">Ce que comprend la mission</h3><ul class="checks">${li(SPS)}</ul></div></div>
  </div>
</section>

<section id="hse" class="metier alt">
  <div class="wide split rev">
    <div>
      <div class="ico g r" aria-hidden="true">${I.shield}</div>
      <p class="eyebrow r">Métier 02</p>
      <h2 class="r d1">Prévention HSE</h2>
      <p class="ref r d1">Code du travail&nbsp;: R.&nbsp;4121-1 (DUERP), R.&nbsp;4512-1 et suivants</p>
      <div class="prose r d2">
        <p>Évaluer les risques, les écrire, puis les faire baisser. Nous aidons employeurs et exploitants à <strong>tenir leur document unique à jour</strong> et à encadrer l'intervention des entreprises extérieures sur leurs sites.</p>
        <p>Sur le terrain, nous animons visites et causeries, validons les modes opératoires et suivons des <strong>indicateurs sécurité</strong> avec un reporting trimestriel.</p>
      </div>
      <div class="deliv r d3"><div><b>Pour qui</b>Entreprises, exploitants industriels, gestionnaires de site</div><div><b>Quand</b>En continu, et après tout incident</div></div>
      <p class="r more-links"><a class="link" href="prevention-hse.html">La prévention HSE</a><a class="link" href="duerp.html">Le DUERP</a><a class="link" href="plan-de-prevention.html">Le plan de prévention</a></p>
    </div>
    <div class="r d1 stack">${pic('armature', 'ph metier-ph', false, '(max-width: 900px) 100vw, 600px')}<div class="panel"><h3 style="font-size:22px">Ce que comprend la mission</h3><ul class="checks">${li(HSE)}</ul></div></div>
  </div>
</section>

<section id="audit" class="metier">
  <div class="wide split">
    <div>
      <div class="ico l r" aria-hidden="true">${I.search}</div>
      <p class="eyebrow r">Métier 03</p>
      <h2 class="r d1">Audit et conseil</h2>
      <p class="ref r d1">Référentiel ISO 45001</p>
      <div class="prose r d2">
        <p>Un regard extérieur pour mesurer l'écart entre <strong>la sécurité prévue et la sécurité réelle</strong>, et des recommandations chiffrées et hiérarchisées pour le réduire.</p>
        <p>Nous préparons aussi les organisations à la certification ISO&nbsp;45001, formons l'encadrement et les compagnons, et rédigeons les mémoires techniques SPS pour les appels d'offres.</p>
      </div>
      <div class="deliv r d3"><div><b>Pour qui</b>Directions, exploitants, entreprises générales</div><div><b>Livrable</b>Rapport et plan d'actions chiffré</div></div>
      <p class="r more-links"><a class="link" href="audit-securite-chantier.html">L'audit sécurité chantier en détail</a></p>
    </div>
    <div class="r d1 stack">${pic('papier', 'ph metier-ph', false, '(max-width: 900px) 100vw, 600px')}<div class="panel"><h3 style="font-size:22px">Ce que comprend la mission</h3><ul class="checks">${li(AUD)}</ul></div></div>
  </div>
</section>

<section class="cream" aria-labelledby="h-cible">
  <div class="wide center">
    <p class="eyebrow r">Pour qui, sur quels chantiers</p>
    <h2 id="h-cible" class="r d1">Toutes les opérations.<br>Tous les acteurs.</h2>
    <h3 class="r" style="font-size:19px;margin-top:30px">Nos clients</h3>
    ${pills(CLIENTS)}
    <h3 class="r" style="font-size:19px;margin-top:24px">Types d'opérations</h3>
    ${pills(SECTEURS)}
  </div>
</section>

<section id="glossaire" class="alt" aria-labelledby="h-gloss">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Glossaire</p>
      <h2 id="h-gloss" class="r d1">Les sigles, expliqués simplement.</h2>
    </div>
    <dl class="gloss">
      <div class="r"><dt>PGCSPS</dt><dd>Plan général de coordination en matière de sécurité et de protection de la santé. Rédigé par le coordonnateur, il fixe les règles communes à toutes les entreprises du chantier. Obligatoire pour les opérations de catégories 1 et 2.</dd></div>
      <div class="r d1"><dt>PPSPS</dt><dd>Plan particulier de sécurité et de protection de la santé, établi par chaque entreprise intervenante. Le coordonnateur l'analyse et l'harmonise avec le PGCSPS.</dd></div>
      <div class="r d2"><dt>DIUO</dt><dd>Dossier d'intervention ultérieure sur l'ouvrage. Il rassemble ce qu'il faut savoir pour entretenir et maintenir le bâtiment en sécurité après sa livraison.</dd></div>
      <div class="r"><dt>Registre-journal</dt><dd>Le journal de bord de la coordination&nbsp;: observations, décisions et visites y sont consignées tout au long de l'opération.</dd></div>
      <div class="r d1"><dt>CISSCT</dt><dd>Collège interentreprises de sécurité, de santé et des conditions de travail. Il réunit les entreprises sur les opérations de catégorie 1, les plus importantes.</dd></div>
      <div class="r d2"><dt>DUERP</dt><dd>Document unique d'évaluation des risques professionnels. Obligatoire dès le premier salarié, il est mis à jour au moins chaque année dans les entreprises d'au moins 11 salariés.</dd></div>
      <div class="r"><dt>Plan de prévention</dt><dd>Document établi entre une entreprise et les entreprises extérieures qui interviennent sur son site, pour prévenir les risques liés à leur présence simultanée.</dd></div>
      <div class="r d1"><dt>Catégories 1, 2, 3</dt><dd>Classement de l'opération selon son ampleur (volume de travail, nombre d'entreprises, effectifs). Il détermine les obligations de coordination.</dd></div>
      <div class="r d2"><dt>CSPS Niveau 1</dt><dd>Le niveau de compétence le plus élevé du coordonnateur SPS. Il permet d'intervenir sur les opérations de toutes catégories.</dd></div>
    </dl>
  </div>
</section>

<section id="faq" aria-labelledby="h-faq">
  <div class="narrow">
    <div class="center">
      <p class="eyebrow r">Questions fréquentes</p>
      <h2 id="h-faq" class="r d1">Vous vous demandez peut-être…</h2>
    </div>
    <div class="faq r">
      <details><summary>Quand faut-il désigner un coordonnateur SPS&nbsp;?</summary><p>Dès la phase de conception, lorsque plusieurs entreprises sont appelées à intervenir sur le chantier. Plus la coordination démarre tôt, plus les risques de coactivité sont traités en amont, sur plan plutôt que sur le terrain.</p></details>
      <details><summary>Quelle différence entre coordination SPS et prévention HSE&nbsp;?</summary><p>La coordination SPS concerne une opération de construction et les entreprises qui s'y succèdent. La prévention HSE concerne une entreprise ou un site en activité&nbsp;: document unique, plans de prévention avec les entreprises extérieures, suivi d'indicateurs.</p></details>
      <details><summary>Intervenez-vous en dehors de l'Île-de-France&nbsp;?</summary><p>Oui. Nous sommes disponibles immédiatement en Île-de-France et intervenons sur l'ensemble du territoire national.</p></details>
      <details><summary>En combien de temps recevrai-je un devis&nbsp;?</summary><p>Sous 24 h ouvrées après réception d'un dossier complet. Le <a href="devis.html">formulaire de devis</a> vous guide sur les informations utiles.</p></details>
      <details><summary>Qui suit mon dossier pendant les congés&nbsp;?</summary><p>Les deux associés assurent une suppléance mutuelle sur chaque dossier, y compris pendant les congés. Pas d'interruption, pas de visite reportée.</p></details>
      <details><summary>Puis-je consulter les documents en ligne&nbsp;?</summary><p>Oui, via la plateforme <a href="ag-connect.html">AG-Connect</a>, accessible en lecture 24 h/24, avec export PDF horodaté à tout moment.</p></details>
    </div>
  </div>
</section>

${ctaBand('Un besoin de coordination ou de prévention&nbsp;?')}
${next(null, ['methode.html', 'Notre méthode'])}` });

pages.push({ file: 'methode.html', title: 'Notre méthode en six étapes | AG Prévention',
  desc: 'Cadrage, conception, préparation, suivi, remise, archivage : la méthode AG Prévention en six étapes, chacune avec un livrable daté.',
  body: `${phero('Notre méthode', 'Notre méthode', 'Six étapes.<br><span class="grad">Du cadrage à l’archivage.</span>', "Chaque étape produit un livrable daté. Votre mission reste vérifiable, en cas de contrôle comme de litige.")}

<section aria-labelledby="h-tl">
  <div class="narrow">
    <h2 id="h-tl" class="r" style="font-size:clamp(30px,4vw,44px)">Le déroulé d'une mission</h2>
    <ol class="tl">${STEPS.map((s, i) => `<li class="r"><div class="dot">0${i + 1}</div><div class="body"><h3>${s[0]}</h3><p>${s[1]}</p><span class="tag">Livrable : ${s[2]}</span></div></li>`).join('')}</ol>
  </div>
</section>

<section class="alt" aria-labelledby="h-why">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Pourquoi des livrables datés</p>
      <h2 id="h-why" class="r d1">Écrit. Daté.<br>Vérifiable.</h2>
    </div>
    <div class="grid g3">
      <div class="tile r"><div class="ico n" aria-hidden="true">${I.doc()}</div><h3>En cas de contrôle</h3><p>Chaque décision, chaque visite et chaque observation est tracée. Vous montrez ce qui a été fait, et quand.</p></div>
      <div class="tile r d1"><div class="ico g" aria-hidden="true">${I.clock()}</div><h3>En cas de litige</h3><p>Les comptes rendus sont écrits, datés et opposables. La chronologie de l'opération se reconstitue sans approximation.</p></div>
      <div class="tile r d2"><div class="ico l" aria-hidden="true">${I.doc('#13213a')}</div><h3>Pour la suite</h3><p>DIUO et historique du DUERP restent transmissibles&nbsp;: les intervenants futurs partent d'une base fiable.</p></div>
    </div>
  </div>
</section>

<section aria-labelledby="h-tools">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Outillée par AG-Connect</p>
      <h2 id="h-tools" class="r d1">La méthode, dans votre poche.</h2>
      <p class="lead r d2" style="margin-top:18px">Les comptes rendus de l'étape Suivi sont saisis sur le chantier dans AG-Mobile et diffusés sous 24 h. Tous les livrables sont consultables 24 h/24.</p>
      <p class="r" style="margin-top:24px"><a class="link" href="ag-connect.html">Découvrir AG-Connect</a></p>
      ${pic('ferraillage', 'ph side-ph r d3', false, '(max-width: 900px) 100vw, 600px')}
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Les livrables, étape par étape</h3><ul class="checks">${STEPS.map((s, i) => `<li><span><b>0${i + 1} ${s[0]}</b> : ${s[2]}</span></li>`).join('')}</ul></div>
  </div>
</section>

${ctaBand('Commençons par le cadrage.', 'Décrivez votre opération : nous revenons vers vous sous 24 h ouvrées avec un devis détaillé.')}
${next(['metiers.html', 'Nos métiers'], ['engagements.html', 'Nos engagements'])}` });

pages.push({ file: 'engagements.html', title: 'Nos engagements : des délais chiffrés | AG Prévention',
  desc: 'Devis sous 24 h, PGCSPS sous 7 jours, compte rendu sous 24 h, DIUO sous 15 jours, suppléance entre associés : les engagements d’AG Prévention.',
  body: `${phero('Nos engagements', 'Nos engagements', 'Des délais chiffrés.<br><span class="grad">Pas des intentions.</span>', "Quatre délais écrits, une suppléance garantie entre associés, et des livrables que vous pouvez vérifier.")}

<section aria-labelledby="h-delais">
  <div class="wide">
    <h2 id="h-delais" class="center r">Quatre délais. Tenus.</h2>
    <div class="grid g4">${engCards}</div>
  </div>
</section>

<section class="alt" aria-labelledby="h-supp">
  <div class="wide split">
    <div>
      <div class="ico g r" aria-hidden="true">${I.people()}</div>
      <p class="eyebrow r">Suppléance</p>
      <h2 id="h-supp" class="r d1">Jamais d'interruption.</h2>
      <div class="prose r d2"><p>Éric et Nicolas se relaient sur chaque dossier, <strong>y compris pendant les congés</strong>. Pas de mission en pause, pas de visite reportée.</p><p>Vous gardez toujours un associé CSPS Niveau 1 comme interlocuteur.</p></div>
      ${pic('echafaudage', 'ph side-ph r d3', false, '(max-width: 900px) 100vw, 600px')}
    </div>
    <div class="grid stack-people" style="margin-top:0">${person(ERIC, '', false)}${person(NICO, ' d1', false)}</div>
  </div>
</section>

<section aria-labelledby="h-plus">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Et aussi</p>
      <h2 id="h-plus" class="r d1">Ce que nous garantissons à chaque mission.</h2>
    </div>
    <div class="grid g4">
      <div class="card r"><div class="ico n" aria-hidden="true">${I.doc()}</div><h3>Des écrits opposables</h3><p>Comptes rendus écrits, datés et diffusés à chaque visite.</p></div>
      <div class="card r d1"><div class="ico g" aria-hidden="true">${I.badge()}</div><h3>Niveau 1</h3><p>Associés habilités CSPS Niveau 1, toutes catégories d'opérations.</p></div>
      <div class="card r d2"><div class="ico n" aria-hidden="true">${I.clock()}</div><h3>Accès 24 h/24</h3><p>Dossier consultable en ligne sur AG-Connect, export PDF horodaté.</p></div>
      <div class="card r d3"><div class="ico g" aria-hidden="true">${I.pin()}</div><h3>Réactivité</h3><p>Disponibilité immédiate en Île-de-France, intervention nationale.</p></div>
    </div>
  </div>
</section>

${ctaBand('Testez notre premier délai.', 'Envoyez votre dossier : devis détaillé sous 24 h ouvrées.')}
${next(['methode.html', 'Notre méthode'], ['ag-connect.html', 'AG-Connect'])}` });

pages.push({ file: 'ag-connect.html', scripts: ['js/demo.js'], title: 'AG-Connect et AG-Mobile : votre dossier prévention en ligne | AG Prévention',
  desc: 'AG-Connect et AG-Mobile : PGCSPS, PPSPS, DUERP, registre-journal, photos horodatées et comptes rendus, accessibles 24 h/24 avec export PDF.',
  body: `<section class="dark" style="padding-top:56px" aria-labelledby="h-connect">
  <div class="wide connect">
    <div>
      <p class="eyebrow r">AG-Connect &amp; AG-Mobile</p>
      <h1 id="h-connect" class="r d1" style="font-size:clamp(42px,6vw,72px)">Votre dossier prévention.<br>Accessible 24 h/24.</h1>
      <p class="lead r d2" style="margin-top:20px">Une plateforme dédiée à la coordination SPS et à la prévention. Les comptes rendus de visite sont saisis sur le chantier dans l'application mobile et diffusés sous 24 h.</p>
      ${features(5)}
      <p class="r" style="margin-top:26px"><a class="btn btn-primary" href="#demonstration">Essayer la démonstration</a></p>
    </div>
    ${device}
  </div>
</section>

<section aria-labelledby="h-how" id="mobile">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Comment ça marche</p>
      <h2 id="h-how" class="r d1">Du chantier à votre écran.<br>En 24 h.</h2>
    </div>
    <div class="grid g3">
      <div class="tile r"><div class="ico n" aria-hidden="true">${I.pin()}</div><h3>1. Sur le chantier</h3><p>Le coordonnateur saisit ses observations et prend ses photos dans AG-Mobile, pendant la visite.</p></div>
      <div class="tile r d1"><div class="ico g" aria-hidden="true">${I.clock()}</div><h3>2. Diffusion sous 24 h</h3><p>Le compte rendu est rédigé et diffusé aux intervenants sous 24 h. Il rejoint le dossier de l'opération.</p></div>
      <div class="tile r d2"><div class="ico l" aria-hidden="true">${I.doc('#13213a')}</div><h3>3. Consultation et export</h3><p>Vous consultez tout, à tout moment, et exportez un PDF horodaté quand vous en avez besoin.</p></div>
    </div>
  </div>
</section>

<section class="alt" aria-labelledby="h-demo" id="demonstration">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Démonstration interactive</p>
      <h2 id="h-demo" class="r d1">De la visite<br>au compte rendu.</h2>
      <p class="lead r d2" style="max-width:700px;margin:18px auto 0">Essayez le parcours en trois étapes. <strong>Opération et données entièrement fictives</strong>, interface simplifiée pour la démonstration.</p>
    </div>
    <div class="demo r" id="demo">
      <div class="demo-head"><span class="demo-flag">Données fictives</span><b>Opération de démonstration</b><span>Visite n° 7, mardi</span></div>
      <div role="tablist" aria-label="Étapes de la démonstration" class="demo-tabs">
        <button role="tab" id="dt1" aria-controls="dp1" aria-selected="true" type="button"><span>1</span>Visite</button>
        <button role="tab" id="dt2" aria-controls="dp2" aria-selected="false" type="button" tabindex="-1"><span>2</span>Compte rendu</button>
        <button role="tab" id="dt3" aria-controls="dp3" aria-selected="false" type="button" tabindex="-1"><span>3</span>Dossier</button>
      </div>
      <div role="tabpanel" id="dp1" aria-labelledby="dt1" class="demo-panel">
        <p class="demo-hint">Sur le chantier, le coordonnateur consigne ses observations dans AG-Mobile. Cliquez pour consigner.</p>
        <ul class="obs-list"><li class="obs" data-txt="Lot gros œuvre : Garde-corps provisoire absent en rive de dalle, niveau R+2."><div><small>08 h 42, Lot gros œuvre</small><p>Garde-corps provisoire absent en rive de dalle, niveau R+2.</p><em class="hi">Prioritaire</em></div><button type="button" aria-pressed="false" data-h="08 h 42">Consigner</button></li><li class="obs" data-txt="Lot façades : Zone de levage non balisée au droit de l’accès livraisons."><div><small>09 h 05, Lot façades</small><p>Zone de levage non balisée au droit de l’accès livraisons.</p><em class="hi">Prioritaire</em></div><button type="button" aria-pressed="false" data-h="09 h 05">Consigner</button></li><li class="obs" data-txt="Toutes entreprises : Cheminement piéton encombré entre la base vie et l’escalier B."><div><small>09 h 31, Toutes entreprises</small><p>Cheminement piéton encombré entre la base vie et l’escalier B.</p><em class="">À traiter</em></div><button type="button" aria-pressed="false" data-h="09 h 31">Consigner</button></li></ul>
        <div class="demo-foot"><span id="demo-count" aria-live="polite">0 observation consignée</span><button type="button" class="btn btn-primary" data-next="1">Rédiger le compte rendu</button></div>
      </div>
      <div role="tabpanel" id="dp2" aria-labelledby="dt2" class="demo-panel" hidden>
        <p class="demo-hint">Le compte rendu reprend les observations consignées et part aux intervenants sous 24 h.</p>
        <div class="cr-doc">
          <p class="cr-t">Compte rendu de visite n° 7</p>
          <p class="cr-m">Diffusion : maître d’ouvrage, maîtrise d’œuvre, entreprises présentes</p>
          <ol id="demo-cr"></ol>
          <p class="cr-m">Observations reportées au registre-journal de la coordination.</p>
        </div>
        <div class="demo-foot"><span class="ok">Diffusion sous 24 h</span><button type="button" class="btn btn-primary" data-next="2">Voir le dossier</button></div>
      </div>
      <div role="tabpanel" id="dp3" aria-labelledby="dt3" class="demo-panel" hidden>
        <p class="demo-hint">Le maître d’ouvrage retrouve tout le dossier, 24 h/24.</p>
        <ul class="dossier">
          <li><b>PGCSPS</b><span>Version 2</span><em class="ok">Validé</em></li>
          <li><b>PPSPS des entreprises</b><span>6 reçus, 1 en analyse</span><em>En revue</em></li>
          <li><b>Registre-journal</b><span>Entrées horodatées</span><em class="ok">À jour</em></li>
          <li><b>Comptes rendus de visite</b><span>Visites 1 à 7</span><em class="ok">Diffusés</em></li>
          <li><b>Photos de chantier</b><span>Classées par phase et par entreprise</span><em class="ok">À jour</em></li>
        </ul>
        <div class="demo-foot"><span id="demo-msg" aria-live="polite"></span><button type="button" class="btn btn-primary" id="demo-export">Exporter en PDF</button></div>
      </div>
    </div>
    <p class="center small r" style="margin-top:16px">Captures d’écran réelles d’AG-Connect et d’AG-Mobile à venir.</p>
  </div>
</section>

<section aria-labelledby="h-inside">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Ce que vous y trouvez</p>
      <h2 id="h-inside" class="r d1">Un seul espace.<br>Tous les documents.</h2>
      <p class="lead r d2" style="margin-top:18px">Une traçabilité conforme aux exigences du Code du travail (R.&nbsp;4121-1, R.&nbsp;4532).</p>
      ${pic('tablette', 'ph side-ph r d3', false, '(max-width: 900px) 100vw, 600px')}
    </div>
    <div class="panel r d1"><ul class="checks"><li>PGCSPS</li><li>PPSPS des entreprises</li><li>DUERP et son historique</li><li>Registre-journal de la coordination</li><li>Photos de chantier horodatées, par phase et par entreprise</li><li>Comptes rendus de visite</li><li>Export PDF horodaté à tout moment</li></ul></div>
  </div>
</section>

${ctaBand('Votre prochaine opération, sur AG-Connect.')}
${next(['engagements.html', 'Nos engagements'], ['equipe.html', "L'équipe"])}` });

pages.push({ file: 'equipe.html', title: "L'équipe : deux associés CSPS Niveau 1 | AG Prévention",
  desc: 'Éric Aubert et Nicolas Guesnon, associés fondateurs d’AG Prévention, coordonnateurs CSPS Niveau 1, experts en BTP, industrie et management QSE.',
  body: `${phero("L'équipe", "L'équipe", 'Deux associés fondateurs.<br><span class="grad">Experts en prévention.</span>', "Deux coordonnateurs CSPS Niveau 1. Un interlocuteur direct, du premier échange à l'archivage.")}

<section class="alt" aria-labelledby="h-assoc">
  <div class="wrap">
    <h2 id="h-assoc" class="center r">Les associés</h2>
    <div class="grid g2">${person(ERIC, '', true)}${person(NICO, ' d1', true)}</div>
  </div>
</section>

<section aria-labelledby="h-chiffres">
  <div class="wide">
    <h2 id="h-chiffres" class="center r">En quelques chiffres.</h2>
    <div class="grid g4">
      <div class="card r"><span class="big">29<small> ans</small></span><h3>Éric Aubert</h3><p>d’expérience opérationnelle BTP et industrie.</p></div>
      <div class="card r d1"><span class="big">19<small> ans</small></span><h3>Nicolas Guesnon</h3><p>en coordination SPS et management QSE.</p></div>
      <div class="card r d2"><span class="big">2,4<small> Md€</small></span><h3>Opérations coordonnées</h3><p>d’opérations majeures.</p></div>
      <div class="card r d3"><span class="big">N<small>1</small></span><h3>CSPS Niveau 1</h3><p>Habilités sur toutes les catégories.</p></div>
    </div>
  </div>
</section>

<section class="cream" aria-labelledby="h-facon">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Notre façon de travailler</p>
      <h2 id="h-facon" class="r d1">Petite équipe.<br>Grande exigence.</h2>
    </div>
    <div class="grid g3">
      <div class="tile r"><div class="ico n" aria-hidden="true">${I.people()}</div><h3>Un associé, pas un intermédiaire</h3><p>Vous échangez directement avec un associé fondateur, habilité CSPS Niveau 1.</p></div>
      <div class="tile r d1"><div class="ico g" aria-hidden="true">${I.shield}</div><h3>100&nbsp;% sécurité</h3><p>Une société entièrement spécialisée dans la sécurité des opérations BTP, industrie et tertiaire.</p></div>
      <div class="tile r d2"><div class="ico l" aria-hidden="true">${I.clock('#13213a')}</div><h3>Suppléance mutuelle</h3><p>Les associés se relaient sur chaque dossier, congés compris.</p></div>
    </div>
  </div>
</section>

<div class="wide" style="padding-top:8px">${pic('equipe', 'ph band-ph r', false, '(max-width: 800px) 100vw, 1240px')}</div>
${ctaBand('Parlez directement à un associé.')}
${next(['ag-connect.html', 'AG-Connect'], ['contact.html', 'Contact'])}` });

pages.push({ file: 'contact.html', title: 'Contact | AG Prévention, Saint-Cloud',
  desc: 'Contactez AG Prévention : contact@ag-prevention.com, 06 51 32 18 54 ou 07 83 30 70 57, 45 bis avenue Alfred Belmontet, 92210 Saint-Cloud.',
  body: `${phero('Contact', 'Contact', 'Parlons de votre<br><span class="grad">prochaine opération.</span>', "Un échange de 15 minutes suffit pour cadrer un besoin&nbsp;: coordination SPS, document unique, plan de prévention ou audit.",
    '<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">Appeler maintenant</a></div>')}

<section class="alt" aria-labelledby="h-coord">
  <div class="wide">
    <h2 id="h-coord" class="center r">Nos coordonnées</h2>
    <div class="grid g4">
      <div class="cbox r"><h3>Écrire</h3><a href="mailto:contact@ag-prevention.com?subject=Prise%20de%20contact%20AG%20Pr%C3%A9vention">contact@<wbr>ag-prevention.com</a></div>
      <div class="cbox r d1"><h3>Appeler</h3><a href="tel:+33651321854">06 51 32 18 54</a><br><a href="tel:+33783307057">07 83 30 70 57</a></div>
      <div class="cbox r d2"><h3>Adresse</h3><p class="v">45 bis avenue Alfred Belmontet<br>92210 Saint-Cloud</p></div>
      <div class="cbox r d3"><h3>Périmètre</h3><p class="v">Disponibilité immédiate en Île-de-France.<br>Intervention nationale.</p></div>
    </div>
  </div>
</section>

<section aria-labelledby="h-direct">
  <div class="wrap">
    <div class="center">
      <p class="eyebrow r">En direct</p>
      <h2 id="h-direct" class="r d1">Joindre un associé.</h2>
    </div>
    <div class="grid g2">${person(ERIC, '', false)}${person(NICO, ' d1', false)}</div>
  </div>
</section>

<section class="cream" aria-labelledby="h-prep">
  <div class="wide">
    <div class="prep-head">
      <p class="eyebrow r">Pour aller plus vite</p>
      <h2 id="h-prep" class="r d1">Ce qui nous aide à chiffrer.</h2>
      <p class="lead r d2" style="margin-top:18px">Plus la description est précise, plus le devis est juste. Réponse sous 24 h ouvrées.</p>
      <div class="btns r d3"><a class="btn btn-primary" href="devis.html">Remplir le formulaire</a></div>
    </div>
    <div class="grid g2">
      <div class="panel r" style="background:#fff"><h3 style="font-size:20px">Pour une coordination SPS</h3><ul class="checks"><li>Nature et adresse de l'opération</li><li>Montant des travaux HT</li><li>Surface, étages, sous-sol</li><li>Nombre d'entreprises prévues</li><li>Durée, date de démarrage, phase</li><li>Particularités : amiante, plomb, site occupé, ERP, voie publique</li></ul></div>
      <div class="panel r d1" style="background:#fff"><h3 style="font-size:20px">Pour la prévention ou un audit</h3><ul class="checks"><li>Secteur d'activité</li><li>Effectif concerné</li><li>Nombre de sites</li><li>Unités de travail, si connues</li><li>Démarche existante : document unique, plan de prévention…</li></ul></div>
    </div>
  </div>
</section>
${next(['equipe.html', "L'équipe"], ['devis.html', 'Demander un devis'])}` });

/* ================= Pages métiers et géographique (SEO) ================= */
// FAQ : rendu HTML + données structurées FAQPage à partir des mêmes textes.
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const faqHtml = (items, title = 'Questions fréquentes') => `<section class="faq-sec" aria-labelledby="h-faq">
  <div class="narrow">
    <div class="center"><p class="eyebrow r">Questions fréquentes</p><h2 id="h-faq" class="r d1">${title}</h2></div>
    <div class="faq r">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div>
</section>`;
const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const serviceLd = (name, desc, url) => ({ '@type': 'Service', name, description: desc, serviceType: name, url: SITE + url, provider: { '@id': SITE + '#org' }, areaServed: [{ '@type': 'AdministrativeArea', name: 'Île-de-France' }, { '@type': 'Country', name: 'France' }] });

// Encadré « références réglementaires à faire valider » : jamais affiché, sert au rapport.
const related = (cur) => {
  const all = [
    ['coordination-sps.html', 'Coordination SPS', 'Coordonnateur SPS Niveau 1, toutes catégories.', 'plans'],
    ['coordination-sps-paris-ile-de-france.html', 'Coordination SPS à Paris et en Île-de-France', 'Basés à Saint-Cloud, disponibles immédiatement.', 'contreplongee'],
    ['prevention-hse.html', 'Prévention HSE', 'Indicateurs, visites, comités de pilotage.', 'armature'],
    ['duerp.html', 'Élaboration du DUERP', 'Le document unique, construit sur le terrain.', 'papier'],
    ['plan-de-prevention.html', 'Plan de prévention', 'Entreprises extérieures sur votre site.', 'industrie'],
    ['audit-securite-chantier.html', 'Audit sécurité chantier', 'Écart entre sécurité prévue et sécurité réelle.', 'inspection'],
  ].filter((x) => x[0] !== cur).slice(0, 3);
  return `<section class="alt explore" aria-labelledby="h-voir">
  <div class="wide">
    <h2 id="h-voir" class="r">À lire aussi</h2>
    <div class="grid g3 m-snap" role="region" aria-label="Pages liées" tabindex="0">${all.map((e, k) => `<a class="tile photo r${k ? ' d' + k : ''}" href="${e[0]}">${pic(e[3], 'ph', false, '(max-width: 640px) 82vw, 400px')}<div class="tb"><h3>${e[1]}</h3><p>${e[2]}</p><span class="link">Lire la page</span></div></a>`).join('')}</div>
  </div>
</section>`;
};
const keyRow = (items) => `<div class="keyrow r">${items.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`;

/* ---------- Coordination SPS ---------- */
const FAQ_SPS = [
  ['Quand faut-il désigner un coordonnateur SPS&nbsp;?', "Dès la phase de conception, dès lors que plusieurs entreprises, sous-traitants compris, sont appelées à intervenir sur le chantier. La désignation revient au maître d'ouvrage. Plus la coordination démarre tôt, plus les risques de coactivité se traitent sur plan plutôt que sur le terrain."],
  ['Comment est déterminée la catégorie de l’opération&nbsp;?', "Par le Code du travail (article R.&nbsp;4532-1), selon le volume de travail exprimé en hommes-jours, la durée, les effectifs présents simultanément et le nombre d'entreprises. Le montant des travaux donne un ordre de grandeur, mais c'est l'analyse de ces critères qui fixe la catégorie, lors du cadrage."],
  ['Qu’apporte un coordonnateur de Niveau 1&nbsp;?', "Le niveau 1 est le niveau de compétence le plus élevé&nbsp;: il permet d'intervenir sur les opérations de toutes catégories, y compris les plus importantes. Les deux associés d'AG Prévention sont coordonnateurs SPS de Niveau 1."],
  ['La coordination SPS remplace-t-elle la sécurité de chaque entreprise&nbsp;?', "Non. Chaque entreprise reste responsable de la sécurité de ses salariés et établit son PPSPS lorsqu'il est requis. Le coordonnateur organise la prévention des risques liés à la présence simultanée ou successive des entreprises."],
  ['Combien coûte une mission de coordination SPS&nbsp;?', "Le prix dépend de la catégorie, de la durée, du nombre de visites et des particularités du chantier (site occupé, amiante, voie publique). Nous envoyons un devis détaillé sous 24&nbsp;h ouvrées après réception d'un dossier complet."],
];
pages.push({ file: 'coordination-sps.html', title: 'Coordonnateur SPS Niveau 1 : mission de coordination SPS | AG Prévention',
  desc: 'Bureau de coordination SPS : coordonnateurs SPS Niveau 1 pour toutes catégories d’opérations. PGCSPS, PPSPS, registre-journal, DIUO, CISSCT. Devis sous 24 h ouvrées.',
  hero: 'plans',
  jsonld: [serviceLd('Coordination SPS', 'Mission de coordination en matière de sécurité et de protection de la santé (CSPS) par des coordonnateurs de Niveau 1, de la conception à la réception.', 'coordination-sps.html'), faqLd(FAQ_SPS)],
  crumbs: [['metiers.html', 'Nos métiers'], ['coordination-sps.html', 'Coordination SPS']],
  body: `${phero('', 'Coordination SPS', 'Coordonnateur SPS Niveau 1.<br><span class="grad">Toutes catégories d’opérations.</span>', "Un bureau de coordination SPS indépendant, dirigé par deux associés de Niveau 1. Nous prévenons les risques liés à la coactivité, de la conception de l'ouvrage à sa réception, puis préparons les interventions ultérieures.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis SPS</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-role">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Le rôle du coordonnateur</p>
      <h2 id="h-role" class="r d1">Organiser la sécurité entre les entreprises.</h2>
      <p class="ref r d1">Code du travail&nbsp;: articles L.&nbsp;4531-1 et suivants, R.&nbsp;4532-1 à R.&nbsp;4532-98</p>
      <div class="prose r d2">
        <p>Dès que plusieurs entreprises interviennent sur un même chantier, le maître d'ouvrage doit désigner un coordonnateur en matière de sécurité et de protection de la santé. Sa mission&nbsp;: <strong>anticiper les risques nés de la coactivité</strong>, c'est-à-dire de la présence simultanée ou successive des entreprises.</p>
        <p>En phase conception, le coordonnateur intègre la prévention aux choix architecturaux et techniques. En phase réalisation, il harmonise les plans des entreprises, inspecte, consigne et alerte. À la réception, il remet le dossier qui permettra d'entretenir l'ouvrage en sécurité.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Ce que comprend notre mission</h3><ul class="checks">${li(SPS)}</ul></div>
  </div>
</section>

<section class="alt" aria-labelledby="h-cat">
  <div class="wide">
    <div class="center">
      <p class="eyebrow r">Catégories d’opérations</p>
      <h2 id="h-cat" class="r d1">Trois catégories.<br>Des obligations graduées.</h2>
      <p class="lead r d2" style="max-width:720px;margin:18px auto 0">L'article R.&nbsp;4532-1 du Code du travail classe les opérations selon leur ampleur. La catégorie fixe les documents et les instances à mettre en place.</p>
    </div>
    <div class="grid g3">
      <div class="tile r"><span class="big">1</span><h3>Catégorie 1</h3><p>Les opérations les plus importantes, soumises à déclaration préalable, par leur volume de travail et le nombre d'entreprises. PGCSPS, registre-journal, DIUO et CISSCT.</p></div>
      <div class="tile r d1"><span class="big">2</span><h3>Catégorie 2</h3><p>Les autres opérations soumises à déclaration préalable, selon leur durée, leurs effectifs simultanés ou leur volume. PGCSPS, registre-journal et DIUO.</p></div>
      <div class="tile r d2"><span class="big">3</span><h3>Catégorie 3</h3><p>Les autres opérations faisant intervenir plusieurs entreprises. Registre-journal, DIUO et, si nécessaire, PGCSPS simplifié.</p></div>
    </div>
    <p class="center small r" style="margin-top:22px">Seuils détaillés à l'article R.&nbsp;4532-1. La catégorie de votre opération est confirmée lors du cadrage.</p>
  </div>
</section>

<section aria-labelledby="h-phases">
  <div class="narrow">
    <h2 id="h-phases" class="r">De la conception à la réception</h2>
    <ol class="tl">
      <li class="r"><div class="dot">01</div><div class="body"><h3>Conception</h3><p>Analyse des risques prévisibles, participation aux choix techniques, rédaction du PGCSPS et ouverture du registre-journal. Constitution du DIUO dès cette phase.</p><span class="tag">Livrable : PGCSPS, première version sous 7 jours</span></div></li>
      <li class="r"><div class="dot">02</div><div class="body"><h3>Préparation du chantier</h3><p>Inspections communes avec chaque entreprise, analyse et harmonisation des PPSPS, validation des installations de chantier et des protections collectives.</p><span class="tag">Livrable : comptes rendus d’inspection commune</span></div></li>
      <li class="r"><div class="dot">03</div><div class="body"><h3>Réalisation</h3><p>Visites aux phases sensibles, observations consignées au registre-journal, comptes rendus diffusés sous 24&nbsp;h, animation du CISSCT lorsqu'il est requis.</p><span class="tag">Livrable : comptes rendus sous 24 h</span></div></li>
      <li class="r"><div class="dot">04</div><div class="body"><h3>Réception</h3><p>Remise du DIUO au maître d'ouvrage&nbsp;: plans, notices et dispositions pour intervenir plus tard sur l'ouvrage en sécurité.</p><span class="tag">Livrable : DIUO sous 15 jours</span></div></li>
    </ol>
  </div>
</section>

<section class="cream" aria-labelledby="h-pourquoi">
  <div class="wide">
    <div class="center"><p class="eyebrow r">Pourquoi AG Prévention</p><h2 id="h-pourquoi" class="r d1">Un associé de Niveau 1<br>sur chaque dossier.</h2></div>
    ${keyRow([['Niveau 1', 'Toutes catégories d’opérations'], ['24 h', 'Compte rendu de visite diffusé'], ['7 j', 'Première version du PGCSPS'], ['24 h/24', 'Dossier consultable sur AG-Connect']])}
  </div>
</section>

${faqHtml(FAQ_SPS)}
${ctaBand('Votre opération a besoin d’un coordonnateur SPS&nbsp;?', 'Décrivez le chantier : catégorie pressentie, montant, durée. Devis détaillé sous 24 h ouvrées.')}
${related('coordination-sps.html')}` });

/* ---------- Coordination SPS Paris / Île-de-France ---------- */
const FAQ_IDF = [
  ['Intervenez-vous dans Paris intra-muros&nbsp;?', "Oui. Paris et les départements de la petite couronne sont à moins d'une heure de notre siège de Saint-Cloud, ce qui permet des visites rapprochées aux phases sensibles."],
  ['Quels départements couvrez-vous en Île-de-France&nbsp;?', "Toute l'Île-de-France&nbsp;: Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Yvelines (78), Essonne (91), Val-d'Oise (95) et Seine-et-Marne (77)."],
  ['Pouvez-vous démarrer rapidement&nbsp;?', "Nous sommes disponibles immédiatement en Île-de-France. Le devis est envoyé sous 24&nbsp;h ouvrées et la première version du PGCSPS sous 7 jours après notification et réception des éléments."],
  ['Et en dehors de l’Île-de-France&nbsp;?', "Nous intervenons sur l'ensemble du territoire national. Le rythme des visites est alors défini avec vous lors du cadrage."],
];
pages.push({ file: 'coordination-sps-paris-ile-de-france.html', title: 'Coordination SPS à Paris et en Île-de-France | AG Prévention',
  desc: 'Coordonnateur SPS à Paris et en Île-de-France : bureau basé à Saint-Cloud (92), disponible immédiatement. Chantiers urbains, sites occupés, réhabilitation. Devis sous 24 h.',
  hero: 'contreplongee',
  jsonld: [serviceLd('Coordination SPS à Paris et en Île-de-France', 'Coordination SPS de Niveau 1 pour les opérations situées à Paris et en Île-de-France, depuis Saint-Cloud (92).', 'coordination-sps-paris-ile-de-france.html'), faqLd(FAQ_IDF)],
  crumbs: [['coordination-sps.html', 'Coordination SPS'], ['coordination-sps-paris-ile-de-france.html', 'Paris et Île-de-France']],
  body: `${phero('', 'Paris et Île-de-France', 'Coordination SPS<br><span class="grad">à Paris et en Île-de-France.</span>', "Basés à Saint-Cloud, aux portes de Paris, nous sommes disponibles immédiatement sur toute l'Île-de-France. Des visites rapprochées, un associé de Niveau 1 joignable directement.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-urbain">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Chantiers urbains</p>
      <h2 id="h-urbain" class="r d1">Ce qui change<br>sur un chantier francilien.</h2>
      <div class="prose r d2">
        <p>À Paris et en proche couronne, les chantiers se font en <strong>site contraint</strong>&nbsp;: emprise réduite, riverains, voie publique, bâtiments mitoyens, et souvent un ouvrage qui reste occupé pendant les travaux.</p>
        <p>La coordination SPS doit alors intégrer la logistique d'approvisionnement, le levage au-dessus de l'espace public, la séparation des flux avec les occupants et, en réhabilitation, la présence possible d'amiante ou de plomb dans le bâti ancien.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Les points que nous traitons dès la conception</h3><ul class="checks"><li>Emprise de chantier et occupation de la voie publique</li><li>Approvisionnements, livraisons et stockage en zone dense</li><li>Levage et protection de l'espace public</li><li>Travaux en site occupé ou en ERP en exploitation</li><li>Repérages amiante et plomb avant travaux en réhabilitation</li><li>Mitoyenneté, reprises en sous-œuvre, travaux en hauteur</li></ul></div>
  </div>
</section>

<section class="alt" aria-labelledby="h-zone">
  <div class="wide center">
    <p class="eyebrow r">Zone d’intervention</p>
    <h2 id="h-zone" class="r d1">Toute l’Île-de-France.<br>Disponibilité immédiate.</h2>
    <div class="pills r" style="margin-top:26px"><span>Paris (75)</span><span>Hauts-de-Seine (92)</span><span>Seine-Saint-Denis (93)</span><span>Val-de-Marne (94)</span><span>Yvelines (78)</span><span>Essonne (91)</span><span>Val-d'Oise (95)</span><span>Seine-et-Marne (77)</span></div>
    <p class="lead r d2" style="max-width:680px;margin:24px auto 0">Siège&nbsp;: 45 bis avenue Alfred Belmontet, 92210 Saint-Cloud. Intervention possible sur l'ensemble du territoire national.</p>
  </div>
</section>

<section aria-labelledby="h-plus-idf">
  <div class="wide">
    <div class="center"><h2 id="h-plus-idf" class="r">Ce que vous y gagnez</h2></div>
    ${keyRow([['Proximité', 'Visites rapprochées aux phases sensibles'], ['Niveau 1', 'Toutes catégories d’opérations'], ['24 h', 'Compte rendu diffusé après chaque visite'], ['Suppléance', 'Deux associés, aucune interruption']])}
  </div>
</section>

${faqHtml(FAQ_IDF)}
${ctaBand('Un chantier à Paris ou en Île-de-France&nbsp;?', 'Envoyez l’adresse et la nature de l’opération : devis détaillé sous 24 h ouvrées.')}
${related('coordination-sps-paris-ile-de-france.html')}` });

/* ---------- Prévention HSE ---------- */
const FAQ_HSE = [
  ['Quelle différence entre prévention HSE et coordination SPS&nbsp;?', "La coordination SPS porte sur une opération de construction et les entreprises qui s'y succèdent. La prévention HSE porte sur une entreprise ou un site en activité&nbsp;: document unique, plans de prévention, visites, indicateurs."],
  ['Intervenez-vous ponctuellement ou dans la durée&nbsp;?', "Les deux. Une mission peut être ponctuelle (mise à jour du DUERP, audit après un incident) ou s'inscrire dans la durée avec des visites régulières et un reporting trimestriel."],
  ['Travaillez-vous avec nos équipes internes&nbsp;?', "Oui. Nous intervenons en appui du responsable sécurité, de l'encadrement et des représentants du personnel, sans nous substituer à la responsabilité de l'employeur."],
];
pages.push({ file: 'prevention-hse.html', title: 'Prévention HSE : accompagnement sécurité des entreprises et sites | AG Prévention',
  desc: 'Prévention HSE pour entreprises, exploitants et gestionnaires de site : DUERP, plans de prévention, visites et causeries, indicateurs sécurité, comités de pilotage.',
  hero: 'armature',
  jsonld: [serviceLd('Prévention HSE', 'Accompagnement en prévention santé, sécurité et environnement des entreprises et sites en activité.', 'prevention-hse.html'), faqLd(FAQ_HSE)],
  crumbs: [['metiers.html', 'Nos métiers'], ['prevention-hse.html', 'Prévention HSE']],
  body: `${phero('', 'Prévention HSE', 'Évaluer les risques.<br><span class="grad">Puis les faire baisser.</span>', "Nous accompagnons employeurs, exploitants industriels et gestionnaires de site dans leur démarche de prévention&nbsp;: du document unique au suivi d'indicateurs, avec une présence réelle sur le terrain.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-hse-quoi">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Notre accompagnement</p>
      <h2 id="h-hse-quoi" class="r d1">Une prévention<br>qui se voit sur le terrain.</h2>
      <p class="ref r d1">Code du travail&nbsp;: L.&nbsp;4121-1 à L.&nbsp;4121-5, R.&nbsp;4121-1 et suivants, R.&nbsp;4512-1 et suivants</p>
      <div class="prose r d2">
        <p>L'employeur doit évaluer les risques et prendre les mesures pour protéger la santé et la sécurité des travailleurs. Nous l'aidons à <strong>transformer cette obligation en démarche vivante</strong>&nbsp;: un document unique fidèle à la réalité, des plans de prévention pour chaque intervention extérieure, des indicateurs suivis.</p>
        <p>Nos visites et causeries s'adressent autant à l'encadrement qu'aux compagnons. Les écarts sont consignés, les actions suivies jusqu'à leur clôture.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Ce que comprend la mission</h3><ul class="checks">${li(HSE)}</ul></div>
  </div>
</section>

<section class="alt" aria-labelledby="h-hse-outils">
  <div class="wide">
    <div class="center"><p class="eyebrow r">Nos domaines</p><h2 id="h-hse-outils" class="r d1">Trois piliers.</h2></div>
    <div class="grid g3">
      <a class="tile r" href="duerp.html"><div class="ico n" aria-hidden="true">${I.doc()}</div><h3>Document unique</h3><p>Élaboration et mise à jour du DUERP, par unité de travail, avec un plan d'actions hiérarchisé.</p><span class="link">Élaboration du DUERP</span></a>
      <a class="tile r d1" href="plan-de-prevention.html"><div class="ico g" aria-hidden="true">${I.people()}</div><h3>Plan de prévention</h3><p>Inspection commune préalable et plan écrit pour les entreprises extérieures intervenant sur votre site.</p><span class="link">Plan de prévention</span></a>
      <a class="tile r d2" href="audit-securite-chantier.html"><div class="ico l" aria-hidden="true">${I.search}</div><h3>Audit sécurité</h3><p>Un regard extérieur sur l'écart entre la sécurité prévue et la sécurité réelle.</p><span class="link">Audit sécurité chantier</span></a>
    </div>
  </div>
</section>

${faqHtml(FAQ_HSE)}
${ctaBand('Structurer votre démarche de prévention&nbsp;?', 'Indiquez votre secteur, votre effectif et vos sites : devis détaillé sous 24 h ouvrées.')}
${related('prevention-hse.html')}` });

/* ---------- DUERP ---------- */
const FAQ_DUERP = [
  ['Le document unique est-il obligatoire&nbsp;?', "Oui, dès le premier salarié (article R.&nbsp;4121-1 du Code du travail). Il recense les risques professionnels par unité de travail et sert de base aux actions de prévention."],
  ['À quelle fréquence le mettre à jour&nbsp;?', "Au moins une fois par an dans les entreprises d'au moins 11 salariés, et dans tous les cas lors d'une décision d'aménagement important modifiant les conditions de travail ou lorsqu'une information nouvelle sur un risque est recueillie (article R.&nbsp;4121-2)."],
  ['Combien de temps faut-il le conserver&nbsp;?', "Les versions successives du document unique sont conservées pendant au moins 40 ans (article L.&nbsp;4121-3-1), et tenues à la disposition des travailleurs, anciens travailleurs et personnes justifiant d'un intérêt."],
  ['Quel lien avec le programme de prévention&nbsp;?', "Dans les entreprises d'au moins 50 salariés, l'évaluation débouche sur un programme annuel de prévention des risques professionnels et d'amélioration des conditions de travail (PAPRIPACT). En dessous, elle débouche sur une liste d'actions de prévention."],
];
pages.push({ file: 'duerp.html', title: 'Élaboration du DUERP : document unique d’évaluation des risques | AG Prévention',
  desc: 'Élaboration et mise à jour du DUERP par unité de travail : visites terrain, cotation des risques, plan d’actions hiérarchisé. Obligations, fréquence de mise à jour, conservation.',
  hero: 'papier',
  jsonld: [serviceLd('Élaboration du DUERP', 'Élaboration et mise à jour du document unique d’évaluation des risques professionnels, par unité de travail.', 'duerp.html'), faqLd(FAQ_DUERP)],
  crumbs: [['prevention-hse.html', 'Prévention HSE'], ['duerp.html', 'DUERP']],
  body: `${phero('', 'Document unique', 'Élaboration du DUERP.<br><span class="grad">Fidèle à votre réalité.</span>', "Un document unique utile se construit sur le terrain, unité de travail par unité de travail, avec ceux qui font le travail. Nous le rédigeons, le chiffrons en actions et vous aidons à le tenir à jour.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis DUERP</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-duerp-oblig">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Ce que dit le Code du travail</p>
      <h2 id="h-duerp-oblig" class="r d1">Obligatoire dès<br>le premier salarié.</h2>
      <p class="ref r d1">Code du travail&nbsp;: L.&nbsp;4121-3, L.&nbsp;4121-3-1, R.&nbsp;4121-1 à R.&nbsp;4121-4</p>
      <div class="prose r d2">
        <p>Le document unique d'évaluation des risques professionnels transcrit les résultats de l'évaluation des risques, <strong>par unité de travail</strong>. Il est mis à jour au moins chaque année dans les entreprises d'au moins 11 salariés, et à chaque changement important.</p>
        <p>Ses versions successives sont conservées au moins 40 ans. Son absence ou son défaut de mise à jour est sanctionné, et il constitue la première pièce examinée après un accident.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Notre démarche</h3><ul class="checks"><li>Définition des unités de travail avec vous</li><li>Visites terrain et entretiens avec les salariés</li><li>Identification et cotation des risques (gravité, fréquence)</li><li>Mesures existantes et mesures à prévoir</li><li>Plan d'actions hiérarchisé, avec responsables et échéances</li><li>Mise à jour annuelle et après tout changement important</li></ul></div>
  </div>
</section>

<section class="alt" aria-labelledby="h-duerp-livr">
  <div class="wide">
    <div class="center"><p class="eyebrow r">Livrables</p><h2 id="h-duerp-livr" class="r d1">Ce que vous recevez.</h2></div>
    <div class="grid g3">
      <div class="tile r"><div class="ico n" aria-hidden="true">${I.doc()}</div><h3>Le document unique</h3><p>Risques par unité de travail, cotation et mesures, dans un format clair et exploitable.</p></div>
      <div class="tile r d1"><div class="ico g" aria-hidden="true">${I.clock()}</div><h3>Le plan d’actions</h3><p>Actions hiérarchisées, avec responsables et échéances, prêtes à suivre.</p></div>
      <div class="tile r d2"><div class="ico l" aria-hidden="true">${I.folder.replace('width="20" height="20"', 'width="28" height="28"').replace('#d9b77a', '#13213a')}</div><h3>L’historique</h3><p>Versions datées et conservées, consultables sur AG-Connect.</p></div>
    </div>
  </div>
</section>

${faqHtml(FAQ_DUERP)}
${ctaBand('Votre document unique est-il à jour&nbsp;?', 'Indiquez votre effectif, vos sites et vos unités de travail : devis détaillé sous 24 h ouvrées.')}
${related('duerp.html')}` });

/* ---------- Plan de prévention ---------- */
const FAQ_PDP = [
  ['Quand un plan de prévention écrit est-il obligatoire&nbsp;?', "Lorsque les travaux des entreprises extérieures représentent au moins 400 heures sur une période de 12 mois, ou lorsqu'ils figurent sur la liste des travaux dangereux fixée par arrêté, quelle que soit leur durée (article R.&nbsp;4512-7 du Code du travail)."],
  ['Qui établit le plan de prévention&nbsp;?', "Les chefs de l'entreprise utilisatrice et des entreprises extérieures, ensemble, après une inspection commune préalable des lieux de travail (articles R.&nbsp;4512-2 et suivants). Nous préparons et animons cette démarche pour vous."],
  ['Quelle différence avec la coordination SPS&nbsp;?', "Le plan de prévention concerne des interventions d'entreprises extérieures dans un établissement en activité. La coordination SPS concerne une opération de bâtiment ou de génie civil. Selon la nature des travaux, l'un ou l'autre régime s'applique."],
];
pages.push({ file: 'plan-de-prevention.html', title: 'Plan de prévention : entreprises extérieures sur votre site | AG Prévention',
  desc: 'Plan de prévention des entreprises extérieures : inspection commune préalable, analyse des risques d’interférence, plan écrit au-delà de 400 heures ou pour travaux dangereux.',
  hero: 'industrie',
  jsonld: [serviceLd('Plan de prévention', 'Préparation et animation des plans de prévention entre entreprise utilisatrice et entreprises extérieures.', 'plan-de-prevention.html'), faqLd(FAQ_PDP)],
  crumbs: [['prevention-hse.html', 'Prévention HSE'], ['plan-de-prevention.html', 'Plan de prévention']],
  body: `${phero('', 'Plan de prévention', 'Des entreprises extérieures<br><span class="grad">sur votre site, en sécurité.</span>', "Maintenance, nettoyage, travaux&nbsp;: dès qu'une entreprise extérieure intervient dans votre établissement, les risques d'interférence doivent être analysés et maîtrisés. Nous préparons, animons et suivons vos plans de prévention.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-pdp-quoi">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Le cadre</p>
      <h2 id="h-pdp-quoi" class="r d1">Analyser les interférences.<br>Avant l’intervention.</h2>
      <p class="ref r d1">Code du travail&nbsp;: R.&nbsp;4511-1 et suivants, R.&nbsp;4512-1 à R.&nbsp;4512-16</p>
      <div class="prose r d2">
        <p>L'entreprise utilisatrice et les entreprises extérieures réalisent ensemble une <strong>inspection commune préalable</strong> des lieux, analysent les risques liés à leur présence simultanée et arrêtent les mesures de prévention.</p>
        <p>Le plan est <strong>écrit</strong> lorsque les travaux atteignent 400 heures sur 12 mois ou relèvent des travaux dangereux listés par arrêté. Il est tenu à jour et accessible aux intervenants.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Notre intervention</h3><ul class="checks"><li>Recensement des interventions extérieures et de leurs durées</li><li>Préparation et animation de l'inspection commune</li><li>Analyse des risques d'interférence, zone par zone</li><li>Rédaction du plan de prévention et des consignes</li><li>Vérification sur le terrain pendant les interventions</li><li>Mise à jour à chaque changement d'intervenant ou de mode opératoire</li></ul></div>
  </div>
</section>

${faqHtml(FAQ_PDP)}
${ctaBand('Des intervenants extérieurs sur votre site&nbsp;?', 'Décrivez vos interventions et vos sites : devis détaillé sous 24 h ouvrées.')}
${related('plan-de-prevention.html')}` });

/* ---------- Audit sécurité chantier ---------- */
const FAQ_AUD = [
  ['À quel moment réaliser un audit sécurité&nbsp;?', "Avant une phase sensible, après un incident ou un presque-accident, lors d'un changement d'organisation, ou pour préparer une démarche de certification ISO&nbsp;45001."],
  ['Que contient le rapport d’audit&nbsp;?', "Les constats, illustrés et localisés, l'écart avec les exigences applicables et un plan d'actions chiffré et hiérarchisé, à présenter à la direction."],
  ['L’audit peut-il porter sur plusieurs chantiers&nbsp;?', "Oui. Une campagne d'audits sur plusieurs chantiers ou sites permet de comparer les pratiques et de cibler les actions là où elles réduisent le plus le risque."],
];
pages.push({ file: 'audit-securite-chantier.html', title: 'Audit sécurité chantier et conseil ISO 45001 | AG Prévention',
  desc: 'Audit sécurité de chantier et de site : écart entre sécurité prévue et sécurité réelle, rapport illustré, plan d’actions chiffré, préparation ISO 45001, retours d’expérience.',
  hero: 'inspection',
  jsonld: [serviceLd('Audit sécurité chantier', 'Audit de la sécurité sur chantier et sur site, recommandations chiffrées et préparation à la certification ISO 45001.', 'audit-securite-chantier.html'), faqLd(FAQ_AUD)],
  crumbs: [['metiers.html', 'Nos métiers'], ['audit-securite-chantier.html', 'Audit sécurité chantier']],
  body: `${phero('', 'Audit et conseil', 'Audit sécurité chantier.<br><span class="grad">La sécurité réelle, mesurée.</span>', "Un regard extérieur et expérimenté pour mesurer l'écart entre la sécurité prévue et celle qui s'applique vraiment, et des recommandations chiffrées pour le réduire.",
    `<div class="btns r d3"><a class="btn btn-primary" href="devis.html">Demander un devis</a><a class="btn btn-ghost" href="tel:+33651321854">06 51 32 18 54</a></div>`)}

<section aria-labelledby="h-aud-quoi">
  <div class="wide split">
    <div>
      <p class="eyebrow r">Notre approche</p>
      <h2 id="h-aud-quoi" class="r d1">Observer. Mesurer.<br>Recommander.</h2>
      <p class="ref r d1">Référentiel ISO 45001, Code du travail</p>
      <div class="prose r d2">
        <p>Nous comparons ce qui est écrit (PGCSPS, PPSPS, document unique, modes opératoires) avec <strong>ce qui se passe sur le terrain</strong>&nbsp;: protections collectives, circulations, levage, travail en hauteur, coactivité.</p>
        <p>Chaque constat est illustré, localisé et relié à une recommandation <strong>chiffrée et hiérarchisée</strong>, pour que la direction puisse arbitrer rapidement.</p>
      </div>
    </div>
    <div class="panel r d1"><h3 style="font-size:22px">Ce que comprend la mission</h3><ul class="checks">${li(AUD)}</ul></div>
  </div>
</section>

<section class="alt" aria-labelledby="h-aud-livr">
  <div class="wide">
    <div class="center"><h2 id="h-aud-livr" class="r">Le livrable</h2></div>
    ${keyRow([['Constats', 'Illustrés et localisés'], ['Écarts', 'Rapportés aux exigences applicables'], ['Actions', 'Chiffrées et hiérarchisées'], ['Restitution', 'Présentée à la direction']])}
  </div>
</section>

${faqHtml(FAQ_AUD)}
${ctaBand('Mesurer la sécurité réelle de vos chantiers&nbsp;?', 'Indiquez le périmètre de l’audit : devis détaillé sous 24 h ouvrées.')}
${related('audit-securite-chantier.html')}` });

/* ---------- Nos réalisations ----------
   La page n'est générée (et ajoutée au menu, au pied de page et au plan du site)
   QUE si la liste ci-dessous contient au moins une opération réelle, validée par
   AG Prévention et, si besoin, par le client. Ne jamais y mettre d'exemple inventé.
   Modèle d'une entrée :
   { nom: 'Nom de l’opération', lieu: 'Ville (département)', type: 'Réhabilitation de bureaux',
     mission: 'Coordination SPS conception et réalisation', categorie: 'Catégorie 2',
     enjeux: ['Site occupé', 'Désamiantage', 'Levage sur voie publique'],
     montant: '12 M€ HT' ou '' si non communicable, annee: '2025',
     photo: 'nom-du-fichier' (dans img/photos, en -800.webp et -1280.webp) ou '',
     alt: 'Description de la photo' } */
const REALISATIONS = [];

if (REALISATIONS.length) {
  NAV.splice(NAV.findIndex((n) => n[0] === 'equipe.html'), 0, ['realisations.html', 'Réalisations']);
  REALISATIONS.forEach((x) => { if (x.photo) ALT[x.photo] = x.alt || x.nom; });
  pages.push({ file: 'realisations.html', title: 'Nos réalisations : opérations coordonnées | AG Prévention',
    desc: 'Opérations accompagnées par AG Prévention en coordination SPS, prévention HSE et audit : localisation, type de chantier, catégorie SPS et enjeux de prévention.',
    body: `${phero('', 'Nos réalisations', 'Des opérations réelles.<br><span class="grad">Des enjeux concrets.</span>', 'Une sélection d’opérations accompagnées par AG Prévention, présentées avec l’accord de nos clients.')}
<section><div class="wide"><div class="real-grid">${REALISATIONS.map((x, i) => `<article class="real r${i % 3 ? ' d' + (i % 3) : ''}">
  ${x.photo ? pic(x.photo, 'ph', false, '(max-width: 640px) 100vw, 600px') : ''}
  <div class="real-b"><p class="eyebrow">${x.type}</p><h2>${x.nom}</h2>
  <dl><div><dt>Lieu</dt><dd>${x.lieu}</dd></div><div><dt>Mission</dt><dd>${x.mission}</dd></div>${x.categorie ? `<div><dt>Catégorie</dt><dd>${x.categorie}</dd></div>` : ''}${x.montant ? `<div><dt>Travaux</dt><dd>${x.montant}</dd></div>` : ''}${x.annee ? `<div><dt>Année</dt><dd>${x.annee}</dd></div>` : ''}</dl>
  ${x.enjeux && x.enjeux.length ? `<p class="real-e"><b>Enjeux de prévention</b> ${x.enjeux.join(', ')}</p>` : ''}</div>
</article>`).join('')}</div></div></section>
${ctaBand('Votre opération sera peut-être la prochaine.')}` });
}

/* ---------- Devis (champs, noms et envoi identiques au site en ligne) ---------- */
const opt = (a) => a.map((o) => `<option>${o}</option>`).join('');
const box = (name, id, value, label) => `<div class="choice"><input type="checkbox" id="${id}" name="${name}" value="${value}"><label for="${id}">${label}</label></div>`;

pages.push({ file: 'devis.html', title: 'Demander un devis : AG Prévention',
  desc: 'Demande de devis AG Prévention : décrivez votre besoin en coordination SPS, prévention HSE, DUERP ou audit. Réponse sous 24 h ouvrées.',
  scripts: ['js/devis.js', 'js/devis-ux.js'],
  body: `${phero('Demander un devis', 'Demande de devis', 'Décrivez votre besoin.<br><span class="grad">Nous chiffrons la mission.</span>', "Quelques informations suffisent à qualifier votre besoin. Pour une coordination SPS, décrivez le chantier&nbsp;; pour la prévention, décrivez l'entreprise ou le site. <strong>Réponse sous 24 h ouvrées.</strong>")}

<section class="alt" style="padding-top:40px">
  <div class="wide devis-layout">
    <div>
      <form id="devis-form" class="form" action="https://mobile.ag-prevention.com/api/devis" method="POST">
        <!-- Anti-spam (piège à robots, laisser vide) -->
        <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <!-- Anti-robot : horodatage d'ouverture de la page (un envoi en moins de 3 s est rejeté côté serveur) -->
        <input type="hidden" name="_t" id="form-loadts">

        <fieldset>
          <legend><span class="n">1</span>Le maître d'ouvrage</legend>
          <div class="fields">
            <div class="f full"><label for="recherche">Entreprise (SIRET ou nom) <span class="req">*</span></label>
              <div class="inline"><input id="recherche" type="text" placeholder="SIRET (14 chiffres) ou nom de l'entreprise" autocomplete="off"><button type="button" id="siret-btn" class="btn btn-primary">Rechercher</button></div>
              <p class="aide" id="siret-status">Saisissez le SIRET ou le nom : nous remplissons automatiquement la raison sociale, le SIRET et l'adresse. Le devis sera libellé à cette entreprise.</p>
              <ul id="siret-results" class="results" hidden></ul>
            </div>
            <div class="f"><label for="societe">Raison sociale</label><input id="societe" name="Societe" type="text" autocomplete="organization"></div>
            <div class="f"><label for="siret">SIRET</label><input id="siret" name="SIRET maitre d ouvrage" type="text" inputmode="numeric" placeholder="14 chiffres"></div>
            <div class="f full"><label for="adresse-moa">Adresse du maître d'ouvrage</label><input id="adresse-moa" name="Adresse maitre d ouvrage" type="text" placeholder="Se remplit depuis la recherche (modifiable)" autocomplete="street-address"></div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="n">2</span>Votre contact</legend>
          <div class="fields">
            <div class="f"><label for="nom">Nom du représentant <span class="req">*</span></label><input id="nom" name="Nom du representant" type="text" required autocomplete="name"></div>
            <div class="f"><label for="role">Vous êtes</label><select id="role" name="Votre role"><option value="" selected disabled>Choisissez…</option>${opt(["Maître d'ouvrage", "Maître d'œuvre / architecte", 'Entreprise générale / contractant général', "Assistant à maîtrise d'ouvrage (AMO)", 'Exploitant / gestionnaire de site', 'Particulier', 'Autre'])}</select>
              <input id="role-autre" name="Votre role (precisez)" type="text" placeholder="Précisez votre rôle" aria-label="Précisez votre rôle" style="display:none"></div>
            <div class="f"><label for="email">Votre email <span class="req">*</span></label><input id="email" name="email" type="email" required autocomplete="email" placeholder="Pour notre réponse et votre accusé de réception"></div>
            <div class="f"><label for="tel">Téléphone</label><input id="tel" name="Telephone" type="tel" autocomplete="tel"></div>
          </div>
        </fieldset>

        <fieldset>
          <legend><span class="n">3</span>Votre besoin</legend>
          <p class="hint" id="missions-l">Mission(s) souhaitée(s), plusieurs choix possibles.</p>
          <div class="choices" role="group" aria-labelledby="missions-l">
            ${box('Mission souhaitee', 'm1', 'Coordination SPS', 'Coordination SPS')}
            ${box('Mission souhaitee', 'm2', 'Document unique (DUERP)', 'Document unique (DUERP)')}
            ${box('Mission souhaitee', 'm3', 'Prévention HSE', 'Prévention HSE')}
            ${box('Mission souhaitee', 'm4', 'Audit / conseil sécurité', 'Audit / conseil')}
            ${box('Mission souhaitee', 'm5', 'Je ne sais pas encore', 'Je ne sais pas encore')}
          </div>
        </fieldset>

        <fieldset class="cond" data-for="prev">
          <legend><span class="n">4</span>Votre entreprise ou votre site</legend>
          <p class="hint">Pour la prévention, le DUERP ou un audit.</p>
          <div class="fields">
            <div class="f"><label for="secteur">Secteur d'activité</label><input id="secteur" name="Secteur d activite" type="text" placeholder="Ex. BTP, commerce, logistique, industrie"></div>
            <div class="f"><label for="effectif">Effectif concerné (salariés)</label><input id="effectif" name="Effectif concerne" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 25"></div>
            <div class="f"><label for="nbsites">Nombre de sites</label><input id="nbsites" name="Nombre de sites" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 1"></div>
            <div class="f"><label for="ut">Unités de travail (si connues)</label><input id="ut" name="Unites de travail" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 5"></div>
            <div class="f full"><label for="existant">Démarche existante</label><select id="existant" name="Demarche existante"><option value="" selected>Choisissez…</option>${opt(['Aucun document unique', 'Document unique à mettre à jour', 'Plan de prévention ou audit à réaliser', 'Je ne sais pas'])}</select></div>
          </div>
        </fieldset>

        <fieldset class="cond" data-for="sps">
          <legend><span class="n">5</span>Votre opération</legend>
          <p class="hint">Pour une coordination SPS.</p>
          <div class="fields">
            <div class="f"><label for="nature">Nature de l'opération</label><select id="nature" name="Nature de l operation"><option value="" selected disabled>Choisissez…</option>${opt(['Bâtiment neuf', 'Réhabilitation / rénovation', 'Tertiaire / bureaux', 'Logement / résidentiel', 'Industrie', 'Infrastructure / génie civil', 'Maintenance / travaux sur site exploité', 'Autre'])}</select>
              <input id="nature-autre" name="Nature (precisez)" type="text" placeholder="Précisez la nature de l'opération" aria-label="Précisez la nature de l'opération" style="display:none"></div>
            <div class="f"><label for="lieu">Adresse du chantier</label><input id="lieu" name="Localisation" type="text" placeholder="N°, rue, code postal, ville" autocomplete="off"></div>
            <div class="f"><label for="montant">Montant des travaux (€ HT)</label><input id="montant" name="Montant des travaux HT (euros)" type="number" min="0" step="any" inputmode="numeric" placeholder="Ex. 850000"></div>
            <div class="f"><label for="categorie">Catégorie SPS</label><select id="categorie" name="Categorie SPS"><option value="Catégorie 1">Catégorie 1</option><option value="Catégorie 2">Catégorie 2</option><option value="Catégorie 3" selected>Catégorie 3</option></select><p class="aide" id="cat-info">Calculée d'après le montant des travaux, modifiable.</p></div>
            <div class="f"><label for="surface">Surface du projet (m²)</label><input id="surface" name="Surface (m2)" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 1200"></div>
            <div class="f"><label for="etages">Nombre d'étages</label><input id="etages" name="Nombre d etages" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 5"></div>
            <div class="f full"><div class="choices">${box('Infrastructure', 'infra', 'Oui', "Présence d'infrastructure (sous-sol)")}</div>
              <div id="soussol-wrap" class="f" style="display:none;margin-top:12px"><label for="soussol">Nombre d'étages en sous-sol</label><input id="soussol" name="Etages sous-sol" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 2"></div></div>
            <div class="f"><label for="entreprises">Nombre d'entreprises / corps d'état prévus</label><select id="entreprises" name="Nombre d entreprises"><option value="" selected disabled>Choisissez…</option>${opt(['1 à 10', '10 ou plus', 'Je ne sais pas encore'])}</select></div>
            <div class="f"><label for="duree">Durée prévisionnelle du chantier (en mois)</label><input id="duree" name="Duree previsionnelle (mois)" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 6"></div>
            <div class="f"><label for="demarrage">Date de démarrage envisagée (mois / année)</label><input id="demarrage" name="Date de demarrage" type="month"></div>
            <div class="f"><label for="phase">Phase en cours</label><select id="phase" name="Phase en cours"><option value="" selected disabled>Choisissez…</option>${opt(['Esquisse', 'APS : avant-projet sommaire', 'APD : avant-projet définitif', 'PRO / DCE', 'Conception', 'Réalisation (chantier en cours)'])}</select></div>
            <div class="f full"><span class="lbl" id="partic-l">Particularités du chantier</span><div class="choices" role="group" aria-labelledby="partic-l">
              ${box('Particularites', 'p1', 'Amiante', 'Amiante')}${box('Particularites', 'p2', 'Plomb', 'Plomb')}${box('Particularites', 'p3', 'Site occupé / en exploitation', 'Site occupé / en exploitation')}${box('Particularites', 'p4', 'Proximité du public / ERP', 'Proximité du public / ERP')}${box('Particularites', 'p5', 'Travaux sur voie publique', 'Travaux sur voie publique')}
            </div></div>
            <div class="f full"><label for="message">Précisions sur le projet</label><textarea id="message" name="Precisions" placeholder="Échéance impérative, particularités non listées ci-dessus, ou toute question."></textarea></div>
          </div>
        </fieldset>

        <div class="docs-note">
          <b>Des documents de consultation&nbsp;?</b> Plans, CCTP, planning, DCE&nbsp;: après l’envoi du formulaire, transmettez-les à <a href="mailto:contact@ag-prevention.com?subject=Documents%20pour%20ma%20demande%20de%20devis">contact@ag-prevention.com</a> en indiquant le nom de votre société. Ils sont joints à votre demande.
        </div>
        <ul class="trust"><li>Devis détaillé sous 24 h ouvrées</li><li>Données utilisées uniquement pour votre demande</li><li>Accusé de réception par email</li></ul>
        <div class="submit-row">
          <button class="btn btn-primary" type="submit" id="devis-submit">Envoyer ma demande</button>
          <span class="small">ou écrivez-nous directement&nbsp;: <a href="mailto:contact@ag-prevention.com">contact@<wbr>ag-prevention.com</a></span>
        </div>
        <p class="aide" id="devis-status" role="status" aria-live="polite"></p>
        <p class="rgpd">Les informations transmises via ce formulaire sont utilisées exclusivement pour traiter votre demande de devis et vous recontacter. Elles ne sont ni revendues ni cédées à des tiers. Vous pouvez demander leur suppression à tout moment en écrivant à contact@ag-prevention.com. Détails dans notre <a href="mentions-legales.html#confidentialite">politique de confidentialité</a>.</p>
      </form>
    </div>
    <aside class="panel" style="background:#fff" aria-label="Informations pratiques">
      <h2 style="font-size:24px">Bon à savoir</h2>
      <ul class="aside-list">
        <li><span><b>24 h ouvrées</b><br>pour recevoir votre devis détaillé.</span></li>
        <li><span><b>Île-de-France et national</b><br>Disponibilité immédiate en Île-de-France.</span></li>
        <li><span><b>3 champs obligatoires</b><br>Entreprise, nom et email. Le reste affine le devis.</span></li>
        <li><span><b>Accusé de réception</b><br>Vous recevez une copie de votre demande par email.</span></li>
      </ul>
      <h3 style="font-size:17px;margin-top:28px">Une question avant&nbsp;?</h3>
      <p class="small" style="margin-top:6px"><a href="tel:+33651321854">06 51 32 18 54</a> ou <a href="tel:+33783307057">07 83 30 70 57</a></p>
    </aside>
  </div>
</section>` });

/* ---------- Merci (après envoi du devis) ---------- */
pages.push({ file: 'merci.html', title: 'Demande envoyée : AG Prévention', noindex: true,
  desc: 'Votre demande de devis a bien été envoyée à AG Prévention.',
  body: `<section class="phero" style="padding:90px 0 100px">
  <div class="wrap">
    <div class="ico n" style="margin:0 auto 24px" aria-hidden="true">${I.check}</div>
    <p class="eyebrow">Demande de devis</p>
    <h1>Merci, votre demande<br><span class="grad">est bien partie.</span></h1>
    <p class="lead">Nous revenons vers vous avec un devis détaillé sous <strong>24 h ouvrées</strong>. Une question d'ici là&nbsp;? Écrivez-nous à <a href="mailto:contact@ag-prevention.com">contact@<wbr>ag-prevention.com</a>.</p>
    <div class="btns"><a class="btn btn-primary" href="index.html">Retour à l'accueil</a><a class="btn btn-ghost" href="metiers.html">Découvrir nos métiers</a></div>
  </div>
</section>` });

/* ---------- Mentions légales et confidentialité (contenu du site en ligne) ---------- */
pages.push({ file: 'mentions-legales.html', title: 'Mentions légales et confidentialité : AG Prévention',
  desc: 'Mentions légales et politique de confidentialité du site AG Prévention : éditeur, hébergement, propriété intellectuelle et traitement des données personnelles.',
  body: `${phero('Mentions légales', 'Informations légales', 'Mentions légales et<br><span class="grad">politique de confidentialité</span>', "Qui édite ce site, qui l'héberge, et comment nous traitons les informations que vous nous transmettez.",
    '<div class="pills"><a href="#editeur">Éditeur</a><a href="#hebergement">Hébergement</a><a href="#propriete">Propriété intellectuelle</a><a href="#confidentialite">Données personnelles</a></div>')}
<section><div class="narrow legal-doc">
  <h2 id="editeur">Éditeur du site</h2>
  <ul>
    <li><strong>AG-Prévention SAS</strong>, société par actions simplifiée au capital de 10&nbsp;000&nbsp;€</li>
    <li>Siège social&nbsp;: 45 bis avenue Alfred Belmontet, 92210 Saint-Cloud, France</li>
    <li>SIREN 100 581 404, SIRET du siège 100 581 404 00017, RCS Nanterre</li>
    <li>Code APE 7112B, TVA intracommunautaire FR19100581404</li>
    <li>Téléphone&nbsp;: <a href="tel:+33651321854">06 51 32 18 54</a>, e-mail&nbsp;: <a href="mailto:contact@ag-prevention.com">contact@ag-prevention.com</a></li>
    <li>Directeur de la publication&nbsp;: Éric AUBERT, Président</li>
  </ul>

  <h2 id="hebergement">Hébergement</h2>
  <p>Le site www.ag-prevention.com est hébergé par&nbsp;:</p>
  <ul><li><strong>GitHub, Inc.</strong> (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis</li></ul>
  <p>Le traitement des demandes de devis (envoi du formulaire et messagerie) est assuré par&nbsp;:</p>
  <ul><li><strong>Microsoft Ireland Operations Limited</strong> (services Microsoft Azure et Microsoft 365), One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Irlande</li></ul>
  <p>Le nom de domaine ag-prevention.com est enregistré auprès d'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.</p>

  <h2 id="propriete">Propriété intellectuelle</h2>
  <p>L'ensemble des contenus de ce site (textes, logos, photographies, mise en page) est la propriété d'AG-Prévention SAS ou est utilisé avec autorisation. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite (articles L. 122-4 et L. 335-2 du Code de la propriété intellectuelle).</p>
  <p>Les photographies de chantier sont des photos d'illustration issues d'Unsplash (unsplash.com), utilisées selon la licence Unsplash.</p>

  <h2 id="confidentialite">Données personnelles</h2>
  <p>AG-Prévention SAS attache une grande importance à la protection de vos données. Les informations ci-dessous répondent aux articles 13 et 14 du Règlement général sur la protection des données (RGPD) et à la loi n° 78-17 du 6 janvier 1978 «&nbsp;Informatique et Libertés&nbsp;».</p>
  <h3>Responsable du traitement</h3>
  <p>AG-Prévention SAS, 45 bis avenue Alfred Belmontet, 92210 Saint-Cloud. Contact&nbsp;: <a href="mailto:contact@ag-prevention.com">contact@ag-prevention.com</a>.</p>
  <h3>Données collectées et finalités</h3>
  <p>Nous ne collectons des données que lorsque vous nous les transmettez volontairement&nbsp;:</p>
  <ul>
    <li><strong>Formulaire de demande de devis</strong>&nbsp;: identité et coordonnées du représentant, informations sur l'entreprise ou l'organisme (raison sociale, SIRET, adresse) et description de l'opération. Elles servent uniquement à étudier votre demande, établir un devis et vous recontacter.</li>
    <li><strong>Échanges par e-mail ou téléphone</strong>&nbsp;: les informations nécessaires pour répondre à votre demande.</li>
  </ul>
  <p>Aucune donnée n'est utilisée à des fins publicitaires, revendue ou cédée à des tiers.</p>
  <h3>Base légale</h3>
  <p>Le traitement repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD) puis, en cas de commande, sur l'exécution du contrat.</p>
  <h3>Destinataires</h3>
  <p>Vos données sont destinées aux seuls associés et collaborateurs d'AG-Prévention SAS chargés de votre demande. Elles transitent par nos prestataires techniques (Microsoft pour la messagerie et le traitement du formulaire, GitHub pour l'hébergement du site), qui agissent pour notre compte et sont tenus à la confidentialité. Lors de la saisie d'un SIRET ou d'un nom d'entreprise dans le formulaire, la recherche est transmise à l'annuaire public des entreprises de l'État (recherche-entreprises.api.gouv.fr) afin de pré-remplir les informations de l'entreprise.</p>
  <h3>Durée de conservation</h3>
  <ul>
    <li>Demande de devis sans suite&nbsp;: 3 ans à compter du dernier échange.</li>
    <li>Client&nbsp;: durée de la relation contractuelle, puis durées de conservation légales (notamment 10 ans pour les pièces comptables).</li>
  </ul>
  <h3>Vos droits</h3>
  <p>Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Pour les exercer, écrivez à <a href="mailto:contact@ag-prevention.com">contact@ag-prevention.com</a> ou par courrier à l'adresse du siège. Une réponse vous sera apportée dans un délai d'un mois.</p>
  <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la Commission nationale de l'informatique et des libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, <a href="https://www.cnil.fr">www.cnil.fr</a>.</p>
  <h3>Cookies et mesure d'audience</h3>
  <p>Ce site ne dépose <strong>aucun cookie</strong> et n'utilise <strong>aucun outil de mesure d'audience ni de publicité</strong>. Il n'utilise pas de police de caractères externe&nbsp;: les textes s'affichent avec les polices déjà installées sur votre appareil, et les photographies sont hébergées sur le site lui-même.</p>
  <h3>Sécurité</h3>
  <p>Le site est accessible uniquement en connexion chiffrée (HTTPS). Le formulaire de devis est protégé contre les envois automatisés.</p>
  <p class="small" style="margin-top:34px">Dernière mise à jour&nbsp;: 17 décembre 2026</p>
</div></section>` });

for (const p of pages) if (p.hero) HERO_IMG[p.file] = p.hero;
for (const p of pages) fs.writeFileSync(path.join(OUT, p.file), page(p));
const PRIO = { 'index.html': ['1.0', 'monthly'], 'devis.html': ['0.9', 'monthly'], 'mentions-legales.html': ['0.3', 'yearly'] };
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter((p) => !p.noindex).map((p) => { const [pr, fq] = PRIO[p.file] || ['0.8', 'monthly']; return '  <url>\n    <loc>' + SITE + (p.file === 'index.html' ? '' : p.file) + '</loc>\n    <lastmod>' + today + '</lastmod>\n    <changefreq>' + fq + '</changefreq>\n    <priority>' + pr + '</priority>\n  </url>\n'; }).join('') + '</urlset>\n');
console.log('OK', pages.map((p) => p.file).join(', '));
