import { ArrowDownRight, Award, Box, Gift, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface HeroProps {
  onShopCollection: () => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenBulk: () => void;
}

export function Hero({ onShopCollection, onSelectCategory, onOpenBulk }: HeroProps) {
  const categoryTiles: Array<{
    title: string;
    sub: string;
    icon: typeof Sparkles;
    action: () => void;
  }> = [
    {
      title: 'Arabian Dates',
      sub: 'Ajwa, Safawi, Medjool, Kimia',
      icon: Sparkles,
      action: () => {
        onSelectCategory('Arabian Dates');
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      title: 'Dry Figs & Nuts',
      sub: 'Afghani Anjeer, Mamra, Pista',
      icon: Layers,
      action: () => {
        onSelectCategory('Dry Fruits & Anjeer');
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      title: 'Combos & Gifting',
      sub: 'Twin Packs & Festive Boxes',
      icon: Gift,
      action: () => {
        onSelectCategory('Combos & Hampers');
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      title: 'Wholesale Cartons',
      sub: '10kg – 500kg+ Direct Rates',
      icon: Box,
      action: () => {
        document.getElementById('bulk-pricing')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
  ];

  return (
    <section
      id="top"
      style={{
        background:
          'radial-gradient(circle at 76% 28%, rgba(200, 162, 90, 0.16) 0%, rgba(18, 14, 11, 0) 54%), linear-gradient(180deg, #120e0b 0%, #17120e 100%)',
        borderBottom: '1px solid rgba(200, 162, 90, 0.18)',
      }}
    >
      <div className="container hero-grid">
        {/* Left Editorial Copy */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              border: '1px solid rgba(200, 162, 90, 0.36)',
              backgroundColor: 'rgba(200, 162, 90, 0.08)',
              color: '#dfc07f',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.13em',
              marginBottom: 16,
            }}
          >
            <Award size={13} /> INDIA&apos;S TRUSTED ARABIAN DATES &amp; DRY FRUITS STORE
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(36px, 5vw, 60px)',
              lineHeight: 1.05,
              fontWeight: 700,
              color: '#f7f3eb',
              letterSpacing: '-0.01em',
            }}
          >
            Farm-Direct{' '}
            <span style={{ color: '#c8a25a', fontStyle: 'italic' }}>Arabian Dates</span> &amp;
            Royal Dry Fruits.
          </h1>

          <p
            style={{
              marginTop: 14,
              marginBottom: 24,
              fontSize: 'clamp(14.5px, 1.8vw, 16px)',
              lineHeight: 1.65,
              color: '#c2b5a6',
              maxWidth: 520,
            }}
          >
            Direct imports from Al-Madinah, Jordan Valley, and Kashmir—hand-graded Ajwa &amp;
            Safawi Khajoor, Medjool, Kimia, and sulfur-free Anjeer for homes and wholesale buyers.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button className="btn-gold" onClick={onShopCollection}>
              Shop Collection <ArrowDownRight size={16} />
            </button>
            <button className="btn-outline-gold" onClick={onOpenBulk}>
              Bulk &amp; B2B Quote
            </button>
          </div>

          <div
            style={{
              marginTop: 26,
              paddingTop: 16,
              borderTop: '1px solid rgba(200, 162, 90, 0.16)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 24px',
              fontSize: 12.5,
              color: '#d4c8b8',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <ShieldCheck size={15} color="#c8a25a" /> TrustElite Quality Verified
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Truck size={15} color="#c8a25a" /> Retail &amp; Bulk Dispatch Pan-India
            </span>
          </div>
        </div>

        {/* Right Luxury Showcase Frame */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(200, 162, 90, 0.34)',
              boxShadow: '0 28px 60px rgba(0, 0, 0, 0.55)',
              aspectRatio: '4 / 3.05',
              backgroundColor: '#1a1410',
            }}
          >
            <img
              src="/images/hero-dates.jpg"
              alt="Delicious Gold Arabian Ajwa and Safawi Dates"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(18,14,11,0.06) 40%, rgba(18,14,11,0.86) 100%)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                bottom: 16,
                left: 18,
                right: 18,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.18em',
                    color: '#c8a25a',
                    fontWeight: 700,
                  }}
                >
                  COLD-CHAIN IMPORT · AL-MADINAH
                </div>
                <div
                  className="font-serif"
                  style={{ fontSize: 'clamp(20px, 3vw, 25px)', fontWeight: 700, color: '#f7f3eb' }}
                >
                  Ajwa &amp; Safawi Reserve
                </div>
              </div>
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(18, 14, 11, 0.88)',
                  border: '1px solid rgba(200, 162, 90, 0.45)',
                  color: '#dfc07f',
                  fontSize: 12.5,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                From ₹490
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exotic Crate-Inspired 4-Tile Category Quick-Jump Strip */}
      <div className="container" style={{ paddingBottom: 38 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 14,
          }}
        >
          {categoryTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.title}
                onClick={tile.action}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 14,
                  border: '1px solid rgba(200, 162, 90, 0.24)',
                  backgroundColor: 'rgba(26, 20, 16, 0.86)',
                  color: '#f7f3eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                  transition: 'border-color 150ms ease, transform 150ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#c8a25a';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(200, 162, 90, 0.24)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    backgroundColor: 'rgba(200, 162, 90, 0.14)',
                    border: '1px solid rgba(200, 162, 90, 0.35)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} color="#c8a25a" />
                </span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{tile.title}</div>
                  <div style={{ fontSize: 11.5, color: '#b6a898', marginTop: 2 }}>{tile.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
