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
  'premiere-juin-2027': {
    nom: 'Stage Première · 3 week-ends du 5 au 20 juin 2027 · 9h30–12h30',
    prix: 330, lien: 'https://pay.sumup.com/r/s/QBHDJIAZ', classe: '1re', statut: '', complet: false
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
    /* Le menu du téléphone se referme après un choix */
    var menu = document.querySelector('.menu');
    if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.open = false; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', appliquer);
  else appliquer();
})();
