import { MessageCircle, MapPin } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { siteConfig, whatsappLink } from '../config/siteConfig';

export function ContactSection() {
  return (
    <section id="kontak" className="scroll-mt-24 bg-deep-green py-24 text-cream">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/50">
          Hubungi Kami
        </p>

        <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-tight sm:text-6xl">
          Let's Talk Business
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-cream/70">
          Ingin tahu lebih lanjut tentang pilihan ball import yang tersedia? Hubungi kami langsung
          via WhatsApp.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-cream px-8 py-4 text-sm font-semibold uppercase tracking-wider text-deep-green transition hover:bg-white"
        >
          <MessageCircle size={18} /> Chat WhatsApp
        </a>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-cream/70">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-cream"
          >
            <FaInstagram size={16} /> Instagram
          </a>

          <a
            href={siteConfig.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-cream"
          >
            <MessageCircle size={16} /> TikTok
          </a>

          <a
            href={siteConfig.location}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-cream"
          >
            <MapPin size={16} /> Lihat Lokasi Kami
          </a>
        </div>
      </div>
    </section>
  );
}
