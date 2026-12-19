import { X } from 'lucide-react';
import type { PolicyKey } from '../types/store';

interface PolicyModalProps {
  policy: PolicyKey | null;
  onClose: () => void;
}

const POLICY_CONTENT: Record<PolicyKey, { title: string; points: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    points: [
      'Delicious Gold collects only the contact and shipping details required to fulfill your retail or bulk order and share tracking updates.',
      'We never sell, rent, or trade customer phone numbers or email addresses with third-party marketers.',
      'Cart and preference data stored in your browser remains strictly local to your device.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    points: [
      'All prices listed on Delicious Gold are inclusive of applicable GST for domestic Indian orders.',
      'Wholesale carton rates apply to verified minimum order quantities (10kg, 25kg, or 100kg+) dispatched via surface or air cargo.',
      'Product weights are measured accurately prior to airtight sealing.',
    ],
  },
  refund: {
    title: 'Return & Freshness Guarantee',
    points: [
      'Every retail jar and combo pack carries a 7-Day Freshness Replacement Guarantee from the date of delivery.',
      'If a seal arrives damaged in transit, share a photo within 48 hours on WhatsApp or care@deliciousgold.in for an immediate free replacement.',
      'Opened food items without transit defects are ineligible for return due to FSSAI hygiene standards.',
    ],
  },
  shipping: {
    title: 'Pan-India Shipping Policy',
    points: [
      'Orders placed before 2:00 PM IST dispatch the same business day from our temperature-controlled fulfillment hubs.',
      'Free express shipping applies automatically on orders of ₹1,499 or more; orders below ₹1,499 carry a flat ₹79 delivery fee.',
      'Cash on Delivery (COD), UPI, and Cards are accepted across 18,000+ Indian PIN codes.',
    ],
  },
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;
  const info = POLICY_CONTENT[policy];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 7, 5, 0.76)',
        backdropFilter: 'blur(6px)',
        zIndex: 90,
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
          maxWidth: 500,
          backgroundColor: '#1a1410',
          color: '#f7f3eb',
          border: '1px solid rgba(200, 162, 90, 0.4)',
          borderRadius: 18,
          padding: 24,
          position: 'relative',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close policy modal"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: '1px solid rgba(200, 162, 90, 0.3)',
            backgroundColor: '#120e0b',
            color: '#f7f3eb',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={15} />
        </button>

        <div
          style={{
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#c8a25a',
            marginBottom: 4,
          }}
        >
          DELICIOUS GOLD POLICIES
        </div>
        <h3 className="font-serif" style={{ margin: '0 0 14px', fontSize: 28 }}>
          {info.title}
        </h3>
        <ul
          style={{
            margin: '0 0 20px',
            paddingLeft: 18,
            display: 'grid',
            gap: 10,
            fontSize: 13.5,
            lineHeight: 1.6,
            color: '#d4c8b8',
          }}
        >
          {info.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <button className="btn-gold" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
