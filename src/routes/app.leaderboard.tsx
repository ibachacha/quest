import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Flame } from "lucide-react";
import { PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";

export const Route = createFileRoute("/app/leaderboard")({
  component: LeaderboardScreen,
});

const global = [
  { rank: 1, name: "RiffMaster", picks: 9820, streak: 87 },
  { rank: 2, name: "AcousticAva", picks: 8740, streak: 64 },
  { rank: 3, name: "StringSamurai", picks: 7510, streak: 41 },
  { rank: 4, name: "ChordKid", picks: 6200, streak: 22 },
  { rank: 5, name: "EmberPick", picks: 5430, streak: 19 },
  { rank: 248, name: "Jamie (You)", picks: 420, streak: 12, me: true },
  { rank: 249, name: "FretFox", picks: 415, streak: 9 },
];

const friends = [
  { rank: 1, name: "Alex", picks: 980, streak: 21 },
  { rank: 2, name: "Jamie (You)", picks: 420, streak: 12, me: true },
  { rank: 3, name: "Sam", picks: 380, streak: 7 },
  { rank: 4, name: "Robin", picks: 210, streak: 3 },
];

function LeaderboardScreen() {
  const [tab, setTab] = useState<"global" | "friends">("global");
  const list = tab === "global" ? global : friends;
  const { play } = useAudio();
  const hasFiredRankSound = useRef(false);

  // Fire ranking-improved sound once on mount
  useEffect(() => {
    if (!hasFiredRankSound.current) {
      hasFiredRankSound.current = true;
      setTimeout(() => play("rankingImproved"), 600);
    }
  }, [play]);

  function handleTabChange(t: "global" | "friends") {
    play("click");
    setTab(t);
  }

  return (
    <div className="px-5 pt-6 space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">This week</p>
        <h1 className="text-3xl font-black">Leaderboard</h1>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-card border border-border p-1">
        {(["global", "friends"] as const).map((t) => (
          <button key={t} onClick={() => handleTabChange(t)}
                  className={`py-2 rounded-xl text-sm font-bold capitalize transition ${tab === t ? "text-primary-foreground" : "text-muted-foreground"}`}
                  style={tab === t ? { background: "var(--gradient-ember)" } : undefined}>
            {t}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {list.map((u) => (
          <div key={u.rank + u.name}
               className={`rounded-2xl border p-3 flex items-center gap-3 ${u.me ? "border-primary shadow-[var(--shadow-ember)]" : "border-border bg-card"}`}
               style={u.me ? { background: "linear-gradient(135deg, oklch(0.3 0.08 50), oklch(0.22 0.04 40))" } : undefined}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm ${u.rank <= 3 ? "text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                 style={u.rank <= 3 ? { background: "var(--gradient-ember)" } : undefined}>
              {u.rank}
            </div>
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-sm">{u.name[0]}</div>
            <div className="flex-1">
              <p className="font-black text-sm">{u.name}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1 text-primary"><PickIcon className="w-3 h-4" />{u.picks.toLocaleString()}</span>
                <span className="flex items-center gap-1 text-accent"><Flame className="w-3 h-3" />{u.streak}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
