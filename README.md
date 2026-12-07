# stages-maths.fr

Site des stages de remise à niveau en maths et physique-chimie à Bron (6 rue Edison, 69500 Bron).
Site statique (HTML, CSS, JS), hébergé sur GitHub Pages avec le domaine stages-maths.fr.

- `index.html` : page d'accueil (stages de Noël, tarifs, questions) ; les boutons « Réserver » mènent à `/inscription/`
- `inscription/` : formulaire d'inscription (FormSubmit) puis redirection vers le paiement SumUp du niveau choisi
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

## État des groupes (places restantes, groupe confirmé)

Un seul endroit à modifier : l'objet `STATUTS`, au début du `<script>` en bas de `index.html`.

```js
var STATUTS = {
  's1-college': 'Groupe confirmé',      // collège, 19–23 décembre
  's1-lycee': '4 places restantes',     // lycée, 19–23 décembre
  's2-college': '',                     // collège, 26–30 décembre
  's2-lycee': ''                        // lycée, 26–30 décembre
};
```

Le texte s'affiche en étiquette orange sous la semaine concernée, dans les cartes « Collège » et « Lycée » de la section des dates.
Une valeur vide (`''`) n'affiche rien. Par défaut tout est vide.

## Repères ajoutés le 3 décembre 2026

- Prix sous le titre de l'accueil (classe `prix`) et dans la barre fixe du bas sur mobile : à changer en même temps que les tarifs.
- Bloc « Qui anime le stage » (`#prof`) sur l'accueil.
- Barre fixe mobile : bouton « Appeler » (`tel:+33661357800`) sur l'accueil et sur les pages collège, lycée et Pâques (`.sticky-btns` dans `css/site.css`).
- Formulaire : champ facultatif « Comment avez-vous connu le stage ? » (`name="source"`), reçu dans l'e-mail FormSubmit.
- Version précédente : étiquette git `avant-ameliorations-2026-12-03` (commit 74eb560).


## Inscription et paiement (depuis le 7 décembre 2026)

- Tous les boutons « Réserver » mènent à `/inscription/`. Depuis les pages collège et lycée, le groupe est présélectionné (`/inscription/?groupe=s1-college` ou `s1-lycee`) ; depuis la page de Pâques, `?groupe=paques-2027`.
- Au clic sur « Paiement », la demande part d'abord par e-mail (FormSubmit, objet « Inscription en attente de paiement – … »), puis le parent est redirigé vers le lien SumUp de son niveau. Pâques : pas de paiement, simple message « Être prévenu ».
- Liens et prix : objet `GROUPES` en bas de `inscription/index.html` (collège 270 € → https://pay.sumup.com/r/s/QL979C39, lycée 290 € → https://pay.sumup.com/r/s/QXNKAMEY).
- Paiement en une fois ; plus d'acompte, plus de réduction fratrie ni de paiement en 2 fois ; le stage a lieu quel que soit le nombre d'inscrits.
- Semaine du 26 au 30 décembre retirée du site pour l'instant. Pour la remettre : ajouter les options `s2-college` / `s2-lycee` dans `inscription/index.html` (liste et `GROUPES`) et les lignes correspondantes dans la section des dates de `index.html`.
- Groupe complet (10 inscrits) : retirer l'option du groupe dans `inscription/index.html` et écrire « Complet » dans `STATUTS` de `index.html`.
- Mesure : événements Meta `Lead` + `InitiateCheckout` (si les cookies sont acceptés) et événement GoatCounter `inscription-…` au clic sur « Paiement ». Le paiement lui-même n'est pas visible côté site (il se fait chez SumUp).

## Double envoi des inscriptions (depuis le 7 décembre 2026)

- Chaque inscription part en même temps vers FormSubmit (e-mail détaillé) et vers un Google Form caché du compte stages.maths.lyon@gmail.com (« Inscriptions stages (site stages-maths.fr) »), relié à la Google Sheet « Inscriptions stages - liste ». Google envoie aussi un e-mail à chaque réponse.
- Le parent est redirigé vers le paiement dès qu'au moins un des deux envois a réussi. Si les deux échouent : e-mail pré-rempli + bouton de paiement.
- Identifiants des champs Google : objet `GOOGLE_CHAMPS` en bas de `inscription/index.html`. Si on modifie les questions du Google Form, il faut les mettre à jour.
- Événement GoatCounter `formsubmit-en-panne` quand FormSubmit n'a pas répondu.
