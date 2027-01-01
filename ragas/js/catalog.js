// Practice inventories and simplified outlines. See guide-data.js for sources.
for(const [key,en,hi,notes,up,down] of [
  ["adana","Adana","अड़ाना","SRgmPdn","S R m P d n S'","S' d n P m P g m R S"],
  ["basant_mukhari","Basant Mukhari","बसंत मुखारी","SrGmPdn","S r G m P d n S'","S' n d P m G r S"],
  ["bhatiyar","Bhatiyar","भटियार","SrGmMPDN","S r S S m m D P S D D N P m P G M D S'","S' r' N D P D N P m P G r S"],
  ["bilaskhani_todi","Bilaskhani Todi","बिलासखानी तोड़ी","SrgmPdn","S r g P d S'","S' r' n d P P d n d m g r r g r S"],
  ["chhayanat","Chhayanat","छायानट","SRGmMPDN","S R G m P D N S'","S' N D P M P D P R G m P m G R S"],
  ["deshkar","Deshkar","देशकार","SRGPD","S R G P D S'","S' D P D G P G R S"],
  ["dhani","Dhani","धानी","SgmPn","S g m P n S'","S' n P m g S"],
  ["gaud_malhar","Gaud Malhar","गौड़ मल्हार","SRGmPDnN","S R G m R P m P D N S'","S' n D n P m G R G S"],
  ["gaud_sarang","Gaud Sarang","गौड़ सारंग","SRGmMPDN","S G R m G D P N D S'","S' N D P M P D P G R m G P R S"],
  ["gujari_todi","Gujari Todi","गूजरी तोड़ी","SrgMdN","S r g M d N S'","S' N d M d M g r g r S"],
  ["jhinjhoti","Jhinjhoti","झिंझोटी","SRGmPDn","S R m P D S'","S' n D P m G R G S"],
  ["jogeshwari","Jogeshwari","जोगेश्वरी","SgGmDn","S G m D n S'","S' n D m G m g S"],
  ["jogiya","Jogiya","जोगिया","SrmPdN","S r m P d S'","S' N d P m m r S"],
  ["jogkauns","Jogkauns","जोगकौंस","SgGmPdnN","S G m d N S'","S' N d P m P d n d P m G m g S"],
  ["bhinna_shadja","Bhinna Shadja","भिन्न षड्ज","SGmDN","S G m D N S'","S' N D m G S"],
  ["komal_re_asavari","Komal Re Asavari","कोमल रे आसावरी","SrgmPdn","S r m P d S'","S' r' n d m P d m g r g r .n .d r S"],
  ["lanka_dahan_sarang","Lanka Dahan Sarang","लंका दहन सारंग","SRgmPDnN","S R m P N S'","S' n D P m P D P g R g R S"],
  ["madhumad_sarang","Madhumad Sarang","मधुमाद सारंग","SRmPn",".n S R m P n S'","S' n P m R S"],
  ["maand","Maand","मांड","SRGmPDN","S R G m P D N P D S'","S' N D P m G R G S"],
  ["nand","Nand","नंद","SRGmMPDN","S G m D P R S G m P N S'","S' D N P D M P G G m D P R S"],
  ["pilu","Pilu","पीलू","SRgGmPdDnN","S G m P N S'","S' n D P m g R S"],
  ["puriya_kalyan","Puriya Kalyan","पूरिया कल्याण","SrGMPDN","S r G M P D N S'","S' N D P M G r G r S"],
  ["rageshri","Rageshri","रागेश्री","SRGmDn","S G m D n S'","S' n D m G m R S"],
  ["ramkali","Ramkali","रामकली","SrGmMPdnN","S r G m P d N S'","S' N d P M P d n d P M P G m r S"],
  ["saraswati","Saraswati","सरस्वती","SRMPDn","S R M P D S'","S' n D P M P M R S"],
  ["shuddha_sarang","Shuddha Sarang","शुद्ध सारंग","SRmMPDN",".N S R M P N S'","S' N D P M P M m R S"],
  ["tilang","Tilang","तिलंग","SGmPnN","S G m P N S'","S' n P m G S"],
  ["vachaspati","Vachaspati","वाचस्पति","SRGMPDn","S G M P n S'","S' n D P M G R S"]
]) {
  RAGAS[key]={name:hi,notes:[...notes]};
  RAGA_EN[key]=en;
  PHRASES[key]=[up,down];
}

// Bhatkhande's ten named thaats within the 32 parent scales.
// Order follows https://ragajunglism.org/ragas/thaat/
const PARENTS = {};
const THAATS = {
  1:['Kalyan','कल्याण'],2:['Marwa','मारवा'],4:['Poorvi','पूर्वी'],8:['Todi','तोड़ी'],
  17:['Bilawal','बिलावल'],20:['Bhairav','भैरव'],25:['Khamaj','खमाज'],
  29:['Kafi','काफ़ी'],31:['Asavari','आसावरी'],32:['Bhairavi','भैरवी']
};
for (let i=0;i<32;i++) {
  const k='scale_'+(i+1), name=THAATS[i+1];
  const notes=['S',i&1?'r':'R',i&4?'g':'G',i&16?'m':'M','P',i&2?'d':'D',i&8?'n':'N'];
  PARENTS[k]=name?.[0] || '';
  RAGAS[k]={name:name?name[1]+' थाट':'स्वरक्रम '+(i+1),notes};
  RAGA_EN[k]=name?name[0]+' thaat':'Scale '+(i+1)+' · '+notes.join('');
  const line=[...notes,"S'"];
  PHRASES[k]=[line.join(' '),line.reverse().join(' ')];
}
const parentKeys=Object.keys(PARENTS).sort((a,b)=>Number(!!PARENTS[b])-Number(!!PARENTS[a]));
