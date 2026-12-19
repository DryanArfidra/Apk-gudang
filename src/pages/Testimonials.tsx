import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowLeft,
  ArrowDown,
  Video,
  Filter,
  Sparkles,
} from 'lucide-react';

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

  const isSearching = query.trim().length > 0;

  const displayed = isSearching
    ? filtered
    : filtered.slice(0, visible);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#172A42] text-[#E7EDF4]">

      {/* DEKORASI BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="
          absolute -right-40 top-20
          h-[420px] w-[420px] rounded-full
          border border-[#DCE6F1]/[0.07]
        " />

        <div className="
          absolute -right-24 top-36
          h-[280px] w-[280px] rounded-full
          border border-[#D6B34A]/[0.10]
        " />

        <div className="
          absolute -left-40 top-[650px]
          h-[400px] w-[400px] rounded-full
          border border-[#DCE6F1]/[0.05]
        " />

        <div className="
          absolute right-0 top-0
          h-[500px] w-[500px]
          rounded-full bg-[#294A6B]/20
          blur-[130px]
        " />

      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">

        {/* KEMBALI */}
        <Link
          to="/"
          className="
            group mb-12 inline-flex items-center gap-2.5
            rounded-full border border-[#DCE6F1]/20
            bg-[#203B57]/70 px-5 py-2.5
            text-xs font-semibold text-[#DCE6F1]
            backdrop-blur-md
            transition duration-300
            hover:border-[#D6B34A]/60
            hover:bg-[#263E59]
            hover:text-white
            sm:mb-16 sm:text-sm
          "
        >
          <ArrowLeft
            size={15}
            className="transition-transform group-hover:-translate-x-1"
          />
          Kembali ke Beranda
        </Link>

        {/* HEADER */}
        <div className="
          relative mb-10
          flex flex-col justify-between gap-6
          sm:flex-row sm:items-end
        ">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D6B34A]" />

              <p className="
                text-[11px] font-semibold uppercase
                tracking-[0.35em] text-[#D6B34A]
              ">
                Gallery & Customer Review
              </p>
            </div>

            <h1 className="
              font-display text-5xl font-bold uppercase
              leading-none tracking-tight text-[#F0F3F7]
              sm:text-7xl
            ">
              Semua
              <span className="block text-[#AABDD1]">
                Testimoni.
              </span>
            </h1>

            <p className="
              mt-5 max-w-xl text-sm leading-relaxed
              text-[#AAB9CA] sm:text-base
            ">
              Dokumentasi hasil bongkaran ball import dan
              pengalaman pelanggan ALIAN BENMEST PREMIUM.
            </p>
          </div>

          {/* TOTAL VIDEO */}
          <div className="
            relative flex w-fit items-center gap-4
            rounded-2xl border border-[#DCE6F1]/15
            bg-gradient-to-br from-[#263E59] to-[#1B3049]
            px-6 py-4 shadow-xl shadow-[#09182B]/20
          ">
            <div className="
              flex h-12 w-12 items-center justify-center
              rounded-xl border border-[#D6B34A]/30
              bg-[#D6B34A]/10 text-[#D6B34A]
            ">
              <Video size={22} />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#AAB9CA]">
                Total Video
              </p>

              <p className="font-display text-3xl font-bold text-[#F0F3F7]">
                {data.length}
              </p>
            </div>
          </div>

        </div>

        {/* GARIS PEMISAH */}
        <div className="
          mb-8 h-px w-full
          bg-gradient-to-r
          from-[#D6B34A]/50 via-[#DCE6F1]/15 to-transparent
        " />

        {/* SEARCH & FILTER PANEL */}
        <div className="
          relative overflow-hidden rounded-2xl
          border border-[#DCE6F1]/15
          bg-gradient-to-br from-[#203B57] to-[#192F49]
          p-4 shadow-xl shadow-[#09182B]/15
          sm:p-5
        ">

          <div className="mb-4 flex items-center gap-2">
            <Filter size={15} className="text-[#D6B34A]" />

            <p className="
              text-[10px] font-bold uppercase
              tracking-[0.25em] text-[#AAB9CA]
            ">
              Cari & Filter Testimoni
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="
                  absolute left-4 top-1/2
                  -translate-y-1/2 text-[#AAB9CA]
                "
              />

              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Cari kode, judul, atau caption..."
                className="
                  h-12 w-full rounded-xl
                  border border-[#526780]/60
                  bg-[#10243A]/80
                  pl-11 pr-4
                  text-sm text-[#F0F3F7]
                  outline-none
                  placeholder:text-[#8194A9]
                  transition
                  focus:border-[#D6B34A]/70
                  focus:ring-2 focus:ring-[#D6B34A]/10
                "
              />
            </div>

            {/* FILTER CODE */}
            <div className="relative sm:w-52">
              <select
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                className="
                  h-12 w-full appearance-none
                  rounded-xl border border-[#526780]/60
                  bg-[#10243A]/80
                  px-4 pr-10
                  text-sm text-[#E7EDF4]
                  outline-none transition
                  focus:border-[#D6B34A]/70
                "
              >
                <option value="">Semua Kode</option>

                {codes.map((c) => (
                  <option
                    key={c}
                    value={c}
                    className="bg-[#172A42] text-white"
                  >
                    {c}
                  </option>
                ))}
              </select>

              <div className="
                pointer-events-none absolute right-4
                top-1/2 -translate-y-1/2
                text-[#AAB9CA]
              ">
                <ArrowDown size={14} />
              </div>
            </div>

          </div>

          {/* INFO HASIL */}
          <div className="
            mt-4 flex flex-wrap items-center
            justify-between gap-2
          ">
            <p className="text-xs text-[#AAB9CA]">
              Menampilkan{' '}
              <span className="font-semibold text-[#D6B34A]">
                {displayed.length}
              </span>
              {' '}dari{' '}
              <span className="font-semibold text-[#E7EDF4]">
                {filtered.length}
              </span>
              {' '}video
            </p>

            {(query || code) && (
              <button
                onClick={() => {
                  setQuery('');
                  setCode('');
                  setVisible(PAGE_SIZE);
                }}
                className="
                  text-xs font-semibold text-[#D6B34A]
                  transition hover:text-[#F0D88B]
                "
              >
                Reset Filter
              </button>
            )}
          </div>

        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-8">
            <ErrorState message={error} onRetry={refresh} />
          </div>
        )}

        {/* LOADING */}
        {loading && !data.length && (
          <div className="
            mt-10 grid items-stretch gap-6
            sm:grid-cols-2 lg:grid-cols-3
          ">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* EMPTY SEARCH RESULT */}
        {!loading && filtered.length === 0 && (
          <div className="
            mt-12 flex flex-col items-center
            rounded-2xl border border-[#DCE6F1]/15
            bg-[#203B57]/60 px-6 py-16 text-center
          ">
            <div className="
              mb-4 flex h-14 w-14 items-center
              justify-center rounded-full
              border border-[#D6B34A]/30
              bg-[#D6B34A]/10 text-[#D6B34A]
            ">
              <Search size={23} />
            </div>

            <h3 className="font-display text-xl font-semibold text-[#F0F3F7]">
              Video Tidak Ditemukan
            </h3>

            <p className="mt-2 text-sm text-[#AAB9CA]">
              Tidak ada video yang cocok dengan pencarian kamu.
            </p>
          </div>
        )}

        {/* TESTIMONIAL GRID */}
        {!error && filtered.length > 0 && (
          <div className="
            mt-10 grid items-stretch gap-6
            sm:grid-cols-2 lg:grid-cols-3
          ">
            {displayed.map((t) => (
              <TestimonialCard
                key={t.id}
                item={t}
                onPlay={setPlaying}
              />
            ))}
          </div>
        )}

        {/* LOAD MORE */}
        {!isSearching && visible < filtered.length && (
          <div className="mt-14 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="
                group inline-flex items-center gap-3
                rounded-full border border-[#DCE6F1]/25
                bg-gradient-to-r from-[#263E59] to-[#1E344D]
                px-9 py-4
                text-xs font-bold uppercase tracking-[0.15em]
                text-[#E7EDF4]
                shadow-lg shadow-[#09182B]/20
                transition-all duration-300
                hover:border-[#D6B34A]/70
                hover:bg-[#344D68]
                hover:shadow-xl
              "
            >
              <Sparkles size={15} className="text-[#D6B34A]" />

              Load More

              <ArrowDown
                size={15}
                className="transition-transform group-hover:translate-y-1"
              />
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
