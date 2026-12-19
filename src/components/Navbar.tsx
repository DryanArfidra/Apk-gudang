
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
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
      className={`
        fixed inset-x-0 top-0 z-50
        transition-all duration-500 ease-in-out
        ${
          solid
            ? 'border-b border-white/[0.08] bg-[#09182B]/95 shadow-[0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }
      `}
    >
      <nav className="
        mx-auto flex h-[64px] max-w-7xl
        items-center justify-between
        px-5 sm:px-8 lg:px-10
        md:h-[72px]
      ">

        {/* BRAND */}
        <Link
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="relative">

            <span
              className={`
                font-display text-xl font-bold
                uppercase tracking-[0.12em]
                transition-all duration-300
                md:text-2xl
                ${
                  solid
                    ? 'text-[#F5F0E5] group-hover:text-[#D6B34A]'
                    : 'text-[#102642] group-hover:text-[#09182B]'
                }
              `}
            >
              {siteConfig.brand}
            </span>

            {/* GOLD ACCENT */}
            <span
              className={`
                absolute -bottom-1 left-0
                h-[2px] w-0
                bg-[#D6B34A]
                transition-all duration-300
                group-hover:w-full
              `}
            />

          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">

          {links.map((l) => {
            const active = pathname === l.to;

            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`
                    group relative flex h-[72px]
                    items-center text-[13px]
                    font-semibold tracking-wide
                    transition-colors duration-300
                    ${
                      solid
                        ? active
                          ? 'text-[#F5F0E5]'
                          : 'text-[#AAB9CA] hover:text-[#F5F0E5]'
                        : active
                          ? 'text-[#102642]'
                          : 'text-[#102642]/75 hover:text-[#09182B]'
                    }
                  `}
                >
                  {l.label}

                  {/* ACTIVE INDICATOR */}
                  <span
                    className={`
                      absolute bottom-[17px] left-0
                      h-[2px] rounded-full
                      bg-[#D6B34A]
                      transition-all duration-300
                      ${
                        active
                          ? 'w-full'
                          : 'w-0 group-hover:w-full'
                      }
                    `}
                  />

                </Link>
              </li>
            );
          })}

        </ul>

        {/* RIGHT ACTION */}
        <div className="flex items-center gap-3">

          {/* WHATSAPP DESKTOP */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              group hidden items-center gap-2.5
              rounded-full border
              px-5 py-2.5
              text-[11px] font-bold uppercase
              tracking-[0.1em]
              transition-all duration-300
              hover:-translate-y-0.5
              md:inline-flex
              ${
                solid
                  ? 'border-[#F5F0E5]/20 bg-[#F5F0E5] text-[#09182B] hover:border-[#D6B34A] hover:bg-[#D6B34A]'
                  : 'border-[#102642]/20 bg-[#F5F0E5]/90 text-[#102642] shadow-sm backdrop-blur-sm hover:border-[#102642] hover:bg-[#F5F0E5]'
              }
            `}
          >
            <MessageCircle size={15} />

            WhatsApp

            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            className={`
              flex h-10 w-10 items-center justify-center
              rounded-full border
              transition-all duration-300
              lg:hidden
              ${
                solid
                  ? 'border-white/10 text-[#F5F0E5] hover:border-[#D6B34A]/50 hover:bg-white/5 hover:text-[#D6B34A]'
                  : 'border-[#102642]/20 text-[#102642] hover:bg-white/20'
              }
            `}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

      </nav>

      {/* MOBILE & TABLET MENU */}
      <div
        className={`
          overflow-hidden
          transition-all duration-300 ease-in-out
          lg:hidden
          ${
            open
              ? 'max-h-[400px] opacity-100'
              : 'max-h-0 opacity-0'
          }
        `}
      >
        <div className="
          border-t border-white/[0.08]
          bg-[#09182B]/[0.98]
          shadow-2xl backdrop-blur-xl
        ">

          <ul className="
            mx-auto flex max-w-7xl
            flex-col gap-1 px-5
            py-4 sm:px-8
          ">

            {links.map((l) => {
              const active = pathname === l.to;

              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`
                      flex items-center justify-between
                      rounded-lg px-4 py-3.5
                      text-sm font-semibold
                      transition-all duration-200
                      ${
                        active
                          ? 'bg-[#D6B34A]/10 text-[#D6B34A]'
                          : 'text-[#F5F0E5]/75 hover:bg-white/[0.04] hover:text-[#F5F0E5]'
                      }
                    `}
                  >
                    {l.label}

                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D6B34A]" />
                    )}
                  </Link>
                </li>
              );
            })}

            {/* WHATSAPP MOBILE */}
            <li className="mt-3 border-t border-white/10 pt-4">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex w-full items-center
                  justify-center gap-3
                  rounded-full bg-[#F5F0E5]
                  px-5 py-3.5
                  text-xs font-bold uppercase
                  tracking-wider text-[#09182B]
                  transition-all duration-300
                  hover:bg-[#D6B34A]
                "
              >
                <MessageCircle size={16} />
                Hubungi WhatsApp
                <ArrowUpRight size={14} />
              </a>

            </li>

          </ul>

        </div>
      </div>

    </header>
  );
}
