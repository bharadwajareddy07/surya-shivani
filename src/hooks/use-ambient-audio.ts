"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/asset-path";

const AUDIO_SRC = withBasePath("/audio/kalyanam-vaibhogam.mp3");

/**
 * Plays the wedding song immediately on open.
 * If the browser blocks unmuted autoplay, pre-starts muted so the first
 * tap/click/keypress anywhere unmutes it instantaneously.
 * Pauses when the tab is hidden or the user switches apps/home screen.
 */
export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manuallyPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.65;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const start = useCallback(async () => {
    const audio = ensureAudio();
    manuallyPausedRef.current = false;
    audio.muted = false;
    try {
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      // Browser blocked unmuted autoplay; pre-buffer muted so unmuting on first gesture is instant.
      try {
        audio.muted = true;
        await audio.play();
      } catch {
        // Ignore if even muted autoplay is blocked.
      }
      setIsPlaying(false);
      return false;
    }
  }, [ensureAudio]);

  const stop = useCallback(() => {
    manuallyPausedRef.current = true;
    const audio = audioRef.current;
    if (audio) {
      audio.muted = true;
      audio.pause();
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused && !audio.muted) {
      stop();
    } else {
      void start();
    }
  }, [start, stop]);

  useEffect(() => {
    let active = true;
    const interactionEvents = ["pointerdown", "touchend", "click", "keydown"] as const;

    const removeListeners = () => {
      interactionEvents.forEach((event) =>
        window.removeEventListener(event, onFirstInteraction, { capture: true }),
      );
    };

    const attemptPlay = () => {
      const audio = ensureAudio();
      audio.muted = false;
      return audio
        .play()
        .then(() => {
          if (active) setIsPlaying(true);
          return true;
        })
        .catch(() => {
          audio.muted = true;
          return audio
            .play()
            .catch(() => undefined)
            .then(() => {
              if (active) setIsPlaying(false);
              return false;
            });
        });
    };

    const onFirstInteraction = () => {
      if (!active || manuallyPausedRef.current || document.hidden) {
        removeListeners();
        return;
      }
      void attemptPlay().then((played) => {
        if (played) removeListeners();
      });
    };

    const pauseForBackground = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
        if (active) setIsPlaying(false);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        pauseForBackground();
      } else if (active && !manuallyPausedRef.current) {
        void attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", pauseForBackground);

    void attemptPlay().then((played) => {
      if (!active || played || manuallyPausedRef.current) return;
      interactionEvents.forEach((event) =>
        window.addEventListener(event, onFirstInteraction, { capture: true, passive: true }),
      );
    });

    return () => {
      active = false;
      removeListeners();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", pauseForBackground);
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = "";
        audioRef.current = null;
      }
    };
  }, [ensureAudio]);

  return { isPlaying, toggle, stop };
}
