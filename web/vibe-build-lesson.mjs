export const kpiSolution=`export function kpiByPeriod(rows, period) {
  const selected = rows.filter(row => row.period === period);
  const sum = key => selected.reduce((total,row) => total + row[key],0);
  const sessions = sum('sessions');
  const orders = sum('orders');
  return {
    sessions, orders,
    rate: sessions ? orders / sessions : null,
    revenuePerSessionCents: sessions ? sum('revenueCents') / sessions : null
  };
}`;

export function firstBuildView(){
 const code=kpiSolution.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return `<section class="path-practice path-first-build" aria-labelledby="path-first-kpi">
 <h3 id="path-first-kpi">Les 20 premières minutes : du test en échec au premier KPI</h3>
 <p>Téléchargez le dossier complet, décompressez-le et ouvrez un terminal dans <code>atelier-mix</code>. Node.js 24 recommandé. Rien à installer ; utilisez Claude Code ou votre éditeur.</p>
 <a class="button plain" href="./downloads/atelier-mix-kit.zip" download>Télécharger le kit de départ (ZIP)</a>
 <ol>
  <li><strong>0–3 min · Démarrez.</strong> Vérifiez votre version de Node et lancez le starter.
    <pre class="vibe-code"><code>node -v
node starter-data-app.mjs atelier-mix-acquisition.csv</code></pre>
    <p>Attendu : <code>4 lignes validées</code>. Si le fichier est introuvable, revenez dans le dossier décompressé.</p>
  </li>
  <li><strong>3–8 min · Observez le premier échec.</strong> Ouvrez <code>kpi.test.mjs</code>, puis lancez-le sans modifier les fichiers.
    <pre class="vibe-code"><code>node --test kpi.test.mjs</code></pre>
    <p>Attendu : <code>tests 2</code> et <code>fail 2</code>. Ce sont des assertions qui échouent, car <code>kpi.mjs</code> renvoie un objet vide. <strong>« 0 test » n’est pas une réussite.</strong> Une erreur d’import non plus : vérifiez le dossier et les noms.</p>
  </li>
  <li><strong>8–15 min · Faites passer les tests.</strong> Donnez à Claude ce prompt, ou écrivez la fonction vous-même :
    <blockquote>Implémente seulement <code>kpiByPeriod(rows, period)</code> dans <code>kpi.mjs</code>. Filtre la période, additionne les sessions, les commandes et le CA en centimes. Retourne <code>sessions</code>, <code>orders</code>, <code>rate</code> et <code>revenuePerSessionCents</code>. Si le total des sessions vaut zéro, les deux ratios valent <code>null</code>. Ne modifie ni le CSV ni les tests.</blockquote>
    <p>Relancez <code>node --test kpi.test.mjs</code>. Attendu : <code>tests 2</code> et <code>pass 2</code>. Vérifiez que les tests n’ont pas été modifiés. Si l’un échoue, lisez la valeur attendue avant de changer le calcul.</p>
    <details class="vibe-answer"><summary>Comparer la fonction après avoir essayé</summary><pre class="vibe-code"><code>${code}</code></pre></details>
  </li>
  <li><strong>15–20 min · Lisez votre premier KPI.</strong>
    <pre class="vibe-code"><code>node kpi-cli.mjs</code></pre>
    <p>Attendu : Référence <strong>5,00 % et 3,00 €/session</strong> ; Observée <strong>4,25 % et 2,55 €/session</strong>. Comparez avec votre feuille de l’étape 2 avant de créer l’interface.</p>
  </li>
 </ol>
 <p><strong>Après le premier calcul :</strong> faites une copie du CSV, nommez-la <code>copie.csv</code> et remplacez la ligne du Paid observé par <code>observee,paid,0,0,0</code>. Lancez <code>node kpi-cli.mjs copie.csv</code>. Le Paid n’a pas de taux calculable ; le 8,00 % sur le CRM seul ne se compare pas au 5,00 % tous canaux. Le fichier et les tests de référence restent intacts.</p></section>`;
}
