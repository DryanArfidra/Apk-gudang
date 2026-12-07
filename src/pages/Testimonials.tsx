
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
import { useTestimonials } from '../hooks/useTestimonials';
import { TestimonialCard } from '../components/TestimonialCard';
import { VideoModal } from '../components/VideoModal';
import { ErrorState, SkeletonCard } from '../components/LoadingState';

const PAGE_SIZE = 9;

export function TestimonialsPage() {
  const { data, loading, error, refresh } = useTestimonials();
  const [playing, setPlaying] = useState<string | null>(null);
  const [code, setCode] = useState<string>('');
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const codes = useMemo(() => {
    return Array.from(new Set(data.map((t) => t.code))).sort();
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return data.filter((t) =>
      (!code || t.code === code) &&
      (!q ||
        t.title.toLowerCase().includes(q) ||
        t.caption.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q))
    );
  }, [data, code, query]);

  // Saat mencari, tampilkan seluruh hasil yang cocok.
  // Saat tidak mencari, gunakan sistem Load More.
  const isSearching = query.trim().length > 0;

  const displayed = isSearching
    ? filtered
    : filtered.slice(0, visible);

  return (
    <main className="min-h-screen bg-warm-white pt-10 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

        {/* KEMBALI KE BERANDA */}
        <Link
          to="/"
          className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-lg border border-charcoal/10 bg-white px-4 py-2 text-xs font-semibold text-deep-green shadow-sm transition hover:border-deep-green hover:bg-deep-green hover:text-cream sm:mb-8 sm:text-sm"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>

        {/* HEADER */}
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
          Gallery
        </p>

        <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-deep-green sm:text-6xl">
          Semua Testimoni
        </h1>

        {/* SEARCH & FILTER */}
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
          <div className="relative min-w-[220px] flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Cari kode, judul, atau caption..."
              className="w-full rounded-full border border-charcoal/15 bg-white py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-deep-green"
            />
          </div>

          <select
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            className="rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none"
          >
            <option value="">Semua Kode</option>

            {codes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-8">
            <ErrorState message={error} onRetry={refresh} />
          </div>
        )}

        {/* LOADING */}
        {loading && !data.length && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* EMPTY SEARCH RESULT */}
        {!loading && filtered.length === 0 && (
          <p className="mt-16 text-center text-sm text-muted">
            Tidak ada video yang cocok dengan pencarian kamu.
          </p>
        )}

        {/* TESTIMONIAL GRID */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((t) => (
            <TestimonialCard
              key={t.id}
              item={t}
              onPlay={setPlaying}
            />
          ))}
        </div>

        {/* LOAD MORE */}
        {!isSearching && visible < filtered.length && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-full bg-deep-green px-8 py-3 text-xs font-semibold uppercase tracking-wider text-cream transition hover:bg-olive"
            >
              Load More
            </button>
          </div>
        )}

      </div>

      {/* VIDEO MODAL */}
      {playing && (
        <VideoModal
          url={playing}
          onClose={() => setPlaying(null)}
        />
      )}
    </main>
  );
}
