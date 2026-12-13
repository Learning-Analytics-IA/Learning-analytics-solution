# Construire une analyse ou une data app dont on peut vérifier les chiffres

**Objectif.** Partir d'une décision métier, documenter comment chaque chiffre est obtenu et reconnaître le moment où il faut s'arrêter. Cette méthode s'applique à un rapport ponctuel, à une data app et à un projet de machine learning. Dans l'atelier Driver Tree, on garde le JavaScript de l'application et les données de démonstration ; aucun modèle ni service payant n'est nécessaire.

## La procédure à suivre dans chaque atelier

Avant de demander du code à l'IA, dessine le pipeline. Pour chaque étape, note : **entrée, règle, sortie, contrôle, conduite en cas d'échec**. Un résultat validé doit pouvoir être produit à nouveau depuis les mêmes entrées et les mêmes règles.

| Étape | Ce que tu construis | Ce que tu contrôles avant de poursuivre |
| --- | --- | --- |
| 1. Cadrer la décision | Une question métier, le périmètre, le résultat utilisable et l'action envisagée | Deux personnes comprennent de la même façon les périodes, la population et les KPI |
| 2. Contrôler les entrées | Sources, niveau de détail, colonnes et conventions : devise, HT/TTC, retours, dates | Fichier attendu, champs essentiels, doublons, couverture des périodes et totaux réconciliés avec une source de référence |
| 3. Préparer les données | Des règles explicites de filtrage, dédoublonnage, jointure et agrégation | Compare le nombre de lignes, les clés et les totaux avant/après ; explique toute perte ou multiplication |
| 4. Calculer | Un seul calcul de référence par indicateur, avec numérateur, dénominateur, unité et règles d'arrondi | Recalcule un cas à la main, puis teste une valeur manquante, un dénominateur nul et un périmètre incompatible |
| 5. Restituer | Rapport ou data app qui lit les résultats calculés sans réinventer les formules | Pour le même filtre, écran et export concordent ; les chiffres indisponibles et les hypothèses sont visibles |
| 6. Rejouer et décider | Version du code, référence/version des données, paramètres, résultats des contrôles et recommandation | Une autre personne rejoue le cas nominal et un cas d'échec. La recommandation distingue constat, hypothèse et test |

**À retenir.** Un contrôle de formule ne valide pas la qualité d'une source. Une formule peut se réconcilier parfaitement sur des données incomplètes. Les sources sont déclarées dans l'outil Driver Tree actuel : la vérification des totaux contre la source de référence reste à la charge de l'analyste.

## Atelier Driver Tree : pourquoi le CA a-t-il baissé ?

Utilise le [jeu synthétique du projet](../examples/driver-tree/exemple.json) dans l'outil. Les deux périodes font sept jours, en euros HT, hors retours, sur le même périmètre.

1. **Avant de lancer l'outil**, trace le chemin : données sources → contrôles d'entrée → KPI et identités → contributions → écran et rapport → décision. Indique à quel endroit chaque contrôle doit s'exécuter.
2. **Teste le cas nominal.** Sur 10 000 sessions chaque semaine, les commandes passent de 1 000 à 900 : le taux de transformation passe de 10 % à 9 %, soit **−1 point**. Le CA net passe de 30 000 € à 25 200 € : **−4 800 €, soit −16 %**. Le prix brut moyen reste à **16 €** ; la démarque commerciale passe de **6,25 % à 12,50 %**. Les contributions calculées par le moteur sur ce jeu, **−2 900 €** pour le taux de transformation et **−1 900 €** pour la part conservée du prix, doivent totaliser **−4 800 €**. Vérifie leur concordance dans l'export.
3. **Provoque un échec.** Refais le calcul avec la valeur du CA net manquante : l'outil ne doit pas interpréter l'absence comme zéro ni présenter de contribution. Avec deux contextes différents, par exemple HT et TTC, les résultats ne doivent pas être comparés. Note les champs en cause et ce qui doit être corrigé ou expliqué avant de poursuivre.
4. **Décide.** Le diagnostic comptable pointe le taux de transformation et la démarque. Demande une ventilation par canal ou famille produit avant de changer une promo. La décomposition explique arithmétiquement l'écart, mais ne prouve pas qu'une promotion ou un autre événement a causé la baisse.

## Comment faire travailler Claude ou ChatGPT

> Commence par montrer le pipeline : pour chaque étape, donne les entrées, la règle, la sortie, le contrôle et le comportement si le contrôle échoue. Laisse les conventions ambiguës en question ouverte. Écris ensuite le calcul dans un seul endroit et propose un résultat attendu que je peux vérifier à la main. Ajoute un test nominal, un test avec une donnée manquante et un test avec un contexte incompatible. Vérifie que le rapport et l'écran lisent le même résultat.

**L'apprenant valide le périmètre, les définitions et les résultats attendus.** Si une anomalie apparaît, il corrige l'étape qui l'a produite puis rejoue ses étapes dépendantes, au lieu de retoucher le chiffre dans le rapport.

**Pour le machine learning**, le même pipeline sépare préparation, entraînement et évaluation. Avant d'utiliser un score : vérifie que les variables étaient disponibles à la date de décision ; garde une période future hors entraînement ; compare le modèle à une règle simple. Si le score sert à déclencher une campagne, mesure ensuite l'effet de la campagne avec un groupe témoin : repérer les futurs acheteurs ne démontre pas des ventes incrémentales.

**Livrable de fin d'atelier :** le schéma du pipeline, un résultat recalculé à la main, le résultat d'un test d'échec et une recommandation avec sa limite. Réussite : un autre apprenant refait les calculs, trouve l'étape fautive et sait dire ce qu'il peut recommander.

Référence méthodologique : Athos Petri Damiani, [Pipeline-driven data analysis in the AI era](https://athospd.github.io/pipeline-driven-analysis/). L'atelier et l'exemple ci-dessus sont propres à Learning Analytics.
