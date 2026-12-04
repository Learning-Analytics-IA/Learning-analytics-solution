import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

// Contrat volontairement étroit : CSV de l'atelier seulement, pas de guillemets,
// CA en centimes et clé unique (période, canal). Aucun fichier réel ni appel réseau.
const HEADER='periode,canal,sessions,commandes,ca_net_centimes';
export function readFixture(csv){
 const [header,...lines]=csv.trim().split(/\r?\n/);
 if(header!==HEADER) throw Error('En-tête inattendu');
 const keys=new Set();
 const rows=lines.map((line,i)=>{
  const cells=line.split(',');
  const [period,channel,...raw]=cells;
  if(cells.length!==5 || !['reference','observee'].includes(period) ||
    !['crm','paid'].includes(channel) || !raw.every(n=>/^\d+$/.test(n)))
   throw Error('Ligne invalide : '+(i+2));
  const [sessions,orders,revenueCents]=raw.map(Number);
  if(![sessions,orders,revenueCents].every(Number.isSafeInteger) ||
    (sessions===0 && orders>0) || (orders===0 && revenueCents>0))
   throw Error('Comptages ou CA incohérents à la ligne '+(i+2));
  const key=period+':'+channel;
  if(keys.has(key)) throw Error('Doublon : '+key);
  keys.add(key);
  return {period,channel,sessions,orders,revenueCents};
 });
 if(keys.size!==4) throw Error('Une période ou un canal manque');
 return rows;
}

// À ajouter avec Claude : fonctions pures d'agrégation et de rapprochement,
// cas d'erreur, petite interface à filtres puis export. Ne pas modifier le jeu de référence.
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const input=process.argv[2]||'atelier-mix-acquisition.csv';
 const rows=readFixture(await readFile(input,'utf8'));
 console.log(rows.length+' lignes validées. Prochaine étape : agréger puis calculer les KPI.');
}
