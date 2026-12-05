import {mixLabView} from './vibe-lab.mjs';

export const pathSteps=[
 {key:'enquete',title:'Enquêter',minutes:20,subtitle:'Formuler la décision, pas le dashboard',deliverable:'Un brief de quatre lignes'},
 {key:'calcul',title:'Calculer',minutes:40,subtitle:'Expliquer la baisse sans se tromper de dénominateur',deliverable:'Une feuille de contrôle chiffrée'},
 {key:'construction',title:'Construire',minutes:110,subtitle:'Coder avec Claude, par changements vérifiables',deliverable:'Une data app testée et un export hors ligne'},
 {key:'comite',title:'Décider',minutes:40,subtitle:'Défendre une recommandation en comité',deliverable:'Une note de décision en six lignes'}
];
const capsule=({key,title})=>`<figure class="vibe-video path-film">
 <figcaption><strong>La scène en vidéo</strong><span>Voix de synthèse en français. Sous-titres activables.</span></figcaption>
 <video controls playsinline preload="none" width="432" height="768" poster="./videos/atelier-${key}.jpg" aria-label="Scène : ${title}">
  <source src="./videos/atelier-${key}.mp4" type="video/mp4">
  <track kind="captions" src="./videos/atelier-${key}.vtt" srclang="fr" label="Français">
  <a href="./videos/atelier-${key}.mp4">Télécharger la scène</a>
 </video>
 <details class="vibe-answer"><summary>Lire les points clés</summary>
   <p>${transcripts[key]}</p>
 </details>
</figure>`;
const transcripts={
 enquete:'Le taux de conversion passe de 5 % à 4,25 %, mais le CA net augmente de 600 €. Avant de couper le paid, examinez les taux canal par canal. Écrivez la question que l’app doit trancher : est-ce une baisse de performance ou un changement de composition du trafic ?',
 calcul:'La moyenne simple de 8 % et 3 % donne 5,5 %, mais le taux global de référence est de 500 commandes sur 10 000 sessions, soit 5 %. À taux stables, une baisse du poids du CRM fait baisser le taux global. En rejouant le mix de référence, 40 % de CRM, on retrouve 5 %. Ce n’est pas une preuve d’impact du budget.',
 construction:'Ne commencez pas par demander un tableau de bord. Donnez à Claude une preuve indépendante : 500 commandes, 10 000 sessions, 5 %. Faites passer le test avant de brancher l’écran. Le curseur ne doit agir que sur le scénario. Vérifiez les deux extrêmes, 3 % et 8 %, puis injectez un doublon et un canal sans session.',
 comite:'Les taux par canal sont stables, mais leur poids a changé. On ne sait pas quel canal rapporte le plus par euro investi. Avant de couper le paid sur le seul taux global, demandez les coûts, la marge et une mesure des ventes ajoutées. Rendez une note qui dit quelle décision prendre et ce qui pourrait vous faire changer d’avis.'
};
const next=(key,label)=>`<button type="button" class="button plain" data-course-jump="path-${key}">${label}</button>`;
const exercise=(task,answer)=>`<div class="path-practice"><h3>À vous de faire</h3><p>${task}</p>
 <details class="vibe-answer"><summary>Vérifier après avoir essayé</summary><p>${answer}</p></details></div>`;
const prompt=(heading,copy,expect)=>`<details class="vibe-answer path-prompt"><summary>${heading}</summary><p><strong>À donner à Claude :</strong> ${copy}</p><p><strong>Vous vérifiez :</strong> ${expect}</p></details>`;

export function pathNav(){
 return `<section class="section path-map" aria-labelledby="path-map-title">
 <h2 id="path-map-title">Une seule mission, quatre étapes</h2>
 <p><strong>Une enseigne fictive doit décider si elle réduit ses dépenses publicitaires payantes.</strong> Le taux de conversion baisse, mais le chiffre d’affaires augmente. Vous allez construire l’app qui permet de comprendre l’écart, puis défendre une décision.</p>
 <ol>${pathSteps.map((s,i)=>`<li><button type="button" data-course-jump="path-${s.key}"><span class="path-number">0${i+1}</span><span><strong>${s.title} · ${s.minutes} min</strong><small>${s.subtitle}</small></span></button></li>`).join('')}</ol>
 <p class="path-meta">3 h 30 estimées. Sur téléphone : faites l’enquête et la simulation sans compte. Pour construire l’app : prévoyez un ordinateur, Node.js et Claude Code ou un éditeur.</p>
 </section>`;
}
const lessons=[
 ()=>`<p>Le comité voit un passage de <strong>5 % à 4,25 %</strong> de conversion. Il veut couper le paid. Mais le CA net passe de 30 000 € à 30 600 €. Votre rôle : dire quel chiffre éclaire réellement la décision et quelles preuves manquent.</p>
 ${exercise('En quatre lignes, écrivez qui décide, le choix à faire, le chiffre à comparer et deux explications possibles avant de parler de code.','Responsable acquisition, au prochain comité : maintenir ou tester une réallocation. Comparer les taux par période et par canal. Deux hypothèses : la conversion baisse à l’intérieur des canaux, ou le poids du canal qui convertit le mieux recule.')}
 <p><strong>Avant d’avancer :</strong> votre brief doit nommer une décision, pas une liste de graphiques.</p>`,
 ()=>`<p>Les quatre lignes du CSV décrivent deux périodes et deux canaux. Granularité : une ligne par couple période × canal. Les sessions sont le dénominateur ; le CA est stocké en centimes. Le taux de transformation est <strong>commandes ÷ sessions</strong>, pas la moyenne des taux par canal.</p>
 <a class="button plain" href="./downloads/atelier-mix-acquisition.csv" download>Télécharger le CSV fictif</a>
 ${exercise('Avant d’utiliser le simulateur, calculez le taux de conversion des deux périodes et le poids du CRM. Puis prédisez le taux si le CRM reprend son poids initial au taux actuel de chaque canal.','Référence : 500/10 000 = 5 %, CRM 40 %. Observée : 510/12 000 = 4,25 %, CRM 25 %. À 40 % CRM et 60 % paid, 40 % × 8 % + 60 % × 3 % = 5 %. Le changement de mix représente −0,75 point ; les taux par canal sont stables.')}
 ${mixLabView({compact:true})}
 <p><strong>Avant d’avancer :</strong> gardez vos chiffres calculés à la main. Ils serviront de référence pour vérifier le code.</p>`,
 ()=>`<p>Travaillez par trois petits changements. Pour chacun : demandez le plan, relisez ce que Claude veut modifier, exécutez le contrôle, puis seulement passez au suivant. Ne transmettez aucun fichier réel, identifiant ni clé.</p>
 <p>Placez le CSV et le starter dans le même dossier. Le starter contrôle le format, la clé unique et les incohérences ; il ne calcule pas encore vos KPI.</p>
 <a class="button plain" href="./downloads/starter-data-app.mjs" download>Télécharger le starter JavaScript</a>
 <pre class="vibe-code"><code>node starter-data-app.mjs atelier-mix-acquisition.csv</code></pre>
 ${prompt('1 · Calculer avant d’afficher','À partir du starter, propose un test Node qui doit retrouver 500 commandes, 10 000 sessions et 5 % en référence. Fais échouer ce test avant d’ajouter une fonction pure. N’ajoute aucune dépendance.','Ne remplacez pas les valeurs attendues par un appel à la même fonction. Testez 5 % puis 4,25 %, et comparez le CA/session : 3,00 € puis 2,55 €. Lancez les tests avec node --test.')}
 ${prompt('2 · Brancher une vue web','Propose une page avec deux lignes de résultats réels, la part CRM réglable au clavier et un résultat simulé séparé. La page doit utiliser la même fonction de calcul que les tests. Prévois un export HTML autonome avec la provenance et les hypothèses.','À 0, 25, 40 et 100 % CRM, lisez 3 %, 4,25 %, 5 % et 8 %. Les chiffres réels ne bougent pas. Ouvrez l’export hors ligne et comparez-le à l’écran.')}
 ${prompt('3 · Provoquer des erreurs','Écris des tests en ajoutant un doublon puis un canal avec zéro session et zéro commande. Distingue données invalides et taux non calculable. Ne corrige jamais le fichier d’origine pour faire passer un test.','Le doublon est rejeté ; sans session, le taux ne vaut pas 0 % par défaut et la simulation complète doit être signalée comme indisponible.')}
 <p><strong>Avant d’avancer :</strong> gardez une preuve du contrôle nominal, un test d’erreur et un export rouvert. Une capture du graphique ne suffit pas.</p>`,
 ()=>`<p>Votre app explique la baisse du taux global. Elle ne dit pas ce qui se passerait si l’on réallouait le budget. Le CA par session ne tient compte ni du coût d’acquisition ni de la marge, et une vente attribuée à une campagne n’est pas forcément une vente ajoutée par cette campagne.</p>
 ${exercise('Rédigez six lignes : décision, faits, explication, limite, prochaine mesure, garde-fou. Dites ce qui vous ferait changer d’avis.','Ne pas couper le paid sur ce seul indicateur. Le taux baisse de 0,75 point alors que le CA augmente de 600 € ; la composition du trafic explique l’écart. Demander coût et marge par canal, puis mesurer des ventes réellement ajoutées si un témoin crédible est possible. Suivre la marge comme garde-fou et décider après une fenêtre commune fixée avant le test.')}
 <a class="button plain" href="./downloads/fiche-recette-mix.md" download>Télécharger la fiche décision et recette</a>
 <p><strong>Critère de réussite :</strong> un collègue peut refaire vos contrôles et expliquer pourquoi votre recommandation ne repose pas sur une prétendue preuve de causalité.</p>`
];

export function pathView(){
 return `<div class="path-steps">${pathSteps.map((step,i)=>`<section class="section panel lesson path-step" aria-labelledby="path-${step.key}">
 <div class="eyebrow">ÉTAPE 0${i+1} · ${step.minutes} MIN</div>
 <h2 id="path-${step.key}" tabindex="-1">${step.title} : ${step.subtitle}</h2>
 <p class="path-deliverable"><strong>À rendre :</strong> ${step.deliverable}</p>
 ${capsule(step)}
 ${lessons[i]()}
 ${i+1<pathSteps.length?next(pathSteps[i+1].key,'Continuer : '+pathSteps[i+1].title):''}
 </section>`).join('')}</div>`;
}
