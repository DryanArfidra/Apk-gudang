import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  RefreshCw,
  Package,
  Boxes,
  Filter,
  ArrowDown,
} from 'lucide-react';

import { useStock } from '../hooks/useStock';

export function StockPage() {
  const { data, loading, error, lastUpdated, refresh } = useStock();

  const [search, setSearch] = useState('');
  const [selectedContainer, setSelectedContainer] = useState('Semua');

  const containers = useMemo(
    () => ['Semua', ...data.map((group) => group.name)],
    [data]
  );

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return data
      .filter((group) =>
        selectedContainer === 'Semua'
          ? true
          : group.name === selectedContainer
      )
      .map((group) => ({
        ...group,
        items: group.items
          .filter((item) =>
            item.code.toLowerCase().includes(keyword) ||
            item.description.toLowerCase().includes(keyword)
          )
          .sort((a, b) => b.qty - a.qty),
      }))
      .filter((group) => group.items.length > 0);
  }, [data, search, selectedContainer]);

  // TOTAL DATA
  const totalItems = data.reduce(
    (total, group) => total + group.items.length,
    0
  );

  const totalQty = data.reduce(
    (total, group) => total + group.totalQty,
    0
  );

  return (
    <main className="
      relative min-h-screen overflow-hidden
      bg-[#172A42] text-[#E7EDF4]
    ">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="
          absolute -right-40 top-20
          h-[420px] w-[420px] rounded-full
          border border-[#DCE6F1]/[0.07]
        " />

        <div className="
          absolute -right-20 top-40
          h-[280px] w-[280px] rounded-full
          border border-[#D6B34A]/[0.10]
        " />

        <div className="
          absolute -left-40 top-[700px]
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

      <div className="
        relative mx-auto max-w-7xl
        px-4 pb-16 pt-28
        sm:px-6 sm:pt-32
      ">

        {/* KEMBALI */}
        <a
          href="/"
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
        </a>

        {/* HEADER */}
        <div className="
          relative mb-10 flex flex-col
          justify-between gap-8
          lg:flex-row lg:items-end
        ">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D6B34A]" />

              <p className="
                text-[11px] font-semibold uppercase
                tracking-[0.35em] text-[#D6B34A]
              ">
                Warehouse Inventory
              </p>
            </div>

            <h1 className="
              font-display text-5xl font-bold
              uppercase leading-none tracking-tight
              text-[#F0F3F7] sm:text-7xl
            ">
              Seluruh
              <span className="block text-[#AABDD1]">
                Stock.
              </span>
            </h1>

            <p className="
              mt-5 max-w-xl text-sm leading-relaxed
              text-[#AAB9CA] sm:text-base
            ">
              Informasi ketersediaan barang dari seluruh
              kontainer ALIAN BENMEST PREMIUM.
            </p>
          </div>

          {/* STATISTIK */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">

            <div className="
              rounded-2xl border border-[#DCE6F1]/15
              bg-gradient-to-br from-[#263E59] to-[#1B3049]
              p-4 shadow-xl shadow-[#09182B]/20
              sm:min-w-[150px] sm:p-5
            ">
              <div className="
                mb-3 flex h-10 w-10 items-center
                justify-center rounded-xl
                border border-[#D6B34A]/30
                bg-[#D6B34A]/10 text-[#D6B34A]
              ">
                <Boxes size={20} />
              </div>

              <p className="text-[10px] uppercase tracking-widest text-[#AAB9CA]">
                Kontainer
              </p>

              <p className="mt-1 font-display text-3xl font-bold text-[#F0F3F7]">
                {data.length}
              </p>
            </div>

            <div className="
              rounded-2xl border border-[#DCE6F1]/15
              bg-gradient-to-br from-[#263E59] to-[#1B3049]
              p-4 shadow-xl shadow-[#09182B]/20
              sm:min-w-[150px] sm:p-5
            ">
              <div className="
                mb-3 flex h-10 w-10 items-center
                justify-center rounded-xl
                border border-[#D6B34A]/30
                bg-[#D6B34A]/10 text-[#D6B34A]
              ">
                <Package size={20} />
              </div>

              <p className="text-[10px] uppercase tracking-widest text-[#AAB9CA]">
                Total Barang
              </p>

              <p className="mt-1 font-display text-3xl font-bold text-[#D6B34A]">
                {totalQty}
              </p>
            </div>

          </div>

        </div>

        {/* LAST UPDATED */}
        <div className="
          mb-8 flex flex-wrap items-center
          justify-between gap-3
          border-y border-[#DCE6F1]/10 py-4
        ">
          <div className="flex items-center gap-2">
            <span className="
              h-2 w-2 rounded-full
              bg-emerald-400 shadow-sm shadow-emerald-400/50
            " />

            <p className="text-xs text-[#AAB9CA]">
              {lastUpdated
                ? `Diperbarui ${lastUpdated.toLocaleTimeString('id-ID')}`
                : 'Informasi stok gudang'}
            </p>
          </div>

          <button
            onClick={refresh}
            disabled={loading}
            className="
              inline-flex items-center gap-2
              rounded-full border border-[#526780]
              bg-[#263E59] px-5 py-2.5
              text-[11px] font-bold uppercase tracking-widest
              text-[#E7EDF4]
              transition hover:border-[#D6B34A]/60
              hover:bg-[#344D68]
              disabled:opacity-50
            "
          >
            <RefreshCw
              size={13}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {/* SEARCH PANEL */}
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
              Pencarian & Filter Barang
            </p>
          </div>

          <div className="relative">
            <Search
              size={17}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2 text-[#AAB9CA]
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode atau nama barang..."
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

          {/* FILTER CONTAINER */}
          <div className="mt-5">
            <p className="
              mb-3 text-[10px] font-semibold
              uppercase tracking-widest text-[#AAB9CA]
            ">
              Pilih Container
            </p>

            <div className="flex flex-wrap gap-2">
              {containers.map((container) => (
                <button
                  key={container}
                  onClick={() => setSelectedContainer(container)}
                  className={`
                    rounded-full border px-5 py-2.5
                    text-[10px] font-bold uppercase
                    tracking-wider transition-all duration-200
                    ${
                      selectedContainer === container
                        ? 'border-[#D6B34A] bg-[#D6B34A] text-[#172A42] shadow-md shadow-[#D6B34A]/10'
                        : 'border-[#526780]/60 bg-[#263E59] text-[#DCE6F1] hover:border-[#D6B34A]/50 hover:bg-[#344D68]'
                    }
                  `}
                >
                  {container}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* HASIL PENCARIAN */}
        <div className="
          my-8 flex flex-wrap items-center
          justify-between gap-3
        ">
          <p className="text-sm text-[#AAB9CA]">
            Menampilkan{' '}
            <span className="font-semibold text-[#D6B34A]">
              {filteredData.reduce(
                (total, group) => total + group.items.length,
                0
              )}
            </span>
            {' '}jenis barang
          </p>

          {search && (
            <button
              onClick={() => setSearch('')}
              className="
                text-xs font-semibold text-[#D6B34A]
                transition hover:text-[#F0D88B]
              "
            >
              Hapus Pencarian
            </button>
          )}
        </div>

        {/* LOADING */}
        {loading && !data.length && (
          <div className="
            rounded-2xl border border-[#DCE6F1]/15
            bg-[#203B57]/60 p-12 text-center
          ">
            <RefreshCw
              size={25}
              className="mx-auto animate-spin text-[#D6B34A]"
            />

            <p className="mt-4 text-sm text-[#AAB9CA]">
              Memuat data stock...
            </p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="
            rounded-2xl border border-red-400/20
            bg-red-950/30 p-8 text-center
          ">
            <p className="text-sm text-red-300">
              {error}
            </p>

            <button
              onClick={refresh}
              className="
                mt-4 rounded-full border border-red-400/30
                px-5 py-2 text-xs font-semibold
                text-red-300 transition hover:bg-red-500/10
              "
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* DAFTAR SELURUH STOCK */}
        {!error && !loading && (
          <>
            {filteredData.length > 0 ? (
              <div className="space-y-7">

                {filteredData.map((group, index) => (
                  <section
                    key={group.name}
                    className="
                      group relative overflow-hidden
                      rounded-2xl border border-[#DCE6F1]/20
                      bg-gradient-to-br
                      from-[#203B57] to-[#172D46]
                      shadow-lg shadow-[#09182B]/15
                      transition duration-300
                      hover:border-[#D6B34A]/40
                    "
                  >

                    {/* DEKORASI LINGKARAN */}
                    <div className="
                      pointer-events-none absolute
                      -right-14 -top-20
                      h-48 w-48 rounded-full
                      border border-[#DCE6F1]/[0.06]
                    " />

                    <div className="
                      pointer-events-none absolute
                      -right-5 -top-10
                      h-28 w-28 rounded-full
                      border border-[#D6B34A]/[0.08]
                    " />

                    {/* HEADER CONTAINER */}
                    <div className="
                      relative flex flex-wrap
                      items-center justify-between
                      gap-4 border-b border-[#DCE6F1]/15
                      bg-[#10243A]/50 px-5 py-5
                      sm:px-7
                    ">

                      <div className="flex items-center gap-4">
                        <div className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-xl border border-[#D6B34A]/30
                          bg-[#D6B34A]/10 text-[#D6B34A]
                        ">
                          <Package size={21} />
                        </div>

                        <div>
                          <p className="
                            text-[10px] font-semibold
                            uppercase tracking-[0.3em]
                            text-[#AAB9CA]
                          ">
                            Container {String(index + 1).padStart(2, '0')}
                          </p>

                          <h2 className="
                            mt-1 font-display text-2xl
                            font-bold uppercase tracking-tight
                            text-[#F0F3F7] sm:text-3xl
                          ">
                            {group.name}
                          </h2>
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
                      </div>

                      <div className="
                        rounded-xl border border-[#D6B34A]/20
                        bg-[#D6B34A]/[0.07]
                        px-5 py-2.5 text-right
                      ">
                        <p className="
                          text-[9px] font-semibold uppercase
                          tracking-widest text-[#AAB9CA]
                        ">
                          Total Qty
                        </p>

                        <p className="
                          font-display text-2xl font-bold
                          text-[#D6B34A]
                        ">
                          {group.totalQty}
                        </p>
                      </div>

                    </div>

                    {/* DAFTAR BARANG */}
                    <div className="divide-y divide-[#DCE6F1]/10 px-2 py-1 sm:px-4">

                      {group.items.map((item) => {
                        const isEmpty = item.qty <= 0;

                        return (
                          <div
                            key={`${group.name}-${item.code}`}
                            className={`
                              flex items-center justify-between
                              gap-3 rounded-lg px-3 py-3.5
                              transition-colors sm:px-4
                              ${
                                isEmpty
                                  ? 'bg-red-950/20'
                                  : 'hover:bg-[#344D68]/40'
                              }
                            `}
                          >

                            <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                              {/* CODE */}
                              <span
                                className={`
                                  inline-flex min-w-[64px]
                                  shrink-0 justify-center rounded-md
                                  border px-2 py-1.5
                                  text-[11px] font-bold uppercase
                                  tracking-wider
                                  ${
                                    isEmpty
                                      ? 'border-red-400/20 bg-red-500/15 text-red-300 line-through'
                                      : 'border-white/50 bg-[#F2F0E8] text-[#142A43] shadow-sm'
                                  }
                                `}
                              >
                                {item.code}
                              </span>

                              {/* DESCRIPTION */}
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

                            {/* QTY */}
                            <div className="flex shrink-0 items-center gap-2">

                              {isEmpty && (
                                <span className="
                                  rounded-full border
                                  border-red-400/20
                                  bg-red-500/15 px-2 py-1
                                  text-[9px] font-bold uppercase
                                  tracking-wider text-red-300
                                ">
                                  Habis
                                </span>
                              )}

                              <span
                                className={`
                                  min-w-7 text-right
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

                          </div>
                        );
                      })}

                    </div>

                    {/* FOOTER CONTAINER */}
                    <div className="
                      flex items-center justify-between
                      border-t border-[#DCE6F1]/10
                      bg-[#10243A]/30 px-5 py-3
                      sm:px-7
                    ">
                      <p className="
                        text-[10px] font-medium
                        uppercase tracking-widest
                        text-[#8194A9]
                      ">
                        Daftar barang gudang
                      </p>

                      <span className="
                        text-[10px] font-semibold
                        text-[#AAB9CA]
                      ">
                        {group.items.length} Jenis
                      </span>
                    </div>

                  </section>
                ))}

              </div>
            ) : (
              <div className="
                rounded-2xl border border-[#DCE6F1]/15
                bg-gradient-to-br from-[#203B57] to-[#192F49]
                p-12 text-center
              ">
                <div className="
                  mx-auto flex h-14 w-14
                  items-center justify-center
                  rounded-full border border-[#D6B34A]/30
                  bg-[#D6B34A]/10 text-[#D6B34A]
                ">
                  <Search size={23} />
                </div>

                <p className="mt-5 text-sm text-[#AAB9CA]">
                  {data.length === 0
                    ? 'Belum ada data stock yang dipublikasikan.'
                    : 'Barang yang kamu cari tidak ditemukan.'}
                </p>
              </div>
            )}
          </>
        )}

        {/* FOOTER INFO */}
        {!loading && !error && data.length > 0 && (
          <div className="
            mt-12 flex flex-col items-center
            justify-center gap-3
            border-t border-[#DCE6F1]/10 pt-8
            text-center
          ">
            <div className="
              h-1 w-12 rounded-full bg-[#D6B34A]/70
            " />

            <p className="
              text-[10px] font-semibold uppercase
              tracking-[0.25em] text-[#8194A9]
            ">
              ALIAN BENMEST PREMIUM
            </p>

            <p className="text-xs text-[#8194A9]">
              Total {data.length} kontainer · {totalItems} jenis barang · {totalQty} total qty
            </p>
          </div>
        )}

      </div>

    </main>
  );
}
