import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-gradient" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-16 px-6 py-16 sm:px-10 lg:px-12">
        <header className="flex flex-col gap-6 text-balance">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            Exclusive Access
          </span>
          <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Elevate your learning with the Miles Masterclass experience.
          </h1>
          <p className="max-w-2xl text-base text-white/70 sm:text-lg">
            Launch a modern Next.js interface that delivers a seamless journey
            into the program. Built with the latest App Router features and a
            Tailwind-powered design system that feels polished on every screen.
          </p>
        </header>

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4 text-white/70">
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">
              What&apos;s inside
            </p>
            <ul className="grid gap-3 text-sm sm:text-base">
              <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
                <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-accent/20 text-sm font-semibold text-brand-accent">
                  1
                </span>
                <span>
                  Fully responsive landing page tailored for high-converting
                  launches.
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
                <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-accent/20 text-sm font-semibold text-brand-accent">
                  2
                </span>
                <span>
                  Embedded masterclass experience that blends seamlessly into
                  your brand.
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur">
                <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-accent/20 text-sm font-semibold text-brand-accent">
                  3
                </span>
                <span>
                  Production-ready configuration using the Next.js App Router
                  and Tailwind CSS.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-soft-glow backdrop-blur sm:max-w-sm">
            <p className="text-sm font-medium uppercase tracking-[0.4em] text-brand-accent">
              Ready to go
            </p>
            <p className="text-balance text-lg text-white">
              Dive straight into the Miles Masterclass with a seamless,
              polished experience.
            </p>
            <Link
              href="/newmasterclass"
              className="inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand-surface transition hover:bg-brand-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              Begin Now
            </Link>
            <p className="text-xs text-white/50">
              No friction. Just the full program experience, right away.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
