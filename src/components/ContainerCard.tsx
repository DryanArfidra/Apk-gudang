
import type { ContainerGroup } from '../types';

export function ContainerCard({ group }: { group: ContainerGroup }) {
  return (
    <article className="group flex h-[360px] w-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition hover:border-charcoal/25 hover:shadow-lg">

      {/* HEADER KARTU */}
      <div className="flex shrink-0 items-center justify-between border-b border-charcoal/10 bg-cream/60 px-6 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
            Container
          </p>

          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-deep-green">
            {group.name}
          </h3>
        </div>

        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-muted">
            Total
          </p>

          <p className="font-display text-xl font-bold text-deep-green">
            {group.totalQty}
          </p>
        </div>
      </div>

      {/* DAFTAR BARANG */}
      <ul className="min-h-0 flex-1 divide-y divide-charcoal/5 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-charcoal/20 scrollbar-track-transparent">
        {group.items.map((item) => {
          const isEmpty = item.qty <= 0;

          return (
            <li
              key={`${group.name}-${item.code}`}
              className={`flex items-center justify-between gap-4 px-6 py-3.5 transition ${
                isEmpty ? 'bg-red-50/80' : ''
              }`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <span
                  className={`inline-flex min-w-[64px] shrink-0 justify-center rounded-md px-2 py-1 text-xs font-bold uppercase tracking-wider ${
                    isEmpty
                      ? 'bg-red-100 text-red-600 line-through'
                      : 'bg-deep-green text-cream'
                  }`}
                >
                  {item.code}
                </span>

                <span
                  className={`truncate text-sm ${
                    isEmpty
                      ? 'text-red-500 line-through'
                      : 'text-charcoal'
                  }`}
                  title={item.description}
                >
                  {item.description}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {isEmpty && (
                  <span className="rounded-full bg-red-100 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-red-600">
                    Habis
                  </span>
                )}

                <span
                  className={`font-display text-lg font-bold ${
                    isEmpty
                      ? 'text-red-600 line-through'
                      : 'text-olive'
                  }`}
                >
                  {item.qty}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      {/* FOOTER */}
      <div className="shrink-0 border-t border-charcoal/10 bg-cream/40 px-6 py-2">
        <p className="text-center text-[10px] text-muted">
          Scroll untuk melihat seluruh barang
        </p>
      </div>

    </article>
  );
}
