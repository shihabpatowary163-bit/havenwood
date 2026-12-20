// Original soundscapes are synthesised in the browser. No third-party music files
// are bundled, so the project can be redistributed without music licensing issues.
class SoundscapeEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.nodes = [];
    this.interval = null;
    this.trackId = null;
    this.volume = 0.42;
    this.isPlaying = false;
  }

  async ensureContext() {
    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio is not supported in this browser.');
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === 'suspended') await this.context.resume();
  }

  makeNoise() {
    const length = this.context.sampleRate * 4;
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      data[i] = last * 3.5;
    }
    return buffer;
  }

  addNode(node) {
    this.nodes.push(node);
    return node;
  }

  startNoise({ frequency = 900, q = 0.7, gain = 0.18, type = 'lowpass' } = {}) {
    const source = this.addNode(this.context.createBufferSource());
    source.buffer = this.makeNoise();
    source.loop = true;
    const filter = this.addNode(this.context.createBiquadFilter());
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const volume = this.addNode(this.context.createGain());
    volume.gain.value = gain;
    source.connect(filter);
    filter.connect(volume);
    volume.connect(this.master);
    source.start();
    return { source, filter, volume };
  }

  tone(frequency, duration = 2.4, gain = 0.025, wave = 'sine', startAt = 0) {
    const start = this.context.currentTime + startAt;
    const osc = this.context.createOscillator();
    const amp = this.context.createGain();
    const filter = this.context.createBiquadFilter();
    osc.type = wave;
    osc.frequency.setValueAtTime(frequency, start);
    filter.type = 'lowpass';
    filter.frequency.value = 1200;
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.16);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(filter);
    filter.connect(amp);
    amp.connect(this.master);
    osc.onended = () => {
      try { osc.disconnect(); filter.disconnect(); amp.disconnect(); } catch { /* already disconnected */ }
    };
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  stop() {
    if (this.interval) window.clearInterval(this.interval);
    this.interval = null;
    for (const node of this.nodes) {
      try { if (typeof node.stop === 'function') node.stop(); } catch { /* already stopped */ }
      try { node.disconnect(); } catch { /* already disconnected */ }
    }
    this.nodes = [];
    this.isPlaying = false;
  }

  async play(trackId = 'lofi') {
    await this.ensureContext();
    if (this.isPlaying && this.trackId === trackId) return;
    this.stop();
    this.trackId = trackId;
    this.isPlaying = true;

    if (trackId === 'rain') {
      const rain = this.startNoise({ frequency: 1600, q: 0.35, gain: 0.28 });
      const rumble = this.startNoise({ frequency: 180, q: 0.6, gain: 0.08 });
      const lfo = this.addNode(this.context.createOscillator());
      const lfoGain = this.addNode(this.context.createGain());
      lfo.frequency.value = 0.11;
      lfoGain.gain.value = 420;
      lfo.connect(lfoGain); lfoGain.connect(rain.filter.frequency); lfo.start();
      rumble.filter.frequency.value = 170;
    } else if (trackId === 'ocean') {
      const wash = this.startNoise({ frequency: 520, q: 0.55, gain: 0.28 });
      const swell = this.addNode(this.context.createOscillator());
      const swellGain = this.addNode(this.context.createGain());
      swell.frequency.value = 0.075;
      swellGain.gain.value = 0.16;
      swell.connect(swellGain); swellGain.connect(wash.volume.gain); swell.start();
      this.startNoise({ frequency: 1800, q: 0.3, gain: 0.045 });
    } else if (trackId === 'fire') {
      this.startNoise({ frequency: 780, q: 1.4, gain: 0.18, type: 'bandpass' });
      this.startNoise({ frequency: 210, q: 0.8, gain: 0.08 });
      this.interval = window.setInterval(() => {
        if (this.context?.state === 'running') this.tone(120 + Math.random() * 260, 0.12 + Math.random() * 0.2, 0.008, 'triangle');
      }, 280);
    } else if (trackId === 'forest') {
      this.startNoise({ frequency: 900, q: 0.4, gain: 0.055 });
      this.interval = window.setInterval(() => {
        if (this.context?.state === 'running') {
          const notes = [1175, 1397, 1568, 1760, 2093];
          this.tone(notes[Math.floor(Math.random() * notes.length)], 0.28, 0.008, 'sine');
        }
      }, 1700);
    } else if (trackId === 'night') {
      this.startNoise({ frequency: 1200, q: 0.5, gain: 0.045 });
      this.interval = window.setInterval(() => {
        if (this.context?.state === 'running') this.tone(2700 + Math.random() * 600, 0.5, 0.006, 'sine');
      }, 950);
    } else {
      // Gentle, original generative chord loop. Notes are intentionally sparse.
      const pad1 = this.addNode(this.context.createOscillator());
      const pad2 = this.addNode(this.context.createOscillator());
      const padGain = this.addNode(this.context.createGain());
      const filter = this.addNode(this.context.createBiquadFilter());
      pad1.type = 'sine'; pad2.type = 'triangle';
      pad1.frequency.value = trackId === 'piano' ? 110 : 130.81;
      pad2.frequency.value = trackId === 'piano' ? 164.81 : 196;
      filter.type = 'lowpass'; filter.frequency.value = trackId === 'piano' ? 900 : 480;
      padGain.gain.value = trackId === 'piano' ? 0.055 : 0.035;
      pad1.connect(filter); pad2.connect(filter); filter.connect(padGain); padGain.connect(this.master);
      pad1.start(); pad2.start();
      const scale = trackId === 'piano' ? [261.63, 329.63, 392, 440, 523.25, 392] : [261.63, 293.66, 349.23, 392, 440, 349.23, 329.63];
      let note = 0;
      this.interval = window.setInterval(() => {
        if (this.context?.state === 'running') {
          const freq = scale[note % scale.length];
          this.tone(freq, trackId === 'piano' ? 2.8 : 3.4, trackId === 'piano' ? 0.018 : 0.012, trackId === 'piano' ? 'triangle' : 'sine');
          if (trackId === 'lofi' && note % 3 === 0) this.tone(freq / 2, 3.8, 0.009, 'sine', 0.12);
          note++;
        }
      }, trackId === 'piano' ? 1900 : 2300);
    }
  }

  async pause() {
    if (this.context && this.context.state === 'running') await this.context.suspend();
    this.isPlaying = false;
  }

  async resume() {
    if (this.context && this.trackId) {
      await this.context.resume();
      this.isPlaying = true;
    }
  }

  setVolume(value) {
    this.volume = value;
    if (this.master && this.context) this.master.gain.setTargetAtTime(value, this.context.currentTime, 0.08);
  }
}

export const soundscape = new SoundscapeEngine();
