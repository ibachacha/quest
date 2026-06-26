import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Lock, Check, Swords, Crown } from "lucide-react";
import { worlds, levels, PickIcon } from "@/lib/fretquest";
import { useAudio } from "@/hooks/useAudio";

export const Route = createFileRoute("/app/worlds/$worldId")({
  component: LevelMap,
  notFoundComponent: () => <div className="p-6">World not found</div>,
});

function LevelMap() {
  const { worldId } = Route.useParams();
  const world = worlds.find((w) => w.id === worldId);
  if (!world) throw notFound();
  const list = levels[worldId] ?? levels.campfire;
  const { play } = useAudio();

  return (
    <div className="pt-6">
      <div className="px-5 flex items-center gap-3">
        <Link to="/app/worlds"
              onClick={() => play("click")}
              className="w-10 h-10 rounded-2xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">World</p>
          <h1 className="text-2xl font-black">{world.name}</h1>
        </div>
      </div>

      <div className="mt-6 px-5 relative">
        <div className="absolute left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 rounded-full bg-border" />
        <div className="space-y-6 relative">
          {list.map((lvl, i) => {
            const side = i % 2 === 0 ? "left" : "right";
            const locked = !lvl.done && i > 0 && !list[i - 1].done;
            const to = lvl.type === "challenge" ? "/app/challenge/$levelId" : "/app/lesson/$levelId";
            const Icon = lvl.type === "boss" ? Crown : lvl.type === "challenge" ? Swords : PickIcon;

            const handleClick = () => {
              if (lvl.type === "boss") play("bossEnter");
              else play("click");
            };

            const node = (
              <div className={`flex items-center gap-3 ${side === "right" ? "flex-row-reverse text-right" : ""}`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-[var(--shadow-ember)] shrink-0 ${locked ? "bg-muted text-muted-foreground" : ""}`}
                     style={!locked ? { background: lvl.done ? "var(--gradient-ember)" : "linear-gradient(135deg, oklch(0.4 0.08 40), oklch(0.28 0.05 40))" } : undefined}>
                  {locked ? <Lock className="w-5 h-5" /> : lvl.done ? <Check className="w-6 h-6 text-primary-foreground" /> : <Icon className="w-6 h-6 text-primary-foreground" />}
                </div>
                <div className={`flex-1 rounded-2xl bg-card border border-border p-3 ${locked ? "opacity-60" : ""}`}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Lv. {lvl.n} · {lvl.type}</p>
                  <p className="font-black text-sm">{lvl.title}</p>
                </div>
              </div>
            );
            return locked ? (
              <div key={lvl.n}>{node}</div>
            ) : (
              <Link key={lvl.n} to={to} params={{ levelId: String(lvl.n) }} onClick={handleClick}>{node}</Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
