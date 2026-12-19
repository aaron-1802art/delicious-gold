import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenInquiry: (mode: 'corporate' | 'wholesale' | 'contact') => void;
  onScrollTo: (selector: string) => void;
}

const NAV_ITEMS = [
  { label: 'Origin', href: '#origin' },
  { label: 'Collection', href: '#collection' },
  { label: 'Compare', href: '#compare' },
  { label: 'Bulk', href: '#b2b' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenInquiry,
  onScrollTo,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (label: string, href: string) => {
    setMobileOpen(false);
    if (label === 'Contact') {
      onOpenInquiry('contact');
      return;
    }
    onScrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D110C]/90 backdrop-blur-md border-b border-[#A3B18A]/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Ultra-minimal monograph utility line */}
      <div className="border-b border-[#A3B18A]/12 bg-[#0D110C]/75 px-4 py-1.5 text-center text-[11px] font-mono tracking-[0.16em] text-[#A3B18A] uppercase">
        Authentic Arabian Dates &nbsp;·&nbsp; Pan-India Cold Dispatch &nbsp;·&nbsp;{' '}
        <span className="text-[#D9A84E]">Bulk &amp; Corporate Gifting</span>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        {/* Delicious GOLD Badge Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('#top');
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <span className="relative flex h-9 w-9 items-center justify-center border border-[#D9A84E]/70 bg-[#171E15] text-[#D9A84E] transition-colors group-hover:bg-[#D9A84E] group-hover:text-[#0D110C]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polygon points="12 2 20 7 20 17 12 22 4 17 4 7" />
              <path d="M9 12c1.5-2.5 4.5-2.5 6 0-1.5 2.5-4.5 2.5-6 0Z" fill="currentColor" />
            </svg>
          </span>
          <div className="leading-none">
            <div className="font-[family-name:var(--font-display)] text-base md:text-lg font-extrabold tracking-[0.14em] text-[#F4F1E8]">
              DELICIOUS <span className="text-[#D9A84E]">GOLD</span>
            </div>
            <div className="hidden sm:block font-mono text-[9px] tracking-[0.26em] text-[#A3B18A] mt-1">
              MADINAH · 24.46° N
            </div>
          </div>
        </a>

        {/* Minimalist Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.label, item.href)}
              className="font-mono text-[11.5px] tracking-[0.15em] uppercase text-[#A3B18A] hover:text-[#D9A84E] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Search + Bag Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle Search"
            className="flex h-9 w-9 items-center justify-center border border-[#A3B18A]/25 bg-[#171E15]/80 text-[#F4F1E8] hover:border-[#D9A84E] hover:text-[#D9A84E] transition-colors cursor-pointer"
          >
            {searchOpen ? <X size={15} /> : <Search size={15} />}
          </button>

          <button
            onClick={onOpenCart}
            aria-label="Open Cart Drawer"
            className="flex items-center gap-2.5 border border-[#D9A84E]/60 bg-[#171E15] px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] text-[#F4F1E8] hover:bg-[#D9A84E] hover:text-[#0D110C] transition-colors cursor-pointer"
          >
            <ShoppingBag size={14} className="text-[#D9A84E] group-hover:text-current" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#D9A84E] px-1 text-[11px] font-bold text-[#0D110C]">
              {cartCount}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open Navigation Menu"
            className="flex md:hidden h-9 w-9 items-center justify-center border border-[#A3B18A]/25 bg-[#171E15]/80 text-[#F4F1E8] cursor-pointer"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Expandable Editorial Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#A3B18A]/15 bg-[#0D110C]/95 px-5 py-3 backdrop-blur-md">
          <div className="mx-auto flex max-w-md items-center gap-3 border-b border-[#D9A84E]/50 pb-1.5">
            <Search size={14} className="text-[#D9A84E]" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onScrollTo('#collection');
              }}
              placeholder="Search Ajwa, Safawi, or 1kg Twin Pack..."
              className="w-full bg-transparent text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#A3B18A]/15 bg-[#0D110C]/95 px-5 py-4 backdrop-blur-md">
          <div className="flex flex-col divide-y divide-[#A3B18A]/15">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.label, item.href)}
                className="py-3 text-left font-mono text-xs tracking-[0.18em] uppercase text-[#F4F1E8] hover:text-[#D9A84E]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
