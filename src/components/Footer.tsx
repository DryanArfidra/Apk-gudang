
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { siteConfig, whatsappLink } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#09182B] text-[#F5F0E5]">
      <div className="mx-auto max-w-7xl px-6 py-14">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="font-display text-3xl font-bold uppercase tracking-widest">
                {siteConfig.brand}
              </h2>

              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#D6A900]">
                {siteConfig.tagline}
              </p>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#F5F0E5]/65">
              Premium imported ball selection with quality
              and value for your business.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-bold tracking-[0.2em] text-[#D6A900]">
              EXPLORE
            </h3>

            <nav className="flex flex-col gap-4 text-sm text-[#F5F0E5]/75">
              <Link
                to="/"
                className="transition hover:text-[#D6A900]"
              >
                Home
              </Link>

              <Link
                to="/#tentang"
                className="transition hover:text-[#D6A900]"
              >
                Tentang Kami
              </Link>

              <Link
                to="/stock"
                className="transition hover:text-[#D6A900]"
              >
                Stock
              </Link>

              <Link
                to="/testimoni"
                className="transition hover:text-[#D6A900]"
              >
                Testimoni
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-bold tracking-[0.2em] text-[#D6A900]">
              CONTACT
            </h3>

            <div className="flex flex-col gap-5 text-sm">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F0E5]/75 transition hover:text-[#D6A900]"
              >
                <MessageCircle size={18} className="text-[#D6A900]" />
                WhatsApp
                <ArrowUpRight size={14} />
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F0E5]/75 transition hover:text-[#D6A900]"
              >
                <FaInstagram size={18} className="text-[#D6A900]" />
                Instagram
                <ArrowUpRight size={14} />
              </a>

              <a
                href={siteConfig.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F0E5]/75 transition hover:text-[#D6A900]"
              >
                TikTok
                <ArrowUpRight size={14} />
              </a>

              <a
                href={siteConfig.location}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F5F0E5]/75 transition hover:text-[#D6A900]"
              >
                <MapPin size={18} className="text-[#D6A900]" />
                Lokasi Kami
                <ArrowUpRight size={14} />
              </a>

            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl border border-[#F5F0E5]/10 bg-[#102642] p-6">

            <p className="text-xs font-semibold tracking-[0.2em] text-[#D6A900]">
              LET'S TALK BUSINESS
            </p>

            <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#F5F0E5]">
              Butuh Informasi Ball Import?
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#F5F0E5]/65">
              Hubungi kami untuk mengetahui pilihan produk
              dan informasi stock yang tersedia.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#D6A900] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#09182B] transition hover:bg-[#F5F0E5]"
            >
              <MessageCircle size={16} />
              Chat WhatsApp
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-[#F5F0E5]/15 pt-6">
          <div className="flex flex-col justify-between gap-3 text-xs text-[#F5F0E5]/45 sm:flex-row">

            <p>
              © {new Date().getFullYear()} {siteConfig.brand}.
              All rights reserved.
            </p>

            <p className="uppercase tracking-[0.2em] text-[#D6A900]/75">
              Beyond The Bale.
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
