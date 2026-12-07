---
type: exercice
titre: Suite croissante, majorée, puis limite
court: Suite majorée et limite
description: Exercice type bac corrigé pas à pas : montrer par récurrence qu'une suite définie par un+1 = 0,5un + 2 est croissante et majorée par 4, en déduire qu'elle converge et calculer sa limite.
niveau: Terminale, spécialité maths
difficulte: 3
mots-cles: récurrence, suite croissante, suite majorée, convergence, limite, terminale, spécialité maths, type bac
maj: 2026-12-07
---

## Énoncé

La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$ :

$$u_{n+1} = 0{,}5\,u_n + 2$$

1. Démontre par récurrence que, pour tout entier naturel $n$ : $u_n \leq u_{n+1} \leq 4$.
2. Déduis-en que la suite $(u_n)$ converge.
3. Détermine sa limite.

## Indice

Pars de l'encadrement $u_n \leq u_{n+1} \leq 4$, multiplie tout par 0,5, puis ajoute 2. Regarde ce que tu obtiens.

## Correction

### Nommer la propriété, puis l'initialisation

::: donnee
Pour tout entier naturel $n$, on note $P(n)$ : « $u_n \leq u_{n+1} \leq 4$ ».
:::

::: calcul
$u_0 = 1$ et $u_1 = 0{,}5 \times 1 + 2 = 2{,}5$.

On a bien $1 \leq 2{,}5 \leq 4$.
:::

::: conclusion
$P(0)$ est vraie : la propriété est initialisée.
:::

### L'hérédité

::: formule Hypothèse de récurrence
Soit $n$ un entier naturel. On suppose que $u_n \leq u_{n+1} \leq 4$. Montrons que $u_{n+1} \leq u_{n+2} \leq 4$.
:::

::: calcul
$$u_n \leq u_{n+1} \leq 4$$
On multiplie par $0{,}5$, qui est positif : le sens des inégalités est conservé.
$$0{,}5\,u_n \leq 0{,}5\,u_{n+1} \leq 2$$
On ajoute 2.
$$0{,}5\,u_n + 2 \leq 0{,}5\,u_{n+1} + 2 \leq 4$$
$$u_{n+1} \leq u_{n+2} \leq 4$$
:::

::: piege
Justifie que 0,5 est positif. Multiplier par un nombre négatif changerait le sens des inégalités.
:::

::: conclusion
$P(n+1)$ est vraie : la propriété est héréditaire. Elle est aussi initialisée, donc pour tout entier naturel $n$, $u_n \leq u_{n+1} \leq 4$.
:::

### La convergence

::: donnee
Pour tout $n$, $u_n \leq u_{n+1}$ : la suite est croissante. Pour tout $n$, $u_n \leq 4$ : la suite est majorée par 4.
:::

::: formule
Théorème de convergence monotone : toute suite croissante et majorée converge.
:::

::: piege
Ce théorème dit que la suite converge. Il ne dit pas que la limite vaut 4 : le majorant n'est pas forcément la limite. Il faut la question 3 pour le savoir.
:::

::: conclusion
La suite $(u_n)$ est croissante et majorée, donc elle converge vers un réel $\ell$.
:::

### La limite

::: donnee
$(u_n)$ converge vers $\ell$. Donc $(u_{n+1})$ converge aussi vers $\ell$.
:::

::: formule
On passe à la limite dans l'égalité $u_{n+1} = 0{,}5\,u_n + 2$. Par opérations sur les limites, $0{,}5\,u_n + 2$ tend vers $0{,}5\,\ell + 2$. Par unicité de la limite :
$$\ell = 0{,}5\,\ell + 2$$
:::

::: calcul
$$\ell - 0{,}5\,\ell = 2$$
$$0{,}5\,\ell = 2$$
$$\ell = 4$$
:::

::: resultat
$\displaystyle\lim_{n \to +\infty} u_n = 4$
:::
