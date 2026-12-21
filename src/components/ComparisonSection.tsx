import { motion } from 'framer-motion';
import { DATE_COMPARISON, SIGNATURE_PRODUCTS } from '../data/products';
import type { Product } from '../types/store';

interface ComparisonSectionProps {
  onAddToCart: (product: Product) => void;
}

export function ComparisonSection({ onAddToCart }: ComparisonSectionProps) {
  const ajwa = SIGNATURE_PRODUCTS[0];
  const safawi = SIGNATURE_PRODUCTS[1];

  return (
    <section id="comparison" className="border-y border-[#E6DDD0] bg-[#FBF8F2] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <div className="text-xs font-bold tracking-[0.16em] text-[#C69335] uppercase">
            TASTING &amp; ORIGIN GUIDE
          </div>
          <h2 className="mt-1.5 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-bold text-[#1E1915]">
            Ajwa <span className="italic text-[#0E3B2E]">vs.</span> Safawi
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#5C5146]">
            Compare sweetness, texture, color, and daily pairing to choose your ideal jar.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-[0_12px_32px_rgba(30,25,21,0.05)]"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0E3B2E] text-[#FBF8F2]">
                  <th className="px-5 py-4 text-xs font-bold tracking-[0.12em] text-[#E09F3E] uppercase">
                    Attribute
                  </th>
                  <th className="px-5 py-4 font-[family-name:var(--font-serif)] text-xl font-bold">
                    Ajwa Dates (500g)
                  </th>
                  <th className="px-5 py-4 font-[family-name:var(--font-serif)] text-xl font-bold">
                    Safawi Dates (500g)
                  </th>
                </tr>
              </thead>
              <tbody>
                {DATE_COMPARISON.map((row, idx) => (
                  <tr
                    key={row.attribute}
                    className={`border-b border-[#EFE7DA] ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#FBF8F2]'
                    }`}
                  >
                    <td className="px-5 py-4 text-sm font-bold text-[#1E1915]">{row.attribute}</td>
                    <td className="px-5 py-4 text-sm text-[#4A4037]">{row.ajwa}</td>
                    <td className="px-5 py-4 text-sm text-[#4A4037]">{row.safawi}</td>
                  </tr>
                ))}
                <tr className="bg-white">
                  <td className="px-5 py-4 text-sm font-bold text-[#1E1915]">Shop Now</td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => onAddToCart(ajwa)}
                      className="rounded-full bg-[#0E3B2E] px-4 py-2 text-xs font-bold text-[#FBF8F2] hover:bg-[#14503e] transition-colors cursor-pointer tabular-price"
                    >
                      Add Ajwa · ₹1,050
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => onAddToCart(safawi)}
                      className="rounded-full border border-[#C69335] bg-[#FBF8F2] px-4 py-2 text-xs font-bold text-[#1E1915] hover:bg-[#C69335]/15 transition-colors cursor-pointer tabular-price"
                    >
                      Add Safawi · ₹1,050
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
