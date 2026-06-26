import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, ChevronRight } from "lucide-react";
import { worlds } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";

export const Route = createFileRoute("/app/worlds/")({
  component: WorldsScreen,
});

function WorldsScreen() {
  const { play } = useAudio();

  return (
    <div className="px-5 pt-6 space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Your map</p>
        <h1 className="text-3xl font-black">Worlds</h1>
        <p className="text-sm text-muted-foreground mt-1">Five lands of riffs, rhythm, and rebellion.</p>
      </div>
      <div className="space-y-4">
        {worlds.map((w, i) => {
          const inner = (
            <div className="rounded-3xl p-5 relative overflow-hidden shadow-[var(--shadow-ember)]"
                 style={{ background: w.gradient }}>
              <div className="absolute -right-4 -bottom-6 text-[110px] opacity-25 select-none">{w.emoji}</div>
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold opacity-80 text-primary-foreground">World {i + 1}</p>
                  <h3 className="text-xl font-black text-primary-foreground">{w.name}</h3>
                  <p className="text-sm text-primary-foreground/80 mt-1">{w.tagline}</p>
                </div>
                {!w.unlocked && (
                  <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </div>
              <div className="relative mt-5">
                <div className="flex items-center justify-between text-xs font-bold text-primary-foreground/90">
                  <span>{w.progress}/{w.total} levels</span>
                  {w.unlocked && <span className="flex items-center gap-1">Open <ChevronRight className="w-3 h-3" /></span>}
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-black/30 overflow-hidden">
                  <div className="h-full bg-primary-foreground" style={{ width: `${(w.progress / w.total) * 100}%` }} />
                </div>
              </div>
              {!w.unlocked && <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]" />}
            </div>
          );
          return w.unlocked ? (
            <Link key={w.id} to="/app/worlds/$worldId" params={{ worldId: w.id }}
                  onClick={() => play("click")}>{inner}</Link>
          ) : (
            <div key={w.id} className="opacity-80">{inner}</div>
          );
        })}
      </div>
    </div>
  );
}
