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
      'Delicious Gold collects only the contact and shipping details needed to process your retail or bulk order.',
      'We never sell or trade customer phone numbers or emails with third parties.',
      'Cart items stored in your browser remain strictly local to your device.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    points: [
      'All displayed prices are inclusive of applicable GST for domestic Indian orders.',
      'Wholesale carton quotes apply to verified minimum order quantities across our supply network.',
      'Net weights are calibrated before airtight sealing.',
    ],
  },
  refund: {
    title: 'Freshness & Returns Policy',
    points: [
      'Every jar carries a 7-Day Freshness Replacement Guarantee from delivery.',
      'If a seal arrives damaged in transit, share a photo within 48 hours for a free replacement.',
      'Opened food products without transit defects cannot be returned under FSSAI hygiene norms.',
    ],
  },
  shipping: {
    title: 'Pan-India Shipping Policy',
    points: [
      'Orders placed before 2:00 PM IST dispatch the same business day.',
      'Free express shipping applies automatically at ₹1,499 or above; orders below carry a flat ₹79 fee.',
      'Cash on Delivery (COD), UPI, and Cards are supported across India.',
    ],
  },
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;
  const info = POLICY_CONTENT[policy];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1915]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#EFE8DC] bg-[#F8F9FA] p-6 text-[#1F2021] shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close policy modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE8DC] bg-white text-[#1F2021] cursor-pointer"
        >
          <X size={15} />
        </button>

        <div className="text-xs font-bold tracking-[0.14em] text-[#6AAF50] uppercase">
          Delicious Gold Policies
        </div>
        <h3 className="mt-1 mb-4 font-[family-name:var(--font-display)] text-2xl font-extrabold">
          {info.title}
        </h3>
        <ul className="mb-6 space-y-2.5 pl-4 text-sm leading-relaxed text-[#414141]">
          {info.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <button
          onClick={onClose}
          className="rounded-full bg-[#6AAF50] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#3F730A] cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
