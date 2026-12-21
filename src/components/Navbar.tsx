import { useState } from 'react';
import { Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
}

const NAV_LINKS: Array<{ label: string; href: string; category?: ProductCategory }> = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#signature-collection', category: 'all' },
  { label: 'Combos', href: '#signature-collection', category: 'combos' },
  { label: 'Bulk Orders', href: '#b2b-banners' },
  { label: 'About', href: '#comparison' },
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (item: (typeof NAV_LINKS)[number]) => {
    setMobileMenuOpen(false);
    if (item.label === 'Contact') {
      onOpenInquiry('contact');
      return;
    }
    if (item.category) {
      onSelectCategory(item.category);
    }
    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Trust Bar — Deep Royal Emerald (#0E3B2E) */}
      <div className="bg-[#0E3B2E] text-[#FBF8F2] text-xs px-4 py-2">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span className="font-medium tracking-wide">
            Pan-India Delivery &nbsp;·&nbsp; 100% Authentic Arabian Dates &nbsp;·&nbsp;{' '}
            <span className="text-[#E09F3E] font-semibold">Bulk &amp; Wholesale Inquiries</span>
          </span>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:+919820000000"
              className="inline-flex items-center gap-1.5 text-[#FBF8F2]/90 hover:text-[#E09F3E] transition-colors"
            >
              <Phone size={12} /> +91 98200 00000
            </a>
            <button
              onClick={() => onOpenInquiry('wholesale')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C69335] px-3 py-0.5 text-[11px] font-bold text-[#1E1915] hover:bg-[#E09F3E] transition-colors cursor-pointer"
            >
              <MessageCircle size={11} /> WhatsApp Desk
            </button>
          </div>
        </div>
      </div>

      {/* Clean Sticky Header — Crisp White/Cream with Hairline Border */}
      <div className="border-b border-[#E6DDD0] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Delicious GOLD Badge Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src="/logo.png"
              alt="Delicious Gold Logo"
              className="h-10 w-10 rounded-full border border-[#C69335]/50 object-cover shadow-xs"
            />
            <div className="leading-none">
              <div className="font-[family-name:var(--font-serif)] text-xl sm:text-2xl font-bold tracking-wide text-[#1E1915]">
                Delicious <span className="text-[#C69335]">GOLD</span>
              </div>
              <div className="hidden sm:block text-[10px] font-semibold tracking-[0.2em] text-[#0E3B2E] uppercase mt-0.5">
                Royal Arabian Dates
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item)}
                className="text-sm font-semibold text-[#1E1915]/80 hover:text-[#0E3B2E] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search & Cart Drawer Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle Search"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] hover:border-[#C69335] transition-colors cursor-pointer"
            >
              {searchOpen ? <X size={16} /> : <Search size={16} />}
            </button>

            <button
              onClick={onOpenCart}
              aria-label="Open Cart Drawer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0E3B2E] px-4 py-2 text-sm font-semibold text-[#FBF8F2] shadow-sm hover:bg-[#134c3b] transition-colors cursor-pointer"
            >
              <ShoppingBag size={16} className="text-[#E09F3E]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C69335] px-1.5 text-xs font-bold text-[#1E1915] tabular-price">
                {cartCount}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Open Navigation Menu"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E6DDD0] bg-[#FBF8F2] text-[#1E1915] cursor-pointer"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div className="border-t border-[#E6DDD0] bg-[#FBF8F2] px-4 py-3">
            <div className="mx-auto flex max-w-md items-center gap-2.5 rounded-full border border-[#D8CCB9] bg-white px-4 py-2 shadow-xs">
              <Search size={15} className="text-[#C69335]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  document
                    .getElementById('signature-collection')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                placeholder="Search Ajwa, Safawi, or 1kg Combo..."
                className="w-full bg-transparent text-sm text-[#1E1915] placeholder:text-[#7A6F64] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6DDD0] bg-white px-4 py-3">
            <div className="flex flex-col divide-y divide-[#F0E8DA]">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleLinkClick(item)}
                  className="py-3 text-left text-sm font-semibold text-[#1E1915] hover:text-[#0E3B2E]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
