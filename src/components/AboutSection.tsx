
import { siteConfig } from '../config/siteConfig';

export function AboutSection() {
  return (
    <section id="tentang" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-charcoal/5">
          <img
            src={siteConfig.aboutImage}
            alt="ALIAN BENMEST PREMIUM warehouse"
            loading="lazy"
            className="h-[480px] w-full object-cover"
            onError={(e) => (e.currentTarget.style.opacity = '0')}
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-olive">
            Tentang ALIAN BENMEST PREMIUM
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-deep-green sm:text-5xl">
            Pilihan Ball Import untuk Kebutuhan Usaha Anda.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-muted">
            ALIAN BENMEST PREMIUM menghadirkan ball import pilihan dengan
            beragam jenis, karakter, dan kualitas barang untuk memenuhi
            kebutuhan para pelaku usaha.
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted">
            Kami mengutamakan kualitas pilihan, transparansi informasi, dan
            pelayanan yang baik dalam membangun kepercayaan serta kerja sama
            jangka panjang dengan pelanggan.
          </p>
        </div>
      </div>
    </section>
  );
}
