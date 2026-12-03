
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

        {/* BRAND LOGO HEADER */}
        <div
          className="mb-14 flex items-center gap-3 sm:mb-20 sm:gap-5"
          style={{ color: siteConfig.brandColor }}
        >

          <span className="font-display text-xl font-semibold tracking-[0.25em] sm:text-3xl">
            {siteConfig.brand}
          </span>

          {/* ALN SYMBOL */}
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] sm:h-16 sm:w-16">
            <span className="font-display text-xl font-bold tracking-tighter sm:text-2xl">
              {siteConfig.brandSymbol}
            </span>
          </div>

          {/* DIVIDER */}
          <div
            className="h-12 w-px"
            style={{ backgroundColor: siteConfig.brandColor }}
          />

          {/* PREMIUM BRAND */}
          <div className="font-display text-xs font-bold uppercase leading-tight tracking-[0.12em] sm:text-base">
            {siteConfig.brandSub}
            <br />
            {siteConfig.brandSubLine}
          </div>

        </div>

        {/* EYEBROW */}
        <p
          className="mb-5 text-xs font-bold uppercase tracking-[0.35em] sm:text-sm"
          style={{ color: siteConfig.brandColor }}
        >
          IMPORT BALL · EST. 2024
        </p>

        {/* MAIN TITLE */}
        <h1
          className="font-display text-7xl font-black uppercase leading-[0.85] tracking-[-0.06em] sm:text-8xl lg:text-[10rem]"
          style={{ color: siteConfig.brandColor }}
        >
          {siteConfig.brand}
        </h1>

        {/* SUBTITLE */}
        <h2
          className="mt-3 font-display text-2xl font-black uppercase italic tracking-wide sm:text-4xl lg:text-5xl"
          style={{ color: siteConfig.brandColor }}
        >
          {siteConfig.brandSub} {siteConfig.brandSubLine}
        </h2>

        {/* DECORATIVE LINE */}
        <div
          className="mt-7 h-1 w-28"
          style={{ backgroundColor: siteConfig.brandColor }}
        />

        {/* DESCRIPTION */}
        <p
          className="mt-7 max-w-xl text-sm font-medium leading-relaxed sm:text-lg"
          style={{ color: siteConfig.brandColor }}
        >
          Pakaian import berkualitas dengan harga terbaik,
          <br className="hidden sm:block" />
          untuk gaya hidup lebih keren.
        </p>

        {/* BUTTONS */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">

          {/* EXPLORE STOCK */}
          <a
            href="#stock"
            className="inline-flex w-fit items-center justify-center gap-3 rounded-full px-7 py-4 text-xs font-bold uppercase tracking-wider text-cream transition-all duration-300 hover:scale-105 sm:text-sm"
            style={{
              backgroundColor: siteConfig.brandColor,
            }}
          >
            EXPLORE OUR STOCK
            <ArrowRight size={18} />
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
            CONTACT ALIAN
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
              SCROLL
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
