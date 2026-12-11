import test from 'node:test';
import assert from 'node:assert/strict';
import {conversionBridge,homeView,ficheMarkdown} from '../web/home-demo.mjs';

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
