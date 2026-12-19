import { useState } from 'react';
import { Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
}

const NAV_ITEMS: Array<{ label: string; href: string; category?: ProductCategory }> = [
  { label: 'Home', href: '#top' },
  { label: 'Products', href: '#catalog', category: 'All' },
  { label: 'Combos', href: '#collection', category: 'Combos & Hampers' },
  { label: 'Bulk Orders', href: '#bulk-pricing' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenInquiry,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if (item.label === 'Contact') {
      onOpenInquiry('contact');
      return;
    }
    if (item.category) {
      onSelectCategory(item.category);
    }
    const el = document.querySelector(item.href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 45 }}>
      {/* Top Announcement & Wholesale Helpline Strip */}
      <div
        style={{
          backgroundColor: '#0b0806',
          borderBottom: '1px solid rgba(200, 162, 90, 0.22)',
          color: '#e8dcc8',
          fontSize: 11.5,
          letterSpacing: '0.04em',
          padding: '7px 14px',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span>
            Authentic Arabian Dates &bull; Pan-India Shipping &bull;{' '}
            <strong style={{ color: '#c8a25a' }}>Bulk &amp; Corporate Gifting Available</strong>
          </span>
          <button
            onClick={() => onOpenInquiry('wholesale')}
            className="hide-mobile"
            style={{
              background: 'none',
              border: 'none',
              color: '#dfc07f',
              fontSize: 11.5,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <Phone size={12} /> Bulk Desk: +91 98200 00000
          </button>
        </div>
      </div>

      {/* Sticky Glassmorphism Navbar */}
      <div
        style={{
          backgroundColor: 'rgba(18, 14, 11, 0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(200, 162, 90, 0.2)',
        }}
      >
        <div
          className="container"
          style={{
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(200, 162, 90, 0.65)',
                background: 'radial-gradient(circle at 30% 30%, #d9b56e, #7c5c22)',
                color: '#120e0b',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 17,
              }}
            >
              DG
            </span>
            <div>
              <div
                className="font-serif"
                style={{
                  fontSize: 'clamp(17px, 2.8vw, 22px)',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  color: '#f7f3eb',
                  lineHeight: 1,
                }}
              >
                DELICIOUS GOLD
              </div>
              <div
                className="hide-mobile"
                style={{
                  fontSize: 9.5,
                  letterSpacing: '0.22em',
                  color: '#c8a25a',
                  marginTop: 3,
                  fontWeight: 600,
                }}
              >
                ARABIAN DATES &amp; DRY FRUITS
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '6px 0',
                  color: '#e5dac8',
                  fontSize: 13.5,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'color 150ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#c8a25a';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#e5dac8';
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Marketplace Search + Cart + Mobile Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="hide-mobile" style={{ position: 'relative', width: 225 }}>
              <Search
                size={14}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#c8a25a',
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
                placeholder="Search Ajwa, Medjool, Anjeer..."
                style={{
                  width: '100%',
                  padding: '8px 12px 8px 34px',
                  borderRadius: 999,
                  border: '1px solid rgba(200, 162, 90, 0.34)',
                  backgroundColor: '#1a1410',
                  color: '#f7f3eb',
                  fontSize: 12.5,
                  outline: 'none',
                }}
              />
            </div>

            <button
              onClick={onOpenCart}
              aria-label="Open Cart Drawer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                borderRadius: 999,
                border: '1px solid rgba(200, 162, 90, 0.5)',
                backgroundColor: 'rgba(200, 162, 90, 0.14)',
                color: '#f7f3eb',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ShoppingBag size={15} color="#c8a25a" />
              <span className="hide-mobile">Cart</span>
              <span
                style={{
                  minWidth: 20,
                  height: 20,
                  borderRadius: 999,
                  backgroundColor: '#c8a25a',
                  color: '#120e0b',
                  fontSize: 11,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 5px',
                }}
              >
                {cartCount}
              </span>
            </button>

            <button
              className="mobile-only"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid rgba(200, 162, 90, 0.28)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                color: '#f7f3eb',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Always-Accessible Mobile Search Row */}
        <div
          className="mobile-only container"
          style={{ width: '100%', paddingBottom: 10 }}
        >
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: 13,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#c8a25a',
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
              placeholder="Search Ajwa, Safawi, Medjool, Anjeer..."
              style={{
                width: '100%',
                padding: '9px 14px 9px 36px',
                borderRadius: 999,
                border: '1px solid rgba(200, 162, 90, 0.34)',
                backgroundColor: '#1a1410',
                color: '#f7f3eb',
                fontSize: 13,
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="container"
            style={{
              paddingTop: 6,
              paddingBottom: 14,
              borderTop: '1px solid rgba(200, 162, 90, 0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                style={{
                  textAlign: 'left',
                  padding: '10px 6px',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  color: '#f7f3eb',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
