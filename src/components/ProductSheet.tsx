import { useState } from 'react';
import { Bell, Check, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductSheetProps {
  product: Product | null;
  isInStock: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onNotifyMe: (product: Product) => void;
}

export function ProductSheet({
  product,
  isInStock,
  onClose,
  onAddToCart,
  onNotifyMe,
}: ProductSheetProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const tagColors =
    product.tagTone === 'emerald'
      ? 'bg-[#0E3B2E] text-[#FBF8F2]'
      : product.tagTone === 'terracotta'
        ? 'bg-[#A83232] text-[#FBF8F2]'
        : 'bg-[#C69335] text-[#1E1915]';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1915]/55 backdrop-blur-xs"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-6 py-4">
          <span className="text-xs font-bold tracking-[0.14em] text-[#0E3B2E] uppercase">
            {product.origin} · {product.weight}
          </span>
          <button
            onClick={onClose}
            aria-label="Close Quick View"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] hover:border-[#C69335] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 pb-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase ${tagColors}`}
            >
              {product.tag}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 px-6 pb-8 pt-2">
          <div>
            <h2 className="m-0 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1E1915]">
              {product.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5146]">{product.description}</p>
          </div>

          <ul className="m-0 list-none space-y-2 p-0">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-[#1E1915]">
                <Check size={15} className="shrink-0 text-[#0E3B2E]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E6DDD0] bg-white p-3.5">
            <div>
              <div className="text-[10px] font-bold text-[#7A6F64] uppercase">Energy / 100g</div>
              <div className="mt-0.5 text-sm font-bold text-[#1E1915]">
                {product.nutritionPer100g.energy}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-[#7A6F64] uppercase">Dietary Fiber</div>
              <div className="mt-0.5 text-sm font-bold text-[#1E1915]">
                {product.nutritionPer100g.fiber}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-[#7A6F64] uppercase">Potassium</div>
              <div className="mt-0.5 text-sm font-bold text-[#1E1915]">
                {product.nutritionPer100g.potassium}
              </div>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DDD0] pt-4">
            <div className="tabular-price">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-[#1E1915]">
                  ₹{(product.price * quantity).toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#8C7F72] line-through">
                    ₹{(product.compareAtPrice * quantity).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div className="text-xs font-medium text-[#5C5146]">{product.weight} Sealed Pack</div>
            </div>

            {isInStock ? (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#E6DDD0] bg-white px-3 py-1.5">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-[#1E1915] hover:text-[#0E3B2E] cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-4 text-center text-sm font-bold tabular-price">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="text-[#1E1915] hover:text-[#0E3B2E] cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E3B2E] px-6 py-3 text-sm font-bold text-[#FBF8F2] hover:bg-[#14503e] transition-colors cursor-pointer"
                >
                  <ShoppingBag size={15} className="text-[#E09F3E]" /> Add to Cart
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onNotifyMe(product);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#A83232] bg-[#A83232] px-6 py-3 text-sm font-bold text-white cursor-pointer"
              >
                <Bell size={15} /> Notify Me
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#0E3B2E]">
            <ShieldCheck size={15} /> 7-Day Freshness Replacement Guarantee · COD Available
          </div>
        </div>
      </aside>
    </div>
  );
}
