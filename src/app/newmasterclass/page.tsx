import type { Metadata } from "next";

const MASTERCLASS_URL = "https://google.com/";

export const metadata: Metadata = {
  title: "New Masterclass",
  description:
    "Explore the Miles Masterclass in a seamless, fully embedded experience tailored for your launch.",
};

export default function NewMasterclassPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-gradient" />
      <section className="flex-grow overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] shadow-soft-glow backdrop-blur">
        <div className="flex h-[100vh] flex-col sm:h-[100vh] lg:h-[100vh]">
          <iframe
            title="Miles Masterclass"
            src={MASTERCLASS_URL}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}
