import { motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';

interface AboutCompanySectionProps {
  onOpenBulk: () => void;
}

export function AboutCompanySection({ onOpenBulk }: AboutCompanySectionProps) {
  return (
    <section id="about-company" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Product / Orchard Showcase Image */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#F0EAE0] bg-[#FFF0CA] p-3 shadow-sm">
              <img
                src="/images/ajwa-jar.jpg"
                alt="Delicious Gold Madinah Ajwa Jar"
                className="aspect-[4/3.6] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2021]">
                <span className="inline-flex items-center gap-1.5 text-[#3F730A]">
                  <Award size={15} /> Direct Madinah Sourcing
                </span>
                <span className="text-[#7A7A7A]">FSSAI Certified</span>
              </div>
            </div>
          </motion.div>

          {/* Right Exotic Crate Style "About Our Company" Copy */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
              About Our Company
            </div>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold leading-tight text-[#1F2021]">
              Your Trusted Source for Authentic Arabian Dates
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#414141]">
              Delicious Gold partners directly with Al-Madinah palm groves to bring unglazed,
              naturally ripened Ajwa and Safawi Khajoor to Indian households, corporate gifting
              programmes, and specialty food retailers.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'Zero artificial glucose syrup or preservatives',
                'Hygienically graded & moisture-locked jars',
                'Fast Pan-India D2C & wholesale dispatch',
                'Dedicated GST invoicing for B2B bulk buyers',
              ].map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-2.5 rounded-xl border border-[#F0EAE0] bg-[#F8F9FA] p-3 text-xs sm:text-sm font-medium text-[#1F2021]"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#6AAF50]" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBulk}
                className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-6 py-3 text-sm font-bold text-white hover:bg-[#3F730A] transition-colors cursor-pointer"
              >
                Enquire for Wholesale / Bulk <ArrowRight size={15} />
              </button>
              <a
                href="#signature-collection"
                className="text-sm font-bold text-[#1F2021] underline decoration-[#6AAF50] decoration-2 underline-offset-4 hover:text-[#6AAF50] transition-colors"
              >
                Browse Retail Jars
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
