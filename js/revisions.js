/* Rubrique Révisions : correction dévoilée étape par étape, impression, suivi du clic vers les stages.
   Sans JavaScript, toutes les étapes sont affichées (rien n'est caché par le HTML ou le CSS seuls). */
(function () {
  'use strict';
  var html = document.documentElement;
  html.classList.add('js');
  var douceur = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function demarrer() {
    var barre = document.querySelector('[data-barre]');
    var groupes = [].slice.call(document.querySelectorAll('[data-groupe]')).filter(function (g) { return g.querySelector('.etape'); });
    var puces = [].slice.call(document.querySelectorAll('.qnav a'));

    /* ---------- Pas à pas ---------- */
    if (barre && groupes.length) {
      var bSuite = barre.querySelector('[data-suite]');
      var txt = barre.querySelector('[data-suite-txt]');
      var bTout = barre.querySelector('[data-tout]');
      var etapesDe = function (g) { return [].slice.call(g.querySelectorAll('.etape')); };
      var cachees = function (g) { return etapesDe(g).filter(function (e) { return e.hidden; }); };
      groupes.forEach(function (g) { etapesDe(g).forEach(function (e) { e.hidden = true; }); });
      [].forEach.call(document.querySelectorAll('.etapes'), function (o) { o.classList.add('pret'); });
      barre.hidden = false;
      document.body.classList.add('avec-barre');

      /* le groupe « en cours » : celui qui occupe le milieu de l'écran */
      var actif = function () {
        var h = window.innerHeight, visibles = groupes.filter(function (g) {
          var r = g.getBoundingClientRect();
          return r.bottom > 110 && r.top < h * 0.75;
        });
        for (var i = 0; i < visibles.length; i++) if (cachees(visibles[i]).length) return visibles[i];
        return visibles[0] || groupes[0];
      };
      var suivantDe = function (g) { return groupes[groupes.indexOf(g) + 1] || null; };
      var aller = function (el) {
        el.scrollIntoView({ behavior: douceur ? 'smooth' : 'auto', block: 'start' });
        try { el.focus({ preventScroll: true }); } catch (e) {}
      };
      var maj = function () {
        var g = actif(), total = etapesDe(g).length, reste = cachees(g).length;
        bSuite.disabled = false;
        bTout.hidden = reste === 0;
        if (reste > 0) txt.textContent = (reste === total ? 'Voir l’étape 1' : 'Étape suivante') + ' · ' + (total - reste + 1) + '/' + total;
        else if (suivantDe(g)) txt.textContent = 'Question suivante →';
        else if (groupes.every(function (x) { return !cachees(x).length; })) { barre.hidden = true; document.body.classList.remove('avec-barre'); }
        else { txt.textContent = 'Revenir aux questions non corrigées'; }
        var id = g.id;
        puces.forEach(function (a) {
          if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      };
      var montrer = function (e) { e.hidden = false; e.classList.add('nouvelle'); };
      bSuite.addEventListener('click', function () {
        var g = actif(), c = cachees(g);
        if (c.length) { montrer(c[0]); aller(c[0]); }
        else {
          var s = suivantDe(g) || groupes.filter(function (x) { return cachees(x).length; })[0];
          if (s) { s.setAttribute('tabindex', '-1'); aller(s); }
        }
        setTimeout(maj, douceur ? 450 : 0);
        maj();
      });
      bTout.addEventListener('click', function () {
        var g = actif(), c = cachees(g);
        c.forEach(montrer);
        if (c.length) aller(c[0]);
        maj();
      });
      var attente = false;
      window.addEventListener('scroll', function () {
        if (attente) return;
        attente = true;
        requestAnimationFrame(function () { attente = false; maj(); });
      }, { passive: true });
      /* lien direct vers une étape ou une question déjà ouverte */
      maj();
    }

    /* ---------- Impression ---------- */
    var avant = function (mode) {
      document.body.classList.toggle('impr-enonce', mode === 'enonce');
      [].forEach.call(document.querySelectorAll('details.pli'), function (d) { d.open = true; });
    };
    [].forEach.call(document.querySelectorAll('[data-impr]'), function (b) {
      b.addEventListener('click', function () { avant(b.getAttribute('data-impr')); window.print(); });
    });
    window.addEventListener('afterprint', function () { document.body.classList.remove('impr-enonce'); });
    window.addEventListener('beforeprint', function () {
      [].forEach.call(document.querySelectorAll('details.pli'), function (d) { d.open = true; });
    });

    /* ---------- Clic vers les stages : compteur de visites + pixel (s'ils sont chargés) ---------- */
    [].forEach.call(document.querySelectorAll('[data-stage]'), function (a) {
      a.addEventListener('click', function () {
        try {
          if (window.goatcounter && window.goatcounter.count) {
            window.goatcounter.count({ path: 'revisions-vers-stage', title: 'Révisions : clic vers un stage (' + location.pathname + ')', event: true });
          }
          if (window.fbq) window.fbq('trackCustom', 'RevisionsVersStage', { page: location.pathname });
        } catch (e) {}
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
