(() => {
  const {el,tr,clock,periods,when,group,alt,mark,saved,saveLabel,icon}=Lab;
  const aliases={bhoopali:'bhoop bhupali bhup भूप',brindavani_sarang:'vrindavani brindabani vrindavani वृंदावनी वृन्दावनी',kirwani:'keeravani kirvani keervani',bageshri:'bageshree',todi:'miyan ki todi miyan todi मियाँ की तोड़ी',darbari:'darbaari kanada दरबारी कान्हडा',bhimpalasi:'bheempalasi bhimpalashi',miyan_malhar:'miyan ki malhar miya malhar मियां मल्हार',jaijaiwanti:'jaijaivanti jayjaywanti',hansadhwani:'hamsadhwani hansdhwani',bairagi_bhairav:'vairagi bairagi',vibhas:'bibhas',purvi:'poorvi',gunkali:'gunakali',asavari:'asawari',alhaiya_bilawal:'alhaiya bilaval',bhupal_todi:'bhupali todi bhoopal todi',desh:'des',patdeep:'patdip',shree:'sri shri',jaunpuri:'jonpuri',lalit:'lalita',kafi:'kaafi',sohini:'sohani',hameer:'hamir',ahir_bhairav:'aheer bhairav',maru_bihag:'marubihag',bihag:'behag',shivranjani:'shivaranjani',shuddha_kalyan:'shuddh kalyan'};
  const keys=Object.keys(GUIDE);
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f\u093c]/g,'').replace(/[\s._()–-]/g,'').toLowerCase().replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u');
  const query=new URLSearchParams(location.search);
  function dropdown(id,opts,first,aria){
    const field=el(id), value=field.options.length?field.value:query.get(id);
    field.setAttribute('aria-label',aria);
    field.replaceChildren(new Option(first,''));
    opts.forEach(([k,v])=>field.add(new Option(v,k)));
    if(value&&[...field.options].some(opt=>opt.value===value))field.value=value;
  }

  Object.assign(aliases,{gaud_sarang:'gaur sarang',shuddha_sarang:'shuddh sarang',chhayanat:'chayanat chhayanut',gujari_todi:'gurjari todi gujiri todi',bhinna_shadja:'kaushik dhwani bhinn shadj',rageshri:'rageshree',pilu:'peelu',komal_re_asavari:'komal rishabh asawari'});
  const byId=el;
  let filter=query.has('parents')?'parents':query.has('saved')?'saved':query.has('videos')?'videos':'all';
  if(location.pathname==='/index.html'||location.pathname==='/') el('portfolio').style.visibility='hidden';
  el('searchInput').value=query.get('q')||'';
  function videosFor(k){
    const choice=el('instrument').value;
    const videos=(COLLECTION[k]?.videos||[]).filter(v=>(!choice||v.instrument===choice)&&inArchive(v,el('channel').value));
    const q=norm(el('searchInput').value);
    if(!q||[RAGAS[k].name,RAGA_EN[k],k,aliases[k]||''].some(x=>norm(x).includes(q)))return videos;
    return videos.filter(v=>[v.artist,v.artistHi||'',v.source,v.alias||'',v.source===ARCHIVES.kn?'कोमल निषाद':''].some(a=>norm(a).includes(q)));
  }
  function matches(k){
    const q=norm(el('searchInput').value);
    const names=[RAGAS[k].name,RAGA_EN[k],k,aliases[k]||''];
    if(Object.hasOwn(PARENTS,k)) return !q||names.some(x=>norm(x).includes(q));
    const videos=videosFor(k),g=GUIDE[k];
    if((filter==='videos'||el('instrument').value||el('channel').value)&&!videos.length)return false;
    if(filter==='saved'&&!saved.has(k))return false;
    if(el('thaat').value&&el('thaat').value!==(g.thaat||'none'))return false;
    const time=Number(el('time').value);
    if(time&&time!==g.time&&!(time===9&&['gaud_malhar','miyan_malhar'].includes(k))&&!(time===10&&['basant','bahar'].includes(k)))return false;
    names.push(...videos.flatMap(v=>[v.artist,v.artistHi||'',v.source,v.alias||'',v.source===ARCHIVES.kn?'कोमल निषाद':'']));
    return !q||names.some(x=>norm(x).includes(q));
  }
    function cardHTML(key) {
        const raga = RAGAS[key];
        const videos = videosFor(key).length;
        const mini = SWARAS.filter(s => raga.notes.includes(s.id)).map(swara => {
            const tuned = raga.tuning && raga.tuning[swara.id] !== undefined;
            const ati = tuned && swara.ati !== undefined && Math.abs(raga.tuning[swara.id] - swara.ati) < 1e-9;
            return `<span class="mini${ati ? ' ati' : ''}">${swaraHTML(swara)}</span>`;
        }).join('');
        const other = lang === 'hi' ? (RAGA_EN[key] || '') : raga.name;
        const tags = (videos ? `<span class="tag has">${esc(t(videos === 1 ? 'cardVideo' : 'cardVideos', { n: num(videos) }))}</span>` : '')
            + (GUIDE[key]?'<span class="tag">'+group(key)+' · '+when(key)+'</span>':'')
            + (saved.has(key)?'<span class="tag">'+t('saved')+'</span>':'')
            + (PHRASES[key] ? `<span class="tag has">${esc(t('cardPhrases'))}</span>` : '');
        const params=new URLSearchParams({r:key});
        if(GUIDE[key]) for(const id of ['channel','instrument'])if(el(id).value)params.set(id,el(id).value);
        return `<a class="raga-card" href="raga.html?${esc(String(params))}">`
            + `<h3>${esc(ragaName(key))}</h3><p class="card-sub">${esc(other)}</p>`
            + `<div class="mini-swaras">${mini}</div><div class="card-badges">${tags}</div></a>`;
    }


  function render(){
    const parents=filter==='parents',q=new URLSearchParams();
    for(const chip of document.querySelectorAll('[data-filter]')){
      const active=chip.dataset.filter===filter;
      chip.classList.toggle('active',active);chip.setAttribute('aria-pressed',active);
    }
    el('parentHelp').hidden=!parents;el('filters').hidden=parents;
    el('searchInput').placeholder=parents?tr('Find a thaat or scale…','थाट या स्वरक्रम खोजें…'):t('searchPlaceholder');
    el('searchInput').setAttribute('aria-label',el('searchInput').placeholder);
    const list=parents?parentKeys.filter(matches):ragaKeys().filter(k=>GUIDE[k]&&matches(k));
    const a=parents?list.filter(k=>PARENTS[k]):list,b=parents?list.filter(k=>!PARENTS[k]):[];
    el('extras').hidden=!b.length;
    el('extras').querySelector('h2').textContent=num(b.length)+tr(' additional scales',' अतिरिक्त स्वरक्रम');
    el('extraGrid').innerHTML=b.map(cardHTML).join('');
    el('ragaGrid').innerHTML=list.length?a.map(cardHTML).join(''):'<p class="empty-note">'+esc(t('noMatch'))+'</p>';
    const count=list.reduce((n,k)=>n+videosFor(k).length,0);
    el('resultCount').textContent=parents?num(a.length)+tr(' thaats · ',' थाट · ')+num(b.length)+tr(' additional scales',' अतिरिक्त स्वरक्रम'):t('countRagas',{n:num(list.length)})+' · '+num(count)+' '+tr(count===1?'recording':'recordings','रिकॉर्डिंग');
    if(el('searchInput').value)q.set('q',el('searchInput').value);
    if(filter!=='all')q.set(filter,'1');
    if(!parents)for(const id of ['time','thaat','instrument','channel'])if(el(id).value)q.set(id,el(id).value);
    try{history.replaceState(null,'',location.pathname+(q.size?'?'+q:''));sessionStorage.setItem('raga-list-query',String(q))}catch{}
  }
  function language(){
    document.documentElement.lang=lang;document.title=t('lab');
    document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
    el('langToggle').textContent=t('langBtn');
    dropdown('thaat',[...Object.values(THAATS).map(pair=>[pair[0],tr(...pair)]),['none',tr('Unassigned','अनिर्धारित')]],tr('All thaats','सभी थाट'),tr('Thaat','थाट'));
    dropdown('channel',archiveOptions(),tr('All channels','सभी चैनल'),tr('Channel','चैनल'));
    dropdown('instrument',Object.keys(instruments).map(k=>[k,instrumentName(k)]),tr('All voices & instruments','गायन और वादन'),tr('Voice or instrument','गायन या वाद्य'));
    dropdown('time',periods[lang].slice(1).map((n,i)=>[i+1,n]),periods[lang][0],tr('Time','समय'));
    render();
  }
  for(const b of document.querySelectorAll('[data-filter]'))b.onclick=()=>{
    if((filter==='parents')!==(b.dataset.filter==='parents'))el('searchInput').value='';
    filter=b.dataset.filter;render()
  };
  el('langToggle').onclick=()=>{setLanguage(tr('hi','en'));language()};
  el('searchInput').oninput=render;
  el('filters').onchange=render;
  el('clearFilters').onclick=()=>{
    for(const id of ['searchInput','instrument','time','thaat','channel'])el(id).value='';
    filter='all';render();
  };
  lang=detectLanguage();language();
})();
