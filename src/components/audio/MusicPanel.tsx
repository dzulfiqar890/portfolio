'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import type { MusicTrack } from '@/types/portfolio';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';

interface MusicPanelProps {
  track: MusicTrack;
  trackIndex: number;
  totalTracks: number;
  isPlaying: boolean;
  progressPct: number;
  musicVolume: number;
  sfxVolume: number;
  analyser: AnalyserNode | null;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onMusicVolume: (v: number) => void;
  onSfxVolume: (v: number) => void;
  onClose: () => void;
}

export function MusicPanel({
  track,
  trackIndex,
  totalTracks,
  isPlaying,
  progressPct,
  musicVolume,
  sfxVolume,
  analyser,
  onTogglePlay,
  onPrev,
  onNext,
  onMusicVolume,
  onSfxVolume,
  onClose,
}: MusicPanelProps) {
  const { soundEnabled, toggleSound, l } = useApp();
  const [bars, setBars] = useState<number[]>(() => Array(8).fill(2));

  useEffect(() => {
    if (!isPlaying || !analyser) {
      setBars(Array(8).fill(2));
      return;
    }

    const data = new Uint8Array(analyser.frequencyBinCount);
    const id = window.setInterval(() => {
      analyser.getByteFrequencyData(data);
      const next: number[] = [];
      for (let i = 0; i < 8; i++) {
        const val = data[i % data.length] ?? 0;
        next.push(Math.max(2, Math.min(16, Math.round((val / 255) * 16))));
      }
      setBars(next);
    }, 90);

    return () => window.clearInterval(id);
  }, [isPlaying, analyser]);

  return (
    <div
      role="dialog"
      aria-label={l({ id: 'Pemutar Musik', en: 'Music Player' })}
      className="fixed bottom-20 left-4 right-4 sm:right-auto sm:w-[320px] z-40 pixel-box bg-[var(--paper)] text-[var(--ink)]"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b-4 border-[var(--ink)] bg-[var(--yellow)] text-[#141414]">
        <span className="font-pixel text-[12px]">
          CASSETTE {trackIndex + 1}/{totalTracks}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={l({ id: 'Tutup pemutar musik', en: 'Close music player' })}
          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center border-2 border-[#141414] bg-[#F3F1F4]"
        >
          <PixelIcon name="close" size={14} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-4">
        {/* Track Info */}
        <div>
          <div className="font-display text-[20px] leading-tight truncate">{track.title}</div>
          <div className="font-body text-[13px] text-[var(--muted-on-light)] truncate">
            {track.artist}
          </div>
        </div>

        {/* 8-bar Visualizer */}
        <div
          aria-hidden="true"
          className="h-12 px-3 bg-[#141414] border-2 border-[var(--ink)] flex items-end justify-between gap-1 py-2"
        >
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-[var(--pink)]"
              style={{ height: `${h * 2}px` }}
            />
          ))}
        </div>

        {/* Block Progress Bar */}
        <div className="grid grid-cols-8 gap-1" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => {
            const threshold = ((i + 1) / 8) * 100;
            return (
              <div
                key={i}
                className={`h-2 border border-[var(--ink)] ${
                  progressPct >= threshold ? 'bg-[var(--blue)]' : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between gap-2">
          <PixelButton
            variant="ghost"
            size="sm"
            onClick={onPrev}
            disabled={totalTracks <= 1}
            aria-label="Previous track"
          >
            <PixelIcon name="arrow-left" size={14} />
          </PixelButton>

          <PixelButton
            variant="primary"
            size="sm"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="flex-1"
          >
            <PixelIcon name={isPlaying ? 'pause' : 'play'} size={14} />
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </PixelButton>

          <PixelButton
            variant="ghost"
            size="sm"
            onClick={onNext}
            disabled={totalTracks <= 1}
            aria-label="Next track"
          >
            <PixelIcon name="arrow-right" size={14} />
          </PixelButton>
        </div>

        {/* Volume Sliders */}
        <div className="flex flex-col gap-2 text-[12px] font-pixel border-t-2 border-[var(--ink)] pt-3">
          <label className="flex items-center justify-between gap-3">
            <span>MUSIC</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(musicVolume * 100)}
              onChange={(e) => onMusicVolume(Number(e.target.value) / 100)}
              className="w-32 accent-[var(--blue)]"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>SFX</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(sfxVolume * 100)}
              onChange={(e) => onSfxVolume(Number(e.target.value) / 100)}
              className="w-32 accent-[var(--pink)]"
            />
          </label>
        </div>

        {/* Credits & Mute */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-[var(--ink)]">
          <span className="font-body text-[12px] text-[var(--muted-on-light)] truncate">
            {track.license}
          </span>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label="Mute toggle"
            className="font-pixel text-[12px] px-2 py-1 border-2 border-[var(--ink)] bg-[var(--paper)]"
          >
            {soundEnabled ? 'SFX ON' : 'MUTED'}
          </button>
        </div>
      </div>
    </div>
  );
}
