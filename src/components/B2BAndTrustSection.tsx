import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  ChevronLeft,
  ChevronRight,
  Gift,
  Globe,
  MapPin,
  PackageCheck,
  Star,
  Truck,
} from 'lucide-react';
import { SUPPLY_CITIES, TESTIMONIALS } from '../data/products';
import type { InquiryMode } from '../types/store';

interface B2BAndTrustSectionProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
}

export function B2BAndTrustSection({ onOpenInquiry }: B2BAndTrustSectionProps) {
  const [reviewIdx, setReviewIdx] = useState(0);

  const prevReview = () =>
    setReviewIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextReview = () => setReviewIdx((i) => (i + 1) % TESTIMONIALS.length);
  const activeReview = TESTIMONIALS[reviewIdx];

  return (
    <section id="b2b-banners" className="bg-[#FBF8F2] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
        {/* 2-Column B2B & Gifting Banners */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Corporate & Festive Gifting — Deep Royal Emerald */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-6 rounded-2xl bg-[#0E3B2E] p-7 sm:p-8 text-[#FBF8F2] shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#E09F3E] uppercase">
                <Gift size={13} /> BESPOKE GIFTING
              </div>
              <h3 className="m-0 font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight">
                Corporate &amp; Festive Gifting
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FBF8F2]/85">
                Custom gold-foiled sleeves, personalized gift messages, and multi-city dispatch for
                Diwali, Eid, weddings, and executive teams.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenInquiry('corporate')}
                className="inline-flex items-center gap-2 rounded-full bg-[#C69335] px-6 py-3 text-sm font-bold text-[#1E1915] hover:bg-[#E09F3E] transition-colors cursor-pointer"
              >
                Request Catalogue <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>

          {/* Wholesale & Bulk Supply — Elevated White with Gold Hairline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E6DDD0] bg-white p-7 sm:p-8 text-[#1E1915] shadow-xs"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#A83232]/10 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#A83232] uppercase">
                <Building2 size={13} /> TRADE &amp; WHOLESALE
              </div>
              <h3 className="m-0 font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight">
                Wholesale &amp; Bulk Supply
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5146]">
                Direct importer rates on 10kg to 500kg+ cartons of Medina Ajwa &amp; Safawi dates
                for gourmet stores, bakeries, and distributors across India.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenInquiry('wholesale')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E3B2E] px-6 py-3 text-sm font-bold text-[#FBF8F2] hover:bg-[#14503e] transition-colors cursor-pointer"
              >
                Get Bulk Quote <ArrowRight size={15} className="text-[#E09F3E]" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* 4 Icon Trust Badges */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: Globe, title: 'Direct Import', sub: 'Al-Madinah origin lots' },
            { icon: PackageCheck, title: 'Hygienically Packed', sub: 'Food-grade sealed jars' },
            { icon: Award, title: 'FSSAI Certified', sub: 'Lab-checked purity' },
            { icon: Truck, title: 'Fast Pan-India Shipping', sub: '24-hour dispatch' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E3B2E]/8 text-[#0E3B2E]">
                  <Icon size={19} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#1E1915]">{item.title}</div>
                  <div className="text-xs text-[#5C5146] mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Crisp Customer Testimonial Slider */}
        <div className="rounded-3xl border border-[#E6DDD0] bg-white p-6 sm:p-10 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-bold tracking-[0.16em] text-[#C69335] uppercase">
                VERIFIED REVIEWS
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-bold text-[#1E1915]">
                Trusted by Households &amp; Buyers
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevReview}
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] hover:border-[#C69335] cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextReview}
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] hover:border-[#C69335] cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#FBF8F2] border border-[#EFE7DA] p-6"
            >
              <div className="mb-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="#E09F3E" color="#E09F3E" />
                ))}
              </div>
              <p className="m-0 font-[family-name:var(--font-serif)] text-xl sm:text-2xl italic leading-relaxed text-[#1E1915]">
                &ldquo;{activeReview.quote}&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-bold text-[#1E1915]">
                  {activeReview.name}{' '}
                  <span className="font-normal text-[#5C5146]">· {activeReview.city}</span>
                </span>
                <span className="rounded-full bg-[#0E3B2E]/8 px-3 py-0.5 text-xs font-semibold text-[#0E3B2E]">
                  {activeReview.product}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex justify-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setReviewIdx(i)}
                aria-label={`View review ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === reviewIdx ? 'w-6 bg-[#0E3B2E]' : 'w-2 bg-[#D8CCB9]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Subtle Supply City Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-white px-5 py-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#0E3B2E] uppercase">
            <MapPin size={15} className="text-[#C69335]" /> Pan-India Supply Network:
          </span>
          <div className="flex flex-wrap gap-2">
            {SUPPLY_CITIES.map((city) => (
              <span
                key={city}
                className="rounded-full border border-[#E6DDD0] bg-[#FBF8F2] px-3 py-1 text-xs font-semibold text-[#4A4037]"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
