export const lessons = [
 {
  id:'decision',title:'Cadrer une décision métier',minutes:35,deliverable:'Brief décisionnel d’une page',
  goal:'Transformer une demande de dashboard en une décision, avec un responsable, des options et un critère de succès.',
  blocks:[
   ['Partir du choix, pas de l’écran','« Le CA baisse, fais un dashboard » ne précise ni l’action ni le périmètre. Reformulez : « Le responsable e-commerce doit décider s’il conserve la remise actuelle ou teste une autre offre sur les sessions éligibles. » Faites préciser le délai, les actions possibles et le coût d’une mauvaise décision.'],
   ['Construire la chaîne de preuve','Écrivez trois lignes séparées : constat à vérifier, hypothèses concurrentes, preuves qui permettraient de les départager. Une hausse de remise peut coïncider avec un changement de mix, de calendrier ou de disponibilité. Votre app doit rendre cette distinction visible.'],
   ['Définir le produit minimum','Une comparaison vérifiable, un facteur à investiguer et une décision réversible suffisent pour la première version. Pas de score opaque, de segmentation automatique ni de prédiction si ces fonctions ne changent aucune décision.'],
  ],
  exercise:'Réécrivez la demande « Pourquoi les ventes ont baissé ? » sous forme de brief : qui décide, sur quel périmètre, entre quelles options, avec quel indicateur et quel garde-fou ? Nommez deux hypothèses que l’app ne pourra pas trancher seule.',
  answer:'Responsable e-commerce ; sessions éligibles au même assortiment et à la même période ; maintien de l’offre ou essai d’une remise plus faible. Mesurer le CA net HT par session, en surveillant marge et retours. Une baisse de conversion peut venir du mix de trafic ou d’une rupture : la décomposition seule ne permet pas de choisir entre les deux.',
  prompt:'Challenge mon brief. Rends explicites la décision, les hypothèses, les données manquantes et les critères de réussite. N’invente pas de chiffres et ne code pas encore.',
 },
 {
  id:'kpi',title:'Définir les KPI et le contrat de données',minutes:40,deliverable:'Dictionnaire de données et contrôles',
  goal:'Produire des indicateurs comparables et empêcher les erreurs de grain, de définition ou d’agrégation.',
  blocks:[
   ['Grain, sources et jointures','Séparez les événements de visite, les commandes et les lignes de commande. Agrégez chaque source au bon grain (ici période × canal) avant jointure. Joindre des sessions directement à plusieurs lignes de commande duplique des dénominateurs et fausse le taux. Documentez les clés, la fenêtre et la définition d’une session attribuée.'],
   ['Écrire les métriques avant le code','TT = commandes ÷ sessions ; IV = unités ÷ commandes ; prix brut = CA brut HT ÷ unités ; part conservée = CA net HT ÷ CA brut HT. Dans les jeux proposés, le CA net est après remise et avant retours. Pour le global, divisez les sommes : ne moyennez pas les taux des segments.'],
   ['Refuser les fausses comparaisons','Deux périodes ont la même durée et les mêmes règles HT, de retour et d’attribution. Une donnée absente reste inconnue ; un dénominateur nul donne un KPI non calculable. Les périodes incompatibles ne doivent pas afficher de contribution.'],
  ],
  example:['Exemple SQL : agréger avant le ratio',`SELECT periode,
       SUM(sessions) AS sessions,
       SUM(commandes) AS commandes,
       1.0 * SUM(commandes) / NULLIF(SUM(sessions), 0) AS tt
FROM acquisition_controlee
GROUP BY periode;
-- Ce calcul suppose le contrôle préalable des NULL et l’unicité période × canal.
-- SUM ignore les NULL : ne pas exécuter sur un agrégat incomplet.`],
  exercise:'Le CRM compte 320 commandes sur 4 000 sessions ; le paid en compte 180 sur 6 000. Calculez le TT global. Que doit afficher l’app si les sessions paid sont manquantes ou si le champ contient vraiment zéro avec 180 commandes ?',
  answer:'500 ÷ 10 000 = 5 %, pas (8 % + 3 %) ÷ 2 = 5,5 %. Si les sessions paid sont inconnues, le TT global ne peut pas être publié sur ce périmètre. Si elles valent zéro alors que 180 commandes sont présentes, les conventions ou l’attribution sont incohérentes : rejet explicite, pas de zéro, de division ou d’imputation.',
  prompt:'Sur ce grain et ces définitions, propose le schéma, les jointures après agrégation et un registre de contrôles. Donne pour chaque contrôle un exemple qui passe et un qui doit échouer.',
 },
 {
  id:'analyse',title:'Réconcilier l’écart de chiffre d’affaires',minutes:40,deliverable:'Diagnostic chiffré et vérifiable',
  goal:'Séparer identités, effets de mix, contributions mathématiques et hypothèses de causalité.',
  blocks:[
   ['Vérifier l’identité puis décomposer','CA net = sessions × TT × IV × prix brut × part conservée. L’identité est un contrôle des données, pas une explication causale. Si vous remplacez les facteurs un par un, les interactions font varier la contribution avec l’ordre. Le moteur du cours moyenne les 120 ordres possibles pour les cinq facteurs.'],
   ['Pratiquer sur deux facteurs','Période A : 1 000 sessions à 5 %, soit 50 commandes. Période B : 1 200 sessions à 4 %, soit 48. Dans l’ordre trafic puis taux : +10 et −12 ; dans l’ordre inverse : −10 et +8. Les moyennes donnent +9 pour le trafic et −11 pour le taux. Le total est −2 dans les deux ordres.'],
   ['Utiliser le diagnostic pour orienter une enquête','Cas Driver Tree : le CA passe de 30 000 € à 25 200 € (−4 800 €). Les deux contributions non nulles sont −2 900 € pour le TT et −1 900 € pour la part conservée. Comparez les segments stables, inspectez la disponibilité et la promo ; un facteur comptable n’explique pas le comportement client.'],
  ],
  exercise:'Inversez à la main l’ordre des deux remplacements dans le mini-exemple. Expliquez l’écart entre les contributions obtenues et écrivez deux phrases : ce que le rapport établit, puis ce qu’il faut encore vérifier.',
  answer:'En changeant d’abord le taux, 1 000 × (4 % − 5 %) = −10. En changeant ensuite le trafic, (1 200 − 1 000) × 4 % = +8. Le taux plus faible contribue au recul de commandes, mais on ignore ce qui l’a fait baisser. Examiner le mix et les taux à périmètre comparable avant toute décision.',
  prompt:'Explique la décomposition pour un responsable non technique. Vérifie que la somme des contributions rejoint l’écart. Sépare résultat calculé, hypothèse et preuves manquantes.',
 },
 {
  id:'construction',title:'Construire la data app par petits changements',minutes:65,deliverable:'Prototype reproductible et démontrable',
  goal:'Utiliser Claude Code comme partenaire de construction, sans lui déléguer les définitions ou la validation.',
  blocks:[
   ['1. Figer les preuves avant l’interface','Téléchargez le CSV synthétique et le starter. Placez les deux fichiers ensemble. Lancez le contrôle de données avant de demander une interface. Faites écrire un test de référence sur 10 000 sessions, 500 commandes et 5 % de TT. Le starter charge le CSV et contrôle les lignes ; le calcul des KPI et l’interface sont à construire.'],
   ['2. Faire travailler Claude sur une petite étape','Demandez d’abord un plan limité aux fichiers nécessaires. Implémentez une fonction pure pour les KPI et un test, puis seulement la vue. Relisez le diff : aucun changement de définition, de dépendance, de droits ou de données ne doit entrer sans justification. Pour une erreur, donnez l’entrée minimale et l’écart observé, pas l’ordre de « tout refaire ».'],
   ['3. Concevoir les états utilisateur','La vue sépare filtres, KPI, interprétation et export. Prévoyez des états vide, incomplet et incohérent, puis un écran utilisable au clavier et sur petit écran. Affichez les unités, les sources et les conventions près du chiffre. Le rapport partage les mêmes résultats que la vue, sans second calcul caché.'],
  ],
  exercise:'Sur le starter, implémentez une fonction pure qui agrège sessions, commandes et CA par période, puis calcule le TT et le CA par session. Écrivez un test avant d’ajouter une vue à deux périodes. Montrez le plus petit changement qui passe.',
  answer:'Sur la référence : 10 000 sessions, 500 commandes, 30 000 € ; TT 5 % ; CA/session 3 €. Comparez avec 12 000 sessions, 510 commandes, 30 600 € ; TT 4,25 % ; CA/session 2,55 €. Testez le ratio des sommes et les bornes, puis reliez la vue à cette fonction unique.',
  prompt:'Lis le starter et le CSV local, puis propose un plan de deux petites modifications. Écris un test qui échoue d’abord, implémente la fonction pure et montre sa sortie ; attends avant d’ajouter une interface ou des dépendances.',
 },
 {
  id:'qualite',title:'Tester les chiffres, les erreurs et l’export',minutes:45,deliverable:'Recette et traces vérifiables',
  goal:'Détecter erreurs silencieuses, faux contrôles et régressions avant de diffuser le résultat.',
  blocks:[
   ['Utiliser trois niveaux de tests','Test unitaire pour les ratios et cas limites, test de référence avec un résultat calculé à la main, recette du parcours du point de vue utilisateur. Ne demandez pas au même code de générer les résultats attendus et de les vérifier.'],
   ['Construire une matrice courte mais stricte','Nominal : totaux et contributions retrouvent le CA. Manquant : aucun chiffre inventé. Impossible : commandes positives sans session, doublon période × canal ou dates incohérentes. Affichage : variation relative en % et écart de taux en points de pourcentage. Export : télécharger, rouvrir hors ligne et comparer au diagnostic affiché.'],
   ['Éviter la confiance par le design','Un graphique lisible ne suffit pas. Ouvrez l’export et vérifiez les deux périodes, la provenance, les conventions et l’avertissement de causalité. Gardez une trace : jeu, version, résultat attendu, résultat observé et verdict.'],
  ],
  example:['Exemple de contrôle indépendant (Node.js)',`import assert from 'node:assert/strict';
// totalRef désigne le résultat de votre fonction d’agrégation.
assert.equal(totalRef.sessions, 10_000);
assert.equal(totalRef.commandes, 500);
assert.ok(Math.abs(totalRef.tt - 0.05) < 1e-12);
// Les valeurs attendues viennent du calcul à la main, pas de l’app.`],
  exercise:'Injectez trois défauts dans une copie du jeu : doublon, CA manquant, taux dénominateur nul. Écrivez pour chacun le message visible attendu, l’action bloquée et le test qui le prouve.',
  answer:'Doublon : rejet de l’import avec la clé en cause. CA manquant : aucune variation monétaire ni conclusion publiée pour un agrégat incomplet. Sessions et commandes à zéro : ratio non calculable, jamais 0 % par défaut ; sessions nulles ou zéro avec commandes positives : signaler une incohérence. Le nominal doit toujours passer après chaque mutation corrigée.',
  prompt:'Prépare les tests nominal, incomplet et incohérent sans fabriquer les résultats à partir du programme testé. Après exécution, liste les assertions prouvées et les états encore non testés. Ne change pas les données pour faire passer la recette.',
 },
 {
  id:'experimentation',title:'Transformer l’analyse en test métier',minutes:40,deliverable:'Fiche de décision et plan d’expérience',
  goal:'Passer d’une observation à une action mesurable et réversible, sans confondre association et impact.',
  blocks:[
   ['Définir comparaison et attribution','Préparez un témoin (offre en place) et une variante (remise plus faible). Randomisez les visiteurs éligibles de façon stable si possible. Fixez fenêtre et règles d’éligibilité à l’avance ; contrôlez fuites entre groupes, saisons, rupture, mix produit et données incomplètes.'],
   ['Choisir l’indicateur de décision','Le CA net HT par session éligible évite de ne regarder que les acheteurs, mais il ne représente pas la marge. Suivez la marge et les retours comme garde-fous si les données sont disponibles. Avant de lancer, fixez l’effet minimum utile, la durée de mesure et les critères d’arrêt avec le métier. Sans trafic/variance fiables, ne promettez ni puissance ni taille d’échantillon.'],
   ['Écrire la décision avant d’observer le résultat','Exemple : étendre uniquement si le gain atteint le seuil cible, que l’incertitude est acceptable et que les garde-fous tiennent. Si le test est trop peu informatif, décider d’instruire davantage et non de transformer un résultat non significatif en preuve d’absence d’effet.'],
  ],
  exercise:'Préparez le protocole d’une remise alternative. Précisez l’unité d’assignation, le témoin, un KPI primaire, un garde-fou à maturité, le responsable et deux conditions qui vous feraient arrêter ou ne pas déployer.',
  answer:'Visiteur éligible, affectation stable ; offre habituelle vs variante. Mesurer le revenu net HT par session éligible et surveiller marge et taux de remboursement après une fenêtre commune. Responsable e-commerce. Pas de déploiement si garde-fou franchi ou si l’effet est trop imprécis ; arrêter en cas d’incident de données ou de dépassement d’un seuil critique prédéfini.',
  prompt:'Structure une fiche d’expérience. Distingue hypothèse, unité d’assignation, KPI, garde-fous et règle de décision. Laisse les seuils à valider au lieu d’en inventer.',
 },
 {
  id:'projet-final',title:'Projet final : piloter le mix d’acquisition',minutes:75,deliverable:'Data app, tests et note pour le comité',
  goal:'Transférer la méthode à un autre problème : décider s’il faut déplacer du budget alors que le taux global recule.',
  blocks:[
   ['Cas business','La direction voit le TT global passer de 5 % à 4,25 % et veut couper le paid. Les taux CRM et paid sont pourtant stables. Votre mission : montrer le rôle du mix et préciser ce qu’il manque pour arbitrer le budget. Les quatre lignes du fichier joint sont fictives.'],
   ['Exigences minimales','Construisez une app comparant deux périodes, filtrable par canal. Distinguez volume et taux, calculez le CA/session et séparez l’effet du mix d’un effet intra-canal. Ajoutez sources, cas d’erreur et export réutilisable. Fournissez le code, au moins trois tests et une note de décision de six lignes.'],
   ['Évaluation sur 20','4 pts cadrage et critères métier ; 5 pts contrat et cohérence des chiffres ; 4 pts app utilisable et export vérifié ; 4 pts tests indépendants et cas limites ; 3 pts recommandation et limites. Cible : 15/20 minimum, sans erreur bloquante d’agrégation, de comparabilité ou d’interprétation causale.'],
  ],
  exercise:'Chiffrez la contribution du mix à la baisse du TT, comparez le CA et le CA/session, puis présentez votre recommandation. Donnez une information qui pourrait changer votre décision et une preuve que l’export correspond à l’écran.',
  answer:'Le CRM passe de 40 % à 25 % des sessions (TT 8 %), le paid de 60 % à 75 % (TT 3 %). À taux constants, l’effet mix est (−15 points × 8 %) + (15 points × 3 %) = −0,75 point ; effet intra-canal nul sur ce jeu. Le CA croît de 600 €, tandis que le CA/session passe de 3 € à 2,55 €. Avant d’allouer le budget, obtenir coûts, marge et mesure incrémentale : le TT seul ne dit pas quel canal crée le plus de valeur.',
  prompt:'Relis mon projet comme un comité produit. Note-le avec la grille, cite les preuves, challenge le raisonnement causal et donne une seule amélioration prioritaire, sans modifier le code.',
 },
];
