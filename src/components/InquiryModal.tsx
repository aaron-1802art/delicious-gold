import { useState } from 'react';
import { Bell, CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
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
      ? 'Share your pack count & festive timeline—our gifting team replies within 2 hours.'
      : mode === 'wholesale'
        ? 'Direct carton rates (10kg to 500kg+) for retailers, hotels, and distributors.'
        : isNotify
          ? 'Enter your WhatsApp number or email for priority notification on restock.'
          : 'Need help with an order or bulk pricing? Reach our team directly.';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1915]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#E6DDD0] bg-[#FBF8F2] p-6 text-[#1E1915] shadow-2xl"
      >
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DDD0] bg-white text-[#1E1915] hover:border-[#C69335] cursor-pointer"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="py-5 text-center">
            <CheckCircle2 size={46} className="mx-auto mb-3 text-[#6AAF50]" />
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#1F2021]">
              {isNotify ? 'Alert Registered' : 'Inquiry Received'}
            </h3>
            <p className="mt-2 mb-6 text-sm text-[#414141]">
              {isNotify
                ? `We will contact ${contact} as soon as the 1kg Combo restocks.`
                : `Thank you${name ? `, ${name}` : ''}. Our desk will reach out on ${contact} shortly.`}
            </p>
            <button
              onClick={handleClose}
              className="rounded-full bg-[#6AAF50] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#3F730A] cursor-pointer"
            >
              Back to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#C69335] uppercase">
                {isNotify ? <Bell size={13} /> : <MessageCircle size={13} />}
                {isNotify ? 'Priority Restock' : 'WhatsApp & B2B Desk'}
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-bold">
                {title}
              </h3>
              <p className="mt-1 text-sm text-[#5C5146]">{subtitle}</p>
            </div>

            {!isNotify && (
              <input
                type="text"
                placeholder="Your Name / Company"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
              />
            )}

            <input
              type="text"
              required
              placeholder="WhatsApp Number or Email *"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
            />

            {!isNotify && (
              <>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
                >
                  <option value="10 – 25 Packs">10 – 25 Packs (Family / Event)</option>
                  <option value="25 – 100 Packs">25 – 100 Packs (Corporate / Wedding)</option>
                  <option value="100 – 500+ kg">100 – 500+ kg (Wholesale Cartons)</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="Preferred packs & delivery city"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
                />
              </>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#6AAF50] py-3 text-sm font-bold text-white hover:bg-[#3F730A] cursor-pointer"
            >
              {isNotify ? 'Notify Me on Restock' : 'Submit Request'}
            </button>

            {!isNotify && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`https://wa.me/919820000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#0E3B2E] bg-white py-2 text-xs font-bold text-[#0E3B2E] hover:bg-[#0E3B2E]/5"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <a
                  href="tel:+919820000000"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#E6DDD0] bg-white py-2 text-xs font-bold text-[#1E1915]"
                >
                  <Phone size={13} /> Call +91
                </a>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
