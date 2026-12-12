// Fixed synthetic training case; the course tests keep this fixture aligned with the downloadable CSV.
export const labCase = [
  {period:'reference',channel:'crm',sessions:4000,orders:320,revenueCents:1920000},
  {period:'reference',channel:'paid',sessions:6000,orders:180,revenueCents:1080000},
  {period:'observee',channel:'crm',sessions:3000,orders:240,revenueCents:1440000},
  {period:'observee',channel:'paid',sessions:9000,orders:270,revenueCents:1620000}
];

export function periodMetrics(period) {
  const rows=labCase.filter(row=>row.period===period);
  if (!rows.length) throw new RangeError('Période inconnue.');
  const sum=key=>rows.reduce((total,row)=>total+row[key],0);
  const sessions=sum('sessions'), orders=sum('orders'), revenueCents=sum('revenueCents');
  return {sessions,orders,revenueCents,rate:orders/sessions,revenuePerSession:revenueCents/sessions/100,
    crmShare:rows.find(row=>row.channel==='crm').sessions/sessions};
}

export function simulateMix(crmPercent) {
  if (!Number.isInteger(crmPercent) || crmPercent<0 || crmPercent>100) {
    throw new RangeError('La part CRM doit être un entier de 0 à 100.');
  }
  const channels=labCase.filter(row=>row.period==='observee');
  const crmWeight=crmPercent/100;
  const weight=row=>row.channel==='crm'?crmWeight:1-crmWeight;
  return {
    rate:channels.reduce((sum,row)=>sum+weight(row)*row.orders/row.sessions,0),
    revenuePerSession:channels.reduce((sum,row)=>sum+weight(row)*row.revenueCents/row.sessions/100,0)
  };
}

const decimal=new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
const integer=new Intl.NumberFormat('fr-FR');
const pct=rate=>decimal.format(rate*100)+' %';
const eur=value=>decimal.format(value)+' €';
const points=delta=>{
  const rounded=Math.round(delta*10000)/100 || 0;
  return (rounded>0?'+':'')+decimal.format(rounded)+' pt';
};
const ref=periodMetrics('reference'), obs=periodMetrics('observee');
const refShare=ref.crmShare*100, obsShare=obs.crmShare*100;

export function mixLabView({compact=false}={}) {
  const row=(title,m)=>`<tr><th scope="row">${title}</th><td>${integer.format(m.sessions)}</td><td>${integer.format(m.orders)}</td><td>${pct(m.rate)}</td><td>${eur(m.revenueCents/100)}</td><td>${eur(m.revenuePerSession)}</td></tr>`;
  return `<section class="section panel lesson vibe-lab" id="vibe-lab" aria-labelledby="vibe-lab-title">
    <div class="eyebrow">${compact?'CONTRÔLE GUIDÉ':'ATELIER GUIDÉ · PROJET FINAL'}</div>
    <h2 id="vibe-lab-title" tabindex="-1">${compact?'Vérifier votre calcul avec le simulateur':'Le taux baisse. Faut-il couper le budget paid ?'}</h2>
    ${compact?'':'<p>Environ 30 minutes, comprises dans le projet final. Utilisez le simulateur sans compte ni code, puis reconstruisez-le dans votre propre data app avec les trois itérations ci-dessous.</p>'}
    <div class="mix-lab-table" role="region" aria-label="Résultats observés par période" tabindex="0">
      <table><caption>Données fictives du projet final</caption>
        <thead><tr><th scope="col">Période</th><th scope="col">Sessions</th><th scope="col">Commandes</th><th scope="col">TT</th><th scope="col">CA net</th><th scope="col">CA / session</th></tr></thead>
        <tbody>${row('Référence',ref)}${row('Observée',obs)}</tbody>
      </table>
    </div>
    <div class="mix-lab-sim">
      <h3>1. Isolez l’effet du mix</h3>
      <p id="mix-assumption">Changez la part des sessions CRM ; le reste vient du paid. Le simulateur conserve les taux et le CA par session observés dans chaque canal. Il ne prédit pas l’effet d’un changement de budget.</p>
      <label for="mix-crm"><strong>Part CRM simulée</strong></label>
      <input id="mix-crm" type="range" min="0" max="100" step="1" value="${obsShare}" aria-describedby="mix-assumption">
      <div class="actions">
        <button type="button" class="button plain" id="mix-observed">Mix observé : ${obsShare} % CRM</button>
        <button type="button" class="button plain" id="mix-reference">Rejouer le mix de référence : ${refShare} % CRM</button>
      </div>
      <p id="mix-result" role="status" aria-atomic="true"></p>
      <details class="vibe-answer"><summary>Comparer avec le calcul et ses limites</summary>
        <p>Le CRM convertit à 8 % et le paid à 3 % sur les deux périodes. À 25 % de CRM, le TT global vaut 25 % × 8 % + 75 % × 3 % = 4,25 %. À 40 % de CRM, il remonte à 5 %. Les −0,75 point sont donc compatibles avec le seul changement de mix sur ce jeu ; ce n’est pas une preuve d’impact du canal.</p>
        <p>Le CA total augmente de 600 € mais le CA par session recule de 3,00 € à 2,55 €. Sans coûts, marge ni mesure de l’incrémentalité, on n’a pas de base pour couper le paid. Une composition de trafic ne se règle pas directement comme un budget.</p>
      </details>
    </div>
    ${compact?'':`<h3>2. Faites construire l’app par petites itérations</h3>
    <details class="vibe-answer"><summary>Itération 1 · Cadrer et calculer</summary>
      <p><strong>Prompt :</strong> « Lis le CSV et le starter. L’utilisateur est le responsable acquisition. Il doit séparer effet mix et performance des canaux avant d’arbitrer. Propose les définitions de TT et CA/session puis écris une fonction pure qui calcule chaque KPI à partir des totaux. N’ajoute pas d’interface ni de dépendance. »</p>
      <p><strong>Feu vert :</strong> retrouvez indépendamment 5 % et 4,25 % ; refusez une clé période × canal en double. Si les sessions d’un canal sont nulles ou égales à zéro, signalez que son taux n’est pas calculable et n’affichez pas de simulation complète.</p>
    </details>
    <details class="vibe-answer"><summary>Itération 2 · Monter l’interface et la tester</summary>
      <p><strong>Prompt :</strong> « Branche la vue sur la fonction validée. Affiche d’abord le réel, puis un simulateur dont la part CRM varie de 0 à 100 %. Rends les valeurs utilisables au clavier. N’écris pas les chiffres attendus en dur dans l’interface. »</p>
      <p><strong>Feu vert :</strong> 0 % CRM donne 3 %, 25 % donne 4,25 %, 40 % donne 5 %, 100 % donne 8 %. Sur mobile, le résultat et l’avertissement restent lisibles. Vérifiez aussi l’export en l’ouvrant hors ligne.</p>
    </details>
    <details class="vibe-answer"><summary>Itération 3 · Challenger la recommandation</summary>
      <p><strong>Prompt :</strong> « Joue le rôle d’un directeur acquisition sceptique. À partir de ma recette et de ma note, distingue les faits calculés, les hypothèses et les données manquantes. Propose une mesure qui pourrait me faire changer de décision. Ne modifie pas le code. »</p>
      <p><strong>Feu vert :</strong> la note ne confond pas CA et marge ni composition et causalité. Elle demande les coûts et la marge par canal, puis propose une mesure incrémentale, par exemple un test géographique si les volumes le permettent.</p>
    </details>
    <h3>3. Rendez une décision argumentée</h3>
    <p>Utilisez la fiche pour consigner votre recommandation et les preuves de recette. Ne vous notez pas sur la qualité du texte généré : notez ce que vous avez effectivement vérifié.</p>
    <a class="button plain" href="./downloads/fiche-recette-mix.md" download>Télécharger la fiche décision et recette</a>`}
  </section>`;
}

export function bindMixLab(main) {
  const input=main.querySelector('#mix-crm');
  const result=main.querySelector('#mix-result');
  function render() {
    const share=input.valueAsNumber;
    const sim=simulateMix(share);
    input.setAttribute('aria-valuetext',`${share} % CRM`);
    result.textContent=`CRM ${share} % · paid ${100-share} % · TT simulé : ${pct(sim.rate)} (${points(sim.rate-obs.rate)} vs observé) · CA simulé par session : ${eur(sim.revenuePerSession)}.`;
  }
  function preset(selector,share) {
    main.querySelector(selector).addEventListener('click',()=>{
      input.valueAsNumber=share;
      render();
    });
  }
  input.addEventListener('input',render);
  preset('#mix-observed',obsShare);
  preset('#mix-reference',refShare);
  render();
}
