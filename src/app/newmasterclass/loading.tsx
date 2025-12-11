export default function NewMasterclassLoading() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-4 pb-10 pt-24 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4">
          <div className="h-9 w-40 rounded-full bg-white/10" />
          <div className="h-12 w-3/4 rounded-2xl bg-white/10 sm:w-2/3" />
          <div className="h-12 w-1/2 rounded-2xl bg-white/10 sm:w-1/3" />
        </div>
        <div className="flex-grow animate-pulse overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-soft-glow backdrop-blur">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(79,_156,_249,_0.2),_transparent_60%)]" />
        </div>
      </div>
    </main>
  );
}
