import { useState } from 'react';
import { Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#collection' },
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
    const el = document.querySelector(itemHref(label, href));
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 45 }}>
      {/* Vibrant Emerald-to-Gold Announcement Strip */}
      <div
        style={{
          background: 'linear-gradient(90deg, #1F7A5C 0%, #3F6F42 46%, #B48327 100%)',
          borderBottom: '1px solid rgba(234, 185, 77, 0.35)',
          color: '#FFF7EA',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.05em',
          textAlign: 'center',
          padding: '8px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <Sparkles size={13} color="#FFF7EA" style={{ flexShrink: 0 }} />
        <span>
          Authentic Arabian Dates &nbsp;&bull;&nbsp; Pan-India Shipping &nbsp;&bull;&nbsp; Bulk
          &amp; Corporate Gifting
        </span>
      </div>

      {/* Sticky Glassmorphism Navbar */}
      <div
        style={{
          backgroundColor: 'rgba(36, 11, 19, 0.86)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(234, 185, 77, 0.22)',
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
          {/* Wordmark */}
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
                width: 35,
                height: 35,
                borderRadius: '50%',
                border: '1px solid rgba(255, 247, 234, 0.45)',
                background: 'linear-gradient(135deg, #F59E0B 0%, #EAB94D 100%)',
                color: '#240B13',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 17,
                boxShadow: '0 4px 14px rgba(245, 158, 11, 0.3)',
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
                  color: '#FFF7EA',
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
                  color: '#EAB94D',
                  marginTop: 3,
                  fontWeight: 600,
                }}
              >
                ROYAL MEDINA HARVEST
              </div>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '6px 0',
                  color: '#E6CBB2',
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'color 150ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#EAB94D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E6CBB2';
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search Trigger, Cart Drawer Badge & Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle Search"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid rgba(234, 185, 77, 0.35)',
                backgroundColor: searchOpen
                  ? 'rgba(234, 185, 77, 0.2)'
                  : 'rgba(84, 29, 45, 0.5)',
                color: '#FFF7EA',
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
                border: '1px solid rgba(234, 185, 77, 0.55)',
                background: 'linear-gradient(145deg, #541D2D 0%, #3B1420 100%)',
                color: '#FFF7EA',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <ShoppingBag size={15} color="#EAB94D" />
              <span className="hide-mobile">Cart</span>
              <span
                style={{
                  minWidth: 20,
                  height: 20,
                  borderRadius: 999,
                  backgroundColor: '#EAB94D',
                  color: '#240B13',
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
              aria-label="Toggle Menu"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid rgba(234, 185, 77, 0.35)',
                backgroundColor: 'rgba(84, 29, 45, 0.5)',
                color: '#FFF7EA',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div
            className="container"
            style={{
              paddingTop: 10,
              paddingBottom: 14,
              borderTop: '1px solid rgba(234, 185, 77, 0.16)',
            }}
          >
            <div style={{ position: 'relative', maxWidth: 440, margin: '0 auto' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#EAB94D',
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
                  border: '1px solid rgba(234, 185, 77, 0.45)',
                  backgroundColor: '#3B1420',
                  color: '#FFF7EA',
                  fontSize: 13.5,
                  outline: 'none',
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="container"
            style={{
              paddingTop: 6,
              paddingBottom: 14,
              borderTop: '1px solid rgba(234, 185, 77, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                style={{
                  textAlign: 'left',
                  padding: '10px 6px',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(230, 203, 178, 0.1)',
                  color: '#FFF7EA',
                  fontSize: 14,
                  fontWeight: 600,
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

function itemHref(label: string, href: string): string {
  if (label === 'Combos') return '#collection';
  return href;
}
