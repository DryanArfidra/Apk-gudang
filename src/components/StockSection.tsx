
import { RefreshCw, ArrowRight } from 'lucide-react';
import { useStock } from '../hooks/useStock';
import { ContainerCard } from './ContainerCard';
import { ErrorState, SkeletonCard } from './LoadingState';

export function StockSection() {
  const { data, loading, error, lastUpdated, refresh } = useStock();

  return (
    <section id="stock" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">

      {/* HEADER */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
            Rekap Kontainer
          </p>

          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-deep-green sm:text-6xl">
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
            <RefreshCw
              size={13}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <ErrorState message={error} onRetry={refresh} />
      )}

      {/* LOADING */}
      {loading && !data.length && (
        <div className="flex gap-4 overflow-hidden pb-5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="w-[85%] shrink-0 sm:w-[48%] lg:w-[32%]"
            >
              <SkeletonCard />
            </div>
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && data.length === 0 && (
        <p className="rounded-2xl border border-charcoal/10 bg-white p-10 text-center text-sm text-muted">
          Belum ada data stock yang dipublikasikan.
        </p>
      )}

      {/* HORIZONTAL SLIDER */}
      {!error && data.length > 0 && (
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-5 scrollbar-thin scrollbar-thumb-charcoal/20 scrollbar-track-transparent">

          {data.map((g) => (
            <div
              key={g.name}
              className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]"
            >
              <ContainerCard group={g} />
            </div>
          ))}

        </div>
      )}

      {/* TOMBOL SELURUH STOCK */}
      {!loading && !error && data.length > 0 && (
        <div className="mt-8 flex justify-center">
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
