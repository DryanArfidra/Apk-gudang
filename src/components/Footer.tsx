
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';

import {
  FaInstagram,
  FaTiktok,
} from 'react-icons/fa';

import {
  siteConfig,
  whatsappLink,
} from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#09182B] text-[#F5F0E5]">

      {/* DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-[#D6A900]/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full border border-[#D6A900]/10" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* TOP BRAND LINE */}
        <div className="flex items-center justify-between border-b border-[#F5F0E5]/10 py-6">
          <Link to="/" className="group">
            <span className="font-display text-2xl font-bold uppercase tracking-[0.12em] transition group-hover:text-[#D6B34A]">
              {siteConfig.brand}
            </span>
          </Link>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-[#AAB9CA] sm:block">
            Beyond The Bale.
          </span>
        </div>

        {/* MAIN FOOTER */}
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.3fr_0.7fr_1fr_1.3fr] lg:gap-12 lg:py-20">

          {/* BRAND */}
          <div className="max-w-sm">

            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#D6B34A]">
              Premium Imported Ball
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
              ALIAN
              <span className="mt-1 block text-[#D6B34A]">
                BENMEST
              </span>
            </h2>

            <div className="mt-5 h-[2px] w-14 bg-[#D6B34A]" />

            <p className="mt-6 text-sm leading-7 text-[#AAB9CA]">
              Menghadirkan pilihan ball import premium
              dengan informasi stok yang transparan
              dan pelayanan terpercaya untuk kebutuhan bisnis Anda.
            </p>

          </div>

          {/* NAVIGATION */}
          <div>

            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D6B34A]">
              Navigasi
            </h3>

            <nav className="mt-7 flex flex-col gap-5">

              {[
                { name: 'Beranda', path: '/' },
                { name: 'Tentang Kami', path: '/#tentang' },
                { name: 'Stock', path: '/stock' },
                { name: 'Testimoni', path: '/testimoni' },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group flex w-fit items-center gap-2 text-sm text-[#AAB9CA] transition hover:text-[#F5F0E5]"
                >
                  <span className="h-px w-0 bg-[#D6B34A] transition-all duration-300 group-hover:w-4" />
                  {item.name}
                </Link>
              ))}

            </nav>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#D6B34A]">
              Hubungi Kami
            </h3>

            <div className="mt-7 flex flex-col gap-5">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B34A]/20 bg-[#142B44] text-[#D6B34A] transition group-hover:border-[#D6B34A] group-hover:bg-[#D6B34A] group-hover:text-[#09182B]">
                  <MessageCircle size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#F5F0E5]">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-xs text-[#8295AA]">
                    Hubungi tim kami
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="ml-auto text-[#8295AA] transition group-hover:text-[#D6B34A]"
                />
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B34A]/20 bg-[#142B44] text-[#D6B34A] transition group-hover:border-[#D6B34A] group-hover:bg-[#D6B34A] group-hover:text-[#09182B]">
                  <FaInstagram size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#F5F0E5]">
                    Instagram
                  </p>
                  <p className="mt-1 text-xs text-[#8295AA]">
                    Ikuti aktivitas kami
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="ml-auto text-[#8295AA] transition group-hover:text-[#D6B34A]"
                />
              </a>

              <a
                href={siteConfig.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B34A]/20 bg-[#142B44] text-[#D6B34A] transition group-hover:border-[#D6B34A] group-hover:bg-[#D6B34A] group-hover:text-[#09182B]">
                  <FaTiktok size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#F5F0E5]">
                    TikTok
                  </p>
                  <p className="mt-1 text-xs text-[#8295AA]">
                    Lihat video kami
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="ml-auto text-[#8295AA] transition group-hover:text-[#D6B34A]"
                />
              </a>

              <a
                href={siteConfig.location}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B34A]/20 bg-[#142B44] text-[#D6B34A] transition group-hover:border-[#D6B34A] group-hover:bg-[#D6B34A] group-hover:text-[#09182B]">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#F5F0E5]">
                    Lokasi Kami
                  </p>
                  <p className="mt-1 text-xs text-[#8295AA]">
                    Temukan lokasi kami
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="ml-auto text-[#8295AA] transition group-hover:text-[#D6B34A]"
                />
              </a>

            </div>

          </div>

          {/* CTA */}
          <div className="relative overflow-hidden rounded-2xl border border-[#D6B34A]/20 bg-gradient-to-br from-[#193653] via-[#142B44] to-[#0D2035] p-6 sm:p-8">

            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#D6B34A]/10" />
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#D6B34A]/10" />

            <div className="relative">

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D6B34A]">
                Let's Talk Business
              </p>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-[#F5F0E5] sm:text-3xl">
                Butuh Informasi
                <span className="block text-[#D6B34A]">
                  Ball Import?
                </span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#AAB9CA]">
                Dapatkan informasi mengenai pilihan produk,
                ketersediaan stok, dan kebutuhan bisnis Anda.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D6B34A] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#09182B] transition duration-300 hover:bg-[#F5F0E5] sm:w-auto"
              >
                <MessageCircle size={16} />
                Chat WhatsApp
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

            </div>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-[#F5F0E5]/10 py-7">

          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-[11px] leading-6 text-[#8295AA]">
              © {new Date().getFullYear()} {siteConfig.brand}.
              All rights reserved.
            </p>

            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D6B34A]">
              Beyond The Bale.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}
