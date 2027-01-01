// Scale-degree exercises. Variants of a note are separate steps in the practice set.
const MOTIFS = [[0,1,2],[0,2,1],[0,1,0],[0,1,2,1],[0,2,1,2],[0,1,2,3],[0,1,0,2],[0,2,1,0]];
function makeAlankaar(notes, direction='either', random=Math.random) {
  const options=SWARAS.filter(s=>notes.includes(s.id)).map(swara=>({swara,mult:1}));
  options.push({swara:SWARAS[0],mult:2});
  const down=direction==='down'||(direction==='either'&&random()<.5);
  const order=down?[...options].reverse():options;
  const motif=MOTIFS[Math.floor(random()*MOTIFS.length)];
  const width=Math.max(...motif)+1;
  const count=Math.min(order.length-width+1,random()<.5?3:4);
  const start=Math.floor(random()*(order.length-width-count+2));
  const groups=Array.from({length:count},(_,i)=>motif.map(j=>order[start+i+j]));
  const full=groups.flatMap((group,i)=>i?[{swara:null},...group]:group);
  return {options,groups,full,prefix:full.slice(0,-1),target:full.at(-1),down};
}
