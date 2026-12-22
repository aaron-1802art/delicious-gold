import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Truck } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';

interface HeroBannerProps {
  onShopCollection: () => void;
  onOpenBulk: () => void;
}

export function HeroBanner({ onShopCollection, onOpenBulk }: HeroBannerProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const activeSlide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const prevSlide = () => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF0CA] pt-10 pb-16 sm:pt-12 sm:pb-20"
    >
      {/* Subtle Sunlight Amber Accent Blob Matching Exotic Crate Warm Wash */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#FFC837]/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold tracking-wide text-[#3F730A]">
                {activeSlide.kicker}
              </div>

              <h1 className="mt-1 font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] tracking-tight text-[#1F2021]">
                {activeSlide.headlineTop}{' '}
                <span className="text-[#6AAF50]">{activeSlide.headlineHighlight}</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#414141]">
                {activeSlide.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onShopCollection}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#3F730A] transition-colors cursor-pointer"
                >
                  Shop Collection <ArrowRight size={16} />
                </button>
                <button
                  onClick={onOpenBulk}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1F2021] bg-white px-6 py-3 text-sm font-bold text-[#1F2021] hover:bg-[#1F2021] hover:text-white transition-colors cursor-pointer"
                >
                  Bulk &amp; Gifting Quote
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#414141]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-[#3F730A]" /> 100% Pure · No Sugar Glaze
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck size={15} className="text-[#733620]" /> Free Shipping Above ₹1,499
                </span>
              </div>
            </div>

            {/* Right Framed Studio Image */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[28px] border-4 border-white bg-white shadow-[0_20px_50px_rgba(115,54,32,0.14)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F1E5]">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.headlineHighlight}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#FFC837] px-3.5 py-1 text-xs font-extrabold text-[#1F2021] shadow-xs">
                    {activeSlide.badge}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Exotic Crate Style Slider Controls */}
        <div className="mt-7 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-8 bg-[#6AAF50]' : 'w-2.5 bg-[#1F2021]/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D4B0] bg-white text-[#1F2021] hover:border-[#6AAF50] hover:text-[#6AAF50] transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D4B0] bg-white text-[#1F2021] hover:border-[#6AAF50] hover:text-[#6AAF50] transition-colors cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Organic Curved White Wave Divider (Exotic Crate Elementor Shape Top/Bottom Signature) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-full sm:h-10"
          preserveAspectRatio="none"
        >
          <path
            d="M0 48H1440V16C1180 44 880 0 540 24C290 42 120 26 0 8V48Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
