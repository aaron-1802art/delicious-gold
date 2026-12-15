import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onUpdateQty: (productId: string, variantLabel: string, delta: number) => void;
  onRemoveItem: (productId: string, variantLabel: string) => void;
  onCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 1499;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  products,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.unitMrp * item.quantity, 0);
  const savings = Math.max(0, mrpTotal - subtotal);

  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoDiscount =
    normalizedPromo === 'GOLD10'
      ? Math.round(subtotal * 0.1)
      : normalizedPromo === 'WELCOME150' && subtotal >= 999
        ? 150
        : 0;

  const afterDiscount = Math.max(0, subtotal - promoDiscount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const total = afterDiscount + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const progressPct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      onApplyPromo('');
      setPromoMessage('');
      return;
    }
    if (code === 'GOLD10' || code === 'WELCOME150') {
      onApplyPromo(code);
      setPromoMessage(
        code === 'GOLD10'
          ? 'GOLD10 applied: 10% royal discount!'
          : 'WELCOME150 applied: ₹150 off orders above ₹999!'
      );
    } else {
      setPromoMessage('Try code GOLD10 or WELCOME150');
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(20, 13, 9, 0.56)',
        backdropFilter: 'blur(4px)',
        zIndex: 70,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 430,
          height: '100%',
          backgroundColor: '#faf7f2',
          borderLeft: '1px solid var(--border-warm)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-18px 0 48px rgba(20, 12, 8, 0.25)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid var(--border-warm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#ffffff',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#9f701f" />
            <h2 className="font-serif" style={{ margin: 0, fontSize: 25, fontWeight: 700 }}>
              Your Royal Bag
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--border-warm)',
              backgroundColor: '#faf7f2',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: '#f4ecdc',
            borderBottom: '1px solid var(--border-warm)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12.5,
              fontWeight: 600,
              color: '#1f1510',
              marginBottom: 7,
            }}
          >
            <Truck size={15} color="#27533b" />
            {remainingForFree === 0 && afterDiscount > 0 ? (
              <span style={{ color: '#27533b' }}>
                Unlocked! Free express Pan-India delivery on this order.
              </span>
            ) : (
              <span>
                Add <strong>₹{remainingForFree.toLocaleString('en-IN')}</strong> more for Free
                Pan-India Shipping
              </span>
            )}
          </div>
          <div
            style={{
              height: 6,
              backgroundColor: '#e2d5be',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #b8862d, #27533b)',
                transition: 'width 250ms ease',
              }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64554a' }}>
              <ShoppingBag size={42} color="#c5b49b" style={{ marginBottom: 12 }} />
              <div className="font-serif" style={{ fontSize: 24, color: '#1f1510', marginBottom: 6 }}>
                Your bag is currently empty
              </div>
              <p style={{ fontSize: 13.5, margin: '0 0 20px' }}>
                Explore Al-Madinah Ajwa dates, saffron vials, or festive hampers.
              </p>
              <button className="btn-gold" onClick={onClose}>
                Browse Harvests
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={`${item.productId}-${item.variantLabel}`}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-warm)',
                      borderRadius: 14,
                      padding: 12,
                      display: 'flex',
                      gap: 12,
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: 74,
                        height: 74,
                        borderRadius: 10,
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 6,
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 14, color: '#1f1510' }}>
                          {product.name}
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.productId, item.variantLabel)}
                          title="Remove item"
                          style={{
                            border: 'none',
                            background: 'none',
                            color: '#8a7a6e',
                            cursor: 'pointer',
                            padding: 2,
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div style={{ fontSize: 12, color: '#736255', marginTop: 2 }}>
                        {item.variantLabel}
                      </div>

                      <div
                        style={{
                          marginTop: 10,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: '1px solid var(--border-warm)',
                            borderRadius: 999,
                            padding: '2px 6px',
                            gap: 8,
                          }}
                        >
                          <button
                            onClick={() =>
                              onUpdateQty(item.productId, item.variantLabel, -1)
                            }
                            style={{
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              display: 'flex',
                            }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            onClick={() =>
                              onUpdateQty(item.productId, item.variantLabel, 1)
                            }
                            style={{
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              display: 'flex',
                            }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div style={{ fontWeight: 800, fontSize: 15, color: '#1f1510' }}>
                          ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div
            style={{
              padding: '16px 20px calc(20px + env(safe-area-inset-bottom))',
              backgroundColor: '#ffffff',
              borderTop: '1px solid var(--border-warm)',
            }}
          >
            <form
              onSubmit={handlePromoSubmit}
              style={{ display: 'flex', gap: 8, marginBottom: promoMessage ? 6 : 12 }}
            >
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag
                  size={14}
                  style={{
                    position: 'absolute',
                    left: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#8a7a6e',
                  }}
                />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (GOLD10)"
                  style={{
                    width: '100%',
                    padding: '8px 10px 8px 30px',
                    borderRadius: 999,
                    border: '1px solid var(--border-warm)',
                    fontSize: 12.5,
                    outline: 'none',
                  }}
                />
              </div>
              <button
                type="submit"
                className="btn-outline"
                style={{ padding: '8px 14px', fontSize: 12.5 }}
              >
                Apply
              </button>
            </form>
            {promoMessage && (
              <div style={{ fontSize: 11.5, color: '#27533b', fontWeight: 600, marginBottom: 10 }}>
                {promoMessage}
              </div>
            )}

            <div style={{ display: 'grid', gap: 6, fontSize: 13, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#5a4c42' }}>
                <span>Subtotal (Saved ₹{savings.toLocaleString('en-IN')} off MRP)</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {promoDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#27533b', fontWeight: 600 }}>
                  <span>Promo ({normalizedPromo})</span>
                  <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#5a4c42' }}>
                <span>Pan-India Delivery</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 17,
                  fontWeight: 800,
                  color: '#1f1510',
                  paddingTop: 8,
                  borderTop: '1px solid #f0e8da',
                }}
              >
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              className="btn-gold"
              onClick={onCheckout}
              style={{ width: '100%', padding: '13px 20px', fontSize: 15 }}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
