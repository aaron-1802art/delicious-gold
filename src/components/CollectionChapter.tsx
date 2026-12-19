import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

interface CollectionChapterProps {
  products: Product[];
  searchQuery: string;
  onClearSearch: () => void;
  isProductInStock: (product: Product) => boolean;
  onToggleComboStock: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
}

export function CollectionChapter({
  products,
  searchQuery,
  onClearSearch,
  isProductInStock,
  onToggleComboStock,
  onQuickView,
  onAddToCart,
  onNotifyMe,
}: CollectionChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.collection-card-anim',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="bg-[#0D110C] py-20 md:py-28 text-[#F4F1E8]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#A3B18A]/20 pb-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] text-[#D9A84E] uppercase">
              CHAPTER 03 · THE COLLECTION SHOWCASE
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
              Signature{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-medium lowercase text-[#D9A84E]">
                Editions
              </span>
            </h2>
          </div>

          {searchQuery ? (
            <button
              onClick={onClearSearch}
              className="border border-[#D9A84E]/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#D9A84E] hover:bg-[#D9A84E] hover:text-[#0D110C] transition-colors cursor-pointer"
            >
              Clear Search: &ldquo;{searchQuery}&rdquo;
            </button>
          ) : (
            <div className="font-mono text-xs tracking-[0.16em] text-[#A3B18A] uppercase">
              3 Curated Releases · Zero Added Sugar
            </div>
          )}
        </div>

        {products.length === 0 ? (
          <div className="border border-[#A3B18A]/20 bg-[#171E15] p-12 text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl italic text-[#F4F1E8]">
              No editions matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              onClick={onClearSearch}
              className="mt-4 bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] cursor-pointer"
            >
              Restore All 3 Editions
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {products.map((product) => (
              <div key={product.id} className="collection-card-anim flex">
                <ProductCard
                  product={product}
                  isInStock={isProductInStock(product)}
                  onToggleStock={product.toggleableStock ? onToggleComboStock : undefined}
                  onQuickView={onQuickView}
                  onAddToCart={onAddToCart}
                  onNotifyMe={onNotifyMe}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
