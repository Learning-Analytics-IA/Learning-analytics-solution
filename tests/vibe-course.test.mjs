import test from 'node:test';
import assert from 'node:assert/strict';
import {renderVibeCourse} from '../web/vibe-course.mjs';
import {buildReport,demoPayload} from '../web/driver-core.mjs';

test('La formation présente cinq prompts, un accès outil et un exercice corrigé',()=>{
  let selected='test';
  const events={};
  const form={addEventListener:(name,cb)=>{events[name]=cb;},querySelector:()=>selected?{value:selected}:null};
  const feedback={textContent:''};
  const main={innerHTML:'',querySelector:selector=>selector==='#vibe-quiz'?form:feedback};
  renderVibeCourse({main});
  assert.equal((main.innerHTML.match(/<textarea /g)??[]).length,5);
  assert.match(main.innerHTML, /href="#outil"/);
  assert.match(main.innerHTML, /30 000 € à 25 200 €/);
  assert.match(main.innerHTML, /−4 800 €/);
  let prevented=false;
  events.submit({preventDefault:()=>{prevented=true;}});
  assert.ok(prevented);
  assert.match(feedback.textContent,/Bonne piste/);
  selected='causalite';
  events.change();
  assert.equal(feedback.textContent,'');
  events.submit({preventDefault(){}});
  assert.match(feedback.textContent,/cause de la baisse ne sont établies/);
  const report=JSON.stringify(buildReport(demoPayload()));
  for(const n of [-4800,-2900,-1900]) assert.ok(report.includes(String(n)));
});
