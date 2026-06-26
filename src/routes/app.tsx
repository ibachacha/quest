import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Home, Map, Music2, Trophy, User, X, Gift } from "lucide-react";
import { useEffect, useState } from "react";
import { PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";
import { audioManager } from "@/lib/audio/AudioManager";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "FretQuest — Your Quest" },
      { name: "description", content: "Play, learn, and master guitar with FretQuest." },
    ],
  }),
  component: AppShell,
});

const tabs = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/app/worlds", label: "Worlds", icon: Map, exact: false },
  { to: "/app/practice", label: "Practice", icon: Music2, exact: false },
  { to: "/app/leaderboard", label: "Ranks", icon: Trophy, exact: false },
  { to: "/app/profile", label: "You", icon: User, exact: false },
] as const;

function AppShell() {
  const [showReward, setShowReward] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { play } = useAudio();

  // Initialise AudioContext on first interaction (browser requirement)
  useEffect(() => {
    const wake = () => {
      audioManager.startMenuMusic();
      window.removeEventListener("pointerdown", wake);
    };
    window.addEventListener("pointerdown", wake, { once: true });
    return () => window.removeEventListener("pointerdown", wake);
  }, []);

  // Play page-transition sound on route change
  const prevPath = useEffect(() => {
    play("pageTransition");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const k = "fq_reward_shown";
    if (typeof window !== "undefined" && !sessionStorage.getItem(k)) {
      const t = setTimeout(() => setShowReward(true), 700);
      sessionStorage.setItem(k, "1");
      return () => clearTimeout(t);
    }
  }, []);

  function handleClaimReward() {
    play("chestOpen");
    setTimeout(() => play("coinCollect"), 350);
    setTimeout(() => play("celebrationSparkle"), 650);
    setShowReward(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="mx-auto max-w-md min-h-screen flex flex-col relative pb-24"
           style={{ backgroundImage: "var(--gradient-glow)" }}>
        <Outlet />
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 px-3 pb-3">
        <div className="rounded-3xl bg-card/95 backdrop-blur border border-border shadow-[var(--shadow-ember)] flex items-center justify-between px-2 py-2">
          {tabs.map((t) => {
            const active = t.exact ? pathname === t.to : pathname.startsWith(t.to);
            const Icon = t.icon;
            return (
              <Link key={t.to} to={t.to}
                    onClick={() => play("click")}
                    className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-2xl transition ${active ? "text-primary-foreground" : "text-muted-foreground"}`}
                    style={active ? { background: "var(--gradient-ember)" } : undefined}>
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-bold">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {showReward && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
             onClick={() => { play("click"); setShowReward(false); }}>
          <div className="w-full max-w-sm rounded-3xl p-6 text-center relative overflow-hidden border border-border"
               style={{ background: "linear-gradient(160deg, oklch(0.28 0.05 50), oklch(0.2 0.03 40))" }}
               onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { play("click"); setShowReward(false); }}
                    className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
            <div className="absolute inset-0 pointer-events-none"
                 style={{ background: "radial-gradient(circle at 50% 30%, oklch(0.72 0.2 60 / 0.4), transparent 60%)" }} />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-accent font-bold">Daily Reward</p>
              <h2 className="mt-1 text-3xl font-black">Day 7</h2>
              <div className="my-6 flex justify-center">
                <div className="w-28 h-28 rounded-3xl flex items-center justify-center text-6xl shadow-[var(--shadow-ember)]"
                     style={{ background: "var(--gradient-ember)" }}>
                  <Gift className="w-14 h-14 text-primary-foreground" />
                </div>
              </div>
              <p className="text-2xl font-black text-primary">+50 Picks</p>
              <p className="text-sm text-muted-foreground mt-1">A week-long streak. You're on fire.</p>
              <button onClick={handleClaimReward}
                      className="mt-6 w-full rounded-2xl py-3.5 font-bold text-primary-foreground shadow-[var(--shadow-ember)]"
                      style={{ background: "var(--gradient-ember)" }}>
                Claim Reward
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { PickIcon };
