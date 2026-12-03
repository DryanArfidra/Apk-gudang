
import { RefreshCw, ArrowRight } from 'lucide-react';
import { useStock } from '../hooks/useStock';
import { ContainerCard } from './ContainerCard';
import { ErrorState, SkeletonCard } from './LoadingState';

export function StockSection() {
  const { data, loading, error, lastUpdated, refresh } = useStock();

  return (
    <section id="stock" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
            Rekap Kontainer
          </p>

          <h2 className="mt-2 font-display text-5xl font-bold uppercase tracking-tight text-deep-green sm:text-6xl">
            Stock Hari Ini
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-muted">
              Diperbarui {lastUpdated.toLocaleTimeString('id-ID')}
            </span>
          )}

          <button
            onClick={refresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal transition hover:bg-charcoal hover:text-cream disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={refresh} />}

      {loading && !data.length && (
        <div className="grid gap-6 md:grid-cols-2">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="rounded-2xl border border-charcoal/10 bg-white p-10 text-center text-sm text-muted">
          Belum ada data stock yang dipublikasikan.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {data.map((g) => (
          <ContainerCard key={g.name} group={g} />
        ))}
      </div>

      {/* TOMBOL SELURUH STOCK */}
      {!loading && !error && data.length > 0 && (
        <div className="mt-10 flex justify-center">
          <a
            href="/stock"
            className="group inline-flex items-center gap-3 rounded-full bg-deep-green px-8 py-4 text-xs font-semibold uppercase tracking-widest text-cream transition hover:bg-olive"
          >
            Lihat Seluruh Stock

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      )}
    </section>
  );
}
