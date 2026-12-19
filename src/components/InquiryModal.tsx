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
      ? 'Corporate & Festive Gifting'
      : mode === 'wholesale'
        ? 'Wholesale & Bulk Supply'
        : isNotify
          ? `Restock Alert: ${notifyProduct?.name ?? 'Ajwa Combo (1kg)'}`
          : 'Delicious Gold Concierge';

  const subtitle =
    mode === 'corporate'
      ? 'Share your hamper count and branding preferences—our gifting desk responds within 2 hours.'
      : mode === 'wholesale'
        ? 'Direct carton rates for gourmet retailers, hotels, and distributors across India.'
        : isNotify
          ? 'Enter your WhatsApp number or email to get first access when the next Medina batch lands.'
          : 'Questions about your order, delivery PIN code, or bulk packs? Reach us directly.';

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
        backgroundColor: 'rgba(10, 7, 5, 0.76)',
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
          backgroundColor: '#1a1410',
          border: '1px solid rgba(200, 162, 90, 0.42)',
          borderRadius: 20,
          padding: 26,
          color: '#f7f3eb',
          position: 'relative',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.6)',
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
            border: '1px solid rgba(200, 162, 90, 0.3)',
            backgroundColor: '#120e0b',
            color: '#f7f3eb',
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
            <CheckCircle2 size={46} color="#4ade80" style={{ marginBottom: 10 }} />
            <h3 className="font-serif" style={{ margin: '0 0 8px', fontSize: 30 }}>
              {isNotify ? "You're on the Priority List" : 'Inquiry Received'}
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 13.5, lineHeight: 1.6, color: '#c4b7a7' }}>
              {isNotify
                ? `We'll alert ${contact} the moment ${notifyProduct?.name ?? 'Ajwa Dates Combo (1kg)'} is restocked.`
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
                  color: '#c8a25a',
                  marginBottom: 4,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {isNotify ? <Bell size={12} /> : <MessageCircle size={12} />}
                {isNotify ? 'RESTOCK NOTIFICATION' : 'DIRECT WHATSAPP & B2B DESK'}
              </div>
              <h3 className="font-serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.1 }}>
                {title}
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.55, color: '#b6a898' }}>
                {subtitle}
              </p>
            </div>

            {!isNotify && (
              <input
                type="text"
                placeholder="Your Name / Company"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={darkInputStyle}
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
              style={darkInputStyle}
            />

            {!isNotify && (
              <>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  style={darkInputStyle}
                >
                  <option value="10 – 25 Packs">10 – 25 Packs (Family / Small Event)</option>
                  <option value="25 – 100 Packs">25 – 100 Packs (Corporate / Wedding)</option>
                  <option value="100 – 500+ kg">100 – 500+ kg (Wholesale Cartons)</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="Preferred dates (Ajwa / Safawi / Combos) & delivery city"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{ ...darkInputStyle, resize: 'vertical' }}
                />
              </>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 4 }}>
              <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                {isNotify ? 'Notify Me on Restock' : 'Submit Request'}
              </button>

              {!isNotify && (
                <a
                  href={`https://wa.me/919820000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                  style={{ width: '100%', textDecoration: 'none' }}
                >
                  <MessageCircle size={15} color="#c8a25a" /> Chat Directly on WhatsApp
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const darkInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 13px',
  borderRadius: 10,
  border: '1px solid rgba(200, 162, 90, 0.3)',
  backgroundColor: '#120e0b',
  color: '#f7f3eb',
  fontSize: 13.5,
  outline: 'none',
  fontFamily: 'inherit',
};
