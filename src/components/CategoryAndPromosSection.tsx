import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_ITEMS, PROMO_BANNERS } from '../data/products';
import type { InquiryMode, ProductCategory } from '../types/store';

interface CategoryAndPromosSectionProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
}

export function CategoryAndPromosSection({
  onSelectCategory,
  onOpenInquiry,
}: CategoryAndPromosSectionProps) {
  const handleCategoryClick = (item: (typeof CATEGORY_ITEMS)[number]) => {
    if (item.action === 'category') {
      onSelectCategory(item.id as ProductCategory);
      document.getElementById('signature-collection')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenInquiry(item.action);
    }
  };

  const handlePromoClick = (target: (typeof PROMO_BANNERS)[number]['target']) => {
    if (target === 'wholesale') {
      onOpenInquiry('wholesale');
    } else {
      onSelectCategory(target);
      document.getElementById('signature-collection')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#F8F9FA] py-12 md:py-14 border-y border-[#EFE8DC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        {/* Our Categories — Exotic Crate 5-Column Category Showcase */}
        <div>
          <div className="text-center mb-8">
            <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
              hand-picked assortments
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
              Our Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORY_ITEMS.map((cat, idx) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => handleCategoryClick(cat)}
                className="group flex flex-col items-center rounded-2xl border border-[#EFE8DC] bg-white p-4 text-center shadow-2xs hover:border-[#6AAF50] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="mb-3 h-28 w-28 overflow-hidden rounded-full border-4 border-[#FFF0CA] bg-[#F7F1E5] shadow-xs">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2021] group-hover:text-[#6AAF50] transition-colors">
                  {cat.title}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#7A7A7A]">{cat.sub}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* 3-Column Feature Promo Banners (Exotic Crate Section 10 Mirror) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROMO_BANNERS.map((banner, idx) => (
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl ${banner.bgClass} p-5 shadow-xs`}
            >
              <div className="z-10 flex flex-col items-start gap-2.5">
                <span
                  className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide ${banner.badgeClass}`}
                >
                  {banner.badge}
                </span>
                <h3 className="m-0 max-w-[175px] font-[family-name:var(--font-display)] text-lg font-extrabold leading-snug text-[#1F2021]">
                  {banner.title}
                </h3>
                <button
                  onClick={() => handlePromoClick(banner.target)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2021] underline decoration-2 underline-offset-4 hover:text-[#3F730A] cursor-pointer"
                >
                  {banner.cta} <ArrowRight size={13} />
                </button>
              </div>

              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-sm">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
