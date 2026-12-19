import type { ContainerGroup } from '../types';

export function ContainerCard({ group }: { group: ContainerGroup }) {
  return (
    <article
      className="
        group flex h-[360px] w-full flex-col
        overflow-hidden rounded-2xl
        border border-[#DCE6F1]/25
        bg-[#1B3552]
        shadow-lg shadow-[#08182A]/20
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#D6B34A]/60
        hover:shadow-xl hover:shadow-[#08182A]/40
      "
    >

      {/* HEADER KARTU */}
      <div className="
        flex shrink-0 items-center justify-between
        border-b border-[#DCE6F1]/15
        bg-gradient-to-r from-[#0D2035] to-[#142B44]
        px-6 py-4
      ">
                
        <div>
          <p className="
            text-[10px] font-semibold uppercase
            tracking-[0.3em] text-[#AAB9CA]
          ">
            Container
          </p>

          {/* NAMA CONTAINER */}
          <h3 className="
            mt-1 font-display text-2xl font-bold
            uppercase tracking-tight text-[#F0F3F7]
          ">
            {group.name}
          </h3>

          {/* STATUS */}
          <div className="mt-2">
            <span
              className={`
                inline-flex items-center rounded-full
                border px-3 py-1
                text-[9px] font-bold uppercase tracking-widest
                ${
                  group.status === 'READY'
                    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                    : 'border-[#D6B34A]/40 bg-[#D6B34A]/10 text-[#E5C66A]'
                }
              `}
            >
              {group.status === 'READY' ? 'READY STOCK' : 'COMING SOON'}
            </span>
          </div>
        </div>

        <div className="text-right">
          <p className="
            text-[10px] uppercase tracking-widest
            text-[#AAB9CA]
          ">
            Total
          </p>

          <p className="
            font-display text-xl font-bold
            text-[#D6B34A]
          ">
            {group.totalQty}
          </p>
        </div>

      </div>

      {/* DAFTAR BARANG */}
      <ul className="
        min-h-0 flex-1
        divide-y divide-[#DCE6F1]/10
        overflow-y-auto overscroll-contain
        scrollbar-thin
        scrollbar-thumb-[#526780]
        scrollbar-track-transparent
      ">

        {group.items.map((item) => {
          const isEmpty = item.qty <= 0;

          return (
            <li
              key={`${group.name}-${item.code}`}
              className={`
                flex items-center justify-between gap-4
                px-6 py-3.5 transition-colors
                ${
                  isEmpty
                    ? 'bg-red-950/20'
                    : 'hover:bg-[#344D68]/50'
                }
              `}
            >

              <div className="flex min-w-0 items-center gap-4">

                {/* KODE BARANG */}
                <span
                  className={`
                    inline-flex min-w-[64px] shrink-0
                    justify-center rounded-md
                    border px-2 py-1
                    text-xs font-bold uppercase tracking-wider
                    ${
                      isEmpty
                        ? 'border-red-400/20 bg-red-500/15 text-red-300 line-through'
                        : 'border-white/50 bg-[#F2F0E8] text-[#142A43] shadow-sm'
                    }
                  `}
                >
                  {item.code}
                </span>

                {/* DESKRIPSI */}
                <span
                  className={`
                    truncate text-sm
                    ${
                      isEmpty
                        ? 'text-red-300/70 line-through'
                        : 'text-[#DCE6F1]'
                    }
                  `}
                  title={item.description}
                >
                  {item.description}
                </span>

              </div>

              {/* QUANTITY */}
              <div className="flex shrink-0 items-center gap-2">

                {isEmpty && (
                  <span className="
                    rounded-full
                    border border-red-400/20
                    bg-red-500/15
                    px-2 py-1
                    text-[9px] font-bold uppercase tracking-wider
                    text-red-300
                  ">
                    Habis
                  </span>
                )}

                <span
                  className={`
                    font-display text-lg font-bold
                    ${
                      isEmpty
                        ? 'text-red-300 line-through'
                        : 'text-[#F0F3F7]'
                    }
                  `}
                >
                  {item.qty}
                </span>

              </div>

            </li>
          );
        })}

      </ul>

      {/* FOOTER */}
      <div className="
        shrink-0
        border-t border-[#DCE6F1]/15
        bg-[#10243A]
        px-6 py-2.5
      ">
        <p className="
          text-center text-[10px]
          font-medium tracking-wide
          text-[#AAB9CA]
        ">
          Scroll untuk melihat seluruh barang
        </p>
      </div>

    </article>
  );
}