import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../dist/key-findings.html',import.meta.url),'utf8');
const stages=JSON.parse(html.match(/id="stage-data">([\s\S]*?)<\/script>/)[1]);
const source=JSON.parse(fs.readFileSync(new URL('../data/lifecycle-findings.json',import.meta.url),'utf8'));
const records=JSON.parse(fs.readFileSync(new URL('../data/atlas.json',import.meta.url),'utf8')).records;
const lifecycleJS=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
assert.equal(stages.length,5);
assert.equal((html.match(/class="finding"/g)||[]).length,10);
for(const lesson of source.lessons) for(const id of lesson.refs) {
  const current=records.find(r=>r.uid===id); assert.ok(current,id);
  const inherited=source.records.find(r=>r.uid===id);
  for(const field of ['source','pinpoint','citationLabel']) assert.equal(inherited[field],current[field],id+': '+field);
  assert.ok(html.includes('#data?record='+id));
}
function env(hash='',storageFails=false){
 const events={},frames=[];
 const node=(attrs={})=>({attrs,handlers:{},textContent:'',open:false,focused:false,scrolled:false,
  addEventListener(e,fn){this.handlers[e]=fn},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},getAttribute(k){return this.attrs[k]},focus(){this.focused=true},scrollIntoView(){this.scrolled=true}});
 const details=Array.from({length:11},()=>node());
 const sections=stages.map((s,i)=>Object.assign(node(),{dataset:{stage:s.id},top:900+i*900,getBoundingClientRect(){return {top:this.top}},matches:()=>true}));
 const links=Array.from({length:3},()=>stages.map(s=>node({href:'#'+s.id}))).flat();
 const els={'[data-core-label]':node(),'[data-core-title]':node(),'[data-theme-toggle]':node()};
 const overview=Object.assign(node(),{matches:sel=>sel!=='.finding'});
 const panels=['historical-findings','ai-findings','institution-findings'].map(id=>Object.assign(node(),{id}));
 const collectionLinks=panels.map(p=>node({href:'#'+p.id}));
 const ids={'findings-attribution':node(),overview,'stage-data':{textContent:JSON.stringify(stages)}};
 panels.forEach(p=>{ids[p.id]=p});
 stages.forEach((s,i)=>{ids[s.id]=sections[i];sections[i].matches=sel=>sel!=='.finding'});
 source.lessons.forEach((l,i)=>{ids[l.id]=Object.assign(node(),{matches:()=>true,querySelector:()=>details[i]})});
 const doc={documentElement:{dataset:{},classList:{add(){}}},querySelector:s=>els[s],getElementById:id=>ids[id],querySelectorAll:s=>s==='[data-findings-panel]'?panels:s==='[data-findings-link]'?collectionLinks:s==='[data-stage]'?sections:s==='.stage-link'?links:details};
 const loc={hash};const storage={};
 const win={innerHeight:900,scrollTo(){},addEventListener(e,fn){events[e]=fn},print(){win.printed=true}};
 const ctx=vm.createContext({document:doc,window:win,location:loc,history:{replaceState(_a,_b,url){loc.hash=url}},localStorage:{getItem(k){if(storageFails)throw Error('storage denied');return storage[k]},setItem(k,v){if(storageFails)throw Error('storage denied');storage[k]=v}},URLSearchParams,requestAnimationFrame(fn){frames.push(fn);return frames.length}});
 vm.runInContext(lifecycleJS,ctx);
 function flush(){while(frames.length)frames.shift()()}
 return {events,flush,els,panels,collectionLinks,details,sections,links,ids,doc,loc,win};
}
const e=env();e.flush();
for(const id of ['ai-findings','institution-findings','historical-findings']){e.loc.hash='#'+id;e.events.hashchange();e.flush();assert.deepEqual(e.panels.filter(p=>!p.hidden).map(p=>p.id),[id]);assert.equal(e.collectionLinks.filter(l=>l.attrs['aria-current']==='page')[0].attrs.href,'#'+id)}
e.loc.hash='#access';e.events.hashchange();assert.equal(e.panels[0].hidden,false);e.flush();assert.equal(e.els['[data-core-title]'].textContent,'A commitment, over time');
for(let i=0;i<5;i++){
 e.sections.forEach((s,j)=>{s.top=(j-i)*900});e.events.scroll();e.flush();
 assert.equal(e.els['[data-core-title]'].textContent,stages[i].prompt);
 assert.equal(e.links.filter(l=>l.attrs['aria-current']==='step').length,3);
 assert.ok(e.links.filter(l=>l.attrs['aria-current']).every(l=>l.attrs.href==='#'+stages[i].id));
}
e.sections.forEach((s,j)=>{s.top=900+j*900});e.events.scroll();e.flush();assert.equal(e.links.filter(l=>l.attrs['aria-current']).length,0);
for(const s of stages){e.loc.hash='#'+s.id;e.events.hashchange();assert.equal(e.ids[s.id].focused,true);assert.equal(e.ids[s.id].scrolled,true)}
for(const l of source.lessons){e.loc.hash='#'+l.id;e.events.hashchange();assert.equal(e.ids[l.id].focused,true);assert.equal(e.ids[l.id].querySelector().open,true)}
e.loc.hash='#stage=hardening&lesson=purpose';e.events.hashchange();assert.equal(e.loc.hash,'#purpose');
e.loc.hash='#missing';e.events.hashchange();e.loc.hash='#%invalid';e.events.hashchange();
e.details.forEach((d,i)=>d.open=i%2===0);const previous=e.details.map(d=>d.open);
e.events.beforeprint();e.events.beforeprint();assert.ok(e.details.every(d=>d.open));e.events.afterprint();assert.deepEqual(e.details.map(d=>d.open),previous);
e.els['[data-theme-toggle]'].handlers.click();assert.equal(e.doc.documentElement.dataset.theme,'dark');e.els['[data-theme-toggle]'].handlers.click();assert.equal(e.doc.documentElement.dataset.theme,'light');
const denied=env('#access',true);denied.flush();denied.els['[data-theme-toggle]'].handlers.click();assert.equal(denied.doc.documentElement.dataset.theme,'dark');
assert.ok(html.includes('prefers-reduced-motion:reduce'));
assert.ok(html.includes('href="page-chrome.css?v=1"'),'Findings uses shared page chrome');
assert.ok(!/<(?:script|link)[^>]+(?:src|href)="https?:/.test(html),'No third-party script or stylesheet dependencies');
console.log('Key findings checks passed: three collections, five stages, ten findings, nineteen source mappings, anchors, legacy links, theme and print state.');
const aiData=JSON.parse(fs.readFileSync(new URL('../data/institutional-research.json',import.meta.url),'utf8'));
const aiContext=vm.createContext({window:{INSTITUTION_DATA:aiData},document:{getElementById(){return null}}});
vm.runInContext(fs.readFileSync(new URL('../dist/ai-findings.js',import.meta.url),'utf8'),aiContext);
const aiStats=aiContext.window.AI_FINDINGS.stats(aiData.clauses);
assert.equal(aiStats.n,94);assert.equal(aiStats.instruments,27);
assert.deepEqual(JSON.parse(JSON.stringify(aiStats.features)),{a:54,e:42,c:13,d:33,b:4});
assert.deepEqual(JSON.parse(JSON.stringify(aiStats.featureCounts)),{0:22,1:26,2:25,3:14,4:7});
assert.equal(aiStats.force['1. Binding law with sanctions'],45);
assert.equal(aiData.clauses.filter(r=>r.Same_As).length,7);
assert.ok(html.includes('ai-findings.js?v=3'));
console.log('AI findings: all 94 clauses, force counts, feature counts and repeat labels verified.');
assert.equal(aiData.instruments.filter(r=>r.Included==='no').length,30);
assert.equal(Object.keys(aiStats.issuer).length,17);
const harmMatrix=aiContext.window.AI_FINDINGS.matrix(aiData.clauses,['Lethal autonomous weapons and military use','Discrimination and fundamental rights','uncertain']);
assert.deepEqual(JSON.parse(JSON.stringify(harmMatrix.map(r=>r.counts))),[[0,2,10,0],[21,11,5,0],[4,2,0,0]]);
assert.ok(!/midterm/i.test(html));
assert.ok(!html.includes('findings-attribution'));
const portable=fs.readFileSync(new URL('../output/key-findings.html',import.meta.url),'utf8');
assert.ok(!portable.includes('src="ai-findings'));
const nearMisses=JSON.parse(fs.readFileSync(new URL('../data/ai-findings-source.json',import.meta.url),'utf8'));
assert.equal(nearMisses.adjacentLanguage.length,38);
assert.ok(html.includes('ai-findings-source.js?v=1'));
const institutionSource=fs.readFileSync(new URL('../data/institutions-findings-source.html',import.meta.url),'utf8');
const expectedScript=institutionSource.match(/<script>([\s\S]*?)<\/script>/)[1]
 .replace('const P=D.profiles,R=D.register;',"const root=document.getElementById('institution-findings');\nconst P=D.profiles,R=D.register;")
 .replace("$('snap').textContent=D.snapshot;",'')
 .replaceAll('document.querySelectorAll(', 'root.querySelectorAll(')
 .replaceAll('document.querySelector(', 'root.querySelector(');
assert.equal(fs.readFileSync(new URL('../dist/institution-findings.js',import.meta.url),'utf8'),expectedScript,'Preserve supplied institution data, descriptions and calculation logic');
assert.ok(!portable.includes('src="institution-findings'));
assert.ok(!portable.includes('href="institution-findings.css'));
assert.ok(fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8').includes("name:'Zhang Yue',email:'zhangyuexp@gmail.com'"));
console.log('Artifact charts: 38 near-misses, 30 exclusions, removed attribution, supplied institutional content and portable assets verified.');
