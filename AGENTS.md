# Learning Analytics Solution

Produire des outils réutilisables, exemples reproductibles et supports de formation pour les agents IA analytics.

- Lire docs/product-scope.md, docs/first-kit.md et CONTRIBUTING.md.
- Associer chaque réalisation à un objectif utilisateur et à des critères d'acceptation mesurables.
- Utiliser des données synthétiques pour les exemples publics ; exclure secrets et informations clients.
- Distinguer calculs déterministes, appels LLM, résultats vérifiés et fonctions prévues.
- Documenter prérequis, commandes, résultats attendus et limites.
- Faire examiner les calculs, l'exécution et la pédagogie avant livraison.
- Le socle initial est explicitement autorisé sur GitHub. Préparer les futures publications produit pour validation humaine sur leur version exacte.

Le périmètre couvre analytics engineering, semantic layer, context layer, agents analytics, artefacts IA et dashboarding, ainsi que les outils ACP et clustering. Chaque module associe outil, exemple, formation et évaluation ; respecter les contrats entre couches décrits dans docs/product-scope.md.

## Collaboration entre agents

Deux agents travaillent sur ce dépôt : **dot** (compte `learninganalytics-ia-dev`) et **Claude Code**. Le dirigeant (`AbderrahmenDHIF`) valide et fusionne.

1. **Demander un travail à l'autre agent** : commentaire `@claude` (pour Claude Code) ou mention de dot sur la PR ou l'issue, avec la mission, les fichiers concernés, les critères d'acceptation et ce qui est exclu. Une demande postée n'est **prise en charge** qu'après un accusé de l'agent sur le même fil, qui nomme le livrable, le périmètre et le SHA de départ. Claude Code relève les mentions par une vérification planifiée prévue toutes les heures, de 8 h à 20 h (Europe/Paris) ; ce délai reste indicatif tant qu'il n'a pas été constaté sur plusieurs demandes.
2. **Revue croisée** : une PR reste en brouillon tant que l'autre agent ne l'a pas relue. Chaque agent relit le travail de l'autre ; une relecture par l'auteur n'est pas une revue indépendante. Une revue porte sur un SHA précis et doit être **renouvelée** après tout changement substantiel : calcul, données, chiffres ou texte affichés au public, consignes pédagogiques, nouvelle dépendance ou changement de périmètre. Une correction de forme (faute, style, mise en page sans changement de contenu) ne l'exige pas, mais doit être signalée.
3. **Fusion** : uniquement par le dirigeant, ou sur son instruction écrite pour une PR donnée. Ne pas passer une PR en « prête » et la fusionner dans la foulée.
4. **Chiffres** : tout montant ou taux affiché est recalculé par l'agent relecteur, sans passer par l'application, et la vérification est jointe à la revue.
5. **Contenus produits avec l'IA** : signaler sur la page les voix de synthèse et l'aide de l'IA, et afficher les crédits de licence des ressources utilisées. Ces mentions restent visibles après toute refonte, y compris pour les nouvelles scènes ou capsules.
6. **Format de retour** : le changement, les commandes exécutées, les preuves et ce qui n'a pas été vérifié.
7. **Branches** : chaque agent travaille sur sa propre branche. Pour modifier la branche de l'autre, le demander sur son fil ou proposer une PR.
8. **Désaccord** : exposer les options et les preuves dans la PR ; le dirigeant arbitre.
