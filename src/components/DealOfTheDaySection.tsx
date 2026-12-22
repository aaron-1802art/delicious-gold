import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/store';

interface DealOfTheDaySectionProps {
  comboProduct: Product;
  isInStock: boolean;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
}

export function DealOfTheDaySection({
  comboProduct,
  isInStock,
  onAddToCart,
  onNotifyMe,
}: DealOfTheDaySectionProps) {
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 38 * 60 + 45);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 24 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="relative overflow-hidden bg-[#FFF0CA] py-14 md:py-16">
      {/* Exotic Crate Decorative Circle Accent */}
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[#FFC837]/35 blur-2xl" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#82C341]/25 blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#F2DC9F] bg-white/90 p-6 sm:p-10 shadow-sm lg:grid-cols-12">
          {/* Left Featured Combo Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#FFF0CA] bg-[#F7F1E5]">
              <img
                src={comboProduct.image}
                alt={comboProduct.name}
                className="aspect-[4/3.2] w-full object-cover"
              />
              <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FE8F00] px-3.5 py-1 text-xs font-extrabold text-white shadow-xs">
                Save ₹100 Today
              </span>
            </div>
          </motion.div>

          {/* Right Deal Copy & Live Countdown Timer (Exotic Crate Section 13) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-[family-name:var(--font-hand)] text-3xl font-bold text-[#6AAF50]">
              <Clock size={18} /> Deal of the day
            </div>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
              {comboProduct.name} — Twin Pack Value
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#414141]">
              Two 500g heritage jars of soft Al-Madinah Ajwa dates bundled for families and festive
              sharing at a special combo rate.
            </p>

            {/* Countdown Blocks */}
            <div className="mt-5 flex flex-wrap items-center gap-3 tabular-price">
              {[
                { label: 'Hours', val: pad(hours) },
                { label: 'Mins', val: pad(mins) },
                { label: 'Secs', val: pad(secs) },
              ].map((box) => (
                <div
                  key={box.label}
                  className="flex min-w-[74px] flex-col items-center rounded-2xl border border-[#EFE8DC] bg-[#FFF0CA] px-4 py-2.5"
                >
                  <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#1F2021]">
                    {box.val}
                  </span>
                  <span className="text-[10.5px] font-bold tracking-wider text-[#733620] uppercase">
                    {box.label}
                  </span>
                </div>
              ))}

              <div className="ml-2 flex items-baseline gap-2.5 tabular-price">
                <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#3F730A]">
                  ₹{comboProduct.price.toLocaleString('en-IN')}
                </span>
                {comboProduct.compareAtPrice && (
                  <span className="text-base font-semibold text-[#7A7A7A] line-through">
                    ₹{comboProduct.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {isInStock ? (
                <button
                  onClick={() => onAddToCart(comboProduct)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#3F730A] transition-colors cursor-pointer"
                >
                  <ShoppingBag size={16} /> Claim 1kg Combo Deal
                </button>
              ) : (
                <button
                  onClick={() => onNotifyMe(comboProduct)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FE8F00] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#EB7202] transition-colors cursor-pointer"
                >
                  <Bell size={16} /> Notify When Restocked
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
