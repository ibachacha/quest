import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Play } from "lucide-react";
import { Card } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";
import { useEffect } from "react";

export const Route = createFileRoute("/app/lesson/$levelId")({
  component: LessonScreen,
});

function ChordDiagram() {
  const dots = [
    { string: 0, fret: 3 },
    { string: 1, fret: 2 },
    { string: 5, fret: 3 },
  ];
  const strings = 6;
  const frets = 4;
  return (
    <svg viewBox="0 0 220 240" className="w-full max-w-[220px] mx-auto">
      <rect x="20" y="30" width="180" height="190" rx="8" fill="oklch(0.95 0.04 70)" />
      <rect x="20" y="30" width="180" height="10" fill="oklch(0.2 0.03 40)" />
      {Array.from({ length: strings }).map((_, i) => (
        <line key={`s${i}`} x1={20 + (i * 180) / (strings - 1)} y1={40} x2={20 + (i * 180) / (strings - 1)} y2={220} stroke="oklch(0.3 0.04 40)" strokeWidth={1.5} />
      ))}
      {Array.from({ length: frets + 1 }).map((_, i) => (
        <line key={`f${i}`} x1={20} y1={40 + (i * 180) / frets} x2={200} y2={40 + (i * 180) / frets} stroke="oklch(0.4 0.04 40)" strokeWidth={1} />
      ))}
      {dots.map((d, i) => (
        <circle key={i}
          cx={20 + (d.string * 180) / (strings - 1)}
          cy={40 + ((d.fret - 0.5) * 180) / frets}
          r={12} fill="oklch(0.65 0.22 40)" stroke="oklch(0.18 0.03 40)" strokeWidth={2} />
      ))}
    </svg>
  );
}

function LessonScreen() {
  const { levelId } = Route.useParams();
  const { play } = useAudio();

  // Chime when lesson mounts
  useEffect(() => {
    const t = setTimeout(() => play("lessonStart"), 300);
    return () => clearTimeout(t);
  }, [play]);

  return (
    <div className="px-5 pt-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/app/worlds/$worldId" params={{ worldId: "campfire" }}
              onClick={() => play("click")}
              className="w-10 h-10 rounded-2xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Lesson · Level {levelId}</p>
          <h1 className="text-2xl font-black">Open Chord: G</h1>
        </div>
      </div>

      <Card className="text-center" style={{ background: "linear-gradient(160deg, oklch(0.25 0.04 50), oklch(0.2 0.03 40))" }}>
        <ChordDiagram />
        <p className="mt-3 text-xs uppercase tracking-widest text-accent font-bold">G Major</p>
      </Card>

      <Card>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Place your <span className="text-foreground font-bold">middle finger</span> on the 6th string, 3rd fret. <span className="text-foreground font-bold">Index</span> on the 5th, 2nd. <span className="text-foreground font-bold">Ring</span> on the 1st, 3rd. Strum all six strings.
        </p>
      </Card>

      <button onClick={() => play("click")}
              className="w-full rounded-2xl bg-card border border-border py-3.5 font-bold flex items-center justify-center gap-2">
        <Play className="w-4 h-4 text-primary" /> Listen
      </button>

      <Card>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Try it</p>
        <p className="mt-1 text-sm">Hold the chord for 5 seconds. Strum slowly. Make sure every string rings.</p>
      </Card>

      <Link to="/app/challenge/$levelId" params={{ levelId }}
            onClick={() => play("click")}
            className="block text-center rounded-2xl py-4 font-black text-primary-foreground shadow-[var(--shadow-ember)]"
            style={{ background: "var(--gradient-ember)" }}>
        Next: Challenge
      </Link>
    </div>
  );
}
