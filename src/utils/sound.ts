class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public playTone(freq: number, duration = 0.12, type: OscillatorType = 'sine', gainVal = 0.08) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio failures on restricted browsers
    }
  }

  public playRecord() {
    this.playTone(523.25, 0.09, 'triangle', 0.07);
    setTimeout(() => this.playTone(659.25, 0.14, 'triangle', 0.07), 70);
  }

  public playSuccess() {
    this.playTone(523.25, 0.1, 'sine', 0.07);
    setTimeout(() => this.playTone(659.25, 0.1, 'sine', 0.07), 85);
    setTimeout(() => this.playTone(783.99, 0.18, 'sine', 0.08), 170);
  }

  public playHint() {
    this.playTone(330, 0.12, 'sine', 0.05);
  }
}

export const soundEngine = new SoundEngine();
