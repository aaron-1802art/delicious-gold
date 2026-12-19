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
          'radial-gradient(circle at 76% 36%, rgba(245, 158, 11, 0.22) 0%, rgba(84, 29, 45, 0.35) 35%, rgba(36, 11, 19, 0) 68%), linear-gradient(180deg, #240B13 0%, #3B1420 100%)',
        borderBottom: '1px solid rgba(234, 185, 77, 0.24)',
      }}
    >
      <div className="container hero-grid">
        {/* Left Copy */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: '#1F7A5C',
              color: '#FFF7EA',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.12em',
              marginBottom: 16,
              boxShadow: '0 6px 18px rgba(31, 122, 92, 0.32)',
            }}
          >
            <Sparkles size={12} /> AL-MADINAH ORIGIN · DIRECT TO INDIA
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(38px, 5vw, 60px)',
              lineHeight: 1.04,
              fontWeight: 700,
              color: '#FFF7EA',
              letterSpacing: '-0.01em',
            }}
          >
            Royal <span style={{ color: '#EAB94D', fontStyle: 'italic' }}>Ajwa &amp; Safawi</span>{' '}
            Arabian Dates.
          </h1>

          <p
            style={{
              marginTop: 14,
              marginBottom: 24,
              fontSize: 'clamp(14.5px, 1.8vw, 16px)',
              lineHeight: 1.65,
              color: '#E6CBB2',
              maxWidth: 510,
            }}
          >
            Hand-graded Medina Khajoor with luscious natural sweetness, zero added sugar, and
            hygienic sealed packaging—ready for daily wellness, festive gifting, and bulk orders.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button className="btn-gold" onClick={onShopCollection}>
              Shop Collection <ArrowDownRight size={16} />
            </button>
            <button className="btn-outline-gold" onClick={onOpenBulk}>
              Bulk &amp; Corporate Orders
            </button>
          </div>

          <div
            style={{
              marginTop: 26,
              paddingTop: 16,
              borderTop: '1px solid rgba(234, 185, 77, 0.2)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 24px',
              fontSize: 12.5,
              color: '#E6CBB2',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <ShieldCheck size={15} color="#1F7A5C" /> 100% Pure · Zero Syrup Glaze
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Truck size={15} color="#EAB94D" /> Free Shipping Above ₹1,499
            </span>
          </div>
        </div>

        {/* Right Jewel Spotlight Frame */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 24,
              overflow: 'hidden',
              background:
                'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.34) 0%, rgba(84, 29, 45, 0.6) 55%, #2B1018 100%)',
              border: '1px solid rgba(234, 185, 77, 0.48)',
              boxShadow: '0 26px 58px rgba(15, 4, 8, 0.6)',
              aspectRatio: '4 / 3.1',
            }}
          >
            <img
              src="/images/hero-dates.jpg"
              alt="Delicious Gold Ajwa and Safawi Dates"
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
                  'linear-gradient(180deg, rgba(36,11,19,0.06) 42%, rgba(36,11,19,0.88) 100%)',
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
                    fontSize: 10.5,
                    letterSpacing: '0.16em',
                    color: '#EAB94D',
                    fontWeight: 700,
                  }}
                >
                  HARVESTED IN AL-MADINAH
                </div>
                <div
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(20px, 3vw, 26px)',
                    fontWeight: 700,
                    color: '#FFF7EA',
                  }}
                >
                  Ajwa &amp; Safawi Reserve
                </div>
              </div>

              <span
                style={{
                  padding: '6px 13px',
                  borderRadius: 999,
                  backgroundColor: '#D62839',
                  color: '#FFF7EA',
                  fontSize: 12,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                From ₹1,050
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
