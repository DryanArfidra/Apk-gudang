
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig, whatsappLink } from '../config/siteConfig';

const links = [
  { to: '/', label: 'Home' },
  { to: '/stock', label: 'Stock' },
  { to: '/testimoni', label: 'Testimoni' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || pathname !== '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-white/10 bg-deep-green/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[58px] max-w-7xl items-center justify-between px-5 sm:px-6 md:h-[68px]">

        {/* LOGO */}
        <Link
          to="/"
          className="font-display text-base font-bold uppercase tracking-widest text-cream transition hover:opacity-80 md:text-xl"
        >
          {siteConfig.brand}
        </Link>

        {/* MENU DESKTOP */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="text-sm font-medium text-cream/80 transition hover:text-cream"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ACTION */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-deep-green transition hover:bg-white md:inline-flex"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            className="rounded-lg p-2 text-cream transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MENU MOBILE DAN TABLET */}
      {open && (
        <div className="border-t border-white/10 bg-deep-green shadow-lg lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-6">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-cream/90 transition hover:bg-white/10 hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}

            <li className="pt-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-deep-green"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
