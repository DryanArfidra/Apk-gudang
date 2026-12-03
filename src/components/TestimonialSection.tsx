
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useTestimonials } from '../hooks/useTestimonials';
import { TestimonialCard } from './TestimonialCard';
import { VideoModal } from './VideoModal';
import { ErrorState, SkeletonCard } from './LoadingState';

export function TestimonialSection() {
  const { data, loading, error } = useTestimonials();
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section
      id="testimoni"
      className="w-full min-w-0 overflow-x-hidden bg-cream/50 py-24"
    >
      <div className="mx-auto w-full max-w-7xl min-w-0 px-6">

        {/* HEADER */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
              Video Review
            </p>

            <h2 className="mt-2 font-display text-5xl font-bold uppercase tracking-tight text-deep-green sm:text-6xl">
              Testimoni
            </h2>
          </div>

          <Link
            to="/testimoni"
            className="inline-flex items-center gap-2 rounded-full border border-deep-green/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-deep-green transition hover:bg-deep-green hover:text-cream"
          >
            Lihat Semua Testimoni
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* ERROR */}
        {error && (
          <ErrorState
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {/* LOADING */}
        {loading && !data.length && (
          <div className="flex w-full min-w-0 gap-4 overflow-hidden pb-5">
            {[1, 2, 3].map((item) => (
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
            Belum ada testimoni yang tersedia.
          </p>
        )}

        {/* HORIZONTAL SLIDER */}
        {!error && data.length > 0 && (
          <div className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden">
            <div className="flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-visible pb-5">

              {data.map((t) => (
                <div
                  key={t.id}
                  className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]"
                >
                  <TestimonialCard
                    item={t}
                    onPlay={setPlaying}
                  />
                </div>
              ))}

            </div>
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
    </section>
  );
}
