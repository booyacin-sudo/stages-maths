# stages-maths.fr

Site des stages de remise à niveau en maths et physique-chimie à Bron (6 rue Edison, 69500 Bron).
Site statique (HTML, CSS, JS), hébergé sur GitHub Pages avec le domaine stages-maths.fr.

- `index.html` : page d'accueil (stages de Noël, tarifs, questions) ; les boutons « Réserver » mènent à `/inscription/`
- `inscription/` : formulaire d'inscription (FormSubmit) puis redirection vers le paiement SumUp du niveau choisi
- `stage-maths-college-bron/`, `stage-maths-lycee-bron/`, `stage-paques-bron/` : pages par niveau et par période
- `404.html` : page d'erreur
- `revisions/` : rubrique Révisions (pages fabriquées, voir plus bas)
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

## Rubrique Révisions (pilote, décembre 2026)

Fiches de cours, exercices corrigés pas à pas et annales, en maths uniquement pour l'instant.
Les pages de `/revisions/` sont **fabriquées** : on ne les modifie jamais à la main.

- `_revisions/` : le contenu, un fichier Markdown par page (dossiers ignorés par GitHub Pages car ils commencent par `_`)
- `_outils/construire.mjs` : le script qui fabrique les pages, le sitemap et les fichiers KaTeX
- `revisions/` : les pages fabriquées (à valider dans git avec le reste)
- `css/revisions.css`, `js/revisions.js` : mise en page mobile et correction étape par étape
- `css/katex/` : KaTeX (formules) hébergé sur le site, sans appel à un autre serveur

### Ajouter un exercice en 5 étapes

1. Copier un exercice existant, par exemple `_revisions/brevet/maths/pourcentages/exercice-1-prix-solde.md`, dans le dossier du chapitre. Le nom du fichier devient l'adresse de la page.
2. Remplir l'en-tête : `type` (fiche, exercice ou annale), `titre`, `description`, `niveau`, `difficulte` (1 à 3), `mots-cles`, `maj` (date).
3. Écrire les parties `## Énoncé`, `## Indice`, `## Correction`. Dans la correction, chaque titre `### …` est une étape dévoilée au clic.
4. Dans chaque étape, utiliser les blocs de couleur (voir ci-dessous). Formules entre `$…$` (dans une phrase) ou `$$…$$` (sur une ligne). Garder les formules courtes : une égalité par ligne.
5. Fabriquer les pages : `cd _outils && npm install && npm run construire`, vérifier sur téléphone, puis valider les fichiers.

Un nouveau chapitre = un nouveau dossier avec un `fiche.md`. Une annale se pose à la racine de l'examen (`_revisions/brevet/maths/annale-….md`) ; chaque question s'écrit `## Q1 | Titre | points`, et l'en-tête `chapitres:` la relie aux fiches.
Pour ajouter la physique-chimie plus tard : créer `_revisions/brevet/physique-chimie/` et déclarer l'examen dans `EXAMENS`, en haut de `construire.mjs`.

### Convention de couleurs (la même partout)

| Bloc | Couleur | Rôle | Libellé affiché |
|---|---|---|---|
| `::: donnee` | bleu | les données de l'énoncé | Ce qu'on sait |
| `::: formule` | orange | la propriété ou la formule | Propriété utilisée |
| `::: calcul` | vert | le calcul | Calcul |
| `::: resultat` | vert, encadré | le résultat final | Résultat |
| `::: piege` | rouge | l'erreur fréquente | Piège |
| `::: conclusion` | gris foncé | la phrase à écrire sur la copie | Sur ta copie |

Autres blocs : `::: retenir`, `::: exemple`, `::: attendu` (ce que le correcteur attend). Un bloc se ferme par `:::`. On peut changer le libellé : `::: formule Pourquoi ça marche`.
La couleur n'est jamais seule : chaque bloc a une icône et un libellé.

### Règles d'affichage sur téléphone

Tout est conçu pour 360 à 390 px de large : texte de 16 px minimum, zones cliquables de 44 px minimum, aucun défilement horizontal de la page, bouton « Étape suivante » fixé en bas. Sans JavaScript, toute la correction s'affiche.

### Sources et droits

Les énoncés d'annales sont résumés avec un lien vers le sujet officiel ; les figures sont redessinées ; les corrections sont rédigées pour le site.
Le bouton « Bloqué sur ce chapitre ? » mène à `/inscription/` (réglage `stage` dans `EXAMENS`) et envoie l'événement `revisions-vers-stage` au compteur de visites (et `RevisionsVersStage` au pixel si les cookies sont acceptés).
