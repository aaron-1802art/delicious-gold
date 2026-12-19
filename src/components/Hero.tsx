import { ArrowDownRight, ShieldCheck, Sparkles, Truck } from 'lucide-react';

interface HeroProps {
  onShopCollection: () => void;
  onOpenBulk: () => void;
}

export function Hero({ onShopCollection, onOpenBulk }: HeroProps) {
  return (
    <section
      id="top"
      style={{
        background:
          'radial-gradient(circle at 76% 32%, rgba(200, 162, 90, 0.16) 0%, rgba(18, 14, 11, 0) 54%), linear-gradient(180deg, #120e0b 0%, #17120e 100%)',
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
              letterSpacing: '0.14em',
              marginBottom: 16,
            }}
          >
            <Sparkles size={12} /> AL-MADINAH HARVEST · CURATED FOR INDIA
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(38px, 5vw, 62px)',
              lineHeight: 1.04,
              fontWeight: 700,
              color: '#f7f3eb',
              letterSpacing: '-0.01em',
            }}
          >
            The Gold Standard of{' '}
            <span style={{ color: '#c8a25a', fontStyle: 'italic' }}>Arabian Dates</span>.
          </h1>

          <p
            style={{
              marginTop: 14,
              marginBottom: 24,
              fontSize: 'clamp(14.5px, 1.8vw, 16px)',
              lineHeight: 1.65,
              color: '#c2b5a6',
              maxWidth: 510,
            }}
          >
            Hand-graded Medina Ajwa &amp; Safawi Khajoor—naturally sweet, zero added sugar, and
            hygienically sealed for fresh Pan-India delivery.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button className="btn-gold" onClick={onShopCollection}>
              Shop Collection <ArrowDownRight size={16} />
            </button>
            <button className="btn-outline-gold" onClick={onOpenBulk}>
              Corporate &amp; Bulk Orders
            </button>
          </div>

          {/* Compact Trust Indicators */}
          <div
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid rgba(200, 162, 90, 0.16)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px 26px',
              fontSize: 12.5,
              color: '#d4c8b8',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <ShieldCheck size={15} color="#c8a25a" /> 100% Pure &amp; Unprocessed
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Truck size={15} color="#c8a25a" /> Cash on Delivery Pan-India
            </span>
          </div>
        </div>

        {/* Right Compact Luxury Image Showcase */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(200, 162, 90, 0.34)',
              boxShadow: '0 28px 60px rgba(0, 0, 0, 0.55)',
              aspectRatio: '4 / 3.1',
              backgroundColor: '#1a1410',
            }}
          >
            <img
              src="/images/hero-dates.jpg"
              alt="Delicious Gold Arabian Ajwa and Safawi Dates"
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
                  SINGLE-ORIGIN · AL-MADINAH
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
                  backgroundColor: 'rgba(18, 14, 11, 0.86)',
                  border: '1px solid rgba(200, 162, 90, 0.45)',
                  color: '#dfc07f',
                  fontSize: 12.5,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                From ₹1,050
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
