/**
 * useAudio – React hook wrapping AudioManager
 *
 * Usage:
 *   const { play, prefs, setMusicEnabled, setSfxEnabled } = useAudio();
 *   <button onClick={() => play('click')}>…</button>
 */
import { useState, useEffect, useCallback } from "react";
import { audioManager, type SoundId, type AudioPrefs } from "@/lib/audio/AudioManager";

export function useAudio() {
  const [prefs, setPrefs] = useState<AudioPrefs>(audioManager.getPrefs());

  useEffect(() => {
    return audioManager.onPrefsChange(setPrefs);
  }, []);

  const play = useCallback((id: SoundId) => audioManager.play(id), []);

  return {
    play,
    prefs,
    setMusicEnabled: (v: boolean) => audioManager.setMusicEnabled(v),
    setSfxEnabled:   (v: boolean) => audioManager.setSfxEnabled(v),
    setMusicVolume:  (v: number)  => audioManager.setMusicVolume(v),
    setSfxVolume:    (v: number)  => audioManager.setSfxVolume(v),
    startMenuMusic:  ()           => audioManager.startMenuMusic(),
    stopMenuMusic:   ()           => audioManager.stopMenuMusic(),
  };
}
