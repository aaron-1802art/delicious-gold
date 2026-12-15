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
      <div className="container hero-grid">
        {/* Left Editorial Copy */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 13px',
              borderRadius: 999,
              backgroundColor: '#efe2c7',
              color: '#7c5514',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.09em',
              marginBottom: 14,
            }}
          >
            NEW SEASON HARVEST • AL-MADINAH &amp; KASHMIR
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(34px, 5.2vw, 64px)',
              lineHeight: 1.05,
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
              marginTop: 14,
              marginBottom: 24,
              fontSize: 'clamp(14.5px, 2vw, 16px)',
              lineHeight: 1.6,
              color: '#5a4c42',
              maxWidth: 530,
            }}
          >
            Hand-sorted Ajwa &amp; Medjool dates, GI-certified Kashmiri Mongra saffron, and
            heirloom Mamra almonds—sealed in keepsake glass jars with zero added sugar and
            delivered across India.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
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
            className="hero-trust-grid"
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid var(--border-warm)',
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
                <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Icon size={16} color="#a8741e" style={{ marginTop: 2, flexShrink: 0 }} />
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
              borderRadius: 20,
              overflow: 'hidden',
              background: 'linear-gradient(145deg, #2b1d14 0%, #4d321d 100%)',
              boxShadow: '0 24px 52px rgba(31, 21, 16, 0.16)',
              aspectRatio: '4 / 3.2',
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
                  'linear-gradient(180deg, rgba(20,12,8,0.05) 45%, rgba(20,12,8,0.82) 100%)',
              }}
            />

            {/* Floating Signature Harvest Callout */}
            <div
              style={{
                position: 'absolute',
                bottom: 14,
                left: 14,
                right: 14,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 10,
                color: '#faf7f2',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.15em',
                    color: '#e5bd67',
                    fontWeight: 700,
                  }}
                >
                  SIGNATURE SELECTION
                </div>
                <div
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(19px, 3.6vw, 26px)',
                    fontWeight: 700,
                    lineHeight: 1.12,
                  }}
                >
                  Medina Royal Ajwa — 500g Jar
                </div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(250, 247, 242, 0.96)',
                  color: '#1f1510',
                  padding: '7px 12px',
                  borderRadius: 12,
                  textAlign: 'right',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: 10, color: '#736255', textDecoration: 'line-through' }}>
                  ₹1,299
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#9f701f' }}>₹1,050</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
