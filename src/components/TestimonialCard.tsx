import { Play, Clock } from 'lucide-react';
import type { Testimonial } from '../types';
import { extractYoutubeId, youtubeThumb } from '../utils/youtube';

interface Props {
  item: Testimonial;
  onPlay: (url: string) => void;
}

export function TestimonialCard({ item, onPlay }: Props) {
  const id = extractYoutubeId(item.videoUrl);
  const thumb = item.thumbnailUrl || (id ? youtubeThumb(id) : null);
  const hasVideo = !!id;

  return (
    <article className="group overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden bg-charcoal/90">
        {thumb ? (
          <img
            src={thumb}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-cream/40 text-xs uppercase tracking-widest">
            Coming Soon
          </div>
        )}

        {hasVideo ? (
          <button
            onClick={() => onPlay(item.videoUrl)}
            className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/40"
            aria-label={`Play ${item.title}`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-deep-green shadow-lg transition group-hover:scale-110">
              <Play size={22} fill="currentColor" />
            </span>
          </button>
        ) : (
          <div className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-deep-green">
            <Clock size={10} className="mr-1 inline" /> Coming Soon
          </div>
        )}

        <span className="absolute bottom-3 left-3 rounded-md bg-deep-green px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-cream">
          {item.code}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-deep-green">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted">
          {hasVideo
            ? item.caption
            : 'Video review untuk ball ini sedang dipersiapkan. Nantikan update berikutnya.'}
        </p>
        {item.date && (
          <p className="mt-3 text-[11px] uppercase tracking-widest text-muted/70">{item.date}</p>
        )}
      </div>
    </article>
  );
}