import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Music2, Trophy, Sparkles, ChevronRight } from "lucide-react";
import { PickIcon, Card } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";

export const Route = createFileRoute("/app/")({
  component: HomeScreen,
});

function HomeScreen() {
  const { play } = useAudio();

  return (
    <div className="px-5 pt-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black text-primary-foreground"
               style={{ background: "var(--gradient-ember)" }}>JR</div>
          <div>
            <p className="text-xs text-muted-foreground">Welcome back,</p>
            <p className="font-black">Jamie · <span className="text-primary">Lv. 7</span></p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1 font-bold text-primary"><PickIcon className="w-4 h-5" />420</span>
          <span className="flex items-center gap-1 font-bold text-accent"><Flame className="w-4 h-4" />12</span>
        </div>
      </div>

      {/* Continue Journey card */}
      <div className="rounded-3xl p-6 text-primary-foreground shadow-[var(--shadow-ember)] relative overflow-hidden"
           style={{ background: "var(--gradient-ember)" }}>
        <div className="absolute -right-8 -top-8 text-[140px] opacity-20 select-none">🔥</div>
        <p className="text-xs uppercase tracking-widest font-bold opacity-80">Continue Journey</p>
        <h2 className="mt-1 text-2xl font-black">World 1 · Campfire Chords</h2>
        <p className="text-sm opacity-90 mt-1">Level 3 of 30 · Strumming Pattern 1</p>
        <div className="mt-4 h-2 rounded-full bg-black/30 overflow-hidden">
          <div className="h-full bg-primary-foreground" style={{ width: "40%" }} />
        </div>
        <Link to="/app/lesson/$levelId" params={{ levelId: "3" }}
              onClick={() => play("click")}
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-background text-foreground px-5 py-3 font-bold text-sm">
          Resume <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Quick actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/app/practice" onClick={() => play("click")}><Card className="h-full">
            <Music2 className="w-6 h-6 text-primary mb-2" />
            <p className="font-black">Daily Practice</p>
            <p className="text-xs text-muted-foreground mt-1">5 min warm-up</p>
          </Card></Link>
          <Link to="/app/challenge/$levelId" params={{ levelId: "4" }} onClick={() => play("click")}><Card className="h-full">
            <Sparkles className="w-6 h-6 text-accent mb-2" />
            <p className="font-black">Challenge</p>
            <p className="text-xs text-muted-foreground mt-1">Earn 3 picks</p>
          </Card></Link>
          <Link to="/app/worlds" onClick={() => play("click")}><Card className="h-full">
            <div className="text-2xl mb-1">🗺️</div>
            <p className="font-black">Worlds</p>
            <p className="text-xs text-muted-foreground mt-1">2 unlocked</p>
          </Card></Link>
          <Link to="/app/leaderboard" onClick={() => play("click")}><Card className="h-full">
            <Trophy className="w-6 h-6 text-primary mb-2" />
            <p className="font-black">Leaderboard</p>
            <p className="text-xs text-muted-foreground mt-1">Rank #248</p>
          </Card></Link>
        </div>
      </div>

      {/* Today's tip */}
      <Card className="flex items-center gap-3">
        <div className="text-3xl">💡</div>
        <div>
          <p className="font-black text-sm">Tip of the day</p>
          <p className="text-xs text-muted-foreground">Curl your fingertips — clean chords come from the angle, not the squeeze.</p>
        </div>
      </Card>
    </div>
  );
}
