import test from 'node:test';
import assert from 'node:assert/strict';
import {pathSteps} from '../web/vibe-path.mjs';
import {labCase,periodMetrics,simulateMix} from '../web/vibe-lab.mjs';
import {renderVibeCourse} from '../web/vibe-course.mjs';
import {buildReport,demoPayload} from '../web/driver-core.mjs';

test('La formation présente sept modules, un accès outil et un exercice corrigé',()=>{
  let selected='test';
  const events={};
  const form={addEventListener:(name,cb)=>{events[name]=cb;},querySelector:()=>selected?{value:selected}:null};
  const feedback={textContent:''};
  const labNode={valueAsNumber:25,addEventListener(){},setAttribute(){}};
  const main={innerHTML:'',querySelector:selector=>selector==='#vibe-quiz'?form:selector==='#vibe-feedback'?feedback:labNode};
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

test('Les quatre scènes et les sept capsules de référence ont des médias locaux accessibles',async()=>{
 const main={innerHTML:'',querySelector:()=>({valueAsNumber:25,addEventListener(){},setAttribute(){}})};
 renderVibeCourse({main});
 const players=[...main.innerHTML.matchAll(/<video[^>]+poster="\.\/(videos\/[^"]+)"[^>]*>\s*<source src="\.\/(videos\/[^"]+)" type="video\/mp4">\s*<track kind="captions" src="\.\/(videos\/[^"]+)" srclang="fr"/g)];
 assert.equal(players.length,11);
 assert.equal(new Set(players.map(p=>p[2])).size,11);
 for(const [,poster,mp4,vtt] of players){
  const media=await readFile(new URL('../web/'+mp4,import.meta.url));
  assert.equal(media.toString('ascii',4,8),'ftyp');
  const cover=await readFile(new URL('../web/'+poster,import.meta.url));
  assert.equal(cover.readUInt16BE(0),0xffd8);
  assert.match(await readFile(new URL('../web/'+vtt,import.meta.url),'utf8'),/^WEBVTT/);
 }
 assert.equal((main.innerHTML.match(/preload="none"/g)||[]).length,11);
 assert.doesNotMatch(main.innerHTML,/<video[^>]+autoplay/);
});

test('Le simulateur utilise le même jeu que le projet et retrouve les agrégats',async()=>{
 const csv=await readFile(new URL('../web/downloads/atelier-mix-acquisition.csv',import.meta.url),'utf8');
 assert.deepEqual(labCase,readFixture(csv));
 assert.deepEqual(periodMetrics('reference'),{sessions:10000,orders:500,revenueCents:3000000,rate:.05,revenuePerSession:3,crmShare:.4});
 assert.deepEqual(periodMetrics('observee'),{sessions:12000,orders:510,revenueCents:3060000,rate:.0425,revenuePerSession:2.55,crmShare:.25});
 assert.throws(()=>periodMetrics('inconnue'),RangeError);
 for(const [share,rate,revenue] of [[0,.03,1.8],[25,.0425,2.55],[40,.05,3],[100,.08,4.8]]){
  const sim=simulateMix(share);
  assert.ok(Math.abs(sim.rate-rate)<1e-12);
  assert.ok(Math.abs(sim.revenuePerSession-revenue)<1e-12);
 }
 for(const invalid of [-1,101,NaN,12.5,'40']) assert.throws(()=>simulateMix(invalid),RangeError);
});

test('Les commandes du simulateur mettent à jour le résultat sans changer le réel',()=>{
 const nodes=new Map();
 const main={innerHTML:'',querySelector(key){
  if(!nodes.has(key)) nodes.set(key,{valueAsNumber:25,textContent:'',events:{},attrs:{},
    addEventListener(event,cb){this.events[event]=cb;},
    setAttribute(name,value){this.attrs[name]=value;},focus(){this.focused=true;}});
  return nodes.get(key);
 }};
 renderVibeCourse({main});
 assert.match(main.innerHTML,/12[\s\u202f]000/);
 const initialView=main.innerHTML;
 assert.match(nodes.get('#mix-result').textContent,/4,25 % \(0,00 pt vs observé\)/);
 nodes.get('#mix-reference').events.click();
 assert.match(nodes.get('#mix-result').textContent,/5,00 %.*\+0,75 pt/);
 assert.equal(nodes.get('#mix-crm').attrs['aria-valuetext'],'40 % CRM');
 nodes.get('#mix-crm').valueAsNumber=100;
 nodes.get('#mix-crm').events.input();
 assert.match(nodes.get('#mix-result').textContent,/8,00 %/);
 nodes.get('#mix-observed').events.click();
 assert.match(nodes.get('#mix-result').textContent,/4,25 % \(0,00 pt vs observé\)/);
 assert.equal(main.innerHTML,initialView);
 nodes.get('#vibe-jump-lab').events.click();
 assert.equal(nodes.get('#vibe-lab-title').focused,true);
});

test('Le parcours place un seul cas au premier plan et mène au livrable',()=>{
 const main={innerHTML:'',querySelector:()=>({valueAsNumber:25,addEventListener(){},setAttribute(){}})};
 renderVibeCourse({main});
 assert.deepEqual(pathSteps.map(s=>s.key),['enquete','calcul','construction','comite']);
 assert.equal(pathSteps.reduce((total,s)=>total+s.minutes,0),210);
 const view=main.innerHTML;
 for(const {key} of pathSteps){
  assert.match(view,new RegExp('id="path-'+key+'"'));
  assert.ok(view.indexOf('id="path-'+key+'"')<view.indexOf('path-library'));
  assert.ok(view.includes('videos/atelier-'+key+'.mp4'));
 }
 assert.equal((view.match(/id="mix-crm"/g)??[]).length,1);
 assert.ok(view.indexOf('id="path-calcul"')<view.indexOf('id="mix-crm"'));
 assert.ok(view.indexOf('id="mix-crm"')<view.indexOf('id="path-construction"'));
 assert.match(view,/fiche-recette-mix\.md/);
});

test('Le kit est accessible et le parcours montre le rouge puis le premier KPI',async()=>{
 const main={innerHTML:'',querySelector:()=>({valueAsNumber:25,addEventListener(){},setAttribute(){}})};
 renderVibeCourse({main});
 const page=main.innerHTML;
 assert.match(page,/atelier-mix-kit\.zip/);
 assert.match(page,/node --test kpi\.test\.mjs[\s\S]*fail 2[\s\S]*pass 2[\s\S]*node kpi-cli\.mjs/);
 assert.match(page,/observee,paid,0,0,0/);
 const zip=await readFile(new URL('../web/downloads/atelier-mix-kit.zip',import.meta.url));
 assert.equal(zip.readUInt32LE(0),0x04034b50);
 for(const f of ['kpi.mjs','kpi.test.mjs','kpi-cli.mjs','starter-data-app.mjs','atelier-mix-acquisition.csv','README.txt']) assert.ok(zip.includes('atelier-mix/'+f));
});

test('Les quatre scènes et les sept capsules signalent la voix de synthèse et les crédits',()=>{
 const main={innerHTML:'',querySelector:()=>({valueAsNumber:25,addEventListener(){},setAttribute(){}})};
 renderVibeCourse({main});
 assert.equal((main.innerHTML.match(/Voix de synthèse en français/g)??[]).length,11);
 assert.doesNotMatch(main.innerHTML,/Voix off en français/);
 assert.match(main.innerHTML,/fr_FR-siwis-medium/);
 assert.match(main.innerHTML,/creativecommons\.org\/licenses\/by\/4\.0/);
 assert.ok(main.innerHTML.indexOf('class="vibe-credits"')<main.innerHTML.indexOf('class="section panel lesson path-library"'));
});
