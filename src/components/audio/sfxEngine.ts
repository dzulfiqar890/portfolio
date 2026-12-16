'use client';

export type SfxName =
  | 'hover'
  | 'click'
  | 'next'
  | 'before'
  | 'toggle'
  | 'open'
  | 'close'
  | 'success'
  | 'error'
  | 'chat';

let sharedAudioCtx: AudioContext | null = null;
let sfxVolume = 0.5;

export function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function setSfxVolume(vol: number) {
  sfxVolume = Math.max(0, Math.min(1, vol));
  try {
    localStorage.setItem('pixel-sfx-vol', String(sfxVolume));
  } catch {
    // Ignore storage errors
  }
}

export function getSfxVolume(): number {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('pixel-sfx-vol');
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed)) sfxVolume = Math.max(0, Math.min(1, parsed));
      }
    } catch {
      // Ignore storage errors
    }
  }
  return sfxVolume;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  durationSec: number,
  type: OscillatorType,
  gainAmount: number,
  startOffset = 0
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  const vol = gainAmount * sfxVolume;
  gain.gain.setValueAtTime(Math.max(0.0001, vol), now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec);
}

export function playSfx(name: SfxName, enabled: boolean) {
  if (!enabled || sfxVolume <= 0) return;
  const ctx = getSharedAudioContext();
  if (!ctx) return;

  switch (name) {
    case 'hover':
      playTone(ctx, 660, 0.035, 'triangle', 0.04);
      break;
    case 'click':
      playTone(ctx, 520, 0.06, 'square', 0.08);
      break;
    case 'next':
      playTone(ctx, 440, 0.05, 'square', 0.08, 0);
      playTone(ctx, 660, 0.06, 'square', 0.08, 0.045);
      break;
    case 'before':
      playTone(ctx, 660, 0.05, 'square', 0.08, 0);
      playTone(ctx, 440, 0.06, 'square', 0.08, 0.045);
      break;
    case 'toggle':
      playTone(ctx, 587, 0.05, 'triangle', 0.09);
      break;
    case 'open':
      playTone(ctx, 392, 0.05, 'square', 0.07, 0);
      playTone(ctx, 587, 0.08, 'square', 0.07, 0.05);
      break;
    case 'close':
      playTone(ctx, 587, 0.05, 'square', 0.07, 0);
      playTone(ctx, 392, 0.08, 'square', 0.07, 0.05);
      break;
    case 'success':
      playTone(ctx, 523, 0.07, 'square', 0.08, 0);
      playTone(ctx, 659, 0.07, 'square', 0.08, 0.07);
      playTone(ctx, 784, 0.12, 'square', 0.09, 0.14);
      break;
    case 'error':
      playTone(ctx, 220, 0.12, 'sawtooth', 0.08, 0);
      playTone(ctx, 180, 0.14, 'sawtooth', 0.08, 0.11);
      break;
    case 'chat':
      playTone(ctx, 740, 0.045, 'triangle', 0.07);
      break;
  }
}
