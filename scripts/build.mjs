import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildInstitutionFindings} from './build-institution-findings.mjs';
import {validateInstitutionalData} from './validate-institutions.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
buildInstitutionFindings(root);
const aiSource=JSON.parse(fs.readFileSync(path.join(root,'data/ai-findings-source.json'),'utf8'));
if(aiSource.adjacentLanguage.length!==38)throw Error('Expected 38 near-miss records');
fs.writeFileSync(path.join(dist,'ai-findings-source.js'),'window.AI_FINDINGS_SOURCE = '+JSON.stringify(aiSource)+';\n');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/atlas.json'),'utf8'));
const institutional=JSON.parse(fs.readFileSync(path.join(root,'data/institutional-research.json'),'utf8'));
institutional.crosswalk=JSON.parse(fs.readFileSync(path.join(root,'data/historical-institution-links.json'),'utf8')).links;
const institutionalCounts=validateInstitutionalData(institutional,data);
const historicalSource=JSON.parse(fs.readFileSync(path.join(root,'data/historical-source-2026-12-10.json'),'utf8'));
const allowedSectors=data.meta.expectedSectors;
if(data.records.length!==43||historicalSource.rows.length!==43||data.sectors.length!==7)throw new Error('Historical tracker coverage changed; review the source import.');
if(new Set(data.records.map(r=>r.uid)).size!==43||new Set(data.records.map(r=>r.id)).size!==43)throw new Error('Duplicate historical identity.');
if(data.records.some(r=>!allowedSectors.includes(r.sector)))throw new Error('Unmapped historical sector.');
for(const row of historicalSource.rows){
 const record=data.records.find(r=>r.uid===row.uid);
 if(!record||record.id!==row.id||record.sourceRow!==row.row)throw new Error('Historical source identity mismatch');
 for(const key of Object.keys(historicalSource.columns))if(record[key]!==row.values[key]||record.raw[key]!==row.values[key])throw new Error('Historical source field mismatch: '+row.uid+' '+key);
}
for(const s of data.sectors){
  if(s.count!==data.records.filter(r=>r.sector===s.id).length)throw new Error('Incorrect sector count: '+s.id);
  for(const uid of [...s.refs,...s.featured])if(!data.records.some(r=>r.uid===uid&&r.sector===s.id))throw new Error('Unresolved sector reference: '+uid);
}
for(const l of data.lessons){
  for(const uid of l.refs)if(!data.records.some(r=>r.uid===uid))throw new Error('Unresolved lesson reference: '+uid);
  if(l.sectors.some(id=>!allowedSectors.includes(id)))throw new Error('Out-of-scope lesson sector.');
}
for(const m of data.milestones)if(!allowedSectors.includes(m.sector)||!m.linkedRecordUids?.length)throw new Error('Out-of-scope or unsupported milestone.');
for(const m of data.milestones)for(const uid of m.linkedRecordUids||[])if(!data.records.some(r=>r.uid===uid))throw new Error('Unresolved milestone reference: '+uid);
const safeScript=s=>s.replace(/<\/script/gi,'<\\/script');
fs.writeFileSync(path.join(dist,'data.js'),'window.ATLAS_DATA = '+JSON.stringify(data)+';\n');
fs.writeFileSync(path.join(dist,'atlas-data.json'),JSON.stringify(data,null,2));
fs.writeFileSync(path.join(dist,'institutional-data.js'),'window.INSTITUTION_DATA = '+JSON.stringify(institutional)+';\n');
fs.writeFileSync(path.join(dist,'institutional-data.json'),JSON.stringify(institutional,null,2));
const inlinePageChrome=html=>html.replace('<link rel="stylesheet" href="page-chrome.css?v=1">','<style>\n'+fs.readFileSync(path.join(dist,'page-chrome.css'),'utf8')+'\n</style>');
let html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
html=inlinePageChrome(html);
html=html.replace('<link rel="stylesheet" href="styles.css?v=2.6.24">','<style>\n'+fs.readFileSync(path.join(dist,'styles.css'),'utf8')+'\n</style>');
html=html.replace('<script src="data.js?v=2.8.1" defer></script>','').replace('<script src="app.js?v=2.8.11" defer></script>','');
html=html.replace('<script src="institutional-data.js?v=2.8.1" defer></script>','');
// Embed team photos in the portable HTML while keeping separate assets on the hosted site.
const inlinePortraits=code=>code.replace(/photo:"(assets\/portraits\/[^"]+)"/g,(_,asset)=>{
  const mime={'.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png'}[path.extname(asset).toLowerCase()];
  if(!mime||asset.includes('..'))throw new Error('Unsupported portrait asset: '+asset);
  return 'photo:'+JSON.stringify('data:'+mime+';base64,'+fs.readFileSync(path.join(dist,asset)).toString('base64'));
});
html=html.replace('</body>','<script>\n'+['data.js','institutional-data.js','app.js'].map(f=>safeScript(inlinePortraits(fs.readFileSync(path.join(dist,f),'utf8')))).join('\n')+'\n</script>\n</body>');
fs.mkdirSync(path.join(root,'output'),{recursive:true});
fs.writeFileSync(path.join(root,'output/red-lines-observatory.html'),html);
console.log(`Built Red Lines Observatory: ${data.records.length} historical provisions, ${institutional.clauses.length} AI clauses and ${institutional.profiles.length} institutional studies.`);
console.log('Institutional collection:',institutionalCounts);



// Preserve both pages in the portable build, including links back to its dashboard.
const findings=fs.readFileSync(path.join(dist,'key-findings.html'),'utf8');
fs.writeFileSync(path.join(root,'output/key-findings.html'),inlinePageChrome(findings).replace('<link rel="stylesheet" href="ai-findings.css?v=3">','<style>'+fs.readFileSync(path.join(dist,'ai-findings.css'),'utf8')+'</style>').replace('<script src="institutional-data.js?v=2.8.1" defer></script>','<script>'+safeScript(fs.readFileSync(path.join(dist,'institutional-data.js'),'utf8'))+'</script>').replace('<script src="ai-findings.js?v=4" defer></script>','<script>'+safeScript(fs.readFileSync(path.join(dist,'ai-findings.js'),'utf8'))+'</script>').replace('<link rel="stylesheet" href="institution-findings.css?v=1">','<style>'+fs.readFileSync(path.join(dist,'institution-findings.css'),'utf8')+'</style>').replace('<script src="institution-findings.js?v=1" defer></script>','<script>'+safeScript(fs.readFileSync(path.join(dist,'institution-findings.js'),'utf8'))+'</script>').replace('<script src="ai-findings-source.js?v=1" defer></script>','<script>'+safeScript(fs.readFileSync(path.join(dist,'ai-findings-source.js'),'utf8'))+'</script>').replaceAll('./index.html#','./red-lines-observatory.html#'));

