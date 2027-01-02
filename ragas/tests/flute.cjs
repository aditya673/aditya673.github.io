// Run from the site directory. Exercise the production signal, including
// pitch tracking, register changes, rests, repeats and the fastest tempo.
const assert = require('node:assert/strict');
const path = require('node:path');
const flute = require(path.resolve('js/bansuri.js'));
function project(x, rate, hz, start, end) {
    let re = 0, im = 0;
    for (let i=start; i<end; ++i) {
        const a = 2 * Math.PI * hz * i / rate;
        const window = .5 - .5 * Math.cos(2 * Math.PI * (i-start) / (end-start));
        re += x[i] * Math.cos(a) * window;
        im -= x[i] * Math.sin(a) * window;
    }
    return [Math.atan2(im,re),4*Math.hypot(re,im)/(end-start)];
}
let peak=0, error=0, joins=0, count=0, heldSamples=0, slides=0;
for (const rate of [44100,48000,96000]) {
    const voice=flute.create(rate,874);
    for(const sa of [261.63, 369.99, 493.88]) {
        for(const ratio of [1,16/15,256/243,9/8,10/9,6/5,32/27,5/4,4/3,45/32,3/2,8/5,128/81,5/3,27/16,9/5,16/9,15/8]) {
            for(const oct of [.5,1,2]) {
                const hz=sa*ratio*oct;
                const x=new Float32Array(Math.round(rate*.62));
                const pitch=voice.step(x,{hz},null,.62,false);
                for (let k=1;k<=x.length;++k) assert.equal(pitch(k),hz);
                heldSamples+=x.length;
                const a=Math.round(rate*.10), span=Math.round(rate*.12);
                const [p,level]=project(x,rate,hz,a,a+span);
                const [q]=project(x,rate,hz,3*a,3*a+span);
                const shift=Math.atan2(Math.sin(q-p),Math.cos(q-p))*rate/(4*Math.PI*a);
                const cents=1200*Math.log2((hz+shift)/hz);
                assert.ok(level>.23 && level<.6);
                assert.ok(Math.abs(cents)<.05, hz+' Hz, '+cents+' cents');
                error=Math.max(error, Math.abs(cents));
                assert.ok(Math.abs(x[0])<.001 && Math.abs(x.at(-1))<.001);
                for(const v of x)peak=Math.max(peak,Math.abs(v));
                count++;
            }
        }
    }
    const notes=[147,294,330,367,367,440,550,440,null,367,260,330,220,147].map(hz=>hz?{hz}:null);
    for (const duration of [.30,.44,.65]) {
        let last=0;
        for (const [i,note] of notes.entries()) {
            const x=new Float32Array(Math.round((duration+.045)*rate));
            const next=notes[i+1];
            const pitch=voice.step(x,note,next,duration,true);
            if (note) {
                const end=next?.hz ?? note.hz, dir=Math.sign(end-note.hz);
                const hold=Math.round(duration*rate);
                for(let k=1;k<=hold;++k) assert.equal(pitch(k),note.hz);
                heldSamples+=hold;
                let moving=0;
                for(let k=hold+1;k<=x.length;++k) {
                    if (!dir) assert.equal(pitch(k),note.hz);
                    else {
                        assert.ok(dir*(pitch(k)-pitch(k-1))>=0);
                        if (pitch(k)!==note.hz && pitch(k)!==end) moving++;
                    }
                }
                if (dir) {
                    assert.ok(moving>rate*.01);
                    slides++;
                }
                assert.equal(pitch(x.length),end);
            }
            if(!note)assert.ok(x.every(n=>n===0));
            if(i) {
                assert.ok(Math.abs(x[0]-last)<.14);
                joins++;
            }
            last=x.at(-1);
            for(const v of x)peak=Math.max(peak,Math.abs(v));
        }
    }
    for (let channel=0;channel<2;channel++) {
        const ir=new Float32Array(Math.round(rate*.72));
        flute.room(ir,rate,channel);
        const energy=ir.reduce((sum,x)=>sum+x*x,0);
        assert.ok(energy>.004 && energy<.018);
    }
}
assert.ok(peak<.9);
console.log({notes:count, joins, heldSamples, slides, peak, maxSustainedErrorCents:error});
