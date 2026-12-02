"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { RegionId } from "@/types/travel";

interface AmbientSoundPlayerProps {
  region: RegionId;
  label: string;
  audioUrl?: string;
  compact?: boolean;
}

// Gentle Vietnamese pentatonic scale notes (Hz) per region
const REGION_SCALES: Record<RegionId, number[]> = {
  bac: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Sáo trúc / Ngũ cung Bắc
  trung: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0], // Nhã nhạc trầm ấm
  nam: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33], // Đờn ca tài tử tươi sáng
};

export default function AmbientSoundPlayer({
  region,
  label,
  audioUrl,
  compact = false,
}: AmbientSoundPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  useEffect(() => {
    if (isPlaying) {
      stopAudio();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, audioUrl]);

  const playPentatonicNote = (ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 2.3);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.loop = true;
      audio.volume = 0.45;
      audio.play().catch(() => {});
      htmlAudioRef.current = audio;
      setIsPlaying(true);
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    const scale = REGION_SCALES[region] || REGION_SCALES.bac;

    let step = 0;
    const playStep = () => {
      const idx = (step * 2 + Math.floor(Math.random() * 2)) % scale.length;
      playPentatonicNote(ctx, scale[idx]);
      step += 1;
    };

    playStep();
    timerRef.current = window.setInterval(playStep, 1650);
    setIsPlaying(true);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={togglePlay}
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all cursor-pointer border ${
          isPlaying
            ? "bg-amber-500 text-stone-950 border-amber-400 shadow-md"
            : "bg-white/15 text-white border-white/25 hover:bg-white/25 backdrop-blur-md"
        }`}
        title={label}
      >
        {isPlaying ? <Volume2 className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
        <span className="hidden sm:inline">{isPlaying ? "Đang phát âm thanh" : "Âm thanh Việt Nam"}</span>
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            isPlaying ? "bg-amber-600 text-white animate-pulse" : "bg-amber-100 text-amber-800"
          }`}
        >
          <Music className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Âm thanh vùng miền
          </p>
          <p className="text-sm font-medium text-stone-800">{label}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${
          isPlaying
            ? "bg-stone-900 text-white hover:bg-stone-800"
            : "bg-amber-600 text-white hover:bg-amber-700"
        }`}
      >
        {isPlaying ? (
          <>
            <VolumeX className="h-4 w-4" /> Dừng phát
          </>
        ) : (
          <>
            <Volume2 className="h-4 w-4" /> Nghe thử
          </>
        )}
      </button>
    </div>
  );
}
