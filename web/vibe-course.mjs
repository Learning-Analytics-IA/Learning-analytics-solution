// Public training module. All data are synthetic; no AI request from the browser.
const prompts=[
 ['01 · Cadrer la décision','Un responsable e-commerce doit décider quel levier investiguer avant de modifier ses remises. Reformule la décision, précise les deux périodes et liste les données manquantes. Ne propose pas encore de code.'],
 ['02 · Contractualiser les KPI','Définis le grain canal × période, les unités et les sources : sessions, commandes, unités, CA brut HT et CA net HT après remises, avant retours. Précise le traitement des valeurs manquantes et des dénominateurs nuls.'],
 ['03 · Construire la data app','À partir du contrat approuvé, propose un petit patch pour une app locale : deux périodes, indicateurs, cascade des contributions et résumé exportable. Réutilise le moteur Driver Tree existant. Sépare les calculs, l’interface et le texte du diagnostic. N’ajoute ni API IA ni dépendance.'],
 ['04 · Vérifier les chiffres','Avant toute modification du moteur, écris les tests : CA de 30 000 à 25 200 €, contributions de −2 900 € (transformation) et −1 900 € (part conservée), somme égale à −4 800 €. Une donnée absente ne doit pas devenir zéro ; les périodes incompatibles bloquent la comparaison.'],
 ['05 · Passer à l’action','Sépare constat, hypothèse et recommandation. Propose un test avec groupe témoin, un indicateur principal, un garde-fou et une règle d’arrêt à faire valider. Dis explicitement ce que les chiffres ne permettent pas de conclure.']
];
export const decisionFeedback={
  remise:'À revoir : la contribution comptable ne prouve pas qu’une remise plus faible améliorerait le CA. La conversion peut aussi changer.',
  causalite:'À revoir : l’écart de transformation est mesuré, mais ni la qualité du trafic ni la cause de la baisse ne sont établies.',
  test:'Bonne piste : ventilez d’abord la transformation par source et appareil, puis testez une remise différente sur des sessions éligibles. Suivez le CA net HT par session et gardez le taux de retour comme garde-fou.'
};
export function renderVibeCourse({main}) {
  main.innerHTML=`
    <section class="page-head" aria-labelledby="vibe-title">
      <div class="eyebrow">FORMATION · DATA APPS DÉCISIONNELLES</div>
      <h1 class="page-title" id="vibe-title">Construire une data app avec Claude</h1>
      <p class="page-intro">Le vibe coding consiste ici à décrire l’app à Claude, faire relire le code proposé et itérer avec des tests. Le point de départ n’est pas le graphique : c’est la décision que l’app doit aider à prendre.</p>
      <div class="notice">Cas retail synthétique. Le parcours et les calculs n’appellent pas Claude : utilisez les prompts dans votre propre session si vous en avez une. N’y collez ni données client, ni identifiants, ni clés.</div>
      <div class="actions"><a class="button black" href="#outil">Ouvrir la data app Driver Tree ↗</a><a class="button plain" href="#cours">Revoir les bases du Driver Tree</a></div>
    </section>
    <section class="section panel lesson" aria-labelledby="vibe-case">
      <h2 id="vibe-case">Cas pratique : faut-il revoir les remises ?</h2>
      <p>Dans l’exemple Driver Tree, le CA passe de <strong>30 000 € à 25 200 €</strong>. La transformation contribue à hauteur de <strong>−2 900 €</strong>, la part conservée après démarque de <strong>−1 900 €</strong>. Ces deux contributions expliquent comptablement les <strong>−4 800 €</strong>, sans en démontrer les causes.</p>
      <p><strong>Livrable :</strong> une app réutilisable avec un contrat de données, un résultat réconcilié, des tests et une fiche de décision qui distingue constat, hypothèse et action.</p>
    </section>
    <section class="section lesson" aria-labelledby="vibe-steps">
      <h2 id="vibe-steps">Cinq étapes et des prompts prêts à adapter</h2>
      <div class="dt-offer-grid">${prompts.map(([title,prompt],i)=>`<article class="panel"><h3>${title}</h3><label for="vibe-prompt-${i}">Prompt à copier dans Claude</label><textarea id="vibe-prompt-${i}" readonly rows="7" style="display:block;width:100%;box-sizing:border-box;font:inherit">${prompt}</textarea></article>`).join('')}</div>
    </section>
    <section class="section panel lesson" aria-labelledby="vibe-choice">
      <h2 id="vibe-choice">À vous de décider</h2>
      <p>Après ce diagnostic, que recommandez-vous au responsable e-commerce ?</p>
      <form id="vibe-quiz">
        <fieldset><legend>Sélectionnez une recommandation</legend>
          <div><label><input type="radio" name="decision" value="remise" required> Réduire immédiatement les remises sur tous les produits.</label></div>
          <div><label><input type="radio" name="decision" value="causalite"> Conclure que la baisse vient de la qualité du trafic.</label></div>
          <div><label><input type="radio" name="decision" value="test"> Investiguer la transformation, puis tester une autre remise sur un périmètre défini.</label></div>
        </fieldset>
        <div class="actions"><button type="submit" class="button black">Vérifier ma décision</button></div>
        <p id="vibe-feedback" role="status" aria-live="polite"></p>
      </form>
    </section>`;
  const form=main.querySelector('#vibe-quiz');
  const feedback=main.querySelector('#vibe-feedback');
  form.addEventListener('change',()=>{feedback.textContent='';});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const value=form.querySelector('input[name="decision"]:checked')?.value;
    feedback.textContent=Object.hasOwn(decisionFeedback,value)?decisionFeedback[value]:'Choisissez une recommandation.';
  });
}
