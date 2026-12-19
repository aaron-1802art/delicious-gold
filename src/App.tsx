import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ComparisonAndB2B } from './components/ComparisonAndB2B';
import { Hero } from './components/Hero';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { PolicyModal } from './components/PolicyModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SIGNATURE_PRODUCTS } from './data/products';
import type {
  CartItem,
  InquiryMode,
  OrderRecord,
  PolicyKey,
  Product,
} from './types/store';

const CART_KEY = 'delicious_gold_cart_v3';

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed)
      ? parsed.filter((i) => SIGNATURE_PRODUCTS.some((p) => p.id === i.productId))
      : [];
  } catch {
    return [];
  }
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [comboInStock, setComboInStock] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode | null>(null);
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [recentOrder, setRecentOrder] = useState<OrderRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage failures
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const isProductInStock = (product: Product) =>
    product.toggleableStock ? comboInStock : product.defaultInStock;

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.productId === product.id);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId: product.id, quantity: qty }];
    });
    showToast(`Added ${product.name} to your cart`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SIGNATURE_PRODUCTS;
    return SIGNATURE_PRODUCTS.filter((p) =>
      `${p.name} ${p.subtitle} ${p.pillText} ${p.weight}`.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const prod = SIGNATURE_PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= 1499 ? 0 : 79;
  const finalTotal = subtotal + shipping;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInquiry={(mode) => setInquiryMode(mode)}
      />

      <main style={{ flex: 1 }}>
        <Hero
          onShopCollection={() =>
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
          }
          onOpenBulk={() => setInquiryMode('wholesale')}
        />

        {recentOrder && (
          <div className="container" style={{ marginTop: 22 }}>
            <div
              style={{
                backgroundColor: 'rgba(31, 122, 92, 0.3)',
                border: '1px solid rgba(110, 231, 183, 0.45)',
                borderRadius: 14,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                fontSize: 13.5,
                color: '#FFF7EA',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#6EE7B7" /> Order{' '}
                <strong>{recentOrder.orderId}</strong> confirmed for ₹
                {recentOrder.total.toLocaleString('en-IN')} ({recentOrder.paymentMethod})
              </span>
              <button
                onClick={() => setRecentOrder(null)}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#EAB94D',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Signature 3-Card Showcase */}
        <section
          id="collection"
          style={{
            background: 'linear-gradient(180deg, #240B13 0%, #3B1420 100%)',
            padding: '56px 0 64px',
          }}
        >
          <div className="container">
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
                marginBottom: 30,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.16em',
                    color: '#EAB94D',
                    marginBottom: 6,
                  }}
                >
                  SIGNATURE HARVEST SHOWCASE
                </div>
                <h2
                  className="font-serif"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(30px, 4vw, 42px)',
                    lineHeight: 1.08,
                    color: '#FFF7EA',
                  }}
                >
                  Finest Arabian Dates
                </h2>
              </div>

              {searchQuery && (
                <button
                  className="btn-outline-gold"
                  style={{ padding: '7px 14px', fontSize: 12.5 }}
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search: &ldquo;{searchQuery}&rdquo;
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div
                style={{
                  background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
                  border: '1px solid rgba(234, 185, 77, 0.3)',
                  borderRadius: 20,
                  padding: '44px 20px',
                  textAlign: 'center',
                }}
              >
                <div className="font-serif" style={{ fontSize: 26, marginBottom: 10 }}>
                  No dates matched &ldquo;{searchQuery}&rdquo;
                </div>
                <button className="btn-gold" onClick={() => setSearchQuery('')}>
                  Show Signature Dates
                </button>
              </div>
            ) : (
              <div className="signature-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isInStock={isProductInStock(product)}
                    onToggleStock={
                      product.toggleableStock
                        ? () => setComboInStock((prev) => !prev)
                        : undefined
                    }
                    onQuickView={setQuickViewProduct}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onNotifyMe={(p) => {
                      setNotifyProduct(p);
                      setInquiryMode('notify');
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <ComparisonAndB2B
          isProductInStock={isProductInStock}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onNotifyMe={(p) => {
            setNotifyProduct(p);
            setInquiryMode('notify');
          }}
          onOpenInquiry={(mode) => setInquiryMode(mode)}
          onOpenPolicy={setActivePolicy}
        />
      </main>

      {/* Modals & Cart Drawer */}
      <ProductModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        isInStock={quickViewProduct ? isProductInStock(quickViewProduct) : true}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onNotifyMe={(p) => {
          setNotifyProduct(p);
          setInquiryMode('notify');
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        products={SIGNATURE_PRODUCTS}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        totalAmount={finalTotal}
        onOrderConfirmed={(order) => {
          setRecentOrder(order);
          setCart([]);
        }}
      />

      <InquiryModal
        mode={inquiryMode}
        notifyProduct={notifyProduct}
        onClose={() => {
          setInquiryMode(null);
          setNotifyProduct(null);
        }}
      />

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 18,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'max-content',
            maxWidth: 'calc(100vw - 28px)',
            background: 'linear-gradient(135deg, #541D2D 0%, #240B13 100%)',
            color: '#FFF7EA',
            padding: '10px 18px',
            borderRadius: 999,
            border: '1px solid #EAB94D',
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.55)',
            fontSize: 13,
            fontWeight: 600,
            zIndex: 95,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <CheckCircle2 size={15} color="#EAB94D" style={{ flexShrink: 0 }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
