import { siteConfig } from '../config/siteConfig';

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 sm:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">

        {/* GAMBAR GUDANG */}
        <div className="overflow-hidden rounded-2xl border border-[#344D68] bg-[#1E344D] shadow-xl shadow-black/10">
          <img
            src={siteConfig.aboutImage}
            alt="ALIAN BENMEST PREMIUM warehouse"
            loading="lazy"
            className="h-[480px] w-full object-cover"
            onError={(e) => (e.currentTarget.style.opacity = '0')}
          />
        </div>

        {/* DESKRIPSI */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AAB9CA]">
            Tentang ALIAN BENMEST PREMIUM
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-[#E7EDF4] sm:text-5xl">
            Pilihan Ball Import untuk Kebutuhan Usaha Anda.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#B9C7D6]">
            ALIAN BENMEST PREMIUM menghadirkan ball import pilihan dengan
            beragam jenis, karakter, dan kualitas barang untuk memenuhi
            kebutuhan para pelaku usaha.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#B9C7D6]">
            Kami mengutamakan kualitas pilihan, transparansi informasi, dan
            pelayanan yang baik dalam membangun kepercayaan serta kerja sama
            jangka panjang dengan pelanggan.
          </p>
        </div>

      </div>
    </section>
  );
}
