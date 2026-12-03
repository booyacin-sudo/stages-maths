# stages-maths.fr

Site des stages de remise à niveau en maths et physique-chimie à Bron (6 rue Edison, 69500 Bron).
Site statique (HTML, CSS, JS), hébergé sur GitHub Pages avec le domaine stages-maths.fr.

- `index.html` : page d'accueil (stages de Noël, tarifs, questions, formulaire FormSubmit)
- `stage-maths-college-bron/`, `stage-maths-lycee-bron/`, `stage-paques-bron/` : pages par niveau et par période
- `404.html` : page d'erreur
- `css/site.css` : styles des pages intérieures (la page d'accueil garde ses styles dans `index.html`)
- `js/mesure.js` : compteur de visites GoatCounter (sans cookie) et pixel Meta, chargé seulement après accord dans le bandeau cookies ; identifiants en haut du fichier
- `images/` : photos (JPEG + WebP), favicon, logo, image de partage
- `fonts/` : polices Anton et Poppins hébergées sur le site
- `sitemap.xml`, `robots.txt` : pour les moteurs de recherche
- `CNAME` : nom de domaine pour GitHub Pages

## Quand une info change (date, prix, horaire)

La même information apparaît à plusieurs endroits. À mettre à jour ensemble :

1. le texte visible de `index.html` et des pages par niveau ;
2. les données structurées (bloc `application/ld+json` en haut de chaque page) ;
3. les questions-réponses : texte visible **et** bloc `FAQPage` de `index.html` ;
4. la date `lastmod` dans `sitemap.xml`.

Nom, adresse et téléphone doivent rester identiques partout (site, Google, Facebook) :
Stages Maths & Physique Bron — 6 rue Edison, 69500 Bron — 06 61 35 78 00.
