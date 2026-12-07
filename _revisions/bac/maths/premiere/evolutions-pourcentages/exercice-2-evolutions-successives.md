---
type: exercice
titre: Évolutions successives et réciproques
court: Évolutions successives
description: Exercice corrigé pas à pas sans calculatrice pour l'épreuve anticipée de maths en 1re : hausse puis baisse, deux hausses de suite, évolution réciproque.
niveau: 1re
difficulte: 2
calculatrice: Sans calculatrice
mots-cles: évolutions successives, évolution réciproque, taux global, épreuve anticipée maths, première
maj: 2026-12-07
---

## Énoncé

Sans calculatrice.

1. Un prix augmente de 20 %, puis baisse de 20 %. Quel est le taux d'évolution global ?
2. Un loyer augmente de 10 % deux années de suite. Quel est le taux d'évolution global ?
3. Un prix a augmenté de 25 %. Quelle baisse le ramène à sa valeur de départ ?

## Indice

Traduis chaque évolution par son coefficient multiplicateur, puis multiplie les coefficients.

## Correction

### Une hausse de 20 %, puis une baisse de 20 %

::: donnee
Hausse de 20 % : $CM_1 = 1{,}2$. Baisse de 20 % : $CM_2 = 0{,}8$.
:::

::: formule
Pour des évolutions successives, le coefficient global est le **produit** des coefficients.
:::

::: calcul
$1{,}2 \times 0{,}8 = 0{,}96$ (car $12 \times 8 = 96$).

Taux global : $0{,}96 - 1 = -0{,}04$.
:::

::: piege
La réponse n'est pas 0 %. La baisse de 20 % s'applique à un prix déjà augmenté.
:::

::: resultat
Le prix a baissé de **4 %** au total.
:::

### Deux hausses de 10 %

::: donnee
Chaque hausse de 10 % multiplie par 1,1.
:::

::: calcul
$1{,}1 \times 1{,}1 = 1{,}1^2 = 1{,}21$ (car $11 \times 11 = 121$).

Taux global : $1{,}21 - 1 = 0{,}21$.
:::

::: piege
Ce n'est pas $10 + 10 = 20\,\%$. La deuxième hausse porte aussi sur la première.
:::

::: resultat
Le loyer a augmenté de **21 %** en deux ans.
:::

### La baisse qui annule une hausse de 25 %

::: donnee
Hausse de 25 % : $CM = 1{,}25 = \dfrac{5}{4}$.
:::

::: formule
Le coefficient de l'évolution réciproque est l'inverse : $\dfrac{1}{CM}$.
:::

::: calcul
$$\dfrac{1}{1{,}25} = \dfrac{1}{\frac{5}{4}} = \dfrac{4}{5} = 0{,}8$$

Taux : $0{,}8 - 1 = -0{,}2$.
:::

::: resultat
Il faut une baisse de **20 %** pour revenir à la valeur de départ.
:::

::: conclusion
Vérification : $1{,}25 \times 0{,}8 = 1$. Les deux évolutions se compensent bien.
:::
