import { createFileRoute } from "@tanstack/react-router";
import heroGuitar from "@/assets/hero-guitar.jpg";
import pickImg from "@/assets/pick.jpg";
import chordHands from "@/assets/chord-hands.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FretQuest — Learn Guitar. Earn Picks. Become a Legend." },
      { name: "description", content: "A story-driven guitar learning game. Progress through worlds, master chords, complete challenges, and earn picks." },
      { property: "og:title", content: "FretQuest — Play. Learn. Master." },
      { property: "og:description", content: "Story-driven guitar learning. Worlds, chords, challenges, picks." },
    ],
  }),
  component: Index,
});

const features = [
  { title: "Story Mode", desc: "Progress through worlds and levels that turn practice into an adventure." },
  { title: "Chords & Strumming", desc: "Short, focused lessons that build real muscle memory — not theory dumps." },
  { title: "Daily Challenges", desc: "Test your skills, keep your streak, and climb the global leaderboard." },
  { title: "Earn Picks", desc: "Unlock new worlds, themes and avatars with picks you earn from playing." },
  { title: "Offline Lessons", desc: "Practice anywhere — your progress syncs the moment you're back online." },
  { title: "Compete Worldwide", desc: "Friends and globals leaderboards keep the rivalry warm." },
];

const worlds = [
  { n: "01", name: "The Beginner Path", desc: "First chords, first wins.", img: chordHands },
  { n: "02", name: "Strumming Forest", desc: "Find your rhythm.", img: heroGuitar },
  { n: "03", name: "Chord Canyon", desc: "Barre chords and beyond.", img: pickImg },
  { n: "04", name: "Legends' Stage", desc: "Play like the greats.", img: heroGuitar },
];

function PickIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 28" className={className} fill="currentColor" aria-hidden>
      <path d="M12 1c5 0 10 2.5 10 8 0 6-5 13-10 18C7 22 2 15 2 9c0-5.5 5-8 10-8z" />
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/70 border-b border-border">
        <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="text-primary"><PickIcon className="w-6 h-7" /></span>
            <span className="text-xl font-black tracking-tight">FretQuest</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#worlds" className="hover:text-foreground transition">Worlds</a>
            <a href="#how" className="hover:text-foreground transition">How it works</a>
            <a href="/app" className="hover:text-foreground transition">Download</a>
          </div>
          <a href="/app" className="rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-bold hover:opacity-90 transition">Get the app</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-80"
          style={{ background: "var(--gradient-glow)" }}
        />
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Now in early access
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
              Play. Learn. Master.
              <span className="block bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-ember)" }}>
                Rock your story.
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              FretQuest turns guitar practice into a story-driven adventure. Travel through worlds, master chords, earn picks, and climb the leaderboard — one riff at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/app" className="rounded-2xl px-6 py-3.5 font-bold text-primary-foreground shadow-[var(--shadow-ember)]" style={{ background: "var(--gradient-ember)" }}>
                Start your quest
              </a>
              <a href="#worlds" className="rounded-2xl px-6 py-3.5 font-bold border border-border hover:bg-card transition">
                Explore worlds
              </a>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["12K+", "Players"],
                ["60", "Levels"],
                ["4.9★", "Rating"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="text-2xl font-black text-primary">{k}</dt>
                  <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] blur-3xl opacity-40" style={{ background: "var(--gradient-ember)" }} />
            <div className="relative rounded-[2rem] overflow-hidden border border-border shadow-[var(--shadow-ember)]">
              <img src={heroGuitar} alt="Acoustic guitar headstock in warm light" width={1536} height={1024} className="w-full h-[520px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Now playing</p>
                  <p className="font-bold">World 1 · Level 3 — Open Chord: G</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/15 border border-primary/30 px-3 py-1.5">
                  <PickIcon className="w-4 h-5 text-primary" />
                  <span className="text-sm font-bold text-primary">250</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary font-bold">Core features</p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight max-w-2xl">Built so practice actually feels like playing.</h2>
            </div>
            <p className="text-muted-foreground max-w-sm">Everything you need to go from your first chord to your first song — wrapped in a warm, friendly interface.</p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <article key={f.title} className="group rounded-3xl border border-border bg-card p-7 hover:border-primary/50 transition">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-primary-foreground" style={{ background: "var(--gradient-ember)" }}>
                    <PickIcon className="w-5 h-6" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORLDS */}
      <section id="worlds" className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-xs uppercase tracking-widest text-primary font-bold">The journey</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight max-w-2xl">Four worlds. Sixty levels. One legend in the making.</h2>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {worlds.map((w) => (
              <div key={w.n} className="group relative rounded-3xl overflow-hidden border border-border aspect-[3/4]">
                <img src={w.img} alt={w.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <span className="font-mono text-xs text-primary">World {w.n}</span>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">{w.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{w.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-6 rounded-[2rem] blur-3xl opacity-30" style={{ background: "var(--gradient-ember)" }} />
            <img src={chordHands} alt="Hands playing a chord on acoustic guitar" loading="lazy" width={1280} height={1024} className="relative rounded-[2rem] border border-border w-full h-[480px] object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs uppercase tracking-widest text-primary font-bold">How it works</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight">Three steps from first chord to first song.</h2>
            <ol className="mt-10 space-y-7">
              {[
                ["Learn a chord", "Short, focused lessons. Visual diagrams, audio cues, no fluff."],
                ["Take the challenge", "Play what you learned. Get instant feedback, not just a score."],
                ["Earn your picks", "Climb levels, unlock worlds, build your streak, become a legend."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="flex-none w-12 h-12 rounded-2xl border border-primary/40 text-primary font-black flex items-center justify-center">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{t}</h3>
                    <p className="text-muted-foreground mt-1">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="download" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="relative rounded-[2.5rem] overflow-hidden border border-border p-10 sm:p-16 text-center" style={{ background: "var(--gradient-ember)" }}>
            <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: `url(${pickImg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
            <div className="relative">
              <PickIcon className="w-10 h-12 mx-auto text-primary-foreground" />
              <h2 className="mt-6 text-4xl sm:text-6xl font-black text-primary-foreground tracking-tight">
                Your first chord is one tap away.
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
                Join thousands learning guitar the fun way. Free to start. No fretting required.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href="#" className="rounded-2xl bg-background text-foreground px-6 py-3.5 font-bold hover:opacity-90 transition">Download for iOS</a>
                <a href="#" className="rounded-2xl border border-background/30 text-primary-foreground px-6 py-3.5 font-bold hover:bg-background/10 transition">Download for Android</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <PickIcon className="w-4 h-5 text-primary" />
            <span className="font-bold text-foreground">FretQuest</span>
            <span>— Play. Learn. Master.</span>
          </div>
          <p>© {new Date().getFullYear()} FretQuest. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
