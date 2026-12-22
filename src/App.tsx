import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AboutCompanySection } from './components/AboutCompanySection';
import { B2BAndTrustSection } from './components/B2BAndTrustSection';
import { BlogSection } from './components/BlogSection';
import { CartDrawer } from './components/CartDrawer';
import { CategoryAndPromosSection } from './components/CategoryAndPromosSection';
import { CheckoutModal } from './components/CheckoutModal';
import { ComparisonSection } from './components/ComparisonSection';
import { DealOfTheDaySection } from './components/DealOfTheDaySection';
import { Footer } from './components/Footer';
import { HarvestWallSection } from './components/HarvestWallSection';
import { HeroBanner } from './components/HeroBanner';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { PolicyModal } from './components/PolicyModal';
import { ProductCard } from './components/ProductCard';
import { ProductSheet } from './components/ProductSheet';
import { SIGNATURE_PRODUCTS } from './data/products';
import type {
  CartItem,
  InquiryMode,
  OrderRecord,
  PolicyKey,
  Product,
  ProductCategory,
} from './types/store';

const CART_KEY = 'delicious_gold_cart_v5';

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
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [comboInStock, setComboInStock] = useState(true);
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
    }, 2600);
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
    return SIGNATURE_PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.categoryKey !== activeCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.origin} ${p.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const prod = SIGNATURE_PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= 1499 ? 0 : 79;
  const finalTotal = subtotal + shipping;

  const comboProduct = SIGNATURE_PRODUCTS[2];

  return (
    <div className="min-h-screen bg-white text-[#1F2021]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q && activeCategory !== 'all') setActiveCategory('all');
        }}
        onSelectCategory={setActiveCategory}
        cartCount={cartCount}
        cartSubtotal={subtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInquiry={(mode) => setInquiryMode(mode)}
      />

      <main>
        <HeroBanner
          onShopCollection={() => {
            setActiveCategory('all');
            document
              .getElementById('signature-collection')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenBulk={() => setInquiryMode('wholesale')}
        />

        {recentOrder && (
          <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#6AAF50]/40 bg-[#EBF6E6] px-5 py-3 text-sm text-[#3F730A]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} /> Order <strong>{recentOrder.orderId}</strong> confirmed
                for ₹{recentOrder.total.toLocaleString('en-IN')} ({recentOrder.paymentMethod})
              </span>
              <button
                onClick={() => setRecentOrder(null)}
                className="font-bold hover:underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <AboutCompanySection onOpenBulk={() => setInquiryMode('wholesale')} />

        <CategoryAndPromosSection
          onSelectCategory={setActiveCategory}
          onOpenInquiry={(mode) => setInquiryMode(mode)}
        />

        {/* Fresh Products Daily — Signature 3-Card Product Showcase */}
        <section id="signature-collection" className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
                  fresh products daily
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
                  Signature Harvest Collection
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'All Editions'],
                    ['ajwa', 'Ajwa Dates'],
                    ['safawi', 'Safawi Khajur'],
                    ['combos', '1kg Combos'],
                  ] as Array<[ProductCategory, string]>
                ).map(([key, label]) => {
                  const active = activeCategory === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveCategory(key)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#6AAF50] text-white'
                          : 'border border-[#EFE8DC] bg-[#F8F9FA] text-[#414141] hover:border-[#6AAF50]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#EFE8DC] bg-[#F8F9FA] p-12 text-center">
                <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2021]">
                  No dates matched &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-4 rounded-full bg-[#6AAF50] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
                >
                  Show All Signature Dates
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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

        <DealOfTheDaySection
          comboProduct={comboProduct}
          isInStock={isProductInStock(comboProduct)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onNotifyMe={(p) => {
            setNotifyProduct(p);
            setInquiryMode('notify');
          }}
        />

        <ComparisonSection
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onOpenInquiry={(mode) => setInquiryMode(mode)}
        />

        <HarvestWallSection
          onShopCollection={() => {
            setActiveCategory('all');
            document
              .getElementById('signature-collection')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenGifting={() => setInquiryMode('corporate')}
        />

        <B2BAndTrustSection onShowToast={showToast} />

        <BlogSection />
      </main>

      <Footer onOpenInquiry={(mode) => setInquiryMode(mode)} onOpenPolicy={setActivePolicy} />

      <ProductSheet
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

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[calc(100vw-28px)] -translate-x-1/2 items-center gap-2 rounded-full bg-[#1F2021] px-5 py-2.5 text-xs font-semibold text-white shadow-xl">
          <CheckCircle2 size={15} className="shrink-0 text-[#6AAF50]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
