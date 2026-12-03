import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-charcoal py-14 text-cream/70">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-display text-2xl font-bold uppercase tracking-widest text-cream">
              {siteConfig.brand}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-cream/50">
              {siteConfig.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm">
            <Link to="/" className="transition hover:text-cream">Home</Link>
            <Link to="/#tentang" className="transition hover:text-cream">Tentang</Link>
            <Link to="/testimoni" className="transition hover:text-cream">Testimoni</Link>
            <Link to="/#kontak" className="transition hover:text-cream">Kontak</Link>
          </nav>

          <div className="flex gap-4 text-sm">
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer"
               className="transition hover:text-cream">Instagram</a>
            <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer"
               className="transition hover:text-cream">TikTok</a>
          </div>
        </div>
        <div className="mt-12 border-t border-cream/10 pt-6 text-xs text-cream/40">
          © {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}