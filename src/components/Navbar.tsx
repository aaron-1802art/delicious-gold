import { Heart, Search, ShoppingBag, Sparkles } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  cartCount: number;
  wishlistCount: number;
  onlyWishlist: boolean;
  onToggleWishlistFilter: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS: Array<{ label: string; category: ProductCategory }> = [
  { label: 'Collection', category: 'All' },
  { label: 'Royal Dates', category: 'Royal Dates' },
  { label: 'Dry Fruits', category: 'Dry Fruits' },
  { label: 'Saffron & Honey', category: 'Saffron & Honey' },
  { label: 'Gift Hampers', category: 'Gift Hampers' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  onlyWishlist,
  onToggleWishlistFilter,
  onOpenCart,
}: NavbarProps) {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40 }}>
      {/* Announcement Strip */}
      <div
        style={{
          backgroundColor: '#1f1510',
          color: '#f5ebd6',
          fontSize: 11.5,
          padding: '7px 14px',
          textAlign: 'center',
          letterSpacing: '0.03em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#e2b857', fontWeight: 600 }}>
          <Sparkles size={13} /> FREE PAN-INDIA SHIPPING ABOVE ₹1,499
        </span>
        <span className="hide-mobile" style={{ opacity: 0.45 }}>•</span>
        <span className="hide-mobile">
          Use code <strong style={{ color: '#e2b857' }}>GOLD10</strong> for 10% off • Cash on Delivery Available
        </span>
      </div>

      {/* Main Sticky Navigation */}
      <div
        style={{
          backgroundColor: 'rgba(250, 247, 242, 0.94)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-warm)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 68,
            gap: 12,
          }}
        >
          {/* Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #c69336 0%, #8f6216 100%)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: 19,
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(159, 112, 31, 0.25)',
              }}
            >
              DG
            </div>
            <div>
              <div
                className="font-serif brand-title-mobile"
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: '0.02em',
                  color: '#1f1510',
                }}
              >
                DELICIOUS GOLD
              </div>
              <div
                className="brand-subtitle-mobile-hide"
                style={{
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: '#8f6216',
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                DATES &amp; ROYAL HARVEST
              </div>
            </div>
          </a>

          {/* Desktop Category Navigation Links */}
          <nav
            className="hide-mobile"
            style={{ display: 'flex', alignItems: 'center', gap: 20 }}
          >
            {NAV_LINKS.map((item) => {
              const active = activeCategory === item.category && !onlyWishlist;
              return (
                <button
                  key={item.category}
                  onClick={() => {
                    onSelectCategory(item.category);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: active ? '2px solid #b8862d' : '2px solid transparent',
                    padding: '6px 2px',
                    fontSize: 13.5,
                    fontWeight: active ? 700 : 500,
                    color: active ? '#1f1510' : '#64554a',
                    cursor: 'pointer',
                    transition: 'color 150ms ease, border-color 150ms ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search + Wishlist + Cart Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              className="hide-mobile"
              style={{
                position: 'relative',
                width: 210,
              }}
            >
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#8a7a6e',
                }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Ajwa, Saffron..."
                style={{
                  width: '100%',
                  padding: '8px 12px 8px 34px',
                  borderRadius: 999,
                  border: '1px solid var(--border-warm)',
                  backgroundColor: '#ffffff',
                  fontSize: 13,
                  color: '#1f1510',
                  outline: 'none',
                }}
              />
            </div>

            <button
              onClick={onToggleWishlistFilter}
              title="Saved Wishlist"
              aria-label="Saved Wishlist"
              style={{
                position: 'relative',
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: `1px solid ${onlyWishlist ? '#b8862d' : 'var(--border-warm)'}`,
                backgroundColor: onlyWishlist ? '#f5ebd6' : '#ffffff',
                color: onlyWishlist ? '#9e2a2b' : '#1f1510',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Heart size={17} fill={onlyWishlist ? '#9e2a2b' : 'none'} />
              {wishlistCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    minWidth: 17,
                    height: 17,
                    borderRadius: 999,
                    backgroundColor: '#9e2a2b',
                    color: '#fff',
                    fontSize: 10,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 4px',
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              aria-label="Open Royal Bag"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '8px 12px',
                borderRadius: 999,
                border: '1px solid #1f1510',
                backgroundColor: '#1f1510',
                color: '#faf7f2',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={16} color="#e2b857" />
              <span className="hide-mobile">Bag</span>
              <span
                style={{
                  minWidth: 20,
                  height: 20,
                  borderRadius: 999,
                  backgroundColor: '#c69336',
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 5px',
                }}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div
          className="mobile-only container"
          style={{ paddingBottom: 10 }}
        >
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 13,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#8a7a6e',
              }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (e.target.value.trim()) {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder="Search Royal Ajwa, Medjool, Saffron, Hampers..."
              style={{
                width: '100%',
                padding: '9px 14px 9px 36px',
                borderRadius: 999,
                border: '1px solid var(--border-warm)',
                backgroundColor: '#ffffff',
                fontSize: 13.5,
                color: '#1f1510',
                outline: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
