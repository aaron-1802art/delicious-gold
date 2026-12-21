import { motion } from 'framer-motion';
import { ArrowRight, Award, ShieldCheck, Truck } from 'lucide-react';
import { FEATURED_CATEGORIES } from '../data/products';
import type { ProductCategory } from '../types/store';

interface HeroBannerProps {
  onShopCollection: () => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenBulk: () => void;
}

export function HeroBanner({
  onShopCollection,
  onSelectCategory,
  onOpenBulk,
}: HeroBannerProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E6DDD0] bg-gradient-to-b from-[#FBF8F2] via-[#FAF4E8] to-[#FBF8F2] py-10 md:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Split Hero Banner */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0E3B2E]/20 bg-[#0E3B2E]/8 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0E3B2E] uppercase">
              <Award size={14} className="text-[#C69335]" /> Direct from Al-Madinah Groves
            </div>

            <h1 className="m-0 font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] tracking-tight text-[#1E1915]">
              Arabia&apos;s Finest,{' '}
              <span className="italic text-[#0E3B2E]">Harvested Fresh</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5C5146]">
              Hand-graded Medina Ajwa &amp; Safawi Khajoor—naturally sweet, zero added glucose
              syrup, and hygienically sealed for fresh Pan-India delivery.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onShopCollection}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E3B2E] px-7 py-3.5 text-sm font-bold text-[#FBF8F2] shadow-md hover:bg-[#144f3e] transition-all cursor-pointer"
              >
                Shop Collection <ArrowRight size={16} className="text-[#E09F3E]" />
              </button>
              <button
                onClick={onOpenBulk}
                className="inline-flex items-center gap-2 rounded-full border border-[#C69335] bg-white px-6 py-3.5 text-sm font-bold text-[#1E1915] hover:bg-[#FBF8F2] transition-colors cursor-pointer"
              >
                Bulk / Gifting
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E6DDD0] pt-5 text-xs font-semibold text-[#5C5146]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-[#0E3B2E]" /> 100% Pure · No Added Sugar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck size={15} className="text-[#C69335]" /> Free Shipping Above ₹1,499
              </span>
            </div>
          </motion.div>

          {/* Right Studio Photography Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white p-3 shadow-[0_24px_60px_rgba(30,25,21,0.1)]">
              <div className="relative aspect-[4/3.1] overflow-hidden rounded-2xl bg-[#F4EFE4]">
                <img
                  src="/images/hero-dates.jpg"
                  alt="Glossy Ajwa and Safawi Dates on warm stone"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1915]/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.16em] text-[#E09F3E] uppercase">
                      NEW SEASON HARVEST
                    </div>
                    <div className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#FBF8F2]">
                      Ajwa &amp; Safawi Reserve
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/95 px-3.5 py-2 text-right shadow-sm">
                    <div className="text-[10px] font-semibold text-[#5C5146] uppercase">
                      500g Jar
                    </div>
                    <div className="text-base font-extrabold text-[#0E3B2E] tabular-price">
                      ₹1,050
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Featured Category / Promo Strip */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURED_CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onClick={() => {
                onSelectCategory(cat.id);
                document
                  .getElementById('signature-collection')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white text-left shadow-xs hover:border-[#C69335] transition-all cursor-pointer"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E3B2E]/90 via-[#0E3B2E]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.14em] text-[#E09F3E] uppercase">
                      {cat.caption}
                    </div>
                    <div className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#FBF8F2]">
                      {cat.title}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C69335] text-[#1E1915] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
