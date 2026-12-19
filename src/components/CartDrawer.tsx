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
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 7, 5, 0.65)',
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
          maxWidth: 420,
          height: '100%',
          backgroundColor: '#16110d',
          color: '#f7f3eb',
          borderLeft: '1px solid rgba(200, 162, 90, 0.28)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-18px 0 48px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid rgba(200, 162, 90, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#120e0b',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={19} color="#c8a25a" />
            <h2 className="font-serif" style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>
              Your Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Cart"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid rgba(200, 162, 90, 0.3)',
              backgroundColor: '#1a1410',
              color: '#f7f3eb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: '#1f1712',
            borderBottom: '1px solid rgba(200, 162, 90, 0.16)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12.5,
              fontWeight: 600,
              color: '#e5dac8',
              marginBottom: 8,
            }}
          >
            <Truck size={15} color="#c8a25a" />
            {remainingForFree === 0 && subtotal > 0 ? (
              <span style={{ color: '#dfc07f' }}>
                Unlocked! Free express Pan-India shipping on this order.
              </span>
            ) : (
              <span>
                Add <strong style={{ color: '#c8a25a' }}>₹{remainingForFree.toLocaleString('en-IN')}</strong>{' '}
                more for Free Pan-India Shipping
              </span>
            )}
          </div>
          <div
            style={{
              height: 6,
              backgroundColor: '#2d221a',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #c8a25a, #dfc07f)',
                transition: 'width 260ms ease',
              }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 18px', color: '#b6a898' }}>
              <ShoppingBag size={40} color="#7c6852" style={{ marginBottom: 12 }} />
              <div className="font-serif" style={{ fontSize: 25, color: '#f7f3eb', marginBottom: 6 }}>
                Your cart is empty
              </div>
              <p style={{ fontSize: 13.5, margin: '0 0 20px' }}>
                Add Medina Ajwa or Safawi dates to begin your order.
              </p>
              <button className="btn-gold" onClick={onClose}>
                Explore Signature Dates
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.productId}
                    style={{
                      backgroundColor: '#1f1712',
                      border: '1px solid rgba(200, 162, 90, 0.2)',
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
                        width: 72,
                        height: 72,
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
                        <div style={{ fontWeight: 700, fontSize: 14.5, color: '#f7f3eb' }}>
                          {product.name}
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.productId)}
                          aria-label={`Remove ${product.name}`}
                          style={{
                            border: 'none',
                            background: 'none',
                            color: '#9c8e7f',
                            cursor: 'pointer',
                            padding: 2,
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div style={{ fontSize: 12, color: '#c8a25a', marginTop: 2 }}>
                        {product.weight} · ₹{product.price.toLocaleString('en-IN')} each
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
                            border: '1px solid rgba(200, 162, 90, 0.3)',
                            borderRadius: 999,
                            backgroundColor: '#120e0b',
                            padding: '2px 7px',
                            gap: 10,
                          }}
                        >
                          <button
                            onClick={() => onUpdateQty(item.productId, -1)}
                            aria-label="Decrease quantity"
                            style={{
                              border: 'none',
                              background: 'none',
                              color: '#f7f3eb',
                              cursor: 'pointer',
                              display: 'flex',
                            }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.productId, 1)}
                            aria-label="Increase quantity"
                            style={{
                              border: 'none',
                              background: 'none',
                              color: '#f7f3eb',
                              cursor: 'pointer',
                              display: 'flex',
                            }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div style={{ fontWeight: 800, fontSize: 15.5, color: '#f7f3eb' }}>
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

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div
            style={{
              padding: '16px 20px calc(20px + env(safe-area-inset-bottom))',
              backgroundColor: '#120e0b',
              borderTop: '1px solid rgba(200, 162, 90, 0.22)',
            }}
          >
            <div style={{ display: 'grid', gap: 6, fontSize: 13.5, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c4b7a7' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c4b7a7' }}>
                <span>Pan-India Delivery</span>
                <span style={{ color: shipping === 0 ? '#dfc07f' : '#c4b7a7' }}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#f7f3eb',
                  paddingTop: 8,
                  borderTop: '1px solid rgba(200, 162, 90, 0.16)',
                }}
              >
                <span>Total</span>
                <span style={{ color: '#c8a25a' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              className="btn-gold"
              onClick={onCheckout}
              style={{ width: '100%', padding: '13px 20px', fontSize: 14.5 }}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
