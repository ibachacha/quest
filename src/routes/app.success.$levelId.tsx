import { createFileRoute, Link } from "@tanstack/react-router";
import { PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";
import { useEffect } from "react";

export const Route = createFileRoute("/app/success/$levelId")({
  component: SuccessScreen,
});

function Confetti() {
  const pieces = Array.from({ length: 24 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 8) * 0.15;
        const colors = ["oklch(0.72 0.18 50)", "oklch(0.78 0.16 70)", "oklch(0.65 0.22 35)", "oklch(0.85 0.12 90)"];
        return (
          <span key={i}
                className="absolute top-0 w-2 h-3 rounded-sm animate-[fall_2.5s_linear_infinite]"
                style={{ left: `${left}%`, background: colors[i % 4], animationDelay: `${delay}s` }} />
        );
      })}
      <style>{`@keyframes fall { 0%{transform:translateY(-20px) rotate(0deg);opacity:1} 100%{transform:translateY(110vh) rotate(540deg);opacity:0} }`}</style>
    </div>
  );
}

function SuccessScreen() {
  const { levelId } = Route.useParams();
  const next = String(Number(levelId) + 1);
  const { play } = useAudio();

  // Play celebration on mount
  useEffect(() => {
    const t1 = setTimeout(() => play("celebrationSparkle"), 200);
    const t2 = setTimeout(() => play("lessonComplete"), 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [play]);

  return (
    <div className="px-5 pt-10 pb-8 min-h-[80vh] flex flex-col items-center justify-center text-center relative">
      <Confetti />
      <div className="relative">
        <p className="text-xs uppercase tracking-widest text-accent font-bold">Level Complete</p>
        <h1 className="text-5xl font-black mt-2">Awesome!</h1>
        <p className="text-muted-foreground mt-2">You completed Level {levelId}</p>

        <div className="my-8 flex items-center justify-center gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-16 h-20 rounded-2xl flex items-center justify-center shadow-[var(--shadow-ember)] animate-pulse"
                 style={{ background: "var(--gradient-ember)", animationDelay: `${i * 0.15}s` }}>
              <PickIcon className="w-8 h-10 text-primary-foreground" />
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 mb-8">
          <div className="rounded-2xl bg-card border border-border px-4 py-2 text-sm font-black text-primary">+10 Picks</div>
          <div className="rounded-2xl bg-card border border-border px-4 py-2 text-sm font-black text-accent">+1 Streak 🔥</div>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
          <Link to="/app/lesson/$levelId" params={{ levelId: next }}
                onClick={() => play("click")}
                className="rounded-2xl py-4 font-black text-primary-foreground shadow-[var(--shadow-ember)]"
                style={{ background: "var(--gradient-ember)" }}>
            Next Level
          </Link>
          <Link to="/app/worlds/$worldId" params={{ worldId: "campfire" }}
                onClick={() => play("click")}
                className="rounded-2xl py-4 font-bold bg-card border border-border">
            Back to Map
          </Link>
        </div>
      </div>
    </div>
  );
}
