
import { useMemo, useState } from 'react';
import { ArrowLeft, Search, RefreshCw } from 'lucide-react';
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
    return data
      .filter((group) =>
        selectedContainer === 'Semua'
          ? true
          : group.name === selectedContainer
      )
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          const keyword = search.toLowerCase();

          return (
            item.code.toLowerCase().includes(keyword) ||
            item.description.toLowerCase().includes(keyword)
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [data, search, selectedContainer]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 sm:py-16">

      {/* HEADER */}
      <div className="mb-10">
        <a
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-deep-green"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </a>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
              Rekap Kontainer
            </p>

            <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-deep-green sm:text-6xl">
              Seluruh Stock
            </h1>

            <p className="mt-3 text-sm text-muted">
              Lihat ketersediaan seluruh barang di gudang.
            </p>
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
      </div>

      {/* PENCARIAN */}
      <div className="mb-6">
        <div className="flex items-center gap-3 rounded-xl border border-charcoal/15 bg-white px-4 py-3">
          <Search size={18} className="shrink-0 text-muted" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode atau nama barang..."
            className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"
          />
        </div>
      </div>

      {/* FILTER CONTAINER */}
      <div className="mb-8 flex flex-wrap gap-2">
        {containers.map((container) => (
          <button
            key={container}
            onClick={() => setSelectedContainer(container)}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              selectedContainer === container
                ? 'bg-deep-green text-cream'
                : 'border border-charcoal/15 bg-white text-charcoal hover:border-deep-green'
            }`}
          >
            {container}
          </button>
        ))}
      </div>

      {/* LOADING */}
      {loading && !data.length && (
        <p className="py-16 text-center text-sm text-muted">
          Memuat data stock...
        </p>
      )}

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-700">{error}</p>

          <button
            onClick={refresh}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* DAFTAR SELURUH STOCK */}
      {!error && !loading && (
        <>
          {filteredData.length > 0 ? (
            <div className="space-y-10">

              {filteredData.map((group) => (
                <section
                  key={group.name}
                  className="border-b border-charcoal/15 pb-8"
                >

                  {/* HEADER CONTAINER */}
                  <div className="mb-4 flex items-center justify-between border-b border-charcoal/10 pb-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                        Container
                      </p>

                      <h2 className="mt-1 font-display text-2xl font-bold uppercase text-deep-green sm:text-3xl">
                        {group.name}
                      </h2>
                    </div>

                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest text-muted">
                        Total Qty
                      </p>

                      <p className="font-display text-2xl font-bold text-deep-green">
                        {group.totalQty}
                      </p>
                    </div>
                  </div>

                  {/* DAFTAR BARANG */}
                  <div className="divide-y divide-charcoal/5">
                    {group.items.map((item) => (
                      <div
                        key={`${group.name}-${item.code}`}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex min-w-[64px] shrink-0 justify-center rounded-md bg-deep-green px-2 py-1 text-xs font-bold uppercase tracking-wider text-cream">
                            {item.code}
                          </span>

                          <span className="text-sm text-charcoal">
                            {item.description}
                          </span>
                        </div>

                        <span className="shrink-0 font-display text-lg font-semibold text-olive">
                          {item.qty}
                        </span>
                      </div>
                    ))}
                  </div>

                </section>
              ))}

            </div>
          ) : (
            <div className="rounded-2xl border border-charcoal/10 bg-white p-10 text-center">
              <p className="text-sm text-muted">
                {data.length === 0
                  ? 'Belum ada data stock yang dipublikasikan.'
                  : 'Barang yang kamu cari tidak ditemukan.'}
              </p>
            </div>
          )}
        </>
      )}

    </main>
  );
}
