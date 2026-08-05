/* ==========================================
   MUSIC.JS - Birthday Melody via Web Audio API
   ========================================== */

const Music = (() => {
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const muteBtn = document.getElementById('mute-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeValue = document.getElementById('volume-value');

    let isPlaying = false;
    let isMuted = false;
    let audioCtx = null;
    let melodyTimeout = null;
    let masterGain = null;

    // Happy Birthday melody
    // [MIDI note, duration in beats]
    const MELODY = [
        [60, 0.5], [60, 0.5], [62, 1], [60, 1], [65, 1], [64, 1.5],
        [60, 0.5], [60, 0.5], [62, 1], [60, 1], [67, 1], [65, 1.5],
        [60, 0.5], [60, 0.5], [72, 1], [69, 1], [65, 1], [64, 1], [62, 1.5],
        [70, 0.5], [70, 0.5], [69, 1], [65, 1], [67, 1], [65, 1.5],
    ];

    function midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    function ensureCtx() {
        if (!audioCtx || audioCtx.state === 'closed') {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioCtx.createGain();
            masterGain.connect(audioCtx.destination);
            console.log('[Music] Created AudioContext');
        }
        return audioCtx;
    }

    function getVolume() {
        if (isMuted) return 0;
        return volumeSlider ? volumeSlider.value / 100 : 0.7;
    }

    // Play a single note with a warm, music-box tone
    function playNote(ctx, freq, startTime, duration, vol) {
        if (vol <= 0) return;

        // Main tone (triangle = warm, music-box)
        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.value = freq;

        // Soft octave-up sine for shimmer
        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.value = freq * 2;

        const g1 = ctx.createGain();
        g1.gain.value = vol * 0.35;
        const g2 = ctx.createGain();
        g2.gain.value = vol * 0.06;

        // ADSR envelope
        const env = ctx.createGain();
        const att = 0.01;
        const dec = duration * 0.25;
        const sus = vol * 0.18;
        const rel = duration * 0.35;

        env.gain.setValueAtTime(0, startTime);
        env.gain.linearRampToValueAtTime(vol * 0.4, startTime + att);
        env.gain.linearRampToValueAtTime(sus, startTime + att + dec);
        env.gain.setValueAtTime(sus, startTime + duration - rel);
        env.gain.linearRampToValueAtTime(0.0001, startTime + duration);

        osc1.connect(g1);
        g1.connect(env);
        osc2.connect(g2);
        g2.connect(env);
        env.connect(masterGain);

        osc1.start(startTime);
        osc1.stop(startTime + duration + 0.1);
        osc2.start(startTime);
        osc2.stop(startTime + duration + 0.1);
    }

    function scheduleLoop() {
        if (!isPlaying) return;

        const ctx = ensureCtx();
        const vol = getVolume();

        if (vol <= 0) {
            melodyTimeout = setTimeout(() => { if (isPlaying) scheduleLoop(); }, 500);
            return;
        }

        if (ctx.state === 'suspended') {
            ctx.resume().then(() => scheduleLoop());
            return;
        }

        const BPM = 130;
        const beatSec = 60 / BPM;
        let t = ctx.currentTime + 0.05;

        MELODY.forEach(([midi, beats]) => {
            const dur = beats * beatSec;
            playNote(ctx, midiToFreq(midi), t, dur * 0.85, vol);
            t += dur;
        });

        const totalBeats = MELODY.reduce((s, n) => s + n[1], 0);
        const totalMs = totalBeats * beatSec * 1000;

        console.log('[Music] Scheduled loop, duration:', (totalMs / 1000).toFixed(1) + 's', 'vol:', vol);

        melodyTimeout = setTimeout(() => {
            if (isPlaying) scheduleLoop();
        }, totalMs + 100);
    }

    async function play() {
        console.log('[Music] play() called');
        try {
            const ctx = ensureCtx();
            if (ctx.state === 'suspended') {
                await ctx.resume();
                console.log('[Music] Resumed context, state:', ctx.state);
            }
            isPlaying = true;
            updateButtons();
            scheduleLoop();
        } catch (e) {
            console.error('[Music] Error:', e);
        }
    }

    function pause() {
        console.log('[Music] pause()');
        if (melodyTimeout) {
            clearTimeout(melodyTimeout);
            melodyTimeout = null;
        }
        if (audioCtx && audioCtx.state === 'running') {
            audioCtx.suspend();
        }
        isPlaying = false;
        updateButtons();
    }

    async function toggleMute() {
        isMuted = !isMuted;
        if (muteBtn) muteBtn.textContent = isMuted ? '🔇' : '🔊';

        if (isMuted) {
            if (melodyTimeout) {
                clearTimeout(melodyTimeout);
                melodyTimeout = null;
            }
        } else if (isPlaying) {
            await play();
        }
    }

    function setVolume(val) {
        const v = parseInt(val);
        if (volumeValue) volumeValue.textContent = v + '%';
    }

    function updateButtons() {
        if (playBtn) playBtn.classList.toggle('active', isPlaying);
        if (pauseBtn) pauseBtn.classList.toggle('active', !isPlaying);
    }

    function init() {
        if (playBtn) playBtn.addEventListener('click', play);
        if (pauseBtn) pauseBtn.addEventListener('click', pause);
        if (muteBtn) muteBtn.addEventListener('click', toggleMute);
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => setVolume(e.target.value));
        }
    }

    function startOnInteraction() {
        if (!isPlaying) play();
    }

    return { init, play, pause, toggleMute, startOnInteraction };
})();
