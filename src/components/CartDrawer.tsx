import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';
import { MagneticButton } from './MagneticButton';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 1499;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  products,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-[#0D110C]/80 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#A3B18A]/25 bg-[#0D110C] text-[#F4F1E8] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#A3B18A]/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-[#D9A84E]" />
            <h2 className="m-0 font-[family-name:var(--font-display)] text-xl font-bold uppercase tracking-wide">
              Your Harvest Bag
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Cart"
            className="flex h-8 w-8 items-center justify-center border border-[#A3B18A]/30 bg-[#171E15] text-[#F4F1E8] hover:border-[#D9A84E] cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-[#A3B18A]/15 bg-[#171E15] px-5 py-3.5">
          <div className="mb-2 flex items-center gap-2 font-mono text-[11.5px] text-[#F4F1E8]">
            <Truck size={14} className="shrink-0 text-[#D9A84E]" />
            {remainingForFree === 0 && subtotal > 0 ? (
              <span className="text-[#A3B18A]">
                Unlocked · Free Pan-India cold-chain shipping
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="text-[#D9A84E]">
                  ₹{remainingForFree.toLocaleString('en-IN')}
                </strong>{' '}
                for Free Pan-India Shipping
              </span>
            )}
          </div>
          <div className="h-1.5 w-full bg-[#0D110C]">
            <div
              className="h-full bg-gradient-to-r from-[#5F733E] to-[#D9A84E] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag size={36} className="mx-auto mb-3 text-[#A3B18A]/60" />
              <div className="font-[family-name:var(--font-serif)] text-2xl italic text-[#F4F1E8]">
                Your bag is empty
              </div>
              <p className="mt-1 mb-6 text-sm text-[#A3B18A]">
                Select Ajwa or Safawi dates from the Signature Editions.
              </p>
              <button
                onClick={onClose}
                className="bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] cursor-pointer"
              >
                Explore Dates
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.productId}
                    className="flex gap-3.5 border border-[#A3B18A]/20 bg-[#171E15] p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-18 w-18 shrink-0 border border-[#A3B18A]/15 object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-[#F4F1E8]">{product.name}</div>
                          <div className="font-mono text-[11px] text-[#A3B18A]">
                            {product.weight} · ₹{product.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.productId)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#A3B18A] hover:text-[#D9A84E] cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center gap-3 border border-[#A3B18A]/30 bg-[#0D110C] px-2.5 py-1 font-mono">
                          <button
                            onClick={() => onUpdateQty(item.productId, -1)}
                            className="text-[#F4F1E8] hover:text-[#D9A84E] cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.productId, 1)}
                            className="text-[#F4F1E8] hover:text-[#D9A84E] cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="font-mono text-sm font-bold tabular-nums text-[#D9A84E]">
                          ₹{(product.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#A3B18A]/20 bg-[#171E15] px-5 pt-4 pb-[calc(18px+env(safe-area-inset-bottom))]">
            <div className="mb-4 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#A3B18A]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#F4F1E8]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#A3B18A]">
                <span>Shipping</span>
                <span className="tabular-nums text-[#D9A84E]">
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#A3B18A]/15 pt-2 text-base font-bold text-[#F4F1E8]">
                <span>Total</span>
                <span className="tabular-nums text-[#D9A84E]">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <MagneticButton
              onClick={onCheckout}
              className="flex w-full items-center justify-center gap-2 bg-[#D9A84E] py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#0D110C] hover:bg-[#e8bb66] cursor-pointer"
            >
              Proceed to Checkout <ArrowRight size={15} />
            </MagneticButton>
          </div>
        )}
      </aside>
    </div>
  );
}
