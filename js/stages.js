/* LES GROUPES — le seul fichier à modifier pour l'état des groupes et les liens de paiement.
   statut  : texte affiché en étiquette orange, par exemple 'Groupe confirmé' ('' = rien).
   complet : true quand le groupe est plein : le bouton « Réserver » devient « Complet » et le choix est bloqué dans le formulaire.
   lien    : lien de paiement SumUp au prix du stage : « Stage Math » 290 € (QU5VXKNP) ou « Stage Math juin » 330 € (QBHDJIAZ).
             '' = pas de lien : le formulaire enregistre la demande et annonce que le lien de paiement arrive par e-mail.
   classe  : classe cochée d'office dans le formulaire (stages réservés à une classe).
   Le prix, les dates et les horaires sont aussi écrits en clair dans les pages (voir README). */
var STAGES = {
  'hiver-2027': {
    nom: 'Stage d\'hiver · 17–21 février 2027 · 9h–12h',
    prix: 290, lien: 'https://pay.sumup.com/r/s/QU5VXKNP', statut: '', complet: false
  },
  'printemps-2027-matin': {
    nom: 'Stage de printemps · 10–14 avril 2027 · groupe 1 · 9h30–12h30',
    prix: 290, lien: 'https://pay.sumup.com/r/s/QU5VXKNP', statut: '', complet: false
  },
  'printemps-2027-apres-midi': {
    nom: 'Stage de printemps · 10–14 avril 2027 · groupe 2 · 13h30–16h30',
    prix: 290, lien: 'https://pay.sumup.com/r/s/QU5VXKNP', statut: '', complet: false
  },
  'ascension-2027': {
    nom: 'Stage de l\'Ascension · 6–9 mai 2027 · 9h–12h45',
    prix: 290, lien: 'https://pay.sumup.com/r/s/QU5VXKNP', statut: '', complet: false
  },
  'lycee-juin-2027': {
    nom: 'Stage lycée de juin · 3 week-ends du 5 au 20 juin 2027 · 9h30–12h30',
    prix: 330, lien: 'https://pay.sumup.com/r/s/QBHDJIAZ', statut: '', complet: false
  },
  'brevet-juin-2027': {
    nom: 'Stage Brevet (3e) · 3 week-ends du 12 au 27 juin 2027 · 13h30–16h30',
    prix: 330, lien: 'https://pay.sumup.com/r/s/QBHDJIAZ', classe: '3e', statut: '', complet: false
  }
};
(function () {
  function appliquer() {
    document.querySelectorAll('[data-statut]').forEach(function (el) {
      var s = STAGES[el.getAttribute('data-statut')];
      if (s && s.statut) { el.textContent = s.statut; el.hidden = false; }
    });
    document.querySelectorAll('a[data-groupe]').forEach(function (el) {
      var s = STAGES[el.getAttribute('data-groupe')];
      if (s && s.complet) { el.textContent = 'Complet'; el.removeAttribute('href'); el.setAttribute('aria-disabled', 'true'); el.style.opacity = '.6'; }
    });
    /* Bouton commun à plusieurs groupes (printemps sur l'accueil) : « Complet » seulement si tous le sont */
    document.querySelectorAll('a[data-groupes]').forEach(function (el) {
      var tous = el.getAttribute('data-groupes').split(' ').every(function (g) { return STAGES[g] && STAGES[g].complet; });
      if (tous) { el.textContent = 'Complet'; el.removeAttribute('href'); el.setAttribute('aria-disabled', 'true'); el.style.opacity = '.6'; }
    });
    /* Carte du prochain stage (accueil) : la première carte, dans l'ordre des dates, dont le stage n'a pas commencé
       et qui n'est pas complète. Elle porte le contour orange et l'étiquette « Prochain stage ».
       Ça change tout seul avec la date du jour (attribut data-debut de chaque carte). */
    var d = new Date(), jour = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var prochaine = null;
    [].slice.call(document.querySelectorAll('.pli[data-debut]')).sort(function (x, y) {
      return x.getAttribute('data-debut') < y.getAttribute('data-debut') ? -1 : 1;
    }).forEach(function (c) {
      var b = c.querySelector('a[data-groupe],a[data-groupes]');
      var cles = b ? (b.getAttribute('data-groupe') || b.getAttribute('data-groupes')).split(' ') : [];
      var plein = cles.length > 0 && cles.every(function (g) { return STAGES[g] && STAGES[g].complet; });
      if (!prochaine && c.getAttribute('data-debut') > jour && !plein) prochaine = c;
    });
    document.querySelectorAll('.pli.prochain').forEach(function (c) {
      if (c === prochaine) return;
      c.classList.remove('prochain');
      var e = c.querySelector('.etq'); if (e) e.parentNode.removeChild(e);
    });
    if (prochaine && !prochaine.classList.contains('prochain')) {
      prochaine.classList.add('prochain');
      var etq = document.createElement('span'); etq.className = 'etq'; etq.textContent = 'Prochain stage';
      prochaine.insertBefore(etq, prochaine.firstChild);
    }
    /* Lien direct vers une classe (page lycée) : la liste des chapitres s'ouvre */
    function ouvrirClasse() {
      var d = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (d && d.matches('details.prog')) { d.open = true; d.scrollIntoView(); }
      if (d && d.matches('.pli')) { var c = d.querySelector('details'); if (c) c.open = true; }
    }
    ouvrirClasse();
    window.addEventListener('hashchange', ouvrirClasse);
    /* Une seule classe ouverte à la fois : son titre reste visible à l'écran */
    document.querySelectorAll('details.prog').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        document.querySelectorAll('details.prog[open]').forEach(function (a) { if (a !== d) a.open = false; });
        if (d.getBoundingClientRect().top < 0) d.scrollIntoView();
      });
    });
    /* Programmes : cases « spécialités et options » de la terminale. Les maths expertes s'ajoutent à la spécialité maths,
       les maths complémentaires la remplacent. L'affichage des listes suit les cases (règles :has de site.css). */
    document.querySelectorAll('details.prog').forEach(function (p) {
      var spe = p.querySelector('.k-spe'), exp = p.querySelector('.k-exp'), comp = p.querySelector('.k-comp');
      if (!spe || !exp || !comp) return;
      spe.addEventListener('change', function () { if (spe.checked) comp.checked = false; else exp.checked = false; });
      exp.addEventListener('change', function () { if (exp.checked) { spe.checked = true; comp.checked = false; } });
      comp.addEventListener('change', function () { if (comp.checked) { spe.checked = false; exp.checked = false; } });
    });
    /* Le menu du téléphone se referme après un choix */
    var menu = document.querySelector('.menu');
    if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.open = false; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', appliquer);
  else appliquer();
})();
