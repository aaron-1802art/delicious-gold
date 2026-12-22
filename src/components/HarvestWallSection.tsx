import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import GridMotion, { type GridMotionItem } from './GridMotion';

interface HarvestWallSectionProps {
  onShopCollection: () => void;
  onOpenGifting: () => void;
}

const HARVEST_WALL_ITEMS: GridMotionItem[] = [
  { src: '/images/hero-dates.jpg', alt: 'Fresh Al-Madinah Ajwa and Safawi harvest' },
  <div
    key="origin"
    className="flex h-full w-full flex-col justify-between bg-[#6AAF50] p-4 text-left text-white"
  >
    <span className="text-[10px] font-bold tracking-[0.14em] text-[#FFF0CA] uppercase">
      24.46° N · MADINAH
    </span>
    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold leading-snug">
      Hand-Sorted Palm Groves
    </span>
  </div>,
  { src: '/images/ajwa-jar.jpg', alt: 'Delicious Gold Ajwa 500g reserve jar' },
  <div
    key="purity"
    className="flex h-full w-full flex-col justify-between border border-[#EFE8DC] bg-white p-4 text-left text-[#1F2021]"
  >
    <span className="text-[10px] font-bold tracking-[0.14em] text-[#3F730A] uppercase">
      ZERO GLUCOSE SYRUP
    </span>
    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold leading-snug">
      100% Pure Sun-Ripened Khajoor
    </span>
  </div>,
  { src: '/images/gift-hamper.jpg', alt: 'Festive & Corporate Gift Hamper' },
  <div
    key="combo"
    className="flex h-full w-full flex-col justify-between bg-[#FFC837] p-4 text-left text-[#1F2021]"
  >
    <span className="text-[10px] font-bold tracking-[0.14em] text-[#733620] uppercase">
      TWIN PACK VALUE
    </span>
    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold leading-snug">
      Save ₹100 on 1kg Ajwa Reserve
    </span>
  </div>,
  { src: '/images/hero-dates.jpg', alt: 'Glossy dark Ajwa and Safawi dates' },
  <div
    key="dispatch"
    className="flex h-full w-full flex-col justify-between border border-[#EFE8DC] bg-[#FFF0CA] p-4 text-left text-[#1F2021]"
  >
    <span className="text-[10px] font-bold tracking-[0.14em] text-[#FE8F00] uppercase">
      PAN-INDIA DISPATCH
    </span>
    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold leading-snug">
      FSSAI Certified Sealed Jars
    </span>
  </div>,
  { src: '/images/ajwa-jar.jpg', alt: 'Signature Ajwa 500g glass jar' },
  { src: '/images/gift-hamper.jpg', alt: 'Luxury Royal Arabian Gifting Box' },
];

export function HarvestWallSection({
  onShopCollection,
  onOpenGifting,
}: HarvestWallSectionProps) {
  return (
    <section id="heritage-wall" className="bg-[#F8F9FA] py-12 md:py-14 border-y border-[#EFE8DC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-[#EFE8DC] bg-white shadow-sm"
        >
          <div className="relative h-[420px] sm:h-[470px] w-full">
            <GridMotion
              items={HARVEST_WALL_ITEMS}
              rows={4}
              aspectRatio={1.38}
              gap={16}
              radius={14}
              angle={-12}
              tilt={0}
              speed={22}
              direction="alternate"
              parallax={0.5}
              spotlight={0.65}
              dim={0.28}
              fade={0.52}
              grayscale={false}
              theme="light"
              tileColor="#FFFFFF"
              textColor="#1F2021"
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-8">
              <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#EFE8DC] bg-white/94 p-6 sm:p-8 text-center shadow-[0_18px_45px_rgba(31,32,33,0.12)] backdrop-blur-sm">
                <div className="inline-flex items-center gap-1.5 font-[family-name:var(--font-hand)] text-2xl font-bold text-[#6AAF50]">
                  <Sparkles size={15} /> Harvest &amp; Supply Wall
                </div>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold leading-tight text-[#1F2021]">
                  Every Batch Graded by Hand,{' '}
                  <span className="text-[#6AAF50]">Packed Fresh Daily</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#414141]">
                  Move across the gallery wall to spotlight Madinah orchard grades, 500g retail jars,
                  and bespoke corporate festive hampers.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={onShopCollection}
                    className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#3F730A] transition-colors cursor-pointer"
                  >
                    Explore Products <ArrowRight size={15} />
                  </button>
                  <button
                    onClick={onOpenGifting}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#1F2021] bg-white px-5 py-2 text-sm font-bold text-[#1F2021] hover:bg-[#1F2021] hover:text-white transition-colors cursor-pointer"
                  >
                    Corporate Gifting
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
