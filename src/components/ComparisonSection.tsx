import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DATE_COMPARISON, SIGNATURE_PRODUCTS } from '../data/products';
import type { InquiryMode, Product } from '../types/store';

interface ComparisonSectionProps {
  onAddToCart: (product: Product) => void;
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
}

export function ComparisonSection({ onAddToCart, onOpenInquiry }: ComparisonSectionProps) {
  const ajwa = SIGNATURE_PRODUCTS[0];
  const safawi = SIGNATURE_PRODUCTS[1];

  return (
    <section id="comparison" className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        {/* 2-Column Dual Showcase Banners (Exotic Crate Section 14 Mirror) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between gap-5 rounded-3xl bg-[#FFF0CA] p-7 sm:p-8"
          >
            <div>
              <div className="font-[family-name:var(--font-hand)] text-2xl font-bold text-[#3F730A]">
                Get Madinah Harvest Now!
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#1F2021]">
                Experience the Royal Taste
              </h3>
              <p className="mt-2 text-sm text-[#414141]">
                Soft Al-Madinah Ajwa &amp; glossy caramel Safawi jars sealed fresh for daily wellness
                and gifting.
              </p>
            </div>
            <div>
              <a
                href="#signature-collection"
                className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-6 py-3 text-sm font-bold text-white hover:bg-[#3F730A] transition-colors"
              >
                Shop Signature Jars <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex flex-col justify-between gap-5 rounded-3xl bg-[#EBF6E6] p-7 sm:p-8"
          >
            <div>
              <div className="font-[family-name:var(--font-hand)] text-2xl font-bold text-[#3F730A]">
                Corporate &amp; Wholesale Desk
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#1F2021]">
                Premium Festive &amp; Bulk Supply
              </h3>
              <p className="mt-2 text-sm text-[#414141]">
                10kg to 500kg+ wholesale cartons &amp; custom gold-sleeved festive gift hampers with
                GST billing across India.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenInquiry('wholesale')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F2021] px-6 py-3 text-sm font-bold text-white hover:bg-[#6AAF50] transition-colors cursor-pointer"
              >
                Get Bulk Quote <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Clean Ajwa vs Safawi Side-by-Side Buyer Guide */}
        <div>
          <div className="mb-8 text-center">
            <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
              find your ideal roast &amp; bite
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
              Ajwa vs. Safawi Comparison
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#EFE8DC] bg-white shadow-xs">
            <div className="grid grid-cols-1 border-b border-[#EFE8DC] bg-[#F8F9FA] md:grid-cols-[240px_1fr_1fr]">
              <div className="hidden md:flex items-center px-6 py-5 text-xs font-bold tracking-wider text-[#7A7A7A] uppercase">
                Tasting Attribute
              </div>
              <div className="border-b md:border-b-0 md:border-l border-[#EFE8DC] px-6 py-5 flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#6AAF50] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                    Bestseller
                  </span>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold text-[#1F2021]">
                    Ajwa Dates (500g)
                  </div>
                </div>
                <button
                  onClick={() => onAddToCart(ajwa)}
                  className="shrink-0 rounded-full bg-[#6AAF50] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#3F730A] cursor-pointer tabular-price"
                >
                  + ₹1,050
                </button>
              </div>
              <div className="md:border-l border-[#EFE8DC] px-6 py-5 flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#FFC837] px-2.5 py-0.5 text-[10px] font-bold text-[#1F2021] uppercase">
                    Rich &amp; Chewy
                  </span>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold text-[#1F2021]">
                    Safawi Dates (500g)
                  </div>
                </div>
                <button
                  onClick={() => onAddToCart(safawi)}
                  className="shrink-0 rounded-full bg-[#1F2021] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#6AAF50] cursor-pointer tabular-price"
                >
                  + ₹1,050
                </button>
              </div>
            </div>

            {DATE_COMPARISON.map((row, idx) => (
              <div
                key={row.attribute}
                className={`grid grid-cols-1 md:grid-cols-[240px_1fr_1fr] ${
                  idx !== DATE_COMPARISON.length - 1 ? 'border-b border-[#EFE8DC]' : ''
                }`}
              >
                <div className="px-6 pt-4 pb-1 md:py-5 text-xs font-bold tracking-wider text-[#3F730A] uppercase">
                  {row.attribute}
                </div>
                <div className="md:border-l border-[#EFE8DC] px-6 py-2 md:py-5 flex items-start gap-2 text-sm text-[#414141]">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#6AAF50]" />
                  <span>{row.ajwa}</span>
                </div>
                <div className="md:border-l border-[#EFE8DC] px-6 pt-1 pb-4 md:py-5 flex items-start gap-2 text-sm text-[#414141]">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#FE8F00]" />
                  <span>{row.safawi}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
