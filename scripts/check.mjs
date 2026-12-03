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
function route(hash){context.location.hash=hash;T.render();return el('#main').innerHTML;}
function action(action,extra={}){for(const fn of events.get('click')||[])fn({target:{closest:s=>s==='[data-action]'?{dataset:{action,...extra}}:null}});}
function assertClean(html){assert(!/undefined(?! term)|\[object Object\]|NaN/.test(html),html.match(/.{0,100}(?:undefined|NaN|\[object Object\]).{0,100}/)?.[0]);assert(!/worksheet|workbook|RedLines_Master|Evidence_Full|Human_Signoff|Double_Coded|midterm/i.test(html),html.match(/.{0,90}(?:worksheet|workbook|RedLines_Master|Evidence_Full|Human_Signoff|Double_Coded|midterm).{0,120}/i)?.[0]);}
const home=route('#home');assert(home.includes('Read the report'));assert(home.includes(H.meta.paper));assert.equal(T.treatyMilestones.length,3);assert(home.includes('1.7 years'));assert(home.includes('3.0 years'));assert(home.includes('4.3 years'));assert(home.includes('Legally binding does not mean effectively enforced'));assert(!home.includes('map-node'));assert(home.includes('32'));assert(home.includes('93'));assert(home.includes('38'));
assert.equal((el('#navigation').innerHTML.match(/<a /g)||[]).length,4);
const about=route('#about');assert.equal(T.team.length,5);assert.equal((about.match(/Biography to come/g)||[]).length,5);assert(about.includes('https://sparai.org/projects/f26/reciOUKjBN75LBbF2/'));
for(const r of ['data','methods','resources'])assert(route('#'+r).includes('<h1>'));
route('#data');assert.equal(T.filtered().length,32);assert.equal((el('#main').innerHTML.match(/class="data-card"/g)||[]).length,6);
route('#data?collection=AI');assert.equal(T.filtered().length,93);
route('#data?collection=all');assert.equal(T.filtered().length,125);
for(const s of H.sectors){route('#data?sector='+s.id);assert.equal(T.filtered().length,s.count);}
route('#data?q=consent');assert(T.filtered().length>0);assert(T.filtered().every(r=>JSON.stringify(r).toLowerCase().includes('consent')));
route('#data?q=no-match-xyz987');assert.equal(T.filtered().length,0);assert(el('#main').innerHTML.includes('No results match'));
route('#data?collection=AI&sector=01');assert.equal(T.filtered().length,0);
T.filter('collection','Historical');assert.equal(T.filtered().length,32);assert(!context.location.hash.includes('sector='));
route('#data?collection=AI&force=Proposal');assert(T.filtered().every(r=>r.force==='Proposal'));
route('#data?view=institutions');assert.equal(T.filtered().length,38);
route('#data?view=institutions&coverage=all');assert.equal(T.filtered().length,162);
route('#data?view=institutions&coverage=all&q=FATF');assert.equal(T.filtered().length,1);
for(const r of [...T.rules,...T.orgs]){const html=T.detailHTML(r);assertClean(html);assert(html.includes('id="detail-title"'));assert(html.includes('Read source document')||html.includes('Institution website')||html.includes('Source link unavailable'));}
const unresolved=T.detailHTML(T.rules.find(r=>r.id==='EU-AIA-2024__Art24-2'));assert(unresolved.includes('Quotation pending review'));assert(!unresolved.includes('shall immediately take the necessary corrective actions'));
// Parked comparison links resolve to ordinary results, including old routes.
for(const h of ['#data?compare=record-01,record-02','#data?compare=unknown','#data?view=institutions&compare=A201,A202']){const html=route(h);assert(html.includes('Data dashboard'));assert(!html.includes('compare-table'));assert(!T.readState().p.has('compare'));}
route('#data?sector=01&page=2&record=record-02');assert(el('#detail-dialog').open);T.closeDetail();assert(!el('#detail-dialog').open);assert(context.location.hash.includes('sector=01'));assert(context.location.hash.includes('page=2'));assert(!context.location.hash.includes('record='));assert.equal(context.document.body.style.overflow,'');
route('#data?record=missing');assert(!el('#detail-dialog').open);assert(!context.location.hash.includes('record='));
// Version-one bookmarks retain record identity and useful sector filters.
route('#evidence?record=record-09');assert(el('#detail-content').innerHTML.includes('Never use chemical weapons'));
route('#institutions?view=ai&clause=EU-AIA-2024__Art16-f');assert(el('#detail-content').innerHTML.includes('Conformity assessment'));
route('#institutions?view=profile&org=A201');assert(el('#detail-content').innerHTML.includes('OPCW'));
route('#institutions?view=compare&ids=A201,A202');assert(el('#main').innerHTML.includes('Data dashboard'));assert(!el('#main').innerHTML.includes('compare-table'));
route('#sector/06?tab=history');assert.equal(T.filtered().length,6);
for(const r of ['timeline','lessons','compare','sectors'])assert(route('#'+r).includes('Data dashboard'));
for(const r of ['#home','#methods','#about','#resources','#data','#data?collection=AI','#data?view=institutions'])assertClean(route(r));
const method=route('#methods');assert(method.includes('structured spreadsheets'));assert(method.includes('AI assistance'));assert(method.includes('not a complete inventory'));
assert(method.includes('Complementary resources'));assert.equal(route('#resources'),method);assert(!method.includes('Research paper'));assert(!method.includes('arxiv.org'));assert(!method.includes('carnegieendowment.org'));assert.equal(T.resources.length,4);assert(T.resources.every(r=>r.url.startsWith('https://')));
// Attribute injection is escaped; unknown filters produce a recoverable empty state.
route('#data?q='+encodeURIComponent('\"><img src=x onerror=alert(1)>'));assert(!el('#main').innerHTML.includes('<img src=x'));assert(el('#main').innerHTML.includes('&lt;img'));
route('#data?sector=03');T.exportCSV();let csv=await blob.text();assert(csv.includes('heritable genetic change'));assert(!csv.includes('Non-Proliferation'));assert.equal(el('download').download,'commitment-atlas-red-lines.csv');
route('#data?view=institutions&coverage=all&q=FATF');T.exportCSV();csv=await blob.text();assert(csv.includes('FATF'));assert(!csv.includes('IAEA'));assert.equal(el('download').download,'commitment-atlas-institutions.csv');
T.theme('dark');assert.equal(el('html').dataset.theme,'dark');T.theme('light');assert.equal(el('html').dataset.theme,'light');
const shell=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');assert(shell.includes('Research by:'));assert(shell.includes('Sakshi Chaubey &amp; Nnenna Mazi (Institutional models)'));assert(shell.includes('Mentored by:</strong> Aryan Agarwal'));
const bundle=fs.readFileSync(new URL('../output/commitment-atlas.html',import.meta.url),'utf8');assert(!bundle.includes('src="app.js"'));assert(!bundle.includes('href="styles.css"'));assert(!bundle.includes('window.INSTITUTIONS='));assert(bundle.includes('window.ATLAS='));
console.log('V2.5 checks passed: 125 provisions, 162 institutions, six-sector totals, all detail views, parked controls, filters, treaty durations, About profiles, legacy links, quote mismatch guard, exports, escaping and standalone bundle.');

for(const h of ['#home','#about','#data','#data?collection=AI','#data?view=institutions'])assert(!/data-action="(?:share|add|clear)"|data-select|data-replace|compare-tray|Copy (?:example|comparison) link|Compare selected/.test(route(h)));
for(const r of [...T.rules,...T.orgs])assert(!/Add to comparison|Copy example link|Compare:/.test(T.detailHTML(r)));
if(process.env.ATLAS_AUDIT_OUTPUT)fs.writeFileSync(process.env.ATLAS_AUDIT_OUTPUT,JSON.stringify({rules:T.rules,orgs:T.orgs,brief:T.brief,orgBrief:T.orgBrief,official:T.official,sourceOverrides:T.sourceOverrides,treatyMilestones:T.treatyMilestones,resources:T.resources,team:T.team,pages:{home:T.home(),methods:T.methods(),about:T.about()},details:[...T.rules,...T.orgs].map(r=>({id:r.id,html:T.detailHTML(r)}))},null,2));
