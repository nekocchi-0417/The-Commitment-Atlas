import fs from 'node:fs';
import path from 'node:path';

// Keep the supplied HTML as the authoritative content, data and chart logic.
// Adapt only its standalone page shell, selector scope and responsive styling.
export function buildInstitutionFindings(root) {
  const source=fs.readFileSync(path.join(root,'data/institutions-findings-source.html'),'utf8');
  const prefix='#institution-findings';
  const scopeCSS=css=>{
    let result='',pos=0;
    while(pos<css.length){
      const open=css.indexOf('{',pos);if(open<0)break;
      const selector=css.slice(pos,open).trim();let depth=1,end=open+1;
      for(;end<css.length&&depth;end++){if(css[end]==='{')depth++;else if(css[end]==='}')depth--;}
      const body=css.slice(open+1,end-1);pos=end;
      if(selector.startsWith('@page')||selector.startsWith(':root')||selector.includes('prefers-color-scheme'))continue;
      if(selector.startsWith('@')){result+=selector+'{'+scopeCSS(body)+'}\n';continue;}
      result+=selector.split(',').map(s=>s.trim()==='body'?prefix:prefix+' '+s.trim()).join(',')+'{'+body+'}\n';
    }
    return result;
  };
  const css=[...source.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>scopeCSS(m[1].replace(/\/\*[\s\S]*?\*\//g,''))).join('\n');
  const layout=`
${prefix}{--ghost:color-mix(in srgb,var(--ink) 12%,var(--bg));font:inherit}
${prefix} .wrap{max-width:1280px;padding:0 36px}
${prefix} h2{font-size:clamp(2.2rem,3.3vw,3.25rem)}
${prefix} .venn-sec .two{grid-template-columns:1fr;gap:40px}
${prefix} .venn{justify-content:center;gap:12px}
${prefix} .mx{min-width:740px}
${prefix} .m{overflow-x:auto}
${prefix} table.log{min-width:680px}
${prefix} .mx tr.r:focus-visible{outline:3px solid var(--focus);outline-offset:-3px}
@media(max-width:1000px){${prefix} .hero .two{grid-template-columns:1fr!important;gap:40px!important}}
@media(max-width:800px){${prefix} .wrap{padding:0 24px}${prefix} section{padding:48px 0}${prefix} .circ{width:240px;height:240px;padding:22px}${prefix} .mid{width:70px}}
@media(max-width:650px){${prefix} .venn{flex-direction:column}${prefix} .circ{width:280px;height:280px}}
`;
  let body=source.match(/<body>([\s\S]*?)<script>/)[1].replace(/<style>[\s\S]*?<\/style>/g,'');
  body=body.replace(/<p class="pv">[\s\S]*?<\/p>/,'');
  body=body.replace('<h2>Red lines and enforcement powers','<h2 id="institution-findings-title">Red lines and enforcement powers');
  let script=source.match(/<script>([\s\S]*?)<\/script>/)[1];
  script=script.replace("const P=D.profiles,R=D.register;","const root=document.getElementById('institution-findings');\nconst P=D.profiles,R=D.register;");
  script=script.replace("$('snap').textContent=D.snapshot;",'');
  script=script.replaceAll('document.querySelectorAll(', 'root.querySelectorAll(').replaceAll('document.querySelector(', 'root.querySelector(');
  const dist=path.join(root,'dist');
  fs.writeFileSync(path.join(dist,'institution-findings.css'),css+layout);
  fs.writeFileSync(path.join(dist,'institution-findings.js'),script);
  const file=path.join(dist,'key-findings.html');
  let page=fs.readFileSync(file,'utf8');
  const section=`<section id="institution-findings" class="findings-panel" data-findings-panel tabindex="-1" aria-labelledby="institution-findings-title">${body}</section>`;
  const start=page.indexOf('<section id="institution-findings"');
  const end=page.indexOf('</main>',start);
  if(start<0||end<0)throw Error('Institution findings mount missing');
  page=page.slice(0,start)+section+page.slice(end);
  fs.writeFileSync(file,page);
}
