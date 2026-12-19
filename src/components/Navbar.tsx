import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'Shop Dates', href: '#collection' },
  { label: 'Combos', href: '#collection' },
  { label: 'Bulk Orders', href: '#b2b' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenInquiry,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (label: string, href: string) => {
    setMobileMenuOpen(false);
    if (label === 'Contact') {
      onOpenInquiry('contact');
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 45 }}>
      {/* Thin Top Announcement Bar */}
      <div
        style={{
          backgroundColor: '#0b0806',
          borderBottom: '1px solid rgba(200, 162, 90, 0.22)',
          color: '#e8dcc8',
          fontSize: 11.5,
          letterSpacing: '0.07em',
          textAlign: 'center',
          padding: '7px 14px',
          fontWeight: 500,
        }}
      >
        Authentic Arabian Dates &nbsp;•&nbsp; Pan-India Shipping &nbsp;•&nbsp;{' '}
        <span style={{ color: '#c8a25a', fontWeight: 600 }}>
          Bulk &amp; Corporate Gifting Available
        </span>
      </div>

      {/* Sticky Glassmorphism Navbar */}
      <div
        style={{
          backgroundColor: 'rgba(18, 14, 11, 0.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(200, 162, 90, 0.18)',
        }}
      >
        <div
          className="container"
          style={{
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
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
                  fontSize: 'clamp(18px, 3vw, 23px)',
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
                  letterSpacing: '0.24em',
                  color: '#c8a25a',
                  marginTop: 3,
                  fontWeight: 600,
                }}
              >
                ARABIAN DATES · INDIA
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '6px 0',
                  color: '#e5dac8',
                  fontSize: 13.5,
                  fontWeight: 500,
                  letterSpacing: '0.02em',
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

          {/* Right Actions: Search + Cart + Mobile Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid rgba(200, 162, 90, 0.28)',
                backgroundColor: searchOpen ? 'rgba(200, 162, 90, 0.16)' : 'rgba(255,255,255,0.03)',
                color: '#f7f3eb',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {searchOpen ? <X size={16} /> : <Search size={16} />}
            </button>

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

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div
            className="container"
            style={{
              paddingBottom: 14,
              borderTop: '1px solid rgba(200, 162, 90, 0.12)',
              paddingTop: 10,
            }}
          >
            <div style={{ position: 'relative', maxWidth: 460, margin: '0 auto' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#c8a25a',
                }}
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                placeholder="Search Ajwa, Safawi, or 1kg Combo..."
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 38px',
                  borderRadius: 999,
                  border: '1px solid rgba(200, 162, 90, 0.35)',
                  backgroundColor: '#1a1410',
                  color: '#f7f3eb',
                  fontSize: 13.5,
                  outline: 'none',
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="container"
            style={{
              paddingTop: 8,
              paddingBottom: 16,
              borderTop: '1px solid rgba(200, 162, 90, 0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                style={{
                  textAlign: 'left',
                  padding: '10px 8px',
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
