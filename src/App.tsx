import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { HeritageAndFooter } from './components/HeritageAndFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  OrderRecord,
  Product,
  ProductCategory,
  SortOption,
} from './types/store';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Royal Dates',
  'Dry Fruits',
  'Saffron & Honey',
  'Gift Hampers',
];

const CART_KEY = 'delicious_gold_cart_v1';
const WISHLIST_KEY = 'delicious_gold_wishlist_v1';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => loadStorage<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadStorage<string[]>(WISHLIST_KEY, [])
  );
  const [promoCode, setPromoCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [recentOrder, setRecentOrder] = useState<OrderRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product, variantIndex: number, qty = 1) => {
    const variant = product.variants[variantIndex] ?? product.variants[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantLabel === variant.label
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantLabel: variant.label,
          unitPrice: variant.price,
          unitMrp: variant.mrp,
          quantity: qty,
        },
      ];
    });
    showToast(`Added ${product.name} (${variant.label}) to your Royal Bag`);
  };

  const handleUpdateQty = (productId: string, variantLabel: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantLabel === variantLabel
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantLabel: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantLabel === variantLabel)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (onlyWishlist && !wishlist.includes(p.id)) return false;
      if (!onlyWishlist && activeCategory !== 'All' && p.category !== activeCategory) {
        return false;
      }
      if (onlyBestsellers && !p.bestseller) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.origin} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const getSortPrice = (p: Product) => (p.variants[1] ?? p.variants[0]).price;
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getSortPrice(a) - getSortPrice(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getSortPrice(b) - getSortPrice(a));
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return list;
  }, [activeCategory, onlyBestsellers, onlyWishlist, searchQuery, sortBy, wishlist]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoDiscount =
    normalizedPromo === 'GOLD10'
      ? Math.round(subtotal * 0.1)
      : normalizedPromo === 'WELCOME150' && subtotal >= 999
        ? 150
        : 0;
  const afterDiscount = Math.max(0, subtotal - promoDiscount);
  const shipping = afterDiscount === 0 || afterDiscount >= 1499 ? 0 : 79;
  const finalTotal = afterDiscount + shipping;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q && onlyWishlist) setOnlyWishlist(false);
        }}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setOnlyWishlist(false);
        }}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onlyWishlist={onlyWishlist}
        onToggleWishlistFilter={() => setOnlyWishlist((prev) => !prev)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main style={{ flex: 1 }}>
        <Hero
          onExploreCategory={(cat) => {
            setActiveCategory(cat);
            setOnlyWishlist(false);
          }}
        />

        {/* Recent Order Confirmation Banner if user just placed an order */}
        {recentOrder && (
          <div className="container" style={{ marginTop: 22 }}>
            <div
              style={{
                backgroundColor: '#eef6f0',
                border: '1px solid #b7d7c0',
                borderRadius: 14,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                fontSize: 13.5,
                color: '#1f4530',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={17} /> Last order <strong>{recentOrder.orderId}</strong>{' '}
                confirmed for ₹{recentOrder.total.toLocaleString('en-IN')} ({recentOrder.paymentMethod})
              </span>
              <button
                onClick={() => setRecentOrder(null)}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#1f4530',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Interactive Product Catalog */}
        <section id="catalog" className="container" style={{ paddingTop: 48 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
              marginBottom: 22,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#9f701f',
                  marginBottom: 4,
                }}
              >
                {onlyWishlist ? 'SAVED WISHLIST' : 'CURATED HARVEST CATALOGUE'}
              </div>
              <h2 className="font-serif" style={{ margin: 0, fontSize: 38, lineHeight: 1.1 }}>
                {onlyWishlist
                  ? 'Your Saved Favorites'
                  : activeCategory === 'All'
                    ? 'Signature Dates, Saffron & Dry Fruits'
                    : activeCategory}
              </h2>
            </div>

            {/* Sort & Bestseller Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button
                onClick={() => setOnlyBestsellers((prev) => !prev)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: `1px solid ${onlyBestsellers ? '#b8862d' : 'var(--border-warm)'}`,
                  backgroundColor: onlyBestsellers ? '#f5ebd6' : '#ffffff',
                  color: onlyBestsellers ? '#7c5514' : '#5a4c42',
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <SlidersHorizontal size={14} /> Bestsellers Only
              </button>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--border-warm)',
                  backgroundColor: '#ffffff',
                }}
              >
                <ArrowDownUp size={14} color="#8a7a6e" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: '#1f1510',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="rating">Sort: Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 26,
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = !onlyWishlist && activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOnlyWishlist(false);
                  }}
                  style={{
                    padding: '9px 18px',
                    borderRadius: 999,
                    border: `1px solid ${active ? '#1f1510' : 'var(--border-warm)'}`,
                    backgroundColor: active ? '#1f1510' : '#ffffff',
                    color: active ? '#faf7f2' : '#5a4c42',
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-warm)',
                borderRadius: 18,
                padding: '48px 20px',
                textAlign: 'center',
              }}
            >
              <div className="font-serif" style={{ fontSize: 26, marginBottom: 8 }}>
                No matching harvests found
              </div>
              <p style={{ fontSize: 14, color: '#64554a', margin: '0 0 18px' }}>
                Try clearing your search or switching back to All Categories.
              </p>
              <button
                className="btn-gold"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                  setOnlyBestsellers(false);
                  setOnlyWishlist(false);
                }}
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
                gap: 22,
              }}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={(prod, varIdx) => handleAddToCart(prod, varIdx, 1)}
                />
              ))}
            </div>
          )}
        </section>

        <HeritageAndFooter />
      </main>

      {/* Modals & Cart Drawer */}
      <ProductModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        products={PRODUCTS}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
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
          setPromoCode('');
        }}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 22,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#1f1510',
            color: '#faf7f2',
            padding: '10px 18px',
            borderRadius: 999,
            border: '1px solid #b8862d',
            boxShadow: '0 14px 32px rgba(20, 12, 8, 0.3)',
            fontSize: 13,
            fontWeight: 600,
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <CheckCircle2 size={15} color="#e5bd67" /> {toast}
        </div>
      )}
    </div>
  );
}

export default App;
