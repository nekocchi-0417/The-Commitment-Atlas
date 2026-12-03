import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync(new URL('../data/atlas.json',import.meta.url)));
const ID=JSON.parse(fs.readFileSync(new URL('../data/institutional-research.json',import.meta.url)));
ID.crosswalk=JSON.parse(fs.readFileSync(new URL('../data/historical-institution-links.json',import.meta.url))).links;
const nodes=new Map();
const el=selector=>{if(!nodes.has(selector))nodes.set(selector,{innerHTML:'',textContent:'',style:{},dataset:{},attrs:{},open:false,isConnected:true,classList:{add(){},remove(){}},setAttribute(k,v){this.attrs[k]=v;},addEventListener(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},click(){},remove(){}});return nodes.get(selector);};
const saved=new Map(),events=new Map();let downloaded;
const context={window:{ATLAS_DATA:D,INSTITUTION_DATA:ID,addEventListener(){},scrollTo(){}},document:{querySelector:el,documentElement:el('html'),body:{style:{},appendChild(){}},addEventListener(type,fn){if(!events.has(type))events.set(type,[]);events.get(type).push(fn);},createElement:()=>el('download')},location:{hash:'',href:'https://example.test/'},history:{replaceState(a,b,hash){context.location.hash=hash;}},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},navigator:{clipboard:{writeText:async()=>{}}},URLSearchParams,URL:{createObjectURL:b=>{downloaded=b;return 'blob:test';},revokeObjectURL(){}},Blob,setTimeout:()=>0,clearTimeout(){},console};
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../dist/institutions.js',import.meta.url),'utf8'),context);
let app=fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8');
app=app.replace('render();\n})();','window.test={render,evidenceFiltered,exportCSV,applyTheme,toggleTheme,openRecord,closeRecord};render();\n})();');
vm.runInContext(app,context);
const T=context.window.test;
function route(hash){context.location.hash=hash;T.render();return el('#main').innerHTML;}
assert.equal(D.sectors.length,6);assert.equal(D.records.length,32);assert(D.records.every(r=>r.verified));
assert.equal((route('#sectors').match(/class="sector-card"/g)||[]).length,6);
assert.equal((route('#sectors?scope=all').match(/class="sector-card"/g)||[]).length,6);
for(const r of ['timeline','compare','lessons','evidence','methods'])assert(route('#'+r).includes('<h1>'));
for(const s of D.sectors)for(const tab of ['overview','history','provisions','lessons']){
 const html=route(`#sector/${s.id}?tab=${tab}`);assert(html.includes(s.name.replaceAll('&','&amp;')));assert(!html.includes('undefined'));
}
for(const r of D.records){route('#evidence?record='+r.uid);assert(el('#record-dialog').open);assert(el('#record-content').innerHTML.includes(r.id));T.closeRecord();}
route('#evidence?record=record-16');assert(!el('#record-dialog').open);assert(!context.location.hash.includes('record='));
for(const s of D.sectors){route('#evidence?sector='+s.id);assert.equal(T.evidenceFiltered().length,s.count);T.exportCSV();assert.equal(el('download').download,'commitment-atlas-filtered.csv');const csv=await downloaded.text();assert(csv.includes(s.name.split(' &')[0])||csv.includes(D.records.find(r=>r.sector===s.id).title));}
route('#evidence?q=unmatched-term-zzz');assert.equal(T.evidenceFiltered().length,0);assert(el('#main').innerHTML.includes('No provisions match'));
route('#evidence?sector=03&type=Ban');assert(T.evidenceFiltered().every(r=>r.sector==='03'&&r.type==='Ban'));
const methods=route('#methods');for(const banned of ['Interface references','Why these examples are featured','Review of evidence and review of synthesis','ten sectors','66 provision'])assert(!methods.includes(banned));
assert(methods.includes('AI-assisted interpretations'));assert(methods.indexOf('snapshot-note')>methods.indexOf('class="authors"'));
T.applyTheme('light');assert.equal(el('html').dataset.theme,'light');T.toggleTheme();assert.equal(el('html').dataset.theme,'dark');assert.equal(saved.get('commitment-atlas-theme'),'dark');T.toggleTheme();assert.equal(saved.get('commitment-atlas-theme'),'light');
console.log('Passed: six-sector scope; all routes and 24 sector views; 32 dialogs; excluded-record rejection; filters, CSV exports, methods and theme persistence.');


const IT=context.window.INSTITUTIONS;
assert(route('#institutions').includes('Institutions & mechanisms.'));
assert.equal(IT.filteredOrgs().length,38);
route('#institutions?coverage=all');assert.equal(IT.filteredOrgs().length,162);
route('#institutions?coverage=register');assert.equal(IT.filteredOrgs().length,124);
route('#institutions?coverage=all&q=FATF');assert.equal(IT.filteredOrgs().length,1);assert.equal(IT.filteredOrgs()[0].ID,'B201');
route('#institutions?coverage=all&sector='+encodeURIComponent('A1: Nuclear and non-proliferation'));assert.equal(IT.filteredOrgs().length,11);
route('#institutions?q=zzzzz-no-match');assert.equal(IT.filteredOrgs().length,0);assert(el('#main').innerHTML.includes('No institutions match'));
for(const o of ID.orgs){const html=route('#institutions?view=profile&org='+o.ID);assert(html.includes(o.ID));assert(!html.includes('[object Object]'));assert(!html.includes('undefined'));}
const fatf=route('#institutions?view=profile&org=B201');assert(fatf.includes('Register entry only'));assert(fatf.includes('record-37'));assert(!fatf.includes('Detailed profile supplied'));
assert(route('#institutions?view=profile&org=missing').includes('Institution not found'));
assert(route('#institutions?view=lessons').includes('Institutional design lessons'));
assert(route('#institutions?view=compare&ids=A201,A202,B201').includes('Register only'));
assert(route('#institutions?view=compare&ids=A201').includes('Select at least two'));
assert.equal((route('#institutions?view=compare&ids=A101,A102,A201,A202').match(/scope="col"/g)||[]).length,4);
route('#institutions?view=ai');assert.equal(IT.filteredClauses().length,93);
route('#institutions?view=ai&quality=matched');assert.equal(IT.filteredClauses().length,92);
route('#institutions?view=ai&quality=flagged');assert.equal(IT.filteredClauses().length,1);
route('#institutions?view=ai&q=Seoul');assert.equal(IT.filteredClauses().length,2);
route('#institutions?view=ai&force='+encodeURIComponent('1. Binding law with sanctions'));assert.equal(IT.filteredClauses().length,43);
for(const c of ID.clauses){route('#institutions?view=ai&clause='+encodeURIComponent(c.RL_ID));assert(el('#institution-dialog').open);assert(el('#institution-content').innerHTML.includes(c.RL_ID));IT.closeClause(true);assert(!el('#institution-dialog').open);assert(!context.location.hash.includes('clause='));}
route('#institutions?view=ai&clause=EU-AIA-2024__Art24-2');const mismatch=el('#institution-content').innerHTML;assert(mismatch.includes('Full-evidence ID mismatch'));assert(!mismatch.includes('shall immediately take the necessary corrective actions'));
route('#evidence?record=record-09');assert(!el('#institution-dialog').open);assert(el('#record-dialog').open);assert.equal(context.document.body.style.overflow,'hidden');assert(el('#record-content').innerHTML.includes('Provisional cross-links'));assert(el('#record-content').innerHTML.includes('A201'));T.closeRecord();
route('#institutions?view=ai&clause=missing');assert(!el('#institution-dialog').open);assert(!context.location.hash.includes('clause='));
route('#institutions?coverage=all&page=4');IT.updateFilter('q','OPCW');assert.equal(IT.filteredOrgs().length,1);assert(!context.location.hash.includes('page='));assert(context.location.hash.includes('q=OPCW'));
assert(IT.relatedHistorical('record-11').includes('Implementation support'));assert(IT.relatedHistorical('record-11').includes('Investigation of alleged use'));assert.equal(IT.relatedHistorical('record-63'),'');
const stand=fs.readFileSync(new URL('../output/commitment-atlas.html',import.meta.url),'utf8');assert(!stand.includes('src="institutions.js"'));assert(!stand.includes('href="institutions.css"'));assert(stand.includes('window.INSTITUTION_DATA'));assert(stand.includes('id="institution-dialog"'));
console.log('Passed: institutional routes; all 162 profiles; 93 clause dialogs; coverage/search/force/evidence filters; comparisons; missing evidence safeguards; reciprocal links; modal transitions; standalone bundling.');

function instAction(action,extra={}){const b={dataset:{instAction:action,...extra}};for(const fn of events.get('click')||[])fn({target:{closest:selector=>selector==='[data-inst-action]'?b:null}});}
route('#institutions?coverage=all&q=FATF');instAction('export-orgs');assert.equal(el('download').download,'commitment-atlas-institutions-filtered.csv');let exported=await downloaded.text();assert(exported.includes('B201'));assert(!exported.includes('A101'));
route('#institutions?view=ai&quality=flagged');instAction('export-clauses');exported=await downloaded.text();assert(exported.includes('EU-AIA-2024__Art24-2'));assert(!exported.includes('EU-AIA-2024__Art20-1'));assert(exported.includes('ID mismatch'));
instAction('export-links');assert.equal(el('download').download,'commitment-atlas-provisional-links.csv');assert((await downloaded.text()).includes('Candidate; human review pending'));
instAction('export-json');assert.equal(JSON.parse(await downloaded.text()).orgs.length,162);
route('#institutions');instAction('clear-comparison');for(const id of ['A101','A102','A201','A202'])instAction('select-profile',{org:id});assert(el('#inst-compare-tray').innerHTML.includes('Compare 3'));assert(!el('#inst-compare-tray').innerHTML.includes('BWC'));assert.equal(el('#toast').textContent,'Select up to three institutions.');instAction('clear-comparison');assert.equal(el('#inst-compare-tray').innerHTML,'');
route('#institutions?view=ai');const beforeClause=el('#main').innerHTML;route('#institutions?view=ai&clause=EU-AIA-2024__Art24-2');assert.equal(el('#main').innerHTML,beforeClause);instAction('close-clause');assert(!el('#institution-dialog').open);assert(!context.location.hash.includes('clause='));assert.equal(context.document.body.style.overflow,'');
console.log('Passed: institutional CSV/JSON exports, filtered downloads, comparison selection cap, and opening clauses without replacing the underlying page.');
