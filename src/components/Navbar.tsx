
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
          ? 'border-b border-white/10 bg-[#09182B]/95 shadow-lg backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[56px] max-w-7xl items-center justify-between px-5 sm:px-6 md:h-[64px]">

        {/* LOGO */}
        
        <Link
          to="/"
          className={`font-display text-sm font-bold uppercase tracking-widest transition-colors duration-300 md:text-lg ${
            solid
              ? 'text-[#F5F0E5] hover:text-white'
              : 'text-[#102642] hover:text-[#09182B]'
          }`}
        >
          {siteConfig.brand}
        </Link>


        {/* MENU DESKTOP */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => {
            const active = pathname === l.to;

            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[#F5F0E5]'
                      : 'text-[#F5F0E5]/70 hover:text-[#D6A900]'
                  }`}
                >
                  {l.label}

                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#D6A900]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ACTION */}
        <div className="flex items-center gap-2">

          {/* WHATSAPP DESKTOP */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#F5F0E5] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#09182B] transition duration-300 hover:bg-white md:inline-flex"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            className="rounded-lg p-2 text-[#F5F0E5] transition hover:bg-white/10 hover:text-[#D6A900] lg:hidden"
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
        <div className="border-t border-white/10 bg-[#09182B] shadow-xl lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-6">

            {links.map((l) => {
              const active = pathname === l.to;

              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-3 text-sm font-medium transition duration-200 ${
                      active
                        ? 'bg-white/[0.06] text-[#D6A900]'
                        : 'text-[#F5F0E5]/85 hover:bg-white/[0.06] hover:text-[#D6A900]'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}

            {/* WHATSAPP MOBILE */}
            <li className="pt-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F0E5] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#09182B] transition hover:bg-white"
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
