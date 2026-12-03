export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-black/10 bg-white/60 p-6">
      <div className="h-4 w-1/3 rounded bg-black/10" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-black/10" />
        <div className="h-3 w-5/6 rounded bg-black/10" />
        <div className="h-3 w-4/6 rounded bg-black/10" />
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <p className="text-sm text-red-800">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 rounded-full bg-charcoal px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-deep-green"
      >
        Coba Lagi
      </button>
    </div>
  );
}