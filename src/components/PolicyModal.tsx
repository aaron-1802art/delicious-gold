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
      'Delicious Gold collects only the contact and delivery details needed to fulfill retail and bulk orders.',
      'Customer numbers and emails are never sold or shared with third-party marketers.',
      'Saved shopping bag items stay strictly local inside your browser.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    points: [
      'All displayed prices include applicable GST for domestic Indian deliveries.',
      'Wholesale carton rates apply to confirmed minimum order quantities across our supply network.',
      'Net weights are calibrated before airtight sealing.',
    ],
  },
  refund: {
    title: 'Freshness Guarantee',
    points: [
      'Every pack carries a 7-Day Freshness Replacement Guarantee upon delivery.',
      'If a seal arrives compromised in transit, share a photo within 48 hours for an immediate free replacement.',
      'Opened food packs without transit defects cannot be returned for FSSAI hygiene compliance.',
    ],
  },
  shipping: {
    title: 'Pan-India Shipping',
    points: [
      'Orders placed before 2:00 PM IST dispatch the same business day from cold-chain hubs.',
      'Free express shipping applies automatically at ₹1,499 or above; orders below carry a flat ₹79 fee.',
      'Cash on Delivery (COD), UPI, and Cards are supported across 18,000+ Indian PIN codes.',
    ],
  },
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;
  const info = POLICY_CONTENT[policy];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D110C]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md border border-[#A3B18A]/30 bg-[#171E15] p-6 text-[#F4F1E8] shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close policy modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#A3B18A]/30 bg-[#0D110C] text-[#F4F1E8] hover:border-[#D9A84E] cursor-pointer"
        >
          <X size={15} />
        </button>

        <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#D9A84E] uppercase">
          DELICIOUS GOLD
        </div>
        <h3 className="mt-1 mb-4 font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
          {info.title}
        </h3>
        <ul className="mb-6 space-y-2.5 pl-4 text-sm leading-relaxed text-[#A3B18A]">
          {info.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <button
          onClick={onClose}
          className="bg-[#D9A84E] px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
