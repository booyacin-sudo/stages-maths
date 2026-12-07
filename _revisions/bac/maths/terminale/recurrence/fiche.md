---
type: fiche
titre: Le raisonnement par récurrence
court: Récurrence
chapitre: Raisonnement par récurrence
title: Raisonnement par récurrence – fiche de terminale spécialité maths
description: Initialisation, hérédité, conclusion : la méthode de rédaction du raisonnement par récurrence en terminale spécialité maths, avec un exemple résolu et les erreurs qui coûtent des points au bac.
niveau: Terminale, spécialité maths
mots-cles: récurrence, terminale, spécialité maths, suites, initialisation, hérédité, bac
maj: 2026-12-07
---

La récurrence sert à démontrer qu'une propriété est vraie **pour tout entier naturel** $n$. Au bac, elle tombe presque chaque année avec les suites.

## L'idée : les dominos

::: retenir
On veut prouver qu'une propriété $P(n)$ est vraie pour tout entier $n \geq n_0$.

**Initialisation** : $P(n_0)$ est vraie. Le premier domino tombe.

**Hérédité** : si $P(n)$ est vraie pour un entier $n \geq n_0$, alors $P(n+1)$ est vraie. Chaque domino fait tomber le suivant.

**Conclusion** : $P(n)$ est vraie pour tout entier $n \geq n_0$.
:::

## La rédaction attendue au bac

Toujours la même structure, en quatre temps.

1. **Nommer la propriété.** « Pour tout entier naturel $n$, on note $P(n)$ la propriété : … »
2. **Initialisation.** On vérifie $P(n_0)$ par un calcul, en traitant les deux membres séparément.
3. **Hérédité.** « Soit $n$ un entier naturel. On suppose que $P(n)$ est vraie. Montrons que $P(n+1)$ est vraie. » On part de l'hypothèse de récurrence et on utilise la relation $u_{n+1} = \dots$
4. **Conclusion.** « La propriété est initialisée et héréditaire. Elle est donc vraie pour tout entier naturel $n$. »

## Exemple résolu

La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n + 1$. Démontrons que $u_n = 2^{n+1} - 1$ pour tout entier naturel $n$.

::: donnee
$u_0 = 1$ et $u_{n+1} = 2u_n + 1$. On note $P(n)$ : « $u_n = 2^{n+1} - 1$ ».
:::

::: calcul Initialisation
$u_0 = 1$ et $2^{0+1} - 1 = 2 - 1 = 1$. Donc $P(0)$ est vraie.
:::

::: formule Hypothèse de récurrence
Soit $n$ un entier naturel. On suppose que $u_n = 2^{n+1} - 1$.
:::

::: calcul Hérédité
$$u_{n+1} = 2u_n + 1$$
$$u_{n+1} = 2\left(2^{n+1} - 1\right) + 1$$
$$u_{n+1} = 2^{n+2} - 2 + 1$$
$$u_{n+1} = 2^{n+2} - 1$$

C'est exactement $P(n+1)$.
:::

::: conclusion
La propriété est initialisée et héréditaire : pour tout entier naturel $n$, $u_n = 2^{n+1} - 1$.
:::

## Montrer une inégalité par récurrence

Pour une inégalité, on **construit** $u_{n+1}$ à partir de l'hypothèse, opération par opération.

::: exemple
Si $u_{n+1} = 0{,}5u_n + 2$ et si on suppose $u_n \leq 4$ :

on multiplie par $0{,}5$ (positif, le sens ne change pas) : $0{,}5u_n \leq 2$ ;

on ajoute 2 : $0{,}5u_n + 2 \leq 4$, c'est-à-dire $u_{n+1} \leq 4$.
:::

On peut aussi utiliser les variations d'une fonction $f$ telle que $u_{n+1} = f(u_n)$ : si $f$ est croissante, elle conserve l'ordre.

## Les erreurs fréquentes

::: piege Oublier l'initialisation
Sans initialisation, la démonstration ne vaut rien, même si l'hérédité est juste.
:::

::: piege Supposer la propriété « pour tout n »
Dans l'hérédité, on suppose $P(n)$ pour **un** entier $n$ fixé. Écrire « supposons $P(n)$ vraie pour tout $n$ », c'est supposer ce qu'on veut démontrer.
:::

::: piege Ne pas utiliser l'hypothèse de récurrence
Si ton hérédité ne se sert jamais de $P(n)$, ce n'est pas une récurrence. Signale le moment où tu l'utilises.
:::

::: piege Partir de ce qu'on veut montrer
On part de $P(n)$ pour arriver à $P(n+1)$, jamais l'inverse.
:::
