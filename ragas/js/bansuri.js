// A continuous flute voice. The same renderer runs in the browser and in the
// offline checks. All pitch inputs are in Hz, after applying the raga tuning.
const Bansuri = (() => {
    const tau = 2 * Math.PI;
    const clamp = x => Math.min(1, Math.max(0, x));
    function ease(x) {
        x = clamp(x);
        return x * x * (3 - 2 * x);
    }

    // Two-pole bandpass for the jet and the air ringing in the bore.
    function resonance(rate) {
        let a = 0, b = 0, c = 0, u = 0, v = 0, last = 0, older = 0;
        return {
            tune(hz, q) {
                const w = tau * Math.min(.43, hz / rate);
                const alpha = Math.sin(w) / (2 * q);
                a = alpha / (1 + alpha);
                b = 2 * Math.cos(w) / (1 + alpha);
                c = (alpha - 1) / (1 + alpha);
            },
            process(x) {
                const y = a * (x - older) + b * u + c * v;
                older = last; last = x; v = u; u = y;
                return y;
            }
        };
    }

    function create(rate, seed = Math.floor(Math.random() * 4294967296)) {
        // Continuous noise across fingering changes. A seed also allows
        // click, tuning and headroom checks to be repeated offline.
        let rng = seed >>> 0 || 1;
        function noise() {
            rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5;
            return rng / 2147483648;
        }
        const bore = resonance(rate), upper = resonance(rate), air = resonance(rate);
        const lip = resonance(rate), edgeBand = resonance(rate), reject = resonance(rate);
        lip.tune(1080, 1.45);
        edgeBand.tune(4270, 1.3);
        let phase = 0, pulse = noise() * Math.PI, pressure = 0, turbulence = 0;
        let noteIndex = 0, previous = null, gain = 0, hiss = 0;
        let h2 = 0, h3 = 0, h4 = 0, h5 = 0, h6 = 0;
        const block = Math.max(8, Math.round(.001 * rate));
        const shade = noise() * .05;
        let slow = 0, expression = 0;

        // Each step includes the space before the next beat. Linked steps
        // share oscillator phase, airflow and filter memory. Rests break the
        // connection and are always silent in the dry signal.
        function step(out, note, next, seconds, link) {
            if (!note) {
                out.fill(0);
                previous = null;
                noteIndex = 0;
                return;
            }
            const hz = note.hz, length = out.length / rate;
            const from = previous || hz;
            const distance = Math.abs(12 * Math.log2(hz / from));
            const connected = !!previous;
            const repeated = connected && distance < .01;
            const outgoing = link && !!next;
            const fast = ease((.56 - seconds) / .26);
            const attack = Math.min(seconds * .22, .061 + .013 * noise());
            const release = Math.min(seconds * .32, .142 + .022 * noise());
            const accent = (noteIndex === 0 ? 1.03 : 1) * (1 + .045 * noise());
            const nextDistance = outgoing ? Math.abs(12 * Math.log2(next.hz / hz)) : 0;
            const dip = d => d < .01 ? .84 : .23 + .48 * ease((d - 2) / 4) + .09 * fast;
            const startDip = dip(distance), endDip = dip(nextDistance);
            // The entire written duration is a fixed pitch. Spend only the gap
            // on meend, landing on the next target before its first sample.
            const gap = Math.max(0, out.length - Math.round(seconds * rate));
            const jump = ease((nextDistance - 2) / 4);
            const glide = outgoing && next.hz !== hz
                ? Math.min(gap, Math.round(rate * (.059 + .006 * noise()) * (1 - .55 * jump) * (1 - .26 * fast)))
                : 0;
            const start = out.length - glide;
            const interval = glide ? Math.log2(next.hz / hz) : 0;
            const pitchAt = i => i <= start ? hz : i >= out.length ? next.hz
                : hz * Math.pow(2, interval * ease((i - start) / glide));
            const pulseRate = 4.65 + .38 * noise();
            const toneStart = connected ? 0 : .014;
            const phraseShape = .5 + noise() * .22;
            let control = 0;
            for (let i = 0; i < out.length; i += block) {
                const n = Math.min(block, out.length - i);
                const t = (i + n) / rate;
                const dt = n / rate;
                slow += .008 * (noise() - slow);
                pressure += .027 * (noise() - pressure);
                turbulence += .19 * (noise() - turbulence);
                pulse += tau * dt * (pulseRate + .85 * pressure + 2.8 * slow);
                const motion = Math.sin(pulse) + .16 * Math.sin(2 * pulse + .7);
                const sustain = ease((t - .17) / .32) * (1 - ease((t - seconds + .11) / .11));
                const freq = pitchAt(i + n);
                const high = ease(Math.log2(freq / 235) / 2.25);
                const low = 1 - ease((freq - 140) / 260);
                const open = connected ? 1 - startDip * (1 - ease(t / .043)) : ease((t - toneStart) / attack);
                const close = outgoing ? 1 - endDip * ease((t - length + .029) / .029)
                    : 1 - ease((t - seconds + release) / release);
                const onsetAir = connected ? (repeated ? .45 : .1) : 1;
                const puff = onsetAir * Math.exp(-t / .043);
                // A small bloom after a fingering change, followed by a
                // quieter end of breath. Air continues between joined notes.
                const bloom = ease(t / .085) * (1 - ease((t - .085) / .18));
                const taper = ease((t / seconds - phraseShape) / (1 - phraseShape));
                expression += .024 * (slow * 1.1 - expression);
                const push = accent * (1 + expression + .21 * pressure + .024 * turbulence +
                    .046 * sustain * motion + .073 * bloom - (outgoing ? .035 : .12) * taper);
                const strength = open * close * push;
                const edge = clamp(.63 * strength + .13 * high + .24 * puff + shade + .25 * pressure);
                const colour = .88 + .12 * Math.sin(6.5 * Math.log2(freq / 261.63) + .8);
                // Higher partials bloom as the jet settles and fade first on
                // release. Their balance also changes through the registers.
                const peak = (.38 + .045 * low - .11 * high) * strength * (1 + .07 * puff);
                const bright = edge * edge * colour * (1 + .26 * Math.sin(pulse + .55) * sustain);
                const limit = k => ease((.47 - k * freq / rate) / .12);
                const a2 = (.052 + .235 * bright + .054 * low) * (1 - .39 * high) * limit(2);
                const a3 = (.037 + .24 * bright + .053 * low) * (1 - .68 * high) * limit(3);
                const a4 = .108 * bright * (1 - .72 * high) * limit(4);
                const a5 = .086 * bright * (1 - .76 * high) * limit(5);
                const a6 = .04 * bright * (1 - .81 * high) * limit(6);
                const wind = (connected ? 1 : ease(t / .014)) *
                    (outgoing ? 1 : 1 - ease((t - seconds + release * .7) / (release * .7))) *
                    (.059 + .14 * puff + .015 * high + .014 * taper) * push;
                bore.tune(2 * freq, 13);
                upper.tune(3 * freq, 8);
                air.tune(1290 + 1.52 * freq, 1.5);
                reject.tune(freq, 2.4);
                if (!i && !connected) gain = hiss = 0;
                const dg = (peak - gain) / n, dh = (wind - hiss) / n;
                const d2 = (a2 - h2) / n, d3 = (a3 - h3) / n, d4 = (a4 - h4) / n;
                const d5 = (a5 - h5) / n, d6 = (a6 - h6) / n;
                for (let j = 0; j < n; ++j) {
                    gain += dg; hiss += dh;
                    h2 += d2; h3 += d3; h4 += d4; h5 += d5; h6 += d6;
                    phase += tau * pitchAt(control + 1) / rate;
                    if (phase > tau) phase -= tau;
                    const s = Math.sin(phase), c = Math.cos(phase);
                    const s2 = 2 * s * c, c2 = 1 - 2 * s * s;
                    const s3 = 2 * c * s2 - s, s4 = 2 * c2 * s2, s5 = 2 * c * s4 - s3;
                    const tone = s + h2 * (.8 * s2 + .6 * c2) + h3 * s3 - h4 * s4 +
                        h5 * s5 + h6 * (2 * c * s5 - s4);
                    const white = noise();
                    const jet = .54 * air.process(white) + 2.25 * bore.process(white) +
                        1.06 * upper.process(white) + .40 * lip.process(white) + .18 * edgeBand.process(white);
                    // Keep the breath out of the fundamental's frequency band.
                    const breath = jet * (.94 + .42 * s);
                    out[control++] = gain * tone + hiss * (breath - reject.process(breath));
                }
            }
            previous = outgoing ? hz : null;
            noteIndex = outgoing ? noteIndex + 1 : 0;
            return pitchAt; // Allow tests to inspect the oscillator input without estimating it from noise.
        }
        return {step};
    }
    // A few quiet, asymmetric early reflections and a damped diffuse tail.
    // The direct sound stays centred. Normalize the wet impulse ourselves.
    function room(out, rate, channel) {
        let seed = channel ? 293913 : 628729, lp = 0, energy = 0;
        const alpha = 1 - Math.exp(-tau * 4100 / rate);
        for (let i = 0; i < out.length; ++i) {
            const t = i / rate;
            seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
            lp += alpha * (seed / 2147483648 - 1 - lp);
            out[i] = ease((t - .021) / .034) * Math.exp(-10.5 * t) * lp;
            energy += out[i] * out[i];
        }
        const scale = .072 / Math.sqrt(energy);
        for (let i = 0; i < out.length; ++i) out[i] *= scale;
        const delays = channel ? [.0148, .021, .029, .047] : [.0114, .0183, .036, .041];
        delays.forEach((t, i) => {
            const index = Math.round(t * rate);
            const gain = [.075, -.051, .039, -.028][i];
            for (let j = 0; j < 6; j++) out[index + j] += gain * [1, 5, 10, 10, 5, 1][j] / 32;
        });
    }
    return {create, room};
})();
if (typeof module !== 'undefined') module.exports = Bansuri;
