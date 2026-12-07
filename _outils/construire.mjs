/* Fabrique la rubrique /revisions/ de stages-maths.fr.
   Entrée  : les fichiers Markdown de _revisions/ (un fichier = une page).
   Sortie  : les pages HTML de /revisions/, le sitemap, et les fichiers KaTeX de /css/katex/.
   Lancer  : cd _outils && npm install && npm run construire
   Aperçu  : node construire.mjs --apercu /chemin/dossier  (liens relatifs, sans mesure d'audience)
   Voir le README, partie « Rubrique Révisions ». */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import conteneur from 'markdown-it-container';
import katex from 'katex';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.resolve(ICI, '..');
const SOURCE = path.join(RACINE, '_revisions');
const SITE = 'https://stages-maths.fr';
const iApercu = process.argv.indexOf('--apercu');
const APERCU = iApercu > -1 ? path.resolve(process.argv[iApercu + 1]) : null;
const SORTIE = APERCU || RACINE;

/* ---------- Réglages : examens, groupes, bouton vers les stages ---------- */
const EXAMENS = {
  'brevet/maths': {
    nom: 'Brevet', matiere: 'Maths', titre: 'Brevet · Maths', niveauScolaire: 'Collège, 3e',
    intro: 'Fiches, exercices corrigés pas à pas et annales pour le brevet de maths.',
    stage: '/inscription/?groupe=s1-college', stageNom: 'Stage collège à Bron',
    groupes: { '': 'Chapitres de 3e' }
  },
  'bac/maths': {
    nom: 'Bac', matiere: 'Maths', titre: 'Bac · Maths', niveauScolaire: 'Lycée',
    intro: 'Épreuve anticipée de 1re et spécialité maths : fiches et exercices corrigés pas à pas.',
    stage: '/inscription/?groupe=s1-lycee', stageNom: 'Stage lycée à Bron',
    groupes: { premiere: 'Épreuve anticipée de maths (1re)', terminale: 'Spécialité maths (terminale)' }
  }
};

/* ---------- Les blocs de couleur (même convention sur tout le site) ---------- */
const BLOCS = {
  donnee: 'Ce qu’on sait',
  formule: 'Propriété utilisée',
  calcul: 'Calcul',
  piege: 'Piège',
  resultat: 'Résultat',
  conclusion: 'Sur ta copie',
  retenir: 'À retenir',
  attendu: 'Ce que le correcteur attend',
  exemple: 'Exemple'
};
const LEGENDE = [
  ['donnee', 'Bleu', 'les données de l’énoncé, ce qu’on sait'],
  ['formule', 'Orange', 'la propriété ou la formule utilisée'],
  ['calcul', 'Vert', 'le calcul, et le résultat encadré'],
  ['piege', 'Rouge', 'le piège, l’erreur fréquente'],
  ['conclusion', 'Gris', 'la phrase à écrire sur ta copie']
];
const ICONES = {
  donnee: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
  formule: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z"/>',
  calcul: '<path d="M5 12h14M12 5v14"/>',
  piege: '<path d="M12 3 2.500 20h19z"/><path d="M12 10v4M12 17.500v.01"/>',
  resultat: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  conclusion: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.500 6.500 4 4"/>',
  retenir: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  attendu: '<circle cx="12" cy="12" r="9"/><path d="m8 12.500 3 3 5-6"/>',
  exemple: '<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>'
};
const sprite = '<svg class="sprite" aria-hidden="true" width="0" height="0"><defs>' +
  Object.entries(ICONES).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${d}</symbol>`).join('') +
  '</defs></svg>';
const icone = k => `<svg class="ico" aria-hidden="true" width="18" height="18"><use href="#i-${k}"/></svg>`;

/* ---------- Markdown + formules ---------- */
const md = new MarkdownIt({ html: true, typographer: false, linkify: false });
for (const [nom, libelle] of Object.entries(BLOCS)) {
  md.use(conteneur, nom, {
    render(tokens, i) {
      if (tokens[i].nesting !== 1) return '</div>\n';
      const perso = tokens[i].info.trim().slice(nom.length).trim();
      return `<div class="bloc ${nom}"><p class="bloc-lib">${icone(nom)}<span>${md.utils.escapeHtml(perso || libelle)}</span></p>\n`;
    }
  });
}
function rendre(texte, etat) {
  const formules = [];
  const garder = (tex, bloc) => {
    const html = katex.renderToString(tex.trim(), { displayMode: bloc, throwOnError: true, output: 'htmlAndMathml', strict: 'ignore' });
    formules.push(bloc ? `<div class="math-bloc" tabindex="0" role="group" aria-label="Formule">${html}</div>` : html);
    etat.maths = true;
    return (bloc ? '\n\n' : '') + `@@F${formules.length - 1}@@` + (bloc ? '\n\n' : '');
  };
  let t = texte.replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => garder(x, true));
  t = t.replace(/\$([^$\n]+?)\$/g, (_, x) => garder(x, false));
  let html = md.render(t);
  html = html.replace(/<p>@@F(\d+)@@<\/p>/g, (_, n) => formules[+n]).replace(/@@F(\d+)@@/g, (_, n) => formules[+n]);
  return tableaux(html);
}
/* Tableaux : chaque cellule reçoit le nom de sa colonne, pour l'affichage en fiches sur téléphone. */
function tableaux(html) {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_, dedans) => {
    const titres = [...dedans.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    let corps = dedans.replace(/<tr>([\s\S]*?)<\/tr>/g, (ligne, cellules) => {
      let i = 0;
      return '<tr>' + cellules.replace(/<td([^>]*)>/g, (_, a) => `<td${a} data-col="${titres[i++] || ''}">`) + '</tr>';
    });
    return `<div class="tab"><table>${corps}</table></div>`;
  });
}

/* ---------- Lecture d'un fichier ---------- */
function lire(fichier) {
  const brut = fs.readFileSync(fichier, 'utf8').replace(/\r\n/g, '\n');
  const m = brut.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${fichier} : il manque l'en-tête entre deux lignes ---`);
  const meta = {};
  for (const ligne of m[1].split('\n')) {
    if (!ligne.trim() || ligne.trim().startsWith('#')) continue;
    const i = ligne.indexOf(':');
    if (i < 0) throw new Error(`${fichier} : ligne d'en-tête illisible « ${ligne} »`);
    meta[ligne.slice(0, i).trim()] = ligne.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  for (const cle of ['type', 'titre', 'description']) if (!meta[cle]) throw new Error(`${fichier} : en-tête « ${cle} » manquant`);
  if (!['fiche', 'exercice', 'annale'].includes(meta.type)) throw new Error(`${fichier} : type inconnu « ${meta.type} »`);
  const rel = path.relative(SOURCE, fichier).split(path.sep).join('/').replace(/\.md$/, '');
  const morceaux = rel.split('/');
  const examen = morceaux.slice(0, 2).join('/');
  if (!EXAMENS[examen]) throw new Error(`${fichier} : dossier « ${examen} » inconnu (voir EXAMENS dans construire.mjs)`);
  const estFiche = morceaux.at(-1) === 'fiche';
  const url = '/revisions/' + (estFiche ? morceaux.slice(0, -1) : morceaux).join('/') + '/';
  const reste = morceaux.slice(2);
  const groupe = reste.length > 1 && reste[0] in EXAMENS[examen].groupes ? reste[0] : '';
  const dossier = morceaux.slice(0, -1).join('/');
  return { fichier, meta, corps: m[2], url, examen, groupe, dossier, estFiche, difficulte: Math.min(3, Math.max(1, parseInt(meta.difficulte || '1', 10))) };
}
function lister(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? lister(p) : e.name.endsWith('.md') ? [p] : [];
  });
}

/* ---------- Découpage du corps en sections (##) et en étapes (###) ---------- */
function sections(corps) {
  const out = [{ titre: null, lignes: [] }];
  for (const l of corps.split('\n')) {
    const m = l.match(/^## +(.+)$/);
    if (m) out.push({ titre: m[1].trim(), lignes: [] }); else out.at(-1).lignes.push(l);
  }
  return out.map(s => ({ titre: s.titre, texte: s.lignes.join('\n').trim() }));
}
function etapes(texte) {
  const out = [{ titre: null, lignes: [] }];
  for (const l of texte.split('\n')) {
    const m = l.match(/^### +(.+)$/);
    if (m) out.push({ titre: m[1].trim(), lignes: [] }); else out.at(-1).lignes.push(l);
  }
  return { avant: out[0].lignes.join('\n').trim(), liste: out.slice(1).map(s => ({ titre: s.titre, texte: s.lignes.join('\n').trim() })) };
}
const esc = s => md.utils.escapeHtml(String(s));
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const etoiles = n => `<span class="etoiles" role="img" aria-label="Difficulté ${n} sur 3">${'★'.repeat(n)}<span class="vide">${'★'.repeat(3 - n)}</span></span>`;

function htmlEtapes(liste, etat, nomGroupe) {
  if (!liste.length) return '';
  return `<ol class="etapes" data-etapes aria-label="Correction pas à pas${nomGroupe ? ' – ' + esc(nomGroupe) : ''}">` + liste.map((e, i) =>
    `<li class="etape" tabindex="-1"><h3 class="etape-t"><span class="etape-n">Étape ${i + 1}<span class="sr"> sur ${liste.length}</span></span> ${md.renderInline(e.titre)}</h3>${rendre(e.texte, etat)}</li>`
  ).join('') + '</ol>';
}
const legende = () => `<details class="legende"><summary><span class="legende-t">Code couleur</span><span class="pastilles" aria-hidden="true">${LEGENDE.map(([k]) => `<i class="p-${k}"></i>`).join('')}</span></summary><ul>${LEGENDE.map(([k, c, t]) => `<li class="l-${k}">${icone(k)}<span><strong>${c}</strong> : ${t}</span></li>`).join('')}</ul></details>`;
const imprimer = avecCorrection => `<p class="outils no-print"><button type="button" class="lien-btn" data-impr="enonce">Imprimer ${avecCorrection ? 'l’énoncé seul' : 'la fiche'}</button>${avecCorrection ? '<button type="button" class="lien-btn" data-impr="tout">Imprimer avec la correction</button>' : ''}</p>`;

/* ---------- Corps de chaque type de page ---------- */
function corpsFiche(p, etat, tout) {
  const secs = sections(p.corps);
  let html = secs[0].texte ? `<div class="chapo">${rendre(secs[0].texte, etat)}</div>` : '';
  html += legende();
  secs.slice(1).forEach((s, i) => {
    html += `<details class="pli"${i === 0 ? ' open' : ''}><summary><h2>${md.renderInline(s.titre)}</h2></summary><div class="pli-in">${rendre(s.texte, etat)}</div></details>`;
  });
  const exos = tout.filter(x => x.meta.type === 'exercice' && x.dossier === p.dossier).sort((a, b) => a.difficulte - b.difficulte || a.url.localeCompare(b.url));
  const annales = tout.filter(x => x.meta.type === 'annale' && x.examen === p.examen && (x.meta.chapitres || '').split(',').map(c => c.trim()).includes(p.dossier.split('/').at(-1)));
  if (exos.length) html += `<section class="suite"><h2 class="d">Exercices corrigés</h2><ul class="liens">${exos.map(carte).join('')}</ul></section>`;
  if (annales.length) html += `<section class="suite"><h2 class="d">Annales liées</h2><ul class="liens">${annales.map(carte).join('')}</ul></section>`;
  return html + imprimer(false);
}
function corpsExercice(p, etat, tout) {
  const secs = sections(p.corps);
  let html = '';
  for (const s of secs) {
    if (!s.titre) { if (s.texte) html += rendre(s.texte, etat); continue; }
    const cle = slug(s.titre);
    if (cle === 'enonce') html += `<section class="enonce" id="enonce"><h2 class="d">Énoncé</h2>${rendre(s.texte, etat)}</section>`;
    else if (cle === 'indice') html += `<details class="indice no-print"><summary>Besoin d’un indice ?</summary><div class="pli-in">${rendre(s.texte, etat)}</div></details>`;
    else if (cle === 'correction') {
      const e = etapes(s.texte);
      html += `<section class="correction" id="correction" data-groupe><h2 class="d">Correction pas à pas</h2><p class="conseil no-print js-seul">Cherche d’abord sur ton brouillon. Ensuite, dévoile la correction étape par étape avec le bouton en bas de l’écran.</p>${legende()}${e.avant ? rendre(e.avant, etat) : ''}${htmlEtapes(e.liste, etat)}</section>`;
    } else html += `<section><h2 class="d">${md.renderInline(s.titre)}</h2>${rendre(s.texte, etat)}</section>`;
  }
  const fiche = tout.find(x => x.estFiche && x.dossier === p.dossier);
  const autres = tout.filter(x => x.meta.type === 'exercice' && x.dossier === p.dossier && x !== p).sort((a, b) => a.difficulte - b.difficulte);
  html += imprimer(true);
  html += `<section class="suite"><h2 class="d">Pour continuer</h2><ul class="liens">${fiche ? carte(fiche) : ''}${autres.map(carte).join('')}</ul></section>`;
  return html;
}
function corpsAnnale(p, etat, tout) {
  const secs = sections(p.corps);
  const questions = secs.slice(1).map(s => {
    const [court, titre, points] = s.titre.split('|').map(x => x.trim());
    return { court, titre: titre || court, points, id: slug(court), texte: s.texte };
  });
  let html = `<dl class="infos">${[['Session', p.meta.session], ['Durée', p.meta.duree], ['Barème', p.meta.bareme]].filter(x => x[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  if (p.meta['source-url']) html += `<p class="source"><a href="${esc(p.meta['source-url'])}" rel="noopener">Ouvrir le sujet officiel (PDF)</a><span>Source : ${esc(p.meta.source || 'ministère de l’Éducation nationale')}</span></p>`;
  if (secs[0].texte) html += `<div class="chapo">${rendre(secs[0].texte, etat)}</div>`;
  html += legende();
  html += `<nav class="qnav no-print" aria-label="Aller à une question"><ul>${questions.map(q => `<li><a href="#${q.id}">${esc(q.court)}</a></li>`).join('')}</ul></nav>`;
  for (const q of questions) {
    const e = etapes(q.texte);
    html += `<section class="question" id="${q.id}" data-groupe><h2><span class="q-court">${esc(q.court)}</span> ${md.renderInline(q.titre)}${q.points ? ` <span class="q-pts">${esc(q.points)}</span>` : ''}</h2><div class="enonce">${rendre(e.avant, etat)}</div>${htmlEtapes(e.liste, etat, q.court)}</section>`;
  }
  const fiches = tout.filter(x => x.estFiche && x.examen === p.examen && (p.meta.chapitres || '').split(',').map(c => c.trim()).includes(x.dossier.split('/').at(-1)));
  html += imprimer(true);
  if (fiches.length) html += `<section class="suite"><h2 class="d">Fiches liées</h2><ul class="liens">${fiches.map(carte).join('')}</ul></section>`;
  return html;
}
const NOMS = { fiche: 'Fiche de cours', exercice: 'Exercice corrigé', annale: 'Annale corrigée' };
function carte(p) {
  return `<li><a class="carte-lien" href="${p.url}"><span class="carte-type">${NOMS[p.meta.type]}${p.meta.type === 'exercice' ? ' ' + etoiles(p.difficulte) : ''}</span><span class="carte-titre">${esc(p.meta.titre)}</span></a></li>`;
}

/* ---------- Gabarit commun ---------- */
function fil(chemin) {
  return `<p class="crumbs"><a href="/">Accueil</a>${chemin.map(([nom, url], i) => ` › ${i < chemin.length - 1 ? `<a href="${url}">${esc(nom)}</a>` : esc(nom)}`).join('')}</p>`;
}
function page({ url, title, description, h1, etiquettes = [], chemin, corps, maths, etapes: aEtapes, ld = [], stage }) {
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [['Accueil', '/'], ...chemin].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) },
    ...ld
  ] };
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Stages Maths &amp; Physique Bron">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/images/partage.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F6F2EA">
<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/images/favicon-48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<link rel="preload" href="/fonts/poppins-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<link rel="stylesheet" href="/css/revisions.css">
${maths ? '<link rel="stylesheet" href="/css/katex/katex.min.css">\n' : ''}<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<script>document.documentElement.className='js'</script>
<script src="/js/revisions.js" defer></script>
<script src="/js/mesure.js" defer></script>
</head>
<body class="rev">
${sprite}
<header class="top">
<div class="wrap top-in">
<a class="brand" href="/">
<span class="brand-logo" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"></path><path d="M4 20V4"></path><path d="M4 17c4 0 5-11 9-11s4 7 7 7"></path></svg></span>
<span class="brand-txt"><span class="d brand-name">Stages Maths &amp; Physique</span><span class="brand-sub">Bron · 69500</span></span>
</a>
<nav class="nav" aria-label="Menu principal">
<div class="nav-links">
<a class="navlink" href="/">Accueil</a>
<a class="navlink" href="/stage-maths-college-bron/">Collège</a>
<a class="navlink" href="/stage-maths-lycee-bron/">Lycée</a>
<a class="navlink" href="/stage-paques-bron/">Pâques</a>
<a class="navlink" href="/revisions/" aria-current="page">Révisions</a>
</div>
<a class="btn btn-y btn-sm" href="/inscription/">Réserver</a>
</nav>
</div>
<nav class="nav-mob" aria-label="Pages">
<a class="chip" href="/revisions/" aria-current="page">Révisions</a>
<a class="chip" href="/">Accueil</a>
<a class="chip" href="/stage-maths-college-bron/">Collège</a>
<a class="chip" href="/stage-maths-lycee-bron/">Lycée</a>
<a class="chip" href="/stage-paques-bron/">Pâques</a>
</nav>
</header>

<main class="wrap rev-main">
${fil(chemin)}
${etiquettes.length ? `<ul class="tags">${etiquettes.map(e => `<li>${e}</li>`).join('')}</ul>` : ''}
<h1 class="d">${h1}</h1>
${corps}
<aside class="stage no-print">
<p class="stage-t d">Bloqué sur ce chapitre ?</p>
<p>En stage à Bron, on le reprend ensemble, en groupe de 10 élèves maximum.</p>
<a class="btn btn-y" href="${stage ? stage.url : '/inscription/'}" data-stage>${stage ? esc(stage.nom) : 'Voir les stages à Bron'} <span aria-hidden="true">→</span></a>
</aside>
</main>

<footer class="foot no-print">
<div class="wrap foot-bottom">
<address><strong>Stages Maths &amp; Physique Bron</strong><br>Remise à niveau collège et lycée<br>6 rue Edison, 69500 Bron<br><a href="tel:+33661357800">06 61 35 78 00</a> · <a href="mailto:stages.maths.lyon@gmail.com">stages.maths.lyon@gmail.com</a></address>
<nav class="foot-nav" aria-label="Pied de page">
<a href="/">Accueil</a>
<a href="/revisions/">Révisions maths</a>
<a href="/stage-maths-college-bron/">Stage collège</a>
<a href="/stage-maths-lycee-bron/">Stage lycée</a>
<a href="/stage-paques-bron/">Stage de Pâques</a>
<a href="/mentions-legales/">Mentions légales</a>
<a href="https://www.facebook.com/profile.php?id=61597347890513" rel="noopener">Facebook</a>
<a href="https://www.instagram.com/stages.maths.bron/" rel="noopener">Instagram</a>
</nav>
</div>
</footer>
${aEtapes ? `<div class="barre no-print" data-barre hidden><button type="button" class="barre-tout" data-tout>Tout afficher</button><button type="button" class="barre-suite" data-suite><span data-suite-txt>Voir l’étape 1</span></button></div>` : ''}
</body>
</html>
`;
}

/* ---------- Construction ---------- */
const pages = lister(SOURCE).map(lire);
const sorties = [];   // { url, html, maj }
const aujourdhui = new Date().toISOString().slice(0, 10);

for (const p of pages) {
  const ex = EXAMENS[p.examen];
  const etat = { maths: false };
  const corps = p.meta.type === 'fiche' ? corpsFiche(p, etat, pages) : p.meta.type === 'exercice' ? corpsExercice(p, etat, pages) : corpsAnnale(p, etat, pages);
  const chemin = [['Révisions', '/revisions/'], [ex.titre, `/revisions/${p.examen}/`]];
  if (p.meta.type === 'exercice') {
    const fiche = pages.find(x => x.estFiche && x.dossier === p.dossier);
    if (fiche) chemin.push([fiche.meta.chapitre || fiche.meta.titre, fiche.url]);
  }
  chemin.push([p.meta.court || p.meta.titre, p.url]);
  const etiquettes = [NOMS[p.meta.type], esc(p.meta.niveau || ex.niveauScolaire)];
  if (p.meta.type === 'exercice') etiquettes.push(etoiles(p.difficulte));
  if (p.meta.calculatrice) etiquettes.push(esc(p.meta.calculatrice));
  const ld = [{
    '@type': 'LearningResource', '@id': SITE + p.url, url: SITE + p.url, name: p.meta.titre, description: p.meta.description,
    inLanguage: 'fr-FR', isAccessibleForFree: true, learningResourceType: NOMS[p.meta.type],
    educationalLevel: p.meta.niveau || ex.niveauScolaire, teaches: p.meta.chapitre || p.meta.titre,
    keywords: p.meta['mots-cles'] || undefined, dateModified: p.meta.maj || aujourdhui,
    author: { '@type': 'Organization', '@id': SITE + '/#organisation', name: 'Stages Maths & Physique Bron', url: SITE + '/' }
  }];
  sorties.push({ url: p.url, maj: p.meta.maj || aujourdhui, html: page({
    url: p.url, title: p.meta.title || `${p.meta.titre} – ${NOMS[p.meta.type].toLowerCase()} | ${ex.titre}`,
    description: p.meta.description, h1: md.renderInline(p.meta.titre), etiquettes, chemin, corps,
    maths: etat.maths, etapes: p.meta.type !== 'fiche', ld, stage: { url: ex.stage, nom: ex.stageNom }
  }) });
}

/* Pages de sommaire : une par examen, puis l'accueil de la rubrique */
for (const [cle, ex] of Object.entries(EXAMENS)) {
  const ici = pages.filter(p => p.examen === cle);
  let corps = `<p class="chapo">${esc(ex.intro)}</p>`;
  for (const [g, nomGroupe] of Object.entries(ex.groupes)) {
    const fiches = ici.filter(p => p.estFiche && p.groupe === g).sort((a, b) => a.meta.titre.localeCompare(b.meta.titre, 'fr'));
    if (!fiches.length) continue;
    corps += `<section class="suite"><h2 class="d">${esc(nomGroupe)}</h2>`;
    for (const f of fiches) {
      const exos = ici.filter(x => x.meta.type === 'exercice' && x.dossier === f.dossier).sort((a, b) => a.difficulte - b.difficulte || a.url.localeCompare(b.url));
      corps += `<div class="chapitre"><h3>${esc(f.meta.chapitre || f.meta.titre)}</h3><ul class="liens">${carte(f)}${exos.map(carte).join('')}</ul></div>`;
    }
    corps += '</section>';
  }
  const annales = ici.filter(p => p.meta.type === 'annale');
  if (annales.length) corps += `<section class="suite"><h2 class="d">Annales corrigées</h2><ul class="liens">${annales.map(carte).join('')}</ul></section>`;
  sorties.push({ url: `/revisions/${cle}/`, maj: aujourdhui, html: page({
    url: `/revisions/${cle}/`, title: `${ex.nom} de maths : fiches, exercices et annales corrigés pas à pas`,
    description: `Révisions gratuites pour le ${ex.nom.toLowerCase()} de maths : fiches de cours, exercices corrigés étape par étape avec code couleur${annales.length ? ', annales corrigées' : ''}.`,
    h1: `Révisions <span class="mark">${esc(ex.nom.toLowerCase())}</span> · maths`, chemin: [['Révisions', '/revisions/'], [ex.titre, `/revisions/${cle}/`]],
    corps, maths: false, etapes: false, stage: { url: ex.stage, nom: ex.stageNom },
    ld: [{ '@type': 'CollectionPage', '@id': `${SITE}/revisions/${cle}/`, name: `Révisions ${ex.titre}`, inLanguage: 'fr-FR', isPartOf: { '@id': SITE + '/#site' } }]
  }) });
}
{
  let corps = `<p class="chapo">Des fiches de cours courtes, des exercices corrigés <strong>pas à pas</strong> et des annales. Tout est gratuit, et pensé pour être lu sur ton téléphone.</p>`;
  corps += '<ul class="portes">' + Object.entries(EXAMENS).map(([cle, ex]) => {
    const n = t => pages.filter(p => p.examen === cle && p.meta.type === t).length;
    const compte = [[n('fiche'), 'fiche', 'fiches'], [n('exercice'), 'exercice', 'exercices'], [n('annale'), 'annale', 'annales']].filter(x => x[0]).map(([k, s, pl]) => `${k} ${k > 1 ? pl : s}`).join(' · ');
    return `<li><a class="porte" href="/revisions/${cle}/"><span class="porte-nom d">${esc(ex.nom)}</span><span class="porte-sub">${esc(ex.matiere)} · ${esc(ex.niveauScolaire)}</span><span class="porte-n">${compte}</span><span class="porte-go" aria-hidden="true">→</span></a></li>`;
  }).join('') + '</ul>';
  corps += `<section class="suite"><h2 class="d">Comment lire une correction</h2><p>Chaque correction se dévoile <strong>une étape à la fois</strong>. Les couleurs sont toujours les mêmes :</p><ul class="legende-grande">${LEGENDE.map(([k, c, t]) => `<li class="bloc ${k}"><p class="bloc-lib">${icone(k)}<span>${c}</span></p><p>${t.charAt(0).toUpperCase() + t.slice(1)}.</p></li>`).join('')}</ul></section>`;
  sorties.push({ url: '/revisions/', maj: aujourdhui, html: page({
    url: '/revisions/', title: 'Révisions maths brevet et bac : fiches, exercices et annales corrigés',
    description: 'Fiches de cours, exercices corrigés pas à pas avec code couleur et annales du brevet et du bac en maths. Gratuit, lisible sur téléphone.',
    h1: 'Révisions <span class="mark">maths</span> : brevet et bac', chemin: [['Révisions', '/revisions/']],
    corps, maths: false, etapes: false,
    ld: [{ '@type': 'CollectionPage', '@id': `${SITE}/revisions/`, name: 'Révisions maths', inLanguage: 'fr-FR', isPartOf: { '@id': SITE + '/#site' } }]
  }) });
}

/* ---------- Écriture ---------- */
function ecrire(chemin, contenu) { fs.mkdirSync(path.dirname(chemin), { recursive: true }); fs.writeFileSync(chemin, contenu); }
function versRelatif(html, url) {
  const prof = url.split('/').filter(Boolean).length;
  const base = prof ? '../'.repeat(prof) : './';
  return html
    .replace(/<script src="\/js\/mesure\.js" defer><\/script>\n/, '')
    .replace(/(href|src)="\/([^"/][^"]*)?"/g, (_, attr, reste = '') => {
      let [chem, suite = ''] = reste.split(/(?=[?#])/);
      if (chem === '' || chem.endsWith('/')) chem += 'index.html';
      if (!chem.startsWith('revisions/') && !/\.(css|js|svg|png|woff2|webp|jpg)$/.test(chem)) return `${attr}="${SITE}/${reste}"`;
      return `${attr}="${base}${chem}${suite.startsWith('?') ? '' : suite}"`;
    });
}
if (!APERCU) fs.rmSync(path.join(RACINE, 'revisions'), { recursive: true, force: true });
for (const s of sorties) ecrire(path.join(SORTIE, s.url, 'index.html'), APERCU ? versRelatif(s.html, s.url) : s.html);

/* KaTeX hébergé sur le site : feuille de style + polices woff2 */
const kDist = path.join(ICI, 'node_modules/katex/dist');
ecrire(path.join(SORTIE, 'css/katex/katex.min.css'), fs.readFileSync(path.join(kDist, 'katex.min.css'), 'utf8').replace(/,url\(fonts\/[^)]+\.woff\) format\("woff"\),url\(fonts\/[^)]+\.ttf\) format\("truetype"\)/g, ''));
for (const f of fs.readdirSync(path.join(kDist, 'fonts')).filter(f => f.endsWith('.woff2'))) ecrire(path.join(SORTIE, 'css/katex/fonts', f), fs.readFileSync(path.join(kDist, 'fonts', f)));

if (APERCU) {
  for (const f of ['css/revisions.css', 'js/revisions.js', 'images/favicon.svg', 'images/favicon-48.png', 'images/apple-touch-icon.png', ...fs.readdirSync(path.join(RACINE, 'fonts')).map(f => 'fonts/' + f)]) ecrire(path.join(SORTIE, f), fs.readFileSync(path.join(RACINE, f)));
  ecrire(path.join(SORTIE, 'css/site.css'), fs.readFileSync(path.join(RACINE, 'css/site.css'), 'utf8').replace(/url\(\/fonts\//g, 'url(../fonts/'));
  ecrire(path.join(SORTIE, 'index.html'), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Aperçu – Révisions maths</title><meta name="claude:search" content="Aperçu privé de la rubrique Révisions maths du site stages-maths.fr : fiches de cours, exercices corrigés pas à pas avec code couleur et annale du brevet. Page de test avant mise en ligne."><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0; url=revisions/index.html"></head><body><p><a href="revisions/index.html">Ouvrir l’aperçu de la rubrique Révisions</a></p></body></html>`);
} else {
  /* Sitemap : on garde les pages existantes, on remplace les lignes /revisions/ */
  const fichierSitemap = path.join(RACINE, 'sitemap.xml');
  const existant = [...fs.readFileSync(fichierSitemap, 'utf8').matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)].map(m => ({ loc: m[1], maj: m[2] })).filter(u => !u.loc.includes('/revisions/'));
  const tous = [...existant, ...sorties.map(s => ({ loc: SITE + s.url, maj: s.maj })).sort((a, b) => a.loc.localeCompare(b.loc))];
  fs.writeFileSync(fichierSitemap, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${tous.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.maj}</lastmod>\n  </url>`).join('\n')}\n</urlset>\n`);
}
console.log(`${sorties.length} pages écrites dans ${APERCU ? APERCU : '/revisions/'} (${pages.length} fichiers Markdown).`);
