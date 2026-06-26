import { createFileRoute } from "@tanstack/react-router";
import { Flame, Crown, Music2, Settings, X, Volume2, VolumeX, Music, BellOff } from "lucide-react";
import { Card, PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/app/profile")({
  component: ProfileScreen,
});

const achievements = [
  { icon: "🔥", title: "Week Warrior", desc: "7-day streak", isNew: false },
  { icon: "🎸", title: "First Strum", desc: "Played your first chord", isNew: false },
  { icon: "🏕️", title: "Campfire Cleared", desc: "Beat World 1 boss", isNew: true },
  { icon: "🥇", title: "Top 250", desc: "Climbed the ranks", isNew: false },
];

// ── Settings Panel ────────────────────────────────────────────────────────────

function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { play, prefs, setMusicEnabled, setSfxEnabled, setMusicVolume, setSfxVolume } = useAudio();

  function handleToggleMusic() {
    play("click");
    setMusicEnabled(!prefs.musicEnabled);
  }

  function handleToggleSfx() {
    // Play before disabling so they hear the last click
    if (prefs.sfxEnabled) play("click");
    setSfxEnabled(!prefs.sfxEnabled);
    if (!prefs.sfxEnabled) setTimeout(() => play("click"), 100);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
         onClick={() => { play("click"); onClose(); }}>
      <div className="w-full max-w-sm rounded-3xl border border-border overflow-hidden"
           style={{ background: "linear-gradient(160deg, oklch(0.22 0.04 50), oklch(0.17 0.03 40))" }}
           onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border">
          <h2 className="text-xl font-black">Settings</h2>
          <button onClick={() => { play("click"); onClose(); }}
                  className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Audio section */}
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-4">Audio</p>

            {/* Sound Effects toggle */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {prefs.sfxEnabled ? <Volume2 className="w-5 h-5 text-primary" /> : <VolumeX className="w-5 h-5 text-muted-foreground" />}
                <div>
                  <p className="font-bold text-sm">Sound Effects</p>
                  <p className="text-xs text-muted-foreground">Clicks, chimes & rewards</p>
                </div>
              </div>
              <button onClick={handleToggleSfx}
                      className={`relative w-12 h-6 rounded-full transition-colors ${prefs.sfxEnabled ? "bg-primary" : "bg-muted"}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${prefs.sfxEnabled ? "translate-x-7" : "translate-x-1"}`} />
              </button>
            </div>

            {/* SFX Volume slider */}
            {prefs.sfxEnabled && (
              <div className="mb-5 pl-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-14">Volume</span>
                  <input type="range" min={0} max={1} step={0.05}
                         value={prefs.sfxVolume}
                         onChange={(e) => setSfxVolume(Number(e.target.value))}
                         className="flex-1 accent-primary" />
                  <span className="text-xs text-muted-foreground w-8 text-right">{Math.round(prefs.sfxVolume * 100)}%</span>
                </div>
              </div>
            )}

            {/* Music toggle */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {prefs.musicEnabled ? <Music className="w-5 h-5 text-accent" /> : <BellOff className="w-5 h-5 text-muted-foreground" />}
                <div>
                  <p className="font-bold text-sm">Background Music</p>
                  <p className="text-xs text-muted-foreground">Ambient menu music</p>
                </div>
              </div>
              <button onClick={handleToggleMusic}
                      className={`relative w-12 h-6 rounded-full transition-colors ${prefs.musicEnabled ? "bg-accent" : "bg-muted"}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${prefs.musicEnabled ? "translate-x-7" : "translate-x-1"}`} />
              </button>
            </div>

            {/* Music Volume slider */}
            {prefs.musicEnabled && (
              <div className="pl-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-14">Volume</span>
                  <input type="range" min={0} max={1} step={0.05}
                         value={prefs.musicVolume}
                         onChange={(e) => setMusicVolume(Number(e.target.value))}
                         className="flex-1 accent-accent" />
                  <span className="text-xs text-muted-foreground w-8 text-right">{Math.round(prefs.musicVolume * 100)}%</span>
                </div>
              </div>
            )}
          </div>

          {/* Info blurb */}
          <p className="text-xs text-muted-foreground text-center pb-1">
            Preferences are saved automatically between sessions.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Profile Screen ─────────────────────────────────────────────────────────────

function ProfileScreen() {
  const { play } = useAudio();
  const [showSettings, setShowSettings] = useState(false);
  const hasFiredProfileSound = useRef(false);
  const firedAchievements = useRef(new Set<string>());

  useEffect(() => {
    if (!hasFiredProfileSound.current) {
      hasFiredProfileSound.current = true;
      setTimeout(() => play("profileOpen"), 200);
    }
  }, [play]);

  function handleAchievementClick(title: string, isNew: boolean) {
    if (isNew && !firedAchievements.current.has(title)) {
      firedAchievements.current.add(title);
      play("achievementUnlock");
    } else {
      play("click");
    }
  }

  return (
    <div className="px-5 pt-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black">Profile</h1>
        <button onClick={() => { play("click"); setShowSettings(true); }}
                className="w-10 h-10 rounded-2xl bg-card border border-border flex items-center justify-center">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      <Card className="flex items-center gap-4" style={{ background: "linear-gradient(160deg, oklch(0.28 0.06 50), oklch(0.2 0.03 40))" }}>
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-primary-foreground shadow-[var(--shadow-ember)]"
             style={{ background: "var(--gradient-ember)" }}>JR</div>
        <div>
          <p className="font-black text-xl">Jamie</p>
          <p className="text-xs text-muted-foreground">@jamie.riff</p>
          <p className="text-sm font-bold text-primary mt-1">Level 7 · Apprentice</p>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center !p-3">
          <PickIcon className="w-5 h-6 mx-auto text-primary" />
          <p className="text-lg font-black mt-1">420</p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Picks</p>
        </Card>
        <Card className="text-center !p-3">
          <Flame className="w-5 h-5 mx-auto text-accent" />
          <p className="text-lg font-black mt-1">28</p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Best Streak</p>
        </Card>
        <Card className="text-center !p-3">
          <Crown className="w-5 h-5 mx-auto text-primary" />
          <p className="text-lg font-black mt-1">2</p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Bosses</p>
        </Card>
      </div>

      <Card>
        <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Skills</p>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between"><span>Chords learned</span><span className="font-black text-primary">14</span></div>
          <div className="flex justify-between"><span>Strumming patterns</span><span className="font-black text-primary">6</span></div>
          <div className="flex justify-between"><span>Boss songs defeated</span><span className="font-black text-primary">2</span></div>
          <div className="flex justify-between"><span>Lessons completed</span><span className="font-black text-primary">37</span></div>
        </div>
      </Card>

      <div>
        <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-3">Achievements</p>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((a) => (
            <button key={a.title} onClick={() => handleAchievementClick(a.title, a.isNew)}
                    className="text-left">
              <Card className={`relative ${a.isNew ? "border-accent/60" : ""}`}>
                {a.isNew && (
                  <span className="absolute top-2 right-2 text-[10px] font-black uppercase text-accent bg-accent/10 px-1.5 py-0.5 rounded-full">New!</span>
                )}
                <div className="text-2xl">{a.icon}</div>
                <p className="font-black text-sm mt-1">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.desc}</p>
              </Card>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-3">Pick collection</p>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 12 }).map((_, i) => {
            const owned = i < 7;
            return (
              <div key={i} className={`aspect-square rounded-xl flex items-center justify-center ${owned ? "shadow-[var(--shadow-ember)]" : "bg-muted text-muted-foreground/30"}`}
                   style={owned ? { background: `linear-gradient(135deg, oklch(${0.55 + (i % 4) * 0.05} 0.2 ${30 + i * 15}), oklch(0.4 0.15 ${20 + i * 12}))` } : undefined}>
                <PickIcon className={`w-5 h-6 ${owned ? "text-primary-foreground" : ""}`} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </div>
  );
}
