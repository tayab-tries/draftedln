import { ArrowRight, Brain, BriefcaseBusiness, Check, Flame, MessageSquareText, Rocket, Timer, Users } from "lucide-react";
import PostGenerator from "@/components/post-generator";

const paddleUrl = process.env.NEXT_PUBLIC_PADDLE_URL || "[PADDLE_URL]";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.22),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.16),transparent_30%)]" />
      <div className="relative bg-grid">
        <Hero />
        <SocialProof />
        <WhoItsFor />
        <Pricing />
        <PostGenerator />
        <Footer />
      </div>
    </main>
  );
}

function Hero() {
  return (
    <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 shadow-2xl backdrop-blur">
        LinkedIn posts from rough thoughts in 60 seconds
      </div>
      <h1 className="max-w-5xl text-5xl font-black tracking-[-0.06em] sm:text-7xl lg:text-8xl">
        Stop staring at a blank LinkedIn composer.
      </h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65 sm:text-xl">
        DraftedIn turns messy notes, voice transcripts, and half-formed ideas into sharp LinkedIn posts that sound like you, not a corporate content bot.
      </p>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
        <a
          href="#tool"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-glow transition hover:bg-blue-500"
        >
          Try the generator
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
        <span className="text-sm text-white/45">No setup. Just paste and generate.</span>
      </div>

      <div className="mt-16 w-full max-w-4xl rounded-3xl border border-white/10 bg-white/[0.035] p-3 shadow-2xl backdrop-blur">
        <div className="rounded-2xl border border-white/10 bg-black/50 p-6 text-left">
          <div className="mb-4 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-400/70" />
          </div>
          <p className="text-white/35">Rough note</p>
          <p className="mt-2 text-lg text-white/80">“closed first client. was terrified. learned selling is just explaining value clearly.”</p>
          <div className="my-6 h-px bg-white/10" />
          <p className="text-white/35">DraftedIn output</p>
          <p className="mt-2 max-w-2xl text-lg leading-8 text-white">
            I used to think closing your first client would feel like a movie moment. It did not. It mostly felt like fear, second guessing, and refreshing my inbox too much...
          </p>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const stats = [
    { icon: Rocket, label: "60-second drafts" },
    { icon: Timer, label: "Built for daily shipping" },
    { icon: MessageSquareText, label: "Human, not robotic" },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur">
        <p className="text-center text-lg font-semibold text-white/85">Built for founders who ship, not overthink</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {stats.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/60">
              <Icon className="h-4 w-4 text-blue-400" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoItsFor() {
  const cards = [
    {
      icon: Flame,
      title: "Founders building in public",
      text: "Turn product lessons, wins, failures, and customer insights into posts people actually want to read.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Consultants growing their pipeline",
      text: "Share sharp takes, client lessons, and practical advice without spending an hour writing each post.",
    },
    {
      icon: Brain,
      title: "Operators sharing what they've learned",
      text: "Convert internal lessons, messy notes, and hard-earned experience into clean thought leadership.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Who it is for</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">For people with ideas, not time.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:bg-white/[0.055]">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-300 ring-1 ring-blue-500/20">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-7 text-white/55">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const benefits = ["Unlimited post drafts", "Professional, Casual, and Punchy tones", "Built-in LinkedIn formatting", "Copy-ready output", "Works with notes, transcripts, and bullets"];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-blue-500/20 bg-gradient-to-b from-blue-600/15 to-white/[0.035] p-8 shadow-glow backdrop-blur sm:p-10">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
          <Users className="h-4 w-4" />
          Simple pricing
        </div>
        <div className="mt-6 flex items-end gap-2">
          <span className="text-6xl font-black tracking-tight">$15</span>
          <span className="pb-2 text-white/50">/month</span>
        </div>
        <p className="mt-4 text-white/60">A tiny writing room for people who need to stay visible without becoming full-time content creators.</p>
        <ul className="mt-8 space-y-4">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3 text-white/75">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/20 text-blue-300">
                <Check className="h-4 w-4" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
        <a href={paddleUrl} className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-bold text-black transition hover:bg-blue-50">
          Get started
        </a>
        <p className="mt-4 text-center text-sm text-white/45">Cancel anytime. No contracts.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row">
        <p>DraftedIn © 2025</p>
        <a href="https://twitter.com/yourhandle" className="transition hover:text-white">Twitter</a>
      </div>
    </footer>
  );
}
