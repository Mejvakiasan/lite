export function AuroraBg() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute -top-40 -left-32 h-[40rem] w-[40rem] rounded-full bg-[oklch(0.7_0.28_330)] opacity-30 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-[oklch(0.78_0.18_195)] opacity-25 blur-[120px] animate-blob" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-[oklch(0.78_0.2_160)] opacity-20 blur-[120px] animate-blob" style={{ animationDelay: "-12s" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.08_0.02_270)_80%)]" />
    </div>
  );
}
