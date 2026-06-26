/**
 * FretQuest AudioManager
 * ─────────────────────
 * Centralised sound service. All audio is synthesised via Web Audio API so
 * no binary assets are required, but the architecture makes it trivially easy
 * to swap any sound for a real .mp3/.ogg file later – just replace the
 * corresponding `play*` method body with:
 *
 *   const audio = new Audio('/assets/sounds/click.mp3');
 *   audio.volume = this.sfxVolume;
 *   audio.play();
 *
 * Public surface
 * ──────────────
 * AudioManager.getInstance()          – singleton
 * .play(soundId: SoundId)             – fire-and-forget SFX
 * .startMenuMusic()                   – begin looping background music
 * .stopMenuMusic()                    – stop background music
 * .setMusicEnabled(v)                 – toggle music
 * .setSfxEnabled(v)                   – toggle SFX
 * .setMusicVolume(v)                  – 0–1
 * .setSfxVolume(v)                    – 0–1
 * .getPrefs()                         – current AudioPrefs
 * .onPrefsChange(cb)                  – subscribe to pref changes
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type SoundId =
  // Navigation
  | "click"
  | "pageTransition"
  | "hover"
  // Lessons
  | "lessonStart"
  | "lessonComplete"
  | "tryAgain"
  | "picksEarned"
  // Daily Rewards
  | "chestOpen"
  | "coinCollect"
  | "celebrationSparkle"
  // Boss Battles
  | "bossEnter"
  | "bossVictory"
  | "bossFailure"
  // Leaderboard
  | "rankingImproved"
  // Profile
  | "profileOpen"
  | "achievementUnlock";

export interface AudioPrefs {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  musicVolume: number; // 0–1
  sfxVolume: number;   // 0–1
}

type PrefListener = (prefs: AudioPrefs) => void;

// ─── Storage keys ─────────────────────────────────────────────────────────────

const STORAGE_KEY = "fq_audio_prefs_v1";

const DEFAULT_PREFS: AudioPrefs = {
  musicEnabled: false, // off by default as requested
  sfxEnabled: true,
  musicVolume: 0.35,
  sfxVolume: 0.7,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function loadPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_PREFS };
}

function savePrefs(p: AudioPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

// ─── AudioManager ─────────────────────────────────────────────────────────────

export class AudioManager {
  private static instance: AudioManager;

  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicOscNodes: OscillatorNode[] = [];
  private musicActive = false;
  private duckTimeout: ReturnType<typeof setTimeout> | null = null;

  private prefs: AudioPrefs;
  private listeners: Set<PrefListener> = new Set();

  // Throttle – prevents the same sound overlapping excessively
  private lastPlayed: Partial<Record<SoundId, number>> = {};
  private readonly THROTTLE_MS: Partial<Record<SoundId, number>> = {
    click: 60,
    hover: 100,
    pageTransition: 300,
    picksEarned: 200,
    coinCollect: 150,
  };

  private constructor() {
    this.prefs = loadPrefs();
  }

  static getInstance(): AudioManager {
    if (!AudioManager.instance) AudioManager.instance = new AudioManager();
    return AudioManager.instance;
  }

  // ── Public API ──────────────────────────────────────────────────────────────

  getPrefs(): AudioPrefs {
    return { ...this.prefs };
  }

  onPrefsChange(cb: PrefListener): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  setMusicEnabled(v: boolean) {
    this.prefs.musicEnabled = v;
    this.persist();
    if (v) {
      this.startMenuMusic();
    } else {
      this.stopMenuMusic();
    }
  }

  setSfxEnabled(v: boolean) {
    this.prefs.sfxEnabled = v;
    this.persist();
  }

  setMusicVolume(v: number) {
    this.prefs.musicVolume = Math.max(0, Math.min(1, v));
    this.persist();
    if (this.musicGain) {
      this.musicGain.gain.setTargetAtTime(
        this.prefs.musicEnabled ? this.prefs.musicVolume : 0,
        this.getCtx().currentTime,
        0.05
      );
    }
  }

  setSfxVolume(v: number) {
    this.prefs.sfxVolume = Math.max(0, Math.min(1, v));
    this.persist();
    if (this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(this.prefs.sfxVolume, this.getCtx().currentTime, 0.05);
    }
  }

  play(id: SoundId) {
    if (!this.prefs.sfxEnabled) return;
    const now = performance.now();
    const throttle = this.THROTTLE_MS[id] ?? 0;
    if (throttle && (this.lastPlayed[id] ?? 0) + throttle > now) return;
    this.lastPlayed[id] = now;
    this.duckMusic();
    try {
      this.synthesise(id);
    } catch {
      /* AudioContext blocked – silent */
    }
  }

  startMenuMusic() {
    if (!this.prefs.musicEnabled) return;
    if (this.musicActive) return;
    try {
      this.buildMenuMusic();
    } catch {
      /* blocked */
    }
  }

  stopMenuMusic() {
    this.musicOscNodes.forEach((o) => {
      try { o.stop(); } catch { /* already stopped */ }
    });
    this.musicOscNodes = [];
    this.musicActive = false;
  }

  // ── Private helpers ─────────────────────────────────────────────────────────

  private persist() {
    savePrefs(this.prefs);
    this.listeners.forEach((cb) => cb({ ...this.prefs }));
  }

  private getCtx(): AudioContext {
    if (!this.ctx || this.ctx.state === "closed") {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      // Master SFX gain
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.prefs.sfxVolume;
      this.sfxGain.connect(this.ctx.destination);
      // Master music gain
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.prefs.musicEnabled ? this.prefs.musicVolume : 0;
      this.musicGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  private getSfxGain(): GainNode {
    this.getCtx();
    return this.sfxGain!;
  }

  /** Duck background music briefly when SFX plays */
  private duckMusic() {
    if (!this.musicGain || !this.musicActive) return;
    const ctx = this.getCtx();
    const targetVolume = this.prefs.musicVolume * 0.25;
    this.musicGain.gain.setTargetAtTime(targetVolume, ctx.currentTime, 0.05);
    if (this.duckTimeout) clearTimeout(this.duckTimeout);
    this.duckTimeout = setTimeout(() => {
      if (this.musicGain && this.prefs.musicEnabled) {
        this.musicGain.gain.setTargetAtTime(this.prefs.musicVolume, ctx.currentTime, 0.15);
      }
    }, 900);
  }

  // ── Synthesis ───────────────────────────────────────────────────────────────

  private synthesise(id: SoundId) {
    switch (id) {
      case "click":            return this.playClick();
      case "pageTransition":   return this.playPageTransition();
      case "hover":            return this.playHover();
      case "lessonStart":      return this.playLessonStart();
      case "lessonComplete":   return this.playLessonComplete();
      case "tryAgain":         return this.playTryAgain();
      case "picksEarned":      return this.playPicksEarned();
      case "chestOpen":        return this.playChestOpen();
      case "coinCollect":      return this.playCoinCollect();
      case "celebrationSparkle": return this.playCelebrationSparkle();
      case "bossEnter":        return this.playBossEnter();
      case "bossVictory":      return this.playBossVictory();
      case "bossFailure":      return this.playBossFailure();
      case "rankingImproved":  return this.playRankingImproved();
      case "profileOpen":      return this.playProfileOpen();
      case "achievementUnlock":return this.playAchievementUnlock();
    }
  }

  /** Quick helper: schedule a simple tone burst */
  private tone(
    freq: number,
    startAt: number,
    duration: number,
    type: OscillatorType = "sine",
    gainPeak = 0.4,
    detune = 0
  ) {
    const ctx = this.getCtx();
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    if (detune) osc.detune.value = detune;
    env.gain.setValueAtTime(0, startAt);
    env.gain.linearRampToValueAtTime(gainPeak, startAt + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    osc.connect(env);
    env.connect(this.getSfxGain());
    osc.start(startAt);
    osc.stop(startAt + duration + 0.02);
  }

  /** Noise burst (percussive) */
  private noise(startAt: number, duration: number, gainPeak = 0.15, filterFreq = 4000) {
    const ctx = this.getCtx();
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    const env = ctx.createGain();
    env.gain.setValueAtTime(gainPeak, startAt);
    env.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    src.connect(filter);
    filter.connect(env);
    env.connect(this.getSfxGain());
    src.start(startAt);
    src.stop(startAt + duration + 0.02);
  }

  // ── Navigation sounds ────────────────────────────────────────────────────────

  private playClick() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    this.tone(880, t, 0.07, "sine", 0.25);
    this.tone(1320, t + 0.01, 0.05, "sine", 0.12);
  }

  private playPageTransition() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Soft upward sweep
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.18);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.2, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    osc.connect(env);
    env.connect(this.getSfxGain());
    osc.start(t);
    osc.stop(t + 0.3);
  }

  private playHover() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    this.tone(660, t, 0.05, "sine", 0.1);
  }

  // ── Lesson sounds ─────────────────────────────────────────────────────────────

  private playLessonStart() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Pleasant ascending chime
    [523, 659, 784].forEach((f, i) => this.tone(f, t + i * 0.12, 0.4, "sine", 0.3));
  }

  private playLessonComplete() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Major chord fanfare
    [523, 659, 784, 1047].forEach((f, i) =>
      this.tone(f, t + i * 0.08, 0.6 - i * 0.05, "sine", 0.35)
    );
    this.noise(t + 0.15, 0.3, 0.08, 6000);
  }

  private playTryAgain() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Gentle descending — not punishing
    [400, 330].forEach((f, i) => this.tone(f, t + i * 0.14, 0.25, "sine", 0.2));
  }

  private playPicksEarned() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Quick sparkle arpeggio
    [880, 1047, 1319].forEach((f, i) =>
      this.tone(f, t + i * 0.07, 0.2, "triangle", 0.25)
    );
    this.noise(t, 0.12, 0.06, 8000);
  }

  // ── Daily reward sounds ──────────────────────────────────────────────────────

  private playChestOpen() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Dramatic upward reveal
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.3);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.3, t + 0.05);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    osc.connect(env);
    env.connect(this.getSfxGain());
    osc.start(t);
    osc.stop(t + 0.55);
    this.noise(t + 0.2, 0.2, 0.1, 3000);
  }

  private playCoinCollect() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Classic coin-collect two-tone
    this.tone(988, t, 0.1, "square", 0.2);
    this.tone(1319, t + 0.08, 0.14, "square", 0.18);
  }

  private playCelebrationSparkle() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Sparkling cascade
    [1047, 1319, 1568, 2093, 1568, 1319].forEach((f, i) =>
      this.tone(f, t + i * 0.06, 0.15, "sine", 0.22)
    );
    this.noise(t, 0.5, 0.07, 10000);
  }

  // ── Boss battle sounds ───────────────────────────────────────────────────────

  private playBossEnter() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Deep ominous stab + low rumble
    this.tone(55, t, 0.8, "sawtooth", 0.5, -1200);
    this.tone(110, t, 0.6, "square", 0.3);
    this.noise(t, 0.4, 0.2, 200);
    // Dramatic rising sweep
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(80, t + 0.4);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.9);
    env.gain.setValueAtTime(0.35, t + 0.4);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
    osc.connect(env);
    env.connect(this.getSfxGain());
    osc.start(t + 0.4);
    osc.stop(t + 1.1);
  }

  private playBossVictory() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Full victory fanfare
    const melody = [
      [523, 0], [659, 0.15], [784, 0.3], [1047, 0.45],
      [784, 0.6], [1047, 0.75],
    ] as [number, number][];
    melody.forEach(([f, offset]) =>
      this.tone(f, t + offset, 0.35, "sine", 0.35)
    );
    [523, 659, 784].forEach((f) => this.tone(f, t + 0.75, 0.8, "sine", 0.18));
    this.noise(t + 0.75, 0.5, 0.1, 5000);
  }

  private playBossFailure() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Encouraging downward resolution — bittersweet not crushing
    [494, 440, 392].forEach((f, i) =>
      this.tone(f, t + i * 0.18, 0.35, "sine", 0.22)
    );
    // Gentle "try again" tail
    this.tone(330, t + 0.6, 0.4, "sine", 0.15);
  }

  // ── Leaderboard ──────────────────────────────────────────────────────────────

  private playRankingImproved() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Quick ascending pair
    this.tone(659, t, 0.15, "sine", 0.25);
    this.tone(880, t + 0.12, 0.2, "sine", 0.3);
    this.noise(t + 0.1, 0.15, 0.06, 7000);
  }

  // ── Profile ───────────────────────────────────────────────────────────────────

  private playProfileOpen() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Soft page turn
    this.tone(523, t, 0.12, "sine", 0.18);
    this.noise(t, 0.08, 0.05, 5000);
  }

  private playAchievementUnlock() {
    const ctx = this.getCtx();
    const t = ctx.currentTime;
    // Triumphant unlock chord + sparkle
    [659, 784, 988, 1319].forEach((f, i) =>
      this.tone(f, t + i * 0.06, 0.5, "sine", 0.28)
    );
    this.noise(t + 0.15, 0.4, 0.08, 8000);
    // Extra twinkle at the end
    this.tone(2093, t + 0.4, 0.2, "sine", 0.15);
  }

  // ── Background music ─────────────────────────────────────────────────────────
  /**
   * Procedurally generated ambient music: slow arpeggios over a drone,
   * giving a cosy campfire adventure feel. All parameters chosen to be
   * unobtrusive at low volumes.
   */
  private buildMenuMusic() {
    const ctx = this.getCtx();
    if (!this.musicGain) return;
    this.musicActive = true;
    this.musicGain.gain.setTargetAtTime(this.prefs.musicVolume, ctx.currentTime, 0.5);

    // Drone — a low pad
    const drone = ctx.createOscillator();
    const droneGain = ctx.createGain();
    drone.type = "sine";
    drone.frequency.value = 110; // A2
    droneGain.gain.value = 0.6;
    drone.connect(droneGain);
    droneGain.connect(this.musicGain);
    drone.start();
    this.musicOscNodes.push(drone);

    // Reverb-like: second drone slightly detuned
    const drone2 = ctx.createOscillator();
    const drone2Gain = ctx.createGain();
    drone2.type = "sine";
    drone2.frequency.value = 110.5;
    drone2Gain.gain.value = 0.3;
    drone2.connect(drone2Gain);
    drone2Gain.connect(this.musicGain);
    drone2.start();
    this.musicOscNodes.push(drone2);

    // Arpeggio loop — A minor pentatonic
    const scale = [220, 261.6, 329.6, 392, 440, 523.3, 659.3];
    let step = 0;
    let direction = 1;
    const BPM = 54;
    const beatDuration = 60 / BPM;

    const scheduleArp = () => {
      if (!this.musicActive) return;
      const now = ctx.currentTime;
      const freq = scale[step];
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(0.4, now + 0.05);
      env.gain.exponentialRampToValueAtTime(0.0001, now + beatDuration * 0.85);
      osc.connect(env);
      env.connect(this.musicGain!);
      osc.start(now);
      osc.stop(now + beatDuration);
      this.musicOscNodes.push(osc);

      step += direction;
      if (step >= scale.length - 1) direction = -1;
      if (step <= 0) direction = 1;

      setTimeout(scheduleArp, beatDuration * 1000 - 20);
    };

    scheduleArp();
  }
}

// Export singleton shortcut
export const audioManager = AudioManager.getInstance();
