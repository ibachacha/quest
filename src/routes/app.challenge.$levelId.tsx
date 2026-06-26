import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Play } from "lucide-react";
import { useState } from "react";
import { Card, PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";

export const Route = createFileRoute("/app/challenge/$levelId")({
  component: ChallengeScreen,
});

function ChallengeScreen() {
  const { levelId } = Route.useParams();
  const navigate = useNavigate();
  const [picks, setPicks] = useState(0);
  const [checking, setChecking] = useState(false);
  const { play } = useAudio();

  function check() {
    setChecking(true);
    let n = 0;
    const t = setInterval(() => {
      n++;
      setPicks(n);
      play("picksEarned");
      if (n >= 3) {
        clearInterval(t);
        setTimeout(() => {
          play("lessonComplete");
          setTimeout(() => navigate({ to: "/app/success/$levelId", params: { levelId } }), 600);
        }, 200);
      }
    }, 280);
  }

  return (
    <div className="px-5 pt-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/app/lesson/$levelId" params={{ levelId }}
              onClick={() => play("click")}
              className="w-10 h-10 rounded-2xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs uppercase tracking-widest text-accent font-bold">Challenge</p>
          <h1 className="text-2xl font-black">Play the G chord</h1>
        </div>
      </div>

      <Card className="text-center py-8" style={{ background: "linear-gradient(160deg, oklch(0.28 0.06 50), oklch(0.2 0.03 40))" }}>
        <div className="text-7xl">🎸</div>
        <p className="mt-3 text-sm text-muted-foreground">Tap "Check Answer" when you've nailed it.</p>
      </Card>

      <div className="flex items-center justify-center gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`w-14 h-16 rounded-2xl border-2 flex items-center justify-center transition-all ${i < picks ? "border-primary text-primary scale-110" : "border-border text-muted-foreground/40"}`}
               style={i < picks ? { background: "var(--gradient-ember)", color: "oklch(0.18 0.03 40)" } : undefined}>
            <PickIcon className="w-7 h-9" filled={i < picks} />
          </div>
        ))}
      </div>

      <button onClick={() => play("click")}
              className="w-full rounded-2xl bg-card border border-border py-3.5 font-bold flex items-center justify-center gap-2">
        <Play className="w-4 h-4 text-primary" /> Listen Again
      </button>

      <button onClick={check} disabled={checking}
              className="w-full rounded-2xl py-4 font-black text-primary-foreground shadow-[var(--shadow-ember)] disabled:opacity-70"
              style={{ background: "var(--gradient-ember)" }}>
        {checking ? "Listening..." : "Check Answer"}
      </button>
    </div>
  );
}
