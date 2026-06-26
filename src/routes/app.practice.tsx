import { createFileRoute, Link } from "@tanstack/react-router";
import { Music2, Timer, Shuffle, Mic2 } from "lucide-react";
import { Card } from "@/lib/fretquest";

export const Route = createFileRoute("/app/practice")({
  component: PracticeScreen,
});

const drills = [
  { icon: Timer, title: "5-Minute Warm-up", desc: "Loosen up before you play", time: "5 min" },
  { icon: Shuffle, title: "Chord Shuffle", desc: "Random chord swaps", time: "10 min" },
  { icon: Music2, title: "Strumming Lab", desc: "Lock in your rhythm", time: "8 min" },
  { icon: Mic2, title: "Ear Training", desc: "Name that chord", time: "6 min" },
];

function PracticeScreen() {
  return (
    <div className="px-5 pt-6 space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Free play</p>
        <h1 className="text-3xl font-black">Practice</h1>
        <p className="text-sm text-muted-foreground mt-1">Sharpen up between quests.</p>
      </div>
      <Card style={{ background: "linear-gradient(135deg, oklch(0.55 0.18 70), oklch(0.4 0.15 50))" }}>
        <p className="text-xs uppercase tracking-widest font-bold text-primary-foreground/80">Today's pick</p>
        <h3 className="text-xl font-black text-primary-foreground mt-1">Metronome Marathon</h3>
        <p className="text-sm text-primary-foreground/80 mt-1">Stay on the click for 60 seconds straight.</p>
        <Link to="/app/challenge/$levelId" params={{ levelId: "4" }}
              className="mt-4 inline-block rounded-xl bg-background text-foreground px-4 py-2 font-bold text-sm">Start</Link>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        {drills.map((d) => (
          <Card key={d.title}>
            <d.icon className="w-6 h-6 text-primary mb-2" />
            <p className="font-black text-sm">{d.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{d.desc}</p>
            <p className="text-[10px] text-accent font-bold mt-2 uppercase tracking-wider">{d.time}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}