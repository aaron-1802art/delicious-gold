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
      ? 'Festive & Corporate Gifting'
      : mode === 'wholesale'
        ? 'Wholesale & Bulk Supply'
        : isNotify
          ? `Restock Alert: ${notifyProduct?.name ?? 'Ajwa Combo (1kg)'}`
          : 'Delicious Gold Desk';

  const subtitle =
    mode === 'corporate'
      ? 'Custom sleeves, personalized notes, and multi-city dispatch for your organization.'
      : mode === 'wholesale'
        ? 'Direct carton rates (10kg to 500kg+) for retail stores, hotels, and distributors.'
        : isNotify
          ? 'Receive priority alert the moment our next Medina 1kg Twin Pack batch arrives.'
          : 'Reach our Mumbai & New Delhi cold-chain desk directly.';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D110C]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md border border-[#A3B18A]/30 bg-[#171E15] p-6 text-[#F4F1E8] shadow-2xl"
      >
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#A3B18A]/30 bg-[#0D110C] text-[#F4F1E8] hover:border-[#D9A84E] cursor-pointer"
        >
          <X size={15} />
        </button>

        {submitted ? (
          <div className="py-5 text-center">
            <CheckCircle2 size={44} className="mx-auto mb-3 text-[#5F733E]" />
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
              {isNotify ? 'Alert Registered' : 'Request Sent'}
            </h3>
            <p className="mt-2 mb-6 text-sm text-[#A3B18A]">
              {isNotify
                ? `We will contact ${contact} immediately upon restock.`
                : `Thank you${name ? `, ${name}` : ''}. Our desk will reach out on ${contact} shortly.`}
            </p>
            <button
              onClick={handleClose}
              className="bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] cursor-pointer"
            >
              Back to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-[#D9A84E] uppercase">
                {isNotify ? <Bell size={12} /> : <MessageCircle size={12} />}
                {isNotify ? 'PRIORITY RESTOCK' : 'WHATSAPP & B2B DESK'}
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
                {title}
              </h3>
              <p className="mt-1 text-sm text-[#A3B18A]">{subtitle}</p>
            </div>

            {!isNotify && (
              <input
                type="text"
                placeholder="Name / Organization"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
              />
            )}

            <input
              type="text"
              required
              placeholder="WhatsApp Number or Email *"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
            />

            {!isNotify && (
              <>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] focus:border-[#D9A84E] focus:outline-none"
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
                  className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
                />
              </>
            )}

            <button
              type="submit"
              className="w-full bg-[#D9A84E] py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] cursor-pointer"
            >
              {isNotify ? 'Notify Me on Restock' : 'Submit Inquiry'}
            </button>

            {!isNotify && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`https://wa.me/919820000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 border border-[#A3B18A]/35 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4F1E8] hover:border-[#D9A84E] hover:text-[#D9A84E]"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <a
                  href="tel:+919820000000"
                  className="flex items-center justify-center gap-2 border border-[#A3B18A]/35 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4F1E8] hover:border-[#D9A84E] hover:text-[#D9A84E]"
                >
                  <Phone size={13} /> Call Desk
                </a>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
