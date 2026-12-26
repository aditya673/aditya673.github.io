/* मेरा संग्रह / My collection
   हर राग के लिए YouTube प्रदर्शन और सुनने के नोट्स यहाँ भरें। राग की कुंजी वही है जो raga-data.js के RAGAS में है
   (जैसे yaman, bhairav, todi, marwa)। नीचे हर कुंजी के लिए यह रूप चलता है:

   yaman: {
       notes: 'इस राग को सुनते समय जो पकड़ में आया, उसके नोट्स (खाली पंक्ति से नया अनुच्छेद)।',
       videos: [
           { url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',   // या केवल id: 'XXXXXXXXXXX'
             title: 'प्रदर्शन का शीर्षक', artist: 'कलाकार', note: 'छोटी टिप्पणी', source: 'स्रोत/चैनल (वैकल्पिक)', start: 0 }   // start सेकंड में (वैकल्पिक)
       ]
   }
*/
/* ── अनुष्टुप भट्टाचार्य के चैनल से ──
   चैनल: https://www.youtube.com/@AnustupBhattacharyyaSitar  (सितार; 2013 से भारतीय शास्त्रीय संगीत)
   नीचे वही वीडियो हैं जिनका राग मैंने चैनल पर दिखे शीर्षक/विवरण से सत्यापित किया है।
   उनके निजी पन्ने (homepages.iitb.ac.in/~bhattacharyya) पर "My Videos" में ये और YouTube वीडियो-ID भी हैं, जिनका राग मैं पहचान नहीं सका;
   राग जानने पर उन्हें संबंधित राग की videos सूची में जोड़ दें:
       TwaJVngpDEI, 8x2AZctC5Ds, purTQRqRvws, nyugnPnMscM, aNoFCpSgRPI, aUlgs8KwO9g, tW-TQgHE7MU, 4BGfCDQzXhA
   चैनल का एक और सत्यापित वीडियो: राग रागेश्री (पं. बलराम पाठक, सितार; तबला पं. महापुरुष मिश्र; AIR अभिलेखागार) — id: T7h0x9k1mFY।
   यह राग अभी रागा लैब में नहीं है; जुड़ने पर इसे वहाँ रखें।  */
const COLLECTION = {
    ahir_bhairav: {
        notes: 'सुबह का राग, जिसमें खमाज (कुछ के अनुसार काफी) और भैरव का मेल माना जाता है। चैनल के विवरण के अनुसार।',
        videos: [
            { id: 'hbrZpAiL_Ls', title: 'Sitar – Raag Ahir Bhairav', artist: 'Anustup Bhattacharyya (sitar) with Raj Bhadra',
              note: 'Ahir Bhairav is a morning raag, a blend of Khamaj (some say Kafi) and Bhairav.',
              source: 'YouTube · Anustup Bhattacharyya' }
        ]
    },
    jog: {
        notes: '',
        videos: [
            { url: 'https://www.youtube.com/watch?v=EFvX7R_CHKk', title: 'Raag Jog', artist: 'Pt. Hariprasad Chaurasia', note: '' }
        ]
    }
};
