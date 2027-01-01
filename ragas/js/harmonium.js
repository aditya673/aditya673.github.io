/* हारमोनियम के अभ्यास के लिए स्वरों के अनुपात चुनें।
   raga-data.js (स्वर, राग, श्रुति-स्थान) और i18n.js के बाद चलता है।

   कुंजियों के दो रूप हैं, दोनों हारमोनियम की सफ़ेद-काली कुंजियाँ, और दोनों में हर सप्तक के सभी १२ स्वर:
   • एक लंबी पंक्ति: ३ सप्तक + ऊपरी सा, पन्ने की चौड़ाई के अनुसार नापे हुए (सँकरी स्क्रीन पर खिसकाने की पट्टी)।
   • तीन सप्तक एक साथ: हर सप्तक की अपनी हारमोनियम-पंक्ति (ऊपर तार, बीच में मध्य, नीचे मंद्र), इसलिए सभी कुंजियाँ एक साथ सामने।
   चुने राग के स्वर उभरे रहते हैं, बाकी हल्के; वे फिर भी बजते हैं (चाहें तो «बंद रखें» से रोक सकते हैं)। */
(function () {
    'use strict';
    const byId = id => document.getElementById(id);

    /* ---------- भाषा-पाठ ---------- */
    Object.assign(I18N.hi, {
        hTitle: 'ट्यून्ड हारमोनियम', hSub: 'अभ्यास के लिए स्वर-मिलान चुनें या हर स्वर का अनुपात खुद तय करें।',
        hRagaNone: 'कोई नहीं (सभी कुंजियाँ)', hTuningEt: '१२ समान अंतराल', hTuningCustom: 'अपनी चुनी हुई',
        hHighlight: 'चुने राग के स्वर उभारें', hSoundTitle: 'ध्वनि', hReedLow: 'निचली रीड (16′)', hReedMain: 'मुख्य रीड (8′)',
        hReedDetune: 'दूसरी रीड (8′, हल्की भिन्न)', hReedHigh: 'ऊपरी रीड (4′)', hBellows: 'धौंकनी का दबाव', hVolume: 'ध्वनि का स्तर',
        hDrone: 'ड्रोन', hDroneNote: 'ड्रोन का दूसरा स्वर', hKeysTitle: 'कुंजियाँ', hJump: 'सप्तक पर जाएँ',
        hLayout: 'कुंजियों का रूप', hLayoutPiano: 'एक लंबी पंक्ति', hLayoutStack: 'तीन सप्तक एक साथ',
        hLock: 'राग से बाहर की कुंजियाँ बंद रखें',
        hLayoutHint: '«एक लंबी पंक्ति» में तीनों सप्तक एक कतार में हैं (छोटी स्क्रीन पर खिसकानी पड़ती है)। «तीन सप्तक एक साथ» में हर सप्तक की अपनी हारमोनियम-पंक्ति है, तार ऊपर और मंद्र नीचे, इसलिए सभी कुंजियाँ एक साथ सामने रहती हैं। दोनों में हर सप्तक के सभी १२ स्वर हैं; चुने राग के स्वर उभरे रहते हैं, बाकी हल्के, फिर भी बजते हैं। कई उँगलियों से एक साथ बजाइए; उँगली खिसकाने पर स्वर सरकता है।',
        hLatch: 'टिकाएँ (एक बार दबाएँ तो बजती रहे, फिर दबाएँ तो बंद)', hStopAll: 'सब कुंजियाँ बंद करें',
        hNowEmpty: 'कोई कुंजी नहीं दबी। बजते स्वर और उनकी आवृत्ति यहाँ दिखेंगे।', hScrollLabel: 'कीबोर्ड खिसकाएँ',
        hHint: 'कंप्यूटर कीबोर्ड: A S D F G H J K L ; (सफ़ेद), W E T Y U O P (काली)। 1/2/3 दबाकर मंद्र/मध्य/तार सप्तक चुनें। Esc — सब बंद। तीनों सप्तक कीबोर्ड से एक साथ बजाने के लिए «तीन सप्तक एक साथ» चुनें।',
        hHintStack: 'कंप्यूटर कीबोर्ड, तीनों सप्तक एक साथ और सभी १२ स्वर: अंकों वाली पंक्ति (1 से =) = तार, Q वाली पंक्ति = मध्य, A वाली पंक्ति (Enter सहित) = मंद्र। हर पंक्ति में बाएँ से सा, रे (कोमल), रे, ग (कोमल), ग, म, म (तीव्र), प, ध (कोमल), ध, नि (कोमल), नि; Backspace = ऊपरी सा। अक्षर हर कुंजी पर छपे हैं। Esc — सब बंद।',
        hTableTitle: 'हर स्वर का स्थान',
        hTableIntro: 'इस ऐप में स्वर-मिलान के लिए २२ विकल्प हैं। क्रमांक इस सूची का है। सेंट में अंतर १२ समान अंतराल वाले स्वर-मिलान से है।',
        hColSwara: 'स्वर', hColShruti: 'श्रुति (अनुपात · सेंट · क्रमांक)', hColRatio: 'अनुपात', hColCents: 'सेंट', hColEt: 'समान से अंतर (सेंट)', hColHz: 'आवृत्ति (मध्य, हर्ट्ज़)',
        hEt: 'समान', hReset: 'मूल अनुपात पर लौटें', hCopy: 'ट्यूनिंग चार्ट कॉपी करें', hCopied: 'कॉपी हो गया',
        hOctaveNow: 'कीबोर्ड का सप्तक'
    });
    Object.assign(I18N.en, {
        hTitle: 'Tuned Harmonium', hSub: 'Choose a practice tuning or set your own pitch ratios.',
        hRagaNone: 'None (all keys)', hTuningEt: '12-tone equal temperament', hTuningCustom: 'Custom (my choices)',
        hHighlight: 'Highlight the raga’s swaras', hSoundTitle: 'Sound', hReedLow: 'Lower reed (16′)', hReedMain: 'Main reed (8′)',
        hReedDetune: 'Second reed (8′, slightly detuned)', hReedHigh: 'Upper reed (4′)', hBellows: 'Bellows pressure', hVolume: 'Volume',
        hDrone: 'Drone', hDroneNote: 'Second drone note', hKeysTitle: 'Keys', hJump: 'Jump to octave',
        hLayout: 'Key layout', hLayoutPiano: 'One long row', hLayoutStack: 'Three octaves together',
        hLock: 'Lock keys outside the raga',
        hLayoutHint: '“One long row” puts the three octaves in a single line (on a small screen you scroll along it). “Three octaves together” gives each octave its own harmonium row, taar on top and mandra at the bottom, so every key is in front of you at once. Both have all 12 swaras in every octave; the chosen raga’s swaras stand out and the rest are faded but still sound. Play with several fingers at once; slide a finger to glide between swaras.',
        hLatch: 'Latch (tap to hold a note, tap again to stop)', hStopAll: 'Stop all keys',
        hNowEmpty: 'No keys pressed. Sounding swaras and their frequencies will show here.', hScrollLabel: 'Scroll the keyboard',
        hHint: 'Computer keyboard: A S D F G H J K L ; (white), W E T Y U O P (black). Press 1/2/3 for the mandra/madhya/taar octave. Esc — stop all. To play all three octaves from the keyboard together, choose “Three octaves together”.',
        hHintStack: 'Computer keyboard, all three octaves and all 12 swaras at once: the number row (1 to =) plays taar, the Q row madhya, the A row (with Enter) mandra. Each row runs left to right through Sa, Re, Re, Ga, Ga, Ma, Ma, Pa, Dha, Dha, Ni, Ni (komal then shuddha; check the key itself). Backspace is the top Sa. The letters are printed on every key. Esc — stop all.',
        hTableTitle: 'Pitch of each swara',
        hTableIntro: 'The numbers refer to this app’s 22 pitch choices. The last two columns show the offset from twelve-tone equal temperament and the target frequency.',
        hColSwara: 'Swara', hColShruti: 'Shruti (ratio · cents · #)', hColRatio: 'Ratio', hColCents: 'Cents', hColEt: 'vs equal (cents)', hColHz: 'Frequency (madhya, Hz)',
        hEt: 'Equal', hReset: 'Restore base ratios', hCopy: 'Copy tuning chart', hCopied: 'Copied',
        hOctaveNow: 'Keyboard octave'
    });

    /* ---------- स्वरस्थान-डेटा ---------- */
    const IDS = ['S', 'r', 'R', 'g', 'G', 'm', 'M', 'P', 'd', 'D', 'n', 'N'];
    const SEMI = { S: 0, r: 1, R: 2, g: 3, G: 4, m: 5, M: 6, P: 7, d: 8, D: 9, n: 10, N: 11 };
    // हर स्वर के लिए उपलब्ध श्रुति-स्थान (पाइथागोरीय/शुद्ध अनुपात)।
    const CANDIDATES = {
        S: [1], r: [256 / 243, 16 / 15], R: [10 / 9, 9 / 8], g: [32 / 27, 6 / 5], G: [5 / 4, 81 / 64], m: [4 / 3, 27 / 20],
        M: [45 / 32, 729 / 512], P: [3 / 2], d: [128 / 81, 8 / 5], D: [5 / 3, 27 / 16], n: [16 / 9, 9 / 5], N: [15 / 8, 243 / 128]
    };
    const SHRUTI_LIST = [1, 256 / 243, 16 / 15, 10 / 9, 9 / 8, 32 / 27, 6 / 5, 5 / 4, 81 / 64, 4 / 3, 27 / 20, 45 / 32, 729 / 512,
        3 / 2, 128 / 81, 8 / 5, 5 / 3, 27 / 16, 16 / 9, 9 / 5, 15 / 8, 243 / 128];
    const DRONES = { P: { hi: 'सा – प (पंचम)', en: 'Sa – Pa' }, m: { hi: 'सा – म (मध्यम)', en: 'Sa – Ma' },
        N: { hi: 'सा – शुद्ध नि', en: 'Sa – shuddha Ni' }, n: { hi: 'सा – कोमल नि', en: 'Sa – komal Ni' } };
    const REEDS = [
        { id: 'low', mult: 0.5, gain: 0.55, detune: 0 },
        { id: 'main', mult: 1, gain: 0.9, detune: 0 },
        { id: 'detune', mult: 1, gain: 0.6, detune: 6 },
        { id: 'high', mult: 2, gain: 0.4, detune: 0 }
    ];
    const TOTAL = 37;                                        // कुल कुंजियाँ (३ सप्तक + ऊपरी सा)
    const WHITE_COUNT = 22;                                  // सफ़ेद कुंजियाँ: ३×७ + १
    const WW = 100 / WHITE_COUNT;                            // सफ़ेद कुंजी की चौड़ाई (% में); नाप पन्ने की चौड़ाई के साथ बदलता है
    const BW_PCT = WW * 0.62;                                // काली कुंजी की चौड़ाई (%)
    const WHITE_ORD = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
    const BLACK_AFTER = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };   // काली कुंजी किस सफ़ेद के बाद आती है
    const KEYMAP = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16 };
    // «तीन सप्तक एक साथ» में कीबोर्ड की तीन पंक्तियाँ तीन सप्तकों से मेल खाती हैं (स्क्रीन की तरह: ऊपर तार, बीच में मध्य, नीचे मंद्र)
    // और तीनों एक साथ चालू रहती हैं। हर पंक्ति में ठीक १२ कुंजियाँ हैं, यानी सा से नि तक सभी १२ स्वर (राग कोई भी हो, कुंजी वही रहती है)।
    // अगली सा हर सप्तक की अगली पंक्ति की पहली कुंजी है; सबसे ऊपरी सा के लिए Backspace।
    const STRIPS = {
        2: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
        1: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
        0: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter']
    };
    const TOP_SA = 'Backspace';
    const HINT_TEXT = { Enter: '↵', Backspace: '⌫' };
    const hintText = key => HINT_TEXT[key] || key.toUpperCase();
    const ROW_WHITES = 8;                                    // एक सप्तक-पंक्ति में सफ़ेद कुंजियाँ: ७ + अगली सा
    const RW = 100 / ROW_WHITES;
    const RBW = RW * 0.62;
    const STORAGE = 'swarHarmonium.v1';

    const approx = (a, b) => Math.abs(a - b) < 1e-9;
    const centsOf = ratio => 1200 * Math.log2(ratio);
    const shrutiPos = ratio => { const i = SHRUTI_LIST.findIndex(x => approx(x, ratio)); return i >= 0 ? i + 1 : null; };
    const swaraById = id => SWARAS.find(s => s.id === id);
    const isNarrow = () => Boolean(window.matchMedia && window.matchMedia('(max-width: 700px)').matches);

    const state = {
        scaleIndex: 1, raga: 'none', tuning: 'raga', custom: null, ratios: {}, highlight: true,
        reeds: { low: false, main: true, detune: false, high: false }, bellows: 0.7, volume: 0.8,
        drone: false, droneNote: 'P', octave: 1, layout: 'piano', latch: false, lock: false
    };

    /* ---------- स्वरस्थान की गणना ---------- */
    function computeRatios() {
        const raga = state.raga !== 'none' ? RAGAS[state.raga] : null;
        const out = {};
        SWARAS.forEach(swara => {
            let ratio = swara.ratio;
            if (state.tuning === 'et') ratio = Math.pow(2, SEMI[swara.id] / 12);
            else if (state.tuning === 'raga' && raga && raga.tuning && raga.tuning[swara.id] !== undefined) ratio = raga.tuning[swara.id];
            else if (state.tuning === 'custom' && state.custom && state.custom[swara.id] !== undefined) ratio = state.custom[swara.id];
            out[swara.id] = ratio;
        });
        state.ratios = out;
    }
    const baseFreq = () => SCALES[state.scaleIndex].freq;

    function swaraLabel(swara) {
        const ati = isAti(swara, state.ratios[swara.id]);
        if (swara.id === 'S' || swara.id === 'P') return sym(swara);
        return `${sym(swara)} (${detailText(ati ? 'नीचा कोमल' : swara.detail)})`;
    }
    function isAti(swara, ratio) { return swara.ati !== undefined && approx(ratio, swara.ati); }

    /* ---------- ध्वनि: रीड-ऑर्गन ---------- */
    let ctx = null, master = null, reedWave = null;
    const voices = new Map();
    const droneVoices = [];

    function ensureAudio() {
        if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            const compressor = ctx.createDynamicsCompressor();
            master = ctx.createGain();
            master.gain.value = state.volume;
            master.connect(compressor);
            compressor.connect(ctx.destination);
            // रीड जैसी तरंग: कई हार्मोनिक, धीरे-धीरे घटते हुए।
            reedWave = ctx.createPeriodicWave(new Float32Array(16),
                new Float32Array([0, 1, 0.85, 0.7, 0.55, 0.45, 0.35, 0.28, 0.22, 0.17, 0.13, 0.1, 0.08, 0.06, 0.05, 0.04]));
        }
        if (ctx.state === 'suspended') ctx.resume();
    }

    const cutoff = freq => Math.min(16000, Math.max(900, freq * (2 + state.bellows * 9)));

    function startVoice(freq, level) {
        ensureAudio();
        const t0 = ctx.currentTime;
        const amp = ctx.createGain();
        amp.gain.setValueAtTime(0.0001, t0);
        amp.gain.linearRampToValueAtTime(level, t0 + 0.04);
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = 0.7;
        filter.frequency.value = cutoff(freq);
        const mix = ctx.createGain();
        mix.gain.value = 0.2;
        const active = REEDS.filter(reed => state.reeds[reed.id]);
        const chosen = active.length ? active : REEDS.filter(reed => reed.id === 'main');
        const oscillators = chosen.map(reed => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.setPeriodicWave(reedWave);
            osc.frequency.value = freq * reed.mult;
            osc.detune.value = reed.detune;
            gain.gain.value = reed.gain;
            osc.connect(gain);
            gain.connect(mix);
            osc.start(t0);
            return osc;
        });
        mix.connect(filter);
        filter.connect(amp);
        amp.connect(master);
        return {
            freq, filter,
            stop() {
                const now = ctx.currentTime;
                amp.gain.cancelScheduledValues(now);
                amp.gain.setValueAtTime(amp.gain.value, now);
                amp.gain.setTargetAtTime(0, now, 0.035);
                oscillators.forEach(osc => osc.stop(now + 0.3));
            }
        };
    }

    function refreshBrightness() {
        if (!ctx) return;
        const all = [...voices.values(), ...droneVoices];
        all.forEach(voice => voice.filter.frequency.setTargetAtTime(cutoff(voice.freq), ctx.currentTime, 0.05));
    }

    /* ---------- कुंजियाँ ---------- */
    function keyInfo(index) {
        const octave = Math.floor(index / 12);
        const id = IDS[index % 12];
        return { index, octave, id, swara: swaraById(id), mult: Math.pow(2, octave - 1) };
    }

    const keyEls = new Map();            // कुंजी-क्रमांक → उसके सभी तत्व (दोनों रूपों में, और पंक्ति के अंत की दोहराई सा में)
    const pressedCount = new Map();
    const pointers = new Map();          // उँगली/माउस → उस पर चालू कुंजी
    const held = new Map();              // कंप्यूटर कीबोर्ड का अक्षर → कुंजी

    function ntClass(info) {
        const classes = ['nt'];
        if (info.octave >= 2) classes.push('taar');
        if (info.octave === 0) classes.push('mandra');
        if (info.id === 'M') classes.push('tivra');
        else if (!info.swara.isShuddha) classes.push(isAti(info.swara, state.ratios[info.id]) ? 'ati' : 'komal');
        return classes.join(' ');
    }

    // अभी बज रहे स्वर और उनकी आवृत्ति (ट्यूनर से मिलाने के काम की)।
    function updateNowPlaying() {
        const box = byId('nowPlaying');
        const down = [...pressedCount.entries()].filter(([, count]) => count > 0).map(([index]) => index).sort((a, b) => a - b);
        if (!down.length) { box.innerHTML = `<span class="np-empty">${esc(t('hNowEmpty'))}</span>`; return; }
        box.innerHTML = down.map(index => {
            const info = keyInfo(index);
            const freq = baseFreq() * state.ratios[info.id] * info.mult;
            return `<span class="np-chip"><span class="${ntClass(info)}">${swaraHTML(info.swara)}</span><small>${esc(num(freq.toFixed(1)))} ${esc(t('hz'))}</small></span>`;
        }).join('');
    }

    function setActive(index, on) {
        const count = Math.max(0, (pressedCount.get(index) || 0) + (on ? 1 : -1));
        pressedCount.set(index, count);
        (keyEls.get(index) || []).forEach(el => el.classList.toggle('active', count > 0));
        updateNowPlaying();
    }

    // «राग से बाहर की कुंजियाँ बंद रखें» चालू हो तो चुने राग के बाहर के स्वर नहीं बजते।
    function isLocked(index) {
        if (!state.lock || state.raga === 'none') return false;
        return !RAGAS[state.raga].notes.includes(IDS[index % 12]);
    }

    function pressKey(index, source) {
        const voiceKey = `${index}:${source}`;
        if (voices.has(voiceKey) || isLocked(index)) return;
        const info = keyInfo(index);
        voices.set(voiceKey, startVoice(baseFreq() * state.ratios[info.id] * info.mult, 1));
        setActive(index, true);
    }

    function releaseKey(index, source) {
        const voiceKey = `${index}:${source}`;
        const voice = voices.get(voiceKey);
        if (!voice) return;
        voice.stop();
        voices.delete(voiceKey);
        setActive(index, false);
    }

    function releaseWhere(test) {
        [...voices.keys()].filter(test).forEach(voiceKey => {
            const [index, source] = voiceKey.split(':');
            releaseKey(Number(index), source);
        });
    }
    const stopAll = () => releaseWhere(() => true);
    // खिड़की से ध्यान हटने पर छूटे हुए keyup/pointerup से अटकी कुंजियाँ छोड़ दें (टिकाई हुई नहीं)।
    function releaseTransient() {
        releaseWhere(voiceKey => !voiceKey.endsWith(':latch'));
        pointers.clear();
        held.clear();
    }
    function toggleLatch(index) {
        if (voices.has(`${index}:latch`)) releaseKey(index, 'latch'); else pressKey(index, 'latch');
    }

    function makeKey(index) {
        const el = document.createElement('div');
        el.dataset.index = String(index);
        el.setAttribute('role', 'button');
        el.innerHTML = '<span class="khint" aria-hidden="true"></span><span class="klabel"></span>';
        if (!keyEls.has(index)) keyEls.set(index, []);
        keyEls.get(index).push(el);
        return el;
    }

    // पूरा कीबोर्ड: चौड़ाई % में है, इसलिए कीबोर्ड पन्ने के साथ अपने-आप नपता है।
    function buildPiano() {
        const board = byId('keyboard');
        board.innerHTML = '';
        for (let index = 0; index < TOTAL; index++) {
            const semi = index % 12;
            const octave = Math.floor(index / 12);
            const white = WHITE_ORD[semi] !== undefined;
            const el = makeKey(index, 'piano');
            el.className = `hkey ${white ? 'white' : 'black'}${octave >= 2 ? ' taar' : ''}${octave === 0 ? ' mandra' : ''}`;
            if (white) {
                el.style.left = `${(octave * 7 + WHITE_ORD[semi]) * WW}%`;
                el.style.width = `${WW}%`;
            } else {
                el.style.left = `${(octave * 7 + BLACK_AFTER[semi] + 1) * WW - BW_PCT / 2}%`;
                el.style.width = `${BW_PCT}%`;
            }
            board.appendChild(el);
        }
    }

    // तीन सप्तक एक साथ: हर सप्तक की अपनी हारमोनियम-पंक्ति (७ सफ़ेद + ५ काली कुंजियाँ + अगली सा), ऊपर तार, बीच में मध्य, नीचे मंद्र।
    // पंक्ति के अंत की सफ़ेद कुंजी अगले सप्तक की सा है, ताकि सप्तक पार करते हुए पंक्ति न बदलनी पड़े
    // (वह वही कुंजी है, दोनों साथ जलती हैं)। सभी १२ स्वर हर पंक्ति में हमेशा हैं, राग कोई भी हो।
    function buildStack() {
        const root = byId('stackKeys');
        root.innerHTML = '';
        [2, 1, 0].forEach(octave => {
            const row = document.createElement('div');
            row.className = 'oct-row';
            row.dataset.octave = String(octave);
            const label = document.createElement('span');
            label.className = 'oct-label';
            const board = document.createElement('div');
            board.className = 'oct-board';
            for (let step = 0; step <= 12; step++) {
                const index = octave * 12 + step;
                const info = keyInfo(index);
                const edge = step === 12;
                const white = edge || WHITE_ORD[step] !== undefined;
                const el = makeKey(index);
                el.className = `hkey ${white ? 'white' : 'black'}${info.octave >= 2 ? ' taar' : ''}${info.octave === 0 ? ' mandra' : ''}${edge ? ' edge' : ''}`;
                if (white) {
                    el.style.left = `${(edge ? 7 : WHITE_ORD[step]) * RW}%`;
                    el.style.width = `${RW}%`;
                } else {
                    el.style.left = `${(BLACK_AFTER[step] + 1) * RW - RBW / 2}%`;
                    el.style.width = `${RBW}%`;
                }
                board.appendChild(el);
            }
            row.append(label, board);
            root.appendChild(row);
        });
    }

    // «तीन सप्तक एक साथ» में कुंजी-क्रमांक की कीबोर्ड-कुंजी: पंक्ति सप्तक तय करती है, पंक्ति में स्थान स्वर।
    // पंक्ति के अंत की सा (अगली पंक्ति की पहली कुंजी) को अलग अक्षर नहीं चाहिए; केवल सबसे ऊपरी सा (क्रमांक ३६) को Backspace मिला है।
    function stackHint(index) {
        if (index === TOTAL - 1) return TOP_SA;
        const strip = STRIPS[Math.floor(index / 12)];
        return strip ? strip[index % 12] : undefined;
    }

    // कंप्यूटर कीबोर्ड का अक्षर → कुंजी। «तीन सप्तक एक साथ» में अक्षर की पंक्ति ही सप्तक तय करती है;
    // «एक लंबी पंक्ति» में चुना हुआ सप्तक।
    function pcIndex(key) {
        if (state.layout === 'piano') {
            const offset = KEYMAP[key];
            return offset === undefined ? null : state.octave * 12 + offset;
        }
        if (key === TOP_SA) return TOTAL - 1;
        for (const octave of [0, 1, 2]) {
            const position = STRIPS[octave].indexOf(key);
            if (position >= 0) return octave * 12 + position;
        }
        return null;
    }

    function updateHints() {
        const pianoMap = new Map();
        Object.keys(KEYMAP).forEach(key => { const index = state.octave * 12 + KEYMAP[key]; if (index < TOTAL) pianoMap.set(index, key); });
        keyEls.forEach((els, index) => {
            els.forEach(el => {
                const key = el.closest('#stackKeys') ? stackHint(index) : pianoMap.get(index);
                el.querySelector('.khint').textContent = key ? hintText(key) : '';
            });
        });
    }

    function updateKeyboard() {
        const raga = state.raga !== 'none' ? RAGAS[state.raga] : null;
        keyEls.forEach((els, index) => {
            const info = keyInfo(index);
            const ratio = state.ratios[info.id];
            const ati = isAti(info.swara, ratio);
            const outside = Boolean(raga && !raga.notes.includes(info.id));
            const title = `${swaraLabel(info.swara)} — ${ratioText(ratio)} · ${num(Math.round(centsOf(ratio)))} ${t('cents')}`;
            els.forEach(el => {
                el.classList.toggle('ati', ati);
                el.classList.toggle('dim', outside && state.highlight);          // राग से बाहर: हल्की, पर बजती हैं
                el.classList.toggle('locked', outside && state.lock);            // «बंद रखें» चालू हो तो बिलकुल नहीं बजतीं
                el.classList.toggle('in-raga', Boolean(raga) && !outside);
                el.querySelector('.klabel').innerHTML = swaraHTML(info.swara);
                el.title = title;
                el.setAttribute('aria-label', `${octaveWord(['mandra', 'madhya', 'taar'][Math.min(info.octave, 2)])} ${swaraLabel(info.swara)}`);
            });
        });
        // राग चुना हो तभी उभारने/बंद रखने के विकल्प काम के हैं।
        byId('highlightWrap').hidden = !raga;
        byId('lockWrap').hidden = !raga;
        updateHints();
        updateNowPlaying();
    }

    /* ---------- पूरा कीबोर्ड: खिसकाने की पट्टी और चालू सप्तक का निशान ---------- */
    function syncScrollBar() {
        const scroller = byId('pianoScroll');
        const bar = byId('kbScroll');
        const max = scroller.scrollWidth - scroller.clientWidth;
        bar.hidden = state.layout !== 'piano' || max <= 1;
        if (!bar.hidden) bar.value = String(Math.round(scroller.scrollLeft / max * 1000));
    }

    function updateRangeBar() {
        const first = state.octave * 7;
        const bar = byId('kbRange');
        bar.style.left = `${first * WW}%`;
        bar.style.width = `${Math.min(10, WHITE_COUNT - first) * WW}%`;
    }

    function scrollToOctave(octave, smooth = true) {
        state.octave = octave;
        const scroller = byId('pianoScroll');
        if (state.layout === 'piano' && scroller.scrollTo) {
            const left = Math.max(0, octave * 7 / WHITE_COUNT * byId('pianoInner').offsetWidth - 6);
            scroller.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
        }
        document.querySelectorAll('.octave-btn').forEach(button => button.classList.toggle('active', Number(button.dataset.octave) === octave));
        updateRangeBar();
        updateHints();
    }

    function setLayout(mode, persist = true) {
        state.layout = mode;
        byId('pianoScroll').hidden = mode !== 'piano';
        byId('stackKeys').hidden = mode !== 'stack';
        byId('octaveGroup').hidden = mode !== 'piano';   // «तीन सप्तक एक साथ» में तीनों सप्तक हमेशा चालू हैं
        document.querySelectorAll('.layout-btn').forEach(button => {
            const on = button.dataset.layout === mode;
            button.classList.toggle('active', on);
            button.setAttribute('aria-pressed', String(on));
        });
        byId('keyHint').textContent = t(mode === 'piano' ? 'hHint' : 'hHintStack');
        if (mode === 'piano') scrollToOctave(state.octave, false);
        updateHints();
        syncScrollBar();
        if (persist) saveState();
    }

    /* ---------- ड्रोन ---------- */
    function stopDrone() { droneVoices.splice(0).forEach(voice => voice.stop()); }
    function startDrone() {
        stopDrone();
        if (!state.drone) return;
        const second = state.ratios[state.droneNote];
        droneVoices.push(startVoice(baseFreq() * 0.5, 0.55), startVoice(baseFreq() * second * 0.5, 0.45));
    }

    /* ---------- श्रुति-तालिका ---------- */
    function rowCells(id) {
        const ratio = state.ratios[id];
        const cents = centsOf(ratio);
        const diff = Math.round((cents - SEMI[id] * 100) * 10) / 10;
        const sign = diff > 0 ? '+' : (diff < 0 ? '−' : '');
        const pos = shrutiPos(ratio);
        return {
            ratio: pos ? ratioText(ratio) : ratio.toFixed(4),
            cents: num(cents.toFixed(1)),
            diff: `${sign}${num(Math.abs(diff).toFixed(1))}`,
            hz: num((baseFreq() * ratio).toFixed(2))
        };
    }

    function optionsFor(id) {
        const current = state.ratios[id];
        const semi = SEMI[id];
        const candidates = CANDIDATES[id];
        const matched = candidates.some(r => approx(r, current));
        const options = candidates.map(r =>
            `<option value="${r}"${approx(r, current) ? ' selected' : ''}>${esc(ratioText(r))} · ${esc(num(Math.round(centsOf(r))))} · #${esc(num(shrutiPos(r)))}</option>`);
        if (semi !== 0) {
            options.push(`<option value="et"${!matched ? ' selected' : ''}>${esc(t('hEt'))} · ${esc(num(semi * 100))}</option>`);
        }
        return options.join('');
    }

    function renderTable() {
        const rows = IDS.map(id => {
            const swara = swaraById(id);
            const cells = rowCells(id);
            return `<tr data-id="${id}"><th scope="row">${swaraHTML(swara)}${esc(swaraLabel(swara).slice(sym(swara).length))}</th>`
                + `<td><select class="shruti-select" data-id="${id}" aria-label="${esc(swaraLabel(swara))}">${optionsFor(id)}</select></td>`
                + `<td class="c-ratio">${esc(cells.ratio)}</td><td class="c-cents">${cells.cents}</td>`
                + `<td class="c-diff">${cells.diff}</td><td class="c-hz">${cells.hz}</td></tr>`;
        }).join('');
        byId('shrutiTable').innerHTML = `<thead><tr><th>${esc(t('hColSwara'))}</th><th>${esc(t('hColShruti'))}</th><th>${esc(t('hColRatio'))}</th>`
            + `<th>${esc(t('hColCents'))}</th><th>${esc(t('hColEt'))}</th><th>${esc(t('hColHz'))}</th></tr></thead><tbody>${rows}</tbody>`;
    }

    function updateRow(id) {
        const row = byId('shrutiTable').querySelector(`tr[data-id="${id}"]`);
        if (!row) return;
        const cells = rowCells(id);
        row.querySelector('.c-ratio').textContent = cells.ratio;
        row.querySelector('.c-cents').textContent = cells.cents;
        row.querySelector('.c-diff').textContent = cells.diff;
        row.querySelector('.c-hz').textContent = cells.hz;
    }

    function chartText() {
        const lines = [`Sa = ${baseFreq().toFixed(2)} Hz (${SCALE_EN[state.scaleIndex]})`,
            'swara | ratio | cents above Sa | vs equal temperament (cents) | Hz (madhya)'];
        IDS.forEach(id => {
            const swara = swaraById(id);
            const ratio = state.ratios[id];
            const cents = centsOf(ratio);
            const diff = cents - SEMI[id] * 100;
            const label = (id === 'S' || id === 'P') ? ROMAN[id] : `${ROMAN[id]} (${DETAIL_EN[isAti(swara, ratio) ? 'नीचा कोमल' : swara.detail]})`;
            lines.push(`${label} | ${shrutiPos(ratio) ? ratioText(ratio).replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)) : ratio.toFixed(5)} | ${cents.toFixed(1)} | ${diff >= 0 ? '+' : ''}${diff.toFixed(1)} | ${(baseFreq() * ratio).toFixed(2)}`);
        });
        return lines.join('\n');
    }

    /* ---------- संग्रह ---------- */
    function saveState() {
        try {
            localStorage.setItem(STORAGE, JSON.stringify({
                scaleIndex: state.scaleIndex, raga: state.raga, tuning: state.tuning, custom: state.custom, highlight: state.highlight,
                reeds: state.reeds, bellows: state.bellows, volume: state.volume, droneNote: state.droneNote, layout: state.layout, lock: state.lock
            }));
        } catch (error) { /* ignore */ }
    }
    function loadState() {
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(STORAGE) || '{}') || {}; } catch (error) { saved = {}; }
        if (SCALES[saved.scaleIndex]) state.scaleIndex = saved.scaleIndex;
        if (saved.raga === 'none' || (Object.hasOwn(RAGAS,saved.raga) && saved.raga !== 'all')) state.raga = saved.raga;
        if (['raga', 'standard', 'et', 'custom'].includes(saved.tuning)) state.tuning = saved.tuning;
        if (saved.custom && typeof saved.custom === 'object') state.custom = saved.custom;
        if (typeof saved.highlight === 'boolean') state.highlight = saved.highlight;
        if (saved.reeds && typeof saved.reeds === 'object') REEDS.forEach(r => { if (typeof saved.reeds[r.id] === 'boolean') state.reeds[r.id] = saved.reeds[r.id]; });
        if (typeof saved.bellows === 'number') state.bellows = saved.bellows;
        if (typeof saved.volume === 'number') state.volume = saved.volume;
        if (DRONES[saved.droneNote]) state.droneNote = saved.droneNote;
        if (typeof saved.lock === 'boolean') state.lock = saved.lock;
        // पहली बार: छोटी स्क्रीन पर «तीन सप्तक एक साथ», बड़ी स्क्रीन पर «एक लंबी पंक्ति»। (पुराना नाम 'swara' अब 'stack' है।)
        const savedLayout = saved.layout === 'swara' ? 'stack' : saved.layout;
        state.layout = (savedLayout === 'piano' || savedLayout === 'stack') ? savedLayout : (isNarrow() ? 'stack' : 'piano');
        const forced = new URLSearchParams(location.search).get('r');
        if (forced && Object.hasOwn(RAGAS,forced) && forced !== 'all') { state.raga = forced; if (state.tuning !== 'custom') state.tuning = 'raga'; }
        const params=new URLSearchParams(location.search);
        if(/^(?:[0-9]|1[01])$/.test(params.get('sa')))state.scaleIndex=Number(params.get('sa'));
        if(['raga','standard'].includes(params.get('tune')))state.tuning=params.get('tune');
        if (state.tuning === 'custom' && !state.custom) state.tuning = 'standard';
    }

    /* ---------- भाषा और दृश्य ---------- */
    function buildSelect(select, entries, value) {
        select.innerHTML = '';
        entries.forEach(([val, label]) => {
            const option = document.createElement('option');
            option.value = val;
            option.textContent = label;
            select.appendChild(option);
        });
        select.value = value;
    }

    function applyLanguage() {
        document.documentElement.lang = lang;
        document.title = `${t('hTitle')} — ${t('lab')}`;
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        buildSelect(byId('scaleSelect'), SCALES.map((scale, i) =>
            [String(i), `${lang === 'hi' ? scale.name : SCALE_EN[i]} (${num(scale.freq.toFixed(2))} ${t('hz')})`]), String(state.scaleIndex));
        buildSelect(byId('ragaSelect'), [['none', t('hRagaNone')], ...ragaKeys().filter(k => k !== 'all').map(k => [k, ragaName(k)])], state.raga);
        buildSelect(byId('droneSelect'), Object.keys(DRONES).map(k => [k, DRONES[k][lang]]), state.droneNote);
        byId('tuningSelect').value = state.tuning;
        byId('langToggle').textContent = t('langBtn');
        const octaveIds = ['mandra', 'madhya', 'taar'];
        document.querySelectorAll('.octave-btn').forEach(button => { button.textContent = OCTAVE_WORD[lang][octaveIds[Number(button.dataset.octave)]]; });
        document.querySelectorAll('.oct-row').forEach(row => { row.querySelector('.oct-label').textContent = OCTAVE_WORD[lang][octaveIds[Number(row.dataset.octave)]]; });
        byId('keyHint').textContent = t(state.layout === 'piano' ? 'hHint' : 'hHintStack');
        byId('kbScroll').setAttribute('aria-label', t('hScrollLabel'));
        refreshAll();
    }

    function refreshAll() {
        computeRatios();
        updateKeyboard();
        renderTable();
        startDroneIfOn();
    }
    function startDroneIfOn() { if (state.drone) startDrone(); }

    function setTuning(mode) {
        releaseWhere(()=>true);
        state.tuning = mode;
        byId('tuningSelect').value = mode;
        saveState();
        refreshAll();
    }

    function wire() {
        byId('scaleSelect').addEventListener('change', e => { releaseWhere(()=>true); state.scaleIndex = Number(e.target.value); saveState(); renderTable(); updateNowPlaying(); startDroneIfOn(); });
        byId('ragaSelect').addEventListener('change', e => {
            releaseWhere(()=>true);
            state.raga = e.target.value;
            saveState();
            refreshAll();
        });
        byId('tuningSelect').addEventListener('change', e => setTuning(e.target.value));
        byId('highlightCheck').addEventListener('change', e => { state.highlight = e.target.checked; saveState(); updateKeyboard(); });
        byId('lockCheck').addEventListener('change', e => {
            state.lock = e.target.checked;
            saveState();
            updateKeyboard();
            // अब बंद हुई कुंजियों पर जो स्वर बज रहे हों उन्हें छोड़ दें।
            if (state.lock) releaseWhere(voiceKey => isLocked(Number(voiceKey.split(':')[0])));
        });
        byId('latchCheck').addEventListener('change', e => {
            state.latch = e.target.checked;
            if (!state.latch) releaseWhere(voiceKey => voiceKey.endsWith(':latch'));
        });
        byId('stopAllBtn').addEventListener('click', stopAll);
        document.querySelectorAll('.layout-btn').forEach(button => button.addEventListener('click', () => setLayout(button.dataset.layout)));
        REEDS.forEach(reed => {
            byId('reed-' + reed.id).addEventListener('change', e => { state.reeds[reed.id] = e.target.checked; saveState(); });
        });
        byId('bellows').addEventListener('input', e => { state.bellows = Number(e.target.value); saveState(); refreshBrightness(); });
        byId('volume').addEventListener('input', e => { state.volume = Number(e.target.value); if (master) master.gain.value = state.volume; saveState(); });
        byId('droneBtn').addEventListener('click', () => {
            state.drone = !state.drone;
            byId('droneBtn').classList.toggle('is-on', state.drone);
            byId('droneBtn').setAttribute('aria-pressed', String(state.drone));
            if (state.drone) startDrone(); else stopDrone();
        });
        byId('droneSelect').addEventListener('change', e => { state.droneNote = e.target.value; saveState(); startDroneIfOn(); });
        document.querySelectorAll('.octave-btn').forEach(button => button.addEventListener('click', () => scrollToOctave(Number(button.dataset.octave))));

        byId('shrutiTable').addEventListener('change', e => {
            const select = e.target.closest('.shruti-select');
            if (!select) return;
            const id = select.dataset.id;
            const value = select.value === 'et' ? Math.pow(2, SEMI[id] / 12) : parseFloat(select.value);
            if (state.tuning !== 'custom') { state.custom = Object.assign({}, state.ratios); state.tuning = 'custom'; byId('tuningSelect').value = 'custom'; }
            state.custom[id] = value;
            releaseWhere(()=>true);
            state.ratios[id] = value;
            saveState();
            updateKeyboard();
            updateRow(id);
            startDroneIfOn();
        });
        byId('resetBtn').addEventListener('click', () => setTuning('standard'));
        byId('copyBtn').addEventListener('click', () => {
            const text = chartText();
            const button = byId('copyBtn');
            const done = () => { button.textContent = t('hCopied'); setTimeout(() => { button.textContent = t('hCopy'); }, 1500); };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => window.prompt('', text));
            else window.prompt('', text);
        });
        byId('langToggle').addEventListener('click', () => { setLanguage(lang === 'hi' ? 'en' : 'hi'); applyLanguage(); });

        // माउस से चुनने के बाद चयन-सूची पर ध्यान न अटके, ताकि कंप्यूटर कीबोर्ड तुरंत बजे।
        let selectViaPointer = false;
        document.addEventListener('pointerdown', e => { selectViaPointer = Boolean(e.target.closest && e.target.closest('select')); }, true);
        document.addEventListener('change', e => {
            if (selectViaPointer && e.target.matches && e.target.matches('select')) e.target.blur();
            selectViaPointer = false;
        }, true);
        // बटन को माउस/स्पर्श से दबाने के बाद उस पर ध्यान न अटके, ताकि Enter उस बटन को दोबारा चलाने के बजाय मंद्र सप्तक की कुंजी बजाए।
        // (कीबोर्ड से दबाए गए बटन पर, जहाँ e.detail == 0 होता है, ध्यान बना रहता है और Enter उसी बटन को चलाता है।)
        document.addEventListener('click', e => {
            if (e.detail > 0 && e.target.closest) {
                const control = e.target.closest('button, summary');
                if (control) control.blur();
            }
        });

        /* खिसकाने की पट्टी */
        const scroller = byId('pianoScroll');
        byId('kbScroll').addEventListener('input', e => {
            scroller.scrollLeft = Number(e.target.value) / 1000 * (scroller.scrollWidth - scroller.clientWidth);
        });
        scroller.addEventListener('scroll', syncScrollBar);
        window.addEventListener('resize', syncScrollBar);

        /* माउस/स्पर्श: दबाएँ, खिसकाएँ (ग्लिसांडो), छोड़ें। हर उँगली अलग गिनी जाती है, इसलिए कई स्वर एक साथ बजते हैं। */
        const area = byId('keyboardWrap');
        const keyAt = (x, y) => {
            const el = document.elementFromPoint(x, y);
            const key = el && el.closest ? el.closest('.hkey') : null;
            return key && area.contains(key) ? Number(key.dataset.index) : null;
        };
        area.addEventListener('pointerdown', e => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const index = keyAt(e.clientX, e.clientY);
            if (index === null) return;
            e.preventDefault();
            if (state.latch) { toggleLatch(index); return; }
            pointers.set(e.pointerId, index);
            pressKey(index, 'p' + e.pointerId);
            try { area.setPointerCapture(e.pointerId); } catch (error) { /* ignore */ }
        });
        area.addEventListener('pointermove', e => {
            if (!pointers.has(e.pointerId)) return;
            const index = keyAt(e.clientX, e.clientY);
            const current = pointers.get(e.pointerId);
            if (index === null || index === current) return;
            releaseKey(current, 'p' + e.pointerId);
            pointers.set(e.pointerId, index);
            pressKey(index, 'p' + e.pointerId);
        });
        const end = e => {
            if (!pointers.has(e.pointerId)) return;
            releaseKey(pointers.get(e.pointerId), 'p' + e.pointerId);
            pointers.delete(e.pointerId);
        };
        area.addEventListener('pointerup', end);
        area.addEventListener('pointercancel', end);
        area.addEventListener('contextmenu', e => e.preventDefault());

        /* कंप्यूटर कीबोर्ड */
        // एक अक्षर वाली कुंजियाँ छोटे अक्षर में (Caps Lock/Shift से फ़र्क न पड़े); Enter, Backspace जैसे नाम जस के तस।
        const keyName = e => (e.key.length === 1 ? e.key.toLowerCase() : e.key);
        window.addEventListener('keydown', e => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            // केवल लिखने वाले खाने और चयन-सूची में अक्षर कुंजियाँ न बजें; चेकबॉक्स/स्लाइडर पर ध्यान हो तो भी बजें।
            if (e.target && e.target.matches && e.target.matches('select, textarea, input:not([type="checkbox"]):not([type="range"]):not([type="radio"])')) return;
            if (e.key === 'Escape') { stopAll(); return; }
            if (state.layout === 'piano' && (e.key === '1' || e.key === '2' || e.key === '3')) {
                if (!e.repeat) scrollToOctave(Number(e.key) - 1);
                return;
            }
            const key = keyName(e);
            // Enter मंद्र सप्तक की एक कुंजी भी है, पर जिस बटन/कड़ी पर ध्यान हो उसे चलाना उसका पहला काम है।
            if (key === 'Enter' && e.target && e.target.closest && e.target.closest('button, a, summary')) return;
            const index = pcIndex(key);
            if (index === null || index >= TOTAL) return;
            e.preventDefault();   // ' और / से ब्राउज़र की «त्वरित खोज», Backspace से «पीछे» न जाए
            if (e.repeat) return;
            if (state.latch) { toggleLatch(index); return; }
            if (held.has(key)) return;
            held.set(key, index);
            // हर अक्षर की अपनी आवाज़: दो पंक्तियों की अक्षर-कुंजियाँ एक ही स्वर पर पहुँचें तो भी एक-दूसरे को न काटें।
            pressKey(index, 'kb_' + key);
        });
        window.addEventListener('keyup', e => {
            const key = keyName(e);
            if (!held.has(key)) return;
            releaseKey(held.get(key), 'kb_' + key);
            held.delete(key);
        });
        window.addEventListener('blur', releaseTransient);
        document.addEventListener('visibilitychange', () => { if (document.hidden) releaseTransient(); });
    }

    document.addEventListener('DOMContentLoaded', () => {
        lang = detectLanguage();
        loadState();
        buildPiano();
        buildStack();
        byId('highlightCheck').checked = state.highlight;
        byId('lockCheck').checked = state.lock;
        REEDS.forEach(reed => { byId('reed-' + reed.id).checked = state.reeds[reed.id]; });
        byId('bellows').value = state.bellows;
        byId('volume').value = state.volume;
        wire();
        applyLanguage();
        setLayout(state.layout, false);
        scrollToOctave(1, false);
    });
})();
