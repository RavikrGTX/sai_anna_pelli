"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { wedding } from "../lib/wedding";

type Ctx = {
  /** The doors have been opened — chapters may begin their entrances. */
  opened: boolean;
  open: () => void;
  playing: boolean;
  muted: boolean;
  audioAvailable: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
};

const ExperienceContext = createContext<Ctx | null>(null);

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside <ExperienceProvider>");
  return ctx;
}

const TARGET_VOLUME = 0.32;

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const resumeOnVisible = useRef(false);

  /** Created exactly once, lazily, on the first intentional interaction. */
  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const a = new Audio(wedding.music.src);
    a.loop = true;
    a.preload = "auto";
    a.volume = 0;
    a.addEventListener("play", () => setPlaying(true));
    a.addEventListener("pause", () => setPlaying(false));
    a.addEventListener("error", () => setAudioAvailable(false));
    audioRef.current = a;
    return a;
  }, []);

  const fadeTo = useCallback((a: HTMLAudioElement, to: number, ms = 1600, done?: () => void) => {
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = a.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      a.volume = Math.min(1, Math.max(0, from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) fadeRef.current = requestAnimationFrame(step);
      else done?.();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const play = useCallback(() => {
    const a = getAudio();
    a.play()
      .then(() => fadeTo(a, TARGET_VOLUME, 2400))
      .catch(() => {
        // Autoplay refused or the file is missing: leave the control in "paused";
        // a direct tap on it is a fresh user gesture and will succeed.
      });
  }, [fadeTo, getAudio]);

  const pause = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    fadeTo(a, 0, 600, () => a.pause());
  }, [fadeTo]);

  const open = useCallback(() => {
    setOpened(true);
    play();
  }, [play]);

  const togglePlay = useCallback(() => {
    const a = audioRef.current;
    if (a && !a.paused) pause();
    else play();
  }, [pause, play]);

  const toggleMute = useCallback(() => {
    const a = getAudio();
    a.muted = !a.muted;
    setMuted(a.muted);
  }, [getAudio]);

  // Respect the guest's phone: go quiet when the tab is hidden, resume on return.
  useEffect(() => {
    const onVis = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden) {
        resumeOnVisible.current = !a.paused;
        a.pause();
      } else if (resumeOnVisible.current) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(
    () => () => {
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
      audioRef.current?.pause();
    },
    []
  );

  const value = useMemo(
    () => ({ opened, open, playing, muted, audioAvailable, togglePlay, toggleMute }),
    [opened, open, playing, muted, audioAvailable, togglePlay, toggleMute]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}
