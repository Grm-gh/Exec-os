import { PricingTable, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070712] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(108,71,255,0.25),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(1000px_circle_at_50%_90%,rgba(168,85,247,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <a href="/" className="group mr-auto inline-flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-[#8b6bff] group-hover:text-[#a892ff] transition-colors select-none">
              Exec<span className="text-zinc-100">os</span>
            </span>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-300 sm:inline">
              AI Executive Assistant
            </span>
          </a>

          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-white/10 transition">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="rounded-full bg-[#6c47ff] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#6c47ff]/30 hover:bg-[#5b3ef0] transition">
                Create account
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <a
              href="/dashboard"
              className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-white/10 transition sm:inline-flex"
            >
              Dashboard
            </a>
            <UserButton />
          </Show>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-4 py-12">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Smart scheduling • Collaboration • Insights
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Run your day like a CEO with{" "}
              <span className="bg-gradient-to-r from-[#a892ff] via-[#6c47ff] to-[#22d3ee] bg-clip-text text-transparent">
                Exes-os
              </span>
              .
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              An executive assistant that helps you plan, prioritize, and follow through. Keep your calendar clean,
              your team aligned, and your decisions backed by AI-powered insights.
            </p>

            <Show when="signed-out">
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-[#6c47ff] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6c47ff]/30 hover:bg-[#5b3ef0] transition"
              >
                Get started
              </a>
              <a
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/10 transition"
              >
                Sign in
              </a>
            </div>
            </Show>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-zinc-400">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6c47ff]" />
                Private by default
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
                Fast setup
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
                Built for teams
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_-40px_rgba(108,71,255,0.7)] backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-400">Today</p>
                  <p className="mt-1 text-lg font-semibold text-white">Executive Briefing</p>
                </div>
                <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300">
                  3 tasks
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm font-semibold text-white">9:30 — Investor update</p>
                  <p className="mt-1 text-sm text-zinc-400">Draft talking points + metrics recap.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm font-semibold text-white">11:00 — Team sync</p>
                  <p className="mt-1 text-sm text-zinc-400">Auto-generated agenda + action items.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-sm font-semibold text-white">3:00 — Ops review</p>
                  <p className="mt-1 text-sm text-zinc-400">Risks flagged, next steps suggested.</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-[#6c47ff]/20 via-white/5 to-[#22d3ee]/15 p-4">
                <div>
                  <p className="text-sm font-semibold text-white">AI insight</p>
                  <p className="mt-1 text-sm text-zinc-300">Move the ops review earlier to unblock shipping.</p>
                </div>
                <span className="hidden rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300 sm:inline">
                  Suggested
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Smart scheduling",
              desc: "Auto-plan meetings, protect deep-work blocks, and keep priorities visible.",
            },
            {
              title: "Collaboration hub",
              desc: "Centralize updates, decisions, and files so your team stays aligned.",
            },
            {
              title: "AI insights",
              desc: "Spot bottlenecks early and get suggested next steps based on your workflow.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/7"
            >
              <p className="text-sm font-semibold text-white">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{f.desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 via-white/3 to-white/5 p-8 text-center backdrop-blur sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Start streamlining your business today
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Create an account and get a clean, executive-grade workflow in minutes — from scheduling to insights.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/sign-up"
              className="inline-flex items-center justify-center rounded-full bg-[#6c47ff] px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6c47ff]/30 hover:bg-[#5b3ef0] transition"
            >
              Try it now
            </a>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/10 transition"
            >
              View dashboard
            </a>
          </div>
        </section>
        <section className="">
          <div className="flex flex-col items-center justify-center py-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 gradient-text bg-gradient-to-r from-[#8b6bff] via-[#5be0e0] to-[#a892ff] bg-clip-text text-transparent">
              Plans for every executive team
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-zinc-300 mb-8">
              Choose the plan that fits your needs and accelerate your team’s productivity. All plans include secure, AI-powered assistance.
            </p>
            <div className="w-full max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-white/10 p-6 sm:p-10 shadow-xl backdrop-blur-lg">
              <PricingTable />
            </div>
          </div>
        </section>
        <footer className="mt-12 border-t border-white/10 py-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Exes-os. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

