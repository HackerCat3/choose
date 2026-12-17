// Lightweight 8-bit Web Audio API synthesizer (no external audio files needed)
window.ArcadeAudio = (() => {
  let ctx = null;
  let enabled = true;
  let lastBlipTime = 0;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'square', gainVal = 0.05, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const startAt = c.currentTime + delay;
    const stopAt = startAt + duration + 0.01;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(gainVal, startAt);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(startAt);
    osc.stop(stopAt);
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
    },
    isEnabled() {
      return enabled;
    },
    blip(pitch = 460) {
      const now = performance.now();
      if (now - lastBlipTime < 45) return;
      lastBlipTime = now;
      tone(pitch + Math.random() * 40, 0.03, 'square', 0.025);
    },
    click() {
      tone(520, 0.05, 'triangle', 0.06);
      tone(740, 0.06, 'triangle', 0.05, 0.04);
    },
    bubble() {
      tone(340, 0.06, 'sine', 0.06);
      tone(680, 0.08, 'sine', 0.05, 0.05);
    },
    mist() {
      tone(280, 0.14, 'sine', 0.04);
      tone(420, 0.16, 'sine', 0.04, 0.08);
      tone(580, 0.2, 'triangle', 0.04, 0.16);
    },
    rumble() {
      tone(95, 0.25, 'sawtooth', 0.07);
      tone(72, 0.25, 'sawtooth', 0.06, 0.12);
    },
    chime() {
      tone(587.33, 0.09, 'sine', 0.06);
      tone(880, 0.14, 'triangle', 0.06, 0.07);
    },
    sparkle() {
      const notes = [880, 1174.66, 1396.91, 1760];
      notes.forEach((n, idx) => tone(n, 0.09, 'sine', 0.045, idx * 0.05));
    },
    water() {
      tone(320, 0.08, 'sine', 0.05);
      tone(480, 0.09, 'sine', 0.045, 0.05);
      tone(390, 0.11, 'triangle', 0.04, 0.11);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => tone(n, 0.16, 'triangle', 0.07, idx * 0.09));
    },
    dice() {
      const taps = [620, 480, 760, 540, 880];
      taps.forEach((n, idx) => tone(n, 0.045, 'triangle', 0.05, idx * 0.055));
    },
    pageTurn() {
      tone(390, 0.06, 'sine', 0.045);
      tone(310, 0.08, 'triangle', 0.04, 0.045);
    },
    tick() {
      tone(880, 0.03, 'square', 0.03);
    },
    fail() {
      tone(293.66, 0.14, 'sawtooth', 0.055);
      tone(220, 0.22, 'sawtooth', 0.05, 0.12);
    },
  };
})();
