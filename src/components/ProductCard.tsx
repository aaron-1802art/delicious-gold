import { useState } from 'react';
import { Bell, Check, Eye, RefreshCw, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/store';
import { MagneticButton } from './MagneticButton';

interface ProductCardProps {
  product: Product;
  isInStock: boolean;
  onToggleStock?: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
}

export function ProductCard({
  product,
  isInStock,
  onToggleStock,
  onQuickView,
  onAddToCart,
  onNotifyMe,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAction = () => {
    if (!isInStock) {
      onNotifyMe(product);
      return;
    }
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="monograph-card flex flex-col border border-[#A3B18A]/22 bg-[#171E15] transition-colors duration-300 hover:border-[#D9A84E]/60">
      {/* Dark Frame with Warm Radial Spotlight */}
      <div
        onClick={() => onQuickView(product)}
        className="card-spotlight relative aspect-[4/3.4] cursor-pointer overflow-hidden p-4"
      >
        <div className="relative h-full w-full overflow-hidden border border-[#A3B18A]/20 bg-[#0D110C]">
          <img
            src={product.image}
            alt={product.name}
            className={`card-photo h-full w-full object-cover ${
              !isInStock ? 'brightness-75 saturate-75' : ''
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D110C]/80 via-transparent to-transparent" />
        </div>

        {/* Top Tag & Weight Micro-Labels */}
        <div className="pointer-events-none absolute top-6 left-6 right-6 flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
              product.tag.includes('Save')
                ? 'bg-[#D9A84E] text-[#0D110C]'
                : 'border border-[#D9A84E]/60 bg-[#0D110C]/90 text-[#D9A84E]'
            }`}
          >
            {product.tag}
          </span>
          <span className="border border-[#A3B18A]/35 bg-[#0D110C]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F4F1E8]">
            {product.weight}
          </span>
        </div>

        {/* Bottom Quick View Strip */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-6 right-6 flex items-center gap-1.5 border border-[#F4F1E8]/25 bg-[#0D110C]/85 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#F4F1E8] hover:border-[#D9A84E] hover:text-[#D9A84E] transition-colors cursor-pointer"
        >
          <Eye size={12} className="text-[#D9A84E]" /> Quick View
        </button>

        {!isInStock && (
          <div className="pointer-events-none absolute bottom-6 left-6 bg-[#0D110C]/90 border border-[#F4F1E8]/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F1E8]">
            Sold Out
          </div>
        )}
      </div>

      {/* Monograph Details */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] text-[#A3B18A] uppercase">
          <span>Origin · {product.origin}</span>
          <span className="text-[#A3B18A]/70">{product.weight}</span>
        </div>

        <div>
          <h3
            onClick={() => onQuickView(product)}
            className="m-0 cursor-pointer font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#F4F1E8] hover:text-[#D9A84E] transition-colors"
          >
            {product.name}{' '}
            <span className="font-[family-name:var(--font-serif)] font-medium italic text-[#D9A84E]">
              ({product.weight})
            </span>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#A3B18A]">{product.subtitle}</p>
        </div>

        {/* Toggleable Stock State for Combo Pack */}
        {product.toggleableStock && onToggleStock && (
          <button
            type="button"
            onClick={onToggleStock}
            className="inline-flex w-fit items-center gap-1.5 border border-dashed border-[#A3B18A]/40 bg-[#0D110C]/60 px-2.5 py-1 font-mono text-[10.5px] tracking-[0.08em] text-[#A3B18A] hover:border-[#D9A84E] hover:text-[#D9A84E] cursor-pointer"
          >
            <RefreshCw size={11} />
            Status: {isInStock ? 'In Stock' : 'Sold Out'} (toggle)
          </button>
        )}

        {/* Tabular Price & Magnetic CTA */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#A3B18A]/15 pt-4">
          <div>
            <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
              <span className="text-2xl font-bold text-[#F4F1E8]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#A3B18A]/70 line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-[#A3B18A] uppercase mt-0.5">
              {isInStock ? 'Ready to Dispatch' : 'Next Harvest Soon'}
            </div>
          </div>

          {isInStock ? (
            <MagneticButton
              onClick={handleAction}
              className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                justAdded
                  ? 'bg-[#5F733E] text-[#F4F1E8]'
                  : 'bg-[#D9A84E] text-[#0D110C] hover:bg-[#e8bb66]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check size={14} /> Added
                </>
              ) : (
                <>
                  <ShoppingBag size={14} /> Add to Cart
                </>
              )}
            </MagneticButton>
          ) : (
            <MagneticButton
              onClick={handleAction}
              className="inline-flex items-center gap-2 border border-[#D9A84E] bg-transparent px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#D9A84E] hover:bg-[#D9A84E] hover:text-[#0D110C] transition-colors cursor-pointer"
            >
              <Bell size={14} /> Notify Me
            </MagneticButton>
          )}
        </div>
      </div>
    </article>
  );
}
