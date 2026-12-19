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
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  InquiryMode,
  OrderRecord,
  PolicyKey,
  Product,
  ProductCategory,
} from './types/store';

const CART_KEY = 'delicious_gold_cart_v2';
const CATEGORIES: ProductCategory[] = [
  'All',
  'Arabian Dates',
  'Dry Fruits & Anjeer',
  'Combos & Hampers',
];

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed)
      ? parsed.filter((i) => PRODUCTS.some((p) => p.id === i.productId))
      : [];
  } catch {
    return [];
  }
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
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

  const handleAddById = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) handleAddToCart(product, 1);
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

  const signatureProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isSignature),
    []
  );

  const catalogProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.badge} ${p.origin} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= 1499 ? 0 : 79;
  const finalTotal = subtotal + shipping;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setActiveCategory}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInquiry={(mode) => setInquiryMode(mode)}
      />

      <main style={{ flex: 1 }}>
        <Hero
          onShopCollection={() =>
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
          }
          onSelectCategory={setActiveCategory}
          onOpenBulk={() => setInquiryMode('wholesale')}
        />

        {recentOrder && (
          <div className="container" style={{ marginTop: 22 }}>
            <div
              style={{
                backgroundColor: 'rgba(47, 94, 66, 0.25)',
                border: '1px solid rgba(74, 222, 128, 0.45)',
                borderRadius: 14,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                fontSize: 13.5,
                color: '#dcfce7',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#4ade80" /> Order{' '}
                <strong>{recentOrder.orderId}</strong> confirmed for ₹
                {recentOrder.total.toLocaleString('en-IN')} ({recentOrder.paymentMethod})
              </span>
              <button
                onClick={() => setRecentOrder(null)}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#86efac',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Section 1: Signature 3-Product Spotlight */}
        <section
          id="collection"
          style={{
            backgroundColor: '#15100c',
            padding: '54px 0 42px',
          }}
        >
          <div className="container">
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  color: '#c8a25a',
                  marginBottom: 6,
                }}
              >
                DELICIOUS GOLD SIGNATURE
              </div>
              <h2
                className="font-serif"
                style={{ margin: 0, fontSize: 'clamp(30px, 4vw, 42px)', lineHeight: 1.08 }}
              >
                Flagship Medina Harvest
              </h2>
            </div>

            <div className="signature-grid">
              {signatureProducts.map((product) => (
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
          </div>
        </section>

        {/* Section 2: Exotic Crate–Inspired Full Varieties & Dry Fruits Marketplace Catalog */}
        <section
          id="catalog"
          style={{
            backgroundColor: '#120e0b',
            padding: '32px 0 64px',
            borderTop: '1px solid rgba(200, 162, 90, 0.14)',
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
                marginBottom: 22,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    color: '#c8a25a',
                    marginBottom: 6,
                  }}
                >
                  COMPLETE MARKETPLACE CATALOG
                </div>
                <h2
                  className="font-serif"
                  style={{ margin: 0, fontSize: 'clamp(28px, 3.8vw, 38px)', lineHeight: 1.1 }}
                >
                  All Dates, Figs &amp; Dry Fruits
                </h2>
              </div>

              {/* Category Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 999,
                        border: `1px solid ${active ? '#c8a25a' : 'rgba(200, 162, 90, 0.28)'}`,
                        backgroundColor: active ? '#c8a25a' : '#1a1410',
                        color: active ? '#120e0b' : '#e5dac8',
                        fontSize: 12.5,
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {catalogProducts.length === 0 ? (
              <div
                style={{
                  backgroundColor: '#1a1410',
                  border: '1px solid rgba(200, 162, 90, 0.24)',
                  borderRadius: 18,
                  padding: '44px 20px',
                  textAlign: 'center',
                }}
              >
                <div className="font-serif" style={{ fontSize: 26, marginBottom: 8 }}>
                  No items matched &ldquo;{searchQuery}&rdquo;
                </div>
                <button
                  className="btn-gold"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="signature-grid">
                {catalogProducts.map((product) => (
                  <ProductCard
                    key={`cat-${product.id}`}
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
          onAddById={handleAddById}
          onOpenInquiry={(mode) => setInquiryMode(mode)}
          onSelectCategory={setActiveCategory}
          onOpenPolicy={setActivePolicy}
        />
      </main>

      {/* Modals & Slide-Out Cart Drawer */}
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
        products={PRODUCTS}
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
            backgroundColor: '#120e0b',
            color: '#f7f3eb',
            padding: '10px 18px',
            borderRadius: 999,
            border: '1px solid #c8a25a',
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.5)',
            fontSize: 13,
            fontWeight: 600,
            zIndex: 95,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <CheckCircle2 size={15} color="#c8a25a" style={{ flexShrink: 0 }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
