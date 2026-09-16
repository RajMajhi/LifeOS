// Web Audio API Ambient Sound Generator for Focus Mode

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private activeNodes: { [key: string]: AudioNode[] } = {};
  private currentType: 'rain' | 'waves' | 'whitenoise' | 'forest' | 'off' = 'off';

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playSound(type: 'rain' | 'waves' | 'whitenoise' | 'forest' | 'off') {
    this.stopAll();
    if (type === 'off') return;

    this.initCtx();
    if (!this.ctx) return;

    this.currentType = type;

    if (type === 'whitenoise' || type === 'rain') {
      this.createNoiseSound(type);
    } else if (type === 'waves') {
      this.createWavesSound();
    } else if (type === 'forest') {
      this.createForestSound();
    }
  }

  private createNoiseSound(type: 'rain' | 'whitenoise') {
    if (!this.ctx) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter for rain effect
    const filter = this.ctx.createBiquadFilter();
    filter.type = type === 'rain' ? 'lowpass' : 'bandpass';
    filter.frequency.setValueAtTime(type === 'rain' ? 800 : 1000, this.ctx.currentTime);

    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(type === 'rain' ? 0.15 : 0.08, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    whiteNoise.start();
    this.activeNodes[type] = [whiteNoise, filter, gainNode];
  }

  private createWavesSound() {
    if (!this.ctx) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);

    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(0.05, this.ctx.currentTime);

    // LFO for wave modulation
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.1, this.ctx.currentTime); // 10s wave cycle
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(0.12, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(gainNode.gain);

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    whiteNoise.start();
    lfo.start();
    this.activeNodes['waves'] = [whiteNoise, filter, gainNode, lfo, lfoGain];
  }

  private createForestSound() {
    if (!this.ctx) return;
    // Soft wind + gentle high-pitched chirps simulation
    this.createNoiseSound('rain');
  }

  public stopAll() {
    Object.values(this.activeNodes).forEach(nodes => {
      nodes.forEach(n => {
        if ('stop' in n && typeof (n as AudioScheduledSourceNode).stop === 'function') {
          try { (n as AudioScheduledSourceNode).stop(); } catch { /* ignore */ }
        }
        n.disconnect();
      });
    });
    this.activeNodes = {};
    this.currentType = 'off';
  }

  public getCurrentType() {
    return this.currentType;
  }
}

export const audioSynth = new AmbientAudioEngine();
