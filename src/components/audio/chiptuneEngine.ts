'use client';

import { getSharedAudioContext } from './sfxEngine';

// Simple cheerful 8-bit chiptune melody loop (C major pentatonic / arpeggio)
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5,
  880.0, 783.99, 659.25, 587.33,
];

export class ChiptunePlayer {
  private timerId: number | null = null;
  private step = 0;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private volume = 0.4;
  private playing = false;

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    const ctx = getSharedAudioContext();
    if (this.masterGain && ctx) {
      this.masterGain.gain.setTargetAtTime(this.playing ? this.volume * 0.14 : 0, ctx.currentTime, 0.08);
    }
  }

  public start(onStep?: (stepIndex: number, totalSteps: number) => void) {
    const ctx = getSharedAudioContext();
    if (!ctx) return;

    if (!this.masterGain) {
      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 0;
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 32; // <= 64 bins per PERFORMANCE.md
      this.masterGain.connect(this.analyser);
      this.analyser.connect(ctx.destination);
    }

    this.playing = true;
    // 300ms fade-in
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.14, ctx.currentTime + 0.3);

    if (this.timerId !== null) window.clearInterval(this.timerId);
    this.timerId = window.setInterval(() => {
      if (!this.playing || !this.masterGain) return;
      const nowCtx = getSharedAudioContext();
      if (!nowCtx) return;

      const freq = MELODY_NOTES[this.step % MELODY_NOTES.length] ?? 523.25;
      const osc = nowCtx.createOscillator();
      const env = nowCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, nowCtx.currentTime);

      env.gain.setValueAtTime(0.6, nowCtx.currentTime);
      env.gain.exponentialRampToValueAtTime(0.01, nowCtx.currentTime + 0.18);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(nowCtx.currentTime);
      osc.stop(nowCtx.currentTime + 0.19);

      onStep?.(this.step % MELODY_NOTES.length, MELODY_NOTES.length);
      this.step = (this.step + 1) % MELODY_NOTES.length;
    }, 220);
  }

  public stop() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    const ctx = getSharedAudioContext();
    if (this.masterGain && ctx) {
      // 300ms fade-out
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
    }
  }
}
