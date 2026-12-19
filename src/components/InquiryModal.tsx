import { useState } from 'react';
import { Bell, CheckCircle2, MessageCircle, X } from 'lucide-react';
import type { InquiryMode, Product } from '../types/store';

interface InquiryModalProps {
  mode: InquiryMode | null;
  notifyProduct: Product | null;
  onClose: () => void;
}

export function InquiryModal({ mode, notifyProduct, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [volume, setVolume] = useState('25 – 100 Packs');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isNotify = mode === 'notify';
  const title =
    mode === 'corporate'
      ? 'Festive & Corporate Gifting'
      : mode === 'wholesale'
        ? 'Wholesale & Bulk Supply'
        : isNotify
          ? `Restock Alert: ${notifyProduct?.name ?? 'Ajwa Combo (1kg)'}`
          : 'Delicious Gold Concierge';

  const subtitle =
    mode === 'corporate'
      ? 'Share your pack quantity and gifting timeline—our concierge responds within 2 hours.'
      : mode === 'wholesale'
        ? 'Direct carton pricing for gourmet stores, hotels, and bulk distributors across India.'
        : isNotify
          ? 'Enter your WhatsApp number or email to get priority access when the next batch arrives.'
          : 'Questions about orders, PIN code delivery, or corporate packs? Message us directly.';

  const whatsappText = encodeURIComponent(
    isNotify
      ? `Hi Delicious Gold, please notify me when ${notifyProduct?.name ?? 'Ajwa Dates Combo (1kg)'} is back in stock. Contact: ${contact || 'N/A'}`
      : `Hi Delicious Gold! Inquiry (${title}) from ${name || 'Customer'} (${contact || 'N/A'}). Volume: ${volume}. ${notes}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setNotes('');
    onClose();
  };

  return (
    <div
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(18, 4, 9, 0.78)',
        backdropFilter: 'blur(6px)',
        zIndex: 85,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
          border: '1px solid rgba(234, 185, 77, 0.45)',
          borderRadius: 22,
          padding: 26,
          color: '#FFF7EA',
          position: 'relative',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.65)',
        }}
      >
        <button
          onClick={handleClose}
          aria-label="Close inquiry modal"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1px solid rgba(234, 185, 77, 0.35)',
            backgroundColor: '#240B13',
            color: '#FFF7EA',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '16px 6px' }}>
            <CheckCircle2 size={46} color="#6EE7B7" style={{ marginBottom: 10 }} />
            <h3 className="font-serif" style={{ margin: '0 0 8px', fontSize: 30 }}>
              {isNotify ? "You're on the Priority List" : 'Inquiry Received'}
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 13.5, lineHeight: 1.6, color: '#E6CBB2' }}>
              {isNotify
                ? `We'll notify ${contact} as soon as ${notifyProduct?.name ?? 'Ajwa Dates Combo (1kg)'} is back in stock.`
                : `Thank you${name ? `, ${name}` : ''}. Our Delicious Gold desk will reach out on ${contact} shortly.`}
            </p>
            <button className="btn-gold" onClick={handleClose}>
              Back to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  color: '#EAB94D',
                  marginBottom: 4,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {isNotify ? <Bell size={12} /> : <MessageCircle size={12} />}
                {isNotify ? 'RESTOCK ALERT' : 'WHATSAPP & B2B DESK'}
              </div>
              <h3 className="font-serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.1 }}>
                {title}
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.55, color: '#E6CBB2' }}>
                {subtitle}
              </p>
            </div>

            {!isNotify && (
              <input
                type="text"
                placeholder="Your Name / Company"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={jewelInputStyle}
              />
            )}

            <input
              type="text"
              required
              placeholder={
                isNotify
                  ? 'WhatsApp Number or Email Address *'
                  : 'WhatsApp Number or Email *'
              }
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              style={jewelInputStyle}
            />

            {!isNotify && (
              <>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  style={jewelInputStyle}
                >
                  <option value="10 – 25 Packs">10 – 25 Packs (Family / Small Event)</option>
                  <option value="25 – 100 Packs">25 – 100 Packs (Corporate / Wedding)</option>
                  <option value="100 – 500+ kg">100 – 500+ kg (Wholesale Cartons)</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="Preferred packs (Ajwa / Safawi / Combo) & city"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{ ...jewelInputStyle, resize: 'vertical' }}
                />
              </>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 4 }}>
              <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                {isNotify ? 'Notify Me on Restock' : 'Submit Inquiry'}
              </button>

              {!isNotify && (
                <a
                  href={`https://wa.me/919820000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                  style={{ width: '100%', textDecoration: 'none' }}
                >
                  <MessageCircle size={15} color="#EAB94D" /> Chat Directly on WhatsApp
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const jewelInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 13px',
  borderRadius: 10,
  border: '1px solid rgba(234, 185, 77, 0.34)',
  backgroundColor: '#240B13',
  color: '#FFF7EA',
  fontSize: 13.5,
  outline: 'none',
  fontFamily: 'inherit',
};
