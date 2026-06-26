import type { ReactNode } from "react";

export function PickIcon({ className = "", filled = true }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 28" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M12 1c5 0 10 2.5 10 8 0 6-5 13-10 18C7 22 2 15 2 9c0-5.5 5-8 10-8z" />
    </svg>
  );
}

export type World = {
  id: string;
  name: string;
  tagline: string;
  progress: number;
  total: number;
  unlocked: boolean;
  gradient: string;
  emoji: string;
};

export const worlds: World[] = [
  { id: "campfire", name: "Campfire Chords", tagline: "Where every legend begins.", progress: 12, total: 30, unlocked: true, gradient: "linear-gradient(135deg, oklch(0.72 0.18 50), oklch(0.55 0.2 30))", emoji: "🔥" },
  { id: "rhythm-forest", name: "Rhythm Forest", tagline: "Find your inner pulse.", progress: 4, total: 25, unlocked: true, gradient: "linear-gradient(135deg, oklch(0.65 0.18 80), oklch(0.5 0.18 50))", emoji: "🌲" },
  { id: "fret-canyon", name: "Fret Canyon", tagline: "Climb the neck.", progress: 0, total: 28, unlocked: false, gradient: "linear-gradient(135deg, oklch(0.5 0.12 40), oklch(0.32 0.06 30))", emoji: "🏜️" },
  { id: "metal-mountain", name: "Mountain of Metal", tagline: "Riffs forged in fire.", progress: 0, total: 32, unlocked: false, gradient: "linear-gradient(135deg, oklch(0.4 0.08 30), oklch(0.25 0.04 30))", emoji: "⛰️" },
  { id: "arena-legends", name: "Arena of Legends", tagline: "Where masters compete.", progress: 0, total: 40, unlocked: false, gradient: "linear-gradient(135deg, oklch(0.55 0.2 20), oklch(0.3 0.1 20))", emoji: "🏟️" },
];

export type Level = { n: number; title: string; type: "lesson" | "challenge" | "boss"; done: boolean };

export const levels: Record<string, Level[]> = {
  campfire: [
    { n: 1, title: "Learn G chord", type: "lesson", done: true },
    { n: 2, title: "Switch G to C", type: "lesson", done: true },
    { n: 3, title: "Strumming Pattern 1", type: "lesson", done: true },
    { n: 4, title: "Chord Challenge", type: "challenge", done: false },
    { n: 5, title: "Boss: Stand By Me", type: "boss", done: false },
    { n: 6, title: "Learn D chord", type: "lesson", done: false },
    { n: 7, title: "Switch G–C–D", type: "lesson", done: false },
    { n: 8, title: "Strumming Pattern 2", type: "lesson", done: false },
  ],
};

export function Card({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-3xl bg-card border border-border p-5 ${className}`} style={style}>{children}</div>
  );
}
