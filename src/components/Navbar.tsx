import { useState } from 'react';
import {
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
}

const NAV_LINKS: Array<{ label: string; href: string; category?: ProductCategory }> = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about-company' },
  { label: 'Our Products', href: '#signature-collection', category: 'all' },
  { label: 'Gifting & Bulk', href: '#b2b-banners' },
  { label: 'Blog', href: '#latest-blogs' },
  { label: 'Contact Us', href: '#get-in-touch' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  cartCount,
  cartSubtotal,
  onOpenCart,
  onOpenInquiry,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (item: (typeof NAV_LINKS)[number]) => {
    setMobileMenuOpen(false);
    if (item.category) {
      onSelectCategory(item.category);
    }
    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 shadow-xs">
      {/* Tier 1: Exotic Crate Green Contact & Search Strip (#6AAF50) */}
      <div className="bg-[#6AAF50] text-white text-xs px-4 py-2">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="tel:+919820000000"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFF0CA] transition-colors"
            >
              <Phone size={12} /> +91 98200 00000
            </a>
            <a
              href="mailto:care@deliciousgold.in"
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-white/95 hover:text-[#FFF0CA] transition-colors"
            >
              <Mail size={12} /> care@deliciousgold.in
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-white/90 font-medium">
              Direct Arabian Dates Importer · Pan-India Supply
            </span>
            <button
              onClick={() => onOpenInquiry('wholesale')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1F2021] px-3 py-0.5 text-[11px] font-semibold text-white hover:bg-[#3F730A] transition-colors cursor-pointer"
            >
              <MessageCircle size={11} className="text-[#FFC837]" /> Wholesale Desk
            </button>
            <a
              href="#get-in-touch"
              aria-label="Pan-India Supply"
              className="hidden sm:inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <Globe size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Brand Navigation Bar (Crisp White) */}
      <div className="border-b border-[#EFE8DC] bg-white/98 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Logo + Exporter Subline */}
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
              className="h-10 w-10 rounded-full border border-[#6AAF50]/40 object-cover shadow-2xs"
            />
            <div className="leading-none">
              <div className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold tracking-tight text-[#1F2021]">
                DELICIOUS <span className="text-[#6AAF50]">GOLD</span>
              </div>
              <div className="hidden sm:block text-[10px] font-semibold tracking-wide text-[#7A7A7A] mt-0.5">
                Pure Madinah Dates · FSSAI Certified
              </div>
            </div>
          </a>

          {/* Center: Clean Horizontal Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item)}
                className="text-[13.5px] font-semibold text-[#1F2021] hover:text-[#6AAF50] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Inline Search + Cart Bag */}
          <div className="flex items-center gap-2.5">
            <div className="relative hidden md:block">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#7A7A7A]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Ajwa, Safawi..."
                className="h-9 w-44 rounded-full border border-[#E6E0D4] bg-[#F8F9FA] pr-3 pl-8 text-xs text-[#1F2021] placeholder:text-[#7A7A7A] focus:border-[#6AAF50] focus:bg-white focus:outline-none transition-all lg:w-48"
              />
            </div>

            <button
              onClick={onOpenCart}
              aria-label="Open Cart Drawer"
              className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#3F730A] transition-colors cursor-pointer"
            >
              <ShoppingBag size={15} />
              <span className="tabular-price">
                {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
              </span>
              {cartSubtotal > 0 && (
                <span className="hidden sm:inline border-l border-white/30 pl-2 tabular-price">
                  ₹{cartSubtotal.toLocaleString('en-IN')}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E6E0D4] bg-[#F8F9FA] text-[#1F2021] cursor-pointer"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu + Mobile Search */}
        {mobileMenuOpen && (
          <div className="border-t border-[#EFE8DC] bg-white px-4 py-4 lg:hidden space-y-3">
            <div className="relative">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#7A7A7A]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Ajwa, Safawi, 1kg Combo..."
                className="w-full rounded-full border border-[#E6E0D4] bg-[#F8F9FA] py-2 pr-4 pl-9 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleLinkClick(item)}
                  className="rounded-lg px-2 py-2 text-left text-sm font-semibold text-[#1F2021] hover:bg-[#F7F1E5] hover:text-[#3F730A] cursor-pointer"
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
