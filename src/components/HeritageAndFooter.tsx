import { useState } from 'react';
import { Gift, Mail, MapPin, Phone, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';

export function HeritageAndFooter() {
  const [corpEmail, setCorpEmail] = useState('');
  const [corpSent, setCorpSent] = useState(false);

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpEmail.trim()) return;
    setCorpSent(true);
    setCorpEmail('');
  };

  return (
    <>
      {/* Harvest Heritage Story */}
      <section
        id="heritage"
        style={{
          backgroundColor: '#1f1510',
          color: '#faf7f2',
          padding: '64px 0',
          marginTop: 56,
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 40,
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#e5bd67',
                marginBottom: 10,
              }}
            >
              OUR SOURCING PROMISE
            </div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 40, lineHeight: 1.1 }}>
              From Medina Palm Groves to Your Family Table.
            </h2>
            <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.7, color: '#d7c9b6' }}>
              Most commercial dates sit in warm warehouses for months or receive artificial
              glucose dips for shine. Delicious Gold works directly with Medina, Jordan Valley,
              and Pampore growers—cold-storing each harvest and sealing small batches into airtight
              golden-lidded glass jars.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16,
                marginTop: 26,
                paddingTop: 22,
                borderTop: '1px solid rgba(229, 189, 103, 0.22)',
              }}
            >
              <div>
                <div className="font-serif" style={{ fontSize: 32, fontWeight: 700, color: '#e5bd67' }}>
                  48 hrs
                </div>
                <div style={{ fontSize: 12, color: '#d7c9b6' }}>Batch-to-jar sealing</div>
              </div>
              <div>
                <div className="font-serif" style={{ fontSize: 32, fontWeight: 700, color: '#e5bd67' }}>
                  0%
                </div>
                <div style={{ fontSize: 12, color: '#d7c9b6' }}>Added sugar or glaze</div>
              </div>
              <div>
                <div className="font-serif" style={{ fontSize: 32, fontWeight: 700, color: '#e5bd67' }}>
                  18,000+
                </div>
                <div style={{ fontSize: 12, color: '#d7c9b6' }}>PIN codes served</div>
              </div>
            </div>
          </div>

          {/* Festive & Corporate Gifting Card */}
          <div
            style={{
              backgroundColor: '#2a1d16',
              border: '1px solid rgba(229, 189, 103, 0.28)',
              borderRadius: 20,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Gift size={22} color="#e5bd67" />
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#e5bd67',
                }}
              >
                WEDDINGS &amp; CORPORATE GIFTING
              </span>
            </div>
            <h3 className="font-serif" style={{ margin: '0 0 10px', fontSize: 28 }}>
              Bespoke Gold-Foiled Hampers
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, lineHeight: 1.6, color: '#d7c9b6' }}>
              Planning Eid, Diwali, or wedding hampers for 20 to 2,000 guests? Request our
              wholesale &amp; custom monogram catalogue with priority pan-India courier dispatch.
            </p>
            {corpSent ? (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(39, 83, 59, 0.45)',
                  border: '1px solid #4ade80',
                  fontSize: 13,
                  color: '#dcfce7',
                }}
              >
                Thank you! Our gifting concierge will send the Delicious Gold 2026 lookbook shortly.
              </div>
            ) : (
              <form onSubmit={handleBulkSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="email"
                  required
                  value={corpEmail}
                  onChange={(e) => setCorpEmail(e.target.value)}
                  placeholder="Enter your work or personal email"
                  style={{
                    flex: 1,
                    minWidth: 200,
                    padding: '11px 14px',
                    borderRadius: 999,
                    border: '1px solid rgba(229, 189, 103, 0.35)',
                    backgroundColor: '#1a110c',
                    color: '#faf7f2',
                    fontSize: 13,
                    outline: 'none',
                  }}
                />
                <button type="submit" className="btn-gold">
                  Request Catalogue
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section style={{ padding: '56px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#9f701f',
                marginBottom: 6,
              }}
            >
              TRUSTED ACROSS INDIA
            </div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 36 }}>
              Loved by Connoisseurs &amp; Families
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-warm)',
                  borderRadius: 16,
                  padding: 22,
                }}
              >
                <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="#d4a64a" color="#d4a64a" />
                  ))}
                </div>
                <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.6, color: '#3e322a' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1f1510' }}>
                  {t.name} <span style={{ fontWeight: 500, color: '#8a7a6e' }}>• {t.city}</span>
                </div>
                <div style={{ fontSize: 11.5, color: '#9f701f', marginTop: 2 }}>
                  Verified Purchase: {t.product}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#f2ebe0',
          borderTop: '1px solid var(--border-warm)',
          padding: '40px 0 28px',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 28,
            paddingBottom: 28,
            borderBottom: '1px solid var(--border-warm)',
          }}
        >
          <div>
            <div className="font-serif" style={{ fontSize: 24, fontWeight: 700, color: '#1f1510' }}>
              DELICIOUS GOLD
            </div>
            <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.6, color: '#5a4c42' }}>
              Purveyors of authentic Al-Madinah Ajwa &amp; Medjool dates, GI-tagged saffron, and
              luxury dry fruit hampers across India.
            </p>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 10 }}>
              PROMISE
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', fontSize: 13, color: '#5a4c42', display: 'grid', gap: 6 }}>
              <li>100% Natural &amp; Unprocessed</li>
              <li>Cash on Delivery Available</li>
              <li>Free Shipping Over ₹1,499</li>
              <li>Promo Codes: GOLD10 • WELCOME150</li>
            </ul>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 10 }}>
              CONCIERGE &amp; ORDERS
            </div>
            <div style={{ display: 'grid', gap: 7, fontSize: 13, color: '#5a4c42' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Mail size={14} color="#9f701f" /> care@deliciousgold.in
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Phone size={14} color="#9f701f" /> +91 98200 00000 (Mon–Sat)
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={14} color="#9f701f" /> Mumbai &amp; New Delhi Dispatch Hubs
              </span>
            </div>
          </div>
        </div>

        <div
          className="container"
          style={{
            paddingTop: 18,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 12,
            color: '#736255',
          }}
        >
          <span>© {new Date().getFullYear()} Delicious Gold Foods India. All rights reserved.</span>
          <span>Crafted for Royal Harvests &amp; Festive Gifting</span>
        </div>
      </footer>
    </>
  );
}
