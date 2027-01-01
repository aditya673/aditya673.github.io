// Shared navigation, pitch labels and local bookmarks.
const Lab = (() => {
  const icons = {
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M19 5l-1.6 1.6M5 19l1.6-1.6"/>',
    sunrise:'<path d="M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 3v2m7 2-1.5 1.5M5 7l1.5 1.5M2 13h1m18 0h1"/>',
    moon:'<path d="M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z"/><path d="M17 3v5m-2.5-2.5h5"/>',
    cloud:'<path d="M7 15H6a4 4 0 1 1 0-8 6 6 0 0 1 11.6 1A3.5 3.5 0 1 1 18 15H9M8 18l-1 3m6-3-1 3m6-3-1 3"/>',
    play:'<path fill="currentColor" stroke="none" d="M6 4q0-2 2-1l13 8q1.6 1 0 2L8 21q-2 1-2-1z"/>',
    stop:'<rect fill="currentColor" x="5" y="5" width="14" height="14" rx="1"/>',
    sound:'<path d="M2 10v4m5-9v14m5-17v20m5-16v12m5-9v6"/>',
    headphones:'<path d="M3 15v-3a9 9 0 1 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
    piano:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M7 13v6m5-6v6m5-6v6M6 5v7h2V5m8 0v7h2V5"/>',
    video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/>'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  const el = id => document.getElementById(id);
  const tr = (en,hi) => lang === 'hi' ? hi : en;
  const periods = {
    en:['All times','Morning','Late morning','Afternoon','Late afternoon','Evening','Night','Late night','Before dawn','Monsoon','Spring'],
    hi:['सभी समय','सुबह','पूर्वाह्न','दोपहर','अपराह्न','संध्या','रात्रि','मध्यरात्रि','भोर से पहले','वर्षा ऋतु','वसंत']
  };
  const when = k => periods[lang][GUIDE[k].time];
  const clock = k => icon(['','sunrise','sun','sun','sunrise','sunrise','moon','moon','moon','cloud'][GUIDE[k].time]);
  const group = k => {
    const th = GUIDE[k].thaat;
    if(!th) return tr('Unassigned','अनिर्धारित');
    return lang==='en' ? th : ({Bilawal:'बिलावल',Asavari:'आसावरी',Bhairav:'भैरव',Bhairavi:'भैरवी',Kalyan:'कल्याण',Khamaj:'खमाज',Kafi:'काफी',Poorvi:'पूर्वी',Todi:'तोड़ी',Marwa:'मारवा'})[th];
  };
  const alt = k => tr(RAGAS[k].name,RAGA_EN[k]);
  const savedKey='raga-lab.stars.1';
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem(savedKey)||'[]')); } catch {}
  const mark = k => {
    if (saved.has(k)) saved.delete(k); else saved.add(k);
    try {localStorage.setItem(savedKey,JSON.stringify([...saved]));} catch {}
  };
  const saveLabel = k => (saved.has(k)?tr('Remove bookmark','संग्रह से हटाएँ'):tr('Bookmark','सहेजें'))+' · '+ragaName(k);
  return {el,tr,icon,clock,periods,when,group,alt,mark,saved,saveLabel};
})();
