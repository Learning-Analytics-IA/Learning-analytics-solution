import test from 'node:test';
import assert from 'node:assert/strict';
import {renderVibeCourse} from '../web/vibe-course.mjs';
import {buildReport,demoPayload} from '../web/driver-core.mjs';

test('La formation présente sept modules, un accès outil et un exercice corrigé',()=>{
  let selected='test';
  const events={};
  const form={addEventListener:(name,cb)=>{events[name]=cb;},querySelector:()=>selected?{value:selected}:null};
  const feedback={textContent:''};
  const main={innerHTML:'',querySelector:selector=>selector==='#vibe-quiz'?form:feedback};
  renderVibeCourse({main});
  assert.equal((main.innerHTML.match(/<textarea /g)??[]).length,7);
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

import {readFile} from 'node:fs/promises';
import {lessons} from '../web/vibe-lessons.mjs';
import {readFixture} from '../web/downloads/starter-data-app.mjs';

test('La progression contient 340 minutes et un exercice corrigé par jalon',()=>{
 assert.equal(lessons.length,7);
 assert.equal(lessons.reduce((sum,m)=>sum+m.minutes,0),340);
 assert.equal(new Set(lessons.map(m=>m.id)).size,7);
 for(const m of lessons){
  assert.ok(m.blocks.length>=3);
  assert.ok(m.exercise.length>70 && m.answer.length>100 && m.deliverable);
 }
 assert.equal(lessons.at(-1).id,'projet-final');
});

test('Le jeu du projet confirme le mix sans changement des taux par canal',async()=>{
 const csv=await readFile(new URL('../web/downloads/atelier-mix-acquisition.csv',import.meta.url),'utf8');
 const rows=readFixture(csv);
 const sum=(p,k)=>rows.filter(r=>r.period===p).reduce((s,r)=>s+r[k],0);
 for(const channel of ['crm','paid']){
  const [a,b]=rows.filter(r=>r.channel===channel);
  assert.equal(a.orders/a.sessions,b.orders/b.sessions);
 }
 assert.equal(sum('reference','orders')/sum('reference','sessions'),0.05);
 assert.equal(sum('observee','orders')/sum('observee','sessions'),0.0425);
 const ref=sum('reference','revenueCents');
 const obs=sum('observee','revenueCents');
 assert.equal(obs-ref,60_000);
 assert.equal(ref/sum('reference','sessions'),300);
 assert.equal(obs/sum('observee','sessions'),255);
 assert.throws(()=>readFixture(csv.trim()+'\n'+csv.trim().split('\n')[1]),/Doublon/);
 assert.throws(()=>readFixture(csv.replace(',4000,320,',',,320,')),/Ligne invalide/);
 assert.throws(()=>readFixture(csv.replace(',4000,320,',',0,320,')),/incohérents/);
});

test('Chaque module a sa capsule, son affiche et ses sous-titres français',async()=>{
 const main={innerHTML:'',querySelector:()=>({addEventListener(){}})};
 renderVibeCourse({main});
 const players=[...main.innerHTML.matchAll(/<video[^>]+poster="\.\/(videos\/[^"]+)"[^>]*>\s*<source src="\.\/(videos\/[^"]+)" type="video\/mp4">\s*<track kind="captions" src="\.\/(videos\/[^"]+)" srclang="fr"/g)];
 assert.equal(players.length,7);
 assert.equal(new Set(players.map(p=>p[2])).size,7);
 for(const [,poster,mp4,vtt] of players){
  const media=await readFile(new URL('../web/'+mp4,import.meta.url));
  assert.equal(media.toString('ascii',4,8),'ftyp');
  const cover=await readFile(new URL('../web/'+poster,import.meta.url));
  assert.equal(cover.readUInt16BE(0),0xffd8);
  assert.match(await readFile(new URL('../web/'+vtt,import.meta.url),'utf8'),/^WEBVTT/);
 }
 assert.equal((main.innerHTML.match(/preload="none"/g)||[]).length,7);
 assert.doesNotMatch(main.innerHTML,/<video[^>]+autoplay/);
});

test('Les capsules signalent la voix de synthèse et créditent la licence CC BY 4.0',()=>{
  const main={innerHTML:'',querySelector:()=>({addEventListener(){},textContent:''})};
  renderVibeCourse({main});
  assert.equal((main.innerHTML.match(/Voix de synthèse en français/g)??[]).length,7);
  assert.doesNotMatch(main.innerHTML,/Voix off en français/);
  assert.match(main.innerHTML,/fr_FR-siwis-medium/);
  assert.match(main.innerHTML,/creativecommons\.org\/licenses\/by\/4\.0/);
});
