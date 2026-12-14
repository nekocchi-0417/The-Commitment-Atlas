import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {validateInstitutionalData} from './validate-institutions.mjs';
const H=JSON.parse(fs.readFileSync(new URL('../data/atlas.json',import.meta.url)));
const D=JSON.parse(fs.readFileSync(new URL('../data/institutional-research.json',import.meta.url)));
D.crosswalk=JSON.parse(fs.readFileSync(new URL('../data/historical-institution-links.json',import.meta.url))).links;
validateInstitutionalData(D,H);
const nodes=new Map(),events=new Map(),saved=new Map();let blob;
function el(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',dataset:{},style:{},attrs:{},open:false,isConnected:true,classList:{add(){},remove(){}},setAttribute(k,v){this.attrs[k]=v},addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){},click(){},remove(){}});return nodes.get(id);}
const context={window:{ATLAS_DATA:H,INSTITUTION_DATA:D,addEventListener(){},scrollTo(){}},document:{querySelector:el,documentElement:el('html'),body:{style:{},appendChild(){}},createElement:()=>el('download'),addEventListener(t,fn){if(!events.has(t))events.set(t,[]);events.get(t).push(fn)}},location:{hash:'',href:'https://test.invalid/'},history:{replaceState(a,b,h){context.location.hash=h}},navigator:{clipboard:{writeText:async()=>{}}},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},URLSearchParams,URL:{createObjectURL:b=>{blob=b;return 'blob:test'},revokeObjectURL(){}},Blob,setTimeout:()=>0,clearTimeout(){},console};
vm.createContext(context);vm.runInContext(fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8'),context);
const T=context.window.ATLAS;
const historicalSource=JSON.parse(fs.readFileSync(new URL('../data/historical-source-2026-12-10.json',import.meta.url),'utf8'));
assert.equal(historicalSource.rows.length,43);assert.equal(Object.keys(historicalSource.columns).length,28);
assert.deepEqual(H.meta.sourceColumns,historicalSource.columns);
for(const sourceRow of historicalSource.rows){
 const imported=H.records.find(r=>r.uid===sourceRow.uid),displayed=T.rules.find(r=>r.id===sourceRow.uid);
 assert.equal(imported.id,sourceRow.id);assert.equal(imported.sourceRow,sourceRow.row);
 for(const [key,value] of Object.entries(sourceRow.values)){assert.equal(imported[key],value);assert.equal(imported.raw[key],value);}
 assert.equal(displayed.title,imported.displayTitle||imported.title);
 for(const [displayKey,sourceKey] of [['source','source'],['check','verifier'],['response','consequence'],['quote','quote'],['locator','pinpoint'],['ai','transfer']])assert.equal(displayed[displayKey],imported[sourceKey]);
 assert.equal(displayed.limit,imported.displayLimit||imported.limit);
 assert.equal(imported.verified,null); // Import does not invent verification signoff.
}
assert.equal(H.records.find(r=>r.uid==='record-02').instrument,H.records.find(r=>r.uid==='record-01').instrument);
assert.equal(H.records.find(r=>r.uid==='record-02').proposedAIRedLine,H.records.find(r=>r.uid==='record-01').proposedAIRedLine);
assert.equal(H.records.find(r=>r.uid==='record-01').consequence,'None'); // A literal None is distinct from blank.
assert.equal(H.records.find(r=>r.uid==='record-66').parent,''); // An unmerged blank stays blank.
assert.equal(H.records.filter(r=>r.sector==='04').length,6);
function route(hash){context.location.hash=hash;T.render();return el('#main').innerHTML;}
function action(action,extra={}){for(const fn of events.get('click')||[])fn({target:{closest:s=>s==='[data-action]'?{dataset:{action,...extra}}:null}});}
function assertClean(html){assert(!/undefined(?! term)|\[object Object\]|NaN/.test(html),html.match(/.{0,100}(?:undefined|NaN|\[object Object\]).{0,100}/)?.[0]);assert(!/worksheet|workbook|RedLines_Master|Evidence_Full|Human_Signoff|Double_Coded|midterm/i.test(html),html.match(/.{0,90}(?:worksheet|workbook|RedLines_Master|Evidence_Full|Human_Signoff|Double_Coded|midterm).{0,120}/i)?.[0]);}
const home=route('#home');assert(!home.includes('Full report — coming soon'));assert(!home.includes(H.meta.paper));assert.equal(T.sectorMatrix.length,6);assert.equal(T.matrixColumns.length,4);assert(!home.includes('mechanism-matrix'));assert(!home.includes('Placeholder - to be updated alongside final report'));assert(!home.includes('treaty-chart'));assert(home.includes('43'));assert(home.includes('94'));assert(home.includes('38'));assert(home.includes('Global Call for AI Red Lines'));assert(home.includes('22 September 2025'));assert(!home.includes('hero-context'));assert(!home.includes('Launch announcement'));
const ids=new Set();
for(const row of T.sectorMatrix){assert(H.sectors.some(x=>x.id===row.sector));assert.equal(row.cells.length,4);row.cells.forEach((c,i)=>{const id=row.sector+'-'+T.matrixColumns[i].id;assert(!ids.has(id));ids.add(id);assert(T.matrixStatus[c.status]);assert(c.basis&&c.limit&&c.refs.length);for(const ref of c.refs)assert(H.records.some(r=>r.uid===ref&&r.sector===row.sector));const html=T.matrixDetailHTML(id);assertClean(html);assert(html.includes('Supporting records'));assert(html.includes('Suggest a correction'));route('#home?cell='+id);assert(el('#detail-dialog').open);assert.equal(el('#detail-content').innerHTML,html);T.closeDetail();assert(!el('#detail-dialog').open);assert(!context.location.hash.includes('cell='));});}
route('#home?cell=invalid');assert(!el('#detail-dialog').open);assert(!context.location.hash.includes('cell='));
route('#home?cell=01-trigger');route('#data?sector=01&record=record-06');assert(el('#detail-content').innerHTML.includes('significant'));assert(el('#detail-dialog').open);T.closeDetail();
assert.equal((el('#navigation').innerHTML.match(/<a /g)||[]).length,5);
const about=route('#about');assert.equal(T.team.length,5);for(const person of T.team){
 const card=about.split('<article class="team-card">').slice(1).map(s=>s.split('</article>')[0]).find(s=>s.includes('<h3>'+person.name+'</h3>'));
 assert(card,person.name);
 const marker={'Shagufta Sen':'University of Delhi','Sakshi Chaubey':'Women Who Do Data'}[person.name];
 if(marker){assert(card.includes(marker));assert(!card.includes('Biography to come.'));}
 else {
  const visibleCard=card.replace(/&(?:amp|lt|gt|quot|#39);/g,entity=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"})[entity]);
  for(const paragraph of (person.bio||'Biography to come.').split('\n\n'))assert(visibleCard.includes(paragraph));
  if(person.email)assert(card.includes('mailto:'+person.email));
}
}
assert(about.includes('id="mentor-title">Mentor'));assert(!about.includes('team-role'));assert(about.indexOf('Zhang Yue')<about.indexOf('Shagufta Sen'));assert(about.indexOf('Sakshi Chaubey')<about.indexOf('Nnenna Mazi'));assert(about.includes('https://sparai.org/projects/f26/reciOUKjBN75LBbF2/'));
for(const r of ['data','methods','resources'])assert(route('#'+r).includes('<h1>'));
route('#data');assert.equal(T.filtered().length,43);assert.equal((el('#main').innerHTML.match(/class="data-card"/g)||[]).length,6);
route('#data?collection=AI');assert.equal(T.filtered().length,94);
route('#data?collection=all');assert.equal(T.filtered().length,43);
for(const s of H.sectors){route('#data?sector='+s.id);assert.equal(T.filtered().length,s.count);}
route('#data?q=consent');assert(T.filtered().length>0);assert(T.filtered().every(r=>JSON.stringify(r).toLowerCase().includes('consent')));
route('#data?q=no-match-xyz987');assert.equal(T.filtered().length,0);assert(el('#main').innerHTML.includes('No results match'));
route('#data?collection=AI&sector=01');assert.equal(T.filtered().length,94);
T.filter('collection','Historical');assert.equal(T.filtered().length,43);assert(!context.location.hash.includes('sector='));
route('#data?collection=AI&force=Proposal');assert.equal(T.filtered().length,94);assert(!T.readState().p.has('force'));assert(!el('#main').innerHTML.includes('Filter by legal force'));
route('#data?view=institutions');assert.equal(T.filtered().length,38);
route('#data?view=institutions&coverage=all');assert.equal(T.filtered().length,162);
route('#data?view=institutions&coverage=all&q=FATF');assert.equal(T.filtered().length,1);
for(const r of [...T.rules,...T.orgs]){const html=T.detailHTML(r);assertClean(html);assert(html.includes('id="detail-title"'));assert(html.includes('Read source document')||html.includes('Institution website')||html.includes('Wikipedia overview')||html.includes('Source link unavailable'));}
const verified=T.rules.find(r=>r.id==='EU-AIA-2024__Art24-2');const verifiedHTML=T.detailHTML(verified);assert(!verifiedHTML.includes('Quotation pending review'));assert(!verifiedHTML.includes('shall immediately take the necessary corrective actions'));assert.equal(verified.quote,"2. Where a distributor considers or has reason to consider, on the basis of the information in its possession, that a high-risk AI system is not in conformity with the requirements set out in Section 2, it shall not make the high-risk AI system available on the market until the system has been brought into conformity with those requirements.");assert.equal(verified.source,'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-24');
// Historical revisions retain bookmarked identities and quoted evidence.
assert.equal(new Set(H.records.map(r=>r.id)).size,H.records.length);
assert.equal(H.records.find(r=>r.uid==='record-31').id,'RL-06-09');
assert.equal(H.records.find(r=>r.uid==='record-32').id,'RL-06-10');
const abm=T.detailHTML(T.rules.find(r=>r.id==='record-08'));
assert(abm.includes('no longer in force'));assert(abm.includes('same as above'));
const chips=T.detailHTML(T.rules.find(r=>r.id==='record-63'));
assert(chips.includes('TPP'));assert(chips.includes('Additional research fields'));
const oviedo=T.rules.find(r=>r.id==='record-13');assert.equal(oviedo.requirement,'No heritable (germline) modification of the human genome');assert(oviedo.ai.includes('purpose-gate'));
assert(T.detailHTML(T.rules.find(r=>r.id==='record-14')).includes('pre-existing divergence'));
// Parked comparison links resolve to ordinary results, including old routes.
for(const h of ['#data?compare=record-01,record-02','#data?compare=unknown','#data?view=institutions&compare=A201,A202']){const html=route(h);assert(html.includes('Data dashboard'));assert(!html.includes('compare-table'));assert(!T.readState().p.has('compare'));}
route('#data?sector=01&page=2&record=record-02');assert(el('#detail-dialog').open);T.closeDetail();assert(!el('#detail-dialog').open);assert(context.location.hash.includes('sector=01'));assert(context.location.hash.includes('page=2'));assert(!context.location.hash.includes('record='));assert.equal(context.document.body.style.overflow,'');
route('#data?record=missing');assert(!el('#detail-dialog').open);assert(!context.location.hash.includes('record='));
// Version-one bookmarks retain record identity and useful sector filters.
route('#evidence?record=record-09');assert(el('#detail-content').innerHTML.includes('CWC: never use chemical weapons'));
route('#institutions?view=ai&clause=EU-AIA-2024__Art16-f');assert(el('#detail-content').innerHTML.includes('Conformity assessment'));
route('#institutions?view=profile&org=A201');assert(el('#detail-content').innerHTML.includes('OPCW'));
route('#institutions?view=compare&ids=A201,A202');assert(el('#main').innerHTML.includes('Data dashboard'));assert(!el('#main').innerHTML.includes('compare-table'));
route('#sector/06?tab=history');assert.equal(T.filtered().length,6);
for(const r of ['timeline','lessons','compare','sectors'])assert(route('#'+r).includes('Data dashboard'));
for(const r of ['#home','#methods','#about','#resources','#data','#data?collection=AI','#data?view=institutions'])assertClean(route(r));
const method=route('#methods');assert(method.includes('structured spreadsheets'));assert(method.includes('AI was used to assist with sourcing data'));assert(!method.includes('AI assistance also supported'));assert(!method.includes('Reading the atlas'));assert(!method.includes('<summary>Limitations</summary>'));assert(method.includes('Review depth varies, so consult the cited primary documents'));assert(method.indexOf('Review depth varies')>method.indexOf('Research process'));assert(!method.includes('How to read the mechanism map'));assert(method.includes('not a complete inventory'));
assert(method.includes('Complementary resources'));assert.equal(route('#resources'),method);assert(!method.includes('Research paper'));assert(!method.includes('arxiv.org'));assert(!method.includes('carnegieendowment.org'));assert.equal(T.resources.length,8);assert(T.resources.every(r=>r.url.startsWith('https://')));
assert(method.includes('MIT AI Risk Initiative'));assert(method.includes('Shanghai AI Laboratory'));assert(method.includes('Manually checked the data'));assert(!method.includes('Compare and interpret'));
for(const record of [...T.rules,...T.orgs]){const u=new URLSearchParams(T.correctionURL(record).split('?')[1]);assert.equal(u.get('template'),'dataset-correction.yml');assert(u.get('item').startsWith(record.id+' — '));assert(u.get('page').includes('record='+record.id));assert(T.detailHTML(record).includes('Suggest a correction'));assert(!T.detailHTML(record).includes('Opens a public GitHub form'));}
const matrixURL=new URLSearchParams(T.correctionURL({id:'matrix:01-trigger',title:'Example & <test>'}).split('?')[1]);assert(matrixURL.get('page').endsWith('#home?cell=01-trigger'));assert.equal(matrixURL.get('title'),'Correction: Example & <test>');
for(const raw of H.records)assert.equal(T.rules.find(x=>x.id===raw.uid).quote,raw.quote);
const form=fs.readFileSync(new URL('../.github/ISSUE_TEMPLATE/dataset-correction.yml',import.meta.url),'utf8');for(const id of ['item','page','evidence','change'])assert(form.includes('id: '+id));
// Attribute injection is escaped; unknown filters produce a recoverable empty state.
route('#data?q='+encodeURIComponent('\"><img src=x onerror=alert(1)>'));assert(!el('#main').innerHTML.includes('<img src=x'));assert(el('#main').innerHTML.includes('&lt;img'));
route('#data?sector=03');T.exportCSV();let csv=await blob.text();assert(csv.includes('No heritable (germline) modification'));assert(!csv.includes('Non-Proliferation'));assert.equal(el('download').download,'red-lines-observatory-historical-red-lines.csv');
route('#data?view=institutions&coverage=all&q=FATF');T.exportCSV();csv=await blob.text();assert(csv.includes('FATF'));assert(!csv.includes('IAEA'));assert.equal(el('download').download,'red-lines-observatory-institutions.csv');
T.theme('dark');assert.equal(el('html').dataset.theme,'dark');T.theme('light');assert.equal(el('html').dataset.theme,'light');
const shell=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');assert(shell.includes('Key findings and research by:'));assert(shell.includes('(Historical Red-lines)'));assert(!shell.includes('Version 2'));assert(shell.includes('Sakshi Chaubey &amp; Nnenna Mazi (Institutional models and AI Red-lines)'));assert(shell.includes('Mentored by:</strong> Aryan Agarwal'));
const bundle=fs.readFileSync(new URL('../output/red-lines-observatory.html',import.meta.url),'utf8');assert(!bundle.includes('src="app.js"'));assert(!bundle.includes('href="styles.css"'));assert(!bundle.includes('window.INSTITUTIONS='));assert(bundle.includes('window.ATLAS='));
console.log('Checks passed: 137 provisions, 162 institutions, seven-sector totals, all detail views, parked controls, filters, 24 traceable matrix cells and public correction forms, About profiles, legacy links, verified Article 24(2) quotation, exports, escaping and standalone bundle.');

for(const h of ['#home','#about','#data','#data?collection=AI','#data?view=institutions'])assert(!/data-action="(?:share|add|clear)"|data-select|data-replace|compare-tray|Copy (?:example|comparison) link|Compare selected/.test(route(h)));
for(const r of [...T.rules,...T.orgs])assert(!/Add to comparison|Copy example link|Compare:/.test(T.detailHTML(r)));
if(process.env.ATLAS_AUDIT_OUTPUT)fs.writeFileSync(process.env.ATLAS_AUDIT_OUTPUT,JSON.stringify({rules:T.rules,orgs:T.orgs,brief:T.brief,orgBrief:T.orgBrief,official:T.official,sourceOverrides:T.sourceOverrides,sectorMatrix:T.sectorMatrix,matrixColumns:T.matrixColumns,resources:T.resources,team:T.team,pages:{home:T.home(),methods:T.methods(),about:T.about()},details:[...T.rules,...T.orgs].map(r=>({id:r.id,html:T.detailHTML(r)}))},null,2));

// Institution display and exports use Dashboard data without deep-dive fallbacks.
assert.equal(Object.keys(T.orgBrief).length,0);
for(const p of D.profiles){
 const r=T.orgs.find(r=>r.id===p.ID);
 assert.equal(r.profile.sheet,'Dashboard data');
 assert.equal(r.force,p['Binding?']);
 assert.equal(r.check,p.Verification);
 assert.equal(r.response,p['Enforcement mechanisms']);
 assert.equal(r.ai,p['Could it enforce AI red lines?']);
 assert.equal(r.limit,'');
 const html=T.detailHTML(r);
 assert(!html.includes('Structure and funding'));
 assert(!html.includes('Constraints identified in the research'));
}
for(const f of ['../dist/institutional-data.json','../dist/institutional-data.js']){
 const text=fs.readFileSync(new URL(f,import.meta.url),'utf8');
 assert(!text.includes('Sakshis Deep Dive'));
 for(const k of ['Funding','Where enforcement works or falters','Analysis: What parts are helpful for an AI Red Lines organisation?'])assert(!text.includes(JSON.stringify(k)+':'));
}
console.log('Dashboard data profile-source checks passed for all 38 institutions.');

// Search covers locators and displayed mechanism fields without crossing collections silently.
route('#data?collection=AI&q='+encodeURIComponent('EU AI Act article 24(2)'));assert(T.filtered().some(r=>r.id==='EU-AIA-2024__Art24-2'));
route('#data?q=Seoul');assert.equal(T.filtered().length,0);
route('#data?q=sanction');assert(T.filtered().some(r=>r.response?.toLowerCase().includes('sanction')));
route('#data?sector=ai');assert.equal(T.filtered().length,43);
for(const r of [...T.rules,...T.orgs]){const html=T.detailHTML(r);assert(!html.includes('Not established in this collection.'));if(!String(r.check||'').trim())assert(!html.includes('<dt>Who checks?</dt>'));if(!String(r.response||'').trim())assert(!html.includes('<dt>What can follow?</dt>'));}
assert(abm.includes('13 June 2002'));
route('#data?collection=AI');T.exportCSV();csv=await blob.text();assert(csv.includes('source'));assert(csv.includes('Distributor must not make'));
assert(!T.detailHTML(verified).split('</div>')[0].includes('24(2)'));
assert(T.detailHTML(verified).includes('24(2)'));
console.log('Review checks passed: locator search, compatible filters and omitted unassessed fields.');


// Approved search handoff: keep collection selection explicit and clear incompatible filters.
let hint=route('#data?q=Seoul&sector=01&page=4');
assert.equal(T.filtered().length,0);assert(hint.includes('2 AI clauses matching this search'));
assert(hint.includes('href="#data?collection=AI&amp;q=Seoul"'));
route('#data?collection=AI&q=Seoul');assert.equal(T.filtered().length,2);
assert(route('#data?collection=all&q=Seoul').includes('search-alternative'));
assert(!route('#data?view=institutions&q=Seoul').includes('search-alternative'));
assert(!route('#data').includes('search-alternative'));
assert(!route('#data?q=zzznomatches123').includes('search-alternative'));
assert(route('#data?collection=AI&q=Nuremberg').includes('historical provisions matching this search'));
route('#data');T.filter('q','Seoul');assert(el('#results').innerHTML.includes('2 AI clauses matching this search'));
const npt=T.rules.find(r=>r.id==='record-01');
assert(!npt.limit.includes('China'));assert(npt.limit.includes('Incentives to share'));
route('#data?q=NPT');T.exportCSV();csv=await blob.text();assert(csv.includes('Countries trying to drive adoption'));assert(csv.includes('What does not transfer'));
console.log('Approved #2 and #5 checks passed: search handoff, filters, NPT display and export.');

assert(about.indexOf('id="mentor-title"')<about.indexOf('id="team-title"'));
assert(shell.includes('<title>Red Lines Observatory</title>'));
for(const page of [shell,T.home(),T.about(),T.methods()])assert(!page.includes('The Commitment Atlas'));

// Three separate datasets: selection, resets, searches, pagination and legacy record links.
const datasetCases=[
 ['#data','Historical Red Lines',43,'Historical'],
 ['#data?collection=AI','AI Red Lines',94,'AI'],
 ['#data?view=institutions','Institutions',38,'Institution']
];
for(const [hash,label,count,kind] of datasetCases){
 const html=route(hash),tabs=html.match(/<nav id="dataset-tabs"[^>]*>([\s\S]*?)<\/nav>/)[1];
 assert.equal((tabs.match(/<a /g)||[]).length,3);
 assert.equal((tabs.match(/aria-current="page"/g)||[]).length,1);
 assert(tabs.includes('class="active" aria-current="page">'+label+'</a>'));
 assert(!html.includes('data-filter="collection"'));
 assert.equal(T.filtered().length,count);
 assert(T.filtered().every(r=>r.kind===kind));
 const next=html.match(/href="([^"]+)">Next<\/a>/)[1].replaceAll('&amp;','&');
 assert(route(next).includes('Showing 7–12'));
 assert(T.filtered().every(r=>r.kind===kind));
 const reset=el('#main').innerHTML.match(/class="text-button" href="([^"]+)">Reset/)[1];
 route(reset);assert.equal(T.filtered().length,count);assert(T.filtered().every(r=>r.kind===kind));
}
let aiEmpty=route('#data?collection=AI&q=zzznomatches123');
assert(aiEmpty.includes('href="#data?collection=AI">Reset filters'));
route('#data?sector=01&page=3');T.filter('q','Seoul');
const aiTab=el('#dataset-tabs').innerHTML.match(/href="([^"]+)"[^>]*>AI Red Lines/)[1].replaceAll('&amp;','&');
assert(!aiTab.includes('sector=')&&!aiTab.includes('page='));
route(aiTab);assert.equal(T.filtered().length,2);assert(T.filtered().every(r=>r.kind==='AI'));
route('#data?record=EU-AIA-2024__Art24-2');assert.equal(T.filtered().length,94);assert(el('#detail-dialog').open);
assert(el('#main').innerHTML.includes('class="active" aria-current="page">AI Red Lines'));
T.closeDetail();assert(context.location.hash.includes('collection=AI'));
route('#data?collection=all&record=EU-AIA-2024__Art24-2');assert.equal(T.filtered().length,94);
route('#data?record=A201');assert.equal(T.filtered().length,38);assert(el('#main').innerHTML.includes('class="active" aria-current="page">Institutions'));
route('#data?collection=AI');T.exportCSV();csv=await blob.text();assert.equal(el('download').download,'red-lines-observatory-ai-red-lines.csv');
assert(!csv.includes('CWC: never use chemical weapons'));
console.log('Three dataset tabs passed: independent results, resets, search handoff, pagination, record bookmarks and exports.');

assert(el('#navigation').innerHTML.indexOf('>Key findings</a>') < el('#navigation').innerHTML.indexOf('>Data dashboard</a>'));

assert.equal(D.meta.knownEvidenceIssues.unmatchedClauses.length,0);assert.equal(D.meta.knownEvidenceIssues.orphanEvidence.length,0);
const corrected=D.evidence.find(r=>r.RL_ID==='EU-AIA-2024__Art24-2');assert.equal(corrected.row,24);assert.equal(corrected.sheet,'Evidence_Full');assert.equal(corrected['Verbatim_Original (full)'],verified.quote);assert(T.rules.some(r=>r.id==='EU-AIA-2024__Art20-1'));
