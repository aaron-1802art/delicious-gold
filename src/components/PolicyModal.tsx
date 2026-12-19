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
      'Delicious Gold collects only the contact and shipping details needed to fulfill your retail or bulk order and send tracking updates.',
      'We never sell or share customer phone numbers or email addresses with third-party marketers.',
      'Cart preferences saved in your browser remain strictly local to your device.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    points: [
      'All prices listed on Delicious Gold are inclusive of applicable GST for domestic Indian orders.',
      'Bulk carton rates apply to confirmed minimum order quantities dispatched across our Pan-India logistics network.',
      'Pack weights are checked prior to airtight sealing.',
    ],
  },
  refund: {
    title: 'Freshness & Returns Policy',
    points: [
      'Every pack is covered by a 7-Day Freshness Replacement Guarantee from delivery.',
      'If a seal arrives damaged in transit, share a photo within 48 hours on WhatsApp or care@deliciousgold.in for an immediate free replacement.',
      'Opened food items without transit defects cannot be returned for FSSAI hygiene safety.',
    ],
  },
  shipping: {
    title: 'Pan-India Shipping Policy',
    points: [
      'Orders placed before 2:00 PM IST dispatch the same business day from our cold-storage fulfillment centers.',
      'Free Pan-India express shipping applies automatically at ₹1,499 or above; orders below ₹1,499 carry a flat ₹79 delivery fee.',
      'Cash on Delivery (COD), UPI, and Cards are supported across major Indian cities and towns.',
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
        backgroundColor: 'rgba(18, 4, 9, 0.78)',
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
          background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
          color: '#FFF7EA',
          border: '1px solid rgba(234, 185, 77, 0.42)',
          borderRadius: 20,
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
            border: '1px solid rgba(234, 185, 77, 0.35)',
            backgroundColor: '#240B13',
            color: '#FFF7EA',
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
            color: '#EAB94D',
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
            color: '#E6CBB2',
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
