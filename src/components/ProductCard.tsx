import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, Eye, RefreshCw, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/store';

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

  const tagColors =
    product.tagTone === 'emerald'
      ? 'bg-[#0E3B2E] text-[#FBF8F2]'
      : product.tagTone === 'terracotta'
        ? 'bg-[#A83232] text-[#FBF8F2]'
        : 'bg-[#C69335] text-[#1E1915]';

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
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-[0_10px_30px_rgba(30,25,21,0.05)] transition-shadow hover:shadow-[0_18px_42px_rgba(30,25,21,0.1)]"
    >
      {/* Studio Photo Container */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3.25] cursor-pointer overflow-hidden bg-[#FBF8F2]"
      >
        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            !isInStock ? 'brightness-90 saturate-75' : ''
          }`}
        />

        {/* Top-Left Tag & Top-Right Weight Pill */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase shadow-xs ${tagColors}`}
          >
            {product.tag}
          </span>
          <span className="rounded-full border border-[#E6DDD0] bg-white/95 px-2.5 py-1 text-xs font-bold text-[#1E1915] shadow-xs tabular-price">
            {product.weight}
          </span>
        </div>

        {/* Quick View Pill */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1E1915] shadow-xs hover:border-[#C69335] hover:text-[#0E3B2E] transition-colors cursor-pointer"
        >
          <Eye size={13} className="text-[#C69335]" /> Quick View
        </button>

        {!isInStock && (
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 rounded-full bg-[#A83232] px-3 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase shadow-xs">
            Sold Out
          </div>
        )}
      </div>

      {/* Elevated White Card Details */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.1em] text-[#0E3B2E] uppercase">
            {product.origin}
          </span>
          {product.toggleableStock && onToggleStock && (
            <button
              type="button"
              onClick={onToggleStock}
              className="inline-flex items-center gap-1 rounded-full border border-[#D8CCB9] bg-[#FBF8F2] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5C5146] hover:border-[#C69335] cursor-pointer"
            >
              <RefreshCw size={10} /> {isInStock ? 'In Stock' : 'Sold Out'}
            </button>
          )}
        </div>

        <div>
          <h3
            onClick={() => onQuickView(product)}
            className="m-0 cursor-pointer font-[family-name:var(--font-serif)] text-2xl font-bold leading-snug text-[#1E1915] hover:text-[#0E3B2E] transition-colors"
          >
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-[#5C5146]">{product.subtitle}</p>
        </div>

        {/* Pricing */}
        <div className="mt-auto flex items-baseline justify-between border-t border-[#F2EAE0] pt-3.5">
          <div className="flex items-baseline gap-2.5 tabular-price">
            <span className="text-2xl font-extrabold text-[#1E1915]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm font-medium text-[#8C7F72] line-through">
                ₹{product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className="text-xs font-medium text-[#0E3B2E]">
            {isInStock ? 'In Stock' : 'Restocking Soon'}
          </span>
        </div>

        {/* Full-Width Emerald Add to Cart / Notify Me Button */}
        {isInStock ? (
          <button
            onClick={handleAction}
            className={`mt-1 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-[#FBF8F2] transition-all cursor-pointer ${
              justAdded
                ? 'bg-[#C69335] text-[#1E1915]'
                : 'bg-[#0E3B2E] hover:bg-[#14503e]'
            }`}
          >
            {justAdded ? (
              <>
                <Check size={16} /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={16} className="text-[#E09F3E]" /> Add to Cart
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleAction}
            className="mt-1 flex w-full items-center justify-center gap-2 rounded-full border border-[#A83232] bg-[#A83232]/8 py-3 text-sm font-bold text-[#A83232] hover:bg-[#A83232] hover:text-white transition-colors cursor-pointer"
          >
            <Bell size={15} /> Notify Me
          </button>
        )}
      </div>
    </motion.article>
  );
}
