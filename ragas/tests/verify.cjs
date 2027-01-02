"use strict";
const fs=require('node:fs'), assert=require('node:assert/strict');
const run=f=>fs.readFileSync('js/'+f+'.js','utf8');
const {RAGAS,PHRASES,GUIDE,SCALES,COLLECTION,SWARAS,ATI,RAGA_EN,I18N,ratioText,parentKeys,PARENTS,MOTIFS,makeAlankaar,ragaKeys}=eval(['raga-data','i18n','guide-data','catalog','collection','alankaar'].map(run).join('\n')+'\nlang="en"; ({RAGAS,PHRASES,GUIDE,SCALES,COLLECTION,SWARAS,ATI,RAGA_EN,I18N,ratioText,parentKeys,PARENTS,MOTIFS,makeAlankaar,ragaKeys})');
const keys=Object.keys(GUIDE);
assert.equal(keys.length,85);
const sources=new Set();
const context={pilu:'d',basant:'m',kedar:'G',maru_bihag:'m'};
const ref=JSON.parse(fs.readFileSync(require("node:path").join(__dirname,"reviewed.json"),'utf8'));
for(const k of keys){
 const g=GUIDE[k], r=RAGAS[k];
 assert.equal(r.notes.join(''),ref[k],k);
 assert.ok(g.en && g.hi && g.source && g.vs && g.time && RAGA_EN[k] && r.name,k);
 for (const link of [g.index,g.url].filter(Boolean)) {assert.ok(new URL(link).protocol==='https:');assert.ok(!sources.has(link)||k==='komal_re_asavari',k+link);sources.add(link)}
 assert.equal(PHRASES[k].length,2);
 const used=new Set();
 for (const str of PHRASES[k]){
  const line=str.split(' ');assert.ok(line.length>=3);
  for(const tok of line){
   assert.match(tok,/^(?:[SrRgGmMPdDnN]'?|[.][SrRgGmMPdDnN])$/);
   const j=tok.replace(/[.']/g,'');
   assert.ok(r.notes.includes(j),k+': '+j);used.add(j);
  }
 }
 assert.equal(r.notes.filter(j=>!used.has(j)).join(''),context[k]||'',k);
 assert.equal(new Set(r.notes).size,r.notes.length);
 assert.ok(r.notes.every((j,i)=>r.notes.indexOf(j)===i&&SWARAS.some(w=>w.id===j)));
 assert.ok(PHRASES[k][0].endsWith("S'")&&PHRASES[k][1].startsWith("S'")&&PHRASES[k][1].endsWith("S"));
 for (const j of Object.keys(r.tuning||{}))assert.ok(r.notes.includes(j));
 for(const sw of SWARAS) for(const ratio of [sw.ratio,r.tuning?.[sw.id]??sw.ratio]){
   assert.ok(ratio>=1&&ratio<2);
   const [u,v]=ratioText(ratio).split('/').map(Number);assert.ok(Math.abs(u/v-ratio)<1e-9);
 }
}
assert.equal(ratioText(256/243),'256/243');assert.equal(ratioText(729/512),'729/512');
for (const [i,s] of SCALES.entries()) assert.ok(Math.abs(s.freq-440*2**((i-9)/12))<.00501);
for (const k of ['bhoopali','durga']){
 const r=j=>RAGAS[k].tuning?.[j]??SWARAS.find(s=>s.id===j).ratio;
 assert.ok(Math.abs(r('D')/r('R')-1.5)<1e-10);
}
assert.deepEqual(Object.keys(I18N.hi).sort(),Object.keys(I18N.en).sort());
for (const f of ['raga','index','trainer','harmonium']){
 const html=fs.readFileSync(f+'.html','utf8');
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for (const [,s] of html.matchAll(/(?:src|href)="((?:js|art|css)\/[^"]+)"/g))assert.ok(fs.existsSync(s),s);
 for (const [,s] of html.matchAll(/data-i18n="([^"]+)"/g))if(!(f==='harmonium'&&s.startsWith('h')))assert.ok(I18N.en[s]&&I18N.hi[s],f+' '+s);
 if(f==='trainer'||f==='raga') for(const [,id] of run('swara-app').matchAll(/: \$\('([^']+)'\)/g))assert.ok(ids.includes(id),id);
}

assert.equal(parentKeys.length,32);
assert.equal(new Set(parentKeys.map(k=>RAGAS[k].notes.join(''))).size,32);
assert.equal(parentKeys.filter(k=>PARENTS[k]).length,10);
assert.equal(ragaKeys().length,118);
for (const k of parentKeys)assert.match(RAGAS[k].notes.join(''),/^S[rR][gG][mM]P[dD][nN]$/);
const clips=new Set(), ids=new Set(), instruments={};
for(const [key,c] of Object.entries(COLLECTION)){
  assert.ok(GUIDE[key]);
  for(const v of c.videos){
    const id=v.id||new URL(v.url).searchParams.get('v');
    assert.match(id,/^[a-zA-Z0-9_-]{11}$/);
    assert.ok(v.artist&&v.artistHi&&v.instrument&&v.source);
    assert.ok(!v.start||Number.isInteger(v.start)&&v.start>0);
    instruments[v.instrument]=(instruments[v.instrument]||0)+1;
    const clip=id+'@'+(v.start||0)+'#'+(v.part||0);
    if(v.part)assert.ok(Number.isInteger(v.part)&&v.part>=1&&!v.start);
    assert.ok(!clips.has(clip),'duplicate '+clip);
    ids.add(id);clips.add(clip);
  }
}
assert.equal(clips.size,473);
for(const [name,coverage,uploads] of [['Komal Nishad Classical Music',69,221],['AIR Raagam',71,163]]) {
  const entries = keys.map(k=>(COLLECTION[k]?.videos||[]).filter(v=>v.source===name)).filter(a=>a.length);
  assert.equal(entries.length,coverage);
  assert.equal(new Set(entries.flat().map(v=>v.id)).size,uploads);
}
const requested=keys.filter(k=>COLLECTION[k]?.videos.some(v=>['Komal Nishad Classical Music','AIR Raagam'].includes(v.source)));
assert.equal(requested.length,79);
let rounds=0;
for(const k of [...keys,...parentKeys]){
 for(const direction of ['up','down'])for(const [i,motif] of MOTIFS.entries())for(const choice of [0,.999]){
   const draws=[i/MOTIFS.length,choice,choice];
   const r=makeAlankaar(RAGAS[k].notes,direction,()=>draws.shift());
   assert.ok(r.groups.length>=3);
   assert.equal(r.prefix.length+1,r.full.length);
   assert.equal(r.target,r.full.at(-1));
   assert.equal(r.options.filter(x=>x===r.target).length,1);
   const start=r.options.indexOf(r.groups[0][0]);
   for(const [g,group] of r.groups.entries())for(const [n,item] of group.entries()){
     assert.ok(item&&item.swara);
     assert.equal(r.options.indexOf(item),start+(direction==='up'?1:-1)*(g+motif[n]));
   }
   rounds++;
 }
}
console.log({ragas:keys.length,sources:sources.size,scales:parentKeys.length,recordedRagas:Object.keys(COLLECTION).length,tracks:clips.size,videos:ids.size,instruments,rounds});

// Every visible swara label must use the same marks in both scripts.
const labels = eval(['raga-data','i18n'].map(run).join('\n')+
    '\n(code)=>{lang=code; return SWARAS.map(s=>[s.id,sym(s),swaraHTML(s)])}');
for(const code of ['en','hi']) {
  const notes=labels(code);
  assert.equal(notes.length,12);
  for(const [id,plain,html] of notes) {
    const mark=id==='M'?'tivra':'rgdn'.includes(id)?'komal':'';
    assert.equal(html,mark?`<span class="svara-mark ${mark}">${plain}</span>`:plain);
  }
  assert.ok(I18N[code].legend.includes('|'));
}
