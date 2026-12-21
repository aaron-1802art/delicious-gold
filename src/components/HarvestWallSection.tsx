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
    className="flex h-full w-full flex-col justify-between bg-[#0E3B2E] p-4 text-left text-[#FBF8F2]"
  >
    <span className="text-[10px] font-bold tracking-[0.16em] text-[#E09F3E] uppercase">
      24.46° N · MADINAH
    </span>
    <span className="font-[family-name:var(--font-serif)] text-lg sm:text-xl font-bold leading-snug">
      Hand-Sorted Palm Groves
    </span>
  </div>,
  { src: '/images/ajwa-jar.jpg', alt: 'Delicious Gold Ajwa 500g reserve jar' },
  <div
    key="purity"
    className="flex h-full w-full flex-col justify-between border border-[#E6DDD0] bg-white p-4 text-left text-[#1E1915]"
  >
    <span className="text-[10px] font-bold tracking-[0.16em] text-[#0E3B2E] uppercase">
      ZERO GLUCOSE SYRUP
    </span>
    <span className="font-[family-name:var(--font-serif)] text-lg sm:text-xl font-bold leading-snug">
      100% Pure Sun-Ripened Khajoor
    </span>
  </div>,
  { src: '/images/gift-hamper.jpg', alt: 'Festive & Corporate Gift Hamper' },
  <div
    key="combo"
    className="flex h-full w-full flex-col justify-between bg-[#C69335] p-4 text-left text-[#1E1915]"
  >
    <span className="text-[10px] font-bold tracking-[0.16em] text-[#0E3B2E] uppercase">
      TWIN PACK VALUE
    </span>
    <span className="font-[family-name:var(--font-serif)] text-lg sm:text-xl font-bold leading-snug">
      Save ₹100 on 1kg Ajwa Reserve
    </span>
  </div>,
  { src: '/images/hero-dates.jpg', alt: 'Glossy dark Ajwa and Safawi dates' },
  <div
    key="dispatch"
    className="flex h-full w-full flex-col justify-between border border-[#E6DDD0] bg-[#FAF4E8] p-4 text-left text-[#1E1915]"
  >
    <span className="text-[10px] font-bold tracking-[0.16em] text-[#A83232] uppercase">
      PAN-INDIA DISPATCH
    </span>
    <span className="font-[family-name:var(--font-serif)] text-lg sm:text-xl font-bold leading-snug">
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
    <section
      id="heritage-wall"
      className="border-y border-[#E6DDD0] bg-[#FBF8F2] py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-[#E6DDD0] bg-gradient-to-br from-[#FAF4E8] via-[#FFFFFF] to-[#F4ECE0] shadow-[0_20px_50px_rgba(30,25,21,0.08)]"
        >
          {/* Interactive React Bits GridMotion Wall */}
          <div className="relative h-[430px] sm:h-[490px] w-full">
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
              textColor="#0E3B2E"
            />

            {/* Crisp Editorial Overlay Card */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-8">
              <div className="pointer-events-auto max-w-xl rounded-3xl border border-[#E6DDD0] bg-[#FBF8F2]/94 p-6 sm:p-8 text-center shadow-[0_18px_45px_rgba(14,59,46,0.14)] backdrop-blur-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#0E3B2E]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#0E3B2E] uppercase">
                  <Sparkles size={13} className="text-[#C69335]" /> HARVEST &amp; CRAFT ARCHIVE
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-serif)] text-2xl sm:text-4xl font-bold leading-tight text-[#1E1915]">
                  Every Batch Graded by Hand,{' '}
                  <span className="italic text-[#0E3B2E]">Packed Fresh for India</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5146]">
                  Hover across the harvest mosaic to illuminate orchard grades, FSSAI-sealed jars,
                  and bespoke corporate hampers curated in small seasonal lots.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={onShopCollection}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E3B2E] px-6 py-2.5 text-sm font-bold text-[#FBF8F2] hover:bg-[#14503e] transition-colors cursor-pointer"
                  >
                    Explore Jars <ArrowRight size={15} className="text-[#E09F3E]" />
                  </button>
                  <button
                    onClick={onOpenGifting}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C69335] bg-white px-5 py-2.5 text-sm font-bold text-[#1E1915] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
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
