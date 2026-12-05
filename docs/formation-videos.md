# Les capsules de formation

Sept capsules verticales de 49 secondes, chacune placée au début d’un module. Les textes à l’écran et les questions reprennent les jeux de données fictifs de la formation. Voix de synthèse française et sous-titres activables. La page signale les voix de synthèse et l’aide de l’IA sous chaque capsule, et affiche le crédit de licence sous la liste des modules. Les vidéos sont stockées localement dans `web/videos/` et copiées dans la compilation statique, sans service vidéo ni appel de modèle à l’exécution.

**Voix de synthèse** : Piper, modèle `fr_FR-siwis-medium` distribué par le [projet Piper Voices](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium), entraîné sur le [corpus SIWIS](https://datashare.is.ed.ac.uk/handle/10283/2353) (CC BY 4.0). Le dépôt ne contient pas le modèle ni le corpus.

Recette : depuis l’onglet Formation, ouvrir un module, lancer la lecture, puis activer les sous-titres Français. Les lecteurs ne lancent ni lecture ni préchargement vidéo automatiquement.
