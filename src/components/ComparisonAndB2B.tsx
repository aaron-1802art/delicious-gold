import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Gift,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { BULK_TIERS, DATE_COMPARISON, TESTIMONIALS } from '../data/products';
import type { InquiryMode, PolicyKey, ProductCategory } from '../types/store';

interface ComparisonAndB2BProps {
  onAddById: (productId: string) => void;
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function ComparisonAndB2B({
  onAddById,
  onOpenInquiry,
  onSelectCategory,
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
      {/* Cream/Ivory Contrast Section: Date Comparison + Bulk Carton Pricing + B2B Banners */}
      <section
        style={{
          backgroundColor: '#f7f3eb',
          color: '#120e0b',
          padding: '64px 0',
          borderTop: '1px solid rgba(200, 162, 90, 0.25)',
          borderBottom: '1px solid rgba(200, 162, 90, 0.25)',
        }}
      >
        <div className="container">
          {/* Choose Your Date Comparison Card */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#9c7834',
                marginBottom: 6,
              }}
            >
              CURATED TASTING GUIDE
            </div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 'clamp(30px, 4vw, 42px)' }}>
              Choose Your Date: Ajwa vs. Safawi
            </h2>
            <p style={{ margin: '8px auto 0', maxWidth: 540, fontSize: 14.5, color: '#625448' }}>
              Compare our flagship Al-Madinah harvests across sweetness, texture, origin, and
              daily pairing before adding to cart.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 20,
              border: '1px solid rgba(18, 14, 11, 0.12)',
              boxShadow: '0 16px 40px rgba(18, 14, 11, 0.06)',
              overflow: 'hidden',
              marginBottom: 52,
            }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  minWidth: 520,
                  textAlign: 'left',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: '#120e0b', color: '#f7f3eb' }}>
                    <th
                      style={{
                        padding: '16px 20px',
                        fontSize: 12,
                        letterSpacing: '0.1em',
                        color: '#c8a25a',
                      }}
                    >
                      CHARACTERISTIC
                    </th>
                    <th
                      style={{
                        padding: '16px 20px',
                        fontFamily: 'var(--font-serif)',
                        fontSize: 22,
                      }}
                    >
                      Ajwa Dates (500g)
                    </th>
                    <th
                      style={{
                        padding: '16px 20px',
                        fontFamily: 'var(--font-serif)',
                        fontSize: 22,
                      }}
                    >
                      Safawi Dates (500g)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DATE_COMPARISON.map((row, idx) => (
                    <tr
                      key={row.attribute}
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#ffffff' : '#faf6ee',
                        borderBottom: '1px solid rgba(18, 14, 11, 0.08)',
                      }}
                    >
                      <td
                        style={{
                          padding: '15px 20px',
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: '#120e0b',
                        }}
                      >
                        {row.attribute}
                      </td>
                      <td style={{ padding: '15px 20px', fontSize: 13.5, color: '#473c33' }}>
                        {row.ajwa}
                      </td>
                      <td style={{ padding: '15px 20px', fontSize: 13.5, color: '#473c33' }}>
                        {row.safawi}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td style={{ padding: '15px 20px', fontSize: 13.5, fontWeight: 700 }}>
                      Quick Order
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <button
                        className="btn-gold"
                        style={{ padding: '9px 16px', fontSize: 12.5 }}
                        onClick={() => onAddById('ajwa-500g')}
                      >
                        Add Ajwa · ₹1,050
                      </button>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <button
                        className="btn-outline-dark"
                        style={{ padding: '9px 16px', fontSize: 12.5 }}
                        onClick={() => onAddById('safawi-500g')}
                      >
                        Add Safawi · ₹1,050
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Exotic Crate–Style Wholesale Carton Rate Table */}
          <div id="bulk-pricing" style={{ marginBottom: 44 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                marginBottom: 18,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    color: '#9c7834',
                    marginBottom: 4,
                  }}
                >
                  DIRECT IMPORTER B2B RATES
                </div>
                <h3 className="font-serif" style={{ margin: 0, fontSize: 'clamp(28px, 3.6vw, 36px)' }}>
                  Wholesale &amp; Bulk Carton Supply
                </h3>
              </div>
              <button
                className="btn-outline-dark"
                onClick={() => onOpenInquiry('wholesale')}
              >
                Request Custom Bulk Rate <ArrowRight size={15} />
              </button>
            </div>

            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 18,
                border: '1px solid rgba(18, 14, 11, 0.12)',
                overflow: 'hidden',
              }}
            >
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    minWidth: 560,
                    textAlign: 'left',
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: '#efe8da', color: '#120e0b' }}>
                      <th style={{ padding: '14px 18px', fontSize: 12, letterSpacing: '0.08em' }}>
                        VARIETY
                      </th>
                      <th style={{ padding: '14px 18px', fontSize: 12, letterSpacing: '0.08em' }}>
                        ORIGIN
                      </th>
                      <th style={{ padding: '14px 18px', fontSize: 12, letterSpacing: '0.08em' }}>
                        10 KG CARTON
                      </th>
                      <th style={{ padding: '14px 18px', fontSize: 12, letterSpacing: '0.08em' }}>
                        25 KG TRADER PACK
                      </th>
                      <th style={{ padding: '14px 18px', fontSize: 12, letterSpacing: '0.08em' }}>
                        100 KG+ PALLET
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {BULK_TIERS.map((tier, idx) => (
                      <tr
                        key={tier.variety}
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#ffffff' : '#faf6ee',
                          borderBottom: '1px solid rgba(18, 14, 11, 0.08)',
                        }}
                      >
                        <td style={{ padding: '14px 18px', fontWeight: 700, fontSize: 13.5 }}>
                          {tier.variety}
                        </td>
                        <td style={{ padding: '14px 18px', fontSize: 13, color: '#625448' }}>
                          {tier.origin}
                        </td>
                        <td style={{ padding: '14px 18px', fontWeight: 700, fontSize: 13.5 }}>
                          {tier.pack10kg}
                        </td>
                        <td
                          style={{
                            padding: '14px 18px',
                            fontWeight: 700,
                            fontSize: 13.5,
                            color: '#2f5e42',
                          }}
                        >
                          {tier.pack25kg}
                        </td>
                        <td style={{ padding: '14px 18px' }}>
                          <button
                            onClick={() => onOpenInquiry('wholesale')}
                            style={{
                              background: 'none',
                              border: '1px solid rgba(156, 120, 52, 0.45)',
                              borderRadius: 999,
                              padding: '5px 12px',
                              fontSize: 12,
                              fontWeight: 700,
                              color: '#9c7834',
                              cursor: 'pointer',
                            }}
                          >
                            {tier.pack100kg}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 2-Column B2B & Gifting Promo Banners */}
          <div id="b2b" className="b2b-grid">
            <div
              style={{
                background: 'linear-gradient(145deg, #120e0b 0%, #241b14 100%)',
                color: '#f7f3eb',
                borderRadius: 20,
                padding: '28px 26px',
                border: '1px solid rgba(200, 162, 90, 0.36)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    color: '#c8a25a',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    marginBottom: 10,
                  }}
                >
                  <Gift size={15} /> BESPOKE HAMPER CONCIERGE
                </div>
                <h3 className="font-serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12 }}>
                  Corporate &amp; Festive Gifting
                </h3>
                <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: '#c4b7a7' }}>
                  Custom gold-foil sleeves, personalized greeting cards, and priority Pan-India
                  delivery for Eid, Diwali, weddings, and executive teams.
                </p>
              </div>
              <div>
                <button className="btn-gold" onClick={() => onOpenInquiry('corporate')}>
                  Inquire on WhatsApp / Form <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#efe8da',
                color: '#120e0b',
                borderRadius: 20,
                padding: '28px 26px',
                border: '1px solid rgba(18, 14, 11, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    color: '#9c7834',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    marginBottom: 10,
                  }}
                >
                  <Building2 size={15} /> RETAIL &amp; HORECA SUPPLY
                </div>
                <h3 className="font-serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12 }}>
                  Wholesale &amp; Bulk Supply
                </h3>
                <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: '#5b4d41' }}>
                  Direct importer pricing on 10kg to 500kg+ cartons of Grade-A Medina Ajwa,
                  Safawi, Medjool, and Kimia dates for gourmet stores and distributors.
                </p>
              </div>
              <div>
                <button className="btn-outline-dark" onClick={() => onOpenInquiry('wholesale')}>
                  Request Wholesale Quote <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark TrustElite Strip & Customer Testimonials */}
      <section style={{ backgroundColor: '#120e0b', padding: '58px 0' }}>
        <div className="container">
          {/* TrustElite Certification Banner */}
          <div
            style={{
              backgroundColor: '#1a1410',
              border: '1px solid rgba(200, 162, 90, 0.34)',
              borderRadius: 16,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
              marginBottom: 26,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Award size={26} color="#c8a25a" />
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: '#f7f3eb' }}>
                  TrustElite &amp; FSSAI Certified Quality Assurance
                </div>
                <div style={{ fontSize: 12.5, color: '#b6a898' }}>
                  Cold-chain imported batches with zero artificial glucose syrup or chemical polish.
                </div>
              </div>
            </div>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(47, 94, 66, 0.35)',
                border: '1px solid rgba(74, 222, 128, 0.45)',
                color: '#bbf7d0',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              4.9 / 5 Verified Buyer Rating
            </span>
          </div>

          {/* 3 Trust Pillars */}
          <div className="trust-grid" style={{ marginBottom: 52 }}>
            {[
              {
                icon: ShieldCheck,
                title: 'Quality Checked',
                desc: 'Every Medina batch is hand-graded for softness, moisture balance, and zero artificial glaze.',
              },
              {
                icon: PackageCheck,
                title: 'Hygienic Packaging',
                desc: 'Food-grade airtight packs sealed inside dust-free facilities for long-lasting freshness.',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                desc: '24-hour dispatch across 18,000+ Indian PIN codes with Cash on Delivery support.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: '#1a1410',
                    border: '1px solid rgba(200, 162, 90, 0.22)',
                    borderRadius: 16,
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
                      backgroundColor: 'rgba(200, 162, 90, 0.12)',
                      border: '1px solid rgba(200, 162, 90, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color="#c8a25a" />
                  </div>
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: '#f7f3eb' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.55, color: '#b6a898', marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Customer Testimonials Strip */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#c8a25a',
                marginBottom: 6,
              }}
            >
              CUSTOMER REVIEWS
            </div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 'clamp(28px, 4vw, 38px)' }}>
              Loved Across India
            </h2>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                style={{
                  backgroundColor: '#1a1410',
                  border: '1px solid rgba(200, 162, 90, 0.2)',
                  borderRadius: 16,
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
                      <Star key={i} size={14} fill="#c8a25a" color="#c8a25a" />
                    ))}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#e5dac8' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#f7f3eb' }}>
                    {t.name}{' '}
                    <span style={{ fontWeight: 500, color: '#9c8e7f' }}>· {t.city}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: '#c8a25a', marginTop: 2 }}>{t.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exotic Crate–Style Structured Footer with Policies, Categories & Newsletter */}
      <footer
        id="contact"
        style={{
          backgroundColor: '#0c0907',
          borderTop: '1px solid rgba(200, 162, 90, 0.22)',
          padding: '48px 0 28px',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 28,
            paddingBottom: 32,
            borderBottom: '1px solid rgba(200, 162, 90, 0.14)',
          }}
        >
          <div>
            <div
              className="font-serif"
              style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.08em', color: '#f7f3eb' }}
            >
              DELICIOUS GOLD
            </div>
            <p style={{ margin: '10px 0 14px', fontSize: 13, lineHeight: 1.6, color: '#b6a898' }}>
              Authentic Arabian Ajwa, Safawi &amp; Medjool dates and dry fruits packed hygienically
              for retail homes and wholesale buyers across India.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                color: '#d4c8b8',
                marginBottom: 14,
              }}
            >
              <MapPin size={14} color="#c8a25a" /> Mumbai &amp; New Delhi Cold-Chain Hubs
            </div>
            <div>
              <button
                className="btn-outline-gold"
                style={{ padding: '8px 16px', fontSize: 12.5 }}
                onClick={() => onOpenInquiry('contact')}
              >
                WhatsApp &amp; Bulk Desk
              </button>
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#c8a25a',
                marginBottom: 12,
              }}
            >
              CATEGORIES
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 8,
                fontSize: 13,
                color: '#d4c8b8',
              }}
            >
              {(
                [
                  ['Arabian Dates', 'Arabian Dates'],
                  ['Dry Fruits & Anjeer', 'Dry Fruits & Anjeer'],
                  ['Combos & Hampers', 'Combos & Hampers'],
                ] as Array<[string, ProductCategory]>
              ).map(([label, cat]) => (
                <li key={label}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat);
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={footerLinkBtnStyle}
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <a href="#bulk-pricing" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Wholesale Carton Rates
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
                color: '#c8a25a',
                marginBottom: 12,
              }}
            >
              POLICIES &amp; SERVICE
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 8,
                fontSize: 13,
                color: '#d4c8b8',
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
                  Return &amp; Freshness Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('shipping')} style={footerLinkBtnStyle}>
                  Shipping &amp; COD Policy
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
                color: '#c8a25a',
                marginBottom: 10,
              }}
            >
              HARVEST NEWSLETTER
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#b6a898', lineHeight: 1.5 }}>
              Get notified when fresh Medina Ajwa batches &amp; festive combo boxes restock.
            </p>
            {subscribed ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 14px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(47, 94, 66, 0.35)',
                  border: '1px solid #4ade80',
                  color: '#dcfce7',
                  fontSize: 13,
                }}
              >
                <CheckCircle2 size={16} /> Subscribed to harvest alerts.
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
                    border: '1px solid rgba(200, 162, 90, 0.35)',
                    backgroundColor: '#1a1410',
                    color: '#f7f3eb',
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
            color: '#8f8274',
          }}
        >
          <span>© {new Date().getFullYear()} Delicious Gold India. All rights reserved.</span>
          <span>care@deliciousgold.in · +91 98200 00000 · Pan-India Delivery</span>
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
