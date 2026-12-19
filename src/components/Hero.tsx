
import { MessageCircle, ArrowDown, ArrowRight } from 'lucide-react';
import { siteConfig, whatsappLink } from '../config/siteConfig';

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-deep-green">

      {/* BACKGROUND IMAGE */}
      <img
        src={siteConfig.heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
        onError={(e) => (e.currentTarget.style.display = 'none')}
      />

      {/* GOLD OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e5b600]/90 via-[#c59b00]/55 to-transparent" />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#06251c]/75" />

      {/* LEFT DECORATION */}
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-yellow-300/10" />
      <div className="absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full border border-yellow-300/10" />

      {/* CONTENT */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-28 sm:px-10 sm:pb-20 lg:px-16">

        {/* BRAND IDENTITY */}
        <div
          className="mb-12 flex items-center gap-3 sm:mb-16 sm:gap-5"
          style={{ color: siteConfig.brandColor }}
        >

          <div className="flex flex-col">
            <span className="font-display text-xl font-bold uppercase tracking-[0.2em] sm:text-3xl">
              {siteConfig.brand}
            </span>

            <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.35em] opacity-70 sm:text-[10px]">
              IMPORTED FASHION
            </span>
          </div>

          {/* ALN SYMBOL */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current sm:h-14 sm:w-14">
            <span className="font-display text-lg font-bold tracking-tighter sm:text-xl">
              {siteConfig.brandSymbol}
            </span>
          </div>

          {/* DIVIDER */}
          <div className="h-11 w-px bg-current opacity-50" />

          {/* PREMIUM BRAND */}
          <div className="font-display text-[11px] font-bold uppercase leading-[1.5] tracking-[0.18em] sm:text-sm">
            {siteConfig.brandSub}
            <br />
            <span className="tracking-[0.3em]">
              {siteConfig.brandSubLine}
            </span>
          </div>

        </div>

        {/* EYEBROW */}
        <div className="mb-6 flex items-center gap-3">

          <div className="h-px w-9 bg-[#F5F0E5]" />

          <p
            className="text-[10px] font-bold uppercase tracking-[0.3em] sm:text-xs"
            style={{ color: siteConfig.brandColor }}
          >
            PUSAT BALL IMPORT PREMIUM
          </p>

        </div>

        {/* MAIN TITLE */}
        <div className="relative">

          <h1
            className="font-display text-[5rem] font-black uppercase leading-[0.78] tracking-[-0.065em] sm:text-8xl lg:text-[10rem]"
            style={{
              color: siteConfig.brandColor,
              textShadow: '0 4px 18px rgba(0,0,0,0.08)',
            }}
          >
            {siteConfig.brand}
          </h1>

          {/* SUBTITLE */}
          <h2
            className="mt-5 font-display text-xl font-bold uppercase italic leading-tight tracking-[0.06em] sm:mt-6 sm:text-3xl lg:text-5xl"
            style={{ color: siteConfig.brandColor }}
          >
            {siteConfig.brandSub}
            <span className="ml-2 font-light not-italic tracking-[0.16em]">
              {siteConfig.brandSubLine}
            </span>
          </h2>

        </div>

        {/* GOLD ACCENT */}
        <div className="mt-7 flex items-center gap-3">
          <div className="h-[3px] w-16 bg-[#F5F0E5]" />
          <div className="h-[3px] w-5 bg-[#D6A900]" />
        </div>

        {/* DESCRIPTION */}
        <div className="mt-7 max-w-lg">

          <p
            className="text-base font-semibold leading-relaxed sm:text-xl"
            style={{ color: siteConfig.brandColor }}
          >
            Pilihan pakaian impor berkualitas,
            <br className="hidden sm:block" />
            untuk kebutuhan bisnis dan gaya yang lebih bernilai.
          </p>

          <p
            className="mt-3 max-w-md text-xs font-medium leading-6 opacity-80 sm:text-sm"
            style={{ color: siteConfig.brandColor }}
          >
            Temukan berbagai pilihan produk ball import
            dengan informasi stok yang transparan.
          </p>

        </div>

        {/* BUTTONS */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">

          {/* EXPLORE STOCK */}
          <a
            href="#stock"
            className="group inline-flex w-fit items-center justify-center gap-3 rounded-full px-7 py-4 text-xs font-bold uppercase tracking-wider text-cream transition-all duration-300 hover:scale-105 sm:text-sm"
            style={{
              backgroundColor: siteConfig.brandColor,
            }}
          >
            LIHAT STOK KAMI

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          {/* CONTACT WHATSAPP */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center gap-3 rounded-full border-2 px-7 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:bg-white/10 sm:text-sm"
            style={{
              borderColor: siteConfig.brandColor,
              color: siteConfig.brandColor,
            }}
          >
            <MessageCircle size={18} />
            HUBUNGI KAMI
          </a>

        </div>

        {/* SCROLL INDICATOR */}
        <div
          className="mt-16 flex max-w-xl items-center gap-5 sm:mt-24"
          style={{ color: `${siteConfig.brandColor}B3` }}
        >

          <div
            className="h-px flex-1"
            style={{ backgroundColor: `${siteConfig.brandColor}4D` }}
          />

          <a
            href="#stock"
            className="flex flex-col items-center gap-2 transition hover:opacity-100"
          >
            <ArrowDown size={22} className="animate-bounce" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
              GULIR KE BAWAH
            </span>
          </a>

          <div
            className="h-px flex-1"
            style={{ backgroundColor: `${siteConfig.brandColor}4D` }}
          />

        </div>

      </div>
    </section>
  );
}
