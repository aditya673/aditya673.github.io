(() => {
  const key=window.LOCKED_RAGA;
  const parent=Object.hasOwn(PARENTS,key);
  if(!parent&&!Object.hasOwn(GUIDE,key)){location.replace('index.html'); return}
  const raga=RAGAS[key], info=GUIDE[key];
  const {el:byId,tr,icon,clock,when,alt,group,mark,saved,saveLabel}=Lab;
  const SEMI=Object.fromEntries(SWARAS.map((s,i)=>[s.id,i]));
  const odd={round:null,answered:false,score:0,total:0};
  const nxt={round:null,answered:false,score:0,total:0};
  const comparison={
    deshkar:'bhoopali',gujari_todi:'todi',komal_re_asavari:'asavari',dhani:'bhimpalasi',puriya_kalyan:'puriya',ramkali:'bhairav',shuddha_sarang:'brindavani_sarang',madhumad_sarang:'brindavani_sarang',lanka_dahan_sarang:'brindavani_sarang',gaud_sarang:'shuddha_sarang',
    bhairav:'nat_bhairav',nat_bhairav:'bhairav',kirwani:'nat_bhairav',bhimpalasi:'patdeep',patdeep:'bhimpalasi',bhoopali:'shuddha_kalyan',shuddha_kalyan:'bhoopali',malkauns:'chandrakauns',chandrakauns:'malkauns',
    asavari:'jaunpuri',jaunpuri:'asavari',bilawal:'alhaiya_bilawal',alhaiya_bilawal:'bilawal',bairagi_bhairav:'gunkali',gunkali:'bairagi_bhairav',shivranjani:'bhoopali',megh:'brindavani_sarang',brindavani_sarang:'megh',
    madhuvanti:'multani',multani:'madhuvanti',todi:'multani',puriya_dhanashree:'shree',shree:'puriya_dhanashree',bhupal_todi:'vibhas',vibhas:'bhupal_todi',kafi:'bhimpalasi'
  };
  const link=(url,title)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
  const href=k=>'raga.html?r='+encodeURIComponent(k);
  const videos=(COLLECTION[key]?.videos||[]).map(v=>({...v,id:v.id||v.url?.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1]})).filter(v=>/^[\w-]{11}$/.test(v.id||''));

  byId('videoList').addEventListener('error',event=>{
    if(event.target.matches('.video-thumb img'))event.target.closest('.video-thumb').hidden=true;
  },true);
  const incoming=new URLSearchParams(location.search);
  let channel=incoming.get('channel')||'', instrument=incoming.get('instrument')||'', expanded=false;
  const byChannel=byId('listenChannel'), byInstrument=byId('listenInstrument');
  function options(el, rows, value, label){
    el.setAttribute('aria-label',label);
    el.replaceChildren(new Option(label,''),...rows.map(([k,name])=>new Option(name,k)));
    if (rows.some(([k])=>k===value)) el.value=value;
    return el.value;
  }
  byChannel.onchange=()=>{channel=byChannel.value; instrument=''; expanded=false; renderVideos()};
  byInstrument.onchange=()=>{instrument=byInstrument.value; expanded=false; renderVideos()};
  byId('moreVideos').onclick=()=>{expanded=!expanded;renderVideos()};
  function renderVideos(){
    byId('listenSection').hidden=parent;
    if(parent)return;
    byId('listenFilters').hidden=!videos.length;
    channel=options(byChannel,archiveOptions().filter(([id])=>videos.some(v=>inArchive(v,id))),
      channel,tr('All channels','सभी चैनल'));
    const available=videos.filter(v=>inArchive(v,channel));
    const choices=Object.keys(instruments).filter(id=>available.some(v=>v.instrument===id));
    instrument=options(byInstrument, choices.map(id=>[id,instrumentName(id)]),instrument,
      tr('All voices & instruments','गायन और वादन'));
    byInstrument.parentElement.hidden=choices.length<2;
    byChannel.parentElement.hidden=!videos.some(v=>inArchive(v,'both'));
    byId('listenFilters').hidden=byInstrument.parentElement.hidden&&byChannel.parentElement.hidden;
    const list=available.filter(v=>!instrument||v.instrument===instrument);
    const more=byId('moreVideos');
    more.hidden=list.length<=6;
    more.setAttribute('aria-expanded',String(expanded));
    more.textContent=expanded?tr('Show fewer','कम दिखाएँ'):tr('Show all '+list.length+' recordings','सभी '+num(list.length)+' रिकॉर्डिंग दिखाएँ');
    const shown=expanded?list:list.slice(0,6);
    byId('videoList').innerHTML=shown.map(v=>{
      const url='https://www.youtube.com/watch?v='+v.id+(v.start?'&t='+v.start+'s':'');
      const time=v.start?' · '+new Date(v.start*1000).toISOString().slice(11,19):'';
      return '<article class="video-card"><a class="video-thumb" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'" aria-label="'+esc(t('openYT')+' · '+v.artist)+'">'+
        '<img loading="lazy" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt=""><span class="play-badge" aria-hidden="true">▶</span></a><div class="video-meta"><h3>'+esc(tr(v.artist,v.artistHi||v.artist))+'</h3>'+
        '<p class="artist">'+instrumentName(v.instrument)+' · '+esc(ragaName(key))+'</p>'+
        (programmeLabel(v)?'<p class="vnote">'+esc(programmeLabel(v))+'</p>':'')+
        '<p class="vsource">'+(v.listing?link(v.listing,v.source):esc(v.source))+'</p>'+
        link(url,'▶ '+t('openYT')+time)+'</div></article>';
    }).join('');
    const notes=byId('listenNotes');
    notes.textContent=shown.some(v=>v.start)?tr('Times open the selected track in a longer recording.','दिए समय से लंबी रिकॉर्डिंग में चुना हुआ राग खुलेगा।'):'';
    const missing=Object.keys(ARCHIVES).filter(id=>!videos.some(v=>inArchive(v,id)));
    if(missing.length){
      const line=document.createElement('p');
      line.textContent=tr('No verified link yet. Search within ','अभी लिंक की पुष्टि नहीं हुई है। यहाँ खोजें — ');
      line.insertAdjacentHTML('beforeend',missing.map(id=>link(channelSearch(id,key),ARCHIVES[id])).join(' · '));
      notes.append(line);
    }
  }
  function titleBookmark(){
    const b=byId('keep');b.innerHTML='<span>'+(saved.has(key)?t('saved'):tr('Save','सहेजें'))+'</span>';
    b.setAttribute('aria-pressed',saved.has(key));b.setAttribute('aria-label',saveLabel(key));b.title=saveLabel(key);
  }
  function tools(){
    const args=new URLSearchParams({r:key,sa:els.scaleSelect.value,tune:state.tuning});
    byId('trainerLink').href='trainer.html?'+args;
    byId('harmoniumLink').href='harmonium.html?'+args;
  }
  function renderHeader(){
    byId('ragaTitle').textContent=ragaName(key);
    byId('ragaSubtitle').textContent=alt(key);
    byId('ragaSubtitle').lang=tr('hi','en');
    document.title=ragaName(key)+' · '+t('lab');
    tools();
    byId('direction').setAttribute('aria-label',tr('Direction','दिशा'));
    byId('pace').setAttribute('aria-label',tr('Tempo','गति'));
    byId('keep').hidden=parent;
    if(parent){
      byId('facts').textContent=PARENTS[key]?tr('Bhatkhande · Thaat','भातखंडे · थाट'):tr('Additional scale','अतिरिक्त स्वरक्रम');
      byId('cue').textContent=t('parentHelp');
      byId('related').innerHTML=PARENTS[key]?'<a href="index.html?thaat='+PARENTS[key]+'">'+tr('Explore ragas in this thaat','इस थाट के राग देखें')+'</a>':'';
      byId('sourceText').innerHTML=link('https://ragajunglism.org/ragas/thaat/','George Howlett · Thaat');
      return;
    }
    titleBookmark();
    const vs=info.vs.match(/[a-z]'?/gi).map(i=>{
      // Vadi and samvadi sources may name only a degree. Mark a variant only if unambiguous.
      const variants=raga.notes.filter(n=>n.toLowerCase()===i[0].toLowerCase());
      const note=variants.length===1?swaraHTML(SWARAS[SEMI[variants[0]]]):esc(sym(SWARAS[SEMI[i[0]]]));
      return (i.endsWith("'")?tr('Upper ','तार '):'')+note;
    });
    let time=when(key);
    if(['bahar','basant'].includes(key))time+=tr(' · Spring',' · वसंत');
    if(['gaud_malhar','miyan_malhar'].includes(key))time+=tr(' · Monsoon',' · वर्षा ऋतु');
    if(['dhani','bhairavi'].includes(key))time+=tr(' / flexible',' / किसी भी समय');
    const fact=(label,value)=>'<span class="tag">'+label+' '+esc(value)+'</span>';
    const degree=(label,note)=>'<span class="tag">'+label+' '+note+'</span>';
    const thaatKey=parentKeys.find(k=>PARENTS[k]&&PARENTS[k]===info.thaat);
    byId('facts').innerHTML=fact('',time)
      +(thaatKey?'<a href="'+href(thaatKey)+'">'+fact(tr('Thaat','थाट'),group(key))+'</a>':fact(tr('Thaat','थाट'),group(key)))
      +degree(tr('Vadi','वादी'),vs[0])+degree(tr('Samvadi','संवादी'),vs[1])
      +'<a href="#references" id="sourceJump">'+esc(info.source)+'</a>';
    byId('sourceJump').onclick=()=>byId('references').open=true;
    byId('cue').textContent=info[lang];
    const related=[...new Set([comparison[key],...Object.keys(GUIDE).filter(k=>k!==key&&RAGAS[k].notes.join('')===raga.notes.join(''))].filter(Boolean))].slice(0,3);
    byId('related').innerHTML=related.length?'<p>'+tr('Compare with','तुलना करें')+'</p>'+related.map(k=>'<a href="'+href(k)+'">'+esc(ragaName(k))+'</a>').join(''):'';
    const variation={
      adana:tr('SwarGanga includes komal Ga on the way up and places Adana after midnight. Here we follow Tanarang, with Ga only in descent and an earlier night period.','स्वरगंगा में आरोह में भी कोमल ग है और समय मध्यरात्रि के बाद है। यहाँ तानरंग के अनुसार ग केवल अवरोह में है और समय रात्रि का दूसरा प्रहर है।'),
      vachaspati:tr('Tanarang leaves the thaat unassigned. Darbar describes the Carnatic parent scale. The short ascent here follows the Hindustani example in Tanarang.','तानरंग में थाट निर्धारित नहीं है। दरबार में कर्नाटक संगीत के मेल का विवरण है। यहाँ छोटा आरोह तानरंग के हिंदुस्तानी उदाहरण के अनुसार है।'),
      yaman:tr('This ascent includes Pa. Some teachers skip it between tivra Ma and Dha. The exercise follows the line above.','इस आरोह में प है। कुछ परंपराओं में तीव्र म से सीधे ध पर जाते हैं। अभ्यास ऊपर दिए क्रम का है।'),
      jog:tr('Tanarang names Ma as vadi. Howlett highlights shuddha Ga and notes the use of both forms of Ni in earlier versions. The exercises here follow the komal Ni form.','तानरंग के अनुसार म वादी है। हाउलेट शुद्ध ग को प्रमुख मानते हैं और पुराने रूपों में दोनों नि का उल्लेख करते हैं। इस अभ्यास में केवल कोमल नि है।'),
      asavari:tr('This is Shuddh Rishabh Asavari. A separate komal Re form and a form using both Re variants are also documented.','यह शुद्ध ऋषभ आसावरी है। कोमल रे और दोनों रे वाली आसावरी के रूप भी मिलते हैं।'),
      kedar:tr('Here the ascent opens on shuddha Ma, as in the phrases discussed by Howlett and Tanarang. Tanarang also prints an ascent with tivra Ma. Ga is included for its passing use.','यहाँ आरोह में सा के बाद शुद्ध म लिया है। हाउलेट और तानरंग दोनों के दिए वाक्यों में यह प्रयोग मिलता है। तानरंग में तीव्र म का आरोह भी है। ग का स्पर्श होने के कारण उसे अभ्यास में रखा है।'),
      khamaj:tr('Howlett lists a seven-note core. The practice version follows Tanarang and includes shuddha Ni in ascent as well as komal Ni in descent.','हाउलेट सात मुख्य स्वर देते हैं। तानरंग के अनुसार यहाँ आरोह में शुद्ध नि और अवरोह में कोमल नि लिया है।'),
      gorakh_kalyan:tr('Tanarang describes both a Pa-free version and occasional touches of Pa. Howlett includes Pa in the wider set. The exercise uses the first version.','तानरंग में प के बिना और प के हल्के स्पर्श वाले दोनों प्रयोग हैं। हाउलेट प को भी गिनते हैं। इस अभ्यास में प नहीं है।'),
      megh:tr('SwarGanga gives the note pattern and the vadi pair. The monsoon association comes from Howlett.','स्वरक्रम और वादी–संवादी स्वरगंगा के अनुसार हैं। वर्षा ऋतु का उल्लेख हाउलेट के विवरण में है।'),
      chandrakauns:tr('The modern form uses shuddha Ni and komal Dha. Howlett also documents an older form with komal Ni and shuddha Dha.','आधुनिक रूप में शुद्ध नि और कोमल ध हैं। हाउलेट कोमल नि और शुद्ध ध वाले पुराने रूप का भी उल्लेख करते हैं।'),
      basant:tr('Shuddha Ma is included for occasional phrases. Only tivra Ma occurs in the two short outlines.','कुछ वाक्यों में शुद्ध म आने के कारण उसे अभ्यास में रखा है। इन दोनों छोटे क्रमों में केवल तीव्र म है।'),
      maru_bihag:tr('Both forms of Ma occur in performance. The short outline follows Tanarang and uses only tivra Ma.','गायन में दोनों म सुनाई देते हैं। तानरंग के इस छोटे स्वरक्रम में केवल तीव्र म है।'),
      tilak_kamod:tr('The exercise uses shuddha Ni. Tanarang also records the occasional use of komal Ni during descent.','अभ्यास में शुद्ध नि है। तानरंग में कभी-कभी अवरोह में कोमल नि का भी उल्लेख है।')
    }[key];
    byId('sourceText').innerHTML='<p>'+(key==='megh'?tr('The thaat and vadi–samvadi pair follow ','थाट और वादी–संवादी का स्रोत '):tr('The time, thaat and vadi–samvadi pair above follow ','ऊपर दिए गए समय, थाट और वादी–संवादी का स्रोत '))+link(info.url,info.source)+tr('. The vadi is a prominent note and the samvadi its answering note. These choices can vary between teachers.',' है। वादी प्रमुख स्वर है और संवादी उसका सहचर। अलग परंपराओं में इनका चयन अलग हो सकता है।')+'</p>'
      +'<p>'+tr('The two outlines simplify one teaching form. A swara used as a passing touch can be absent from both lines. The buttons include each pitch variant separately. Compare ','ये दोनों क्रम एक प्रचलित रूप के सरल उदाहरण हैं। केवल स्पर्श में आने वाला स्वर इनमें छूट सकता है। बटनों में स्वर के अलग-अलग रूप अलग दिखते हैं। तुलना करें — ')+(info.index?link(info.index,key==='adana'?'SwarGanga · Adana':key==='vachaspati'?'Darbar · Vachaspati':'George Howlett · Hindustani Raga Index'):link(info.url,'Tanarang · Adana'))+(info.also?' · '+link(info.also,'Tanarang'):'')+(key==='yaman'?' · '+link('https://www.swarganga.org/raags/184/yaman','SwarGanga')+' · '+link('https://darbar.org/raga/yaman/','Darbar'):'')+'.</p>'
      +(variation?'<p>'+esc(variation)+'</p>':'')
      +'<p>'+tr('Synthesised notes give pitch targets. Slides, oscillations and phrasing are best heard in performance. For a discussion of intonation, see ','यहाँ कृत्रिम ध्वनि से स्वरस्थान का संकेत मिलता है। मींड, आंदोलन और स्वर का लगाव समझने के लिए गायन या वादन सुनें। स्वरस्थान पर चर्चा के लिए देखें — ')+link('https://doi.org/10.1080/09298215.2013.831109','Rao & Rao (2014), §3.2')+'.</p>';
  }
  function renderNav(){
    const keys=parent?parentKeys:ragaKeys().filter(k=>GUIDE[k]),i=keys.indexOf(key);
    byId('ragaNav').innerHTML=[-1,1].map(d=>{const k=keys[(i+d+keys.length)%keys.length];return '<a href="'+href(k)+'"><small>'+(parent?(d<0?tr('Previous','पिछला'):tr('Next','अगला')):t(d<0?'prevRaga':'nextRaga'))+'</small> · '+esc(ragaName(k))+'</a>'}).join('');
    try{const q=sessionStorage.getItem('raga-list-query');if(q)document.querySelector('.back-link').href='index.html?'+new URLSearchParams(q)}catch{}
  }
  function itemText(i){return (i.mult===2?tr('Upper ','तार '):i.mult===.5?tr('Lower ','मंद्र '):'')+swaraName(i.swara)}
  function playLine(dir){
    if(state.isPlaying)return;
    const p=getPhrases(key), n=p.aaroh.length+1;
    const list=dir==='both'?[...p.aaroh,{swara:null},...p.avaroh]:p[dir];
    const rate=Number(byId('speed').value);
    playItems(list,{noteDuration:.62/rate,gap:.065/rate,legato:true,onNote:i=>highlightPhraseNote(i+(dir==='avaroh'?n:0)),onDone:clearPhraseHighlight});
  }
  document.querySelectorAll('.phrase-play').forEach(b=>b.onclick=()=>playLine(b.dataset.line));
  byId('playBoth').onclick=()=>playLine('both');
  byId('keep').onclick=()=>{mark(key);titleBookmark()};
    const ODD_LENGTH = 6;

    function showScore(id, box) { byId(id).textContent = `${num(box.score)}/${num(box.total)}`; }

    function oddButtons(enabled) {
        byId('oddButtons').innerHTML = Array.from({ length: ODD_LENGTH }, (_, i) =>
            `<button class="pos-btn" type="button" data-i="${i}" aria-label="${esc(t('posWord'))} ${num(i + 1)}"${enabled ? '' : ' disabled'}>${num(i + 1)}</button>`
        ).join('');
    }

    function oddPlay(items) {
        playItems(items, {
            noteDuration: 0.55, gap: 0.05,
            onNote: index => {
                byId('oddButtons').querySelectorAll('.pos-btn').forEach(b => b.classList.toggle('playing', Number(b.dataset.i) === index));
            },
            onDone: () => byId('oddButtons').querySelectorAll('.pos-btn').forEach(b => b.classList.remove('playing'))
        });
    }

    function oddNewRound() {
        if (state.isPlaying) return;
        const inRaga = SWARAS.filter(s => raga.notes.includes(s.id));
        const outside = SWARAS.filter(s => !raga.notes.includes(s.id));
        if (inRaga.length < 2 || outside.length === 0) return;

        let index = Math.floor(Math.random() * inRaga.length);
        const base = [];
        for (let i = 0; i < ODD_LENGTH; i++) {
            if (i > 0) {
                let candidate;
                do { candidate = Math.max(0, Math.min(inRaga.length - 1, index + Math.floor(Math.random() * 5) - 2)); } while (candidate === index);
                index = candidate;
            }
            base.push(inRaga[index]);
        }
        const pos = Math.floor(Math.random() * ODD_LENGTH);
        const right = base[pos];
        // राग से बाहर का सबसे पास का स्वर चुनें, ताकि गलती सुनने लायक हो।
        const distance = s => Math.abs(SEMI[s.id] - SEMI[right.id]);
        const nearest = Math.min(...outside.map(distance));
        const choices = outside.filter(s => distance(s) === nearest);
        const wrong = choices[Math.floor(Math.random() * choices.length)];

        const items = base.map(swara => ({ swara, mult: 1 }));
        items[pos] = { swara: wrong, mult: 1 };
        odd.round = { items, pos, wrong, right };
        odd.answered = false;odd.choice=null;
        oddButtons(true);
        byId('oddFeedback').textContent = '';
        byId('oddFeedback').className = 'feedback';
        byId('oddReplayBtn').disabled = false;
        oddPlay(items);
    }

    function oddAnswer(i) {
        const round = odd.round;
        if (!round || odd.answered || state.isPlaying) return;
        odd.answered = true;
        odd.choice=i;window.refreshDrills();
        odd.total++;
        const ok = i === round.pos;
        if (ok) odd.score++;
        const buttons = byId('oddButtons').querySelectorAll('.pos-btn');
        buttons[round.pos].classList.add('correct');
        if (!ok) buttons[i].classList.add('wrong');
        const feedback = byId('oddFeedback');
        feedback.textContent = t(ok ? 'oddCorrect' : 'oddWrong', { pos: num(round.pos + 1), wrong: swaraName(round.wrong), right: swaraName(round.right) });
        feedback.className = `feedback ${ok ? 'success' : 'error'}`;
        showScore('oddScore', odd);
    }

    /* ---------- अभ्यास 2: आगे कौन-सा स्वर? ---------- */
    function displayNext(){
        const r=nxt.round;
        const feedback=byId('nextFeedback'), choices=byId('nextOptions');
        byId('solution').replaceChildren();
        choices.hidden=!r||nxt.listening;
        feedback.className='feedback';
        if(!r){choices.replaceChildren();feedback.textContent='';return}
        if(nxt.listening){
            choices.replaceChildren();
            feedback.textContent=tr('Listen for the repeating pattern…','दोहराते हुए स्वरक्रम को सुनें…');
            return;
        }
        choices.innerHTML=r.options.map((x,i)=>{
            const status=nxt.answered?(r.target===x?' correct':nxt.choice===i?' wrong':''):'';
            return '<button class="opt-btn'+status+'" data-i="'+i+'" aria-label="'+esc(itemText(x))+'"'+(nxt.answered||state.isPlaying?' disabled':'')+'>'+notationHTML([x],0)+'</button>';
        }).join('');
        if(!nxt.answered){feedback.textContent=t('nextHint');return}
        const ok=r.options[nxt.choice]===r.target;
        feedback.textContent=t(ok?'nextCorrect':'nextWrong',{swara:itemText(r.target)});
        feedback.className='feedback '+(ok?'success':'error');
        byId('solution').innerHTML=r.groups.map(group=>'<span>'+notationHTML(group,0)+'</span>').join(' · ');
    }
    function playNext(){
        if(state.isPlaying||!nxt.round)return;
        const r=nxt.round;
        nxt.listening=!nxt.answered;
        displayNext();
        byId('stopDrill').hidden=false;
        playItems(nxt.answered?r.full:r.prefix,{noteDuration:Number(byId('pace').value),gap:.045,legato:true,onDone(){
            byId('stopDrill').hidden=true;
            nxt.listening=false;
            displayNext();
        }});
    }
    function nextNewRound(){
        if(state.isPlaying)return;
        nxt.round=makeAlankaar(raga.notes,byId('direction').value);
        nxt.answered=false;nxt.choice=null;
        playNext();
    }
    function nextAnswer(i){
        if(!nxt.round||nxt.answered||nxt.listening||state.isPlaying)return;
        nxt.answered=true;nxt.choice=i;nxt.total++;
        if(nxt.round.options[i]===nxt.round.target)nxt.score++;
        showScore('nextScore',nxt);
        playNext();
    }
    byId('stopDrill').onclick=()=>{
        stopSequence();
        if(nxt.listening)nxt.round=null;
        nxt.listening=false;
        byId('stopDrill').hidden=true;
        displayNext();window.refreshDrills();
    };
    window.refreshDrills=()=>{
      byId('direction').disabled=byId('pace').disabled=state.isPlaying;
      for (const [d,id] of [[odd,'odd'],[nxt,'next']]){
        byId(id+'ReplayBtn').disabled=state.isPlaying||!d.round;
        document.querySelectorAll(id==='odd'?'.pos-btn':'.opt-btn').forEach(b=>b.disabled=state.isPlaying||!d.round||d.answered);
      }
    };
    window.clearDrills=()=>{
      for (const [d,id] of [[odd,'odd'],[nxt,'next']]){
        d.round=null;d.answered=false;
        byId(id+'Feedback').textContent='';
      }
      oddButtons(false);nxt.listening=false;byId('stopDrill').hidden=true;displayNext();
      window.refreshDrills();
    };
    function renderAll(){
        renderHeader();renderVideos();renderNav();
        showScore('oddScore',odd);showScore('nextScore',nxt);
        if(!odd.round) oddButtons(false);
        else {
          document.querySelectorAll('.pos-btn').forEach((b,i)=>{b.textContent=num(i+1);b.setAttribute('aria-label',t('posWord')+' '+num(i+1))});
          const r=odd.round;
          if(odd.answered)byId('oddFeedback').textContent=t(odd.choice===r.pos?'oddCorrect':'oddWrong',{pos:num(r.pos+1),wrong:swaraName(r.wrong)});
        }
        displayNext();
        window.refreshDrills();
    }
    window.onLanguageApplied=renderAll;
    [els.scaleSelect,els.tuningSelect].forEach(b=>b.addEventListener('change',()=>{tools();window.clearDrills()}));
    byId('cancelSound').onclick=()=>{stopSequence();resetRound('msgStart');window.clearDrills()};
    byId('resetScoreBtn').addEventListener('click',()=>{
      odd.score=odd.total=nxt.score=nxt.total=0;
      window.clearDrills();showScore('oddScore',odd);showScore('nextScore',nxt);
    });
    document.addEventListener('DOMContentLoaded', () => {
        byId('oddPlayBtn').addEventListener('click', oddNewRound);
        byId('oddReplayBtn').addEventListener('click', () => { if (odd.round && !state.isPlaying) oddPlay(odd.round.items); });
        byId('oddButtons').addEventListener('click', event => {
            const button = event.target.closest('.pos-btn');
            if (button && !button.disabled) oddAnswer(Number(button.dataset.i));
        });
        byId('nextPlayBtn').addEventListener('click', nextNewRound);
        byId('nextReplayBtn').addEventListener('click',playNext);
        byId('nextOptions').addEventListener('click', event => {
            const button = event.target.closest('.opt-btn');
            if (button) nextAnswer(Number(button.dataset.i));
        });
        renderAll();
    });
})();
