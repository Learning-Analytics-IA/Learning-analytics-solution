// Public training module. All data are synthetic; no AI request from the browser.
import {lessons} from './vibe-lessons.mjs';
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const videoStems=["01_cadrer-la-decision", "02_contrat-kpi", "03_decomposer-le-ca", "04_construire-avec-claude", "05_tester-les-chiffres", "06_concevoir-le-test", "07_projet-mix-acquisition"];
function moduleView(lesson,index){
 const n=String(index+1).padStart(2,'0');
 return `<details class="panel vibe-module" id="vibe-${lesson.id}" ${index===0?'open':''}>
  <summary><strong>${n}. ${esc(lesson.title)}</strong> <span>· ${lesson.minutes} min</span></summary>
  <div class="vibe-module-body">
   <p><strong>Objectif.</strong> ${esc(lesson.goal)}</p>
   <p class="notice"><strong>Livrable :</strong> ${esc(lesson.deliverable)}</p>
   <figure class="vibe-video">
    <figcaption><strong>Capsule animée · 49 s</strong><span>Voix de synthèse en français et sous-titres activables. Capsule réalisée avec l’aide de l’IA.</span></figcaption>
    <video controls playsinline preload="none" width="360" height="640" poster="./videos/${videoStems[index]}.jpg" aria-label="Capsule : ${esc(lesson.title)}">
     <source src="./videos/${videoStems[index]}.mp4" type="video/mp4">
     <track kind="captions" src="./videos/${videoStems[index]}.vtt" srclang="fr" label="Français">
     <a href="./videos/${videoStems[index]}.mp4">Télécharger la capsule vidéo</a>
    </video>
   </figure>
   ${lesson.blocks.map(([heading,body])=>`<section><h3>${esc(heading)}</h3><p>${esc(body)}</p></section>`).join('')}
   ${lesson.example?`<section><h3>${esc(lesson.example[0])}</h3><pre class="vibe-code"><code>${esc(lesson.example[1])}</code></pre></section>`:''}
   <section aria-label="Mise en pratique"><h3>À vous de faire</h3><p>${esc(lesson.exercise)}</p>
    <details class="vibe-answer"><summary>Comparer avec le corrigé</summary><p>${esc(lesson.answer)}</p></details>
   </section>
   <label for="vibe-prompt-${index}"><strong>Prompt à adapter dans Claude</strong></label>
   <textarea id="vibe-prompt-${index}" readonly rows="4">${esc(lesson.prompt)}</textarea>
  </div>
 </details>`;
}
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
      <p class="page-intro">7 modules · 5 h 40 de pratique estimée · niveau intermédiaire. Le vibe coding consiste ici à décrire l’app à Claude, faire relire le code proposé et itérer avec des tests. Le point de départ n’est pas le graphique : c’est la décision que l’app doit aider à prendre.</p>
      <div class="notice">Cas retail synthétique. Le parcours et les calculs n’appellent pas Claude : utilisez les prompts dans votre propre session si vous en avez une. N’y collez ni données client, ni identifiants, ni clés.</div>
      <div class="actions"><a class="button black" href="#outil">Ouvrir la data app Driver Tree ↗</a><a class="button plain" href="#cours">Revoir les bases du Driver Tree</a></div>
    </section>
    <section class="section panel lesson" aria-labelledby="vibe-case">
      <h2 id="vibe-case">Cas pratique : faut-il revoir les remises ?</h2>
      <p>Dans l’exemple Driver Tree, le CA passe de <strong>30 000 € à 25 200 €</strong>. La transformation contribue à hauteur de <strong>−2 900 €</strong>, la part conservée après démarque de <strong>−1 900 €</strong>. Ces deux contributions expliquent comptablement les <strong>−4 800 €</strong>, sans en démontrer les causes.</p>
      <p><strong>Livrable :</strong> une app réutilisable avec un contrat de données, un résultat réconcilié, des tests et une fiche de décision qui distingue constat, hypothèse et action.</p>
    </section>
    <section class="section panel lesson" aria-labelledby="vibe-start">
      <h2 id="vibe-start">Avant de commencer</h2>
      <p>Pour les analystes et responsables métier qui connaissent les ratios de base. La lecture et les exercices d’analyse sont accessibles sans compte. Pour l’atelier de construction : ordinateur, Node.js, éditeur et une session Claude Code si disponible. Vous pouvez aussi coder manuellement.</p>
      <p>Téléchargez les deux fichiers dans le même dossier. Le starter contrôle les données, puis vous construisez les KPI et l’interface.</p>
      <div class="actions">
        <a class="button plain" href="./downloads/atelier-mix-acquisition.csv" download>Télécharger les données fictives (CSV)</a>
        <a class="button plain" href="./downloads/starter-data-app.mjs" download>Télécharger le starter (JavaScript)</a>
      </div>
      <p class="vibe-command"><code>node starter-data-app.mjs atelier-mix-acquisition.csv</code></p>
    </section>
    <section class="section lesson vibe-lessons" aria-labelledby="vibe-steps">
      <h2 id="vibe-steps">Le parcours complet</h2>
      <p>Chaque module comprend la méthode, un exercice à tenter avant d’ouvrir le corrigé et un prompt à adapter. Conservez les livrables : ils composent le projet final.</p>
      <div class="vibe-modules">${lessons.map(moduleView).join('')}</div>
      <p class="vibe-credits">Les voix off des capsules sont des voix de synthèse générées avec <a href="https://github.com/rhasspy/piper">Piper</a>, à partir du modèle <a href="https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium">fr_FR-siwis-medium</a> entraîné sur le <a href="https://datashare.is.ed.ac.uk/handle/10283/2353">corpus SIWIS</a>, sous licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>. Animations et textes réalisés avec l’aide de l’IA, sur des données fictives.</p>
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
