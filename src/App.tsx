import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { B2BChapter } from './components/B2BChapter';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CollectionChapter } from './components/CollectionChapter';
import { CompareChapter } from './components/CompareChapter';
import { HeroChapter } from './components/HeroChapter';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { OriginChapter } from './components/OriginChapter';
import { PolicyModal } from './components/PolicyModal';
import { ProductSheet } from './components/ProductSheet';
import { StoriesFooterChapter } from './components/StoriesFooterChapter';
import { SIGNATURE_PRODUCTS } from './data/products';
import type {
  CartItem,
  InquiryMode,
  OrderRecord,
  PolicyKey,
  Product,
} from './types/store';

gsap.registerPlugin(ScrollTrigger);

const CART_KEY = 'delicious_gold_cart_v4';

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
  const lenisRef = useRef<Lenis | null>(null);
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

  // Initialize Lenis smooth inertia scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const scrollTo = (selector: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { offset: -80, duration: 1.1 });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
    showToast(`Added ${product.name} (${product.weight}) to your bag`);
    setIsCartOpen(true);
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
      `${p.name} ${p.subtitle} ${p.origin} ${p.tag} ${p.weight}`.toLowerCase().includes(q)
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
    <div className="min-h-screen bg-[#0D110C] text-[#F4F1E8]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInquiry={(mode) => setInquiryMode(mode)}
        onScrollTo={scrollTo}
      />

      <main>
        <HeroChapter
          onShopCollection={() => scrollTo('#collection')}
          onOpenBulk={() => setInquiryMode('corporate')}
        />

        {recentOrder && (
          <div className="mx-auto max-w-6xl px-5 py-4 md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#5F733E] bg-[#171E15] px-4 py-3 font-mono text-xs text-[#F4F1E8]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D9A84E]" />
                Order <strong>{recentOrder.orderId}</strong> confirmed · ₹
                {recentOrder.total.toLocaleString('en-IN')} ({recentOrder.paymentMethod})
              </span>
              <button
                onClick={() => setRecentOrder(null)}
                className="text-[#D9A84E] hover:underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <OriginChapter />

        <CollectionChapter
          products={filteredProducts}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          isProductInStock={isProductInStock}
          onToggleComboStock={() => setComboInStock((prev) => !prev)}
          onQuickView={setQuickViewProduct}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onNotifyMe={(p) => {
            setNotifyProduct(p);
            setInquiryMode('notify');
          }}
        />

        <CompareChapter onAddToCart={(p) => handleAddToCart(p, 1)} />

        <B2BChapter onOpenInquiry={(mode) => setInquiryMode(mode)} />

        <StoriesFooterChapter
          onOpenInquiry={(mode) => setInquiryMode(mode)}
          onOpenPolicy={setActivePolicy}
        />
      </main>

      {/* Slide-Over Quick View Sheet & Cart Drawer */}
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
        <div className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[calc(100vw-28px)] -translate-x-1/2 items-center gap-2 border border-[#D9A84E] bg-[#171E15] px-4 py-2.5 font-mono text-xs text-[#F4F1E8] shadow-2xl">
          <CheckCircle2 size={14} className="shrink-0 text-[#D9A84E]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
