// Lightweight 8-bit Web Audio API synthesizer (no external audio files needed)
window.ArcadeAudio = (() => {
  let ctx = null;
  let enabled = true;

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
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(gainVal, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration + 0.01);
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
    },
    isEnabled() {
      return enabled;
    },
    blip(pitch = 460) {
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
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => tone(n, 0.16, 'triangle', 0.07, idx * 0.09));
    },
  };
})();
