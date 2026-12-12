import test from 'node:test';
import assert from 'node:assert/strict';
import {conversionBridge,homeView,ficheMarkdown,bindHome} from '../web/home-demo.mjs';

test('le pont de conversion sépare mix et performance sans écart résiduel', () => {
  const b=conversionBridge();
  assert.equal(b.refShare,40);
  assert.equal(b.obsShare,25);
  assert.ok(Math.abs(b.total-(-0.0075))<1e-12);
  assert.ok(Math.abs(b.mix-(-0.0075))<1e-12);
  assert.ok(Math.abs(b.performance)<1e-12);
  assert.ok(Math.abs(b.total-(b.mix+b.performance))<1e-12);
});

test("l'accueil propose d'essayer la data app avant le programme", () => {
  const html=homeView();
  assert.ok(html.indexOf('Essayer la data app')<html.indexOf('Voir le programme'));
  for (const step of ['1. Explorer','2. Construire','3. Décider']) assert.ok(html.includes(step),step);
  assert.match(html,/La conversion baisse/);
  assert.match(html,/pas une preuve d’effet causal du budget/);
  assert.match(html,/5,00 %.*4,25 %/s);
});

test('la fiche décision garde chiffre, hypothèse, limite et recommandation', () => {
  const md=ficheMarkdown({chiffre:'TT −0,75 pt',hypothese:'',limite:'taux constants',reco:'mesurer'});
  for (const h of ['## Chiffre','## Hypothèse','## Limite','## Recommandation']) assert.ok(md.includes(h),h);
  assert.match(md,/## Hypothèse\n\(à compléter\)/);
});

test('les quatre champs de la fiche survivent au remontage, même quand un champ est effacé', () => {
  const makeView=()=>{
    const field=value=>Object.assign(new EventTarget(),{value});
    const nodes={
      '#home-mix-crm':Object.assign(field('25'),{valueAsNumber:25,setAttribute(){}}),
      '#home-mix-result':{},
      '#fiche-download':new EventTarget(),
      '#fiche-chiffre':field('Chiffre proposé'),
      '#fiche-hypothese':field(''),
      '#fiche-limite':field('Limite proposée'),
      '#fiche-reco':field('')
    };
    return {querySelector:id=>nodes[id],querySelectorAll:()=>[]};
  };
  const draft={
    '#fiche-chiffre':'−0,75 pt',
    '#fiche-hypothese':'Part CRM plus faible.',
    '#fiche-limite':'',
    '#fiche-reco':'Comparer la marge des canaux.'
  };
  const first=makeView();
  bindHome(first);
  for(const [id,value] of Object.entries(draft)){
    first.querySelector(id).value=value;
    first.querySelector(id).dispatchEvent(new Event('input'));
  }
  const returned=makeView();
  bindHome(returned);
  for(const [id,value] of Object.entries(draft)) assert.equal(returned.querySelector(id).value,value,id);
});
