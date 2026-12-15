import { ArrowRight, Award, Leaf, ShieldCheck, Truck } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface HeroProps {
  onExploreCategory: (cat: ProductCategory) => void;
}

export function Hero({ onExploreCategory }: HeroProps) {
  return (
    <section
      id="top"
      style={{
        background:
          'radial-gradient(circle at 82% 28%, rgba(212, 166, 74, 0.22) 0%, rgba(250, 247, 242, 0) 52%), linear-gradient(180deg, #f5eee1 0%, #faf7f2 100%)',
        borderBottom: '1px solid var(--border-warm)',
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: 52,
          paddingBottom: 56,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          alignItems: 'center',
          gap: 44,
        }}
      >
        {/* Left Editorial Copy */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: '#efe2c7',
              color: '#7c5514',
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '0.1em',
              marginBottom: 18,
            }}
          >
            NEW SEASON HARVEST • AL-MADINAH &amp; KASHMIR
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(42px, 5.2vw, 64px)',
              lineHeight: 1.04,
              fontWeight: 700,
              color: '#1f1510',
              letterSpacing: '-0.01em',
            }}
          >
            Pure Arabian Dates &amp;{' '}
            <span style={{ color: '#a8741e', fontStyle: 'italic' }}>Golden</span> Harvests.
          </h1>

          <p
            style={{
              marginTop: 18,
              marginBottom: 28,
              fontSize: 16,
              lineHeight: 1.65,
              color: '#5a4c42',
              maxWidth: 530,
            }}
          >
            Hand-sorted Ajwa &amp; Medjool dates, GI-certified Kashmiri Mongra saffron, and
            heirloom Mamra almonds—sealed in keepsake glass jars with zero added sugar and
            delivered across India.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              className="btn-gold"
              onClick={() => {
                onExploreCategory('Royal Dates');
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Shop Royal Dates <ArrowRight size={16} />
            </button>
            <button
              className="btn-outline"
              onClick={() => {
                onExploreCategory('Gift Hampers');
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Gift Hampers
            </button>
          </div>

          {/* Trust Bar */}
          <div
            style={{
              marginTop: 34,
              paddingTop: 22,
              borderTop: '1px solid var(--border-warm)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
              gap: 14,
            }}
          >
            {[
              { icon: Leaf, title: '100% Natural', sub: 'Zero glucose glaze' },
              { icon: Award, title: 'Farm-Direct', sub: 'Al-Madinah & Pampore' },
              { icon: Truck, title: 'Pan-India COD', sub: 'Dispatched in 24 hrs' },
              { icon: ShieldCheck, title: 'Sealed Glass Jars', sub: 'Moisture-locked fresh' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                  <Icon size={17} color="#a8741e" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: '#1f1510' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: '#736255' }}>{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Luxury Showcase Frame */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 24,
              overflow: 'hidden',
              background: 'linear-gradient(145deg, #2b1d14 0%, #4d321d 100%)',
              boxShadow: '0 28px 60px rgba(31, 21, 16, 0.18)',
              aspectRatio: '4 / 3.4',
            }}
          >
            <img
              src="/images/hero-dates.jpg"
              alt="Delicious Gold Royal Ajwa Dates and Kashmiri Saffron"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(20,12,8,0.05) 45%, rgba(20,12,8,0.78) 100%)',
              }}
            />

            {/* Floating Signature Harvest Callout */}
            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                right: 20,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 12,
                color: '#faf7f2',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    letterSpacing: '0.16em',
                    color: '#e5bd67',
                    fontWeight: 700,
                  }}
                >
                  SIGNATURE SELECTION
                </div>
                <div className="font-serif" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>
                  Medina Royal Ajwa — 500g Jar
                </div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(250, 247, 242, 0.96)',
                  color: '#1f1510',
                  padding: '8px 14px',
                  borderRadius: 12,
                  textAlign: 'right',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: 10, color: '#736255', textDecoration: 'line-through' }}>
                  ₹1,299
                </div>
                <div style={{ fontSize: 17, fontWeight: 800, color: '#9f701f' }}>₹1,050</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
