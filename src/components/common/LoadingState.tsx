export function LoadingState({ label = 'Loading view...' }: { label?: string }) {
  return (
    <div
      className="flex min-h-[55vh] flex-col items-center justify-center gap-4 px-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 rounded-full border-2 border-white/10" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent-cyan border-r-accent-purple" />
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">{label}</p>
    </div>
  );
}
