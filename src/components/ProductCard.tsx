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
    product.tagTone === 'green'
      ? 'bg-[#6AAF50] text-white'
      : product.tagTone === 'orange'
        ? 'bg-[#FE8F00] text-white'
        : 'bg-[#FFC837] text-[#1F2021]';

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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EFE8DC] bg-white shadow-xs transition-all hover:border-[#6AAF50]/50 hover:shadow-[0_16px_38px_rgba(31,32,33,0.08)]"
    >
      {/* Square / Clean Studio Frame */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3.3] cursor-pointer overflow-hidden bg-[#F8F9FA]"
      >
        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-106 ${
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
          <span className="rounded-full border border-[#EFE8DC] bg-white/95 px-2.5 py-1 text-xs font-bold text-[#1F2021] shadow-xs tabular-price">
            {product.weight}
          </span>
        </div>

        {/* Hover Quick View Strip (Exotic Crate Akola Style) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1F2021] shadow-sm hover:bg-[#6AAF50] hover:text-white transition-colors cursor-pointer"
        >
          <Eye size={13} /> Quick View
        </button>

        {!isInStock && (
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 rounded-full bg-[#CF2E2E] px-3 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase shadow-xs">
            Sold Out
          </div>
        )}
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wide text-[#3F730A] uppercase">
            {product.origin}
          </span>
          {product.toggleableStock && onToggleStock && (
            <button
              type="button"
              onClick={onToggleStock}
              className="inline-flex items-center gap-1 rounded-full border border-[#E6E0D4] bg-[#F8F9FA] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#414141] hover:border-[#6AAF50] cursor-pointer"
            >
              <RefreshCw size={10} /> {isInStock ? 'In Stock' : 'Sold Out'}
            </button>
          )}
        </div>

        <div>
          <h3
            onClick={() => onQuickView(product)}
            className="m-0 cursor-pointer font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#1F2021] hover:text-[#6AAF50] transition-colors"
          >
            {product.name}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#7A7A7A]">{product.subtitle}</p>
        </div>

        {/* Pricing */}
        <div className="mt-auto flex items-baseline justify-between border-t border-[#F0EAE0] pt-3.5">
          <div className="flex items-baseline gap-2.5 tabular-price">
            <span className="text-xl sm:text-2xl font-extrabold text-[#1F2021]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm font-medium text-[#7A7A7A] line-through">
                ₹{product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span
            className={`text-xs font-semibold ${isInStock ? 'text-[#6AAF50]' : 'text-[#CF2E2E]'}`}
          >
            {isInStock ? 'Ready to Ship' : 'Out of Stock'}
          </span>
        </div>

        {/* CTA Button */}
        {isInStock ? (
          <button
            type="button"
            onClick={handleAction}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-all cursor-pointer ${
              justAdded
                ? 'bg-[#FFC837] text-[#1F2021]'
                : 'bg-[#6AAF50] text-white hover:bg-[#3F730A]'
            }`}
          >
            {justAdded ? (
              <>
                <Check size={16} /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={15} /> Add to Cart
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleAction}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FE8F00] bg-white py-2.5 text-sm font-bold text-[#FE8F00] hover:bg-[#FE8F00] hover:text-white transition-colors cursor-pointer"
          >
            <Bell size={15} /> Notify Me on Restock
          </button>
        )}
      </div>
    </motion.article>
  );
}
