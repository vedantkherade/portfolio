import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'vedant-sfx';

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'on';
    } catch {
      return false;
    }
  });

  const audioCtxRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled]);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback(
    (freq, duration = 0.045, volume = 0.04, type = 'sine', endFreq = null) => {
      if (!soundEnabled) return;
      const ctx = getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    },
    [soundEnabled, getContext]
  );

  // Subtle mechanical key click for terminal input
  const playTick = useCallback(() => {
    playTone(540 + Math.random() * 90, 0.025, 0.024, 'triangle', 260);
  }, [playTone]);

  // Crisp soft UI click for theme/filter/interactive card previews
  const playClick = useCallback(() => {
    playTone(420, 0.05, 0.04, 'sine', 640);
  }, [playTone]);

  // Warm ascending triad chime for hire / copy / confetti celebrations
  const playChime = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const start = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const t = start + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.042, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }, [soundEnabled, getContext]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Immediate soft confirmation blip on enabling sound
        const ctx = getContext();
        if (ctx) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(480, now);
          osc.frequency.exponentialRampToValueAtTime(720, now + 0.07);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.04, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.1);
        }
      }
      return next;
    });
  }, [getContext]);

  return { soundEnabled, toggleSound, playTick, playClick, playChime };
}
