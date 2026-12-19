import { useState } from 'react';
import { Bell, Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import type { Product } from '../types/store';
import { MagneticButton } from './MagneticButton';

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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-[#0D110C]/80 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#A3B18A]/25 bg-[#171E15] text-[#F4F1E8] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#A3B18A]/20 bg-[#0D110C] px-6 py-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#D9A84E] uppercase">
            {product.coordinates}
          </span>
          <button
            onClick={onClose}
            aria-label="Close Quick View Sheet"
            className="flex h-8 w-8 items-center justify-center border border-[#A3B18A]/30 bg-[#171E15] text-[#F4F1E8] hover:border-[#D9A84E] cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Hero Photo */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0D110C] p-4">
          <div className="relative h-full w-full overflow-hidden border border-[#A3B18A]/20">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute top-6 left-6 bg-[#D9A84E] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0D110C]">
            {product.tag}
          </span>
        </div>

        {/* Editorial Body */}
        <div className="flex flex-1 flex-col gap-5 px-6 pb-8 pt-2">
          <div>
            <div className="font-mono text-[11px] tracking-[0.16em] text-[#A3B18A] uppercase">
              Origin · {product.origin} · {product.weight}
            </div>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold uppercase text-[#F4F1E8]">
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B18A]">{product.description}</p>
          </div>

          <ul className="m-0 list-none space-y-2 p-0">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-[#F4F1E8]">
                <Check size={14} className="shrink-0 text-[#D9A84E]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Nutrition Table */}
          <div className="grid grid-cols-3 gap-2 border border-[#A3B18A]/20 bg-[#0D110C] p-3.5 font-mono">
            <div>
              <div className="text-[10px] text-[#A3B18A] uppercase">Energy / 100g</div>
              <div className="mt-1 text-sm font-bold text-[#F4F1E8]">
                {product.nutritionPer100g.energy}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#A3B18A] uppercase">Fiber</div>
              <div className="mt-1 text-sm font-bold text-[#F4F1E8]">
                {product.nutritionPer100g.fiber}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#A3B18A] uppercase">Potassium</div>
              <div className="mt-1 text-sm font-bold text-[#F4F1E8]">
                {product.nutritionPer100g.potassium}
              </div>
            </div>
          </div>

          {/* Quantity & Action */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#A3B18A]/20 pt-5">
            <div>
              <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                <span className="text-2xl font-bold text-[#D9A84E]">
                  ₹{(product.price * quantity).toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#A3B18A]/70 line-through">
                    ₹{(product.compareAtPrice * quantity).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div className="font-mono text-[10.5px] text-[#A3B18A] uppercase">
                {product.weight} Sealed Pack
              </div>
            </div>

            {isInStock ? (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-3 border border-[#A3B18A]/35 bg-[#0D110C] px-2.5 py-1.5 font-mono">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-[#F4F1E8] hover:text-[#D9A84E] cursor-pointer"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="min-w-4 text-center text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="text-[#F4F1E8] hover:text-[#D9A84E] cursor-pointer"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <MagneticButton
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] cursor-pointer"
                >
                  Add to Cart
                </MagneticButton>
              </div>
            ) : (
              <MagneticButton
                onClick={() => {
                  onClose();
                  onNotifyMe(product);
                }}
                className="inline-flex items-center gap-2 border border-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#D9A84E] hover:bg-[#D9A84E] hover:text-[#0D110C] cursor-pointer"
              >
                <Bell size={14} /> Notify Me
              </MagneticButton>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-[#A3B18A]">
            <ShieldCheck size={14} className="text-[#D9A84E]" /> 7-Day Freshness Guarantee · COD
            Available
          </div>
        </div>
      </aside>
    </div>
  );
}
