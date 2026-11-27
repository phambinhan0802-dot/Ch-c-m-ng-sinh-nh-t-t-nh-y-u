/**
 * Pure Web Audio API music-box & wind-chime synthesizer.
 * Uses zero external audio URLs so it never fails on Vercel or offline previews.
 */

// Gentle F-major / warm music-box melody spanning 10 taps
const WISH_MELODY_HZ: readonly number[] = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  698.46, // F5
  880.0,  // A5
  783.99, // G5
  987.77, // B5
  1046.5, // C6
  1174.66, // D6 (leads into chord)
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before user gesture
      });
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  private playBellNote(ctx: AudioContext, freq: number, startTime: number, duration = 1.4, volume = 0.12): void {
    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, startTime);

    // Subtle music-box bell harmonic
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.28, startTime + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

    fundamental.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    fundamental.start(startTime);
    overtone.start(startTime);
    fundamental.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  public playWishChime(wishIndexZeroBased: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const baseFreq = WISH_MELODY_HZ[wishIndexZeroBased % WISH_MELODY_HZ.length];

    // Delicate grace note + primary music box bell
    this.playBellNote(ctx, baseFreq * 0.75, now, 0.75, 0.055);
    this.playBellNote(ctx, baseFreq, now + 0.065, 1.55, 0.115);

    // On the 10th wish, add a warm celebratory arpeggio
    if (wishIndexZeroBased === 9) {
      const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      chord.forEach((hz, idx) => {
        this.playBellNote(ctx, hz, now + 0.18 + idx * 0.09, 2.1, 0.085);
      });
    }
  }

  public playCelebrationArpeggio(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((hz, idx) => {
      this.playBellNote(ctx, hz, now + idx * 0.085, 2.0, 0.08);
    });
  }

  public playBlowCandles(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Gentle filtered breath noise
    const bufferSize = Math.floor(ctx.sampleRate * 0.55);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(360, now + 0.5);
    filter.Q.value = 1.4;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.09, now + 0.1);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.56);

    // Soft shimmering wish-granted wind chime after the breath
    const shimmer = [783.99, 1046.5, 1318.51, 1567.98];
    shimmer.forEach((hz, idx) => {
      this.playBellNote(ctx, hz, now + 0.42 + idx * 0.11, 2.2, 0.075);
    });
  }
}

export const soundEngine = new SoundEngine();
