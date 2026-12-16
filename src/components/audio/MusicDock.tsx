'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { MUSIC_TRACKS } from '@/data/music';
import { useApp } from '@/context/AppContext';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { ChiptunePlayer } from './chiptuneEngine';
import { getSfxVolume, setSfxVolume as persistSfxVolume } from './sfxEngine';

const MusicPanel = dynamic(
  () => import('./MusicPanel').then((m) => m.MusicPanel),
  { ssr: false }
);

export function MusicDock() {
  const { setSoundEnabled } = useApp();
  const [panelOpen, setPanelOpen] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [musicVolume, setMusicVolume] = useState(0.45);
  const [sfxVol, setSfxVol] = useState(0.5);

  const chiptuneRef = useRef<ChiptunePlayer | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  const track = MUSIC_TRACKS[trackIndex] ?? MUSIC_TRACKS[0];

  useEffect(() => {
    setSfxVol(getSfxVolume());
    try {
      const savedVol = localStorage.getItem('pixel-music-vol');
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (!Number.isNaN(parsed)) setMusicVolume(Math.max(0, Math.min(1, parsed)));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const stopPlayback = useCallback(() => {
    chiptuneRef.current?.stop();
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const startPlayback = useCallback(() => {
    if (!track) return;
    setSoundEnabled(true);

    if (track.isBuiltIn || !track.src) {
      if (!chiptuneRef.current) {
        chiptuneRef.current = new ChiptunePlayer();
      }
      chiptuneRef.current.setVolume(musicVolume);
      chiptuneRef.current.start((step, total) => {
        setProgressPct(Math.round(((step + 1) / total) * 100));
      });
      setIsPlaying(true);
      return;
    }

    // Optional owner audio file (preload="none", loads only on play)
    if (!audioElRef.current) {
      audioElRef.current = new Audio();
      audioElRef.current.preload = 'none';
      audioElRef.current.onended = () => {
        setTrackIndex((prev) => (prev + 1) % MUSIC_TRACKS.length);
      };
      audioElRef.current.onerror = () => {
        // Skip broken/missing track gracefully without breaking UI
        setIsPlaying(false);
      };
    }

    audioElRef.current.src = track.src;
    audioElRef.current.volume = musicVolume;
    void audioElRef.current.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  }, [track, musicVolume, setSoundEnabled]);

  const togglePlay = useCallback(() => {
    if (isPlaying) stopPlayback();
    else startPlayback();
  }, [isPlaying, stopPlayback, startPlayback]);

  // Auto-pause when tab is hidden, resume when returning
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = isPlaying;
        if (isPlaying) stopPlayback();
      } else if (wasPlayingBeforeHideRef.current) {
        wasPlayingBeforeHideRef.current = false;
        startPlayback();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [isPlaying, stopPlayback, startPlayback]);

  // Media Session API
  useEffect(() => {
    if (!track || typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
      });
      navigator.mediaSession.setActionHandler('play', startPlayback);
      navigator.mediaSession.setActionHandler('pause', stopPlayback);
    } catch {
      // Ignore unsupported MediaSession actions
    }
  }, [track, startPlayback, stopPlayback]);

  useEffect(() => {
    return () => {
      chiptuneRef.current?.stop();
      audioElRef.current?.pause();
    };
  }, []);

  if (!track) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setPanelOpen((o) => !o)}
        aria-expanded={panelOpen}
        aria-label="Music Player"
        data-sfx="open"
        className="fixed bottom-4 left-4 z-40 w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] flex flex-col items-center justify-center bg-[var(--yellow)] text-[#141414] pixel-box-sm pixel-btn-press"
      >
        <PixelIcon name="music" size={20} />
        {isPlaying && (
          <span className="flex items-end gap-[2px] h-2 mt-1" aria-hidden="true">
            <span className="w-1 h-2 bg-[#141414] animate-pixel-blink" />
            <span className="w-1 h-1 bg-[#FF3E9E]" />
            <span className="w-1 h-2 bg-[#141414] animate-pixel-blink" />
          </span>
        )}
      </button>

      {panelOpen && (
        <MusicPanel
          track={track}
          trackIndex={trackIndex}
          totalTracks={MUSIC_TRACKS.length}
          isPlaying={isPlaying}
          progressPct={progressPct}
          musicVolume={musicVolume}
          sfxVolume={sfxVol}
          analyser={chiptuneRef.current?.getAnalyser() ?? null}
          onTogglePlay={togglePlay}
          onPrev={() =>
            setTrackIndex((prev) => (prev === 0 ? MUSIC_TRACKS.length - 1 : prev - 1))
          }
          onNext={() => setTrackIndex((prev) => (prev + 1) % MUSIC_TRACKS.length)}
          onMusicVolume={(v) => {
            setMusicVolume(v);
            chiptuneRef.current?.setVolume(v);
            if (audioElRef.current) audioElRef.current.volume = v;
            try {
              localStorage.setItem('pixel-music-vol', String(v));
            } catch {
              // Ignore
            }
          }}
          onSfxVolume={(v) => {
            setSfxVol(v);
            persistSfxVolume(v);
          }}
          onClose={() => setPanelOpen(false)}
        />
      )}
    </>
  );
}
