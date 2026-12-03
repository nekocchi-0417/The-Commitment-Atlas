export function validateInstitutionalData(D,H){
 const fail=m=>{throw new Error('Institutional data: '+m);};
 const unique=(rows,key,name)=>{if(rows.some(r=>!r[key])||new Set(rows.map(r=>r[key])).size!==rows.length)fail('missing or duplicate '+name);};
 for(const[name,count]of Object.entries(D.meta.expectedCounts))if(D[name]?.length!==count)fail('reviewed count changed for '+name);
 for(const[name,key]of [['orgs','ID'],['profiles','ID'],['clauses','RL_ID'],['evidence','RL_ID'],['instruments','Instrument_ID']])unique(D[name],key,name);
 const orgs=new Set(D.orgs.map(r=>r.ID)),ins=new Set(D.instruments.map(r=>r.Instrument_ID)),clauses=new Set(D.clauses.map(r=>r.RL_ID)),ev=new Set(D.evidence.map(r=>r.RL_ID)),historical=new Set(H.records.map(r=>r.uid));
 for(const r of D.profiles)if(!orgs.has(r.ID))fail('profile without register entry '+r.ID);
 if(D.meta.profileSource?.sheet!=='Dashboard data')fail('unexpected institutional profile source');
 const profileFields=new Set(['row','sheet',...Object.values(D.meta.profileSource.columns)]);
 for(const r of D.profiles){if(r.sheet!=='Dashboard data')fail('profile from excluded source '+r.ID);for(const key of Object.keys(r))if(!profileFields.has(key))fail('unapproved profile field '+key);}
 if(Object.keys(D.editorialSummaries).length)fail('institutional summaries must not reintroduce excluded research');
 for(const r of D.clauses)if(!ins.has(r.Instrument_ID))fail('clause without instrument '+r.RL_ID);
 for(const r of D.orgLinks)if(!orgs.has(r.Org_ID)||!ins.has(r.Instrument_ID))fail('broken source association');
 const pairs=D.orgLinks.map(r=>r.Org_ID+'|'+r.Instrument_ID+'|'+r.Link_Type);if(new Set(pairs).size!==pairs.length)fail('duplicate source association');
 const same=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
 if(!same(D.clauses.filter(r=>!ev.has(r.RL_ID)).map(r=>r.RL_ID),D.meta.knownEvidenceIssues.unmatchedClauses))fail('unacknowledged clause/evidence mismatch');
 if(!same(D.evidence.filter(r=>!clauses.has(r.RL_ID)).map(r=>r.RL_ID),D.meta.knownEvidenceIssues.orphanEvidence))fail('unacknowledged orphan evidence');
 for(const r of D.orgLinks){const calculated=D.clauses.filter(c=>c.Instrument_ID===r.Instrument_ID).length;if(r.N_RedLines!==calculated)fail('stale association count '+r.Instrument_ID);}
 for(const r of D.instruments){const related=D.clauses.filter(c=>c.Instrument_ID===r.Instrument_ID);if(r.N_RedLines!==related.length)fail('stale instrument count '+r.Instrument_ID);if(r.Included!=='yes'&&related.length)fail('excluded instrument has clauses '+r.Instrument_ID);}
 for(const r of D.crosswalk){if(!orgs.has(r.orgId)||!historical.has(r.historicalUid))fail('broken historical relationship');for(const key of ['role','basis','limit','status','historicalSource','historicalLocator'])if(!r[key])fail('missing relationship field '+key);if(r.status!=='Candidate; human review pending')fail('relationship review status changed without schema review');}
 if(new Set(D.crosswalk.map(r=>r.orgId+'|'+r.historicalUid)).size!==D.crosswalk.length)fail('duplicate historical relationship');
 if(D.crosswalk.length!==19)fail('pilot relationship count changed');
 for(const id of Object.keys(D.editorialSummaries))if(!orgs.has(id))fail('summary without institution '+id);
 return {institutions:D.orgs.length,profiles:D.profiles.length,clauses:D.clauses.length,fullEvidenceMatches:D.clauses.filter(r=>ev.has(r.RL_ID)).length,historicalLinks:D.crosswalk.length};
}
