# stages-maths.fr

Site des stages de remise à niveau en maths et physique-chimie à Bron (6 rue Edison, 69500 Bron).
Site statique (HTML, CSS, JS), hébergé sur GitHub Pages avec le domaine stages-maths.fr.

## Les stages en ligne

| Stage | Dates | Horaires | Places | Prix |
|---|---|---|---|---|
| Hiver | mer. 17 → dim. 21 février 2027 | 9h–12h, un seul groupe | 7 max | 290 €, collège et lycée |
| Printemps | sam. 10 → mer. 14 avril 2027 | groupe 1 : 9h30–12h30, groupe 2 : 13h30–16h30 | 7 max par groupe | 290 €, collège et lycée |
| Ascension | jeu. 6 → dim. 9 mai 2027 | 9h–12h45 (4 matinées, 15 h) | 7 max | 290 €, collège et lycée |
| Lycée (juin) | sam.-dim. 5-6, 12-13, 19-20 juin 2027 | 9h30–12h30 (6 séances, 18 h) | 7 max, seconde à terminale | 330 € |
| Brevet (juin) | sam.-dim. 12-13, 19-20, 26-27 juin 2027 | 13h30–16h30 (6 séances, 18 h) | 7 max, élèves de 3e | 330 € |

Les cinq stages sont dans la section « Les stages 2027 » de l'accueil (`#hiver`, `#printemps`, `#stage-ascension`, `#stage-lycee-juin`, `#stage-brevet`).
**Stages de juin à 330 €** : ils ont leur propre lien SumUp, « Stage Math juin » (`https://pay.sumup.com/r/s/QBHDJIAZ`, créé le 29 décembre 2026), commun aux deux stages. Un stage dont le `lien` est vide dans `js/stages.js` n'envoie pas vers le paiement : le formulaire enregistre la demande et annonce que le lien arrive par e-mail.

Aucun tarif réduit. Le stage a lieu quel que soit le nombre d'inscrits.

## Les fichiers

- `index.html` : accueil, en trois blocs (structure choisie par Yacin le 29 déc. 2026) : 1. l'accroche (titre sur deux lignes sur téléphone, classe `l2`, et un texte court) ; 2. les stages (`#stages`, sans titre affiché : Yacin l'a fait retirer), une carte repliable par stage dans l'ordre des dates (hiver, printemps, Ascension, lycée de juin, brevet) : nom, dates, prix, effectif et Réserver toujours visibles, le bouton « Détails » déplie le reste, un lien `/#hiver`, `/#printemps`, `/#stage-ascension`… ouvre la carte ; 3. « Comment ça se passe » (tests et rapport). Puis les photos, le programme, les dates d'examens, les questions.
- `stage-printemps-bron/` : page du stage de printemps. `stage-paques-bron/` ne contient plus qu'une redirection vers elle (ancienne adresse déjà indexée et partagée) : ne pas la supprimer.
- `stage-maths-college-bron/`, `stage-maths-lycee-bron/` : programme par classe. Même composant sur l'accueil : un menu déroulant par classe, deux onglets (maths, physique-chimie), uniquement les titres des chapitres (choix de Yacin), jamais de liste partielle. Titres tirés des fascicules de cours et, pour la physique-chimie de terminale, du programme officiel 2019. Lien direct : `/stage-maths-lycee-bron/#seconde`, `#premiere`, `#terminale`. **Cases à cocher en première et en terminale** (29 déc. 2026) : sous les onglets, le parent coche ce que suit son enfant et la liste change. Première : « Spécialité maths » (décochée : maths sans la spécialité, programme 2026 de 1 h 30) et « Spécialité physique-chimie ». Terminale : « Spécialité maths », « Maths expertes » (s'ajoute à la spécialité, qui se coche toute seule), « Maths complémentaires » (remplace la spécialité) et « Spécialité physique-chimie ». Uniquement les programmes en vigueur en 2026-2027 (les textes applicables à la rentrée 2027 ne sont pas repris). Titres des maths expertes, des maths complémentaires et des maths sans spécialité tirés des programmes officiels (pas de fascicule). L'affichage est fait par les règles `:has` de `css/site.css` (classes `k-…` sur les cases, `v-…` sur les listes) ; les exclusions entre cases sont dans `js/stages.js`
- `inscription/` : formulaire, puis redirection vers le paiement SumUp
- `python/` : page « Python au lycée » (gratuit). Formulaire : adresse mail + code postal + profil, envoyés en même temps par FormSubmit à stages.maths.lyon@gmail.com (objet « Python : nouvelle adresse ») et au Google Form caché « Adresses Python (site stages-maths.fr) » du compte stages.maths.lyon, relié à la Google Sheet « Adresses Python - liste » : c'est cette liste qui fait foi (FormSubmit seul était trop peu fiable : erreur 500 et délais de plus d'une minute le 29 décembre 2026). Identifiants des champs Google : objet `GOOGLE_CHAMPS` en bas de `python/index.html` ; les liens vers le cours et l'éditeur s'affichent ensuite et restent affichés sur l'appareil (clé `sm-python` du navigateur). Les liens s'affichent au plus tard 2,5 s après l'appui : l'envoi continue en arrière-plan (`keepalive`), car FormSubmit met parfois plus d'une minute à répondre (82 s mesurées le 29 décembre 2026). Si l'envoi échoue, les liens s'ouvrent quand même. `python-au-lycee-cours.pdf` : l'e-book A5 de 69 pages, exclu des moteurs par `robots.txt`. Événements GoatCounter : `python-adresse-envoyee`, `python-envoi-echec` (FormSubmit), `python-google-echec`, `python-cours-ouvert`, `python-editeur-ouvert` ; événement Meta `AccesPython`.
- `editeur-python/` : l'éditeur Python (page seule, non indexée). Tout est hébergé ici : `py/` = Pyodide 0.28.3 et les 14 bibliothèques nécessaires à numpy, matplotlib et sympy (29 Mo, fichiers d'origine, ne pas les modifier), `codemirror.js|css` = CodeMirror 5.65.16. Le code de l'élève reste dans son navigateur. Pour ajouter une bibliothèque : copier son fichier `.whl` depuis la distribution Pyodide 0.28.3 dans `py/` et son entrée dans `py/pyodide-lock.json`.
- `images/python-*.webp`, `images/partage-python.png` : visuels de la page Python
- `epreuve-anticipee-maths/` : page de vente de l'e-book « Maths, l'épreuve anticipée » (première spécialité, 19 €), en ligne depuis le 30 déc. 2026. Formulaire : adresse mail + code postal + profil, deux boutons (acheter, recevoir l'extrait gratuit). `merci/` : page de retour après paiement (non indexée). `extrait-epreuve-anticipee-maths.pdf` : l'extrait gratuit de 12 pages (exclu des moteurs dans `robots.txt`). L'e-book lui-même n'est pas dans ce dépôt, qui est public.
  - Tout passe par un service Google Apps Script du compte stages.maths.lyon, « E-book épreuve anticipée - vente », dont l'adresse est dans la ligne `var SERVICE = '…'` des deux pages (vide = vente fermée, rien n'est envoyé). Le service crée chez SumUp un paiement de 19 € par acheteur, renvoie l'adresse de la page de paiement SumUp, vérifie que c'est payé, envoie l'e-book en pièce jointe et prévient par mail ; il envoie aussi l'extrait par mail. Les commandes et les demandes d'extrait sont dans le classeur Google « E-book épreuve anticipée - commandes » du même compte. Pas de Google Form ni de FormSubmit pour cette page.
  - La clé d'API SumUp et les identifiants des deux PDF sont dans les propriétés du script, jamais ici. Le code du service (`Code.gs`) et ses essais sont dans Google Drive, dossier « Stages Maths - sources des fascicules » (fichiers `ebook-vente-…`). Après une modification du code : Déployer > Gérer les déploiements > modifier > nouvelle version, pour garder la même adresse.
  - Mesure : événements GoatCounter `ebook-…` (adresse envoyée, extrait demandé, vente) et Meta `InitiateCheckout`, `Lead`, `Purchase` si les cookies sont acceptés.
- `images/ebook-ea-*.webp`, `images/partage-ebook-ea.png` : visuels de la page e-book
- `js/stages.js` : état des groupes, prix envoyé et liens de paiement
- `js/mesure.js` : compteur de visites GoatCounter (sans cookie) et pixel Meta, chargé seulement après accord dans le bandeau cookies
- `js/compteur.js` : le script du compteur GoatCounter, copie exacte de `count.v5.js` (version figée du 9 juin 2025, empreinte publiée par GoatCounter vérifiée), hébergée sur le site depuis le 29 déc. 2026 pour ne dépendre d'aucun autre serveur. Les visites partent toujours vers stages-maths.goatcounter.com. Ne pas le modifier
- `css/site.css` : styles de toutes les pages
- `images/stage-*.jpg|webp` : vraies photos d'un stage. Règle de Yacin : aucun visage visible. `stage-salle` est la seule photo large : les visages y sont masqués par le logo rond et l'enseigne du local est hors cadre. Les trois autres sont des recadrages sans visage.
- `images/partage-stages-2027.png` : image affichée quand on partage un lien
- `google37cadc1bf99c4c43.html` : validation Google Search Console, ne pas supprimer
- `CNAME`, `sitemap.xml`, `robots.txt`, `fonts/`

## Groupe complet, places restantes, lien de paiement

**Prochain stage** : sur l'accueil, la carte du prochain stage (le premier, dans l'ordre des dates, qui n'a pas commencé et n'est pas complet) porte un contour orange et l'étiquette « Prochain stage ». C'est automatique : `js/stages.js` compare la date du jour à l'attribut `data-debut` de chaque carte. Pour un nouveau stage, il suffit de mettre `data-debut="AAAA-MM-JJ"` sur sa carte.

Tout se règle dans `js/stages.js` :

- `complet: true` : le bouton « Réserver » devient « Complet » et le choix est bloqué dans le formulaire (à faire au 7e inscrit) ;
- `statut: '3 places restantes'` : étiquette orange dans la carte du stage (uniquement un chiffre vrai) ;
- `lien` : lien SumUp réutilisable « Stage Math » de 290 €, le même pour tous les stages (https://pay.sumup.com/r/s/QU5VXKNP).

Après une modification de `css/site.css`, `js/stages.js` ou `js/mesure.js`, changer le numéro `?v=` dans toutes les pages, sinon les téléphones peuvent garder l'ancienne version quelques minutes.

## Quand une info change (date, prix, horaire)

À mettre à jour ensemble :

1. le texte des pages : accueil, printemps, collège, lycée, et les 3 choix de `inscription/index.html` ;
2. les balises `title`, `description` et `og:` ;
3. les données structurées (`application/ld+json`) : accueil et printemps ;
4. les questions-réponses de l'accueil : texte visible **et** bloc `FAQPage` ;
5. `nom` et `prix` dans `js/stages.js` ;
6. l'image de partage, la date `lastmod` de `sitemap.xml` et le tableau ci-dessus.

Nom, adresse et téléphone doivent rester identiques partout (site, Google, Facebook) :
Stages Maths & Physique Bron — 6 rue Edison, 69500 Bron — 06 61 35 78 00.

## Inscription et paiement

- Liens préremplis : `/inscription/?groupe=hiver-2027`, `printemps-2027-matin`, `printemps-2027-apres-midi`, `ascension-2027`, `lycee-juin-2027`, `brevet-juin-2027`. Le total et le bouton suivent le stage choisi ; la classe 3e se coche d'office pour le stage du brevet. Le stage de juin du matin s'appelle « Stage lycée de juin », plus « stage des premières » (demande de Yacin : ne rejeter aucun niveau).
- Chaque inscription part en même temps vers FormSubmit (e-mail) et vers le Google Form caché du compte stages.maths.lyon@gmail.com, relié à la Google Sheet « Inscriptions stages - liste ». Le parent est redirigé vers SumUp dès qu'un des deux envois a réussi. Si les deux échouent : e-mail prérempli et bouton de paiement.
- Identifiants des champs Google : objet `GOOGLE_CHAMPS` en bas de `inscription/index.html`.
- Mesure : événements Meta `Lead` et `InitiateCheckout` (si les cookies sont acceptés), événements GoatCounter `inscription-…`, `formsubmit-en-panne`, `inscription-erreur-envoi`. Le paiement lui-même n'est visible que chez SumUp.

## Règles d'affichage sur téléphone

Texte de 16 px minimum, boutons de 48 px de haut minimum, aucun défilement horizontal, bouton « Réserver » visible sans défiler dès 360 × 640.
