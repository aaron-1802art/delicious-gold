import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';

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
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1915]/55 backdrop-blur-xs"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={19} className="text-[#0E3B2E]" />
            <h2 className="m-0 font-[family-name:var(--font-serif)] text-2xl font-bold">
              Your Shopping Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Cart"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] hover:border-[#C69335] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="border-b border-[#E6DDD0] bg-[#0E3B2E]/6 px-5 py-3.5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E1915]">
            <Truck size={15} className="shrink-0 text-[#0E3B2E]" />
            {remainingForFree === 0 && subtotal > 0 ? (
              <span className="text-[#0E3B2E]">
                Unlocked! Free express Pan-India shipping on this order.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="text-[#0E3B2E] tabular-price">
                  ₹{remainingForFree.toLocaleString('en-IN')}
                </strong>{' '}
                more for Free Pan-India Shipping
              </span>
            )}
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6DDD0]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0E3B2E] to-[#C69335] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag size={38} className="mx-auto mb-3 text-[#C69335]" />
              <div className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#1E1915]">
                Your cart is empty
              </div>
              <p className="mt-1 mb-6 text-sm text-[#5C5146]">
                Add Ajwa or Safawi dates from our signature collection.
              </p>
              <button
                onClick={onClose}
                className="rounded-full bg-[#0E3B2E] px-6 py-3 text-sm font-bold text-[#FBF8F2] cursor-pointer"
              >
                Shop Collection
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
                    className="flex gap-3.5 rounded-2xl border border-[#E6DDD0] bg-white p-3 shadow-2xs"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-18 w-18 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-[#1E1915]">{product.name}</div>
                          <div className="text-xs text-[#5C5146] tabular-price">
                            {product.weight} · ₹{product.price.toLocaleString('en-IN')} each
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.productId)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#8C7F72] hover:text-[#A83232] cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center gap-3 rounded-full border border-[#E6DDD0] bg-[#FBF8F2] px-2.5 py-1">
                          <button
                            onClick={() => onUpdateQty(item.productId, -1)}
                            className="text-[#1E1915] hover:text-[#0E3B2E] cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-bold tabular-price">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.productId, 1)}
                            className="text-[#1E1915] hover:text-[#0E3B2E] cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <div className="text-sm font-extrabold text-[#1E1915] tabular-price">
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

        {items.length > 0 && (
          <div className="border-t border-[#E6DDD0] bg-white px-5 pt-4 pb-[calc(18px+env(safe-area-inset-bottom))]">
            <div className="mb-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C5146]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1E1915] tabular-price">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#5C5146]">
                <span>Pan-India Shipping</span>
                <span className="font-semibold text-[#0E3B2E] tabular-price">
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F0E8DA] pt-2 text-base font-extrabold text-[#1E1915]">
                <span>Total</span>
                <span className="text-[#0E3B2E] tabular-price">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0E3B2E] py-3.5 text-sm font-bold text-[#FBF8F2] hover:bg-[#14503e] transition-colors cursor-pointer"
            >
              Proceed to Checkout <ArrowRight size={16} className="text-[#E09F3E]" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
