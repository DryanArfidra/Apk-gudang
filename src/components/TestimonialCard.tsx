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
    <article
      className="
        group flex h-[420px] w-full flex-col
        overflow-hidden rounded-2xl
        border border-[#DCE6F1]/25
        bg-[#1B3552]
        shadow-lg shadow-[#08182A]/20
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#D6B34A]/70
        hover:shadow-xl hover:shadow-[#08182A]/40
      "
    >

      {/* VIDEO THUMBNAIL */}
      <div className="relative aspect-video shrink-0 overflow-hidden bg-[#10243A]">

        {thumb ? (
          <img
            src={thumb}
            alt={item.title}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="
            flex h-full items-center justify-center
            bg-[#203B57]
            text-xs font-medium uppercase tracking-widest
            text-[#AAB9CA]
          ">
            Coming Soon
          </div>
        )}

        {/* LAPISAN OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08182A]/60 via-transparent to-transparent" />

        {/* TOMBOL PLAY */}
        {hasVideo ? (
          <button
            onClick={() => onPlay(item.videoUrl)}
            className="
              absolute inset-0
              flex items-center justify-center
              bg-black/10
              transition hover:bg-black/25
            "
            aria-label={`Play ${item.title}`}
          >
            <span className="
              flex h-16 w-16 items-center justify-center
              rounded-full
              border border-white/70
              bg-[#F2F0E8]
              text-[#10243A]
              shadow-xl
              transition-all duration-300
              group-hover:scale-110
              group-hover:bg-white
            ">
              <Play size={23} fill="currentColor" />
            </span>
          </button>
        ) : (
          <div className="
            absolute left-4 top-4
            inline-flex items-center gap-1.5
            rounded-full
            border border-white/30
            bg-[#10243A]/85
            px-3 py-1.5
            text-[10px] font-semibold uppercase tracking-wider
            text-[#E7EDF4]
            backdrop-blur-md
          ">
            <Clock size={11} />
            Coming Soon
          </div>
        )}

        {/* KODE BARANG */}
        <span className="
          absolute bottom-4 left-4
          rounded-md
          border border-white/40
          bg-[#F2F0E8]
          px-3 py-1.5
          text-[10px] font-bold uppercase tracking-widest
          text-[#142A43]
          shadow-md
        ">
          {item.code}
        </span>

      </div>

      {/* INFORMASI TESTIMONI */}
      <div className="
        flex min-h-0 flex-1 flex-col
        border-t border-[#DCE6F1]/15
        bg-gradient-to-b from-[#203B57] to-[#192F49]
        p-5
      ">

        <h3 className="
          font-display text-lg font-semibold
          leading-snug tracking-tight
          text-[#F0F3F7]
          transition-colors
          group-hover:text-white
        ">
          {item.title}
        </h3>

        <p className="
          mt-3 line-clamp-3
          text-sm leading-relaxed
          text-[#B8C7D7]
        ">
          {hasVideo
            ? item.caption
            : 'Video review untuk ball ini sedang dipersiapkan. Nantikan update berikutnya.'}
        </p>

        {/* TANGGAL */}
        <div className="mt-auto pt-4">
          {item.date && (
            <div className="
              flex items-center gap-2
              border-t border-[#DCE6F1]/10
              pt-3
            ">
              <span className="
                h-1.5 w-1.5 rounded-full
                bg-[#D6B34A]
              " />

              <p className="
                text-[11px] font-semibold uppercase
                tracking-widest text-[#D6B34A]
              ">
                {item.date}
              </p>
            </div>
          )}
        </div>

      </div>
    </article>
  );
}
