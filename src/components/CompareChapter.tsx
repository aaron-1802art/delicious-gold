import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SIGNATURE_PRODUCTS } from '../data/products';
import type { ComparisonDimension, Product } from '../types/store';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface CompareChapterProps {
  onAddToCart: (product: Product) => void;
}

const DIMENSIONS: Array<{ id: ComparisonDimension; label: string }> = [
  { id: 'sweetness', label: 'Sweetness' },
  { id: 'texture', label: 'Texture' },
  { id: 'profile', label: 'Profile' },
  { id: 'pairing', label: 'Best Paired With' },
];

export function CompareChapter({ onAddToCart }: CompareChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDim, setActiveDim] = useState<ComparisonDimension>('sweetness');

  const ajwa = SIGNATURE_PRODUCTS[0];
  const safawi = SIGNATURE_PRODUCTS[1];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { backgroundColor: '#0D110C' },
        {
          backgroundColor: '#5F733E',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const readDimension = (p: Product, dim: ComparisonDimension) => {
    if (dim === 'sweetness') return p.tasteNote;
    if (dim === 'texture') return p.textureNote;
    if (dim === 'profile') return p.profileNote;
    return p.pairedWith;
  };

  return (
    <section
      id="compare"
      ref={sectionRef}
      className="bg-[#5F733E] py-20 md:py-28 text-[#F4F1E8]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1E8]/20 pb-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] text-[#F4F1E8]/80 uppercase">
              CHAPTER 04 · AJWA VS. SAFAWI
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
              PALATE{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-medium lowercase text-[#0D110C] bg-[#D9A84E] px-2.5 py-0.5">
                comparison
              </span>
            </h2>
          </div>

          {/* Interactive Comparison Dial */}
          <div className="flex flex-wrap gap-2">
            {DIMENSIONS.map((d) => {
              const active = activeDim === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveDim(d.id)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D110C] text-[#D9A84E] border border-[#0D110C]'
                      : 'border border-[#F4F1E8]/30 bg-transparent text-[#F4F1E8] hover:border-[#F4F1E8]'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Comparison Story */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[ajwa, safawi].map((prod) => (
            <div
              key={prod.id}
              className="flex flex-col justify-between gap-6 border border-[#F4F1E8]/25 bg-[#0D110C]/85 p-6 md:p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#A3B18A] uppercase">
                  <span>{prod.coordinates}</span>
                  <span className="text-[#D9A84E] font-bold">{prod.tag}</span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold uppercase text-[#F4F1E8]">
                  {prod.name}{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-medium text-[#D9A84E]">
                    · {prod.weight}
                  </span>
                </h3>

                {/* Focused Selected Dial Callout */}
                <div className="mt-5 border-l-2 border-[#D9A84E] bg-[#171E15] p-4">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#D9A84E] uppercase">
                    {DIMENSIONS.find((d) => d.id === activeDim)?.label}
                  </div>
                  <p className="mt-1.5 font-[family-name:var(--font-serif)] text-xl md:text-2xl italic text-[#F4F1E8]">
                    {readDimension(prod, activeDim)}
                  </p>
                </div>

                {/* Sweetness & Chew Dial Meters */}
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-[#A3B18A] uppercase">
                      <span>Sweetness</span>
                      <span>{prod.sweetnessScore}/10</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-[#171E15]">
                      <div
                        className="h-full bg-[#D9A84E] transition-all duration-500"
                        style={{ width: `${prod.sweetnessScore * 10}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-[#A3B18A] uppercase">
                      <span>Chew Intensity</span>
                      <span>{prod.chewScore}/10</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-[#171E15]">
                      <div
                        className="h-full bg-[#5F733E] transition-all duration-500"
                        style={{ width: `${prod.chewScore * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#A3B18A]/20 pt-5">
                <div className="font-mono text-xl font-bold tabular-nums text-[#F4F1E8]">
                  ₹{prod.price.toLocaleString('en-IN')}
                </div>
                <MagneticButton
                  onClick={() => onAddToCart(prod)}
                  className="bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] transition-colors cursor-pointer"
                >
                  Select {prod.name.split(' ')[0]}
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
