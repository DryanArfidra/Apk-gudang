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

  const featured = data.filter((t) => t.featured).slice(0, 3);

  return (
    <section id="testimoni" className="bg-cream/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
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
            Lihat Semua Testimoni <ArrowRight size={14} />
          </Link>
        </div>

        {error && <ErrorState message={error} onRetry={() => window.location.reload()} />}

        {loading && !data.length && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard /><SkeletonCard /><SkeletonCard />
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TestimonialCard key={t.id} item={t} onPlay={setPlaying} />
          ))}
        </div>

        {!loading && data.length > 0 && featured.length === 0 && (
          <p className="text-sm text-muted">Belum ada testimoni unggulan.</p>
        )}
      </div>

      {playing && <VideoModal url={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
}