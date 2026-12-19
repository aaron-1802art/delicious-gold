import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Gift,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { SIGNATURE_PRODUCTS, SUPPLY_CITIES, TESTIMONIALS } from '../data/products';
import type { InquiryMode, PillTone, PolicyKey, Product } from '../types/store';

interface ComparisonAndB2BProps {
  isProductInStock: (product: Product) => boolean;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

const PILL_COLORS: Record<PillTone, { bg: string; text: string }> = {
  emerald: { bg: '#1F7A5C', text: '#FFF7EA' },
  gold: { bg: '#EAB94D', text: '#240B13' },
  crimson: { bg: '#D62839', text: '#FFF7EA' },
};

export function ComparisonAndB2B({
  isProductInStock,
  onAddToCart,
  onNotifyMe,
  onOpenInquiry,
  onOpenPolicy,
}: ComparisonAndB2BProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 3-Column Date Comparison Strip + 2-Column Jewel B2B Promo Banners */}
      <section
        style={{
          background: 'linear-gradient(180deg, #3B1420 0%, #240B13 100%)',
          padding: '62px 0',
          borderTop: '1px solid rgba(234, 185, 77, 0.22)',
          borderBottom: '1px solid rgba(234, 185, 77, 0.22)',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(31, 122, 92, 0.28)',
                border: '1px solid rgba(31, 122, 92, 0.65)',
                color: '#FFF7EA',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                marginBottom: 10,
              }}
            >
              COMPARE OUR MEDINA HARVESTS
            </div>
            <h2
              className="font-serif"
              style={{ margin: 0, fontSize: 'clamp(30px, 4vw, 42px)', color: '#FFF7EA' }}
            >
              Ajwa vs. Safawi vs. Twin Pack Combo
            </h2>
            <p style={{ margin: '8px auto 0', maxWidth: 540, fontSize: 14.5, color: '#E6CBB2' }}>
              Compare taste, texture, and ideal pairing at a glance before choosing your pack.
            </p>
          </div>

          {/* 3-Column Date Comparison Strip */}
          <div className="comparison-grid" style={{ marginBottom: 44 }}>
            {SIGNATURE_PRODUCTS.map((prod) => {
              const badge = PILL_COLORS[prod.pillTone];
              const inStock = isProductInStock(prod);
              return (
                <div
                  key={prod.id}
                  style={{
                    background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
                    border: '1px solid rgba(234, 185, 77, 0.32)',
                    borderRadius: 20,
                    padding: '24px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    boxShadow: '0 16px 36px rgba(15, 4, 8, 0.42)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        padding: '4px 11px',
                        borderRadius: 999,
                        backgroundColor: badge.bg,
                        color: badge.text,
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {prod.pillText}
                    </span>
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#EAB94D' }}>
                      ₹{prod.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <h3
                    className="font-serif"
                    style={{ margin: 0, fontSize: 26, color: '#FFF7EA', lineHeight: 1.12 }}
                  >
                    {prod.name}
                  </h3>

                  <div
                    style={{
                      display: 'grid',
                      gap: 10,
                      paddingTop: 10,
                      borderTop: '1px solid rgba(234, 185, 77, 0.18)',
                      fontSize: 13,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 10.5, color: '#EAB94D', fontWeight: 700, letterSpacing: '0.1em' }}>
                        TASTE
                      </div>
                      <div style={{ color: '#FFF7EA', marginTop: 2 }}>{prod.tasteProfile}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10.5, color: '#EAB94D', fontWeight: 700, letterSpacing: '0.1em' }}>
                        TEXTURE
                      </div>
                      <div style={{ color: '#FFF7EA', marginTop: 2 }}>{prod.textureProfile}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10.5, color: '#EAB94D', fontWeight: 700, letterSpacing: '0.1em' }}>
                        BEST FOR
                      </div>
                      <div style={{ color: '#E6CBB2', marginTop: 2 }}>{prod.bestFor}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    {inStock ? (
                      <button
                        className="btn-gold"
                        style={{ width: '100%', padding: '10px 16px' }}
                        onClick={() => onAddToCart(prod)}
                      >
                        Add {prod.weight} · ₹{prod.price.toLocaleString('en-IN')}
                      </button>
                    ) : (
                      <button
                        className="btn-outline-gold"
                        style={{ width: '100%', padding: '10px 16px' }}
                        onClick={() => onNotifyMe(prod)}
                      >
                        Notify Me on Restock
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2-Column Jewel-Toned B2B Promo Banners */}
          <div id="b2b" className="b2b-grid">
            <div
              style={{
                background: 'linear-gradient(150deg, #7F182A 0%, #380D17 100%)',
                border: '1px solid rgba(234, 185, 77, 0.42)',
                borderRadius: 22,
                padding: '30px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
                boxShadow: '0 18px 40px rgba(15, 4, 8, 0.45)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 11px',
                    borderRadius: 999,
                    backgroundColor: '#D62839',
                    color: '#FFF7EA',
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    marginBottom: 12,
                  }}
                >
                  <Gift size={13} /> BESPOKE GIFTING DESK
                </div>
                <h3
                  className="font-serif"
                  style={{ margin: 0, fontSize: 32, lineHeight: 1.1, color: '#FFF7EA' }}
                >
                  Festive &amp; Corporate Gifting
                </h3>
                <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: '#E6CBB2' }}>
                  Gold-foiled sleeves, custom greeting notes, and priority dispatch for Diwali,
                  Eid, weddings, and executive teams across India.
                </p>
              </div>
              <div>
                <button className="btn-gold" onClick={() => onOpenInquiry('corporate')}>
                  Request Gifting Quote <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(150deg, #1F7A5C 0%, #124634 100%)',
                border: '1px solid rgba(234, 185, 77, 0.42)',
                borderRadius: 22,
                padding: '30px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
                boxShadow: '0 18px 40px rgba(15, 4, 8, 0.45)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 11px',
                    borderRadius: 999,
                    backgroundColor: '#EAB94D',
                    color: '#240B13',
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    marginBottom: 12,
                  }}
                >
                  <Building2 size={13} /> DIRECT B2B IMPORTER
                </div>
                <h3
                  className="font-serif"
                  style={{ margin: 0, fontSize: 32, lineHeight: 1.1, color: '#FFF7EA' }}
                >
                  Wholesale &amp; Bulk Supply
                </h3>
                <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: '#FFF7EA', opacity: 0.9 }}>
                  Carton pricing on 10kg to 500kg+ lots of Medina Ajwa &amp; Safawi dates for
                  gourmet stores, hotels, and regional distributors.
                </p>
              </div>
              <div>
                <button
                  className="btn-gold"
                  onClick={() => onOpenInquiry('wholesale')}
                >
                  Get Wholesale Rates <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Badges, Testimonials & Supply-Network City Strip */}
      <section style={{ backgroundColor: '#240B13', padding: '58px 0' }}>
        <div className="container">
          <div className="trust-grid" style={{ marginBottom: 48 }}>
            {[
              {
                icon: ShieldCheck,
                title: 'Quality Checked',
                desc: 'Hand-graded Medina batches inspected for softness, purity, and zero artificial glaze.',
                accent: '#1F7A5C',
              },
              {
                icon: PackageCheck,
                title: 'Hygienic Packaging',
                desc: 'Food-grade airtight packs sealed inside dust-free cold storage facilities.',
                accent: '#EAB94D',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                desc: '24-hour dispatch across India with Cash on Delivery and cushioned transit wrap.',
                accent: '#D62839',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
                    border: '1px solid rgba(234, 185, 77, 0.25)',
                    borderRadius: 18,
                    padding: '22px 20px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      backgroundColor: item.accent,
                      color: item.accent === '#EAB94D' ? '#240B13' : '#FFF7EA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#FFF7EA' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.55, color: '#E6CBB2', marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Testimonials */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#EAB94D',
                marginBottom: 6,
              }}
            >
              VERIFIED SOCIAL PROOF
            </div>
            <h2
              className="font-serif"
              style={{ margin: 0, fontSize: 'clamp(28px, 4vw, 38px)', color: '#FFF7EA' }}
            >
              Loved by Families &amp; Corporate Buyers
            </h2>
          </div>

          <div className="testimonials-grid" style={{ marginBottom: 44 }}>
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                style={{
                  background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
                  border: '1px solid rgba(234, 185, 77, 0.24)',
                  borderRadius: 18,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#FFF7EA' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#FFF7EA' }}>
                    {t.name}{' '}
                    <span style={{ fontWeight: 500, color: '#E6CBB2' }}>· {t.city}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: '#EAB94D', marginTop: 2 }}>{t.tag}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Pan-India Supply-Network City Strip */}
          <div
            style={{
              background: 'linear-gradient(90deg, #3B1420 0%, #541D2D 50%, #3B1420 100%)',
              border: '1px solid rgba(234, 185, 77, 0.3)',
              borderRadius: 16,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#EAB94D',
              }}
            >
              <MapPin size={15} /> PAN-INDIA EXPRESS NETWORK:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SUPPLY_CITIES.map((city) => (
                <span
                  key={city}
                  style={{
                    padding: '4px 11px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(36, 11, 19, 0.72)',
                    border: '1px solid rgba(234, 185, 77, 0.24)',
                    color: '#FFF7EA',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Jewel Footer with Newsletter Signup */}
      <footer
        id="contact"
        style={{
          backgroundColor: '#19070D',
          borderTop: '1px solid rgba(234, 185, 77, 0.26)',
          padding: '48px 0 28px',
        }}
      >
        <div
          className="container footer-grid"
          style={{
            paddingBottom: 30,
            borderBottom: '1px solid rgba(234, 185, 77, 0.16)',
          }}
        >
          <div>
            <div
              className="font-serif"
              style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.08em', color: '#FFF7EA' }}
            >
              DELICIOUS GOLD
            </div>
            <p style={{ margin: '10px 0 16px', fontSize: 13.5, lineHeight: 1.6, color: '#E6CBB2' }}>
              Premium Al-Madinah Ajwa &amp; Safawi dates, packed hygienically in India for daily
              wellness, festive hampers, and bulk supply.
            </p>
            <button
              className="btn-outline-gold"
              style={{ padding: '8px 16px', fontSize: 12.5 }}
              onClick={() => onOpenInquiry('contact')}
            >
              WhatsApp &amp; Bulk Desk
            </button>
          </div>

          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#EAB94D',
                marginBottom: 12,
              }}
            >
              SHOP &amp; BULK
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 8,
                fontSize: 13.5,
                color: '#E6CBB2',
              }}
            >
              <li>
                <a href="#collection" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Ajwa Dates (500g)
                </a>
              </li>
              <li>
                <a href="#collection" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Safawi Dates (500g)
                </a>
              </li>
              <li>
                <a href="#collection" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Ajwa Combo (1kg)
                </a>
              </li>
              <li>
                <a href="#b2b" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Wholesale &amp; Corporate
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#EAB94D',
                marginBottom: 12,
              }}
            >
              POLICIES
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 8,
                fontSize: 13.5,
                color: '#E6CBB2',
              }}
            >
              <li>
                <button onClick={() => onOpenPolicy('privacy')} style={footerLinkBtnStyle}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('terms')} style={footerLinkBtnStyle}>
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('refund')} style={footerLinkBtnStyle}>
                  Freshness &amp; Returns
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('shipping')} style={footerLinkBtnStyle}>
                  Pan-India Shipping
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#EAB94D',
                marginBottom: 10,
              }}
            >
              HARVEST NEWSLETTER
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#E6CBB2', lineHeight: 1.5 }}>
              Get restock alerts on Ajwa Combo packs &amp; festive corporate releases.
            </p>
            {subscribed ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 14px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(31, 122, 92, 0.35)',
                  border: '1px solid #1F7A5C',
                  color: '#FFF7EA',
                  fontSize: 13,
                }}
              >
                <CheckCircle2 size={16} color="#EAB94D" /> Subscribed to Delicious Gold alerts.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    flex: '1 1 160px',
                    minWidth: 0,
                    padding: '10px 14px',
                    borderRadius: 999,
                    border: '1px solid rgba(234, 185, 77, 0.4)',
                    backgroundColor: '#3B1420',
                    color: '#FFF7EA',
                    fontSize: 13,
                    outline: 'none',
                  }}
                />
                <button type="submit" className="btn-gold" style={{ padding: '10px 18px' }}>
                  Join
                </button>
              </form>
            )}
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
            color: '#E6CBB2',
            opacity: 0.78,
          }}
        >
          <span>© {new Date().getFullYear()} Delicious Gold India. All rights reserved.</span>
          <span>care@deliciousgold.in · +91 98200 00000</span>
        </div>
      </footer>
    </>
  );
}

const footerLinkBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  padding: 0,
  color: 'inherit',
  fontSize: 'inherit',
  cursor: 'pointer',
  textAlign: 'left',
};
