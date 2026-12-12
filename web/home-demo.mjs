// Home page: try the decision data app first, then follow the course that teaches how to build it.
// Reuses the synthetic "Mix d'acquisition" case and its KPI functions; nothing is recomputed here by hand.
import {labCase,periodMetrics,simulateMix} from './vibe-lab.mjs';

const decimal=new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
const integer=new Intl.NumberFormat('fr-FR');
const pct=rate=>decimal.format(rate*100)+' %';
const eur=value=>decimal.format(value)+' €';
const points=delta=>{
  const rounded=Math.round(delta*10000)/100 || 0;
  return (rounded>0?'+':'')+decimal.format(rounded)+' pt';
};
const channelLabel={crm:'CRM',paid:'Paid'};
const periodLabel={reference:'Référence',observee:'Observée'};

// Splits the conversion gap in two parts that add up exactly:
// performance = reference mix with observed channel rates − reference rate; mix = observed − reference mix with observed rates.
export function conversionBridge() {
  const ref=periodMetrics('reference'), obs=periodMetrics('observee');
  const refShare=Math.round(ref.crmShare*100), obsShare=Math.round(obs.crmShare*100);
  const atRefMix=simulateMix(refShare).rate;
  return {ref,obs,refShare,obsShare,total:obs.rate-ref.rate,performance:atRefMix-ref.rate,mix:obs.rate-atRefMix};
}

export const homeStyles=`
.home-hero{padding:56px 0 34px;max-width:62rem}
.home-hero h1{font-size:clamp(38px,5vw,70px);line-height:1.05;letter-spacing:-3px;font-weight:650;margin:22px 0}
.home-hero h1 em{font-style:normal;color:#778b60}
.home-hero p{max-width:40rem;color:var(--muted);font-size:16px;line-height:1.7}
.home-steps{list-style:none;padding:0;margin:8px 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;counter-reset:step}
.home-steps a{display:block;height:100%;padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:white}
.home-steps a:hover{background:#e8eddf}
.home-steps strong{display:block;font-size:18px;margin-bottom:4px}
.home-steps span{color:var(--muted);font-size:14px;line-height:1.5}
.home-block{margin-top:34px;scroll-margin-top:16px}
.home-block>h2{font-size:clamp(26px,3vw,38px);letter-spacing:-1.2px;margin:10px 0 6px}
.home-block>p{max-width:46rem;color:var(--muted);line-height:1.6}
.home-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.home-bridge{font-variant-numeric:tabular-nums;font-size:15px;line-height:1.6}
.home-fiche label{display:block;font-weight:600;margin:14px 0 6px}
.home-fiche textarea{width:100%;min-height:4.6em;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:white;line-height:1.5}
.home-warning{border-left:4px solid #b7791f;background:#fff8ec;padding:12px 14px;border-radius:8px;max-width:46rem}
@media(max-width:700px){.home-steps,.home-grid{grid-template-columns:1fr}.home-hero{padding-top:34px}.home-hero h1{letter-spacing:-2px}}
`;

function periodTable() {
  const {ref,obs}=conversionBridge();
  const row=(title,m)=>`<tr><th scope="row">${title}</th><td>${integer.format(m.sessions)}</td><td>${integer.format(m.orders)}</td><td>${pct(m.rate)}</td><td>${eur(m.revenuePerSession)}</td></tr>`;
  return `<div class="mix-lab-table" role="region" aria-label="Comparaison des deux périodes" tabindex="0"><table>
    <caption>Comparer les périodes · données fictives</caption>
    <thead><tr><th scope="col">Période</th><th scope="col">Sessions</th><th scope="col">Commandes</th><th scope="col">TT</th><th scope="col">CA / session</th></tr></thead>
    <tbody>${row('Référence',ref)}${row('Observée',obs)}</tbody></table></div>`;
}

function channelTable() {
  const totals={reference:periodMetrics('reference').sessions,observee:periodMetrics('observee').sessions};
  const rows=labCase.map(r=>`<tr><th scope="row">${periodLabel[r.period]} · ${channelLabel[r.channel]}</th><td>${integer.format(r.sessions)}</td><td>${pct(r.sessions/totals[r.period])}</td><td>${pct(r.orders/r.sessions)}</td><td>${eur(r.revenueCents/r.sessions/100)}</td></tr>`).join('');
  return `<div class="mix-lab-table" role="region" aria-label="Détail par canal" tabindex="0"><table>
    <caption>Lire le détail par canal</caption>
    <thead><tr><th scope="col">Période · canal</th><th scope="col">Sessions</th><th scope="col">Part des sessions</th><th scope="col">TT</th><th scope="col">CA / session</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

export function homeView() {
  const b=conversionBridge();
  return `<section class="home-hero" aria-labelledby="home-title">
    <div class="eyebrow"><span class="status-dot"></span> Data app · Mix d’acquisition · données fictives</div>
    <h1 id="home-title">La conversion baisse.<br><em>Mix des canaux ou performance ?</em></h1>
    <p>Essayez d’abord la data app : comparez deux périodes, lisez le détail par canal et simulez un autre mix. Suivez ensuite le parcours qui apprend à la construire avec Claude et à défendre une décision.</p>
    <div class="actions"><a class="button black" href="#essayer">Essayer la data app ↓</a><a class="button plain" href="#formation">Voir le programme →</a></div>
  </section>
  <nav aria-label="Parcours de la data app"><ol class="home-steps">
    <li><a href="#essayer"><strong>1. Explorer</strong><span>Comparer les périodes, lire les canaux, simuler un mix.</span></a></li>
    <li><a href="#formation"><strong>2. Construire</strong><span>Refaire cette app avec Claude, par petites itérations testées.</span></a></li>
    <li><a href="#decider"><strong>3. Décider</strong><span>Rédiger une recommandation avec un chiffre, une hypothèse et une limite.</span></a></li>
  </ol></nav>

  <section class="home-block" id="home-explorer" aria-labelledby="home-explorer-title">
    <div class="eyebrow">Étape 1 · Explorer</div>
    <h2 id="home-explorer-title" tabindex="-1">Le taux baisse de ${pct(b.ref.rate)} à ${pct(b.obs.rate)}</h2>
    <p>Sans compte ni code. Les calculs se font dans votre navigateur sur un jeu fictif de deux canaux.</p>
    <div class="home-grid">${periodTable()}${channelTable()}</div>
    <p class="home-bridge panel lesson" id="home-bridge"><strong>Lecture :</strong> écart de TT ${points(b.total)} = effet performance des canaux ${points(b.performance)} + effet mix ${points(b.mix)}. Au mix de référence (${b.refShare} % CRM), les taux observés de chaque canal redonnent ${pct(b.ref.rate+b.performance)}.</p>
    <div class="mix-lab-sim">
      <h3>Simuler un autre mix</h3>
      <p id="home-mix-assumption">La part CRM varie, le reste vient du paid. Les taux et le CA par session de chaque canal restent ceux de la période observée.</p>
      <label for="home-mix-crm"><strong>Part CRM simulée</strong></label>
      <input id="home-mix-crm" type="range" min="0" max="100" step="1" value="${b.obsShare}" aria-describedby="home-mix-assumption">
      <div class="actions">
        <button type="button" class="button plain" data-home-share="${b.obsShare}">Mix observé : ${b.obsShare} % CRM</button>
        <button type="button" class="button plain" data-home-share="${b.refShare}">Mix de référence : ${b.refShare} % CRM</button>
      </div>
      <p id="home-mix-result" role="status" aria-atomic="true"></p>
    </div>
    <p class="home-warning"><strong>Limite :</strong> une simulation à taux constants n’est pas une preuve d’effet causal du budget. Changer le budget peut changer la qualité du trafic et donc les taux de chaque canal.</p>
  </section>

  <section class="home-block" id="home-construire" aria-labelledby="home-construire-title">
    <div class="eyebrow">Étape 2 · Construire</div>
    <h2 id="home-construire-title">Refaire cette data app avec Claude</h2>
    <p>Le programme reprend ce cas en trois itérations : cadrer et calculer les KPI, monter l’interface et la tester, puis challenger la recommandation. Chaque étape a un feu vert vérifiable.</p>
    <div class="actions"><a class="button black" href="#formation">Voir le programme →</a><a class="button plain" href="./downloads/atelier-mix-acquisition.csv" download>Télécharger le jeu fictif (CSV)</a></div>
  </section>

  <section class="home-block home-fiche" id="decider" aria-labelledby="home-decider-title">
    <div class="eyebrow">Étape 3 · Décider</div>
    <h2 id="home-decider-title" tabindex="-1">Préparer la recommandation</h2>
    <p>Une recommandation défendable tient en trois lignes : le chiffre constaté, l’hypothèse qui l’explique et la limite qui pourrait la faire changer.</p>
    <div class="panel lesson">
      <label for="fiche-chiffre">Chiffre</label>
      <textarea id="fiche-chiffre">TT ${pct(b.ref.rate)} → ${pct(b.obs.rate)} (${points(b.total)}). Effet mix ${points(b.mix)}, effet performance ${points(b.performance)}. CA par session ${eur(b.ref.revenuePerSession)} → ${eur(b.obs.revenuePerSession)}.</textarea>
      <label for="fiche-hypothese">Hypothèse</label>
      <textarea id="fiche-hypothese" placeholder="Ex. : la part du paid a augmenté ; chaque canal convertit comme avant."></textarea>
      <label for="fiche-limite">Limite</label>
      <textarea id="fiche-limite">Simulation à taux constants : elle ne prouve pas l’effet causal d’un changement de budget. Coûts, marge et incrémentalité par canal manquent.</textarea>
      <label for="fiche-reco">Recommandation</label>
      <textarea id="fiche-reco" placeholder="Ex. : ne pas couper le paid sur ce seul constat ; demander coûts et marge par canal, puis mesurer l’incrémentalité."></textarea>
      <div class="actions"><button type="button" class="button black" id="fiche-download">Télécharger ma fiche (.md)</button><a class="button plain" href="./downloads/fiche-recette-mix.md" download>Fiche décision et recette complète</a></div>
    </div>
  </section>`;
}

export function ficheMarkdown(fields) {
  const line=v=>String(v??'').trim()||'(à compléter)';
  return `# Fiche décision · Mix d’acquisition (données fictives)\n\nQuestion : la conversion baisse, est-ce le mix des canaux ou leur performance ?\n\n## Chiffre\n${line(fields.chiffre)}\n\n## Hypothèse\n${line(fields.hypothese)}\n\n## Limite\n${line(fields.limite)}\n\n## Recommandation\n${line(fields.reco)}\n`;
}

// Routes replace the home DOM. Keep only the decision draft in this page's
// memory, not in browser storage, so a new page starts from the defaults.
const decisionFields=['chiffre','hypothese','limite','reco'];
const decisionDraft=new Map();

export function bindHome(main) {
  const input=main.querySelector('#home-mix-crm');
  const result=main.querySelector('#home-mix-result');
  const {obs}=conversionBridge();
  function render() {
    const share=input.valueAsNumber;
    const sim=simulateMix(share);
    input.setAttribute('aria-valuetext',`${share} % CRM`);
    result.textContent=`CRM ${share} % · paid ${100-share} % · TT simulé : ${pct(sim.rate)} (${points(sim.rate-obs.rate)} vs observé) · CA simulé par session : ${eur(sim.revenuePerSession)}.`;
  }
  input.addEventListener('input',render);
  main.querySelectorAll('[data-home-share]').forEach(button=>button.addEventListener('click',()=>{input.valueAsNumber=Number(button.dataset.homeShare);render();}));
  render();
  const fields=decisionFields.map(id=>{
    const field=main.querySelector('#fiche-'+id);
    if(decisionDraft.has(id)) field.value=decisionDraft.get(id);
    field.addEventListener('input',()=>decisionDraft.set(id,field.value));
    return [id,field];
  });
  main.querySelector('#fiche-download').addEventListener('click',()=>{
    const text=ficheMarkdown(Object.fromEntries(fields.map(([id,field])=>[id,field.value])));
    const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='fiche-decision-mix.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
}
