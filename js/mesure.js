/* Mesure d'audience et pixel Meta de stages-maths.fr
   - Compteur de visites GoatCounter : sans cookie, chargé pour tout le monde.
   - Pixel Meta : chargé uniquement si le visiteur clique sur « Accepter ».
   Pour couper l'un des deux, vider la valeur correspondante ci-dessous. */
(function () {
  'use strict';

  var COMPTEUR = 'stages-maths';        // code du compte GoatCounter (stages-maths.goatcounter.com)
  var PIXEL_META = '1635588041096589';  // identifiant du pixel Meta
  var CLE = 'sm-cookies';               // choix du visiteur, gardé 6 mois dans le navigateur
  var DUREE = 182 * 24 * 60 * 60 * 1000;

  /* ---------- Compteur de visites (sans cookie, sans bandeau) ---------- */
  if (COMPTEUR) {
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = '/js/compteur.js?v=5';   // copie de count.v5.js de GoatCounter, hébergée ici : le compteur ne charge plus de script depuis un autre serveur
    gc.setAttribute('data-goatcounter', 'https://' + COMPTEUR + '.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  /* ---------- Choix du visiteur ---------- */
  function lireChoix() {
    try {
      var c = JSON.parse(localStorage.getItem(CLE) || 'null');
      if (c && (c.v === 'oui' || c.v === 'non') && Date.now() - c.t < DUREE) return c.v;
    } catch (e) {}
    return null;
  }
  function ecrireChoix(v) {
    try { localStorage.setItem(CLE, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  /* ---------- Pixel Meta (après accord uniquement) ---------- */
  var pixelCharge = false;
  function chargerPixel() {
    if (pixelCharge || !PIXEL_META) return;
    pixelCharge = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/fr_FR/fbevents.js');
    window.fbq('init', PIXEL_META);
    window.fbq('track', 'PageView');
  }

  /* ---------- Bandeau ---------- */
  var bandeau = null;
  function fermerBandeau() {
    if (bandeau) { bandeau.parentNode.removeChild(bandeau); bandeau = null; }
  }
  function ouvrirBandeau() {
    if (bandeau || !PIXEL_META) return;
    bandeau = document.createElement('div');
    bandeau.setAttribute('role', 'dialog');
    bandeau.setAttribute('aria-label', 'Cookies publicitaires');
    /* Compact, et au-dessus de la barre « Appeler / Réserver » sur mobile
       pour ne jamais cacher les boutons d'inscription. */
    var barreMobile = null;
    var barres = document.querySelectorAll('.sticky, .mob-only');
    for (var i = 0; i < barres.length; i++) {
      if (barres[i].querySelector('a[href^="tel:"]') && getComputedStyle(barres[i]).display !== 'none') { barreMobile = barres[i]; break; }
    }
    var basMobile = barreMobile ? Math.round(barreMobile.getBoundingClientRect().height) + 10 : 10;
    bandeau.style.cssText = 'position:fixed;left:10px;right:10px;bottom:' + basMobile + 'px;z-index:100;max-width:640px;margin:0 auto;' +
      'padding:10px 12px;background:#FFFFFF;color:#141414;border:2px solid #141414;border-radius:14px;' +
      'box-shadow:0 6px 20px rgba(20,20,20,.2);font-family:Poppins,system-ui,sans-serif;font-size:16px;line-height:1.35;' +
      'display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px';
    var styleBtn = 'min-height:48px;padding:0 16px;border-radius:999px;border:2px solid #141414;' +
      'font:700 16px Poppins,system-ui,sans-serif;cursor:pointer;';
    bandeau.innerHTML =
      '<p style="margin:0;flex:1 1 200px">Cookie publicitaire Meta pour mesurer nos pubs ? ' +
      '<a href="/mentions-legales/#cookies" style="color:#141414">En savoir plus</a></p>' +
      '<div style="display:flex;gap:8px;flex:0 0 auto">' +
      '<button type="button" data-choix="non" style="' + styleBtn + 'background:#FFFFFF;color:#141414">Refuser</button>' +
      '<button type="button" data-choix="oui" style="' + styleBtn + 'background:#141414;color:#FFFFFF">Accepter</button>' +
      '</div>';
    bandeau.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-choix');
      if (!v) return;
      ecrireChoix(v);
      fermerBandeau();
      if (v === 'oui') chargerPixel();
    });
    document.body.appendChild(bandeau);
  }

  /* ---------- Demande de place envoyée ---------- */
  function suivreFormulaire() {
    var merci = document.getElementById('merci');
    if (!merci || !window.MutationObserver) return;
    var fait = false;
    new MutationObserver(function () {
      if (fait || merci.hidden) return;
      fait = true;
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'demande-envoyee', title: 'Demande de place envoyée', event: true });
      }
      if (window.fbq) window.fbq('track', 'Lead');
    }).observe(merci, { attributes: true, attributeFilter: ['hidden'] });
  }

  function demarrer() {
    var choix = lireChoix();
    if (choix === 'oui') chargerPixel();
    else if (choix === null) ouvrirBandeau();
    suivreFormulaire();
    /* Lien « Gérer les cookies » (mentions légales) : rouvre le bandeau */
    var liens = document.querySelectorAll('[data-cookies]');
    for (var i = 0; i < liens.length; i++) {
      liens[i].addEventListener('click', function (e) { e.preventDefault(); ouvrirBandeau(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
