---
type: exercice
titre: Démontrer une formule explicite par récurrence
court: Formule explicite
description: Exercice corrigé pas à pas de terminale spécialité maths : démontrer par récurrence que la suite définie par u0 = 2 et un+1 = 3un − 2 vérifie un = 3^n + 1, puis en déduire sa limite.
niveau: Terminale, spécialité maths
difficulte: 2
mots-cles: récurrence, suite, formule explicite, limite, terminale, spécialité maths, exercice corrigé
maj: 2026-12-07
---

## Énoncé

La suite $(u_n)$ est définie par $u_0 = 2$ et, pour tout entier naturel $n$ :

$$u_{n+1} = 3u_n - 2$$

1. Calcule $u_1$ et $u_2$.
2. Démontre par récurrence que, pour tout entier naturel $n$, $u_n = 3^n + 1$.
3. Déduis-en la limite de la suite $(u_n)$.

## Indice

Dans l'hérédité, remplace $u_n$ par $3^n + 1$ dans l'expression de $u_{n+1}$, puis utilise $3 \times 3^n = 3^{n+1}$.

## Correction

### Les premiers termes

::: donnee
$u_0 = 2$ et $u_{n+1} = 3u_n - 2$.
:::

::: calcul
$u_1 = 3u_0 - 2 = 3 \times 2 - 2 = 4$

$u_2 = 3u_1 - 2 = 3 \times 4 - 2 = 10$
:::

::: conclusion
$u_1 = 4$ et $u_2 = 10$. On remarque que $4 = 3^1 + 1$ et $10 = 3^2 + 1$ : la formule semble juste.
:::

### Nommer la propriété, puis l'initialisation

::: donnee
Pour tout entier naturel $n$, on note $P(n)$ la propriété : « $u_n = 3^n + 1$ ».
:::

::: calcul
D'une part, $u_0 = 2$. D'autre part, $3^0 + 1 = 1 + 1 = 2$.
:::

::: piege
$3^0 = 1$, et non 0.
:::

::: conclusion
$P(0)$ est vraie : la propriété est initialisée.
:::

### L'hérédité

::: formule Hypothèse de récurrence
Soit $n$ un entier naturel. On suppose que $P(n)$ est vraie : $u_n = 3^n + 1$. Montrons que $u_{n+1} = 3^{n+1} + 1$.
:::

::: calcul
$$u_{n+1} = 3u_n - 2$$
On remplace $u_n$ grâce à l'hypothèse de récurrence :
$$u_{n+1} = 3\left(3^n + 1\right) - 2$$
$$u_{n+1} = 3^{n+1} + 3 - 2$$
$$u_{n+1} = 3^{n+1} + 1$$
:::

::: conclusion
$P(n+1)$ est vraie : la propriété est héréditaire.
:::

### La conclusion de la récurrence

::: conclusion
La propriété est vraie au rang 0 et elle est héréditaire. Donc, pour tout entier naturel $n$, $u_n = 3^n + 1$.
:::

### La limite de la suite

::: formule
Si $q > 1$, alors $\displaystyle\lim_{n \to +\infty} q^n = +\infty$.
:::

::: calcul
Comme $3 > 1$, $\displaystyle\lim_{n \to +\infty} 3^n = +\infty$. Par somme, $\displaystyle\lim_{n \to +\infty} \left(3^n + 1\right) = +\infty$.
:::

::: resultat
$\displaystyle\lim_{n \to +\infty} u_n = +\infty$ : la suite diverge vers $+\infty$.
:::
